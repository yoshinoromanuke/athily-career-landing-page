# ✏️ 編集方法ガイド（初心者向け）

このガイドでは、プロジェクトを**実際に編集する方法**を、具体的な例を交えて解説します。

---

## 📋 目次

1. [テキストの変更](#テキストの変更)
2. [色の変更](#色の変更)
3. [画像の差し替え](#画像の差し替え)
4. [レイアウトの調整](#レイアウトの調整)
5. [新しいセクションの追加](#新しいセクションの追加)
6. [よくある編集例](#よくある編集例)

---

## 📝 テキストの変更

最も基本的な編集です。HTMLファイル内のテキストを変更します。

### 例1：タイトルを変更する

#### 📍 編集場所

**ファイル**：`index.html`
**行数**：42行目あたり

#### 🔍 変更前

```html
<h1>関関同立の現役4回生が教える<br>就活攻略法で内定獲得</h1>
```

#### ✏️ 変更後

```html
<h1>あなたの就活を全力サポート<br>内定まで一緒に頑張ります</h1>
```

#### 💡 ポイント

- `<br>` は改行タグ（改行したい場所に入れる）
- `<h1>` と `</h1>` で囲まれた部分がタイトル
- タグは削除せず、中身だけ変更する

---

### 例2：説明文を変更する

#### 📍 編集場所

**ファイル**：`index.html`
**セクション**：サービス紹介部分

#### 🔍 変更前

```html
<p>関西私大生に特化した就活支援サービスです。</p>
```

#### ✏️変更後

```html
<p>あなたの就活を専門スタッフが徹底サポートします。</p>
```

---

### 例3：リストの項目を変更する

#### 📍 編集場所

**ファイル**：`index.html`
**セクション**：サービス内容

#### 🔍 変更前

```html
<ul>
    <li>ES添削</li>
    <li>面接対策</li>
    <li>企業紹介</li>
</ul>
```

#### ✏️ 変更後

```html
<ul>
    <li>履歴書の書き方指導</li>
    <li>模擬面接トレーニング</li>
    <li>優良企業のご紹介</li>
    <li>内定後のフォローアップ</li>
</ul>
```

#### 💡 ポイント

- `<li>` で項目を追加できる
- 不要な項目は `<li>～</li>` ごと削除する

---

## 🎨 色の変更

CSSファイルを編集して、サイトの色を変更します。

### 色の基本知識

#### 色の指定方法

| 方法 | 例 | 説明 |
|-----|-----|------|
| **カラーコード** | `#FF6B6B` | 16進数で指定（最も一般的） |
| **RGB** | `rgb(255, 107, 107)` | 赤・緑・青の数値で指定 |
| **RGBA** | `rgba(255, 107, 107, 0.8)` | RGB + 透明度 |
| **色名** | `red` | 英語の色名（種類が限られる） |

#### 便利なツール

- **Googleカラーピッカー** - Googleで「カラーピッカー」と検索
- **Coolors.co** - https://coolors.co/ （配色生成ツール）
- **Adobe Color** - https://color.adobe.com/ja/ （配色パターン）

---

### 例1：メインカラーを変更する

#### 📍 編集場所

**ファイル**：`css/style.css`
**行数**：冒頭の変数定義部分

#### 🔍 変更前

```css
:root {
    --primary-color: #FF6B6B;      /* 赤色 */
    --secondary-color: #4A90E2;    /* 青色 */
}
```

#### ✏️ 変更後

```css
:root {
    --primary-color: #6B5AED;      /* 紫色 */
    --secondary-color: #FF8B6B;    /* オレンジ色 */
}
```

#### 💡 ポイント

- `:root` で定義すると、全体に適用される
- 変数名（`--primary-color`）は変更しない
- 値（`#FF6B6B`）だけを変更する

---

### 例2：ボタンの色を変更する

#### 📍 編集場所

**ファイル**：`css/style.css`
**セクション**：`.button` クラス

#### 🔍 変更前

```css
.button {
    background-color: #FF6B6B;
    color: #FFFFFF;
}
```

#### ✏️ 変更後

```css
.button {
    background-color: #4CAF50;  /* 緑色 */
    color: #FFFFFF;
}
```

---

### 例3：背景色を変更する

#### 📍 編集場所

**ファイル**：`css/style.css`
**セクション**：`.hero-section`

#### 🔍 変更前

```css
.hero-section {
    background-color: #F5F5F5;  /* ライトグレー */
}
```

#### ✏️ 変更後

```css
.hero-section {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* グラデーション（紫） */
}
```

#### 💡 ポイント

- `background-color` は単色
- `background` はグラデーションや画像も指定可能

---

## 🖼️ 画像の差し替え

### 例1：ロゴ画像を変更する

#### 📍 手順

1. **新しいロゴ画像を用意**
   - 形式：PNG、SVG、JPG
   - サイズ：横250px、縦50pxくらい
   - ファイル名：`new-logo.svg`

2. **images フォルダに保存**
   ```
   images/
   └── new-logo.svg  ← ここに配置
   ```

3. **HTMLを編集**
   
   **ファイル**：`index.html`
   **行数**：38行目あたり
   
   ```html
   <!-- 変更前 -->
   <img src="./images/logo.svg" alt="株式会社エースリー">
   
   <!-- 変更後 -->
   <img src="./images/new-logo.svg" alt="株式会社エースリー">
   ```

---

### 例2：ファーストビューの背景画像を変更

#### 📍 手順

1. **新しい画像を用意**
   - 推奨サイズ：1920x1080px
   - ファイル形式：JPG（軽量）
   - ファイル名：`hero-bg.jpg`

2. **images フォルダに保存**

3. **CSSを編集**
   
   **ファイル**：`css/style.css`
   
   ```css
   /* 変更前 */
   .hero-section {
       background-image: url('../images/fv-bg.jpg');
   }
   
   /* 変更後 */
   .hero-section {
       background-image: url('../images/hero-bg.jpg');
       background-size: cover;
       background-position: center;
   }
   ```

---

### 例3：メンバー写真を変更

#### 📍 手順

1. **新しい写真を用意**
   - 推奨サイズ：400x400px（正方形）
   - ファイル形式：JPG
   - ファイル名：`member-01.jpg`

2. **images/members/ に保存**
   ```
   images/
   └── members/
       └── member-01.jpg  ← ここに配置
   ```

3. **HTMLを編集**
   
   **ファイル**：`index.html`
   
   ```html
   <!-- 変更前 -->
   <img src="./images/members/old-photo.jpg" alt="メンバー名">
   
   <!-- 変更後 -->
   <img src="./images/members/member-01.jpg" alt="田中太郎">
   ```

---

## 📐 レイアウトの調整

### 例1：余白（マージン・パディング）を調整

#### 💡 基本概念

```
┌─────────────────────┐
│  margin（外側の余白）  │
│  ┌─────────────────┐  │
│  │ padding（内側）  │  │
│  │  ┌───────────┐  │  │
│  │  │  要素      │  │  │
│  │  └───────────┘  │  │
│  └─────────────────┘  │
└─────────────────────┘
```

#### 📍 編集場所

**ファイル**：`css/style.css`

#### 例：セクション間の余白を広げる

```css
/* 変更前 */
.section {
    padding: 40px 0;
}

/* 変更後 */
.section {
    padding: 80px 0;  /* 上下の余白を2倍に */
}
```

---

### 例2：コンテンツの幅を調整

#### 📍 編集場所

**ファイル**：`css/style.css`

```css
/* 変更前 */
.container {
    max-width: 1200px;
}

/* 変更後 */
.container {
    max-width: 1000px;  /* コンテンツ幅を狭く */
}
```

---

### 例3：2カラムレイアウトに変更

#### 📍 編集場所

**ファイル**：`css/style.css`

```css
/* 追加 */
.two-column {
    display: flex;
    gap: 40px;  /* 左右の間隔 */
}

.two-column .left,
.two-column .right {
    flex: 1;  /* 均等に配置 */
}

/* スマホでは縦並び */
@media (max-width: 767px) {
    .two-column {
        flex-direction: column;
    }
}
```

#### HTMLで使用

```html
<div class="two-column">
    <div class="left">
        <h2>左側のコンテンツ</h2>
        <p>説明文...</p>
    </div>
    <div class="right">
        <h2>右側のコンテンツ</h2>
        <p>説明文...</p>
    </div>
</div>
```

---

## ➕ 新しいセクションの追加

### 例：お客様の声セクションを追加

#### 1️⃣ HTMLを追加

**ファイル**：`index.html`
**場所**：お問い合わせフォームの前

```html
<!-- 新しいセクション -->
<section class="testimonials-section">
    <div class="container">
        <h2 class="section-title">お客様の声</h2>
        <div class="testimonials-list">
            <!-- 1つ目の声 -->
            <div class="testimonial-item">
                <img src="./images/user-01.jpg" alt="利用者">
                <p class="comment">
                    エースリーのおかげで第一志望に内定できました！
                </p>
                <p class="name">A大学 田中さん</p>
            </div>
            
            <!-- 2つ目の声 -->
            <div class="testimonial-item">
                <img src="./images/user-02.jpg" alt="利用者">
                <p class="comment">
                    面接対策が本当に役立ちました！
                </p>
                <p class="name">B大学 鈴木さん</p>
            </div>
        </div>
    </div>
</section>
```

#### 2️⃣ CSSでスタイルを追加

**ファイル**：`css/style.css`

```css
/* お客様の声セクション */
.testimonials-section {
    padding: 80px 0;
    background-color: #F9F9F9;
}

.section-title {
    text-align: center;
    font-size: 32px;
    margin-bottom: 40px;
}

.testimonials-list {
    display: flex;
    gap: 40px;
}

.testimonial-item {
    flex: 1;
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    text-align: center;
}

.testimonial-item img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    margin-bottom: 20px;
}

.comment {
    font-size: 16px;
    line-height: 1.8;
    margin-bottom: 20px;
}

.name {
    color: #666;
    font-size: 14px;
}

/* スマホ対応 */
@media (max-width: 767px) {
    .testimonials-list {
        flex-direction: column;
    }
}
```

---

## 🎯 よくある編集例

### 1. フォントサイズを変更

```css
/* 全体のフォントサイズ */
body {
    font-size: 16px;  /* デフォルト */
}

/* 見出しのサイズ */
h1 { font-size: 48px; }
h2 { font-size: 36px; }
h3 { font-size: 24px; }
```

---

### 2. ボタンのデザインを変更

```css
.button {
    background-color: #FF6B6B;
    color: white;
    padding: 15px 40px;
    border: none;
    border-radius: 30px;  /* 角丸 */
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s;  /* アニメーション */
}

.button:hover {
    background-color: #FF5252;  /* ホバー時 */
    transform: translateY(-2px);  /* 少し浮く */
    box-shadow: 0 5px 15px rgba(255, 107, 107, 0.3);
}
```

---

### 3. アニメーションを追加

```css
/* フェードイン */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in {
    animation: fadeIn 0.6s ease-out;
}
```

HTMLで使用：
```html
<div class="fade-in">
    <h2>アニメーション付きの要素</h2>
</div>
```

---

### 4. ホバーエフェクトを追加

```css
/* 画像にホバーエフェクト */
.image-hover {
    transition: transform 0.3s;
}

.image-hover:hover {
    transform: scale(1.05);  /* 1.05倍に拡大 */
}
```

---

## 📱 レスポンシブ対応の編集

### メディアクエリの基本

```css
/* PC（デフォルト） */
.element {
    font-size: 20px;
}

/* タブレット（768px～1023px） */
@media (max-width: 1023px) {
    .element {
        font-size: 18px;
    }
}

/* スマホ（767px以下） */
@media (max-width: 767px) {
    .element {
        font-size: 16px;
    }
}
```

---

### 例：スマホで画像を縦並びにする

```css
/* PC：横並び */
.image-gallery {
    display: flex;
    gap: 20px;
}

/* スマホ：縦並び */
@media (max-width: 767px) {
    .image-gallery {
        flex-direction: column;
    }
}
```

---

## 🐛 編集後のチェックリスト

### ✅ 必ず確認すること

- [ ] タグの開始と終了が正しく対応している
- [ ] ブラウザで表示を確認
- [ ] スマホ表示も確認（F12 → デバイスモード）
- [ ] コンソールにエラーが出ていないか確認
- [ ] 他のページにも影響していないか確認
- [ ] Gitでコミット（変更を保存）

---

## 💡 編集のコツ

### 1. 小さく始める

一度にたくさん変更せず、1つずつ確認しながら進める

### 2. バックアップを取る

```bash
# 編集前にバックアップ
cp index.html index.html.bak
```

### 3. Gitでこまめにコミット

```bash
# 変更を保存
git add .
git commit -m "タイトルを変更"
```

### 4. ブラウザの開発者ツールを活用

- F12キーで開く
- CSSをリアルタイムで試せる
- エラーメッセージを確認できる

### 5. 他のサイトを参考にする

- 好きなデザインを見つける
- 開発者ツールでCSSを確認
- 自分のサイトに応用

---

## 🙋 質問・サポート

分からないことがあれば、遠慮なく質問してください！

- **GitHub Issues** - 質問や提案
- **メール** - 個別相談

---

**Happy Coding! 🎉**

最初は難しく感じるかもしれませんが、少しずつ慣れていきます！

