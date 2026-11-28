# 智能体钩子（Agent Hooks）

本项目使用 Kiro 智能体钩子把「数据完整性」和「语法」检查自动化，
避免菜品库越加越乱、页面带着语法错误交付。

## validate-on-save.kiro.hook

触发时机：保存 `data.js` 或 `app.js` 时自动运行。

它做的事：

1. 对两个 JS 文件跑 `node --check`，有语法错误立刻拦下并指出行号。
2. 校验 `DISHES` 每道菜字段齐全：`id / name / taste / time / type /
   mainIngredients / ingredients / steps` 缺一不可；
   `ingredients` 每项必须有数值型 `amount`，`steps` 不少于 3 步且每步带 `heat`。
3. 校验菜品 `id` 不重复、`name` 不重复。

钩子配置文件：同目录 `validate-on-save.kiro.hook`（JSON）。
校验脚本逻辑与本项目实际使用的检查一致：构建期已用同一套规则
对 23 道菜全量跑过一遍（字段完整、无重复 id、JS 语法通过）。
