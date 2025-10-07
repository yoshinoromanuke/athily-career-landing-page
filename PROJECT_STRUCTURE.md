# 📁 プロジェクト構造の詳細説明

このドキュメントでは、プロジェクト内のすべてのファイルとフォルダについて**詳しく**解説します。

---

## 🌳 全体構造

```
athily-career-landing-page/
│
├── 📄 index.html              # メインのランディングページ
├── 📄 first-view.html         # ファーストビューテスト用
├── 📄 save_logo.html          # ロゴ保存用ページ
├── 📄 index.html.bak          # index.htmlのバックアップ
│
├── 📁 css/                    # スタイルシート（デザイン）
│   ├── 📄 style.css          # メインスタイル
│   ├── 📁 vendors/           # 外部ライブラリのCSS
│   │   ├── reset.css        # ブラウザのデフォルトスタイルをリセット
│   │   └── splide.min.css   # スライダーのスタイル
│   └── 📁 scss/              # Sass/SCSSファイル（CSS作成の元ファイル）
│
├── 📁 js/                     # JavaScript（動き・機能）
│   ├── 📄 script.js          # メインスクリプト
│   ├── 📄 scroll.js          # スクロール関連
│   ├── 📄 modal.js           # モーダル（ポップアップ）
│   ├── 📄 accordion.js       # アコーディオン（開閉メニュー）
│   ├── 📄 hamburger.js       # ハンバーガーメニュー
│   └── 📁 vendors/           # 外部ライブラリのJS
│       ├── jquery-3.6.0.min.js    # jQuery本体
│       └── splide.min.js          # スライダー機能
│
├── 📁 images/                 # 画像ファイル
│   ├── 📄 logo.svg           # ロゴ画像（ベクター形式）
│   ├── 📄 favicon.ico        # ファビコン（タブアイコン）
│   ├── 📄 ogp.jpg            # SNSシェア時の画像
│   ├── 📁 icon/              # アイコン画像
│   └── ...                   # その他の画像
│
├── 📁 webfonts/              # Webフォント
│   ├── *.woff                # フォントファイル
│   └── *.woff2               # フォントファイル（圧縮版）
│
├── 📁 psd/                    # デザイン元ファイル
│   └── design.psd            # Photoshopファイル
│
├── 📁 .cursor/                # Cursor IDE設定
├── 📁 .specstory/             # SpecStory設定
├── 📁 .vscode/                # VS Code設定
├── 📁 .clinerules/            # Cliner設定
│
├── 📄 .gitignore              # Gitで無視するファイルの設定
├── 📄 .cursorindexingignore   # Cursorで無視するファイルの設定
├── 📄 README.md               # プロジェクトの説明（このファイル）
├── 📄 SETUP_GUIDE.md          # セットアップガイド
├── 📄 PROJECT_STRUCTURE.md    # プロジェクト構造説明
└── 📄 HOW_TO_EDIT.md          # 編集方法ガイド
```

---

## 📄 HTMLファイルの詳細

### index.html（メインページ）

**役割**：ランディングページのメインファイル

**内容**：
- ヘッダー（上部ナビゲーション）
- ファーストビュー（最初に見える画面）
- サービス紹介セクション
- 実績紹介セクション
- メンバー紹介セクション
- お問い合わせフォーム
- フッター（下部情報）

**編集時の注意点**：
- タグの開始と終了を正しく対応させる
- クラス名を変更する場合はCSSも確認する
- 画像パスは相対パスで指定（`./images/...`）

---

### first-view.html（テスト用）

**役割**：ファーストビュー部分だけを切り出したテストページ

**使い方**：
- ファーストビューのデザインを調整する時に使う
- 動作確認が早くできる
- 問題なければ `index.html` に反映

---

### save_logo.html（ロゴ保存用）

**役割**：SVGロゴをPNG形式で保存するためのツール

**使い方**：
1. ブラウザで開く
2. 右クリック → 「名前を付けて保存」
3. PNG形式でロゴが保存できる

---

## 🎨 CSSファイルの詳細

### css/style.css（メインスタイル）

**役割**：ページ全体のデザインを定義

**主な設定内容**：

#### 1. 変数定義
```css
:root {
    --primary-color: #FF6B6B;     /* メインカラー */
    --secondary-color: #4A90E2;   /* サブカラー */
    --text-color: #333333;        /* テキストカラー */
    --background-color: #FFFFFF;  /* 背景色 */
}
```

#### 2. レイアウト
```css
.container {
    max-width: 1200px;    /* 最大幅 */
    margin: 0 auto;       /* 中央寄せ */
    padding: 0 20px;      /* 左右の余白 */
}
```

