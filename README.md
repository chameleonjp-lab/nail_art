# Nail Studio｜手と爪の立体アトラス
サロン用の手と付け爪を観察する画面です。dist をそのまま静的配信できます。
デザインは画面を開いている間、左右と指別に保ちます。永続保存や外部送信はしません。
操作は指の選択、ドラッグ、ピンチ。施術デモは工程名で一時停止し、再生位置を調整できます。
再ビルドには three 0.181.2 と esbuild 0.28.2 を使います。

    npm install --no-save three@0.181.2 esbuild@0.28.2
    npx esbuild src/start.js --bundle --minify --outfile=dist/studio.js

GLBの爪ノードに対し、ネイルは同一のローカル座標で重ねています。左右の位置・向きと寸法は R.json と L.json に入っています。
WebGL2 が無効な環境では、同じ3Dモデルを CPU で投影します。反射や影、動作速度には差があります。

## 第2版　自由施術と調色
「手のモデル」で指と付け爪を選び、「ベースを調色」で下地を変更します。「自由施術」では選択した1本に描けます。第3版では自爪のまま仮想の下地に描けます。手描きの取り消しは現在の編集画面で最大15回です。「手で見る」で手全体に戻ります。

「筆の色を調整」で元の色と新しい色を比較できます。写真を選び、写真内をタップするか、6桁の色番号を入力します。96色から2色ずつ選び、顔料の吸収と散乱を近似して配合を求めます。A・Bの色と割合を変えて調整できます。「そのまま使う」で目標色を直接指定できます。写真の処理はブラウザ内で完結します。色見本は形状と色を比較するための簡易表示で、実物の顔料や照明の再現には使えません。

## 第3版　自由施術
お客様の指を選び、自由施術を開きます。「回転」で角度を整えて「描く」に戻します。2本指で拡大・移動できます。「手全体」は周りの指を表示し、「手で見る」は手全体を画面に収めます。

付け爪の「ヤスリ」は先端を横になぞると削れます。太さ、ジェルと筆の設定の筆圧、ヤスリの粗さと角度で削れ方を調整できます。形や長さを選び直すと削り量がリセットされます。手描きを消しても削り量は残ります。平筆と細筆は塗布量や運び方で厚みが変わります。自爪と付け爪の手描きは別に保ちます。

写真の中央に白い反射や影がある場合は均一な位置を選び直してください。周囲7×7画素で採色する設定が初期値です。調色画面を閉じると写真を破棄します。ファイルは24 MBまで。読み込める形式はブラウザに依存します。

[実測の根拠、近似式と範囲](docs/Nail-Studio-v3.md) を参照してください。数値検査は Node.js 24 で `node tests/verify.mjs` を実行します。

## 第4版　工程に沿って施術
「自由施術」で対象の指を選び、「工程に沿って施術」を開きます。「施術デモ」の「自分で施術する」からも開始できます。手の15コースは第5版から技術の練習に絞りました。フットは手順の閲覧用です。練習途中の指には下線が出ます。指を選び直すと続きから作業できます。確定は1本ずつです。途中経過と結果は再読み込みで消えます。

- 画面の割合は、模型上の対象面をどの程度なぞったかを表す目安です。画像上の面積で計算するため、爪の実面積とは異なります。清拭などは55%に達すると残りを一括で仕上げられます。
- 仕上げ前の側面・先端はそれぞれの視点ボタンで確認してください。戻れる範囲は直前3工程、描画の取り消しは今開いている工程の最大15手です。施術中は下の層を保護するため、手直しには「戻す」「やり直す」を使います。
- 「アート2本」の44種類は手順と道具を見ながら描く練習です。光の帯と金属光沢の補助描画は色として記録されます。実際の反射、接着、皮膚への作用、化学反応、材料の硬化率は計算していません。
- src/procedures.json は Nail Atlas 第2版の施術に必要な部分です。src/service.mjs が工程の順序と判定、src/treatment.mjs が作業範囲と形状、src/guided.js と src/service-ui.js が編集画面を担当します。

Node.js 24 で `node tests/service.mjs` と `node tests/verify.mjs` を実行します。前者は工程の順序、保留・戻し、参照と形状を検査します。画面の操作検証は別途行います。

## 第5版　対面での操作、立体パーツ、長い付け爪

コースを選ぶと整爪や根元のケア、既存の材料を落とす作業から始まります。「自由施術」では直接描くこともできます。画面上部の「右手・左手」はお客様の手です。「対面」で指先を手前に向け、「右持ち・左持ち」で道具を持つ側を変えられます。

「位置合わせ」を押して筆先を移動し、「ここから描く」を押すと、次のドラッグは合わせた位置から始まります。ヤスリや清拭では「ここから作業」と表示します。爪から外れている間も筆は動き、その間は塗りません。回転や形状の観察中は道具を隠します。筆圧と角度による広がりを含む接触幅は持ち手の下に表示します。

「立体パーツ」で種類を選び、爪をタップします。点線で囲んだものを動かしたり、色・サイズ・回転を調整したりできます。「新しく置く」で選択を解除し、「複製」で同じ飾りを増やせます。穴のあるビーズも中央から動かせます。パーツは爪の表面の位置と傾きに合わせます。接着の強度、衝突、引っ掛かりは計算しません。

