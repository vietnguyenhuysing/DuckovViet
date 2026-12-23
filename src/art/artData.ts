export type ConceptDirectionId = 'a' | 'b' | 'c';

export interface ConceptBoard {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  aspect: '16:9' | '9:16';
  targetSize: string;
  imageUrl: string;
  category: 'direction' | 'world';
  directionId?: ConceptDirectionId;
  summary: string;
  pros: string[];
  honestFlaws: string[];
  promptUsed: string;
  rigNote?: string;
}

export const FORBIDDEN_PROMPT_TERMS = [
  'glossy',
  'plastic sheen',
  'subsurface glow',
  'rim light',
  'bloom',
  'sparkles',
  'floating particles',
  'bokeh',
  'smooth gradients',
  'hyper detailed',
  'realistic feathers',
  'realistic fur',
  'intricate',
  'ornate armor',
  '8k',
  'octane render',
];

export const CORE_STYLE_PROMPT =
  'simple chunky low-poly toy-like 3D game characters, flat matte colors, 2 to 3 tone cel shading, thin dark outline, big readable silhouette, minimal detail, hand-made stylized mobile game model, clever serious expression';

export const COLOR_PALETTE_SPEC = [
  {
    role: 'Lông Hải Cẩu (Nhân vật chính)',
    hex: '#F4F7FA',
    usage: 'Màu sáng nhất màn hình, nổi bật tuyệt đối trên nền cát Mexico và sàn xi măng nhà tù.',
  },
  {
    role: 'Xanh Phe Mình (Khăn / Mũ / Nhà Chính)',
    hex: '#0EA5E9',
    usage: 'Nhận diện phe đồng minh trong 0.2 giây khi có 30–40 đơn vị giao tranh.',
  },
  {
    role: 'Vàng Nhấn (Khăn Blak / Vàng / Rương AFK)',
    hex: '#FACC15',
    usage: 'Màu phần thưởng, kỹ năng Gacha và điểm neo thị giác trên bộ lông đen của mèo Blak.',
  },
  {
    role: 'Đỏ Mafia (Quái thường / Còi báo động)',
    hex: '#DC2626',
    usage: 'Đánh dấu kẻ địch & nguy hiểm. Tuyệt đối không dùng làm màu áo nhân vật chính.',
  },
  {
    role: 'Tím Mafia (Quái Trâu / Trùm / Căn cứ địch)',
    hex: '#7E22CE',
    usage: 'Tạo độ sâu phe phản diện khi đi cùng đỏ, phân cấp Sói Trâu và dinh thự Mafia.',
  },
  {
    role: 'Đất Nung Mexico (Màn 1 — 60% Nền ấm)',
    hex: '#D97742',
    usage: 'Nền trung tính ấm độ bão hòa vừa phải để nhân vật trắng-xanh và đỏ-tím bật khối.',
  },
];

