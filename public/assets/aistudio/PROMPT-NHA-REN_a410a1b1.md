# Prompt vẽ lại màn hình Nhà rèn

Cập nhật 24/12/2026. Màn hình hiện giờ do game tự vẽ bằng khung phẳng. Bốn prompt dưới đây cho nó ra dáng một xưởng rèn, cùng kiểu với biển hiệu Nhà rèn. Mỗi khung chép nguyên là chạy được.

Màn hình mới chỉ có **một súng mang theo** và ba trang: Súng, Kỹ năng, Ghép đồ. Chữ, số, súng và món đồ do game đặt lên, nên hình **không được có chữ**.

## 1. Bản phác toàn màn hình (vẽ trước, để chốt kiểu)

**Đính kèm:** `kem-prompt/nha-ren-sung.png` (màn hình đang có) và `game/ui/signs/sign_forge.png` (biển hiệu).
```
Mobile game UI screen mock-up, landscape 16:9, 1920x1080, redesign of the attached forge screen in the material style of the attached forge sign: thick reddish-brown wooden planks framed by dark steel corners with round orange rivets. Keep the layout of the attached screen: three large tabs along the top left, a square close button at the top right, a column of five weapon cards on the left, and one big display on the right two thirds. The big display is a stone and steel workbench with an empty lit area for one weapon, below it two wide stat strips, below them three small material boxes, and at the bottom two big buttons side by side: a medium sky-blue one and a wide yellow one. Behind the panel a warm dim workshop with a glowing orange furnace on the far left and an anvil on the far right. All cards, strips, boxes and buttons are EMPTY: no text, no letters, no numbers, no weapons. Big touch-friendly shapes, wide clean margins, calm dark surfaces where text will go. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky low-poly toy-like look, minimal detail, no glossy gradients, no particles, no characters.
```
Lưu thành `game/ui/forge/forge_mockup.png`.

## 2. Phông xưởng rèn (ưu tiên 1)

**Đính kèm:** hình phác ở prompt 1.
```
Game background illustration, landscape 16:9, 1920x1080, the inside of a small cosy blacksmith workshop, matching the attached mock-up. Front view, camera slightly above. Far left: a brick furnace with a calm flat orange glow. Far right: a heavy dark anvil on a tree stump with a hammer resting on it, and a wooden rack with a few plain tools. The whole middle two thirds is an EMPTY dim wooden plank wall and a plain stone floor with very low contrast, because a menu panel covers it. Reddish-brown wood, dark blue-grey steel, warm orange light only near the furnace. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky low-poly toy-like shapes, minimal detail, no text, no letters, no characters, no weapons, no smoke, no particles.
```
Lưu thành `game/ui/forge/forge_back.png`.

## 3. Bộ khung và nút (ưu tiên 1)

**Đính kèm:** hình phác ở prompt 1 và `game/ui/signs/sign_forge.png`.
```
Game UI kit on a transparent background, 1536x1536, eight separate EMPTY plates with wide empty space between them, straight front view, perfectly horizontal and symmetrical, matching the attached forge sign: (1) a large panel frame, 4:3, dark blue-grey steel plate inside, reddish-brown wooden border, steel corners with one orange rivet each; (2) a wide low card, 4:1, dark steel with a thin wooden border; (3) the same card in its selected state with a thick sky-blue border; (4) a tab plate, 5:3, dull dark steel; (5) the same tab plate, active, bright sky blue; (6) a wide main button, 5:1, warm yellow with a slightly darker lower edge; (7) the same button switched off, dull dark steel; (8) a square item slot, 1:1, dark inside, with one wide flat rim in plain mid grey #9CA3AF. The edges and the middle of every plate are plain and even so that it can be stretched; all decoration sits in the corners only. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, minimal detail, no text, no letters, no icons, no gradients, no shadow.
```
Cắt từng tấm thành PNG nền trong suốt trong `game/ui/forge/`: `panel`, `card`, `card_on`, `tab`, `tab_on`, `button`, `button_off`, `slot`.

Viền ô đồ phải đúng màu xám `#9CA3AF`: game sẽ đổi màu viền đó theo năm bậc.

## 4. Bàn ghép năm món thành một (ưu tiên 2)

**Đính kèm:** hình phác ở prompt 1.
```
Single game UI illustration on a transparent background, 1024x1024, straight front view: a round forging table for merging items. In the middle one large round EMPTY socket on top of a dark steel anvil plate. Around it five smaller round EMPTY sockets, evenly spaced on a circle like the points of a star, each connected to the middle by one short straight groove. Reddish-brown wooden outer ring with dark steel fittings and orange rivets, matching the attached mock-up. The grooves are plain flat dark steel, not glowing. All six sockets are dark, flat and completely empty. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky toy-like look, minimal detail, no text, no letters, no numbers, no items, no particles, no shadow.
```
Lưu thành `game/ui/forge/merge_table.png`. Có hình này thì trang Ghép đồ sẽ cho năm món bay vào giữa rồi hiện món mới.
