# Nail Studio
サロン用の手と付け爪を観察する画面です。dist をそのまま静的配信できます。
デザインは画面を開いている間、左右と指別に保ちます。永続保存や外部送信はしません。
操作は指の選択、ドラッグ、ピンチ。施術デモは工程名で一時停止し、再生位置を調整できます。
再ビルドには three 0.181.2 と esbuild 0.28.2 を使います。

    npm install --no-save three@0.181.2 esbuild@0.28.2
    npx esbuild src/start.js --bundle --minify --outfile=dist/studio.js

GLBの爪ノードに対し、ネイルは同一のローカル座標で重ねています。左右の位置・向きと寸法は R.json と L.json に入っています。
WebGL2 が無効な環境では、同じ3Dモデルを CPU で投影します。反射や影、動作速度には差があります。