export const DIRECTION_BOARDS: ConceptBoard[] = [
  {
    id: 'dir_a',
    code: 'HƯỚNG A · KHUYÊN DÙNG',
    title: 'Thú Khối Chuẩn Duckov',
    subtitle: 'Tỉ lệ 2.5 đầu, khối trơn tự nhiên, giữ nguyên nét duyên từng loài.',
    aspect: '16:9',
    targetSize: '2048 × 1152 PNG',
    imageUrl: '/src/assets/images/seal_dir_a_chunky_1798044731298.jpg',
    category: 'direction',
    directionId: 'a',
    summary:
      'Gần tinh thần Duckov nhất: Hải cẩu trắng khăn xanh lém lỉnh, mèo đen Blak khăn vàng lạnh lùng, băng Mafia Đỏ-Tím (Chồn, Cáo, Sói) đặt vũ khí quá cỡ đứng bên cạnh. Độ tách khối & biểu cảm đạt mức thương mại ngay từ cái nhìn đầu tiên.',
    pros: [
      'Biểu cảm lém lỉnh của Hải cẩu và mặt ngầu của Mèo Blak cực kỳ hút mắt ở màn hình chọn tướng & icon app.',
      'Vũ khí đặt đứng bên cạnh đúng bố cục concept sheet, 2–3 màu phẳng, nhìn 1 giây biết ngay tầm bắn.',
      'Phân cấp kích thước Sói Trâu (gấp 1.5×) và Chồn/Cáo cực rõ cả khi đổ bóng đen.',
    ],
    honestFlaws: [
      'Hải cẩu đang ở tư thế nằm trườn 2 vây trước thay vì đứng 2 chân — cần thiết kế animation riêng kiểu nhún-trườn (tốn thêm ~1 bộ rig riêng cho nhân vật chính, bù lại cực kỳ độc bản).',
      'Khẩu súng vàng của Hải cẩu hơi lớn hơn tỉ lệ chuẩn 15%, khi vào game cần thu còn 0.85× thân.',
    ],
    rigNote: 'Hải cẩu dùng rig riêng (nhún-trườn lanh lợi); Blak và toàn bộ Mafia dùng chung 1 bộ xương 2 chân.',
    promptUsed:
      'Character design lineup sheet on a plain flat light grey background, front three-quarter view. Front row: a clever mischievous chunky white seal hero wearing a bright cyan-blue bandana with a grumpy confident smirk and an oversized matte yellow and dark grey pistol standing beside it, next to a sleek chunky black cat companion named Blak wearing a bright yellow scarf with a serious expression and a compact blue-grey rifle standing beside her. Back row: three crimson-red and dark-purple mafia enemy animals (a thin weasel thug, a cunning desert fox gunner, and a big heavy wolf bruiser) with angry frowning faces and oversized chunky weapons standing beside them. Simple chunky low-poly toy-like 3D game characters, flat matte colors, 2 to 3 tone cel shading, thin dark outline, big readable silhouette, minimal detail, hand-made stylized mobile game model, no text, no labels',
  },
  {
    id: 'dir_b',
    code: 'HƯỚNG B · TỐI ƯU 140PX',
    title: 'Khối Tròn Quả Trứng',
    subtitle: 'Đầu-thân liền một khối tròn trĩnh, chân bé tí, đọc hình nhanh nhất ở màn nhỏ.',
    aspect: '16:9',
    targetSize: '2048 × 1152 PNG',
    imageUrl: '/src/assets/images/seal_dir_b_egg_1798044738590.jpg',
    category: 'direction',
    directionId: 'b',
    summary:
      'Toàn bộ nhân vật dùng chung khung trứng tròn tối giản (kiểu Habby / Archero chibi), chỉ thay đổi tai, màu lông và 1 phụ kiện lớn (mũ xanh của Hải cẩu, khăn vàng của Blak). Dễ sản xuất hàng loạt 30+ trợ thủ Gacha với chi phí thấp.',
    pros: [
      'Khi thu nhỏ xuống đúng 140px trên điện thoại, khối trắng-xanh và đen-vàng cực kỳ sắc nét, không bị rối chi tiết.',
      '100% nhân vật dùng chung 1 bộ xương và 1 bộ animation chạy lạch bạch — tối ưu tốc độ làm game.',
      'Độ hài hước cao nhờ thân tròn ú nu mà lông mày cau có hết mức.',
    ],
    honestFlaws: [
      'Lỗi AI cần hậu kỳ: ảnh sinh ra có kèm nhãn chữ tiếng Anh dưới chân nhân vật và 3 quái hàng sau bị thiếu vũ khí đặt bên cạnh.',
      'Ở góc độ nhận diện loài khi đổ bóng đen, Chồn và Cáo khá gần nhau nếu không phóng to tai và đuôi.',
    ],
    rigNote: 'Dùng chung 1 bộ xương duy nhất cho toàn bộ nhân vật & quái — tiết kiệm 60% công animation.',
    promptUsed:
      'Character design lineup sheet on a plain flat light grey background, front three-quarter view. Egg-shaped chubby round proportions where head and body merge into one plump rounded silhouette with tiny feet and stubby arms, designed to stay readable at 140px mobile size. Front row: a plump egg-shaped white seal hero with thick furrowed mischievous eyebrows, serious clever face, wearing a single bright blue cap with a chunky oversized pistol beside it, next to an egg-shaped compact black cat ally with sharp yellow eyes and bright yellow neck bandana with a chunky carbine beside her. Back row: three egg-shaped red and purple mafia guards (weasel, fox, and a wider 1.5x tall wolf heavy) all with grumpy frowning faces. Simple chunky low-poly toy-like 3D mobile game models, flat matte colors, 2 to 3 tone cel shading, thin dark outline, big readable silhouette, minimal detail, zero small straps or buckles, no text',
  },
  {
    id: 'dir_c',
    code: 'HƯỚNG C · HÀNH ĐỘNG MẠNH',
    title: 'Điệp Viên Vai Rộng Lực Sĩ',
    subtitle: 'Ngực vai nở to, chân siêu nhỏ, phong cách điệp viên hành động phá cách.',
    aspect: '16:9',
    targetSize: '2048 × 1152 PNG',
    imageUrl: '/src/assets/images/seal_dir_c_heroic_1798044732815.jpg',
    category: 'direction',
    directionId: 'c',
    summary:
      'Tạo sự đối lập gây cười cực mạnh: chú Hải cẩu trắng ngực nở như vận động viên cử tạ đứng trên hai chân bé xíu, mặc áo giáp xanh chiến thuật cùng Mèo Blak áo khoác vàng cầm song súng. Hợp thị hiếu người chơi thích chất hành động "ngầu lòi".',
    pros: [
      'Bóng đen (Silhouette) chữ V ngược cực khỏe, dễ phân biệt ngay với các game thú dễ thương thông thường trên store.',
      'Mèo đen Blak mặc áo khoác vàng và Sói Mafia tím đô con nhìn rất có trọng lượng trong đấu trường Arena.',
    ],
    honestFlaws: [
      'Lỗi AI artifact: có 1 khẩu súng nhỏ thừa lơ lửng cạnh tay phải Hải cẩu và 3 tên Mafia hàng sau thiếu vũ khí.',
      'Áo giáp Hải cẩu có nhiều túi ngực hơi vượt mức tối giản 1 phụ kiện; mất bớt sự "dễ thương, lanh lợi" của Hải cẩu khởi đầu.',
    ],
    rigNote: 'Đồng bộ trục 2 chân nhưng cần chỉnh lại độ mềm để Hải cẩu không bị cứng quá kiểu siêu anh hùng.',
    promptUsed:
      'Character design lineup sheet on a plain flat light grey background, front three-quarter view. Broad-chested top-heavy heroic proportions with big shoulders, puffed chest, short neck, and tiny feet. Front row: a cheeky puff-chested white seal secret agent with intense grumpy eyebrows, blue tactical vest, oversized heavy revolver standing beside it, next to an agile broad-shouldered black cat partner Blak in a yellow jacket with dual compact blasters standing beside her. Back row: three top-heavy crimson-red and purple mafia animals (weasel brawler, fox sharpshooter, massive wide-shouldered wolf enforcer) all with serious scowling faces. Simple chunky low-poly toy-like 3D mobile game characters, flat matte colors, 2 to 3 tone cel shading, thin dark outline, strong exaggerated silhouette, minimal detail, no text',
  },
];

