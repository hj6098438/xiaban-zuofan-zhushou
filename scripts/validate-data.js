// 校验 data.js 菜品数据完整性（被 .kiro/hooks/validate-on-save 调用，也可手动跑）
// 用法: node scripts/validate-data.js
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const code = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
const sandbox = {};
vm.runInNewContext(code + "\n;__out = { DISHES, FRIDGE_ITEMS };", sandbox);
const { DISHES, FRIDGE_ITEMS } = sandbox.__out;

const errors = [];
const ids = new Set();
const names = new Set();
const TASTES = ["下饭", "清淡", "辣"];
const TYPES = ["荤菜", "素菜", "主食", "汤"];

for (const d of DISHES) {
  const tag = d.name || d.id || "?";
  for (const f of ["id", "name", "taste", "time", "type", "mainIngredients", "ingredients", "steps"]) {
    if (d[f] === undefined || d[f] === null || d[f] === "") errors.push(`${tag}: 缺字段 ${f}`);
  }
  if (ids.has(d.id)) errors.push(`${tag}: id 重复 ${d.id}`);
  if (names.has(d.name)) errors.push(`${tag}: 菜名重复`);
  ids.add(d.id); names.add(d.name);
  if (!TASTES.includes(d.taste)) errors.push(`${tag}: taste 非法 ${d.taste}`);
  if (!TYPES.includes(d.type)) errors.push(`${tag}: type 非法 ${d.type}`);
  if (!(d.time > 0)) errors.push(`${tag}: time 必须为正数`);
  if (!Array.isArray(d.mainIngredients) || d.mainIngredients.length === 0)
    errors.push(`${tag}: mainIngredients 为空`);
  for (const ing of d.ingredients || []) {
    if (!ing.name || typeof ing.amount !== "number" || !ing.unit)
      errors.push(`${tag}: 食材格式不对 ${JSON.stringify(ing)}`);
  }
  if (!Array.isArray(d.steps) || d.steps.length < 3) errors.push(`${tag}: steps 少于 3 步`);
  for (const s of d.steps || []) {
    if (!s.text || !s.time || !s.heat) errors.push(`${tag}: 步骤缺 text/time/heat`);
  }
}

if (!Array.isArray(FRIDGE_ITEMS) || FRIDGE_ITEMS.length === 0) errors.push("FRIDGE_ITEMS 为空");

if (errors.length) {
  console.error("校验失败：\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}
console.log(`校验通过：${DISHES.length} 道菜，字段完整、无重复，冰箱清单 ${FRIDGE_ITEMS.length} 项。`);
