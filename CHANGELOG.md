# CHANGELOG — SEALOV ART (HƯỚNG A · ANIIMO × DUCKOV)

Ghi nhận đầy đủ mọi đợt thiết kế Art, tài sản hình ảnh và cập nhật mã nguồn theo từng phiên làm việc.

---

## [2026-12-26] — Bộ Còn Thiếu Đồng Hành (Đợt 1 · 6/12 Hình: Đủ 100% Ưu Tiên 1 + 4 Hình Ưu Tiên 2)

### Đã hoàn thiện *(hoàn tất toàn bộ 6/6 bảng nhân vật đồng hành + khung mảnh ghép + 6 icon kỹ năng đồng hành)*
- **#1 Bíp — Vịt Phi Công (`src/assets/images/sheet_ally_duck.jpg` — `1024 × 1024`, Ưu tiên 1):** Bảng 5 góc viền xanh ngọc `CP-06 / DUCK PILOT` (vàng chanh, mũ da phi công kính xanh, khăn đỏ san hô, áo khoác da mở, kèn đồng bóng đỏ sau lưng, cánh trống chân tách, không mày giận).
- **#2 Khung Mảnh Ghép (`game/icons/shard_frame.png` — `512 × 512` RGBA PNG, Ưu tiên 1):** Mảnh ghép 2 mấu (trên, phải) & 2 hõm (trái, dưới), viền trắng–xám trung tính dễ tint theo bậc hiếm, nền ngoài và ruột giữa trong suốt 100% sạch viền halo.
- **#3 Gai — Nhím Nổi Loạn (`src/assets/images/sheet_ally_hedgehog.jpg` — `1024 × 1024`, Ưu tiên 2):** Bảng 5 góc viền xanh ngọc `CP-03 / HEDGEHOG PUNK` (~20 gai tím chàm chóp cam chĩa sau, gi-lê jean, băng cổ tay đen, cười 1 răng tinh nghịch, không mày giận).
- **#4 Vôn — Kỳ Giông Thợ Điện (`src/assets/images/sheet_ally_axolotl.jpg` — `1024 × 1024`, Ưu tiên 2):** Bảng 5 góc viền xanh ngọc `CP-04 / AXOLOTL ELECTRICIAN` (da hồng, đúng 6 nhánh mang hồng đậm, quần yếm vàng, kính hàn cyan, găng cao su, bình điện cuộn đồng sau lưng, không tia sét tĩnh).
- **#5 Sáu Sấu — Cá Sấu Thuyền Trưởng (`src/assets/images/sheet_ally_crocodile.jpg` — `1024 × 1024`, Ưu tiên 2):** Bảng 5 góc **viền vàng Huyền Thoại** `CP-05 / CROCODILE CAPTAIN` (to gấp 1.3× chiều cao & 2× chiều rộng Blak, lông mày trắng vui vẻ, áo khoác hải quân cầu vai vàng, mũ mỏ neo).
- **#6 Bộ 6 Icon Kỹ Năng Đồng Hành (`src/assets/images/icon_kit_ally_skills.jpg` — `1536 × 1024`, Ưu tiên 2):** Lưới chuẩn 3×2 nền trắng (Bồn tắm quýt, Mai rùa chặn đạn, Quả cầu gai, Sét nhảy 3 bi, 3 Đạn đại bác lửa, 3 Bom cá nóc) kèm **Tile Slicer 3×2** trong Art Bible.

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_ally_duck.jpg`, `src/assets/images/sheet_ally_hedgehog.jpg`, `src/assets/images/sheet_ally_axolotl.jpg`, `src/assets/images/sheet_ally_crocodile.jpg` (`1024×1024`) *(mới)*
- `src/assets/images/icon_kit_ally_skills.jpg` (`1536×1024`), `src/assets/images/icon_shard_frame_showcase.jpg` (`512×512`) *(mới)*
- `game/icons/shard_frame.png` (`512×512` RGBA PNG) *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-26] — Bộ Đồng Hành, Điểm Danh & Cây Kỹ Năng (Ưu Tiên 1 · 6/14 Hình)

### Đã hoàn thiện *(trọn bộ 6/6 hình Ưu Tiên 1 sẵn sàng dựng 3D & gắn vào game)*
- **#1 Bơ — Chuột Lang Nước Y Tá (`src/assets/images/sheet_ally_capybara.jpg` — `1024 × 1024`):** Bảng 5 góc viền xanh ngọc `CP-01 / CAPYBARA MEDIC`, đồng hành miễn phí đầu tiên (quả quýt lá xanh trên đầu, khăn trắng, ghi-lê bạc hà trái tim kem sau lưng, túi nâu, tay trống chân tách, không mày giận).
- **#2 Mai — Rùa Đỡ Đạn (`src/assets/images/sheet_ally_turtle.jpg` — `1024 × 1024`):** Bảng 5 góc viền xanh ngọc `CP-02 / TURTLE GUARD` (da xanh lá, mũ bảo hộ vàng, mai tròn xanh cổ vịt 6 mảng lục giác viền kem dày, tay trống chân tách).
- **#3 Trạm Chiêu Mộ Của Blak (`src/assets/images/env_kit_recruit_post.jpg` — `1536 × 1024`):** Bảng 3×2 `ENV-14 / RECRUIT POST` góc ~50° đồng bộ `garage.png` & `forge.png` (Cờ vàng dấu chân mèo, Bàn đăng ký 2 thùng gỗ + radio, Bộ đàm xanh ô-liu, Thùng dù đóng, Thùng dù mở, Dù tròn 8 sọc).
- **#4 Bộ 10 Icon Kỹ Năng Hải Cẩu (`src/assets/images/icon_kit_seal_skills.jpg` — `1536 × 1024`):** Đóng gói chuẩn lưới **5×2** căn giữa đồng đều trên nền trắng sạch, dễ đọc ở `48px`, kèm sẵn **Tile Slicer 5×2** trong Art Bible.
- **#5 Đồ Vật 3D Kỹ Năng Hải Cẩu (`src/assets/images/env_kit_seal_skills.jpg` — `1536 × 1024`):** Bảng 2×2 `ENV-15 / SEAL SKILLS` (Bóng Bay Hải Cẩu, Sao Biển cam góc trên & ngang, Sóng Đuôi đáy phẳng, Cá Voi Lưng Gù thân thiện).
- **#6 Chân Dung Blak Cầm Bộ Đàm (`game/portraits/blak_radio.png` — `512 × 512` RGBA PNG nền trong suốt):** Khớp 100% đầu, mắt, khăn vàng & đường viền của `blak_calm.png`, khử sạch viền trắng halo trên nền tối.

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_ally_capybara.jpg` (`1024×1024`), `src/assets/images/sheet_ally_turtle.jpg` (`1024×1024`), `src/assets/images/env_kit_recruit_post.jpg` (`1536×1024`), `src/assets/images/icon_kit_seal_skills.jpg` (`1536×1024`), `src/assets/images/env_kit_seal_skills.jpg` (`1536×1024`), `src/assets/images/portrait_blak_radio.jpg` (`512×512`) *(mới)*
- `game/portraits/blak_radio.png` (`512×512` RGBA PNG) *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-26] — Bổ Sung Bộ 6 Súng Điện & Cuộn Tesla Las Vegas (`WPN-09`)

### Đã hoàn thiện
- **`WPN-09` Bộ 6 Súng Điện Cao Thế (`src/assets/images/wpn_kit_vegas_electric.jpg` — `1376 × 768`, lưới 3×2):** Phủ trọn 6 vai trò chiến đấu hệ Điện đồng bộ phong cách Las Vegas & cel-shading lì Hướng A (không vẽ tia sét/glow tĩnh, sạch 100% chữ số): Lục Taser 2 Ngạnh, Tiểu Liên Cuộn Dây Tesla, Shotgun Sốc Điện Biến Thế, Súng Trường Ắc Quy Cao Thế, Súng Bắn Tỉa Thanh Ray Từ Trường và Pháo Cuộn Tesla Quả Cầu Sấm.
- **Art Bible (`src/art/artData.ts`, `src/components/ArtBibleView.tsx`):** Đưa `WPN-09` lên đầu tab **Kho Súng**, nâng tổng lên 48 mẫu vũ khí chuẩn 3D và cập nhật bộ lọc **Las Vegas & Điện (5)**.

### Files đã thêm / chỉnh sửa
- `src/assets/images/wpn_kit_vegas_electric.jpg` (`1376×768`) *(mới)*
- `src/art/artData.ts`, `src/components/ArtBibleView.tsx`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Thiết Kế 24 Vũ Khí Độc Lạ Phong Cách Las Vegas (`WPN-05` → `WPN-08`)

