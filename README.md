# Zing Art Space 网站

不需要安装任何东西，双击 `index.html` 就能在浏览器打开。改完文件后按 F5 刷新。

| 文件 | 用途 |
| --- | --- |
| `content.js` | 所有文字和资料：分行、时间、学费、老师、画展、一日游、workshop。每句都是 `['中文', 'English']` |
| `img/` | 图片。换图片时用同样的文件名就可以 |
| `app.js` | 页面的排版和功能 |
| `style.css` | 颜色、字体和大小 |

- 不想公开学费：在 `content.js` 把 `SHOW_FEES` 改成 `false`。
- 加画展或一日游：在 `content.js` 的 `SHOWS` 或 `TRIPS` 照现有的格式加一段，最新的放最前面。
- 要在活动页播放 Facebook 视频：在 `content.js` 那个活动加 `video: "完整网址"`（像 `https://www.facebook.com/reel/数字`），影片要设为公开。没有 `video` 就不会出现播放按钮。
- 视频页：在 `content.js` 的 `VIDEOS` 填 `video`（影片完整网址）、`n`（标题）和 `img`（封面图的文件名，放在 `img/`）。没填 `video` 会显示“视频待补充”。
