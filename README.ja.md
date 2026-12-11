# BOJ Badge Studio

[한국어](README.md) · [English](docs/usage.md) · [简体中文](README.zh-CN.md) · **日本語**

solved.ac のランクバッジを GitHub プロフィールに載せるツールです。幅、配色、アニメーションを選べます。公開エディターを使うだけなら、サーバーの用意や API キーの取得は不要です。

<p align="center"><a href="https://boj-badge-studio.vercel.app/"><img width="94.5%" src="https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&amp;width=full&amp;motion=ranked&amp;progress=1" alt="ランクと進捗を表示した solved.ac カード"></a></p>

**[エディターを開く](https://boj-badge-studio.vercel.app/)** · [不具合を報告](https://github.com/gamerinl10n/boj-badge-studio/issues)

## README に追加

1. エディターの言語を日本語に切り替え、solved.ac のユーザー名を検索します。GitHub のユーザー名とは異なる場合があります。
2. 統計やグラフを表示するなら全幅、2 枚を並べるなら半幅を選びます。GitHub の外観に合わせる場合は自動テーマを選びます。
3. 生成されたコードを、GitHub ユーザー名と同じ名前のリポジトリの README に貼り付けます。コードブロックでは囲まず、プレビューしてから保存します。

次の 1 行を直接コピーする場合は、2 か所の `YOUR_HANDLE` を自分の solved.ac ユーザー名に置き換えてください。

```md
[![solved.ac tier](https://boj-badge-studio.vercel.app/api/badge?handle=YOUR_HANDLE&width=full&motion=ranked&progress=1)](https://solved.ac/u/YOUR_HANDLE)
```

## バッジが更新されないとき

GitHub とサービス側で画像をキャッシュするため、まず画像 URL を直接開いて確認してください。履歴グラフが表示されない場合は、履歴をオンにし、十分な履歴データがあるか確認します。

[パラメーターと追加の例（英語）](docs/usage.md) · [プライバシーポリシー](https://boj-badge-studio.vercel.app/privacy.html)