### Đã hoàn thiện *(4 bảng concept chuẩn 3D `1376 × 768`, đồng bộ cel-shading lì Hướng A, sạch 100% chữ số & hiệu ứng tĩnh)*
- **`WPN-05` Sòng Bạc & Bài Bạc (`src/assets/images/wpn_kit_vegas_casino.jpg` — 6 mẫu):** Đại Liên Máy Xèng (3 cuộn Cá · Sao · Kim Cương), Shotgun Bàn Cò Quay, Súng Bắn Phỉnh Cưa Đĩa, Tiểu Liên Quạt Bài Thoi, Súng Phóng Xúc Xắc Nổ, Lục Két Thu Ngân Vàng.
- **`WPN-06` Ảo Thuật & Nhà Hát (`src/assets/images/wpn_kit_vegas_magic.jpg` — 6 mẫu):** Súng Cối Nón Chóp Thỏ Bông (đã xử lý sạch đúng 2 tai thỏ trong vành nón), Súng Tỉa Đũa Phép Sao Vàng, Súng Cưa Hộp Ảo Thuật, Pháo Đèn Pha Sân Khấu, Súng Bắn Dây Nhung Đỏ, Súng Cầu Disco 3 Nòng.
- **`WPN-07` Đại Lộ Neon & Tiệc Bể Bơi (`src/assets/images/wpn_kit_vegas_neon.jpg` — 6 mẫu):** Súng Ống Neon Hồng Hạc, Bệ Phóng Vịt Cao Su Khổng Lồ, Tiểu Liên Ô Cocktail, Shotgun Bật Nút Sâm-Panh, Súng Trường Đầu Xe Limo, Pháo Đĩa Than Máy Hát Neon.
- **`WPN-08` Cận Chiến & Đạo Cụ Kỳ Quái (`src/assets/images/wpn_kit_vegas_melee.jpg` — 6 mẫu):** Trường Thương Nĩa Vàng Buffet, Gậy Bóng Chày Ống Neon, Kèn Trumpet Hơi Thổi Bay, Cơ Bi-A Nạm Bi Gai, Búa Trụ Dây Nhung VIP, Súng Càng Gắp Gấu Vàng.
- **Art Bible (`src/components/ArtBibleView.tsx` & `src/art/artData.ts`):** Thêm nhóm lọc **Las Vegas Độc Lạ (4)** ngay trong tab **Kho Súng** để duyệt nhanh toàn bộ 24 vũ khí mới.

### Files đã thêm / chỉnh sửa
- `src/assets/images/wpn_kit_vegas_casino.jpg`, `src/assets/images/wpn_kit_vegas_magic.jpg`, `src/assets/images/wpn_kit_vegas_neon.jpg`, `src/assets/images/wpn_kit_vegas_melee.jpg` (`1376×768`) *(mới)*
- `src/art/artData.ts`, `src/components/ArtBibleView.tsx`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Bổ Sung Bộ Công Trường Đang Xây Căn Cứ `ENV-13 / UNDER CONSTRUCTION` (`env_kit_base_construction.jpg`)

### Đã hoàn thiện
- **Bảng mẫu 3D nhà đang xây dựng (`src/assets/images/env_kit_base_construction.jpg` — `1536 × 1024`, lưới 3×2 viền xanh ngọc):** Đồng bộ 100% góc nhìn ~50°, viền `#1D1626` và chất liệu gỗ ấm với `forge.png` và `garage.png`, không khí gọn gàng tươi vui đúng cảm giác đang thi công (không đổ nát), hoàn toàn không chữ trên biển/bao/rào chắn:
  - **Hàng trên (3 hạng mục lớn):** Nhà rèn đang xây (tường đá kem ngang eo, vòm lò đá nguội trống, cột & kèo gỗ trần, ống khói xám tựa tường) · Nhà rương đang xây (khung 4 cột & kèo gỗ trần, mái bạt sọc xanh-kem phủ nửa mái, ván gỗ 1 vách, trống bên trong) · Giàn giáo gỗ 1 tầng & thang ngắn.
  - **Hàng dưới (3 cụm đạo cụ):** Chồng ván gỗ, chồng gạch & bao xi măng trống · Xe rùa chở cát, xẻng cắm đống cát & hộp đồ nghề có búa · Rào chắn 2 ngựa gỗ thanh sọc vàng-đen trống chữ & cọc giao thông cam-trắng.

### Files đã thêm / chỉnh sửa
- `src/assets/images/env_kit_base_construction.jpg` (`1536×1024`) *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Hoàn Tất 100% Vùng 2 Las Vegas: Khu 4 Sòng Bạc, Khu 5 Nhà Hát & Nâng Cấp Thẻ Vùng (`vegas.png`)

### Đã hoàn thiện *(hoàn thành trọn bộ 14/14 hình Vùng 2 Las Vegas + 5 bản vũ khí `_v2` + Chuột Buffet `MF-18`)*
- **#11 Khu 4 Sòng Bạc Vận Đỏ (`src/assets/images/env_kit_vegas_casino.jpg` — `1376 × 768`):** Đủ 10 đạo cụ trong nhà lưới 5×2 sạch chữ số (máy đánh bạc cá–sò–sao nguyên & bản vỡ bung xu vàng, dãy 3 máy, bàn bài bán nguyệt thoi đỏ, bàn cò quay đỏ–đen không số, quầy thu ngân song vàng, ghế nhung ôm cột vàng, vách ngăn đỏ, chồng phỉnh khổng lồ đổ, khung cửa két mở).
- **#12 Khu 5 Nhà Hát Don Magico (`src/assets/images/env_kit_vegas_theater.jpg` — `1376 × 768`):** Đủ 10 đạo cụ sân khấu lưới 5×2 (nón chóp cao đen băng đỏ khổng lồ úp ngược nguyên & rách hông, rèm đỏ vén thanh vàng, hộp cưa đôi tím gắn sao có bánh xe, đèn pha chân ba không tia sáng, góc sàn gỗ đèn chân, 3 ghế nhà hát đỏ, lồng chim vàng mở trống, chồng 3 rương sao không chữ, két tròn tay quay vàng hé cửa).
- **Nâng cấp #7 Thẻ chọn vùng Las Vegas (`game/regions/vegas.png` — `1600 × 900 PNG` & `src/assets/images/region_vegas.jpg`):** Xóa bỏ hoàn toàn cụm hầm mỏ bám từ ảnh mẫu Mexico ở góc trên trái, thay bằng đường chân trời cao ốc neon hồng–xanh ngọc + biển hồng hạc đêm thuần Las Vegas 100%.

### Files đã thêm / ghi đè / chỉnh sửa
- `src/assets/images/env_kit_vegas_casino.jpg` (`1376×768`), `src/assets/images/env_kit_vegas_theater.jpg` (`1376×768`) *(mới)*
- `game/regions/vegas.png` (`1600×900` PNG), `src/assets/images/region_vegas.jpg` *(ghi đè bản sạch thuần Las Vegas)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Vùng 2 Las Vegas (Ưu Tiên 2 · Đợt 1): 6/8 Hình Bối Cảnh, Thẻ Vùng, Đồ Nổ & Ô Nền

### Đã hoàn thiện *(đủ trọn bộ dựng ngay Khu 1 + Khu 2 + Khu 3 + Thẻ vùng)*
- **#8 Khu 1 Nhà Nghỉ Ven Đường (`src/assets/images/env_kit_vegas_motel.jpg` — `1376 × 768`):** Đủ 10 đạo cụ lưới 5×2 nền trắng (dãy nhà nghỉ 3 phòng **không mái**, quầy lễ tân **không mái**, biển chào sao trống vỡ bóng, hồ bơi khô nứt, máy đá, máy bán hàng hình cá/vỏ sò không chữ, xe mui trần hồng xẹp lốp, tường gạch bông gió, ghế tắm nắng, tủ điện tia sét).
- **#13 Đồ nổ (`src/assets/images/env_kit_vegas_explosives.jpg` — `1376 × 768`):** Lưới 4×2 sạch lửa/khói tĩnh — Hàng 1 gồm 4 món nguyên vẹn mã màu đỏ tươi `#DC2626` + 1 sọc vàng dày `#FACC15` (phuy xăng lửa, cặp bình gas, trụ bơm xăng trống số, thùng pháo hoa); Hàng 2 là 4 xác cháy nổ thẳng cột tương ứng.
- **#14 Ô nền (`src/assets/images/tile_kit_vegas.jpg` — `1536 × 1536`):** Lưới 3×3 gồm 9 ô vuông seamless nhìn thẳng 90° (cát đêm, nhựa ướt, nhựa vạch kem đứt dọc tâm, vỉa hè tím xám, gạch hồ bơi lưới trắng, sàn đá cát, thảm sòng bạc đỏ họa tiết thoi, sàn caro đen-tím, ván gỗ sân khấu) kèm cấu hình **Tile Slicer** trên Art Bible.
- **#7 Tranh thẻ chọn vùng Las Vegas (`game/regions/vegas.png` — `1600 × 900 PNG` & `src/assets/images/region_vegas.jpg`):** Bố cục đêm neon hồng–xanh ngọc từ nhà nghỉ, đại lộ cọ, đài phun nước, hồ bơi vịt cao su vàng đến sòng bạc vòm vàng & nhà hát mũ chóp cao, xe bán tải xanh chạy phải, đáy 1/5 tối dịu.
- **#9 Khu 2 Đại Lộ Neon (`src/assets/images/env_kit_vegas_strip.jpg` — `1376 × 768`):** Đủ đúng 10 đạo cụ lưới 5×2 (Limousine đen kính tím, đài phun nước tròn 3 vòi, xúc xắc khổng lồ, taxi vàng trống chữ, cây cọ bồn đèn, 2 biển neon hồng hạc & cá, biển mũi tên đèn trống, trụ dây nhung đỏ, xe đẩy quà lưu niệm).
- **#10 Khu 3 Hồ Bơi Hoàng Gia (`src/assets/images/env_kit_vegas_pool.jpg` — `1376 × 768`):** Đủ đúng 10 đạo cụ lưới 5×2 (phao vịt cao su vàng, phao tròn hồng, đệm hơi sọc xanh ngọc, quầy bar tròn **không mái** + 4 ghế, lều cabana rèm đỏ, ghế nằm khăn gấp, ô dù cụp nằm ngang, bồn đá cẩm thạch hàng rào, cầu trượt nước cong, đài sư tử phun nước).

