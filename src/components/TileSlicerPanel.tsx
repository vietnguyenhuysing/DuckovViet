import React, { useEffect, useState } from 'react';
import { Download, Grid, Scissors } from 'lucide-react';
import { TileSliceSpec } from '../art/artData';

interface TileSlicerPanelProps {
  imageUrl: string;
  spec: TileSliceSpec;
}

interface SlicedTileResult {
  id: string;
  label: string;
  filename: string;
  dataUrl: string;
}

function findNonWhiteSpans(
  profile: number[],
  threshold: number,
  expectedCount: number,
  totalLength: number
): Array<[number, number]> {
  const rawSpans: Array<[number, number]> = [];
  let start = -1;

  for (let i = 0; i < profile.length; i++) {
    if (profile[i] > threshold) {
      if (start === -1) start = i;
    } else if (start !== -1) {
      if (i - start > 20) {
        rawSpans.push([start, i - 1]);
      }
      start = -1;
    }
  }
  if (start !== -1 && profile.length - start > 20) {
    rawSpans.push([start, profile.length - 1]);
  }

  // Merge spans separated by tiny gaps (< 6px)
  const merged: Array<[number, number]> = [];
  for (const span of rawSpans) {
    const last = merged[merged.length - 1];
    if (last && span[0] - last[1] < 6) {
      last[1] = span[1];
    } else {
      merged.push([span[0], span[1]]);
    }
  }

  if (merged.length === expectedCount) {
    return merged;
  }

  // If detected as 1 big bounding region, evenly subdivide that region
  if (merged.length > 0) {
    const minPos = merged[0][0];
    const maxPos = merged[merged.length - 1][1];
    const step = (maxPos - minPos) / expectedCount;
    return Array.from({ length: expectedCount }, (_, idx) => [
      Math.round(minPos + idx * step),
      Math.round(minPos + (idx + 1) * step),
    ]);
  }

  // Pure fallback: uniform division of full image
  const step = totalLength / expectedCount;
  return Array.from({ length: expectedCount }, (_, idx) => [
    Math.round(idx * step),
    Math.round((idx + 1) * step),
  ]);
}

export const TileSlicerPanel: React.FC<TileSlicerPanelProps> = ({
  imageUrl,
  spec,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [slicedTiles, setSlicedTiles] = useState<SlicedTileResult[]>([]);
  const [isSlicing, setIsSlicing] = useState(false);

  useEffect(() => {
    if (!isOpen || slicedTiles.length > 0) return;

    let cancelled = false;
    setIsSlicing(true);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    img.onload = () => {
      if (cancelled) return;
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (w === 0 || h === 0) {
        setIsSlicing(false);
        return;
      }

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = w;
      srcCanvas.height = h;
      const srcCtx = srcCanvas.getContext('2d');
      if (!srcCtx) {
        setIsSlicing(false);
        return;
      }
      srcCtx.drawImage(img, 0, 0);
      const { data } = srcCtx.getImageData(0, 0, w, h);

      // Build column & row non-white density profiles
      const colCounts = new Array<number>(w).fill(0);
      const rowCounts = new Array<number>(h).fill(0);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          if (r < 242 || g < 242 || b < 242) {
            colCounts[x]++;
            rowCounts[y]++;
          }
        }
      }

      const colSpans = findNonWhiteSpans(colCounts, h * 0.06, spec.cols, w);
      const rowSpans = findNonWhiteSpans(rowCounts, w * 0.06, spec.rows, h);

      const inset = spec.insetPx ?? 0;
      const outSize = 512;
      const results: SlicedTileResult[] = [];

      spec.tiles.forEach((tile, index) => {
        const rIdx = Math.floor(index / spec.cols);
        const cIdx = index % spec.cols;
        const xSpan = colSpans[cIdx];
        const ySpan = rowSpans[rIdx];
        if (!xSpan || !ySpan) return;

        const sx = Math.min(w - 1, xSpan[0] + inset);
        const sy = Math.min(h - 1, ySpan[0] + inset);
        const sw = Math.max(8, xSpan[1] - xSpan[0] - inset * 2);
        const sh = Math.max(8, ySpan[1] - ySpan[0] - inset * 2);

        const tileCanvas = document.createElement('canvas');
        tileCanvas.width = outSize;
        tileCanvas.height = outSize;
        const tileCtx = tileCanvas.getContext('2d');
        if (tileCtx) {
          tileCtx.imageSmoothingEnabled = true;
          tileCtx.imageSmoothingQuality = 'high';
          tileCtx.drawImage(srcCanvas, sx, sy, sw, sh, 0, 0, outSize, outSize);
          results.push({
            id: tile.id,
            label: tile.label,
            filename: tile.filename,
            dataUrl: tileCanvas.toDataURL('image/png'),
          });
        }
      });

      if (!cancelled) {
        setSlicedTiles(results);
        setIsSlicing(false);
      }
    };

    img.onerror = () => {
      if (!cancelled) setIsSlicing(false);
    };

    return () => {
      cancelled = true;
    };
  }, [imageUrl, isOpen, slicedTiles.length, spec]);

  const triggerDownload = (tile: SlicedTileResult) => {
    const a = document.createElement('a');
    a.href = tile.dataUrl;
    a.download = tile.filename;
    a.click();
  };

  return (
    <div className="rounded-xl bg-[#11161B] border border-sky-500/35 overflow-hidden">
      <div className="px-4 py-3 bg-[#151C23] border-b border-[#24303B] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-sky-400 shrink-0" />
          <p className="text-xs font-bold text-[#F4F7FA]">
            Công Cụ Cắt Sẵn Từng Ô Rời Cho Dev ({spec.tiles.length} ô · 512×512 PNG không viền)
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="min-h-[32px] px-3 rounded-lg bg-[#1E2730] hover:bg-[#27333E] text-xs font-semibold text-sky-300 flex items-center gap-1.5"
        >
          <Grid className="w-3.5 h-3.5" />
          <span>{isOpen ? 'Thu gọn lưới ô' : 'Mở lưới cắt ô rời'}</span>
        </button>
      </div>

      {isOpen && (
        <div className="p-4 space-y-3">
          <p className="text-xs text-[#9AA8B5] leading-relaxed">
            Nhấn trực tiếp vào bất kỳ ô vuông nào bên dưới để tải ngay file <span className="font-mono-num text-sky-300">512×512 PNG</span> đã cắt sạch viền, sẵn sàng kéo vào Unity Tilemap / Godot TileSet để ghép bản đồ.
          </p>

          {isSlicing ? (
            <p className="text-xs text-sky-400 py-4 text-center">
              Đang tự động tách lưới {spec.cols}×{spec.rows} ô vuông...
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {slicedTiles.map((tile, idx) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => triggerDownload(tile)}
                  className="group text-left rounded-xl bg-[#182028] hover:bg-[#1E2832] border border-[#2A3642] hover:border-sky-400 p-2.5 transition flex flex-col gap-2"
                >
                  <div className="aspect-square w-full rounded-lg overflow-hidden bg-white border border-black/15 relative">
                    <img
                      src={tile.dataUrl}
                      alt={tile.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                    />
                    <span className="absolute bottom-1.5 right-1.5 w-7 h-7 rounded-md bg-[#0D1115]/85 text-sky-300 flex items-center justify-center opacity-90 group-hover:bg-sky-400 group-hover:text-[#0D1115] transition">
                      <Download className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#F4F7FA] truncate">
                      {idx + 1}. {tile.label}
                    </p>
                    <p className="font-mono-num text-[10px] text-[#8D9BA8] truncate">
                      {tile.filename}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
