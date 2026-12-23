# Palantír Studio — 官方安装包发布页

**Palantír Studio** 是一款直接联动本机修图软件的 AI 修图助手。用自然语言说出想要的色调与氛围，AI 就能在 **Lightroom Classic、Adobe Photoshop、Nikon NX Studio** 里自动帮你调整滑块、曲线和图层——不用再对着聊天窗口手动抄参数。

本仓库用于分发 **Palantír Studio** 官方安装包（macOS `.dmg` / Windows 便携 `.zip`）并托管产品介绍页，不包含客户端源代码。

- **产品主页与直接下载**：https://aaronyfdesign.github.io/palantir-studio-releases/
- **历史版本安装包**：https://github.com/AaronyfDesign/palantir-studio-releases/releases
- **开源底层连接组件（Apache-2.0）**：https://github.com/AaronyfDesign/palantir-mcp

## 隐私与安全

- **原片全程留在本地，绝不上传云端**：你的 RAW 原片、全分辨率成片、本地照片库以及拍摄隐私信息（GPS 定位、相机序列号、作者与文件路径等）全部在你自己电脑上处理。
- **每次修改都可逆，绝不覆写原片**：在 Lightroom Classic 里仅改动虚拟副本，在 Photoshop 里仅新建可编辑的调整图层，在 Nikon NX Studio 里写前会自动生成 `.palantir.bak` 备份，随时一键还原。
- **底层连接与脱敏代码完全开源**：负责连接本地修图软件、安全写回以及预览图脱敏的底层组件 `palantir-mcp` 已按 **Apache-2.0** 协议开源，欢迎摄影师与技术团队随时查验。

## 使用许可

Palantír Studio 为商业桌面软件，完整条款见 [LICENSE-PROPRIETARY](LICENSE-PROPRIETARY)：
- **允许**：个人摄影师及获得授权的商业摄影工作流免费下载内测体验，或按官方授权正常使用；
- **禁止**：未经书面授权的商业盈利性二次分发、打包转售或换壳商用。