export const WORLD_BOARDS: ConceptBoard[] = [
  {
    id: 'world_prison',
    code: 'MỞ ĐẦU · PROLOGUE',
    title: 'Đột Kích Trại Giam Mafia',
    subtitle: 'Mèo đen Blak mở khóa phòng giam, trao súng lục và cùng Hải cẩu phá vòng vây ra xe đón.',
    aspect: '16:9',
    targetSize: '2048 × 1152 PNG',
    imageUrl: '/src/assets/images/scene_prison_escape_1798044734897.jpg',
    category: 'world',
    summary:
      'Cảnh mở màn 30 giây đầu tiên giữ chân người chơi: đèn còi báo động đỏ nhấp nháy trên nền xi măng xám lạnh, dẫn hướng mắt tự nhiên từ buồng giam mở toang thẳng tới chiếc xe bán tải đang nổ máy ngoài cổng.',
    pros: [
      'Kể chuyện bằng hình ảnh không cần hộp thoại dài: nhìn thấy ngay cửa ngục mở, đồng đội Blak, lính gác Mafia vest đỏ-tím và xe tẩu thoát.',
      'Độ tương phản ánh sáng rất tốt: Hải cẩu trắng bật rõ hoàn toàn trên hành lang xám tối.',
    ],
    honestFlaws: [
      'Biểu cảm Hải cẩu đang hơi cười vui — bản sản xuất cần cau mày tinh ranh đúng tinh thần "mặt ngầu việc hài".',
      'Số phòng "CELL 3" bị AI lặp ở 2 buồng giam liền nhau (cần xoá sạch chữ trên tường trong model 3D).',
    ],
    promptUsed:
      'Top-down angled three-quarter view gameplay concept scene of a stylized mobile action game prologue: a cheeky white low-poly seal holding a chunky pistol and a black cat ally in a yellow scarf breaking out of a mafia prison cellblock. Open iron cell door, matte grey concrete corridor, bold red alarm beacon shapes on the wall, three red-and-purple mafia animal guards startled and pushed back, wooden supply crates, and a chunky getaway truck waiting outside the open prison gate. Simple chunky low-poly toy-like 3D stylized mobile game art, flat matte colors, 2 to 3 tone cel shading, thin dark outlines, clean readable shapes at small scale, no UI buttons, no text, no health bars',
  },
  {
    id: 'world_base',
    code: 'KHU CĂN CỨ · BASE HUB',
    title: 'Căn Cứ 5 Công Trình & Rác Tài Nguyên',
    subtitle: 'Nhà Chính (Rương AFK) · Nhà Rèn · Nhà Gacha · Arena · Nhà Xe đi màn.',
    aspect: '16:9',
    targetSize: '2048 × 1152 PNG',
    imageUrl: '/src/assets/images/scene_base_hub_1798044735312.jpg',
    category: 'world',
    summary:
      'Mỗi công trình có 1 hình khối & 1 màu mái duy nhất để người chơi không cần đọc chữ vẫn biết đi đâu: Nhà Chính mái xanh + Rương Vàng AFK phát sáng ở cửa, Nhà Rèn mái cam + đe, Nhà Gacha hình máy cầu xoay xanh ngọc, Arena tròn giữa sân, và Nhà Xe với xe bán tải đi màn.',
    pros: [
      'Bố cục đường đi hình chữ thập cực thoáng, phù hợp cho nhân vật chạy bộ quanh căn cứ và bắn phá bụi cỏ, đá cuội, thùng gỗ mọc lại định kỳ.',
      'Rương AFK đặt ngay trước Nhà Chính tạo động lực vào game mỗi ngày (Daily Check-in Hook).',
    ],
    honestFlaws: [
      'Hai nhân vật nhỏ bên trong sàn Arena đang có dáng hiệp sĩ áo giáp — bản 3D thực tế sẽ thay bằng đấu trường thú cầm súng.',
    ],
    promptUsed:
      'Top-down angled isometric stylized 3D mobile game base camp map concept showing five distinct readable chunky buildings arranged around a clean courtyard: a blue-roofed Main Headquarters with a golden treasure crate outside, an orange Forge Workshop with an anvil and metal scraps, a bright turquoise and yellow Gacha Capsule machine building, a circular stone Arena combat ring, and a Garage with an expedition off-road truck parked in front. Scattered breakable chunky green bushes, grey pebbles, and wooden crates around the yard edge. Simple chunky low-poly toy-like mobile game models, flat matte colors, 2 to 3 tone cel shading, thin dark outlines, bright saturated colors, zero UI text or icons',
  },
  {
    id: 'world_mexico',
    code: 'MÀN 1 · IN-GAME 9:16',
    title: 'Khu Vực Sa Mạc Mexico (Khung Dọc)',
    subtitle: 'Mockup góc nhìn thực tế trên điện thoại dọc: Hải cẩu & Blak càn quét băng Mafia đội nón Sombrero.',
    aspect: '9:16',
    targetSize: '1080 × 1920 PNG',
    imageUrl: '/src/assets/images/scene_mexico_stage1_1798044734128.jpg',
    category: 'world',
    summary:
      'Kiểm chứng khả năng đọc hình thực tế ở khung dọc 9:16: nền cát vàng nhạt ấm, nhà đất nung adobe & xương rồng phân tách các phân khu rõ rệt, bãi phế liệu Kim Loại / Nhựa nằm gọn hai bên đường, và giao tranh giữa Hải cẩu Trắng + Mèo Blak vs Mafia Đỏ-Tím cực sắc nét không cần thanh máu.',
    pros: [
      'Tỉ lệ nhân vật đúng ~1/14 chiều cao màn hình nhưng vẫn nhận diện tức thì Hải cẩu, Mèo Blak, súng, đồng xu vàng và băng Mafia Sombrero.',
      'Bãi phế liệu Kim Loại & Nhựa thiết kế trực quan ngay trong môi trường thay vì chỉ là hộp loot nhàm chán.',
    ],
    honestFlaws: [
      'Một số tên Mafia có thêm thằn lằn xanh đội sombrero (rất hợp không khí Mexico, nhưng nếu muốn giữ chặt hệ động vật Chồn-Cáo-Sói cần đồng bộ lại màu áo tím-đỏ).',
    ],
    promptUsed:
      'Vertical 9:16 mobile game in-game combat mockup shot from a high angled top-down camera looking over a sunny Mexican desert town stage. Warm sandy ground, terracotta adobe buildings, chunky green saguaro cacti, wooden crates, scrap metal and plastic resource piles scattered across sectors. In the lower center, a small chunky white seal hero in blue gear and a black cat partner Blak firing oversized guns upward against a squad of crimson-red and purple mafia desert animal bandits wearing stylized sombreros, stylized comic dust puffs and bright gold coins dropping on the ground. Simple chunky low-poly toy-like 3D mobile game aesthetic, flat matte colors, 2 to 3 tone cel shading, thin dark outlines, high readability at small scale, strictly no UI buttons, no text, no health bars',
  },
];