### Files đã thêm / chỉnh sửa
- `game/regions/vegas.png` (`1600×900` PNG), `src/assets/images/region_vegas.jpg` *(mới)*
- `src/assets/images/env_kit_vegas_{motel,strip,pool,explosives}.jpg` *(mới — 4 file `1376×768`)*
- `src/assets/images/tile_kit_vegas.jpg` *(mới — `1536×1536`)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Vùng 2 Las Vegas: Bổ Sung 5 Bản Nhân Vật Có Vũ Khí (`_v2`) & Quái Mới Chuột Buffet (`MF-18`)

### Đã hoàn thiện *(giữ nguyên 100% toàn bộ file v1 cũ)*
- **`MF-12 V2 / PENGUIN DEALER` (`src/assets/images/sheet_mafia_penguin_v2.jpg` — `1024 × 1024`):** Vây phải cầm súng bắn bài vàng kiểu máy chia bài có hộp bài đỏ & khe nòng thò sẵn 1 lá rô đỏ, vây trái giữ quạt 3 lá bài không chữ số; đầy đủ vũ khí trên cả 5 góc (kể cả `SIDE` và `TOP`).
- **`MF-14 V2 / FLAMINGO DANCER` (`src/assets/images/sheet_mafia_flamingo_v2.jpg` — `1024 × 1024`):** Hai cánh dang rộng cầm 2 khẩu tiểu liên giống nhau thân hồng rực, nòng ngắn vàng & băng đạn thẳng vàng rõ nét trên cả 5 góc (góc `TOP` nhìn thẳng từ trên xuống).
- **`MF-15 V2 / RACCOON PICKPOCKET` (`src/assets/images/sheet_mafia_raccoon_v2.jpg` — `1024 × 1024`):** Thêm ná cao su gỗ chữ Y dây thun đỏ kéo đồng xu vàng; góc `TOP` rõ ná, xu, bao tải và đuôi sọc mọc chuẩn từ sau lưng cùng bên bao tải.
- **`MF-16 V2 / SPOTLIGHT OWL` (`src/assets/images/sheet_mafia_owl_v2.jpg` — `1024 × 1024`):** Giữ nguyên đèn pha vai phải, cánh trái băng đỏ cầm thêm súng pháo sáng cam-đỏ nòng rộng thấy đạn đỏ bên trong, đồng bộ 100% trên cả 5 góc.
- **`MF-17 V2 / DON MAGICO` (`src/assets/images/sheet_mafia_don_magico_v2.jpg` — `1024 × 1024`):** Giữ nguyên tạo hình trùm hổ trắng & đũa phép bên tay phải, tay trái trang bị thêm tiểu liên Tommy kim loại vàng lì băng đạn trống tròn & báng gỗ nâu sẫm.
- **Quái mới `MF-18 / BUFFET HAMSTER` (`src/assets/images/sheet_mafia_hamster.jpg` — `1024 × 1024`):** Chuột hamster tròn mập bằng nửa cánh cụt, má phồng răng cửa dữ tợn, mũ bellhop đỏ viền vàng, yếm trắng buộc nơ sau cổ, áo đỏ 2 cúc vàng, hai tay cầm nĩa vàng dài quá thân đồng bộ chuẩn 100% trên cả 5 góc.

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_mafia_{penguin_v2,flamingo_v2,raccoon_v2,owl_v2,don_magico_v2,hamster}.jpg` *(mới — 6 file `1024×1024`, giữ nguyên toàn bộ file v1 cũ)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Vùng 2 Las Vegas (Ưu Tiên 1): Hoàn Thiện Trọn Bộ 6 Bảng Nhân Vật Mafia (`MF-12` → `MF-17`)

### Đã hoàn thiện
- **Boss `MF-17 / DON MAGICO` (`src/assets/images/sheet_mafia_don_magico.jpg` — `1024 × 1024`):** Hổ trắng ảo thuật gia 5 góc viền tím (`FRONT · BACK · SIDE · TOP · 3/4 VIEW`), mặt góc `FRONT` cực sắc nét sẵn sàng cắt làm huy hiệu Boss, sọc tím đậm, mắt xanh ngọc, ria cong, áo đuôi tôm ve đỏ, ghi-lê đỏ cúc vàng, mũ chóp cao nghiêng và đũa phép.
- **`MF-12 / PENGUIN DEALER` (`src/assets/images/sheet_mafia_penguin.jpg` — `1024 × 1024`):** Cánh cụt chia bài dáng trứng mập, ghi-lê đỏ, vành mũ xanh lá trong suốt, 2 vây cầm quạt 3 lá bài chỉ có hình thoi đỏ (hoàn toàn không chữ số).
- **`MF-13 / GORILLA BOUNCER` (`src/assets/images/sheet_mafia_gorilla.jpg` — `1024 × 1024`):** Khỉ đột bảo kê vest đen kính râm tai nghe vác cánh cửa két sắt tròn che kín thân trước, lưng sau hở hoàn toàn rõ rệt trên cả 5 góc `FRONT · BACK · SIDE · TOP · 3/4 VIEW`.
- **`MF-14 / FLAMINGO DANCER` (`src/assets/images/sheet_mafia_flamingo.jpg` — `1024 × 1024`):** Hồng hạc vũ công dáng cao mảnh cổ chữ S, gi-lê tím viền vàng, khăn lông vũ đỏ xù, mũ 3 lông vũ đỏ và giày mũi thép tím.
- **`MF-15 / RACCOON PICKPOCKET` (`src/assets/images/sheet_mafia_raccoon.jpg` — `1024 × 1024`):** Gấu mèo móc túi dáng nhỏ nhanh nhẹn, áo kẻ đỏ–đen, mũ len đen, răng vàng, đuôi sọc và bao tải kem lấp ló xu vàng trên lưng.
- **`MF-16 / SPOTLIGHT OWL` (`src/assets/images/sheet_mafia_owl.jpg` — `1024 × 1024`):** Cú gác đèn thân tròn mặc gi-lê an ninh huy hiệu vàng trơn (không chữ), mũ kê-pi, băng tay đỏ và đèn pha sân khấu lớn hướng thẳng phía trước trên vai phải đồng nhất cả 5 góc (không vẽ tia sáng).

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_mafia_{don_magico,penguin,gorilla,flamingo,raccoon,owl}.jpg` *(mới — 6 file `1024×1024`)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Bổ Sung Trọn Bộ Shop Cô Cáo (`sheet_vixen_shop.jpg`, `sheet_shop_truck.jpg`, `game/icons/potion.png`)

