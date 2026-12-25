# Prompt vẽ Shop của cô cáo

Trong game đang có bản tự dựng: một cô cáo cam mặc váy xanh ngọc, tạp dề trắng, đứng cạnh chiếc xe bán tải đỏ chở hàng. Chơi được rồi, nhưng có hình vẽ thì mình dựng lại cho đẹp và đúng hơn. Shop **không có biển hiệu**, nên không cần vẽ bảng tên.

**Cách dùng:** mỗi khung là một lần vẽ. Chép nguyên khung cho agent, kèm các hình ở dòng "Đính kèm" (đường dẫn tính từ thư mục gốc của repo `DuckovViet`), rồi lưu đúng tên và đẩy lên repo.

| Ưu tiên | Hình | Lưu thành |
|---|---|---|
| 1 | Cô cáo chủ shop, đủ các góc | `src/assets/images/sheet_vixen_shop.jpg` |
| 1 | Xe bán tải chở hàng, đủ các góc | `src/assets/images/sheet_shop_truck.jpg` |
| 2 | Bình máu | `game/icons/potion.png` |

---

## 1. Cô cáo chủ shop (ưu tiên 1)

Tay để trống và hai chân tách rời, để mình làm được động tác vẫy chào.

**Đính kèm:** `src/assets/images/turnaround_blak.jpg` (để giữ cùng tỷ lệ người và cách chia khung)
```
Clean orthographic character turnaround sheet on pure white background, 1024x1024, matching the exact 5-panel layout template of the attached sheet (top-left FRONT, top-right BACK, mid-left SIDE facing right, mid-right TOP overhead view, bottom wide 3/4 VIEW) with thin rounded teal border frames and bold italic header "NPC-01 / FOX SHOPKEEPER". A charming, pretty and friendly young adult fox lady who runs a travelling shop, standing upright on two legs, same chunky big-head proportions as the attached character: bright orange fur (#F0843A), cream muzzle, cheeks and belly, tall pointed ears with dark brown tips and cream insides, big warm green eyes with long lashes, small smile, dark brown paws, a very big fluffy orange tail with a cream tip. She wears a modest teal knee-length dress (#1FB5A6) with short puffy white sleeves, a clean white apron with one front pocket, a pink sash tied in a bow at the back, a yellow neckerchief (#FACC15) and a pink flower next to one ear. Cheerful, wholesome, family friendly. Neutral standing pose, arms slightly away from the body, empty hands, legs apart, exactly the same outfit in every view. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, minimal detail. No weapons, no props, no text other than the header and the panel labels, no shadow on the ground.
```

## 2. Xe bán tải chở hàng (ưu tiên 1)

Mặt bên **phải** của xe (phía hành khách) là quầy bán hàng, trong game mặt này quay về phía người chơi.

**Đính kèm:** `game/buildings/garage.png` và `game/buildings/forge.png` (để giữ cùng kiểu với căn cứ)
```
Clean orthographic prop turnaround sheet on pure white background, 1024x1024, five panels with thin rounded teal border frames and small labels: top-left FRONT, top-right BACK, mid-left SIDE showing the shop counter, mid-right TOP overhead view, bottom wide 3/4 VIEW from above, bold italic header "ENV-12 / SHOP TRUCK". One small chunky old pickup truck turned into a travelling shop: rounded coral red body (#E4576A), cream roof and window frames, big dark wheels, round warm headlights, steel bumper. Over the open truck bed stands a simple wooden frame with a slanted awning in wide yellow and cream stripes (#FACC15, #FBEED3). The side wall of the bed is folded down on the counter side and works as a shop counter. On the bed: two wooden crates, one closed teal treasure chest with golden corners, one olive army helmet; on the counter: a row of round glass bottles with red drink and cork stoppers. The same truck with the same goods in every view. Matching the attached buildings in style: flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, minimal detail. No characters, no driver, no sign board, no text on the truck, no logo, no shadow on the ground.
```

## 3. Bình máu (ưu tiên 2)

Hiện trên nút uống trong trận và ở ô đầu của shop, nên phải nhìn ra ngay khi rất nhỏ.

**Đính kèm:** `game/icons/heart.png` và `game/icons/bag.png`
```
Single game icon on a transparent background, 512x512, one round glass potion bottle with a short neck, a cork stopper and a thin golden ring around the neck, slightly tilted, filling most of the image, three quarters full of bright red drink (#E2354F) with a lighter red surface, one simple cream white heart in the middle of the bottle, one white highlight on the glass. Flat matte colors, 2 to 3 tone cel shading, thick dark outline (#1D1626), chunky toy-like look, matching the attached icons, readable at 48 pixels. No cross, no text, no letters, no bubbles outside, no sparkles, no shadow on the ground.
```
