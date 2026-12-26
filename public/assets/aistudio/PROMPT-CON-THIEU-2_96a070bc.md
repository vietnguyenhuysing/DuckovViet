# Prompt còn thiếu: đồng hành, điểm danh, cây kỹ năng

Ngày 26/12/2026, so với repo art lúc `fad787c`. Đã nhận 6 hình, còn **11 hình chưa có** và **1 hình nên vẽ lại**. File này gom hết, thay cho `PROMPT-DONG-HANH.md`, `PROMPT-BIP.md` và `PROMPT-MANH.md`.

**Cách dùng:** mỗi khung là một lần vẽ. Chép nguyên khung cho agent, kèm các hình ở dòng "Đính kèm" (đường dẫn tính từ thư mục gốc của repo `DuckovViet`), lưu đúng tên đã ghi rồi đẩy lên repo. Riêng `can-cu.png` nằm ngoài repo, gửi kèm file này.

**Bốn bảng nhân vật đều phải:** hai tay để trống và tách khỏi thân, hai chân tách rời, không vẽ mày giận.

| Ưu tiên | Hình | Lưu thành |
|---|---|---|
| 1 | 1. Bíp, vịt phi công | `src/assets/images/sheet_ally_duck.jpg` |
| 1 | 2. Khung mảnh ghép | `game/icons/shard_frame.png` |
| 2 | 3. Gai, nhím | `src/assets/images/sheet_ally_hedgehog.jpg` |
| 2 | 4. Vôn, kỳ giông | `src/assets/images/sheet_ally_axolotl.jpg` |
| 2 | 5. Sáu Sấu, cá sấu | `src/assets/images/sheet_ally_crocodile.jpg` |
| 2 | 6. Bộ icon kỹ năng đồng hành | `src/assets/images/icon_kit_ally_skills.jpg` |
| 2 | 7. Icon Kèn Báo Động | `game/icons/ally_horn.png` |
| 2 | 8. Bốn icon nút | `src/assets/images/icon_kit_ally_ui.jpg` |
| 3 | 9. Màn hình Chiêu mộ | `game/ui/ally/recruit_mockup.png` |
| 3 | 10. Màn hình Điểm danh | `game/ui/ally/daily_mockup.png` |
| 3 | 11. Màn hình Cây kỹ năng | `game/ui/ally/skill_tree_mockup.png` |
| 3 | 12. Vẽ lại bốn icon kỹ năng hải cẩu | `src/assets/images/icon_kit_seal_skills_v2.jpg` |

---

## 1. Bíp, vịt phi công (ưu tiên 1)

