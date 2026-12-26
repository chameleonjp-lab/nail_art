# 材料と道具の調査・実装計画

2026年12月26日。第5版の技法を操作後の差で検査する。模型の厚み・時間・圧力は画面用の近似値で、製品の条件や安全性は判定しない。

## 2　材料
[Gelish のにじみ用ジェル](https://gelish.com/nail-style-blog/blooming-201)は低粘度の下地にのせた色が時間とともに広がる。[OPI のマーブル](https://www.opi.com/en-GB/nail-art/marble-ous)は点置きした色を筆で混ぜる。溶剤を使う作例と未硬化のジェルに共通する、色の広がりを再現する。塗った色は固定された下地から分け、筆の先で未硬化の部分だけを後ろから引く。色の拡散は透明度を掛けた色と厚みを隣接する場所に移す。[水彩の作例](https://us.naio-nails.com/blogs/not-a-nail-tech/floral-watercolour-nail-set-not-a-nail-tech-ideas-inspiration-naio-nails)も参考に、縁だけ濃い染みを作る。硬化後に動かないことを確かめる。

## 3　筆
[一筆花](https://us.naio-nails.com/blogs/nail-art-guides/nude-nails-with-one-stroke-flower-cover-pink-acrylic-tutorial)、[スポンジ](https://www.opi.com/nail-art/pose-in-pretty)、[スパイダージェル](https://lalona.jp/?pid=186368188)を参照。筆の両端の色、スポンジの細かな穴、引き伸ばすほど細くなる糸を分けて描く。筆の接触幅と筆圧、速度、角度、移動量で毛の筋と厚みを変え、速い操作や重ね塗りによって塗られる量が変化することを検査する。

## 4　立体
[小玉を押し広げる花弁](https://us.naio-nails.com/blogs/3d-nail-art/3d-acrylic-flower-nails-swatching-5-new-acrylic-powders-nail-art-tutorial-with-kirsty)、[編み目](https://naio-nails.co.uk/blogs/seasonal-occasion-nail-art/christmas-jumper-nails-easy-cable-knit-sweater-nail-art-tutorial-with-sarah)、[菱形を盛るキルト](https://naio-nails.co.uk/blogs/nail-art-guides/quilted-cushion-nails-cushioned-gel-nail-design-tutorial-with-kirsty)、[人魚の鱗](https://www.nailjoshi.com/36309/)、[水滴と立体花](https://www.opi.com/nail-art/poptical-illusion)、[押し花の封入](https://naio-nails.com/blogs/acrylic-builder-techniques/encapsulated-spring-flower-nails-easy-milk-bath-acrylic-tutorial-with-sarah)を参照。花弁のくぼみ、編み目の筋、菱形の溝、先細り、水滴の丸み、透明層を重ねた時の起伏を厚みの分布で検査する。

## 5　専用器具
[スタンプ](https://maniology.com/blogs/maniology-blog/let-your-stamping-journey-begin-here)と[裏から塗る手順](https://maniology.com/blogs/maniology-blog/reverse-stamping-2-ways-to-create-successful-and-fullproof-nail-designs)を比較し、表の線と裏側の色を別にする。[ホイル](https://kikilondon.co.uk/products/foil-gel)は押し不足で欠けを生み、[テープ](https://www.opi.com/en-GB/blog/inspiration/stay-at-home-tips-nail-art-tricks)を剥がしたら元の下地を残す。[岩田のエアブラシ](https://www.iwata-airbrush.com/mm5/graphics/00000001/ECL101-IM-SBS.pdf#page=7)を参考に、吹く距離と塗布範囲・濃さの関係を検査する。

## 作成後の検査

`node tests/media.mjs` を実行。27の描画方法を対象に、同じ入力での再現、範囲外の操作、空入力、固定した部分の保護、筆圧、速度、二色の向き、距離による噴霧範囲の差、点置きと引き混ぜ、転写、立体の厚みを確認した。44種類のうち、このファイルで直接処理する道具を使う35種類の見本から169筆を検査した。光学材料など、別の処理を経由する道具を含めた全体の確認は別途行う。

今回の検査では Node.js 用の描画ライブラリ `@napi-rs/canvas` を使い、テープを剥がした中央と両脇の色差、固定後の色、二色筆の左右、水滴越しの下地も画素から確認した。ライブラリのない環境で再実行すると数値検査だけになる。

爪の曲面に沿う256×448の格子上で厚みと未硬化の色を計算する。格子より細かい毛の動きや、硬化の化学反応、流体の厳密な体積保存は扱っていない。水滴や立体造形は高さを算出し、見え方は表示側の光学処理と形状の細かさにも依存する。スタンプの版は花・蝶・結晶の3種類とし、圧着不足やシールのしわ、気泡は見た目の近似とした。
