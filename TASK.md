# React コンポーネント開発タスク

## 目標
テキストボックスの中にボタンが配置されたコンポーネントを作成し、HTML/CSS/JS/React/Storybookの概念を学ぶ。

## 完成イメージ
```
┌─────────────────────────────────┐
│ テキストボックス          [🔍] │  ← ボタンクリックでモーダル表示
└─────────────────────────────────┘

┌─────────モーダル─────────┐
│  ○ 選択肢1              │  ← 選択するとテキストボックスに反映
│  ○ 選択肢2              │
│  ○ 選択肢3              │
└─────────────────────────┘
```

## 要件
- テキストボックスの右端にボタン（虫眼鏡など）を配置
- ボタンクリック時のイベントは呼び出し元から渡す（props）
- モーダルで選んだ内容がテキストボックスに表示される
- テキストボックスにTabでフォーカスが当たらない（tabIndex={-1}）
- Storybookで挙動を確認

---

## タスク一覧

### Day 1: 環境構築 + 基礎学習

#### Task #1: Reactプロジェクトのセットアップ ✅ 完了
- Vite + React + TypeScriptでプロジェクト作成
- Storybookをインストール

#### Task #2: HTML/CSSの基礎を理解する ✅ 完了
- `position: relative/absolute` でボタンをテキストボックス内に配置
- `tabIndex={-1}` でフォーカス制御

#### Task #3: Reactコンポーネントの基礎を理解する ✅ 完了
- コンポーネント = 再利用可能なUI部品（関数）
- props = 親から子へデータ/関数を渡す
- state = コンポーネント内部の状態（useState）

#### Task #4: Storybookの基礎を理解する ✅ 完了
- Storybookとは何か（コンポーネントを独立して開発・テストするツール）
- `.storybook/main.ts` の `stories` パターンで `*.stories.tsx` を自動検出
- `meta` = ストーリーファイルのメタデータ（title, component, tags等）
- `tags: ['autodocs']` でDocsページを自動生成

### Day 2: コンポーネント実装

#### Task #5: SearchInputコンポーネントを作成する 🔄 進行中（演習形式）

**作成するファイル:**
```
src/components/
├── SearchInput.tsx         ← コンポーネント本体
├── SearchInput.css         ← スタイル
└── SearchInput.stories.tsx ← Storybook用
```

**Props:**
- `value`: string - テキストボックスの値
- `onButtonClick`: () => void - ボタンクリック時のハンドラ

##### 演習1: フォルダとファイルの作成 ✅ 完了
```bash
mkdir src/components
```
- SearchInput.tsx, SearchInput.css, SearchInput.stories.tsx を作成

##### 演習2: SearchInput.tsx を書く ← 今ここ

**要件:**
```tsx
interface SearchInputProps {
  value: string;              // テキストボックスの値
  onButtonClick: () => void;  // ボタンクリック時のハンドラ
}
```

**ヒント:**
```tsx
export const SearchInput = ({ value, onButtonClick }: SearchInputProps) => {
  return (
    <div className="search-input-container">
      {/* ここにinputとbuttonを配置 */}
    </div>
  );
};
```

**必須ポイント:**
1. `<input>` に `value={value}` と `tabIndex={-1}` を設定
2. `<button>` に `onClick={onButtonClick}` を設定
3. ボタンのテキストは「🔍」でOK

##### 演習3: SearchInput.css を書く（次）
- position: relative/absolute でボタンを右端に配置

##### 演習4: SearchInput.stories.tsx を書く（次）
- metaとStoryを定義してStorybookで確認

#### Task #6: モーダルコンポーネントを作成する
```
src/components/
├── Modal.tsx
├── Modal.css
└── Modal.stories.tsx
```

**Props:**
- `isOpen`: boolean - 開閉状態
- `options`: string[] - 選択肢リスト
- `onSelect`: (value: string) => void - 選択時のコールバック
- `onClose`: () => void - 閉じる時のコールバック

### Day 3: 統合 + 振り返り

#### Task #7: App.tsxでコンポーネントを組み合わせる
- SearchInputとModalを配置
- ボタンクリックでモーダルを開く
- 選択した値をテキストボックスに表示

#### Task #8: 動作確認とコード解説
- 全機能の動作確認
- 学習内容の振り返り

---