Nhỏ, lanh chanh, ồn ào. Hai cánh để trống và tách khỏi thân để gắn súng. Kèn đeo sau lưng là dấu nhận ra khi nhìn từ trên xuống.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "CP-06 / DUCK PILOT". A small, lively, noisy young duck pilot standing upright on two short legs, a little shorter than the attached cat, same chunky big-head proportions: bright lemon yellow feathers (#FFD93B), a wide flat orange beak (#FF8A3D) open in a cheerful grin, big round dark eyes, three short feathers sticking up at the back of the head, big flat orange webbed feet, a tiny pointed tail. It wears a brown leather pilot cap with round pilot goggles with light blue glass pushed up on the forehead, a short coral red scarf (#E4576A), and a small open brown leather jacket. On its back, held by one strap, hangs a big shiny brass horn with a red rubber ball, the wide end of the horn pointing up. The two wings are thick and rounded like arms with mitten hands. Neutral standing pose, wings slightly away from the body, empty hands, legs apart, exactly the same character, clothes and proportions in all five panels. The goggles, the beak and the brass horn are clearly visible in the TOP view. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. Cheerful, wholesome, family friendly. No angry eyebrows, no weapons, no props in the hands, no text other than the header and the panel labels, no shadow on the ground.
```

Lưu thành `src/assets/images/sheet_ally_duck.jpg`.

## 2. Khung mảnh ghép (ưu tiên 1)

Dùng cho mảnh của mọi đồng hành. Game tự tô màu theo bậc và đặt mặt nhân vật vào giữa, nên khung phải trắng xám và để trống ruột.

**Đính kèm:** `game/icons/gold.png` và `game/icons/diamond.png`

```
Single game icon on a transparent background, 512x512, one chunky jigsaw puzzle piece seen straight from the front, almost square with rounded corners, one round knob on the top side, one round knob on the right side, one round notch on the left side and one round notch on the bottom side, filling most of the image. The piece is a thick empty frame: a wide light grey-white rim with a lighter bevel on the upper left and a soft grey shade on the lower right, and the whole flat middle of the piece cut out and fully transparent. Only white and light grey tones, because the game will tint it. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626) on the outer edge and a thinner one on the inner edge, chunky toy-like look, same line weight as the attached icons, readable at 48 pixels. No picture inside, no text, no letters, no sparkles, no glow, no shadow on the ground.
```

Lưu thành `game/icons/shard_frame.png`.

## 3. Gai, nhím (ưu tiên 2)

Nhỏ mà nóng tính. Lưng nhọn phải nhận ra ngay từ trên xuống.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "CP-03 / HEDGEHOG PUNK". A small, fearless young hedgehog standing upright on two short legs, a little shorter than the attached cat, same chunky big-head proportions: cream face and belly, a small pointed snout with a black nose, bright blue eyes, a cheeky one-sided grin with one small tooth. The head and the whole back are covered with about twenty big thick simple spikes, dark indigo (#3C3A78) with bright orange tips (#FF8A3D), pointing backwards. The hedgehog wears a sleeveless denim blue vest and a black wristband on each arm. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and number of spikes in all five panels. The spikes with orange tips are clearly visible in the TOP and BACK views. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. Cheerful, wholesome, family friendly. No weapons, no props in the hands, no text other than the header and the panel labels, no shadow on the ground.
```

Lưu thành `src/assets/images/sheet_ally_hedgehog.jpg`.

## 4. Vôn, kỳ giông (ưu tiên 2)