#### 3. レスポンシブ対応
```css
/* スマホ用（767px以下） */
@media (max-width: 767px) {
    .header { ... }
}

/* タブレット用（768px～1023px） */
@media (min-width: 768px) and (max-width: 1023px) {
    .header { ... }
}

/* PC用（1024px以上） */
@media (min-width: 1024px) {
    .header { ... }
}
```

---

### css/vendors/reset.css

**役割**：ブラウザのデフォルトスタイルをリセット

**内容**：
- すべての要素のmargin、paddingを0に設定
- 一貫したスタイルの土台を作る

**編集の必要性**：
- 基本的に編集不要
- 全ページ共通で使用

---

### css/vendors/splide.min.css

**役割**：Splide.js（スライダー）のスタイル

**内容**：
- スライダーのデザイン
- 矢印ボタンのスタイル
- ページネーション（ドット）のスタイル

**カスタマイズ方法**：
```css
/* style.css でカスタマイズ */
.splide__arrow {
    background-color: #FF6B6B; /* 矢印の色を変更 */
}
```

---

## ⚙️ JavaScriptファイルの詳細

### js/script.js（メインスクリプト）

**役割**：ページ全体の動作を制御

**主な機能**：

#### 1. ヘッダーの固定
```javascript
$(window).scroll(function() {
    if ($(this).scrollTop() > 100) {
        $('.header').addClass('fixed');
    }
});
```

#### 2. スムーススクロール
```javascript
$('a[href^="#"]').click(function() {
    // ページ内リンクをスムーズにスクロール
});
```

#### 3. スライダーの初期化
```javascript
new Splide('.splide', {
    type: 'loop',
    autoplay: true,
}).mount();
```

---

### js/scroll.js（スクロール関連）

**役割**：スクロール時のアニメーション

**主な機能**：
- 要素が画面に入ったらフェードイン
- スクロールに応じて表示・非表示を切り替え

---

### js/modal.js（モーダル）

**役割**：ポップアップ表示の制御

**使い方**：
```html
<!-- ボタン -->
<button class="modal-open" data-target="modal1">開く</button>

<!-- モーダル -->
<div id="modal1" class="modal">
    <p>内容</p>
    <button class="modal-close">閉じる</button>
</div>
```

---

### js/accordion.js（アコーディオン）

**役割**：開閉メニューの制御

**HTML構造**：
```html
<div class="accordion">
    <div class="accordion-header">質問</div>
    <div class="accordion-content">回答</div>
</div>
```

---

### js/hamburger.js（ハンバーガーメニュー）

**役割**：スマホ用メニューの開閉

**HTML構造**：
```html
<button class="hamburger">
    <span></span>
    <span></span>
    <span></span>
</button>

<nav class="nav-menu">
    <!-- メニュー内容 -->
</nav>
```

---

### js/vendors/jquery-3.6.0.min.js

**役割**：jQuery本体

**説明**：
- JavaScriptを簡単に書けるライブラリ
- すべてのスクリプトで使用
- **削除や変更は絶対にしない**

---

### js/vendors/splide.min.js

**役割**：スライダー機能

**使い方**：
```html
<!-- HTML -->
<div class="splide">
    <div class="splide__track">
        <ul class="splide__list">
            <li class="splide__slide">スライド1</li>
            <li class="splide__slide">スライド2</li>
        </ul>
    </div>
</div>

<!-- JavaScript -->
<script>
new Splide('.splide', {
    type: 'loop',
    autoplay: true,
    interval: 3000,
}).mount();
</script>
```

---

## 🖼️ 画像ファイルの詳細

### images/logo.svg

**形式**：SVG（ベクター形式）

**特徴**：
- 拡大しても画質が劣化しない
- ファイルサイズが小さい
- 色やサイズを簡単に変更できる

**使用場所**：
- ヘッダー
- フッター

---

### images/favicon.ico

**役割**：ブラウザのタブに表示されるアイコン

**サイズ**：16x16px または 32x32px

**変更方法**：
1. 新しいアイコンを用意（.ico形式）
2. `images/favicon.ico` を置き換え
3. ブラウザのキャッシュをクリア

---

### images/ogp.jpg

**役割**：SNSでシェアされた時に表示される画像

**推奨サイズ**：1200x630px

**使用場所**：
```html
<meta property="og:image" content="./images/ogp.jpg">
```

**変更時の注意**：
- 適切なサイズに調整する
- ファイルサイズを抑える（100KB以下推奨）
- テキストを含める場合は読みやすく

---

### images/icon/