export const RETENTION_PILLARS = [
  {
    number: '01',
    title: 'Mục tiêu vượt ải & Cấp độ vùng (Level Cap Push)',
    detail:
      'Mở màn 60 giây bằng màn vượt ngục kịch tính với Mèo Blak để chốt cảm xúc. Màn 1 Mexico chia 3 phân khu (Lv.1–2, Lv.3–4, Boss Lv.5+): khi cấp độ người chơi vượt trần vùng, quái nhỏ ngừng rơi EXP/Vàng, tạo lực đẩy tự nhiên buộc người chơi lái xe tiến sâu vào vùng mới thay vì farm lặp gây chán.',
  },
  {
    number: '02',
    title: 'Vòng lặp nâng cấp đa lớp (Cường hóa + Rác Căn Cứ)',
    detail:
      '3 tài nguyên tách bạch công năng: Vàng (mọi hoạt động), Kim Loại & Nhựa (cường hóa súng tại Nhà Rèn), Kim Cương (Gacha súng hiếm & trợ thủ). Rác tài nguyên (đá, bụi cỏ, thùng hàng) mọc lại trong Căn Cứ giúp người chơi luôn có việc tay chân vui mắt giữa các trận.',
  },
  {
    number: '03',
    title: 'Giữ chân D1–D30 & Điểm nạp/quảng cáo tinh tế',
    detail:
      'Rương tích lũy EXP & Vàng AFK tại Nhà Chính kéo người chơi quay lại mỗi 4–8 tiếng (xem quảng cáo để X2 nhận thưởng AFK). Nhà Gacha có bảo hiểm quay (Pity) tạo mục tiêu tích Kim Cương; Arena hằng ngày là nơi phô diễn đội hình và tạo động lực nạp nhẹ nâng lực chiến.',
  },
];