## コマンド

```bash
# 開発サーバー起動
npm run dev

# Storybook起動
npm run storybook
```

## 学習ポイント

| 概念 | 説明 |
|------|------|
| コンポーネント | 再利用可能なUI部品。関数として定義 |
| props | 親→子へのデータ受け渡し |
| state | コンポーネント内の状態管理（useState） |
| position | relative/absoluteでレイアウト制御 |
| tabIndex | フォーカス順序の制御（-1で除外） |
| Storybook | コンポーネントを独立して開発・テストするツール |
| Story | コンポーネントの特定の状態を表すサンプル |
| meta | ストーリーファイルのメタデータ（title, component等） |
| autodocs | `tags: ['autodocs']` でDocsを自動生成 |

---

## 追加タスク

### Task #9: 機能改善

#### ① チェックボックスで複数選択できるようにする

**現状:** ラジオボタン風（1つ選択 → 即閉じる）
**目標:** チェックボックスで複数選択 → 確定ボタンで閉じる

**修正ファイル:** `Modal.tsx`, `Modal.css`, `App.tsx`

**手順:**

1. **Modal.tsx の Props を変更**
```tsx
interface ModalProps {
  isOpen: boolean;
  options: string[];
  selectedOptions: string[];              // 追加: 選択中の値（複数）
  onToggle: (option: string) => void;     // 変更: 選択のトグル
  onConfirm: () => void;                  // 追加: 確定ボタン
  onClose: () => void;
}
```

2. **Modal.tsx の中身をチェックボックスに変更**
```tsx
<ul className="modal-options">
  {options.map((option) => (
    <li key={option}>
      <label>
        <input
          type="checkbox"
          checked={selectedOptions.includes(option)}
          onChange={() => onToggle(option)}
        />
        {option}
      </label>
    </li>
  ))}
</ul>
<button onClick={onConfirm}>確定</button>
<button onClick={onClose}>キャンセル</button>
```

3. **App.tsx で選択状態を管理**
```tsx
const [selectedOptions, setSelectedOptions] = useState<string[]>([])

const handleToggle = (option: string) => {
  setSelectedOptions(prev =>
    prev.includes(option)
      ? prev.filter(o => o !== option)  // 既にあれば削除
      : [...prev, option]                // なければ追加
  )
}

const handleConfirm = () => {
  setValue(selectedOptions.join(', '))  // カンマ区切りで表示
  setIsModalOpen(false)
}
```

---

#### ② inputの内側にボタンを配置する

**現状:** ボタンがinputの外に表示されている
**目標:** ボタンがinputの右端内側に配置される

**修正ファイル:** `SearchInput.css`

**手順:**

1. **コンテナを相対位置に設定（済）**
```css
.search-input-container {
  position: relative;
  display: inline-block;  /* 追加: 幅をinputに合わせる */
}
```

2. **inputの右側にパディングを追加**
```css
.search-input-container input {
  width: 200px;
  padding: 8px;
  padding-right: 40px;  /* ボタン分のスペースを確保 */
  box-sizing: border-box;
}
```

3. **ボタンを絶対位置で右端に配置**
```css
.search-input-button {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);  /* 縦方向の中央揃え */
  border: none;
  background: transparent;
  cursor: pointer;
}
```

---

#### ③ 虫眼鏡アイコンを使う

**現状:** ボタンのテキストが `@@@`
**目標:** 虫眼鏡アイコン 🔍 を表示

**修正ファイル:** `SearchInput.tsx`

**方法A: 絵文字を使う（簡単）**
```tsx
<button onClick={onButtonClick} className="search-input-button">
  🔍
</button>
```

**方法B: HTMLエンティティを使う**
```tsx
<button onClick={onButtonClick} className="search-input-button">
  &#128269;
</button>
```

**方法C: アイコンライブラリを使う（推奨）**

1. react-iconsをインストール
```bash
npm install react-icons
```

2. インポートして使用
```tsx
import { FiSearch } from 'react-icons/fi'

<button onClick={onButtonClick} className="search-input-button">
  <FiSearch />
</button>
```

アイコン一覧: https://react-icons.github.io/react-icons/

---

### Task #10: Storybook 理解向上

#### 演習A: 設定を変えて動作を確認する

以下を1つずつ変更して、Storybookの表示がどう変わるか確認しよう。

