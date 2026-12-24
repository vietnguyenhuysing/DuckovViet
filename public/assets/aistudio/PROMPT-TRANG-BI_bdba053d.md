# Prompt vẽ trang bị

Cập nhật 24/12/2026. Bốn prompt, mỗi khung chép nguyên là chạy được. Súng đã có đủ hình trong `WPN-01` tới `WPN-04`, không cần vẽ thêm.

Viền của mỗi món **phải là một màu xám phẳng `#9CA3AF`**, vì game sẽ đổi màu viền đó theo năm bậc. Nhờ vậy mỗi món chỉ vẽ một lần.

## 1. Hải cẩu mặc đủ đồ (ưu tiên 1)

**Đính kèm bắt buộc:** bảng `SL-01 / WHITE SEAL` có tai.
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded cyan border frames and bold italic header "EQ-01 / SEAL GEAR". The character is exactly the attached white seal: same body, same round periwinkle-blue ears, same big curled tail with sky-blue tip, same furrowed brows, same bright cyan neck bandana. Do not redesign the character. EMPTY paws, no weapon. It now wears four pieces of homemade prison-escape gear: (1) a round slate-navy cap-style helmet with a short front brim, sitting low between the ears, both ears fully visible and sticking out through two openings; (2) a short sleeveless padded slate-navy vest with one big chest pocket, the cyan bandana lies on top of it; (3) short sand-tan cargo trousers ending at the ankles with one pocket on each leg and an opening at the back for the tail; (4) chunky dark slate boots with thick soles. Each piece has exactly one wide flat trim band in plain mid grey #9CA3AF: around the helmet edge, along the vest hem, along the trouser belt, around the top of the boots. No red and no purple anywhere. Flat matte 2-3 tone cel shading, thin closed dark outline, big readable shapes from above, minimal detail, no shadow on the ground.
```
Lưu thành `game/gear/seal_gear.png`.

## 2. Bốn món tách rời để dựng 3D (ưu tiên 1)

**Đính kèm:** hình vừa vẽ ở prompt 1.
```
Orthographic prop sheet on pure white background, 1536x1024, the four pieces of gear from the attached image shown alone, with no character and no body inside them. Four rows, one piece per row, three views per row: FRONT, SIDE facing right, TOP seen from straight above. Row 1: the slate-navy helmet with two ear openings and a short front brim. Row 2: the slate-navy sleeveless padded vest with one chest pocket. Row 3: the sand-tan cargo trousers with side pockets and a tail opening at the back. Row 4: the pair of dark slate boots with thick soles. All three views of one piece have the same scale and are aligned on one line, evenly spaced, nothing overlapping. Same colors as in the attached image, each piece with one wide flat trim band in plain mid grey #9CA3AF. Simple chunky low-poly toy-like shapes, flat matte colors, 2 to 3 tone cel shading, thin closed dark outline, minimal detail, no text, no labels, no shadow.
```
Lưu thành `game/gear/gear_parts.png`.

## 3. Sáu icon trang bị (ưu tiên 1)

**Đính kèm:** hình ở prompt 1, để mũ, giáp, quần, giày giống đồ mặc trên người.
```
Set of six game inventory icons on a transparent background, 1536x1024, 3 by 2 grid, one object per cell, centered, all the same visual size, wide empty space between them, slightly turned three-quarter front view, readable at 64 pixels: (1) slate-navy helmet with two ear openings and a short brim, (2) slate-navy sleeveless padded vest with one chest pocket, (3) sand-tan cargo trousers, (4) a pair of chunky dark slate boots, (5) a thick simple ring holding one big round cyan pearl, (6) a cord necklace with one large fish-tooth pendant. Every object has one wide flat part in plain mid grey #9CA3AF: helmet edge, vest hem, trouser belt, boot tops, the ring band, the metal cap of the pendant. No red and no purple. Chunky low-poly toy-like style, flat matte colors, 2 to 3 tone cel shading, one thick dark outline, minimal detail, no text, no letters, no background shape, no shadow.
```
Cắt từng món thành PNG nền trong suốt, để vào `game/gear/icons/`: `hat`, `vest`, `trousers`, `shoes`, `ring`, `necklace`.

## 4. Rương gacha (ưu tiên 2)
```
Game asset sheet on a transparent background, 1536x1024, two objects side by side with wide empty space between them, same size, same high three-quarter angle: the same round toy capsule treasure chest twice. Left: closed. Right: open, lid tilted back, empty inside with a flat warm yellow interior. The chest is chunky and rounded, teal and white body matching a toy capsule machine, thick yellow metal corners, one big round yellow lock shaped like a paw print on the front. No red and no purple. Simple chunky low-poly toy-like style, flat matte colors, 2 to 3 tone cel shading, thick dark outline, minimal detail, no text, no letters, no items inside, no shadow.
```
Lưu thành `game/gear/chest_closed.png`, `game/gear/chest_open.png`.

Khung ô đồ theo năm bậc và màu cột sáng khi đồ rơi thì game tự vẽ, không cần hình.
