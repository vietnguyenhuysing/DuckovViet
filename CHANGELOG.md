# CHANGELOG — SEALOV ART (HƯỚNG A · ANIIMO × DUCKOV)

Ghi nhận đầy đủ mọi đợt thiết kế Art, tài sản hình ảnh và cập nhật mã nguồn theo từng phiên làm việc.

---

## [2026-12-23] — Kho Vũ Khí Chuẩn Duckov (4 Bộ · 18 Mẫu Súng Hướng A)

### Đã hoàn thiện
- Thiết kế trọn bộ **4 bảng concept vũ khí 3D chuẩn Hướng A** tham khảo trực tiếp các dòng súng kinh điển của *Escape from Duckov*:
  - **WPN-01 · Súng Lục & Tiểu Liên (6 mẫu):** PM khởi đầu, Glick Vàng-Xám, Desert Eagle, PPSh-41 băng tròn, Electric MP7, Vector Trắng-Cyan.
  - **WPN-02 · Shotgun Cận Chiến (4 mẫu + 1 biến thể):** TOZ-106 gỗ, TOZ Dragon's Breath (Lửa), MP-155 ULTIMA (S-Tier), Súng Bóng Nước / Pháo Hoa Gacha.
  - **WPN-03 · Súng Trường Toàn Diện (4 mẫu):** AK-47 cổ điển, Flame AK-47 (Lửa), AK-103 chiến thuật, DT MDR-556 Bullpup (S-Tier).
  - **WPN-04 · Bắn Tỉa & Gacha Hiếm (4 mẫu):** VPO-215 gỗ, SV-98 xanh ô-liu, M107 hạng nặng diệt Boss, Frost / Spectrum Blaster (SSR Gacha).
- Tích hợp tab **Kho Súng (4)** kèm bộ lọc theo dòng súng, danh sách mẫu súng, QA `140px / Bóng đen`, tải PNG 2048×1152 và cập nhật file xuất Báo Cáo Hướng A.
- Gộp gọn mục Màu Sắc & Giữ Chân vào tab **Tổng Quan & Màu** để thanh điều hướng trên cùng luôn giữ đúng 5 mục một dòng gọn gàng.

### Files đã thêm / chỉnh sửa
- `src/assets/images/wpn_kit_pistols_smgs_1798047680600.jpg` *(mới)* — Bảng WPN-01 Súng Lục & SMG
- `src/assets/images/wpn_kit_shotguns_1798047662187.jpg` *(mới)* — Bảng WPN-02 Shotgun
- `src/assets/images/wpn_kit_rifles_1798047663578.jpg` *(mới)* — Bảng WPN-03 Súng Trường
- `src/assets/images/wpn_kit_snipers_special_1798047665067.jpg` *(mới)* — Bảng WPN-04 Bắn Tỉa & Gacha
- `src/art/artData.ts` *(sửa)* — Thêm `WEAPON_BOARDS`, kiểu `WeaponClassId` và cập nhật `buildArtBibleMarkdown()`
- `src/components/ArtBibleView.tsx` *(sửa)* — Thêm tab `Kho Súng`, bộ lọc dòng súng và gộp mục Màu & Giữ Chân vào `Tổng Quan & Màu`
- `src/App.tsx` *(sửa)* — Đặt tab mặc định hiển thị `weapons`
- `CHANGELOG.md` *(mới)* — Khởi tạo nhật ký thay đổi chuẩn theo từng đợt bàn giao

---

## [2026-12-23] — Bộ Asset Môi Trường Modular (Nhà Ngục · Căn Cứ · Vùng 1 Mexico)

### Đã hoàn thiện
- Thiết kế **4 bộ Asset Môi Trường tách nền trắng chuẩn 3D Hướng A**:
  - **ENV-01:** 8 prefab khu Nhà Ngục → Cổng Ra Xe Đón (cửa ngục, tường cắt góc, còi báo động đỏ, cổng sắt, bàn cai ngục, thùng gỗ, barie & xe bán tải xanh).
  - **ENV-02A:** 5 công trình Khu Căn Cứ (Nhà Chính + Rương AFK, Nhà Rèn, Nhà Gacha, Arena, Nhà Xe).
  - **ENV-02B:** 5 cụm rác mọc lại (cây, bụi cỏ, đá cuội, thùng gỗ, hàng rào) + 5 tài nguyên cốt lõi (Vàng, Kim Loại, Nhựa, Kim Cương, Hộp EXP AFK).
  - **ENV-03:** 8 prefab modular Vùng 1 Sa Mạc Mexico (nhà Adobe, tường cổng vòm chia phân khu, xương rồng Saguaro, đá sa mạc, mái bạt chợ, thùng nấp, tháp canh Mafia, gạch cát).
- Tích hợp tab **Môi Trường (4)** kèm bộ lọc theo khu vực và danh mục Prefab 3D chi tiết.

### Files đã thêm / chỉnh sửa
- `src/assets/images/env_kit_prison_escape_1798047272464.jpg` *(mới)*
- `src/assets/images/env_kit_base_buildings_1798047274676.jpg` *(mới)*
- `src/assets/images/env_kit_base_resources_1798047274823.jpg` *(mới)*
- `src/assets/images/env_kit_mexico_stage1_1798047278844.jpg` *(mới)*
- `src/art/artData.ts` *(sửa)* — Thêm `ENV_ASSET_BOARDS`, `EnvZoneId` và danh mục `assetItems`
- `src/components/ArtBibleView.tsx` *(sửa)* — Thêm tab `Môi Trường` và khung hiển thị danh mục Prefab 3D

---

## [2026-12-23] — Chó Săn Canh Hầm Ngục (`MF-04 / PRISON HOUND`) & Khóa Duy Nhất Hướng A

### Đã hoàn thiện
- Khóa toàn bộ hồ sơ Art Bible theo duy nhất **Hướng A (Thú Khối Aniimo × Duckov)**, loại bỏ hoàn toàn các phương án Hướng B & Hướng C.
- Hoàn thiện **6 bảng chi tiết 5 góc dựng 3D (`FRONT · BACK · SIDE · TOP · 3/4 VIEW`)** theo bố cục mẫu cho:
  - `MF-04 / PRISON HOUND` (Chó Săn Canh Hầm Ngục đầu game — phe Mafia, mũ kê-pi tím, vòng cổ đinh tán & dùi cui chữ T)
  - `SL-01 / WHITE SEAL` (Hải Cẩu Trắng Aniimo)
  - `BK-02 / BLAK` (Mèo Đen Blak)
  - `MF-01 / WEASEL` (Chồn Mafia cận chiến)
  - `MF-02 / DESERT FOX` (Cáo Sa Mạc Mexico)
  - `MF-03 / WOLF BOSS` (Sói Trùm hạng nặng)

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_prison_hound_v1_1798047060951.jpg` *(mới)* — Bản chọn chính thức MF-04 Chó Săn Hầm Ngục
- `src/assets/images/sheet_white_seal_1798046465507.jpg` *(tích hợp)*
- `src/assets/images/sheet_cat_blak_1798046467200.jpg` *(tích hợp)*
- `src/assets/images/sheet_mafia_weasel_1798046474198.jpg` *(tích hợp)*
- `src/assets/images/sheet_mafia_fox_1798046483204.jpg` *(tích hợp)*
- `src/assets/images/sheet_mafia_wolf_1798046474213.jpg` *(tích hợp)*
- `src/art/artData.ts`, `src/components/ArtBibleView.tsx`, `src/App.tsx` *(sửa)* — Khóa Hướng A và tích hợp tab `5 Góc 3D`