### Đã hoàn thiện
- **Cô cáo chủ shop `NPC-01 / FOX SHOPKEEPER` (`src/assets/images/sheet_vixen_shop.jpg` — `1024 × 1024`):** Bảng 5 góc viền xanh ngọc (`FRONT · BACK · SIDE · TOP · 3/4 VIEW`) giữ nguyên tỷ lệ đầu to thân mập của `turnaround_blak`: lông cam `#F0843A`, mõm má bụng kem, mắt xanh lục mi dài, đuôi xù chóp kem, váy xanh ngọc `#1FB5A6` tay trắng bồng, tạp dề trắng 1 túi, đai nơ hồng sau lưng, khăn vàng `#FACC15`, hoa hồng cài tai; tay trống dang nhẹ & hai chân tách rời để dễ gắn rig vẫy chào.
- **Xe bán tải chở hàng `ENV-12 / SHOP TRUCK` (`src/assets/images/sheet_shop_truck.jpg` — `1024 × 1024`):** Bảng 5 góc viền xanh ngọc đồng bộ nét vẽ & chất liệu với `garage.png` và `forge.png`: thân đỏ san hô `#E4576A`, mui kem, bạt sọc vàng-kem (`#FACC15`, `#FBEED3`), thành thùng bên phải (phía hành khách) hạ xuống làm quầy bày dãy bình máu đỏ nút bần cùng 2 thùng gỗ, 1 rương xanh ngọc góc vàng & 1 mũ sắt ô-liu trên thùng. Đã canh khớp hình học 100% cả 5 góc để quầy hàng luôn nằm đúng mặt phải xe, không biển hiệu và không chữ.
- **Icon Bình máu (`game/icons/potion.png` — `512 × 512 PNG` nền trong suốt):** Bình thủy tinh tròn hơi nghiêng, nút bần, đai cổ vàng, đầy 3/4 nước đỏ `#E2354F` mặt thoáng đỏ nhạt, trái tim trắng kem ở giữa và vệt sáng thủy tinh trắng, đồng bộ nét viền `#1D1626` với `heart.png` và `bag.png`, đã kiểm tra đọc rõ ở `48px` trên nền tối.

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_vixen_shop.jpg` (`1024×1024`), `src/assets/images/sheet_shop_truck.jpg` (`1024×1024`) *(mới)*
- `game/icons/potion.png` (`512×512` PNG nền trong suốt) *(mới)*
- `src/assets/images/icon_potion_showcase.jpg` *(mới — bảng trưng bày & kiểm tra cỡ `48px` trên Art Bible)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-25] — Bổ Sung Trọn Bộ 14 Hình Còn Thiếu (Boss Cai Ngục · 4 Icon · Mảnh Bản Đồ · 8 Mảnh UI Nhà Rèn)

### Đã hoàn thiện
- **Boss màn Nhà Giam `MF-11 / PRISON WARDEN` (`src/assets/images/sheet_prison_warden.jpg` — `1024 × 1024`):** Bảng 5 góc dựng 3D viền đỏ thẫm (`FRONT · BACK · SIDE · TOP · 3/4 VIEW`) cùng loài heo rừng đỏ sẫm với `MF-07`, mặc đồng phục cai ngục tím đậm, cầu vai vàng to, mũ kê-pi, vết sẹo chân mày trái, nanh mẻ, chùm chìa khóa bên hông và cầm khẩu shotgun bơm báng gỗ đồng nhất trên cả 5 góc.
- **4 icon tách nền trong suốt (`game/icons/*.png` — `512 × 512 PNG`):**
  - `hand.png`: Găng tay trắng chỉ ngón trỏ hướng chéo lên-trái, cổ tay xanh `#0EA5E9`.
  - `switch.png`: Cần gạt công tắc đế vàng `#FACC15`, cần xám nghiêng phải, núm tròn đỏ `#DC2626`.
  - `zone_map.png` & `chest_map.png`: Chung chính xác 1 khung tờ bản đồ kem `#F3D596` gấp 3 — bản `zone_map` có 3 phòng nâu & đường xanh dương `#0EA5E9` (không dấu X/rương), bản `chest_map` có 1 rương kho báu xanh ngọc góc vàng & dấu X đỏ `#DC2626` góc trên phải.
- **Mảnh bản đồ cốt truyện (`game/story/map_piece.png` — `1024 × 1024 PNG` nền trong suốt):** Nửa trái tờ bản đồ `#F3D596` xé rách răng cưa dọc mép phải, có núi nâu, xương rồng xanh, chấm tròn xanh xuất phát góc dưới trái và đường nét đứt đỏ bị cắt ngang đúng mép rách, không dấu X và không chữ.
- **8 mảnh UI Nhà rèn tách nền trong suốt (`game/ui/forge/*.png`):**
  - **5 mảnh mới:** `button_blue.png` (`614×233`, nút xanh trời), `strip.png` (`952×111`, thanh chỉ số tối `#2E2830`), `box.png` (`394×148`, ô tối viền thép xám), `close.png` (`323×327`, ô vuông đỏ nâu viền thép xám không dấu X), `niche.png` (`919×285`, hốc tường be ấm ánh đèn giữa 2 trụ đá xám).
  - **3 mảnh ghi đè sửa thiết kế:** `panel.png` (`1920×1200`, 4 ván gỗ nâu đỏ nằm ngang bên trong, viền thép xanh xám, 4 góc cam đinh tán, hoàn toàn trống chữ), `tab.png` & `tab_on.png` (`460×280`, tỷ lệ 5:3 đầu phẳng 100% không còn mấu nhô).

### Files đã thêm / ghi đè / chỉnh sửa
- `src/assets/images/sheet_prison_warden.jpg` (`1024×1024`) *(mới)*
- `game/icons/{hand,switch,zone_map,chest_map}.png` *(mới — 4 file PNG `512×512` nền trong suốt)*
- `game/story/map_piece.png` *(mới — `1024×1024` PNG nền trong suốt)*
- `game/ui/forge/{button_blue,strip,box,close,niche}.png` *(mới — 5 file PNG nền trong suốt)*
- `game/ui/forge/{panel,tab,tab_on}.png` *(ghi đè — 3 file PNG nền trong suốt)*
- `src/assets/images/{icons_missing_four,story_map_piece,forge_missing_kit}.jpg` *(mới — bảng trưng bày Art Bible)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Bổ Sung Biển Hiệu & Icon Rương Đồ Nền Trong Suốt (`sign_chest.png`, `storage.png`)

### Đã hoàn thiện
- **Biển hiệu Rương đồ (`game/ui/signs/sign_chest.png` — `512 × 256 PNG` nền trong suốt):** Vẽ đồng bộ chất liệu gỗ ấm & viền đậm `#1D1626` với `sign_house.png` và `sign_garage.png`; lòng bảng nâu sẫm trống rộng (~290px ≥ 270px) để render chữ, 2 góc kim loại vàng bên phải và mặt khóa rương tròn vàng bên trái.
- **Icon Rương đồ (`game/icons/storage.png` — `512 × 512 PNG` nền trong suốt):** Rương gỗ đóng góc 3/4 màu nâu cam `#D98425`, đai kim loại vàng `#FACC15` và mặt khóa lỗ đen đồng bộ nét với `game/icons/bag.png`, hoàn toàn không dùng màu xanh ngọc để tách biệt rõ với rương Nhà gacha.

### Files đã thêm / chỉnh sửa
- `game/ui/signs/sign_chest.png` (`512×256` PNG trong suốt), `game/icons/storage.png` (`512×512` PNG trong suốt) *(mới)*
- `src/assets/images/ui_storage_chest_kit.jpg` *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Vẽ Lại Bản Đồ Sân Đấu Trường Mở Rộng 96×72m (`game/maps/arena.png` — `1248 × 960`)

### Đã hoàn thiện
- **Ghi đè bản đồ vẽ tay sân Đấu Trường mới (`game/maps/arena.png` — `1248 × 960 PNG` & `src/assets/images/map_arena.jpg`):** Vẽ lại theo ảnh chụp sân mở rộng 96×72m (1 đường ngang × 3 phố dọc, 6 căn nhà không mái, trạm xăng cam, văn phòng xám, cửa hàng tiện lợi caro & 8 container chặn đầu phố) giữ đúng nét viền mực đen dày + màu cel-shading lì và nền ngoài `#14303B` của bản cũ. Đã kiểm tra chồng lớp 50% (overlay QA) khớp khít 100% từng tường, vỉa hè, xe hỏng & container với `art/charts/arena.png` và rõ nét ở cỡ `200px`.

### Files đã ghi đè / chỉnh sửa
- `art/charts/arena.png` *(ghi đè — ảnh chụp sân mới `1248×960`)*
- `game/maps/arena.png` (`1248×960`), `src/assets/images/map_arena.jpg` *(ghi đè)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Bổ Sung Thẻ Đấu Trường 3v3 & Bản Đồ Vẽ Tay Sân Đấu Trường (`card_3v3.png`, `game/maps/arena.png`)

### Đã hoàn thiện
- **Tranh thẻ chọn chế độ 3 Đấu 3 (`game/arena/card_3v3.png` — `1200 × 900 PNG` 4:3 & `src/assets/images/arena_card_3v3.jpg`):** Thay thế bản mượn tạm `card_1v2`, vẽ đúng chuẩn 6 chú Hải Cẩu `SL-01` có tai tròn xanh tím & đuôi cuộn đồng bộ 100% nét và ánh sáng với `card_1v1.png` (đội trái khăn cyan · xanh ngọc · xanh lá; đội phải khăn cam · tím · đỏ), lộ rõ cả 6 nhân vật, chừa dải tối sạch mặt ở đáy thẻ cho chữ tên chế độ.
- **Bản đồ vẽ tay sân Đấu Trường (`game/maps/arena.png` — `1152 × 896 PNG` & `src/assets/images/map_arena.jpg`):** Vẽ lại phong cách cel-shading nét mực đen đồng bộ bản đồ Mexico từ ảnh chụp sân `art/charts/arena.png`, tô phẳng ngoài sân màu `#14303B`. Đã kiểm tra đè chồng 50% (overlay QA) khớp khít 100% từng tòa nhà, vỉa hè, xe hỏng, container & kệ hàng và kiểm tra độ rõ ở cỡ `200px`, không chữ hay icon thừa.

### Files đã thêm / chỉnh sửa
- `art/charts/arena.png` *(mới — ảnh chụp sân gốc đối chiếu)*
- `game/arena/card_3v3.png` (`1200×900`), `game/maps/arena.png` (`1152×896`) *(mới)*
- `src/assets/images/arena_card_3v3.jpg`, `src/assets/images/map_arena.jpg` *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Hoàn Thiện Trọn Bộ Hình Ảnh Màn Đấu Trường (`game/arena/`)

### Đã hoàn thiện
- **Công trình thị trấn đấu trường (`game/arena/env_kit_arena_buildings.png` — `1376 × 768` & `src/assets/images/env_kit_arena_buildings.jpg`):** 6 công trình lưới 3×2 đồng bộ góc nhìn & nét viền `env_kit_mexico_*`. Cả 4 căn vào được (`Cửa hàng tiện lợi`, `Phòng trạm xăng`, `Nhà đổ vữa kem`, `Nhà đổ xanh bụi chữ L`) đều **không mái**, thấy rõ bên trong từ trên xuống và có từ 2–3 lối mở; bảng hiệu cửa hàng & bảng giá trạm xăng hoàn toàn trống chữ.
- **Đồ đạc & vật chắn che đạn (`game/arena/env_kit_arena_props.png` — `1376 × 768` & `src/assets/images/env_kit_arena_props.jpg`):** 12 đạo cụ lưới 4×3 (kệ hàng, tủ lạnh nứt, quầy thu ngân, xe đẩy, sedan kê gạch, thùng rác xanh mở nắp, dải phân cách bê tông, ụ bao cát, đèn đường cong, cột điện gãy, ghế trạm xe buýt, đống lốp + bụi cỏ), đã làm sạch hoàn toàn chữ & nhãn trên nền trắng.
- **6 ô nền seamless nhìn thẳng 90° (`game/arena/tile_kit_arena.png` — `1536 × 1024` & `src/assets/images/tile_kit_arena.jpg`):** Nhựa đường nứt, nhựa đường vạch vàng giữa, vỉa hè bê tông cỏ dại, gạch caro cửa hàng vỡ, ván gỗ cũ, cỏ vàng pha cát — kèm cấu hình **Tile Slicer** để dev cắt trực tiếp từng ô.
- **Hai tranh thẻ chọn thể loại (`game/arena/card_1v1.png`, `game/arena/card_1v2.png` — `1200 × 900 PNG` 4:3):** Vẽ đúng chuẩn `SL-01 / WHITE SEAL` có tai tròn xanh tím & đuôi cuộn phồng; dải 1/4 đáy trầm tối chừa chỗ tên chế độ, không chữ và không khung UI.
- **6 icon đấu trường tách nền trong suốt (`game/arena/*.png` — `256 × 256 PNG`):** `cup.png`, `win.png`, `draw.png`, `lose.png`, `ring.png`, `duel.png` đồng bộ nét viền dày với `game/icons/`, rõ nét ở cỡ `32px`.

### Files đã thêm / chỉnh sửa
- `game/arena/env_kit_arena_buildings.png` (`1376×768`), `game/arena/env_kit_arena_props.png` (`1376×768`), `game/arena/tile_kit_arena.png` (`1536×1024`) *(mới)*
- `game/arena/card_1v1.png` (`1200×900`), `game/arena/card_1v2.png` (`1200×900`) *(mới)*
- `game/arena/{cup,win,draw,lose,ring,duel}.png` *(mới — 6 file PNG `256×256` nền trong suốt)*
- `src/assets/images/{env_kit_arena_buildings,env_kit_arena_props,tile_kit_arena,arena_card_1v1,arena_card_1v2,arena_icons}.jpg` *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Thiết Kế Lại Trọn Bộ Giao Diện Màn Hình Nhà Rèn (`game/ui/forge/`)

### Đã hoàn thiện
- **Bản phác toàn màn hình Nhà rèn (`game/ui/forge/forge_mockup.png` — `1920 × 1080 PNG` & `src/assets/images/forge_mockup.jpg`):** Thiết kế lại màn hình Nhà rèn từ ảnh chụp game thực tế (`nha-ren-sung.png`, `nha-ren-ghep.png`) theo đúng chất liệu gỗ nâu đỏ, khung thép xanh chì & góc cam đinh tán của biển hiệu `sign_forge.png`. Giữ đủ bố cục 3 tab, nút đóng, 5 thẻ súng, bàn rèn hiển thị súng, 2 dải chỉ số, 3 ô nguyên liệu và 2 nút chính hoàn toàn trống chữ.
- **Phông nền xưởng rèn (`game/ui/forge/forge_back.png` — `1920 × 1080 PNG` & `src/assets/images/forge_back.jpg`):** Xưởng rèn ấm tối với lò gạch phát sáng cam êm góc trái, đe sắt trên gốc cây & giá dụng cụ góc phải, 2/3 giữa tường gỗ & sàn đá ít tương phản để ốp bảng menu lên trên.
- **Bộ 8 mảnh UI 9-slice tách nền trong suốt (`game/ui/forge/*.png` & `src/assets/images/forge_ui_kit.jpg`):**
  - `panel.png` (`650×473`), `card.png` & `card_on.png` (`476×147`), `tab.png` & `tab_on.png` (`282×170`), `button.png` & `button_off.png` (`972×141`)
  - `slot.png` (`256×256`, lòng tối, viền phẳng chính xác mã màu `#9CA3AF` để game tự đổi màu 5 bậc hiếm)
- **Bàn rèn ghép 5 món thành 1 (`game/ui/forge/merge_table.png` — `1024 × 1024 PNG` nền trong suốt & `src/assets/images/forge_merge_table.jpg`):** Bàn rèn tròn đối xứng tâm có 1 hốc lớn ở giữa, 5 hốc nhỏ xếp đều hình ngũ giác cùng vành gỗ bọc đai thép đinh tán cam, 6 hốc tối phẳng hoàn toàn trống cho hiệu ứng ghép đồ.

### Files đã thêm / chỉnh sửa
- `game/ui/forge/forge_mockup.png` (`1920×1080`), `game/ui/forge/forge_back.png` (`1920×1080`), `game/ui/forge/merge_table.png` (`1024×1024` trong suốt) *(mới)*
- `game/ui/forge/{panel,card,card_on,tab,tab_on,button,button_off,slot}.png` *(mới — 8 file PNG nền trong suốt)*
- `src/assets/images/{forge_mockup,forge_back,forge_ui_kit,forge_merge_table}.jpg` *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Hoàn Thiện Bộ Art Trang Bị Hải Cẩu & Rương Gacha (`game/gear/`)

### Đã hoàn thiện
- **Hải cẩu mặc đủ 4 món trang bị (`game/gear/seal_gear.png` — `1024 × 1024 PNG` & `src/assets/images/eq_seal_gear.jpg`):** Bảng 5 góc chuẩn mẫu `SL-01 / WHITE SEAL` có tai với tiêu đề `EQ-01 / SEAL GEAR`, hai tay trống không vũ khí, mặc đủ 4 món (mũ xanh chì 2 lỗ tai, áo gile xanh chì dưới khăn cổ cyan, quần túi hộp màu cát chừa lỗ đuôi, ủng xanh chì đế dày). Mỗi món đều có 1 dải viền rộng màu xám phẳng `#9CA3AF` để game đổi màu 5 bậc, không có đỏ hay tím.
- **4 món trang bị tách rời dựng 3D (`game/gear/gear_parts.png` — `1536 × 1024 PNG` & `src/assets/images/eq_gear_parts.jpg`):** 4 hàng × 3 góc thẳng (`FRONT · SIDE · TOP`) không có nhân vật bên trong, đồng bộ màu sắc và dải xám `#9CA3AF` với `EQ-01`, đã làm sạch nền trắng không chữ và không bóng đổ.
- **6 icon trang bị tách nền trong suốt (`game/gear/icons/*.png` — 6 file `256 × 256 PNG` & `src/assets/images/eq_gear_icons.jpg`):** `hat.png`, `vest.png`, `trousers.png`, `shoes.png`, `ring.png` (nhẫn bản xám gắn ngọc trai cyan, rỗng tâm), `necklace.png` (dây chuyền răng cá chụp xám `#9CA3AF`, rỗng vòng dây), đều rõ nét ở `64px` và có mảng `#9CA3AF` đổi màu bậc.
- **Cặp rương Gacha đóng & mở (`game/gear/chest_closed.png`, `game/gear/chest_open.png` — 2 file `512 × 512 PNG` & `src/assets/images/eq_gacha_chests.jpg`):** Rương capsule đồ chơi xanh ngọc–trắng, góc vàng và khóa dấu chân thú; bản mở nắp có lòng trống màu vàng ấm, căn chung đáy & tỷ lệ trên nền trong suốt sạch 100%.

### Files đã thêm / chỉnh sửa
- `game/gear/seal_gear.png` (`1024×1024`), `game/gear/gear_parts.png` (`1536×1024`) *(mới)*
- `game/gear/chest_closed.png` (`512×512`), `game/gear/chest_open.png` (`512×512`) *(mới — PNG nền trong suốt)*
- `game/gear/icons/{hat,vest,trousers,shoes,ring,necklace}.png` *(mới — 6 file PNG `256×256` nền trong suốt)*
- `src/assets/images/{eq_seal_gear,eq_gear_parts,eq_gear_icons,eq_gacha_chests}.jpg` *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Hoàn Thiện Trọn Bộ Bản Đồ & Mini-Map (`game/maps/`, `game/map_ui/`, `game/regions/`)

### Đã hoàn thiện
- **Bản đồ vẽ tay Mexico (`game/maps/mexico.png` — `2000 × 1200 PNG` & `src/assets/images/map_mexico.jpg`):** Vẽ lại theo đúng từng đường tường, hành lang, trụ đá mỏ, quảng trường, ốc đảo và dinh thự El Toro từ sơ đồ gốc `art/charts/mexico.png`. Đã kiểm tra đè chồng 50% (overlay QA) khớp khít 100% và kiểm tra độ rõ ở cỡ mini-map `200px`; không có chữ, icon hay sương mù.
- **Bộ 16 mảnh giao diện bản đồ tách nền trong suốt (`game/map_ui/*.png` & `src/assets/images/map_ui_sprites.jpg`):**
  - 4 biển tên khu vực trống không chữ: `pin_open.png`, `pin_last.png`, `pin_unseen.png`, `pin_locked.png`
  - 7 ký hiệu mốc bản đồ: `mark_player.png`, `mark_blak.png`, `mark_enemy.png`, `mark_boss.png`, `mark_exit.png`, `mark_flag_up.png`, `mark_flag_down.png`
  - 3 đám mây che sương mù: `cloud_wide.png`, `cloud_round.png`, `cloud_small.png`
  - 2 khung viền đục rỗng trong suốt ở giữa: `frame_map.png`, `frame_minimap.png`
- **Tranh thẻ chọn vùng Mexico (`game/regions/mexico.png` — `1600 × 900 PNG` & `src/assets/images/region_mexico.jpg`):** Góc nhìn 3/4 cao bao quát cả 5 phân khu, xe bán tải xanh chạy sang phải, dải tối êm ở 1/5 cạnh dưới để đè tên vùng, không nhân vật và không chữ.
- **Bản đồ vẽ tay Nhà Giam (`game/maps/prison.png` — `2272 × 768 PNG` & `src/assets/images/map_prison.jpg`):** Vẽ lại khớp khít 100% sơ đồ `art/charts/prison.png` (5 buồng giam, cửa laser đỏ, phòng gác, sân đêm đèn rọi, tháp canh, thanh chắn & xe bán tải xanh thoát ngục), đã kiểm tra đè chồng 50% và độ rõ ở cỡ `200px`.

### Files đã thêm / chỉnh sửa
- `art/charts/mexico.png`, `art/charts/prison.png` *(mới — sơ đồ gốc đã cắt sạch viền trình duyệt)*
- `game/maps/mexico.png` (`2000×1200`), `game/maps/prison.png` (`2272×768`) *(mới)*
- `game/regions/mexico.png` (`1600×900`) *(mới)*
- `game/map_ui/{pin_open,pin_last,pin_unseen,pin_locked,mark_player,mark_blak,mark_enemy,mark_boss,mark_exit,mark_flag_up,mark_flag_down,cloud_wide,cloud_round,cloud_small,frame_map,frame_minimap}.png` *(mới — 16 file PNG nền trong suốt)*
- `src/assets/images/{map_mexico,map_prison,region_mexico,map_ui_sprites}.jpg` *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Thiết Kế Lại Bộ 5 Bảng Tên Nhà Đồng Bộ Phong Cách Đảo Căn Cứ (`game/ui/signs/*.png`)

### Đã hoàn thiện
- **Bộ 6 file UI bảng tên nhà trống nền trong suốt (`game/ui/signs/*.png` & `src/assets/images/ui_building_signs.jpg`):** Thiết kế lại toàn bộ 5 bảng tên theo đúng phong cách gỗ/kim loại vẽ tay viền nâu đậm, cel-shading lì 2–3 tông đồng nhất với đảo căn cứ, gọn gàng không che mái/ống khói và có lòng bảng rộng để dev render chữ động:
  - `sign_house.png` (Nhà chính — gỗ chạm viền mái xanh dương + sao vàng)
  - `sign_garage.png` (Nhà xe — ô-liu + sọc vàng-đen + huy hiệu bánh xe)
  - `sign_forge.png` (Nhà rèn — khung sắt + góc cam + đe búa, bỏ khung gỗ treo che ống khói)
  - `sign_arena.png` (Đấu trường — gỗ thô + đất nung + khiên dấu chân thú, bỏ cột rào che sân)
  - `sign_gacha.png` (Nhà gacha — khung xanh ngọc–vàng đính sao + quả cầu trứng)
  - `sign_lock.png` (Dây xích & ổ khóa vàng rời để bật/tắt trạng thái khóa sạch sẽ, không đè chữ)
- **Phối cảnh minh họa trực tiếp trên ảnh chụp game (`src/assets/images/base_signs_preview.jpg`):** Trình bày trước–sau cách đặt 5 bảng tên mới cùng ổ khóa gọn dưới mép bảng trên đảo căn cứ.

### Files đã thêm / chỉnh sửa
- `game/ui/signs/{sign_house,sign_garage,sign_forge,sign_arena,sign_gacha,sign_lock}.png` *(mới — 6 file PNG nền trong suốt)*
- `src/assets/images/ui_building_signs.jpg`, `src/assets/images/base_signs_preview.jpg` *(mới)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Vẽ Lại 3 Bộ Chuẩn `SL-01 / WHITE SEAL` Có Tai Xanh Tím (4 Chân Dung Tách Nền Đậm · `app_icon` · `key_art` 1920×1080)

### Đã hoàn thiện
- **Chốt thống nhất nhân vật theo `SL-01 / WHITE SEAL`** (hai tai tròn xanh tím, mặt trắng trơn không mõm xám, không ria, mũi nâu nhỏ, khăn cổ cyan, đuôi cuộn phồng chóp xanh trời) cho toàn bộ 3 hạng mục bị lệch ở đợt trước:
  1. **4 Chân dung Hải Cẩu (`game/portraits/seal_{smirk,panic,bored,proud}.png` & `src/assets/images/portrait_seal.jpg`):** Vẽ trên phông màu đỏ thẫm (dark magenta chroma) rồi tách nền trong suốt `512×512 PNG`, giữ nguyên 100% mảng vai trắng và mép dưới không bị xóa lẹm, cùng cỡ và góc nhìn với bộ Blak.
  2. **Icon ứng dụng (`game/app_icon.png` & `src/assets/images/app_icon.jpg`):** `1024×1024` full-bleed, SL-01 nháy mắt cười khẩy cầm súng lục vàng bên má, gói gọn đầu + 2 tai xanh tím + súng trong vòng tròn an toàn 2/3 trên nền song sắt bẻ cong & đèn còi đỏ.
  3. **Bìa màn ngang 16:9 (`game/key_art.png` `1920×1080` & `src/assets/images/key_art.jpg`):** SL-01 có tai xanh tím & đuôi cuộn xanh trời bắn súng lục vàng cùng BK-02 Blak phá cổng nhà giam Mafia, chừa khoảng trống góc trên trái cho Logo.

### Files đã ghi đè / chỉnh sửa
- `game/portraits/seal_smirk.png`, `seal_panic.png`, `seal_bored.png`, `seal_proud.png` *(ghi đè — 512×512 PNG nền trong suốt tách từ phông đậm)*
- `game/app_icon.png` *(ghi đè — 1024×1024 PNG)*
- `game/key_art.png` *(ghi đè — 1920×1080 PNG)*
- `src/assets/images/portrait_seal.jpg`, `app_icon.jpg`, `key_art.jpg` *(ghi đè)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Hoàn Tất Trọn Bộ 14 Prompt: Hình Bìa 16:9 (`key_art`), Hải Cẩu V2 (`sheet_white_seal_v2`), 5 Công Trình Tách Rời (`game/buildings/`) & Chó Săn 4 Chân (`hound`)

### Đã hoàn thiện
- **Ưu tiên 4 (Hoàn tất) — Hình Bìa Màn Ngang 16:9:**
  - `key_art.jpg` & `game/key_art.png` (**KEY-01**): Bìa chính thức màn ngang 16:9 (Hải Cẩu khăn cyan trượt bụng bắn súng vàng, Mèo Blak khăn vàng chạy song song, cổng nhà giam bung vỡ đèn còi đỏ, đám Mafia ngã nhào, chừa khoảng trống xanh đen góc trên trái đặt Logo).
- **Tùy chọn (Mục 14) — Hải Cẩu V2 Chuẩn Sinh Học:**
  - `sheet_white_seal_v2.jpg` & `game/turnaround/seal_v2.png` (**SL-01 V2**): Bảng 5 góc (`FRONT · BACK · SIDE · TOP · 3/4 VIEW`) đầu tròn trơn không tai, ria mép rõ, hai vây trước trống hoàn toàn không vũ khí, đuôi vây chẻ đôi chóp xanh trời xòe sau.
- **Hoàn tất các món bổ trợ từ spec đầu tiên (`game/buildings/` & `game/turnaround/hound.png`):**
  - `env_kit_base_five_buildings.jpg` + **5 file PNG nền trong suốt `512×512`** tại `game/buildings/`: `house.png`, `forge.png`, `garage.png`, `gacha.png`, `arena.png`.
  - `turnaround_hound.jpg` & `game/turnaround/hound.png`: Bản xoay orthographic Chó Săn Mafia 4 chân + 4 tư thế hành động.

### Files đã thêm / chỉnh sửa
- `src/assets/images/key_art.jpg`, `sheet_white_seal_v2.jpg`, `env_kit_base_five_buildings.jpg`, `turnaround_hound.jpg` *(mới)*
- `game/key_art.png`, `game/turnaround/seal_v2.png`, `game/turnaround/hound.png` *(mới)*
- `game/buildings/{house,forge,garage,gacha,arena}.png` *(mới — 5 công trình nền trong suốt `512×512`)*
- `src/art/artData.ts`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Hoàn Thiện Ô Nền Các Khu (`tile_kit_zones`), 23 Icon Trong Suốt (`game/icons/`), 8 Chân Dung Hội Thoại (`game/portraits/`) & Icon Ứng Dụng (`app_icon`)

### Đã hoàn thiện
- **Ưu tiên 2 (Hoàn tất) — Ô Nền Đa Khu Vực & 14 Icon Chính:**
  - `tile_kit_zones.jpg` (**ENV-06D**): 6 ô nền seamless lưới 3×2 (bê tông nhà giam, sân giam vệt lốp, nền mỏ bạc, sàn caro dinh thự, cỏ vườn hoa, sàn kho báu tím chỉ vàng), tích hợp sẵn công cụ **Cắt Sẵn Từng Ô (`TileSlicerPanel`)** tải rời từng ô `512×512 PNG`.
  - `icon_kit_main.jpg` (**UI-01**) + **14 file PNG nền trong suốt `256×256`** tại `game/icons/`: `gold.png`, `metal.png`, `plastic.png`, `diamond.png`, `exp.png`, `bag.png`, `heart.png`, `fish_bomb.png`, `blizzard.png`, `slide.png`, `reload.png`, `swap.png`, `crate.png`, `exit.png`.
- **Ưu tiên 3 (Hoàn tất) — 9 Icon Ký Hiệu HUD & 8 Chân Dung Hội Thoại:**
  - `icon_kit_signs.jpg` (**UI-02**) + **9 file PNG nền trong suốt `256×256`** tại `game/icons/`: `skull.png`, `clock.png`, `bullet.png`, `loud.png`, `note.png`, `warn.png`, `horns.png`, `check.png`, `pause.png`.
  - `portrait_seal.jpg` (**UI-03**) + **4 file PNG nền trong suốt `512×512`** tại `game/portraits/`: `seal_smirk.png`, `seal_panic.png`, `seal_bored.png`, `seal_proud.png`.
  - `portrait_blak.jpg` (**UI-04**) + **4 file PNG nền trong suốt `512×512`** tại `game/portraits/`: `blak_calm.png`, `blak_whisper.png`, `blak_tired.png`, `blak_smile.png`.
- **Ưu tiên 4 (Đợt 1) — Icon Ứng Dụng Mobile:**
  - `app_icon.jpg` & `game/app_icon.png` (**APP-01**): Biểu tượng game vuông `1024×1024` tràn viền (Hải Cẩu nháy mắt cười khẩy cầm súng vàng, song sắt bẻ cong & đèn còi đỏ).

### Files đã thêm / chỉnh sửa
- `src/assets/images/tile_kit_zones.jpg`, `icon_kit_main.jpg`, `icon_kit_signs.jpg`, `portrait_seal.jpg`, `portrait_blak.jpg`, `app_icon.jpg` *(mới)*
- `game/icons/*.png` *(mới — 23 file icon nền trong suốt `256×256` đúng thứ tự spec)*
- `game/portraits/*.png` *(mới — 8 file chân dung nền trong suốt `512×512` của Seal & Blak)*
- `game/app_icon.png` *(mới — icon app `1024×1024 PNG`)*
- `src/art/artData.ts`, `src/App.tsx`, `CHANGELOG.md` *(sửa)*

---

## [2026-12-24] — Bổ Sung 3 Quái Mới (`MF-08`, `MF-09`, `MF-10`), 3 Bộ Đồ Vật Môi Trường (`Mỏ Bạc · Dinh Thự · Nhà Giam`) & Bộ Bản Xoay `game/turnaround/`

### Đã hoàn thiện
- **Ưu tiên 1 — 3 Bảng 5 Góc Quái Mới (Lưu đúng tên file trong `src/assets/images/` & xuất PNG vào `game/turnaround/`):**
  - `sheet_mafia_scorpion.jpg` (**MF-08 / SCORPION**): Bọ cạp sa mạc mập đỏ thẫm, càng lớn, ngòi độc tím & nơ cổ tím (Rừng Xương Rồng & Mỏ Bạc).
  - `sheet_mafia_vulture.jpg` (**MF-09 / VULTURE**): Kền kền bắn tỉa đầu hói hồng, vòng lông cổ trắng, áo lông tím & súng bắn tỉa nòng dài (Làng · Mỏ Bạc · Dinh Thự).
  - `sheet_mafia_el_toro.jpg` (**MF-10 / EL TORO**): Trùm Bò Dinh Thự vai khổng lồ, cặp sừng kem, khuyên mũi vàng, vest đỏ thẫm, xích vàng & nắm đấm tay không.
- **Ưu tiên 2 (Đợt 1) — 3 Bộ Đồ Vật Môi Trường Tách Rời Nền Trắng (`16:9`):**
  - `env_kit_mexico_mine.jpg` (**ENV-06A · Khu Mỏ Bạc**): 8 prefab (lưới 4×2) — cửa hầm mỏ, xe goòng đầy/lật, đường ray, khung chống treo đèn, cụm quặng tinh thể xanh, xẻng cuốc mũ, thùng thuốc nổ.
  - `env_kit_mexico_mansion.jpg` (**ENV-06B · Dinh Thự El Toro**): 10 prefab (lưới 5×2) — tường thẳng/góc mái ngói tím, cổng vòm cờ tím, cột đá, đài phun nước 2 tầng, chậu Agave, hàng rào hoa, tượng bò vàng, cửa kho báu, thảm tím viền vàng.
  - `env_kit_prison_interior.jpg` (**ENV-06C · Đồ Trong Nhà Giam**): 10 prefab (lưới 5×2) — giường tầng, dãy tủ sắt, cổng laser đỏ, chòi gác đèn pha, ụ bao cát, tường kẽm gai, lưới sàn, bảng nút đỏ, bàn băng sắt, xô cây lau.
- **Bản Xoay Chuẩn Dựng `.glb` Không Vũ Khí (`game/turnaround/*.png` cho `tools/pull_art.sh`):**
  - Xuất đủ 9 file PNG sạch tên không số ngẫu nhiên: `seal.png`, `blak.png`, `weasel.png`, `fox.png`, `wolf.png`, `weapons.png`, `vulture.png`, `scorpion.png`, `el_toro.png`.

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_mafia_vulture.jpg`, `sheet_mafia_scorpion.jpg`, `sheet_mafia_el_toro.jpg` *(mới)*
- `src/assets/images/env_kit_mexico_mine.jpg`, `env_kit_mexico_mansion.jpg`, `env_kit_prison_interior.jpg` *(mới)*
- `src/assets/images/turnaround_seal.jpg`, `turnaround_blak.jpg`, `turnaround_weasel.jpg`, `turnaround_fox.jpg`, `turnaround_wolf.jpg`, `turnaround_weapons.jpg` *(mới)*
- `game/turnaround/{seal,blak,weasel,fox,wolf,weapons,vulture,scorpion,el_toro}.png` *(mới — 9 file PNG chuẩn `pull_art.sh`)*
- `src/art/artData.ts` *(sửa)* — Tích hợp toàn bộ 12 bảng art mới vào `TURNAROUND_BOARDS`, `ENV_ASSET_BOARDS`, `WEAPON_BOARDS`
- `CHANGELOG.md` *(sửa)* — Ghi nhận chi tiết đợt cập nhật

---

## [2026-12-23] — Thêm Kẻ Địch Heo Rừng Mặc Vest Cầm Shotgun (`MF-07 / MAFIA BOAR`)

### Đã hoàn thiện
- **MF-07 / MAFIA BOAR (Nhân vật mới · 5 Góc Dựng 3D):** Thiết kế gã hộ vệ Mafia tầm gần — Heo Rừng đỏ thẫm chuẩn Hướng A, vai rộng (~1.25× lính thường), mặc bộ vest tím than lịch lãm (sơ mi trắng, cà vạt đỏ), cặp nanh ngà cong, bờm đầu dựng tối màu, đuôi xoắn và hai tay cầm **khẩu Shotgun bơm báng gỗ** đồng bộ 100% không gian 3D trên cả 5 góc (`FRONT · BACK · SIDE · TOP · 3/4 VIEW`).
- Đã lọc loại bản thử `v1` (lỗi súng nằm sau gáy ở góc `TOP`), chốt bản `v2` sạch lỗi và đưa lên đầu tab **5 Góc 3D (9)**, đồng bộ tự động vào file xuất Báo Cáo Hướng A.

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_mafia_boar_v2_1798082053754.jpg` *(mới)* — Bảng 5 góc MF-07 Heo Rừng Mặc Vest Cầm Shotgun (bản chọn chính thức)
- `src/art/artData.ts` *(sửa)* — Thêm `MF-07 / MAFIA BOAR` lên đầu `TURNAROUND_BOARDS`
- `src/App.tsx` *(sửa)* — Đặt tab mặc định hiển thị `turnarounds` để xem ngay nhân vật mới
- `CHANGELOG.md` *(sửa)* — Ghi nhận đợt cập nhật mới

---

## [2026-12-23] — Bộ Ghép Map Hoàn Chỉnh Cho Dev: Tileset Cắt Rời (Nền · Đường · Sông · Đá Cuội), Cầu Modular & Vách Đá Biên Map (`ENV-05A → ENV-05D`)

### Đã hoàn thiện
- **ENV-05A · Tileset Top-Down 12 Ô Cắt Rời (Nền Đất · Đường Đá · Quảng Trường):** Chuyển sang dạng ô vuông phẳng 100% (4×3) kèm công cụ **Cắt Sẵn Từng Ô Rời (`TileSlicerPanel`)** cho dev bấm tải trực tiếp từng ô `512×512 PNG` sạch viền đen.
- **ENV-05B · Tileset Sông, Suối, Đá Cuội & Lối Lội Suối (8 Ô Cắt Rời):** Sông thẳng, khúc cua 90°, giao nhánh, hồ ốc đảo, suối nông xếp phiến đá bước chân, bờ đá cuội, cụm đá giữa dòng và đầu nguồn có sậy — tích hợp sẵn công cụ cắt tải từng ô `512×512 PNG`.
- **ENV-05C · Bộ Cầu Chia Khối Modular (8 Khối):** Tách riêng Đầu cầu · Nhịp giữa lặp vô hạn · Cầu gãy · Trụ lan can cho cả **Cầu gỗ sa mạc**, **Cầu đá vòm Adobe**, **Cầu ván suối nhỏ** và **Cọc buộc dây/đèn lồng đầu cầu**.
- **ENV-05D · Vách Đá Cao Độ, Bậc Thang, Hàng Rào & Biên Bản Đồ (8 Khối):** Vách đá thẳng, vách đá góc 90°, bậc thang nối tầng cao, cổng hẻm núi đá, tường Adobe góc L, hàng rào gỗ nguyên/gãy, chốt chặn Mafia tím-đỏ và bãi đáp/điểm xuất phát.
- **Cẩm Nang 8 Lớp Ghép Bản Đồ Hoàn Chỉnh Cho Dev:** Thêm bảng hướng dẫn trực quan 8 lớp bắt buộc (từ Nền đất → Đường → Sông suối → Cầu → Vách đá/Biên map → Vật cản → Thực vật → Mốc gameplay) ngay đầu tab **Môi Trường** và trong file xuất Báo Cáo Hướng A.

### Files đã thêm / chỉnh sửa
- `src/assets/images/tile_kit_mexico_roads_1798081261130.jpg` *(mới)* — Tileset ENV-05A 12 ô nền đất, đường đá & quảng trường
- `src/assets/images/tile_kit_mexico_river_1798081257496.jpg` *(mới)* — Tileset ENV-05B 8 ô sông, suối, đá cuội & lối lội suối
- `src/assets/images/env_kit_mexico_bridges_1798081264686.jpg` *(mới)* — Bộ ENV-05C 8 khối cầu gỗ & cầu đá Adobe ghép nối
- `src/assets/images/env_kit_mexico_boundaries_1798081265157.jpg` *(mới)* — Bộ ENV-05D 8 khối vách đá, bậc thang, hàng rào & biên bản đồ
- `src/components/TileSlicerPanel.tsx` *(mới)* — Công cụ tự động tách lưới và tải rời từng ô vuông 512×512 PNG cho dev
- `src/art/artData.ts` *(sửa)* — Thêm `TileSliceSpec`, `MAP_ASSEMBLY_LAYERS` và 4 bộ `ENV-05A` → `ENV-05D`
- `src/components/ArtBibleView.tsx` *(sửa)* — Tích hợp `TileSlicerPanel` và khung Checklist 8 Lớp Ghép Map trong tab Môi Trường
- `CHANGELOG.md` *(sửa)* — Ghi nhận đợt cập nhật mới

---

## [2026-12-23] — Thêm Nền Đất, Đường Đá & Thảm Bụi Cỏ Sa Mạc Mexico (`ENV-04C`, `ENV-04D`)

### Đã hoàn thiện
- **ENV-04C · Nền Đất, Đường Đá Lát & Gạch Quảng Trường Mexico (6 ô modular):** Nền đất cát khô nứt nhẹ, nền đất đỏ pha sỏi, đường đất mòn có vệt bánh xe, đường lát đá cuội thẳng, ô cua đường đá lát và sân gạch vuông đất nung bo viền đá.
- **ENV-04D · Bụi Cỏ, Thực Vật & Đá Ven Đường Mexico (8 prefab):** Bụi cỏ khô vàng, bụi cây sa mạc lá ô-liu, bụi cỏ lăn Tumbleweed, cây thùa Agave, xương rồng tai thỏ nở hoa, cụm xương rồng cầu + sỏi đỏ, cây bụi hoa giấy sa mạc thấp và cụm đá cát kèm cành gỗ khô.
- Đưa `ENV-04C` và `ENV-04D` lên đầu tab **Môi Trường (8)** (bộ lọc `Vùng 1 Mexico (5)` tự động cập nhật) và đồng bộ file xuất Báo Cáo Hướng A.

### Files đã thêm / chỉnh sửa
- `src/assets/images/env_kit_mexico_terrain_1798080404609.jpg` *(mới)* — Bộ ENV-04C Nền đất, đường đá & gạch phố Mexico
- `src/assets/images/env_kit_mexico_foliage_1798080406691.jpg` *(mới)* — Bộ ENV-04D Bụi cỏ khô, Agave, xương rồng & đá ven đường Mexico
- `src/art/artData.ts` *(sửa)* — Thêm `ENV-04C` và `ENV-04D` vào đầu `ENV_ASSET_BOARDS`
- `src/App.tsx` *(sửa)* — Đặt tab mặc định hiển thị `assets` để xem ngay 2 bộ nền đất & thực vật Mexico mới
- `CHANGELOG.md` *(sửa)* — Ghi nhận đợt cập nhật mới

---

## [2026-12-23] — Cập Nhật Cáo Sa Mạc Cầm Súng Trường (`MF-02`) & Thêm Thỏ Cầm Súng Ngắn (`MF-06`)

### Đã hoàn thiện
- **MF-02 / DESERT FOX (Cập nhật vũ khí):** Thay hoàn toàn khẩu minigun cũ bằng **súng trường AK-47 báng gỗ băng cong** đồng bộ cả 5 góc (`FRONT · BACK · SIDE · TOP · 3/4 VIEW`), giữ nguyên 100% tạo hình Cáo Sa Mạc đội nón Sombrero và áo gi-lê logo xương rồng, tách biệt hẳn với Sói Boss (`MF-03`).
- **MF-06 / BANDIT RABBIT (Nhân vật mới · 5 Góc Dựng 3D):** Thiết kế phản diện Thỏ băng đảng phe Mafia lông đỏ thẫm, đôi tai dài bất đối xứng (1 dựng, 1 gập chóp), khăn cổ tím và cầm **1 khẩu súng ngắn quá khổ** bên tay phải chuẩn cả 5 góc (đã lọc bỏ bản thử v1 bị lỗi thiếu súng góc SIDE / 2 súng góc TOP, chốt bản v2 sạch lỗi).
- Đưa `MF-06` và `MF-02 (bản mới)` lên vị trí đầu tab **5 Góc 3D (8)** và tự động cập nhật file xuất Báo Cáo Hướng A.

### Files đã thêm / chỉnh sửa
- `src/assets/images/sheet_mafia_fox_rifle_v1_1798049180886.jpg` *(mới)* — Bảng 5 góc MF-02 Cáo Sa Mạc bản cập nhật cầm súng trường
- `src/assets/images/sheet_mafia_rabbit_v2_1798049178444.jpg` *(mới)* — Bảng 5 góc MF-06 Thỏ cầm súng ngắn (bản chọn chính thức)
- `src/art/artData.ts` *(sửa)* — Cập nhật ảnh & mô tả `MF-02 / DESERT FOX`, thêm `MF-06 / BANDIT RABBIT` lên đầu `TURNAROUND_BOARDS`
- `src/App.tsx` *(sửa)* — Đặt tab mặc định hiển thị `turnarounds` để kiểm tra ngay 2 bảng nhân vật mới
- `CHANGELOG.md` *(sửa)* — Ghi nhận đợt cập nhật mới

---

## [2026-12-23] — Mở Rộng Asset Mexico (Xe Cộ · Container · Trạm Xăng · Trang Trí) & Phản Diện Tắc Kè Cao Bồi (`MF-05`)

### Đã hoàn thiện
- **ENV-04A · Xe Cộ, Container, Thùng Hàng & Trạm Xăng Dầu Sa Mạc:** Trạm xăng mái cam-vàng 2 trụ bơm retro, Container đỏ gỉ sét đóng kín, Container xanh ngọc mở cửa, Xe bán tải sa mạc màu cam, Xe van Mafia tông tím–đỏ, cụm thùng gỗ + pallet đai buộc + 2 thùng phuy dầu.
- **ENV-04B · Vật Trang Trí Đậm Chất Mexico:** Dây cờ Papel Picado, xe đẩy Taco mái sọc, Piñata lừa treo cột, bình gốm đất nung & đàn guitar, cổng vòm chuông Adobe, biển chỉ đường gỗ, bánh xe ngựa & đầu lâu bò cách điệu, cột đèn lồng Adobe, ghế băng phủ khăn thổ cẩm cùng cụm tiểu cảnh phụ (hồ lô, thảm dệt, xương rồng cầu, cối đá, chùm ớt đỏ).
- **MF-05 / COWBOY GECKO (5 Góc Dựng 3D):** Phản diện Tắc Kè Cao Bồi phe Mafia (mũ cao bồi tím ngôi sao vàng, áo poncho viền vàng, cầm song súng lục ổ quay đối xứng cả 5 góc `FRONT · BACK · SIDE · TOP · 3/4 VIEW` — đã soi và loại bản thử v1 bị thừa súng ở góc TOP, chốt bản v2 sạch lỗi).
- Cập nhật bộ đếm lọc khu vực động trong tab **Môi Trường** (`Vùng 1 Mexico (3)`) và cập nhật file xuất Báo Cáo Hướng A.

### Files đã thêm / chỉnh sửa
- `src/assets/images/env_kit_mexico_logistics_1798048814612.jpg` *(mới)* — Bộ ENV-04A Xe cộ, Container, Thùng hàng & Trạm xăng
- `src/assets/images/env_kit_mexico_decor_1798048819267.jpg` *(mới)* — Bộ ENV-04B Trang trí & tiểu cảnh đậm chất Mexico
- `src/assets/images/sheet_cowboy_gecko_v2_1798048826240.jpg` *(mới)* — Bảng 5 góc MF-05 Tắc Kè Cao Bồi (bản chọn chính thức)
- `src/art/artData.ts` *(sửa)* — Thêm `MF-05 / COWBOY GECKO` lên đầu `TURNAROUND_BOARDS` và `ENV-04A`, `ENV-04B` lên đầu `ENV_ASSET_BOARDS`
- `src/components/ArtBibleView.tsx` *(sửa)* — Cập nhật bộ đếm động cho bộ lọc khu vực Môi Trường
- `src/App.tsx` *(sửa)* — Đặt tab mặc định hiển thị `assets` để xem ngay bộ Mexico mới
- `CHANGELOG.md` *(sửa)* — Ghi nhận chi tiết đợt bàn giao mới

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
