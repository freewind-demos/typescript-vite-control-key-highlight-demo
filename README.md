# TypeScript React Antd Ctrl Highlight Demo

## 简介

这个 Demo 演示一个低侵入的做法：

在 React + antd 页面里，组件本身不写任何 `Ctrl` 监听逻辑，只要正常写组件，然后额外加一个 `data-ctrl-highlight` 属性。

当用户按下 `Ctrl` 时，页面会统一把这些带属性的组件高亮成虚线边框；松开 `Ctrl` 时，高亮消失。

## 快速开始

### 环境要求

- Node.js 20+
- pnpm

### 运行

```bash
cd typescript-vite-control-key-highlight-demo
pnpm install
pnpm run dev
```

### 构建

```bash
pnpm run build
```

## 概念讲解

### 第一部分：组件本身不处理 Ctrl

这个 Demo 的重点不是“怎么监听键盘”，而是“怎么让业务组件不关心这件事”。

页面里的组件只是正常写法，例如：

```tsx
<Button type="primary" data-ctrl-highlight="true">
  Save
</Button>
```

或者：

```tsx
<Input placeholder="Title" data-ctrl-highlight="true" />
```

组件本身不知道什么时候按下了 `Ctrl`，也不知道高亮样式怎么切换。它只负责暴露一个标记：

```tsx
data-ctrl-highlight="true"
```

这样你以后写别的页面时，也可以继续用同样的方式，不需要把按键逻辑一遍一遍塞进组件里。

### 第二部分：Ctrl 监听放在全局

真正的按键处理集中在一个全局模块里：

```ts
window.addEventListener("keydown", (event) => {
  if (event.key === "Control") {
    document.body.classList.add("ctrl-active");
  }
});

window.addEventListener("keyup", (event) => {
  if (event.key === "Control") {
    document.body.classList.remove("ctrl-active");
  }
});
```

这个思路的关键是：

不是逐个去操作每个 React 组件，而是只切换 `body` 上的一个全局状态类名。

一旦 `body` 进入 `ctrl-active` 状态，CSS 就会自动匹配所有带属性的节点。

### 第三部分：高亮样式也放在全局

高亮不是通过组件内部样式切换完成的，而是通过一个全局选择器：

```css
body.ctrl-active [data-ctrl-highlight] {
  outline: 2px dashed #faad14;
  outline-offset: 4px;
}
```

这条规则的意思很直接：

- 只有当 `body` 处于 `ctrl-active` 状态时才生效
- 只有带 `data-ctrl-highlight` 的节点才会被高亮
- 没有这个属性的组件完全不受影响

这就是它低侵入的原因。

## 完整示例

下面是这个 Demo 的核心结构。

React 入口先安装全局能力：

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import "antd/dist/reset.css";
import App from "./App";
import { installCtrlHighlight } from "./ctrlHighlight";
import "./style.css";

installCtrlHighlight();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

全局监听模块：

```ts
let installed = false;

function setCtrlActive(active: boolean) {
  document.body.classList.toggle("ctrl-active", active);
}

export function installCtrlHighlight() {
  if (installed) {
    return;
  }

  installed = true;

  window.addEventListener("keydown", (event) => {
    if (event.key === "Control") {
      setCtrlActive(true);
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === "Control") {
      setCtrlActive(false);
    }
  });

  window.addEventListener("blur", () => {
    setCtrlActive(false);
  });
}
```

业务组件只负责正常写 antd 组件并加属性：

```tsx
<Card title="Input" data-ctrl-highlight="true">
  <Space direction="vertical" style={{ width: "100%" }}>
    <Input placeholder="Title" data-ctrl-highlight="true" />
    <Input.TextArea
      rows={4}
      placeholder="Description"
      data-ctrl-highlight="true"
    />
  </Space>
</Card>
```

高亮样式：

```css
body.ctrl-active [data-ctrl-highlight] {
  outline: 2px dashed #faad14;
  outline-offset: 4px;
}
```

## 注意事项

- 这个 Demo 监听的是浏览器页面内的键盘事件，不是系统全局快捷键。
- 页面要先有焦点，`Ctrl` 事件才能稳定被当前页面收到。
- `blur` 里会自动清理状态，避免切走窗口后高亮残留。
- 这里只演示最直接的属性写法：`data-ctrl-highlight="true"`；如果你愿意，也可以统一封装成你自己的组件约定。

## 完整讲解（中文）

这个 Demo 解决的是一个很实际的开发问题：当你想在页面里做“按住 Ctrl 看可操作区域”这种能力时，如果把逻辑写进每个组件里，代码会很快变乱。比如每个按钮、输入框、卡片都去写监听、写状态、写样式，侵入性非常强，后面一改需求就会很痛苦。

所以这里采用的是另一种方式：**组件只负责声明自己“可被高亮”**，真正的行为放到全局。你写页面时，还是正常写 React 和 antd，只是在需要参与这个能力的节点上加一个 `data-ctrl-highlight`。然后由全局监听器负责检测 `Ctrl` 是否按下，再由全局 CSS 统一决定要不要给这些节点画虚线框。

这个模式的好处是分工清楚：

- 业务组件只关心 UI 和交互本身
- 全局模块只关心键盘状态
- 全局样式只关心视觉呈现

这样以后你想把高亮从虚线改成半透明遮罩，或者改成只高亮某一类组件，基本都只需要改全局逻辑，不需要回头扫很多业务代码。对真实项目来说，这种组织方式会比把逻辑分散到组件里稳得多。  
