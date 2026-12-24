# Prompt vẽ đấu trường

25/12/2026. Năm món, mỗi khung là một prompt đầy đủ, chép nguyên là chạy được. Thiết kế: `docs/DAU-TRUONG.md`.

**Cần trước: món 1, 2, 3** (dựng sân theo chúng). Món 4, 5 giao sau cũng được.

**Không cần vẽ:** nhân vật đối thủ (dùng lại hải cẩu, đổi màu khăn), vòng bo (làm bằng code), container, xe bán tải, thùng gỗ, thùng phuy, cổng rào (đã có trong các bảng `env_kit_mexico_*`).

Đính kèm cho món 1 và 2: `env_kit_mexico_logistics` và `env_kit_mexico_stage1`, để giữ đúng nét viền, màu và góc nhìn.

## 1. `env_kit_arena_buildings`: nhà cửa trong thị trấn (ưu tiên 1)

Căn nào người chơi vào được thì **vẽ không mái**, vì máy quay nhìn từ trên xuống phải thấy bên trong.
```
Environment building sheet for a top-down mobile shooter, six separate buildings in a 3 by 2 grid, matching the style, outline and camera angle of the attached sheets. An abandoned small desert town, run-down but not scary. Row 1: (1) a small convenience store WITHOUT A ROOF, open from above so the whole interior is visible, wide front with a broken shop window you can shoot through, one front doorway and one back doorway without doors, white and teal tiled floor, faded teal and yellow stripe around the walls, a blank tilted sign board over the entrance; (2) an abandoned gas station: faded orange and yellow canopy with one bent corner and a hole in it, standing on two concrete posts, one rusty fuel pump upright and one knocked over, a blank price sign on a pole; (3) a small gas station office WITHOUT A ROOF, open from above, one desk inside, two doorways, one low window opening. Row 2: (4) a small ruined house WITHOUT A ROOF, peeling cream plaster with bricks showing, two doorways on different sides, two low window openings, one wall partly collapsed to waist height; (5) another ruined house WITHOUT A ROOF, faded dusty blue plaster, L-shaped, one inner wall, two doorways, three low window openings; (6) a closed small house WITH a flat roof, windows and door boarded up with planks, a rusty water tank on the roof. Isometric three-quarter view from above, same angle and scale for every building, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky simple shapes, minimal detail, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```

## 2. `env_kit_arena_props`: đồ đạc và vật chắn (ưu tiên 1)
```
Environment prop sheet for a top-down mobile shooter, twelve separate objects in a 4 by 3 grid, matching the style, outline and camera angle of the attached sheets. Things from an abandoned small desert town. Row 1, inside the shop: a waist-high store shelf with a few cans and boxes left on it, a tall drinks fridge with a cracked glass door, a checkout counter with an old cash register, a tipped-over shopping cart. Row 2, in the street: an old faded sedan car without wheels standing on bricks, a green metal dumpster with an open lid, a concrete road barrier with worn red and white stripes, a low sandbag wall. Row 3: a bent street lamp, a broken wooden power pole with loose wires, a wooden bus stop bench under a small torn roof, a pile of old tires with a dry bush. Everything low is about waist high to a character and wide enough to hide behind. Isometric three-quarter view from above, same angle and scale for every object, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky rounded shapes, minimal detail, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```

## 3. `tile_kit_arena`: ô nền nhìn thẳng từ trên xuống (ưu tiên 1)
```
Ground tile sheet for a top-down mobile game: six separate square tiles in a 3 by 2 grid with white gaps between them, seen exactly from straight above, no perspective, each tile seamless so its edges repeat on all four sides: old grey asphalt with a few cracks and sand blown over it, the same asphalt with one worn dashed yellow line running straight from the top edge to the bottom edge through the exact middle, pale concrete sidewalk slabs with small weeds in the gaps, white and teal checkered shop floor with a few broken tiles, worn wooden house floor boards, dry yellow grass with sandy patches. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, soft low contrast so characters stand out, thin dark lines, minimal detail, no objects, no characters, no text, no labels. 3:2, 1536x1024
```

## 4. Hai tranh thẻ chọn thể loại (ưu tiên 2)

**Đính kèm bắt buộc:** `sheet_white_seal_1798046465507.jpg` (hải cẩu **có tai**, không dùng `turnaround_seal`). Lưu thành `game/arena/card_1v1.png` và `game/arena/card_1v2.png`.

1 đấu 1:
```
Mode select card illustration for a mobile game, 1200x900, no text, no letters, no UI, no frame. Two chunky white seals exactly like the attached character sheet, with small round ears, standing upright, face each other across the empty crossroads of an abandoned desert town: the left one wears a cyan-blue neck bandana and holds a yellow toy-like pistol, the right one wears an orange neck bandana and holds a blue-grey toy-like rifle. Both have cheeky confident faces. Behind them a run-down gas station with an orange canopy on one side and a small teal convenience store on the other. Warm late afternoon light. Keep the bottom quarter calm and darker, because the mode name is written there. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, simple readable shapes, no blood.
```
1 đấu 2:
```
Mode select card illustration for a mobile game, 1200x900, no text, no letters, no UI, no frame. One chunky white seal exactly like the attached character sheet, with small round ears and a cyan-blue neck bandana, crouches behind a waist-high concrete road barrier in the foreground, holding a yellow toy-like pistol, with a sly smirk. Two more white seals of the same kind come at it from two sides of the street behind: one with an orange neck bandana, one with a purple neck bandana, both with toy-like guns. An abandoned desert town around them: ruined houses, a gas station with an orange canopy. Warm late afternoon light. Keep the bottom quarter calm and darker, because the mode name is written there. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, simple readable shapes, no blood.
```

## 5. Bộ icon đấu trường (ưu tiên 2)

Cắt từng cái, nền trong suốt, 256x256, lưu vào `game/arena/`: `cup`, `win`, `draw`, `lose`, `ring`, `duel`.
```
Set of six game interface icons on a transparent background, 3 by 2 grid, one object per icon, centered, all the same visual size, front view, readable at 32 pixels, matching the chunky cartoon icons in game/icons: a golden trophy cup with a paw print on it, a golden laurel wreath with a star in the middle, two grey paws pressed against each other in a tie, a cracked grey shield, a glowing cyan circle with four small arrows pointing inward, two crossed toy-like pistols. Flat matte colors, 2 to 3 tone cel shading, one thick dark outline, minimal detail, no text, no letters, no numbers, no background shape
```

## Làm sau
Bản đồ nhỏ của sân: chờ dựng sân xong, Claude chụp ảnh mẫu từ trên xuống rồi viết prompt vẽ đè lên, giống bản đồ Mexico.

## Kiểm tra trước khi giao
- Bốn căn vào được phải thấy rõ bên trong từ trên xuống, và có **ít nhất hai lối ra**.
- Không có chữ trên bảng hiệu cửa hàng và trạm xăng.
- Mọi món trong một bảng cùng góc nhìn, cùng tỷ lệ.
