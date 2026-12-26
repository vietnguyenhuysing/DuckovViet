# Prompt vẽ: đồng hành, điểm danh, cây kỹ năng

Ngày 26/12/2026. Mười bốn hình. Kế hoạch của các tính năng này: `docs/DONG-HANH.md`.

**Cách dùng:** mỗi khung là một lần vẽ. Chép nguyên khung cho agent, kèm các hình ở dòng "Đính kèm" (đường dẫn tính từ thư mục gốc của repo `DuckovViet`), lưu đúng tên đã ghi rồi đẩy lên repo.

**Vẽ ưu tiên 1 trước.** Có bảng nhân vật nào là dựng 3D được con đó, không cần chờ đủ.

| Ưu tiên | Hình | Lưu thành |
|---|---|---|
| 1 | 1. Bơ, chuột lang nước (con miễn phí đầu tiên) | `src/assets/images/sheet_ally_capybara.jpg` |
| 1 | 2. Mai, rùa | `src/assets/images/sheet_ally_turtle.jpg` |
| 1 | 3. Chỗ chiêu mộ của Blak | `src/assets/images/env_kit_recruit_post.jpg` |
| 1 | 4. Bộ icon kỹ năng hải cẩu | `src/assets/images/icon_kit_seal_skills.jpg` |
| 1 | 5. Đồ vật của kỹ năng | `src/assets/images/env_kit_seal_skills.jpg` |
| 1 | 6. Chân dung Blak cầm bộ đàm | `game/portraits/blak_radio.png` |
| 2 | 7. Gai, nhím | `src/assets/images/sheet_ally_hedgehog.jpg` |
| 2 | 8. Vôn, kỳ giông | `src/assets/images/sheet_ally_axolotl.jpg` |
| 2 | 9. Sáu Sấu, cá sấu | `src/assets/images/sheet_ally_crocodile.jpg` |
| 2 | 10. Bộ icon kỹ năng đồng hành | `src/assets/images/icon_kit_ally_skills.jpg` |
| 2 | 11. Bốn icon nút | `src/assets/images/icon_kit_ally_ui.jpg` |
| 3 | 12. Màn hình Điểm danh | `game/ui/ally/daily_mockup.png` |
| 3 | 13. Màn hình Cây kỹ năng | `game/ui/ally/skill_tree_mockup.png` |
| 3 | 14. Màn hình Chiêu mộ | `game/ui/ally/recruit_mockup.png` |

**Không cần vẽ:** Blak (đã có bảng), súng của đồng hành (lấy súng đang có), ảnh thẻ và avatar đồng hành (chụp từ mô hình 3D), vũng nước, tia sét, gai bay, đạn pháo (làm bằng code).

**Lưu ý cho năm bảng nhân vật:** hai tay để trống và tách khỏi thân, hai chân tách rời, để gắn súng và làm động tác được. Không vẽ mày giận, vì mày giận là dấu của phe mafia.

---

## 1. Bơ, chuột lang nước (ưu tiên 1)