Thợ điện của đội. Sáu nhánh mang hai bên đầu là dáng riêng của nó.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "CP-04 / AXOLOTL ELECTRICIAN". A cute, curious axolotl electrician standing upright on two short legs, same chunky big-head proportions as the attached characters: soft pink skin (#F7A8BE), a wide flat round head, small far-apart black eyes, a wide happy smile, three thick simple gill branches on each side of the head in dark magenta (#C93C78), a long flat tail with a fin. It wears yellow work overalls (#FACC15), big round welding goggles with cyan glass pushed up on the forehead, thick dark rubber gloves, and on the back a small grey battery pack with one copper coil on top. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and proportions in all five panels. The six gill branches, the goggles and the coil are clearly visible in the TOP view. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. Cheerful, wholesome, family friendly. No weapons, no props in the hands, no sparks, no lightning, no text other than the header and the panel labels, no shadow on the ground.
```

Lưu thành `src/assets/images/sheet_ally_axolotl.jpg`.

## 5. Sáu Sấu, cá sấu (ưu tiên 2)

Huyền thoại, to nhất đội nhưng vẫn hiền. Mũ và áo choàng để không lẫn với trùm.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded golden border frames and bold italic header "CP-05 / CROCODILE CAPTAIN". A big, jolly old crocodile sea captain, about 1.3 times as tall as the attached cat and twice as wide, standing upright on two strong legs, same chunky big-head proportions: deep green skin (#3E8E5A), lighter yellow-green belly, a long wide snout with a proud laughing grin and a few rounded teeth, warm amber eyes, thick white eyebrows, a row of big simple triangular plates down the back and the thick tail. He wears a navy blue captain coat (#27407A) with golden buttons and golden shoulder pads, open at the front, and a white and navy captain cap with one golden anchor. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and proportions in all five panels. The cap, the golden shoulder pads and the long snout are clearly visible in the TOP view. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. Friendly and heroic, not angry, family friendly. No weapons, no pipe, no props in the hands, no text other than the header and the panel labels, no shadow on the ground.
```

Lưu thành `src/assets/images/sheet_ally_crocodile.jpg`.

## 6. Bộ icon kỹ năng đồng hành (ưu tiên 2)

**Đính kèm:** `game/icons/fish_bomb.png` và `src/assets/images/icon_kit_main.jpg`
```
Game icon sheet on a pure white background, 1536x1024, two rows of three icons, every icon centered in its own equal cell with wide empty white space around it, no frames, no labels, no text. Same style as the attached icons: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, one big simple shape each, readable at 48 pixels. Top row, left to right: (1) a round wooden bath tub full of light blue water with one orange tangerine floating in it and two short curls of steam; (2) a closed round dark teal turtle shell with a thick cream rim and three short yellow impact lines on one side; (3) one curled up ball of dark indigo spikes with orange tips, a few spikes flying off in all directions. Bottom row, left to right: (4) one thick yellow lightning bolt that jumps through three small round grey balls in a zigzag; (5) three black round cannonballs falling down with short orange flames behind them; (6) three of the attached fish bombs falling down in a slanted row, burning fuses. No background, no glow outside the shapes, no shadow on the ground.
```

Lưu thành `src/assets/images/icon_kit_ally_skills.jpg`.

## 7. Icon Kèn Báo Động (ưu tiên 2)

**Đính kèm:** `game/icons/fish_bomb.png` và `game/icons/loud.png`
```
Single game icon on a transparent background, 512x512, one old brass car horn with a red rubber ball at the end, tilted to the upper right, filling most of the image, three thick curved orange sound waves coming out of the wide end. Same style as the attached icons: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, one big simple shape, readable at 48 pixels. No music notes, no text, no letters, no background, no glow, no shadow on the ground.
```

Lưu thành `game/icons/ally_horn.png`.

## 8. Bốn icon nút (ưu tiên 2)

**Đính kèm:** `game/icons/storage.png` và `game/icons/gold.png`
```
Game icon sheet on a pure white background, 1024x1024, two rows of two icons, every icon centered in its own equal cell with wide empty white space around it, no frames, no labels, no text. Same style as the attached icons: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, one big simple shape each, readable at 46 pixels. (1) a small desk calendar with a coral red top, two metal rings, a cream page with seven simple squares, one of them with a big green check mark; (2) a closed gift box in teal with a thick yellow ribbon and a big bow; (3) a round golden badge with a dark navy paw print in the middle; (4) a small round tree with three big leaves in green, cyan and orange that grow from one brown trunk. No numbers, no letters, no background, no glow, no shadow on the ground.
```

Lưu thành `src/assets/images/icon_kit_ally_ui.jpg`.

## 9. Màn hình Chiêu mộ (ưu tiên 3)

**Đính kèm:** `game/ui/forge/forge_mockup.png`, `game/key_art.png` và `can-cu.png` (gửi kèm)
```
Mobile game screen mockup, landscape 1920x1080, a "recruit a team mate" screen for the attached cartoon game. The background is a corner of the attached island base in daylight: wooden palisade, palm trees, stone path, slightly blurred. On the left stands the attached black cat with the yellow neckerchief next to a tall yellow flag with a dark navy paw print, one paw on the pole. In the middle a wooden drop crate with air holes and teal straps under a teal and cream striped parachute, soft golden light coming out of the gaps of the crate. On the right one tall dark blue-green panel with rounded corners with seven small square picture places in two columns, every one with a thin empty progress bar right under it, frames in grey, green, blue, purple and gold. In the air above the crate ten small empty puzzle piece shapes fly out in an arc, tinted grey, green, blue and purple. At the bottom center one wide empty yellow button, above it one thin empty golden progress bar. At the top right one round close button with a cross. Leave clear empty areas for text at the top, next to the bars and on the button. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky toy-like look, few details, easy to read on a phone. No text, no letters, no numbers, no logo.
```

Lưu thành `game/ui/ally/recruit_mockup.png`.

## 10. Màn hình Điểm danh (ưu tiên 3)

Tranh mẫu để mình dựng lại. **Không có chữ**, chữ do game viết.

**Đính kèm:** `game/ui/forge/forge_mockup.png`, `game/key_art.png` và `can-cu.png` (gửi kèm)
```
Mobile game screen mockup, landscape 1920x1080, a "seven days of gifts" screen for the attached cartoon game. The background is the attached island base at golden evening light, darker and slightly blurred. In the middle one large wooden notice board with rope corners, rounded edges and a cream paper surface. On the board seven gift cards: six equal cards in two rows of three on the left side, and one tall large golden card on the right side that takes the height of both rows. Cards one and two are already taken: slightly darker with a big green check mark. Card three is special: purple and gold frame with rays behind an empty place for a gun. Cards four to six are plain cream with an empty place for a picture. The tall seventh card shows the dark silhouette of the attached black cat with the yellow neckerchief, holding a flag, golden rays behind her. At the bottom center one wide empty yellow button. At the top right one round close button with a cross. Leave clear empty areas for text at the top of the board, under every card and on the button. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky toy-like look, few details, easy to read on a phone. No text, no letters, no numbers, no logo.
```

Lưu thành `game/ui/ally/daily_mockup.png`.

## 11. Màn hình Cây kỹ năng (ưu tiên 3)

**Đính kèm:** `game/ui/forge/forge_mockup.png`, `game/key_art.png` và `can-cu.png` (gửi kèm)
```
Mobile game screen mockup, landscape 1920x1080, a skill tree screen for the attached cartoon game. The background is the warm wooden inside of a cozy sea hut, dark and calm. On the left two thirds: one big sea plant that grows from the bottom to the top, a thick coral trunk in the middle with five pairs of short branches; at the end of every branch one round skill medallion with an empty middle, square-ish rounded medallions with an orange frame on the left side and round ones with a cyan frame on the right side. The lower four medallions are bright and open, the next one glows softly in gold, the upper ones are grey and closed with a small padlock. At the very bottom, at the root, two larger bright medallions. On the right third: one tall dark blue-green panel with rounded corners, a large empty round picture place at the top, empty space for text below, and at the bottom of the panel two big square slots side by side with an orange frame. At the top right one round close button with a cross. Leave clear empty areas for text next to every medallion and in the panel. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky toy-like look, few details, easy to read on a phone. No text, no letters, no numbers, no logo.
```

Lưu thành `game/ui/ally/skill_tree_mockup.png`.

## 12. Vẽ lại bốn icon kỹ năng hải cẩu (ưu tiên 3)

Bộ icon đã nhận dùng được, chỉ bốn hình này nên vẽ lại: hình 1 nhìn ra cái gối, còn hình 3, 4 và 10 thì hải cẩu bị mất hai tai xanh.

**Đính kèm:** `src/assets/images/icon_kit_seal_skills.jpg` và `src/assets/images/sheet_white_seal_v2.jpg`
```
Game icon sheet on a pure white background, 1024x1024, two rows of two icons, every icon centered in its own equal cell with wide empty white space around it, no frames, no labels, no text. Same style, colors and line weight as the attached icon sheet. The seal in every icon is exactly the attached white seal: two round blue ears on top of the head are always clearly visible, cyan scarf around the neck. (1) the white seal seen from the front down to the waist, very round and chubby, proudly patting its big round belly with one flipper, two small curved bounce lines beside the belly and one small golden plus sign at the lower right; (2) the white seal sliding on its belly to the right, large in the cell, three cyan speed lines behind it and one golden bullet in front of it; (3) an inflatable balloon toy shaped like the white seal, visible seams, a small air valve on its side, a red round target on its belly; (4) the angry head of the white seal with a red headband below the two blue ears, glowing orange eyes and small orange flames on both sides. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, readable at 48 pixels. No background, no glow outside the shapes, no shadow on the ground.
```

Lưu thành `src/assets/images/icon_kit_seal_skills_v2.jpg`.