**内容**：各種アイコン画像

**ファイル形式**：
- SVG（推奨） - 拡大しても綺麗
- PNG（透過対応） - 汎用性が高い

---

## 🔤 Webフォントの詳細

### webfonts/

**役割**：カスタムフォントの表示

**ファイル形式**：
- `.woff2`（最新、圧縮率高い）
- `.woff`（古いブラウザ用）

**CSS での使用**：
```css
@font-face {
    font-family: 'CustomFont';
    src: url('../webfonts/customfont.woff2') format('woff2'),
         url('../webfonts/customfont.woff') format('woff');
}

body {
    font-family: 'CustomFont', sans-serif;
}
```

---

## 🎨 PSDファイルの詳細

### psd/design.psd

**役割**：デザインの元ファイル（Photoshop）

**使用ソフト**：Adobe Photoshop

**用途**：
- デザインの修正
- 画像の書き出し
- レイアウトの確認

**注意点**：
- ファイルサイズが大きい
- Gitには含めないことが多い（.gitignoreに追加）

---

## ⚙️ 設定ファイルの詳細

### .gitignore

**役割**：Gitで管理しないファイルを指定

**内容例**：
```
# OS関連
.DS_Store
Thumbs.db

# エディタ関連
.vscode/
.idea/

# 大きなファイル
psd/
node_modules/

# 一時ファイル
*.bak
*.tmp
```

---

### .cursorindexingignore

**役割**：Cursor IDEでインデックスしないファイルを指定

**内容**：
- 大きなファイル
- 不要なフォルダ
- バイナリファイル

---

## 📚 ドキュメントファイル

### README.md

**役割**：プロジェクトの概要と使い方

**内容**：
- プロジェクトの説明
- 使い方
- 技術スタック
- トラブルシューティング

---

### SETUP_GUIDE.md

**役割**：開発環境のセットアップ方法

**内容**：
- 必要なツール
- インストール手順
- 初期設定

---

### PROJECT_STRUCTURE.md

**役割**：プロジェクト構造の詳細説明（このファイル）

**内容**：
- ファイル・フォルダの説明
- 役割と使い方
- カスタマイズ方法

---

### HOW_TO_EDIT.md

**役割**：具体的な編集方法のガイド

**内容**：
- テキストの変更方法
- 色の変更方法
- 画像の差し替え方法
- レイアウトの調整方法

---

## 🔄 ファイルの依存関係

```
index.html
    ↓ 読み込み
    ├── css/style.css
    │   └── css/vendors/reset.css
    │   └── css/vendors/splide.min.css
    │
    ├── js/vendors/jquery-3.6.0.min.js
    ├── js/vendors/splide.min.js
    ├── js/script.js
    ├── js/scroll.js
    ├── js/modal.js
    ├── js/accordion.js
    └── js/hamburger.js
```

**重要な順序**：
1. jQuery（最初に読み込む）
2. 外部ライブラリ（splide.min.jsなど）
3. カスタムスクリプト（script.jsなど）

**順序を間違えると動かない！**

---

## 💡 編集時のヒント

### ✅ ファイルを編集する前に

1. **バックアップを取る**
   ```bash
   cp index.html index.html.bak
   ```

2. **Gitでコミットする**
   ```bash
   git commit -am "編集前の状態を保存"
   ```

### ✅ 編集後の確認

1. **ブラウザで表示確認**
   - PC表示
   - スマホ表示（デベロッパーツール）

2. **コンソールエラーを確認**
   - F12 → Console タブ
   - エラーがないか確認

3. **Git でコミット**
   ```bash
   git add .
   git commit -m "〇〇を変更しました"
   git push origin main
   ```

---

## 🐛 トラブルシューティング

### ❓ ファイルを読み込めない

**原因**：パスが間違っている

**解決方法**：
```html
<!-- 相対パス（推奨） -->
<link rel="stylesheet" href="./css/style.css">

<!-- 絶対パス（非推奨） -->
<link rel="stylesheet" href="/Users/admin/css/style.css">
```

---

### ❓ JavaScriptが動かない

**原因**：読み込み順序が間違っている

**解決方法**：
```html
<!-- 正しい順序 -->
<script src="./js/vendors/jquery-3.6.0.min.js"></script>
<script src="./js/vendors/splide.min.js"></script>
<script src="./js/script.js"></script>
```

---

## 📞 質問・サポート

このドキュメントについて質問がある場合：

- **GitHub Issues** - 質問や改善提案
- **メール** - 個別相談

---

**Happy Coding! 🎉**

プロジェクト構造を理解すれば、編集が楽になります！

