# @tooon-inc/ui

[Tooon](https://tooon.app) の見た目の部品です。Tooon API で作るアプリ（[tooon-contractors](https://github.com/Tooon-Inc/tooon-contractors)・[tooon-shifts](https://github.com/Tooon-Inc/tooon-shifts) など）で使っています。
UI parts for apps built on the Tooon API: white ground, Inter, muted tags, 44px rows, short motion (100 / 140 / 180ms). Light and dark.

```sh
# npm に公開するまでは GitHub から入れます
npm install github:Tooon-Inc/tooon-ui
```

```tsx
import "@tooon-inc/ui/styles.css";
import { AppShell, TopBar, Body, Section, DataTable, Badge, Button } from "@tooon-inc/ui";
```

Next.js では `next.config.ts` に `transpilePackages: ["@tooon-inc/ui"]` を足してください（部品を TypeScript のまま配っています）。

## 部品

| 部品 | 使いどころ |
| --- | --- |
| `AppShell` | 左のメニューと本文の枠。スマホでは上に横並び |
| `TopBar` | 上の1行のバー。いる場所（パンくず）とその画面の道具だけ |
| `Body` / `Section` | 本文と、見出しつきのまとまり |
| `Button` / `ButtonLink` | `primary` は1画面に1つまで |
| `Field` / `Input` / `Textarea` / `Select` | 入力 |
| `Badge` | 状態のタグ（`muted` `blue` `amber` `green` `red`） |
| `DataTable` | 44px の行の表。灰色の箱で囲まない |
| `Props` | ラベルと値の並び。値がない項目は出さない |
| `Money` | 円の表示 |
| `Steps` | 進み具合 |
| `Notice` / `Empty` | 1行のお知らせ・まだないとき |

リンクには、お使いのフレームワークのリンクを `as` で渡せます（例 `as={Link}`）。

## 決まり

- 説明文を置かない。空の項目や「-」を出さない
- 灰色の箱のカードで囲まない。線は面の境目だけ
- ヘッダーは1行。同じ大きな見出しを2回出さない

## License

[MIT](./LICENSE) © Tooon Inc.
