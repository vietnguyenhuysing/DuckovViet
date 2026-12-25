# Prompt vẽ vùng 2: Las Vegas

Ngày 25/12/2026. Mười bốn hình, chưa có hình nào. Thiết kế của vùng: `docs/LAS-VEGAS.md`.

**Cách dùng:** mỗi khung là một lần vẽ. Chép nguyên khung cho agent, kèm các hình ở dòng "Đính kèm" (đường dẫn tính từ thư mục gốc của repo `DuckovViet`), lưu đúng tên đã ghi rồi đẩy lên repo.

**Vẽ ưu tiên 1 trước.** Sáu bảng nhân vật mất công dựng 3D nhất, có bảng nào là dựng được con đó, không cần chờ đủ.

| Ưu tiên | Hình | Lưu thành |
|---|---|---|
| 1 | 1. Don Magico, trùm | `src/assets/images/sheet_mafia_don_magico.jpg` |
| 1 | 2. Cánh cụt chia bài | `src/assets/images/sheet_mafia_penguin.jpg` |
| 1 | 3. Khỉ đột bảo kê | `src/assets/images/sheet_mafia_gorilla.jpg` |
| 1 | 4. Hồng hạc vũ công | `src/assets/images/sheet_mafia_flamingo.jpg` |
| 1 | 5. Gấu mèo móc túi | `src/assets/images/sheet_mafia_raccoon.jpg` |
| 1 | 6. Cú gác đèn | `src/assets/images/sheet_mafia_owl.jpg` |
| 2 | 7. Tranh thẻ chọn vùng Las Vegas | `game/regions/vegas.png` |
| 2 | 8. Khu 1: Nhà Nghỉ Ven Đường | `src/assets/images/env_kit_vegas_motel.jpg` |
| 2 | 9. Khu 2: Đại Lộ Neon | `src/assets/images/env_kit_vegas_strip.jpg` |
| 2 | 10. Khu 3: Hồ Bơi Hoàng Gia | `src/assets/images/env_kit_vegas_pool.jpg` |
| 2 | 11. Khu 4: Sòng Bạc Vận Đỏ | `src/assets/images/env_kit_vegas_casino.jpg` |
| 2 | 12. Khu 5: Nhà Hát Don Magico | `src/assets/images/env_kit_vegas_theater.jpg` |
| 2 | 13. Đồ nổ | `src/assets/images/env_kit_vegas_explosives.jpg` |
| 2 | 14. Ô nền | `src/assets/images/tile_kit_vegas.jpg` |

**Không cần vẽ bây giờ:** huy hiệu của trùm (cắt từ bảng số 1), chồn, thỏ, Sói Trâu mặc vest (đổi màu bằng code), lá bài bay, ánh đèn, mặt nước (làm bằng code), bản đồ nhỏ (vẽ sau khi dựng xong sân vì phải trùng khít).

---

## 1. Don Magico, trùm (ưu tiên 1)

Hổ trắng ảo thuật gia, to gần bằng El Toro nhưng dáng cao và điệu. Huy hiệu lúc chờ vào map sẽ cắt từ mặt trước của bảng này, nên **mặt phải rõ và đẹp**.

**Đính kèm:** `src/assets/images/sheet_mafia_el_toro.jpg` và `src/assets/images/sheet_mafia_weasel_1798046474198.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheets (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded purple border frames and bold italic header "MF-17 / DON MAGICO". A huge white tiger mafia boss who is a stage magician: very broad shoulders, long body, short strong legs, white fur with bold dark purple stripes, turquoise eyes, a thin curled black moustache and a smug angry grin with two fangs. He wears a dark purple tailcoat with crimson lapels and two long tails, a crimson waistcoat with gold buttons, a big crimson bow tie, white gloves, and a very tall black top hat with a crimson band, tilted to one side. One hand holds a short black magic wand with white tips, the other hand rests on his hip. A striped tail hangs behind. Exactly the same character, clothes, colors and proportions in all five panels, the whole body visible in every panel, standing still in a neutral pose. The round brim of the hat, the shoulders and the striped tail are clearly visible in the TOP view. Same family as MF-01 Weasel and MF-10 El Toro: chunky cartoon animal mafia, angry frown. Flat matte 2-3 tone cel shading, thin closed dark outline, big simple shapes, minimal detail, no gloss, no sparkles, no shadow on the ground.
```
Lưu thành `src/assets/images/sheet_mafia_don_magico.jpg`.

## 2. Cánh cụt chia bài (ưu tiên 1)