export function buildArtBibleMarkdown(chosenDir: ConceptDirectionId): string {
  const chosen = DIRECTION_BOARDS.find((b) => b.directionId === chosenDir) || DIRECTION_BOARDS[0];
  const allBoards = [...DIRECTION_BOARDS, ...WORLD_BOARDS];

  return `# BÁO CÁO THIẾT KẾ ART — DỰ ÁN HẢI CẨU TRẮNG & MÈO BLAK (STYLE DUCKOV)

## 1. Hướng tạo hình đang chọn
- **Lựa chọn đề xuất hiện tại:** ${chosen.title} (${chosen.code})
- **Tóm tắt:** ${chosen.summary}
- **Ghi chú Rig / Animation:** ${chosen.rigNote || 'Đồng bộ khung xương đơn giản.'}

## 2. Quy chuẩn Art Style (3D Low-Poly Cel-Shaded)
- **Prompt nền tảng:** \`${CORE_STYLE_PROMPT}\`
- **Từ khóa cấm tuyệt đối:** \`${FORBIDDEN_PROMPT_TERMS.join(', ')}\`
- **Quy tắc màu sắc (60-30-10):**
${COLOR_PALETTE_SPEC.map((c) => `  - **${c.role}** (${c.hex}): ${c.usage}`).join('\n')}

## 3. Chi tiết 6 Concept Board & Tự Soi Lỗi Trung Thực
${allBoards
  .map(
    (b, idx) => `### ${idx + 1}. ${b.title} (${b.code} · ${b.targetSize})
- **Mô tả:** ${b.summary}
- **Điểm đạt:**
${b.pros.map((p) => `  - ${p}`).join('\n')}
- **Điểm chưa đạt (soi lỗi trung thực):**
${b.honestFlaws.map((f) => `  - ${f}`).join('\n')}
- **Prompt gốc:**
  > ${b.promptUsed}`
  )
  .join('\n\n')}

## 4. Chiến lược Art phục vụ Giữ chân & Doanh thu
${RETENTION_PILLARS.map((p) => `- **${p.number}. ${p.title}:** ${p.detail}`).join('\n')}
`;
}
