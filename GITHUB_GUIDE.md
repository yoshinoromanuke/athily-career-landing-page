# 🐙 GitHubへのアップロード手順

このガイドでは、プロジェクトをGitHubにアップロードする方法を解説します。

---

## 📋 目次

1. [前提条件](#前提条件)
2. [初回アップロード手順](#初回アップロード手順)
3. [更新時の手順](#更新時の手順)
4. [よくある質問](#よくある質問)

---

## 🎒 前提条件

### 必要なもの

- ✅ GitHubアカウント（https://github.com）
- ✅ Git のインストール（https://git-scm.com/）
- ✅ ターミナル（MacのTerminal、WindowsのGit Bash）

### Git が正しくインストールされているか確認

```bash
git --version
# 出力例: git version 2.39.0
```

---

## 🚀 初回アップロード手順

### ステップ 1: プロジェクトフォルダに移動

```bash
cd /Users/admin/cursor/66playground/sourceで遊ぶ
```

### ステップ 2: Gitの初期設定（最初の1回だけ）

```bash
# あなたの名前を設定
git config --global user.name "あなたの名前"

# メールアドレスを設定（GitHubで使っているもの）
git config --global user.email "your-email@example.com"
```

### ステップ 3: ローカルリポジトリを初期化

```bash
# Gitの初期化
git init

# リモートリポジトリを追加
git remote add origin https://github.com/yoshinoromanuke/athily-career-landing-page.git
```

### ステップ 4: ファイルをステージング

```bash
# すべてのファイルを追加
git add .

# または特定のファイルだけ追加
git add index.html README.md
```

### ステップ 5: コミット（変更を記録）

```bash
git commit -m "🎉 初回コミット: プロジェクトの基本構造を追加"
```

### ステップ 6: ブランチ名を確認・変更

```bash
# 現在のブランチ名を確認
git branch

# mainブランチに変更（必要な場合）
git branch -M main
```

### ステップ 7: GitHubにプッシュ

```bash
# GitHubにアップロード
git push -u origin main
```

#### 💡 認証が必要な場合

GitHubの認証方法は2つあります：

**方法1: Personal Access Token（推奨）**

1. GitHubにログイン
2. Settings → Developer settings → Personal access tokens → Tokens (classic)
3. "Generate new token" をクリック
4. 必要な権限を選択（repo にチェック）
5. トークンをコピー
6. パスワードの代わりにトークンを入力

**方法2: SSH Key**

```bash
# SSHキーを生成
ssh-keygen -t ed25519 -C "your-email@example.com"

# 公開鍵をクリップボードにコピー（Mac）
pbcopy < ~/.ssh/id_ed25519.pub

# GitHubの Settings → SSH and GPG keys → New SSH key に貼り付け
```

---

## 🔄 更新時の手順

### 日常的な作業フロー

#### 1️⃣ 変更を確認

```bash
# どのファイルが変更されたか確認
git status

# 変更内容の詳細を確認
git diff
```

#### 2️⃣ 変更をステージング

```bash
# すべての変更を追加
git add .

# または特定のファイルだけ
git add index.html css/style.css
```

#### 3️⃣ コミット

```bash
# コミット（変更を記録）
git commit -m "✨ タイトルを変更"
```

#### 💡 良いコミットメッセージの例

```bash
# 機能追加
git commit -m "✨ お客様の声セクションを追加"

# バグ修正
git commit -m "🐛 スマホ表示の崩れを修正"

# デザイン変更
git commit -m "💄 ボタンのデザインを改善"

# ドキュメント更新
git commit -m "📝 READMEを更新"

# リファクタリング
git commit -m "♻️ CSSを整理"
```

#### 4️⃣ GitHubにプッシュ

```bash
# GitHubにアップロード
git push origin main
```

---

## 📥 他の人の変更を取り込む

チームで作業している場合、他の人の変更を取り込みます。

```bash
# 最新版をダウンロード
git pull origin main
```

---

## 🌿 ブランチを使った作業

新機能を開発する時は、ブランチを作成します。

### ブランチの作成と切り替え

```bash
# 新しいブランチを作成して切り替え
git checkout -b feature/new-section

# または（Git 2.23以降）
git switch -c feature/new-section
```

### ブランチで作業

```bash
# ファイルを編集...

# コミット
git add .
git commit -m "✨ 新しいセクションを追加"

# ブランチをプッシュ
git push origin feature/new-section
```

### ブランチをマージ

```bash
# mainブランチに戻る
git checkout main

# ブランチをマージ
git merge feature/new-section

# GitHubにプッシュ
git push origin main
```

---

## 🔙 間違えた時の対処法

### コミット前に変更を取り消す

```bash
# 特定のファイルの変更を取り消す
git checkout -- index.html

# すべての変更を取り消す（注意！）
git checkout -- .
```

### 直前のコミットを修正

```bash
# コミットメッセージだけ修正
git commit --amend -m "新しいメッセージ"

# ファイルも追加して修正
git add 忘れたファイル.html
git commit --amend --no-edit
```

### コミットを取り消す

```bash
# 直前のコミットを取り消す（変更は残る）
git reset --soft HEAD^

# 直前のコミットを完全に取り消す（注意！）
git reset --hard HEAD^
```

### プッシュ済みのコミットを取り消す

```bash
# 取り消しコミットを作成（安全）
git revert HEAD

# GitHubにプッシュ
git push origin main
```

---

## 📊 よく使うコマンド一覧

### 状態確認

| コマンド | 説明 |
|---------|------|
| `git status` | 変更されたファイルを確認 |
| `git diff` | 変更内容の詳細を確認 |
| `git log` | コミット履歴を表示 |
| `git log --oneline` | コミット履歴を1行で表示 |

### ファイル操作

| コマンド | 説明 |
|---------|------|
| `git add .` | すべての変更を追加 |
| `git add ファイル名` | 特定のファイルを追加 |
| `git commit -m "メッセージ"` | コミット |
| `git push` | GitHubにアップロード |
| `git pull` | GitHubから取得 |

### ブランチ操作

| コマンド | 説明 |
|---------|------|
| `git branch` | ブランチ一覧を表示 |
| `git branch ブランチ名` | 新しいブランチを作成 |
| `git checkout ブランチ名` | ブランチを切り替え |
| `git merge ブランチ名` | ブランチをマージ |
| `git branch -d ブランチ名` | ブランチを削除 |

---

## ❓ よくある質問

### Q1: 「permission denied」と表示される

**原因**：GitHubの認証に失敗している

**解決方法**：
- Personal Access Tokenを使用
- または SSH Key を設定

---

### Q2: 「fatal: not a git repository」と表示される

**原因**：Gitが初期化されていない

**解決方法**：
```bash
git init
```

---

### Q3: コンフリクト（競合）が発生した

**原因**：同じファイルの同じ場所を複数人が変更

**解決方法**：
```bash
# 1. コンフリクトしているファイルを開く
# 2. マークを探す
<<<<<<< HEAD
あなたの変更
=======
他の人の変更
>>>>>>> branch-name

# 3. 正しい内容に手動で修正
# 4. マークを削除
# 5. コミット
git add .
git commit -m "🔀 コンフリクトを解決"
```

---

### Q4: 大きなファイルをアップロードできない

**原因**：GitHubは100MBまでのファイルしかアップロードできない

**解決方法**：
```bash
# .gitignore に追加
echo "大きなファイル.psd" >> .gitignore

# Git LFS を使用（別途設定が必要）
git lfs install
git lfs track "*.psd"
```

---

### Q5: 間違ってプッシュしてしまった

**解決方法**：
```bash
# 取り消しコミットを作成（推奨）
git revert HEAD
git push origin main

# または強制プッシュ（危険！他の人と共有している場合は使わない）
git reset --hard HEAD^
git push -f origin main
```

---

## 🔒 セキュリティの注意点

### ⚠️ 絶対にコミットしてはいけないもの

- パスワード
- APIキー
- データベースの接続情報
- 個人情報

### 安全に管理する方法

**`.gitignore` に追加**
```
# 機密情報
.env
config/secrets.js
```

**環境変数を使用**
```javascript
// 悪い例
const apiKey = "abc123xyz";

// 良い例
const apiKey = process.env.API_KEY;
```

---

## 📚 参考リソース

### 公式ドキュメント

- **Git公式ドキュメント** - https://git-scm.com/doc
- **GitHub Docs（日本語）** - https://docs.github.com/ja

### 学習リソース

- **サル先生のGit入門** - https://backlog.com/ja/git-tutorial/
- **Progate Git講座** - https://prog-8.com/
- **Learn Git Branching** - https://learngitbranching.js.org/?locale=ja

---

## 💡 次のステップ

1. ✅ 基本的なコミット・プッシュに慣れる
2. ✅ ブランチを使った開発を試す
3. ✅ プルリクエストの作成
4. ✅ GitHub Actionsで自動化

---

**Happy Git! 🎉**

Gitを使いこなせば、安心してコードを編集できます！