「手のモデル」か「爪のモデル」で付け爪を選ぶと延長は3〜40 mmです。全長は自爪と延長分の合計の目安です。長さを変えても既存のパーツは爪の上で同じ割合の位置に残り、パーツ自体の大きさは変わりません。

### 検査方法

上記の2本の検査に加えて、Node.js 24 で以下を実行します。2つ目は本体と同じ依存ライブラリを使います。

    node tests/technique.mjs
    npx esbuild tests/models.mjs --bundle --platform=node --format=esm --outfile=/tmp/nail-models-test.mjs
    node /tmp/nail-models-test.mjs

正面で左右10本、10形状、延長3・13・25・40 mmの400条件を使います。中央で8通りの接触範囲を検査し、40 mmでは対面に変えた際の軌跡も比較します。測るのは256×448の塗布用格子で対象になる点の幅です。色の濃淡や端の見え方、実物の筆との比較は含みません。手描きの極細線は長い爪や斜めから見た場合に格子の間隔の影響を受けます。実機のSafariと異なる環境で確認した場合はその点を区別します。

## 第6版　材料と工程
第4・5版の手順と異なる点は、44種類で専用の道具と工程を使うこと、通常の装飾配置時に重なりを判定することです。磁石は固める前の磁性ジェルにだけ作用します。画面上の数値は模型用です。詳しい条件は dist/plan.html にあります。

    npm install --no-save three@0.181.2 esbuild@0.28.2 @napi-rs/canvas
    node tests/care.mjs && node tests/media.mjs
    npx esbuild tests/optics.mjs tests/all.mjs --platform=node --format=esm --bundle --external:@napi-rs/canvas --outdir=.test --out-extension:.js=.mjs
    node .test/optics.mjs && node .test/all.mjs --report

文書は Python の markdown-it-py と Node.js を使って python scripts/plan.py で更新します。tests/preview.js はローカル検査用で配信しません。タッチを模した試験のときだけブラウザが発行した入力に限定して setPointerCapture を呼び、start.js の後ろに試験用の処理を連結します。通常のビルドは冒頭のコマンドを使います。

## 第7版　接触と仕上がりの再検査

第6版の報告にある28技法の省略、同じ場所への反復、空振りでの切削、筆の再接触、フォーム両端の組み合わせ、塗り残し、段差の見逃しを検査します。20形状を選択できます。検査範囲と制限は docs/results.md、技法ごとの件数は docs/checks.json に記録します。

    npm install --no-save three@0.181.2 esbuild@0.28.2 @napi-rs/canvas
    for t in care service media technique verify; do node tests/$t.mjs || exit 1; done
    npx esbuild tests/all.mjs tests/optics.mjs tests/models.mjs tests/adversarial.mjs --platform=node --format=esm --bundle --external:@napi-rs/canvas --outdir=.test --out-extension:.js=.mjs
    for t in models optics adversarial; do node .test/$t.mjs || exit 1; done
    node .test/all.mjs --report
    python3 scripts/plan.py
    npx esbuild src/start.js --bundle --minify --outfile=dist/studio.js

画面検査には tests/regression-preview.js、tests/courses-preview.js、tests/preview.js をこの順で一時的に連結します。模擬入力だけはブラウザによるポインターの捕捉を省きます。配信用は必ず src/start.js 単独から組み立て、検査ボタンが含まれないことを確認します。

## 第8版　造形・電動マシン・シール・ケア

最初の画面で「施術コース」「電動マシン」「シール」を選べます。手の練習は18コースです。既存の番号を保ち、立体造形に20〜22番を使います。足は手順のみです。各テストの対象と限界は [検証記録](docs/results.md) を参照してください。

    npm install --no-save three@0.181.2 esbuild@0.28.2 @napi-rs/canvas@1.2.1
    bash scripts/verify.sh --report
    python3 -m pip install markdown-it-py
    python3 scripts/plan.py
    npx esbuild src/start.js --bundle --minify --outfile=dist/studio.js

数値検査は14組です。--report を省くと docs/checks.json を変更しません。画面で模擬操作する場合は第7版の3ファイルの後に、tests/ 内の structure-preview.js、transfer-preview.js、drill-preview.js、spa-preview.js を順に連結します。検査用ファイルを配信物に含めないでください。

## 第9版　仕上がりを撮影する

「仕上がりを撮影」で6ポーズ、3方向の傾き、4色の背景を選び、1,200 × 1,500のPNGを端末内で作成できます。元の手と撮影用の手は形状と素材を共用し、関節の状態を分けています。前腕は表示しません。指で描くときの照準は指の34〜56ピクセル上にあります。マウスとペンは入力位置をそのまま使います。

第8版と同じ依存関係で `bash scripts/verify.sh --report` を実行すると、撮影の構図と道具の検査を含む16組を実行します。画面検査は第8版の順に続けて tests/touch-preview.js（撮影）と tests/pointing-preview.js（入力）を追加します。画面検査用のファイルは配信物に含めません。撮影は画像生成の完了を待って次のポーズに切り替えます。アートの検査では各技法を完成させ、実際に撮影した結果も確認します。
