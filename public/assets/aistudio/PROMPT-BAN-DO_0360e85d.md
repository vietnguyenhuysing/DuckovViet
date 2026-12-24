# Prompt vẽ bản đồ

Cập nhật 24/12/2026. Bốn món, mỗi khung là một prompt đầy đủ, chép nguyên là chạy được. Game đang dùng hình tạm, có hình mới thì chỉ việc thay.

Cùng kiểu với các bảng cũ: màu phẳng, 2 đến 3 mảng sáng tối, viền tối mảnh, ít chi tiết.

## 1. Bản đồ Mexico (ưu tiên 1)

**Đính kèm bắt buộc:** `art/charts/mexico.png` (ảnh chụp màn chơi thật từ trên xuống). Đính kèm thêm hai hoặc ba bảng `env_kit_mexico_*` để giữ đúng kiểu nhà và cây.

Hình này dùng ở hai chỗ: bản đồ lớn ở Nhà xe và bản đồ nhỏ trong trận. Vì vậy **đường đi, vị trí nhà và vách đá phải trùng khít với ảnh mẫu**, nếu lệch thì chấm hải cẩu sẽ đi xuyên tường.
```
Repaint the attached top-down game map as a polished illustrated mobile game map, 2000x1200, exact 5:3 ratio. STRICT LAYOUT: keep every walkable area, corridor, wall edge, rock pillar, building, road and pond at exactly the same position, size and shape as in the attached image, edge to edge, no cropping, no rotation, no perspective, no added border. Strict orthographic view from straight above, north at the top. The five zones must be told apart at a glance by color: bottom left, an old car lot on warm sand with rows of rusty wrecked cars and a blue pickup truck at the far left; bottom right, a cactus forest on orange sand with green cacti, red rock pillars and one small oasis with palm trees; top right, a Mexican village with terracotta and pink flat roofs around a red tiled plaza with a fountain; top middle, a silver mine on purple-grey rock with rails, ore carts and pale crystals; top left, a luxury mansion with a cream checkered floor, purple carpet, a bull emblem and a green garden with hedges and a fountain. Everything outside the walkable areas is dark muted rock, clearly darker than the ground, with a clean dark outline where ground meets rock. The dirt road that links the zones is easy to follow. Details are big and simple so the map still reads when shrunk to 200 pixels wide. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, no characters, no icons, no labels, no text, no compass, no fog.
```
Lưu thành `game/maps/mexico.png`.

## 2. Bộ biển, chấm và khung bản đồ (ưu tiên 1)
```
Game UI sprite sheet for a map screen, chunky cartoon style matching a mobile shooter with wooden signboards, 2048x2048, transparent background, every item separated by wide empty space, nothing overlapping, no text, no letters, no numbers. Row 1, four EMPTY zone signs with the same size and shape, wide rounded wooden signboards with a small pointed tail at the bottom center and a blank middle for text, about 3:1 wide: (a) open zone, bright cyan-blue board, (b) last visited zone, bright yellow board with a thin gold rim, (c) zone not reached yet, dull grey-teal board, (d) locked zone, dark board wrapped with a metal chain and a small golden padlock on the left. Row 2, map markers, simple and bold, readable at 24 pixels, thick dark outline: a white arrow head pointing up for the player, a round black cat head with a yellow scarf, a red round enemy dot, a purple bull skull boss marker, a cyan round badge with a car, a raised cyan flag on a pole, a lowered grey flag on a pole. Row 3, three puffy white cartoon clouds seen from above with a soft blue-grey lower edge: one wide, one round, one small. Row 4, two EMPTY frames with a fully transparent center: a wide 5:3 wooden picture frame with metal corners, and a small 9:5 rounded dark navy frame with a thin wooden rim for a minimap. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, no glossy highlights, no sparkles.
```
Cắt từng món thành PNG nền trong suốt, để vào `game/map_ui/`:
`pin_open`, `pin_last`, `pin_unseen`, `pin_locked`, `mark_player`, `mark_blak`, `mark_enemy`, `mark_boss`, `mark_exit`, `mark_flag_up`, `mark_flag_down`, `cloud_wide`, `cloud_round`, `cloud_small`, `frame_map`, `frame_minimap`.

Chữ tên khu và cấp do game tự viết lên, nên biển phải để trống.

## 3. Tranh thẻ chọn vùng Mexico (ưu tiên 2)

Hình lớn trên thẻ khi vào Nhà xe, trước khi mở bản đồ.
```
Wide region card illustration for a mobile game, 1600x900, no text, no UI, no frame. A Mexican desert land ruled by an animal mafia, seen from a high three-quarter angle: a dusty road runs from an old car lot in the foreground, past tall cacti and red rocks, through a small terracotta village with colorful paper flags, past a purple rock silver mine with rails, up to a cream mansion with purple roofs and two golden bull statues on the hill in the back. A blue pickup truck drives on the road toward the viewer's right. Warm late afternoon light, clear layers from front to back. Keep the bottom fifth calm and darker, because the name of the land is written there. No people, no animals. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, simple readable shapes.
```
Lưu thành `game/regions/mexico.png`.

## 4. Bản đồ nhà giam (ưu tiên 3)

Chỉ dùng cho bản đồ nhỏ ở màn mở đầu. **Đính kèm bắt buộc:** `art/charts/prison.png`.
```
Repaint the attached top-down game map as a polished illustrated mobile game map, 2272x768, exactly the same ratio as the attached image. STRICT LAYOUT: keep every room, wall, door, corridor, crate and vehicle at exactly the same position, size and shape as in the attached image, edge to edge, no cropping, no rotation, no perspective, no added border. Strict orthographic view from straight above. From left to right: a row of small prison cells with striped beds above a cracked concrete corridor, a red laser gate, a guard room with a navy carpet and desks, a prison yard at night with containers, wrecked cars and round pools of lamp light, a red and white barrier, and a small lot with a blue pickup truck. Everything outside the walkable areas is very dark navy, with a clean dark outline where floor meets wall. Details are big and simple so the map still reads when shrunk to 200 pixels wide. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, no characters, no icons, no labels, no text.
```
Lưu thành `game/maps/prison.png`.

## Kiểm tra trước khi giao

- Đặt hình vẽ chồng lên ảnh mẫu, để mờ một nửa: mép đường và mép tường phải trùng nhau. Đây là lỗi AI hay mắc nhất.
- Thu bản đồ còn 200 điểm ngang: vẫn thấy rõ đâu là đường đi, đâu là vách.
- Không có chữ trong hình.
