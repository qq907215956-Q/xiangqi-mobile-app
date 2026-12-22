# 象棋大师 · 人机对战

手机竖屏中国象棋。默认玩家执黑、Pikafish 宗师档电脑执红先行，双方各 7 分钟。第一次需要加载约 50 MB 神经网络权重。AI 使用开源 Pikafish 引擎，棋力很强，但无法保证每局必胜。

## GitHub Pages 发布

仓库已包含 Pages Actions 工作流。首次使用时，在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。之后推送到 `main` 会自动部署；完成后 GitHub 会显示 Pages 网址。手机打开该 HTTPS 网址后，可从浏览器菜单添加到主屏幕。

Pikafish 使用 GPL-3.0 许可。上游许可和 NNUE 权重说明见 `LICENSE` 与 `NNUE-License.md`。


在线入口（GitHub Pages）：https://qq907215956-q.github.io/xiangqi-mobile-app/