Phóng lá bài vòng về.

**Đính kèm:** `src/assets/images/sheet_mafia_el_toro.jpg` và `src/assets/images/sheet_mafia_weasel_1798046474198.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheets (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded purple border frames and bold italic header "MF-12 / PENGUIN DEALER". A short, egg-shaped, chubby penguin card dealer about as tall as MF-01 Weasel: dark navy back, white belly, thick orange beak, orange feet, heavy angry eyebrows. He wears a crimson waistcoat with gold buttons, a small black bow tie, and a green transparent dealer visor on the forehead. In each flipper he holds a fan of three oversized playing cards, cream colored, with only one big red diamond shape on each card and no letters or numbers. Exactly the same character, clothes, colors and proportions in all five panels, the whole body visible in every panel, standing still in a neutral pose. The green visor and both fans of cards are clearly visible in the TOP view. Same family as MF-01 Weasel and MF-10 El Toro: chunky cartoon animal mafia, angry frown. Flat matte 2-3 tone cel shading, thin closed dark outline, big simple shapes, minimal detail, no gloss, no sparkles, no shadow on the ground.
```
Lưu thành `src/assets/images/sheet_mafia_penguin.jpg`.

## 3. Khỉ đột bảo kê (ưu tiên 1)

Vác cửa két làm khiên. Khiên phải che gần hết thân trước để người chơi hiểu là bắn trước mặt không ăn thua.

**Đính kèm:** `src/assets/images/sheet_mafia_el_toro.jpg` và `src/assets/images/sheet_mafia_weasel_1798046474198.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheets (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded purple border frames and bold italic header "MF-13 / GORILLA BOUNCER". A massive gorilla nightclub bouncer, about 1.5 times as tall as MF-01 Weasel: huge arms almost touching the ground, tiny legs, small head sunk between the shoulders, dark grey-purple fur, black sunglasses, a small earpiece. He wears a tight black suit with a crimson tie. In front of him he carries a big round steel bank vault door as a shield with both hands, light grey-blue metal with thick bolts around the rim and a gold wheel handle in the middle; the shield covers his chest and belly. His back is completely unprotected. Exactly the same character, clothes, colors and proportions in all five panels, the whole body visible in every panel, standing still in a neutral pose. The shield in front and the broad open back are clearly visible in the TOP and SIDE views. Same family as MF-01 Weasel and MF-10 El Toro: chunky cartoon animal mafia, angry frown. Flat matte 2-3 tone cel shading, thin closed dark outline, big simple shapes, minimal detail, no gloss, no sparkles, no shadow on the ground.
```
Lưu thành `src/assets/images/sheet_mafia_gorilla.jpg`.

## 4. Hồng hạc vũ công (ưu tiên 1)

Xoay tròn đá, xong thì chóng mặt. Dáng cao mảnh để khác hẳn mấy con kia.

**Đính kèm:** `src/assets/images/sheet_mafia_el_toro.jpg` và `src/assets/images/sheet_mafia_weasel_1798046474198.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheets (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded purple border frames and bold italic header "MF-14 / FLAMINGO DANCER". A tall flamingo show dancer with a round pear-shaped body, a long S-shaped neck and two long but thick sturdy legs with big feet, coral pink feathers, a big black-tipped beak, one raised angry eyebrow. The flamingo wears a plain matte purple vest with gold trim fully covering the body, a wide fluffy crimson feather boa around the base of the neck, a tall headdress of three crimson feathers with a gold band, and chunky steel-toed purple dancing shoes. Exactly the same character, clothes, colors and proportions in all five panels, the whole body visible in every panel, standing still in a neutral pose. The feather headdress, the round boa and the big shoes are clearly visible in the TOP view. Same family as MF-01 Weasel and MF-10 El Toro: chunky cartoon animal mafia, angry frown. Flat matte 2-3 tone cel shading, thin closed dark outline, big simple shapes, minimal detail, no gloss, no sparkles, no shadow on the ground.
```
Lưu thành `src/assets/images/sheet_mafia_flamingo.jpg`.

## 5. Gấu mèo móc túi (ưu tiên 1)

Không đánh, chỉ giật vàng rồi chạy. Nhìn là biết ăn trộm.

