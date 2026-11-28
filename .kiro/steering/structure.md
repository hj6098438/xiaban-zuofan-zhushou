# 项目结构

```
xiaban-zuofan-zhushou/
├── index.html          # 单页入口：推荐区 / 一周计划区 / 购物清单区
├── styles.css          # 全部样式
├── data.js             # 菜品数据库 DISHES（23 道）+ 冰箱食材清单 FRIDGE_ITEMS
├── app.js              # 推荐引擎、周计划生成、购物清单聚合、DOM 渲染
├── scripts/
│   └── validate-data.js  # 菜品数据完整性校验（钩子调用）
├── README.md
└── .kiro/
    ├── steering/       # 产品 / 技术 / 结构三份长期约定
    ├── specs/
    │   └── dinner-assistant/   # 本次功能的需求、设计、任务清单
    └── hooks/          # 智能体钩子：保存时校验数据与语法
```

## 文件职责边界

- `data.js`：只增删菜品数据，不写逻辑。新增菜品必须补齐全部字段。
- `app.js`：只写逻辑，不内嵌菜品数据（演示数据也不行）。
- `index.html`：只写结构与文案，样式一律进 `styles.css`，行为一律进 `app.js`。

## 命名

- 菜品 `id` 用拼音 kebab-case，与中文名一一对应（如 `mapo-doufu`）。
- DOM id 用 camelCase（如 `recommendBtn`、`shoppingResult`）。
