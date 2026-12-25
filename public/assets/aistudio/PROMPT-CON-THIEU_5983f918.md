# Prompt các hình còn thiếu

Cập nhật 25/12/2026. Tổng cộng 9 lần vẽ, ra 14 hình. Game đang có hình tạm cho tất cả nên **không gấp**, vẽ xong hình nào gửi hình đó cũng được.

**Cách dùng:** mỗi khung bên dưới là một lần vẽ. Chép nguyên khung cho agent, kèm các hình ở dòng "Đính kèm" (đường dẫn tính từ thư mục gốc của repo `DuckovViet`), rồi lưu vào đúng tên đã ghi và đẩy lên repo.

| Ưu tiên | Hình | Lưu thành |
|---|---|---|
| 1 | Trưởng trại giam, trùm cuối màn nhà giam | `src/assets/images/sheet_prison_warden.jpg` |
| 2 | Bàn tay chỉ trong hướng dẫn | `game/icons/hand.png` |
| 2 | Cần gạt tắt laser | `game/icons/switch.png` |
| 2 | Bản đồ khu | `game/icons/zone_map.png` |
| 2 | Sơ đồ rương | `game/icons/chest_map.png` |
| 3 | Mảnh bản đồ kho báu | `game/story/map_piece.png` |
| 3 | Nhà rèn: năm tấm lẻ | `game/ui/forge/`: `button_blue.png`, `strip.png`, `box.png`, `close.png`, `niche.png` |
| 3 | Nhà rèn: khung lớn ruột gỗ | `game/ui/forge/panel.png` (đè hình cũ) |
| 3 | Nhà rèn: hai tab không gờ | `game/ui/forge/tab.png`, `tab_on.png` (đè hình cũ) |

---

## 1. Trưởng trại giam (ưu tiên 1)

Trong game đang mượn con heo rừng `MF-07`. Bản này vẫn là heo rừng để dùng lại được chuyển động, nhưng mặc đồng phục cai ngục để nhìn là biết trùm nhà giam.

**Đính kèm:** `src/assets/images/sheet_mafia_boar_v2_1798082053754.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded crimson border frames and bold italic header "MF-11 / PRISON WARDEN". The same boar species as the attached sheet, but a bigger and older boss: dark red fur, very wide barrel chest and heavy shoulders, short thick legs, two large curved cream tusks, one tusk chipped, a scar across one eyebrow, bushy purple sideburns. He wears a prison warden uniform: a dark purple peaked cap with a small gold badge, a long dark purple officer coat with two rows of big gold buttons and gold shoulder pads, a wide black belt with a big ring of keys hanging at the hip, black boots. He holds the same pump shotgun with a wooden stock as in the attached sheet across his body with both hands. The cap, the gold shoulder pads and the tusks are clearly visible in the TOP view. Same family as MF-01 Weasel and MF-03 Wolf Boss: mafia red and purple, angry frown. Flat matte 2-3 tone cel shading, thin closed dark outline, minimal detail, no shadow on the ground.
```

---

## 2. Bàn tay chỉ (ưu tiên 2)

Hiện trong bài hướng dẫn, chỉ vào nút cần chạm. **Đầu ngón trỏ phải nằm ở phía trên bên trái**, vì game canh đầu ngón vào giữa nút.

**Đính kèm:** `game/icons/bag.png`
```
Single game icon on a transparent background, 512x512, one white cartoon glove hand pointing with the index finger, the other fingers curled into the palm, short bright blue cuff (#0EA5E9) at the wrist. The hand is tilted so that the index fingertip is in the upper left and the cuff is in the lower right, filling most of the image. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, matching the attached icon, readable at 48 pixels. No text, no letters, no motion lines, no circle, no shadow on the ground.
```

## 3. Cần gạt (ưu tiên 2)

**Đính kèm:** `game/icons/bag.png`
```
Single game icon on a transparent background, 512x512, one chunky hand lever switch seen from a slight three-quarter front angle, filling most of the image: a thick rounded golden yellow metal base (#FACC15) with a dark slot in the middle, a short grey steel stick leaning to the right and a big round red knob on top (#DC2626). Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), toy-like look, matching the attached icon, readable at 48 pixels. No text, no letters, no arrows, no sparks, no shadow on the ground.
```

## 4. Bản đồ khu (ưu tiên 2)

Nhặt được thì cả khu hiện rõ trên bản đồ. Không vẽ dấu X hay rương, để khỏi lẫn với hình số 5.

