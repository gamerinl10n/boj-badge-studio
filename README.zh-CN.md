# BOJ Badge Studio

[한국어](README.md) · [English](docs/usage.md) · **简体中文** · [日本語](README.ja.md)

把 solved.ac 段位徽章放到 GitHub 个人主页。可选择宽度、配色和动画。使用公开编辑器无需部署，也不需要自己的 API 密钥。

<p align="center"><a href="https://boj-badge-studio.vercel.app/"><img width="94.5%" src="https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&amp;width=full&amp;motion=ranked&amp;progress=1" alt="含段位和进度的 solved.ac 卡片"></a></p>

**[打开编辑器](https://boj-badge-studio.vercel.app/)** · [反馈问题](https://github.com/gamerinl10n/boj-badge-studio/issues)

## 添加到 README

1. 在编辑器中选择简体中文，输入 solved.ac 用户名并查询。它可能与 GitHub 用户名不同。
2. 选择全宽查看统计和图表，或选择半宽并排放两张卡片。要随 GitHub 外观切换配色时，选择自动主题。
3. 把生成的代码粘贴到与 GitHub 用户名同名的个人主页仓库的 README。不要把代码包在代码块里。预览后保存。

也可以直接复制下面一行，把两处 `YOUR_HANDLE` 换成你的 solved.ac 用户名。

```md
[![solved.ac tier](https://boj-badge-studio.vercel.app/api/badge?handle=YOUR_HANDLE&width=full&motion=ranked&progress=1)](https://solved.ac/u/YOUR_HANDLE)
```

## 徽章没更新？

GitHub 和服务端都会缓存图片。先直接打开图片地址核对数据。如果历史图表没有显示，请检查是否启用了记录，以及是否有足够的观测数据。

[参数和更多示例（英语）](docs/usage.md) · [隐私政策](https://boj-badge-studio.vercel.app/privacy.html)