Đồng hành đầu tiên ai cũng có, lúc nào cũng bình thản. Quả quýt trên đầu phải thấy rõ khi nhìn từ trên xuống.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "CP-01 / CAPYBARA MEDIC". A chubby, very calm capybara who is the field medic of a friendly team, standing upright on two short legs, same chunky big-head proportions as the attached characters: warm light brown fur (#B98350), a big blunt rectangular muzzle in a darker brown, tiny round ears, half-closed sleepy eyes, a small peaceful smile, dark brown paws. One bright orange tangerine with a small green leaf sits on top of the head. Around the neck a white towel, on the body a mint green sleeveless vest (#5FCFA6) with one plain cream heart on the back, a small brown satchel on one hip. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and proportions in all five panels. The tangerine, the towel and the muzzle are clearly visible in the TOP view. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple shapes, minimal detail. Cheerful, wholesome, family friendly. No weapons, no props in the hands, no red cross, no text other than the header and the panel labels, no shadow on the ground.
```

## 2. Mai, rùa (ưu tiên 1)

Con đỡ đạn. Cái mai phải to và tròn, vì kỹ năng của nó là rụt hết vào trong mai.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "CP-02 / TURTLE GUARD". A short, sturdy, brave young turtle standing upright on two thick legs, same chunky big-head proportions as the attached characters: fresh lime green skin (#8CCB5E), cream belly plate, big friendly brown eyes, a confident grin. On the back a huge round domed shell, almost as wide as the body is tall, dark teal (#1F7A78) with six large simple hexagon plates in a lighter teal and a thick cream rim. The turtle wears a yellow construction helmet (#FACC15) and two short brown straps over the shoulders that hold the shell. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and proportions in all five panels. The yellow helmet and the whole round shell are clearly visible in the TOP and BACK views. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple shapes, minimal detail. Cheerful, wholesome, family friendly. No weapons, no props in the hands, no text other than the header and the panel labels, no shadow on the ground.
```

## 3. Chỗ chiêu mộ của Blak (ưu tiên 1)

Lá cờ thay cho biển hiệu nên phải to và nổi. Thùng dù là hộp quà của mỗi lần triệu hồi.

**Đính kèm:** `game/buildings/garage.png`, `game/buildings/forge.png` và `src/assets/images/env_kit_base_construction.jpg`
```
Clean prop sheet on a pure white background, 1536x1024, two rows of three, thin rounded teal border frames, wide empty space around every item, bold italic header "ENV-14 / RECRUIT POST". Everything is seen from the same high three-quarter angle as the attached buildings, about 50 degrees from above, with the front facing the viewer. Top row: (1) RECRUIT FLAG: a tall round wooden pole with a small gold ball on top and one big waving yellow flag (#FACC15) with a large simple dark navy cat paw print in the middle, a cream border along the edge of the flag. (2) RECRUIT DESK: a small desk made of two wooden crates and one plank, on it a short stack of blank cream papers, a round wooden stamp, a green army field radio with two big knobs and one long antenna, a folded yellow cloth hanging over the front. (3) WALKIE-TALKIE: one chunky olive green hand radio with a short thick black antenna, a round speaker grille and one orange button, drawn large. Bottom row: (4) DROP CRATE CLOSED: a square chunky wooden crate with dark metal corners, three round air holes on each side, a dark navy paw print on the lid, two teal straps around it, four short ropes at the top corners. (5) DROP CRATE OPEN: exactly the same crate with the lid thrown back and the front side fallen down, empty inside, straps loose. (6) PARACHUTE: an open round parachute seen from the same angle, eight wide stripes in teal and cream, ropes hanging down and ending free, no crate under it. Matching the attached buildings in style: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple shapes, minimal detail. No characters, no letters or numbers on the items, no glow, no shadow on the ground.
```

## 4. Bộ icon kỹ năng hải cẩu (ưu tiên 1)

Mười icon trong một hình, mình tự cắt. Phải nhận ra được khi chỉ to bằng ngón tay cái.

**Đính kèm:** `game/icons/fish_bomb.png`, `src/assets/images/icon_kit_main.jpg` và `src/assets/images/sheet_white_seal_v2.jpg`
```
Game icon sheet on a pure white background, 1536x1024, two rows of five icons, every icon centered in its own equal cell with wide empty white space around it, no frames, no labels, no text. Same style as the attached icons: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, one big simple shape each, readable at 48 pixels. Where a seal appears it is the attached white seal with the blue ears and the cyan scarf. Top row, left to right: (1) a round white seal belly with a thick pale blue layer of blubber around it like a cushion and one small golden plus sign; (2) one big curling turquoise wave with white foam, moving to the right, a white seal tail fin sticking out behind it; (3) the white seal sliding on its belly to the right with three cyan speed lines and one golden bullet in front of it; (4) an inflatable balloon toy shaped like the white seal, shiny seams, a small air valve on its side and a red round target on its belly; (5) a white seal muzzle seen from the front with long whiskers and two curved orange sound waves on each side. Bottom row, left to right: (6) three orange starfish flying in a circle around one empty middle, with short curved motion lines; (7) a big red drop with a small white seal fang in front of it and one cyan arrow pointing up; (8) a big friendly dark blue whale jumping up out of a splash of water; (9) a white seal flipper making a fist with a white bandage around it and one small golden heart; (10) the angry white seal head with a red headband, glowing orange eyes and small orange flames on both sides. No background, no glow outside the shapes, no shadow on the ground.
```

## 5. Đồ vật của kỹ năng (ưu tiên 1)

Bảng mẫu để dựng 3D. Cá voi chỉ hiện từ cấp 40 nhưng vẽ chung cho một lần.

**Đính kèm:** `src/assets/images/sheet_white_seal_v2.jpg` và `src/assets/images/env_kit_vegas_explosives.jpg`
```
Clean prop sheet on a pure white background, 1536x1024, two rows of two, thin rounded teal border frames, wide empty space around every item, bold italic header "ENV-15 / SEAL SKILLS". Everything is seen from the same high three-quarter angle, about 50 degrees from above, front facing the viewer. (1) BALLOON SEAL: an inflatable toy copy of the attached white seal, standing upright, rounder and simpler than the real one, white with blue ears and a painted cyan scarf, visible seams, a small air valve on the side, a silly happy printed face, short stubby arms, a flat round base. (2) STARFISH: one chunky orange starfish (#FF8A3D) with five rounded arms and a few cream dots, drawn twice, once from directly above and once from the side. (3) TAIL WAVE: one single curling wave as a solid toy-like shape, twice as wide as it is high, turquoise (#2BB8C9) with a lighter inside and a thick white foam edge at the top, flat at the bottom. (4) WHALE: one big friendly humpback whale in the middle of a jump, body curved, head up, dark blue back (#2E4A7D), cream belly with four simple grooves, two long fins spread out, a wide tail, small kind eyes. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. No text on the items, no water drops, no splash, no glow, no shadow on the ground.
```

## 6. Chân dung Blak cầm bộ đàm (ưu tiên 1)

Dùng cho mọi câu Blak nói từ xa, nên phải giống hệt chân dung đang có.

**Đính kèm:** `game/portraits/blak_calm.png` và `game/portraits/blak_smile.png`
```
Character portrait on a transparent background, 512x512, exactly the same black cat as in the attached portraits: same head, same yellow eyes, same yellow neckerchief tied at the side, same size, same crop at the chest and the same three-quarter view. Calm face, mouth slightly open as if speaking. One black paw holds a chunky olive green walkie-talkie with a short thick black antenna and one orange button close to the mouth; the radio does not cover the eyes. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, same line weight as the attached portraits. No background, no sound waves, no text, no white edge around the figure.
```

## 7. Gai, nhím (ưu tiên 2)

Nhỏ mà nóng tính. Lưng nhọn phải nhận ra ngay từ trên xuống.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "CP-03 / HEDGEHOG PUNK". A small, fearless young hedgehog standing upright on two short legs, a little shorter than the attached cat, same chunky big-head proportions: cream face and belly, a small pointed snout with a black nose, bright blue eyes, a cheeky one-sided grin with one small tooth. The head and the whole back are covered with about twenty big thick simple spikes, dark indigo (#3C3A78) with bright orange tips (#FF8A3D), pointing backwards. The hedgehog wears a sleeveless denim blue vest and a black wristband on each arm. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and number of spikes in all five panels. The spikes with orange tips are clearly visible in the TOP and BACK views. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. Cheerful, wholesome, family friendly. No weapons, no props in the hands, no text other than the header and the panel labels, no shadow on the ground.
```

## 8. Vôn, kỳ giông (ưu tiên 2)

Thợ điện của đội. Sáu nhánh mang hai bên đầu là dáng riêng của nó.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "CP-04 / AXOLOTL ELECTRICIAN". A cute, curious axolotl electrician standing upright on two short legs, same chunky big-head proportions as the attached characters: soft pink skin (#F7A8BE), a wide flat round head, small far-apart black eyes, a wide happy smile, three thick simple gill branches on each side of the head in dark magenta (#C93C78), a long flat tail with a fin. It wears yellow work overalls (#FACC15), big round welding goggles with cyan glass pushed up on the forehead, thick dark rubber gloves, and on the back a small grey battery pack with one copper coil on top. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and proportions in all five panels. The six gill branches, the goggles and the coil are clearly visible in the TOP view. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. Cheerful, wholesome, family friendly. No weapons, no props in the hands, no sparks, no lightning, no text other than the header and the panel labels, no shadow on the ground.
```

## 9. Sáu Sấu, cá sấu (ưu tiên 2)

Huyền thoại, to nhất đội nhưng vẫn hiền. Mũ và áo choàng để không lẫn với trùm.

**Đính kèm:** `src/assets/images/sheet_vixen_shop.jpg` và `src/assets/images/turnaround_blak.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached fox sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded golden border frames and bold italic header "CP-05 / CROCODILE CAPTAIN". A big, jolly old crocodile sea captain, about 1.3 times as tall as the attached cat and twice as wide, standing upright on two strong legs, same chunky big-head proportions: deep green skin (#3E8E5A), lighter yellow-green belly, a long wide snout with a proud laughing grin and a few rounded teeth, warm amber eyes, thick white eyebrows, a row of big simple triangular plates down the back and the thick tail. He wears a navy blue captain coat (#27407A) with golden buttons and golden shoulder pads, open at the front, and a white and navy captain cap with one golden anchor. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same character, clothes and proportions in all five panels. The cap, the golden shoulder pads and the long snout are clearly visible in the TOP view. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, big simple closed shapes, minimal detail. Friendly and heroic, not angry, family friendly. No weapons, no pipe, no props in the hands, no text other than the header and the panel labels, no shadow on the ground.
```

## 10. Bộ icon kỹ năng đồng hành (ưu tiên 2)

**Đính kèm:** `game/icons/fish_bomb.png` và `src/assets/images/icon_kit_main.jpg`
```
Game icon sheet on a pure white background, 1536x1024, two rows of three icons, every icon centered in its own equal cell with wide empty white space around it, no frames, no labels, no text. Same style as the attached icons: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, one big simple shape each, readable at 48 pixels. Top row, left to right: (1) a round wooden bath tub full of light blue water with one orange tangerine floating in it and two short curls of steam; (2) a closed round dark teal turtle shell with a thick cream rim and three short yellow impact lines on one side; (3) one curled up ball of dark indigo spikes with orange tips, a few spikes flying off in all directions. Bottom row, left to right: (4) one thick yellow lightning bolt that jumps through three small round grey balls in a zigzag; (5) three black round cannonballs falling down with short orange flames behind them; (6) three of the attached fish bombs falling down in a slanted row, burning fuses. No background, no glow outside the shapes, no shadow on the ground.
```

## 11. Bốn icon nút (ưu tiên 2)

**Đính kèm:** `game/icons/storage.png` và `game/icons/gold.png`
```
Game icon sheet on a pure white background, 1024x1024, two rows of two icons, every icon centered in its own equal cell with wide empty white space around it, no frames, no labels, no text. Same style as the attached icons: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, one big simple shape each, readable at 46 pixels. (1) a small desk calendar with a coral red top, two metal rings, a cream page with seven simple squares, one of them with a big green check mark; (2) a closed gift box in teal with a thick yellow ribbon and a big bow; (3) a round golden badge with a dark navy paw print in the middle; (4) a small round tree with three big leaves in green, cyan and orange that grow from one brown trunk. No numbers, no letters, no background, no glow, no shadow on the ground.
```

## 12. Màn hình Điểm danh (ưu tiên 3)

Tranh mẫu để mình dựng lại. **Không có chữ**, chữ do game viết.

**Đính kèm:** `game/ui/forge/forge_mockup.png`, `game/key_art.png` và `docs/art/kem-prompt/can-cu.png` (hình này nằm trong repo game, mình gửi kèm)
```
Mobile game screen mockup, landscape 1920x1080, a "seven days of gifts" screen for the attached cartoon game. The background is the attached island base at golden evening light, darker and slightly blurred. In the middle one large wooden notice board with rope corners, rounded edges and a cream paper surface. On the board seven gift cards: six equal cards in two rows of three on the left side, and one tall large golden card on the right side that takes the height of both rows. Cards one and two are already taken: slightly darker with a big green check mark. Card three is special: purple and gold frame with rays behind an empty place for a gun. Cards four to six are plain cream with an empty place for a picture. The tall seventh card shows the dark silhouette of the attached black cat with the yellow neckerchief, holding a flag, golden rays behind her. At the bottom center one wide empty yellow button. At the top right one round close button with a cross. Leave clear empty areas for text at the top of the board, under every card and on the button. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky toy-like look, few details, easy to read on a phone. No text, no letters, no numbers, no logo.
```

## 13. Màn hình Cây kỹ năng (ưu tiên 3)

**Đính kèm:** `game/ui/forge/forge_mockup.png`, `game/key_art.png` và `docs/art/kem-prompt/can-cu.png`
```
Mobile game screen mockup, landscape 1920x1080, a skill tree screen for the attached cartoon game. The background is the warm wooden inside of a cozy sea hut, dark and calm. On the left two thirds: one big sea plant that grows from the bottom to the top, a thick coral trunk in the middle with five pairs of short branches; at the end of every branch one round skill medallion with an empty middle, square-ish rounded medallions with an orange frame on the left side and round ones with a cyan frame on the right side. The lower four medallions are bright and open, the next one glows softly in gold, the upper ones are grey and closed with a small padlock. At the very bottom, at the root, two larger bright medallions. On the right third: one tall dark blue-green panel with rounded corners, a large empty round picture place at the top, empty space for text below, and at the bottom of the panel two big square slots side by side with an orange frame. At the top right one round close button with a cross. Leave clear empty areas for text next to every medallion and in the panel. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky toy-like look, few details, easy to read on a phone. No text, no letters, no numbers, no logo.
```

## 14. Màn hình Chiêu mộ (ưu tiên 3)

**Đính kèm:** `game/ui/forge/forge_mockup.png`, `game/key_art.png` và `docs/art/kem-prompt/can-cu.png`
```
Mobile game screen mockup, landscape 1920x1080, a "recruit a team mate" screen for the attached cartoon game. The background is a corner of the attached island base in daylight: wooden palisade, palm trees, stone path, slightly blurred. On the left stands the attached black cat with the yellow neckerchief next to a tall yellow flag with a dark navy paw print, one paw on the pole. In the middle a wooden drop crate with air holes and teal straps under a teal and cream striped parachute, soft golden light coming out of the gaps of the crate. On the right one tall dark blue-green panel with rounded corners with six small square picture places in two columns, frames in green, purple and gold. At the bottom center one wide empty yellow button, above it two thin empty progress bars, one purple and one gold. At the top right one round close button with a cross. Leave clear empty areas for text at the top, next to the bars and on the button. Flat matte colors, 2 to 3 tone cel shading, thick dark outline, chunky toy-like look, few details, easy to read on a phone. No text, no letters, no numbers, no logo.
```