**Đính kèm:** `src/assets/images/sheet_mafia_el_toro.jpg` và `src/assets/images/sheet_mafia_weasel_1798046474198.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheets (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded purple border frames and bold italic header "MF-15 / RACCOON PICKPOCKET". A small quick raccoon thief, a head shorter than MF-01 Weasel: grey-brown fur, black mask around the eyes, big round ears, sly wide grin with one gold tooth, long fluffy striped tail. He wears a crimson and black striped shirt, a black beanie, black fingerless gloves and soft black shoes. On his back he carries a big stuffed cream sack closed with a rope, with a few gold coins sticking out of the top. Exactly the same character, clothes, colors and proportions in all five panels, the whole body visible in every panel, standing still in a neutral pose. The sack, the ears and the striped tail are clearly visible in the TOP view. Same family as MF-01 Weasel and MF-10 El Toro: chunky cartoon animal mafia, angry frown. Flat matte 2-3 tone cel shading, thin closed dark outline, big simple shapes, minimal detail, no gloss, no sparkles, no shadow on the ground.
```
Lưu thành `src/assets/images/sheet_mafia_raccoon.jpg`.

## 6. Cú gác đèn (ưu tiên 1)

Rọi đèn báo động. Đèn phải to để thấy từ xa.

**Đính kèm:** `src/assets/images/sheet_mafia_el_toro.jpg` và `src/assets/images/sheet_mafia_weasel_1798046474198.jpg`
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheets (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded purple border frames and bold italic header "MF-16 / SPOTLIGHT OWL". A round barrel-shaped owl security guard: brown and cream feathers, huge round yellow eyes, small hooked beak, two pointed feather tufts like eyebrows, short thick feet. The owl wears a dark navy security vest with a gold badge without letters, a navy peaked cap and a crimson armband. On the right shoulder it carries an oversized round stage spotlight, black metal with a big pale yellow lens and a yoke handle, held with one wing. No light beam is drawn. Exactly the same character, clothes, colors and proportions in all five panels, the whole body visible in every panel, standing still in a neutral pose. The round spotlight pointing forward, the cap and the feather tufts are clearly visible in the TOP view. Same family as MF-01 Weasel and MF-10 El Toro: chunky cartoon animal mafia, angry frown. Flat matte 2-3 tone cel shading, thin closed dark outline, big simple shapes, minimal detail, no gloss, no sparkles, no shadow on the ground.
```
Lưu thành `src/assets/images/sheet_mafia_owl.jpg`.

## 7. Tranh thẻ chọn vùng Las Vegas (ưu tiên 2)

Hình lớn trên thẻ của bảng Lên xe, cạnh thẻ Mexico.

**Đính kèm:** `game/regions/mexico.png`
```
Wide region card illustration for a mobile game, 1600x900, matching the style of the attached Mexico card, no text, no letters, no numbers, no UI, no frame. A desert gambling city ruled by an animal mafia at midnight, seen from a high three-quarter angle: a road runs from a small shabby motel with a half broken blank neon sign in the foreground, along a wide wet street with palm trees and a big fountain, past a turquoise swimming pool with a giant yellow rubber duck, to a huge casino with a round golden dome in the back, and on top of it a theater with crimson curtains and a giant black top hat with a crimson band as its roof. Neon tubes in pink and turquoise on dark blue and violet buildings, a big moon, dark red desert mountains on the horizon. A blue pickup truck drives on the road toward the viewer's right. Clear layers from front to back. Keep the bottom fifth calm and darker, because the name of the land is written there. No people, no animals, no real hotels or landmarks. Flat matte colors, 2 to 3 tone cel shading, thin dark outline, simple readable shapes.
```
Lưu thành `game/regions/vegas.png`.

## 8. Khu 1: Nhà Nghỉ Ven Đường (ưu tiên 2)

**Đính kèm:** `src/assets/images/env_kit_arena_buildings.jpg` và `src/assets/images/env_kit_arena_props.jpg`
```
Environment prop sheet for a top-down mobile shooter, ten separate objects in a 5 by 2 grid, matching the style, outline and camera angle of the attached sheets. Things from a shabby roadside motel in the desert outside a gambling city. Row 1: a long one-story motel block WITHOUT A ROOF, open from above, three small rooms with a bed in each, every room with a front doorway and a low window opening; a motel reception hut WITHOUT A ROOF with a desk and two doorways; a tall roadside welcome sign, blank, star on top, half of its bulbs broken; an empty cracked swimming pool with a ladder; an ice machine. Row 2: a vending machine with fish and shells painted on it; a faded pink convertible car with flat tires; a low wall of breeze blocks; two plastic sun loungers stacked; a grey electric box on a post with a lightning symbol. Night time colors: dark blue and violet shadows, accents of neon pink and turquoise. Everything low is about waist high to a character and wide enough to hide behind. Isometric three-quarter view from above, same angle and scale for every object, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky rounded shapes, minimal detail, neon tubes are flat bright lines without any glow or blur, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```
Lưu thành `src/assets/images/env_kit_vegas_motel.jpg`.

## 9. Khu 2: Đại Lộ Neon (ưu tiên 2)

**Đính kèm:** `src/assets/images/env_kit_arena_buildings.jpg` và `src/assets/images/env_kit_arena_props.jpg`
```
Environment prop sheet for a top-down mobile shooter, ten separate objects in a 5 by 2 grid, matching the style, outline and camera angle of the attached sheets. Things from a wide city boulevard full of neon signs. Row 1: a very long black limousine with purple windows; a round stone fountain basin with a low rim and three water nozzles, water calm; a giant white dice with rounded corners and red dots, as tall as a character; a yellow taxi without any sign text; a palm tree in a square planter with a ring of bulbs. Row 2: a neon sign in the shape of a pink flamingo on a pole; a neon sign in the shape of a turquoise fish on a pole; a big blank arrow sign with a border of round bulbs; a red velvet rope between two golden posts; a street souvenir cart with a striped canopy. Night time colors: dark blue and violet shadows, accents of neon pink and turquoise. Everything low is about waist high to a character and wide enough to hide behind. Isometric three-quarter view from above, same angle and scale for every object, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky rounded shapes, minimal detail, neon tubes are flat bright lines without any glow or blur, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```
Lưu thành `src/assets/images/env_kit_vegas_strip.jpg`.

## 10. Khu 3: Hồ Bơi Hoàng Gia (ưu tiên 2)

**Đính kèm:** `src/assets/images/env_kit_arena_buildings.jpg` và `src/assets/images/env_kit_arena_props.jpg`
```
Environment prop sheet for a top-down mobile shooter, ten separate objects in a 5 by 2 grid, matching the style, outline and camera angle of the attached sheets. Things from a luxury hotel pool party at night. Row 1: a giant yellow inflatable rubber duck; a round pink inflatable swim ring; a floating inflatable bed with turquoise stripes; a round poolside bar WITHOUT A ROOF with a wooden counter and four stools; a white cabana tent with open crimson curtains on two sides. Row 2: a sun lounger with a folded towel; a big closed parasol lying on its stand; a low marble planter with a trimmed hedge; a short curved water slide; a marble lion head pouring water into a small basin. Night time colors: dark blue and violet shadows, accents of neon pink and turquoise. Everything low is about waist high to a character and wide enough to hide behind. Isometric three-quarter view from above, same angle and scale for every object, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky rounded shapes, minimal detail, neon tubes are flat bright lines without any glow or blur, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```
Lưu thành `src/assets/images/env_kit_vegas_pool.jpg`.

## 11. Khu 4: Sòng Bạc Vận Đỏ (ưu tiên 2)

Trong nhà. Máy đánh bạc chỉ là thùng đồ bắn vỡ, nên cần thêm bản vỡ.

**Đính kèm:** `src/assets/images/env_kit_arena_buildings.jpg` và `src/assets/images/env_kit_arena_props.jpg`
```
Environment prop sheet for a top-down mobile shooter, ten separate objects in a 5 by 2 grid, matching the style, outline and camera angle of the attached sheets. Things from inside a big casino. Row 1: a chunky crimson and gold slot machine with a lever, its three reels show a fish, a shell and a star; the same slot machine smashed open with gold coins spilling out; a row of three slot machines side by side; a half-round card table with green felt, a few cream cards with red diamond shapes and stacks of chips; a big round wheel table with a wooden wheel in the middle colored in crimson and black wedges. Row 2: a cashier booth with a counter and golden bars; a round velvet sofa around a golden pillar; a low crimson partition wall with a golden rail; a toppled stack of giant casino chips, waist high; a steel vault door frame standing in a thick wall piece, door open. Rich indoor colors: crimson, dark violet and gold, a few turquoise accents. Everything low is about waist high to a character and wide enough to hide behind. Isometric three-quarter view from above, same angle and scale for every object, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky rounded shapes, minimal detail, neon tubes are flat bright lines without any glow or blur, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```
Lưu thành `src/assets/images/env_kit_vegas_casino.jpg`.

## 12. Khu 5: Nhà Hát Don Magico (ưu tiên 2)

Đấu trường của trùm: ba cái nón phải to đủ để cả con hổ chui vào.

**Đính kèm:** `src/assets/images/env_kit_arena_buildings.jpg` và `src/assets/images/env_kit_arena_props.jpg`
```
Environment prop sheet for a top-down mobile shooter, ten separate objects in a 5 by 2 grid, matching the style, outline and camera angle of the attached sheets. Things from a magician's theater stage. Row 1: a giant black top hat standing upside down with a crimson band, big enough for a large character to climb in; the same giant hat torn open at the side; a crimson stage curtain drawn to one side on a golden rail; a tall box for the sawing trick, purple with golden stars, on wheels; a stage spotlight on a tripod. Row 2: a wooden stage floor corner piece with a low front edge and footlights; a row of three crimson theater seats, waist high; a big round golden birdcage, open and empty; a stack of three travel trunks with star stickers; a round steel safe with a gold wheel handle, door slightly open. Rich stage colors: crimson, dark violet and gold, a few turquoise accents. Everything low is about waist high to a character and wide enough to hide behind. Isometric three-quarter view from above, same angle and scale for every object, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky rounded shapes, minimal detail, neon tubes are flat bright lines without any glow or blur, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```
Lưu thành `src/assets/images/env_kit_vegas_theater.jpg`.

## 13. Đồ nổ (ưu tiên 2)

Bắn trúng là nổ, nên phải nhận ra ngay từ trên cao: **món nào nổ cũng đỏ tươi và có sọc vàng**, không món thường nào được giống vậy.

**Đính kèm:** `src/assets/images/env_kit_arena_buildings.jpg` và `src/assets/images/env_kit_arena_props.jpg`
```
Environment prop sheet for a top-down mobile shooter, eight separate objects in a 4 by 2 grid, matching the style, outline and camera angle of the attached sheets. Things that explode when shot, plus what is left of them. Every intact object is bright signal red with one thick yellow stripe, so it stands out from ordinary barrels and crates. Row 1, intact: a red fuel drum with a yellow stripe and a flame symbol on the side and on the lid; two red propane gas bottles standing together in a small rack; an old red fuel pump with a hose; an open red wooden crate full of colorful firework rockets. Row 2, the same four in the same order after the explosion: the drum burst open and blackened with bent metal petals; the empty rack bent with torn bottles; the pump broken off at the bottom with a black stump; the crate in charred splinters with a few burnt rocket sticks. No fire and no smoke are drawn. Night time colors: dark blue and violet shadows, accents of neon pink and turquoise. Everything low is about waist high to a character and wide enough to hide behind. Isometric three-quarter view from above, same angle and scale for every object, evenly spaced, not overlapping, plain pure white background. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, thin dark outline, chunky rounded shapes, minimal detail, neon tubes are flat bright lines without any glow or blur, no characters, no text, no letters, no labels, no numbers, no ground shadow. 16:9, 1376x768
```
Lưu thành `src/assets/images/env_kit_vegas_explosives.jpg`.

## 14. Ô nền (ưu tiên 2)

**Đính kèm:** `src/assets/images/tile_kit_arena.jpg`
```
Ground tile sheet for a top-down mobile game, matching the style of the attached sheet: nine separate square tiles in a 3 by 3 grid with white gaps between them, seen exactly from straight above, no perspective, each tile seamless so its edges repeat on all four sides: dark blue-grey desert sand at night with a few pebbles; dark wet asphalt; the same asphalt with one worn dashed cream line running straight from the top edge to the bottom edge through the exact middle; violet-grey sidewalk slabs; pale turquoise pool tiles with a thin white grid; light sandstone pool deck slabs; crimson casino carpet with a simple repeating pattern of dark red diamonds; black and dark violet checkered polished floor; warm brown stage floor boards. Hand-drawn cartoon game asset style, flat matte colors, 2 to 3 tone cel shading, soft low contrast so characters stand out, thin dark lines, minimal detail, no gloss, no reflections, no objects, no characters, no text, no labels. 1:1, 1536x1536
```
Lưu thành `src/assets/images/tile_kit_vegas.jpg`.

## Kiểm tra trước khi giao
- Bảng nhân vật: năm ô là **cùng một con**, đúng màu, đúng đồ. Ô TOP nhìn từ trên xuống phải nhận ra được, vì trong game nhìn từ trên.
- Không có chữ và số trên lá bài, biển hiệu, máy đánh bạc. Riêng tiêu đề và tên ô của bảng nhân vật thì có chữ.
- Nhà nào vào được thì không mái, thấy rõ bên trong.
- Mọi món trong một bảng cùng góc nhìn, cùng tỷ lệ, không chồng lên nhau.