**Đính kèm:** `game/icons/bag.png`
```
Single game icon on a transparent background, 512x512, one unfolded paper map with two vertical folds seen from the front, slightly tilted, filling most of the image: warm cream paper (#F3D596), on it a very simple floor plan of three connected brown rooms and one thick bright blue path (#0EA5E9) leading through them. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, matching the attached icon, readable at 48 pixels. No X mark, no treasure chest, no text, no letters, no compass, no shadow on the ground.
```

## 5. Sơ đồ rương (ưu tiên 2)

Nhặt được thì mọi rương hiếm của khu hiện trên bản đồ. Cùng tờ giấy với hình số 4 để nhìn ra một bộ.

**Đính kèm:** hình số 4 vừa vẽ xong và `src/assets/images/eq_gacha_chests.jpg`
```
Single game icon on a transparent background, 512x512, the same unfolded cream paper map as in the attached map icon, same size, same tilt and same folds, but instead of the rooms and the path it shows one big closed turquoise treasure chest with golden metal corners in the middle, in the style of the attached chests, and one bold red X mark (#DC2626) in the upper right corner of the paper. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, readable at 48 pixels. No text, no letters, no path, no sparkles, no shadow on the ground.
```

---

## 6. Mảnh bản đồ kho báu (ưu tiên 3)

El Toro rơi ra. Chỉ là nửa tấm, nửa kia nằm chỗ trùm vùng sau, nên phải thấy rõ mép bị xé.

**Đính kèm:** `game/icons/bag.png`
```
Single game icon on a transparent background, 1024x1024, one torn LEFT HALF of an old treasure map: warm cream parchment (#F3D596) with darker worn edges, the right edge ripped in a clear jagged tear. On it: a small brown mountain, one green cactus, a round blue start mark at the lower left, and a red dashed path that runs to the torn edge and is cut off there. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, matching the attached icon. No X mark, no text, no letters, no shadow on the ground.
```

---

## 7. Nhà rèn: năm tấm lẻ (ưu tiên 3)

Đang cắt tạm từ hình phác nên hơi mềm nét.

**Đính kèm:** `game/ui/forge/forge_mockup.png` và `game/ui/forge/button.png`.
```
Game UI kit on a transparent background, 1536x1536, five separate EMPTY plates with wide empty space between them, straight front view, perfectly horizontal and symmetrical, copied from the attached mock-up: (1) a main button, 5:2, sky blue with a slightly darker blue lower edge, same shape and outline as the attached yellow button; (2) a very low wide strip, 10:1, plain very dark steel #2E2830 with small rounded corners and a thin darker outline; (3) a small material box, 3:1, very dark inside with a chunky grey steel rim; (4) a square close button plate, 1:1, reddish-brown inside with a chunky grey steel rim, NO cross on it; (5) a display niche, 3:1, a plain warm beige lit back wall between two chunky grey stone pillars, one thin light bar along the top. The edges and the middle of every plate are plain and even so that it can be stretched; all decoration sits in the corners only. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, minimal detail, no text, no letters, no icons, no cracks, no gradients, no shadow, clean cut edges without colored fringe.
```
Cắt thành PNG nền trong suốt trong `game/ui/forge/`: `button_blue`, `strip`, `box`, `close`, `niche`.

## 8. Nhà rèn: khung lớn ruột gỗ (ưu tiên 3)

**Đính kèm:** `game/ui/forge/forge_mockup.png` và `game/ui/forge/panel.png`.
```
One single EMPTY game UI panel frame on a transparent background, 1920x1200, straight front view, perfectly horizontal and symmetrical. Copy the big panel of the attached mock-up: the inside is four wide horizontal reddish-brown wooden planks with very low contrast, the border is blue-grey steel, and each corner has one orange metal fitting with one round grey rivet. No tabs, no cards, no buttons, nothing inside. The border is plain and even so that it can be stretched; all decoration sits in the four corners only. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, minimal detail, no text, no letters, no icons, no gradients, no shadow, clean cut edges without colored fringe.
```
Lưu đè `game/ui/forge/panel.png`.

## 9. Nhà rèn: hai tab không gờ (ưu tiên 3)

**Đính kèm:** `game/ui/forge/tab_on.png`.
```
Game UI kit on a transparent background, 1024x512, two separate EMPTY tab plates side by side, 5:3 each, straight front view, perfectly symmetrical: simple rounded rectangles with a completely straight top edge and NO bump or notch on top. Left one dull dark blue-grey steel, right one bright sky blue, both with a thin lighter upper rim and a slightly darker lower edge, same colors and outline as the attached tab. Plain and even so that they can be stretched. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, no text, no letters, no icons, no gradients, no shadow, clean cut edges without colored fringe.
```
Lưu đè `tab.png` (trái) và `tab_on.png` (phải).