##### A-1: title を変更する

**ファイル:** `SearchInput.stories.tsx`

```tsx
// 変更前
title: 'Example/SearchInput',

// 変更後（試してみる）
title: 'Components/Form/SearchInput',
```

**確認:** 左メニューの階層構造がどう変わるか？

---

##### A-2: tags を削除する

```tsx
// 変更前
tags: ['autodocs'],

// 変更後（コメントアウト）
// tags: ['autodocs'],
```

**確認:** 「Docs」タブがどうなるか？

---

##### A-3: layout を変更する

```tsx
// 変更前
layout: 'centered',

// 変更後（試してみる）
layout: 'fullscreen',
// または
layout: 'padded',
```

**確認:** コンポーネントの配置がどう変わるか？

| layout | 効果 |
|--------|------|
| `centered` | 中央配置 |
| `fullscreen` | 画面いっぱい |
| `padded` | 余白あり（デフォルト） |

---

##### A-4: 複数の Story を追加する

```tsx
// Primary の下に追加
export const Empty: Story = {
  args: {
    value: '',
    onButtonClick: fn(),
  },
};

export const LongText: Story = {
  args: {
    value: 'これは非常に長いテキストです。どう表示されるか確認しましょう。',
    onButtonClick: fn(),
  },
};
```

**確認:** 左メニューに Story が増えるか？それぞれの表示は？

---

##### A-5: argTypes でコントロールをカスタマイズ

```tsx
const meta = {
  title: 'Example/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'テキストボックスに表示する値',
    },
    onButtonClick: {
      action: 'clicked',
      description: 'ボタンクリック時のコールバック',
    },
  },
} satisfies Meta<typeof SearchInput>;
```

**確認:** Controls パネルと Docs の説明がどう変わるか？

---

#### 演習B: Storybook 活用ノウハウ

##### B-1: コンポーネントの状態を網羅する

**良い例:** 様々な状態の Story を用意する

```tsx
// 通常状態
export const Default: Story = { args: { value: '' } };

// 入力済み
export const WithValue: Story = { args: { value: '検索キーワード' } };

// エラー状態（将来的に追加する場合）
export const Error: Story = { args: { value: '', error: true } };

// 無効状態
export const Disabled: Story = { args: { value: '', disabled: true } };
```

**メリット:** デザイナーやレビュアーが全状態を一覧できる

---

##### B-2: Story の命名規則

| パターン | 用途 |
|----------|------|
| `Default` | 基本状態 |
| `WithXxx` | 特定のpropsがある状態 |
| `NoXxx` | 特定のpropsがない状態 |
| `Loading` / `Error` / `Empty` | 状態を表す |
| `Small` / `Medium` / `Large` | サイズ違い |

---

##### B-3: play 関数でインタラクションをテスト

```tsx
import { userEvent, within } from '@storybook/test';

export const ClickTest: Story = {
  args: {
    value: 'test',
    onButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    await userEvent.click(button);
    // args.onButtonClick が呼ばれたことを確認できる
  },
};
```

**確認:** Story を開くと自動でボタンがクリックされる

---

##### B-4: decorators でラッパーを追加

```tsx
const meta = {
  title: 'Example/SearchInput',
  component: SearchInput,
  decorators: [
    (Story) => (
      <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchInput>;
```

**用途:** 全 Story に共通の背景色やレイアウトを適用

---

##### B-5: Storybook の便利機能

| 機能 | 場所 | 用途 |
|------|------|------|
| **Controls** | 下部パネル | props をリアルタイムで変更 |
| **Actions** | 下部パネル | イベント発火を確認 |
| **Viewport** | ツールバー | モバイル/タブレット表示を確認 |
| **背景色切替** | ツールバー | ダーク/ライトモードで確認 |
| **Measure** | ツールバー | 要素のサイズを計測 |
| **Outline** | ツールバー | 要素の境界を表示 |

---

#### チェックリスト

- [ ] A-1: title を変更して階層を確認した
- [ ] A-2: tags を削除して Docs の変化を確認した
- [ ] A-3: layout の3種類を試した
- [ ] A-4: 複数の Story を追加した
- [ ] A-5: argTypes を設定した
- [ ] B-3: play 関数を試した
- [ ] B-4: decorators を試した
