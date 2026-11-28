# 技术约定

## 总原则

零依赖、零构建。纯静态站点，任何静态服务器（或 GitHub Pages）打开即用，方便演示与部署。

## 技术栈

- HTML5 + CSS3（单文件 `styles.css`，CSS 变量管理配色，无框架）
- 原生 JavaScript（ES2020，`"use strict"`），无打包、无转译
- 数据与逻辑分离：`data.js` 只放菜品数据与冰箱食材清单，`app.js` 只放逻辑

## 数据模型

```js
Dish = {
  id: string,            // kebab-case 拼音
  name: string,          // 中文菜名
  taste: "下饭" | "清淡" | "辣",
  time: number,          // 预计总分钟
  type: "荤菜" | "素菜" | "主食" | "汤",
  mainIngredients: string[],   // 匹配用户冰箱的主料关键词
  ingredients: [{ name, amount: number, unit: string }],  // 1 人份
  steps: [{ text, time: string, heat: string }]
}
```

## 推荐算法（app.js `recommend`）

1. 硬过滤：`dish.time <= 用户时间上限`。
2. 打分：用户食材命中主料 +3、命中配料表 +1。
3. 排序：口味命中优先 → 命中分高优先 → 耗时短优先。
4. 主菜取荤菜/主食中排名第一；配菜从素菜/汤中选，主菜非清淡时优先清淡配菜做口味平衡；主食类不配副菜。

## 约束

- 不引入任何第三方库、CDN、字体文件；离线打开也要能用。
- 所有交互在前端完成，不发网络请求，不收集用户数据。
- 修改数据文件后必须过 `node --check`，并用本地静态服务器实测页面 200。
