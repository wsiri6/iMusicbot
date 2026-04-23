# 音乐助理

一个 iPod 风格的 AI 音乐 Agent 桌面应用 MVP。

这不是传统聊天网页，而是一个“住在 iPod 设备里的音乐助理”：

- 固定尺寸的 iPod 风格桌面窗口
- 顶部小屏负责菜单、状态和结果摘要
- 下方 click wheel 负责导航、确认和返回
- 支持文本输入浮层和语音占位态
- 当前使用 mock data 和 mock agent response 跑通完整交互闭环

## 当前状态

这版已经完成：

- Boot 开机页自动进入主菜单
- 主菜单、歌单、快速推荐、记忆、设置可浏览
- `Talk` 支持文本输入浮层
- `Talk` 支持长按中键进入语音占位态
- `thinking -> result -> detail` 状态流已跑通
- 结果支持左右切换候选方案
- 底部动作键支持保存提示
- 桌面版已切到 Tauri
- 界面文案已中文化

## 技术栈

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- lucide-react
- Tauri

## 本地开发

先安装依赖：

```bash
npm install
```

如果你想先用浏览器预览页面：

```bash
npm run dev
```

默认地址：

[http://localhost:3000](http://localhost:3000)

## 桌面版启动

直接启动 Tauri 桌面开发环境：

```bash
npm run desktop:dev
```

这会启动一个透明外壳、固定尺寸的 iPod 风格桌面应用窗口。

## 桌面版构建

如果你要打出 macOS 应用：

```bash
npm run tauri -- build --bundles app
```

构建完成后，`.app` 一般在这里：

```bash
src-tauri/target/release/bundle/macos/音乐助理.app
```

如果你只想直接打开本地已构建的应用：

```bash
open src-tauri/target/release/bundle/macos/音乐助理.app
```

## 常用脚本

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run desktop:dev
npm run desktop:web:build
npm run tauri -- build --bundles app
```

## 交互说明

click wheel 当前支持：

- 鼠标滚轮切换菜单
- 鼠标拖动外圈模拟滚动
- 键盘方向键切换
- 中键单击确认
- 中键长按进入语音占位态
- `Menu` 单击返回
- `Menu` 长按回主菜单
- 左右键切换结果候选
- 底部按键触发保存占位动作

## 项目结构

```text
app/
  page.tsx
  layout.tsx
  globals.css
components/
  desktop/
  overlays/
  pod/
  screens/
  shared/
lib/
  constants.ts
  mockAgent.ts
  navigation.ts
  types.ts
store/
  usePodStore.ts
src-tauri/
  src/
  capabilities/
  tauri.conf.json
```

## 说明

- 当前没有接真实音乐 API
- 当前没有接真实语音识别
- 当前结果全部来自 mock 数据和状态机
- 当前桌面窗口为固定尺寸，不支持自由缩放

## 后续可继续做的方向

- 真正的 `Now Playing` 屏幕样式
- 网易云或其他音乐源接入
- 系统托盘
- 全局快捷键
- 桌面常驻
- 更接近真实 iPod 的外观细节
