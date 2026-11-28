// 下班做饭助手 · 推荐引擎 + 周计划 + 购物清单
"use strict";

const $ = (sel) => document.querySelector(sel);
const shoppingSet = new Set(); // 已加入购物清单的菜品 id

// ---------- 冰箱食材勾选区 ----------
function renderFridge() {
  const box = $("#fridgeItems");
  box.innerHTML = FRIDGE_ITEMS.map(
    (item) => `<label class="chip"><input type="checkbox" value="${item}"> ${item}</label>`
  ).join("");
}

function getUserIngredients() {
  const checked = [...document.querySelectorAll("#fridgeItems input:checked")].map((i) => i.value);
  const extra = $("#extraIngredients").value
    .split(/[,，、\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return [...new Set([...checked, ...extra])];
}

// ---------- 匹配打分 ----------
// 用户食材与菜品主料的匹配：主料命中 +3，配料表命中 +1
function scoreDish(dish, userIngs) {
  let score = 0;
  const hitMain = [];
  for (const ing of userIngs) {
    if (dish.mainIngredients.some((m) => m.includes(ing) || ing.includes(m))) {
      score += 3; hitMain.push(ing);
    } else if (dish.ingredients.some((i) => i.name.includes(ing) || ing.includes(i.name))) {
      score += 1;
    }
  }
  return { score, hitMain };
}

function recommend(userIngs, timeLimit, taste) {
  const candidates = DISHES.map((d) => ({ dish: d, ...scoreDish(d, userIngs) }))
    .filter((c) => c.dish.time <= timeLimit)
    .sort((a, b) => {
      // 口味优先，其次食材命中分，再次耗时短
      const ta = taste === "不限" || a.dish.taste === taste ? 1 : 0;
      const tb = taste === "不限" || b.dish.taste === taste ? 1 : 0;
      if (tb !== ta) return tb - ta;
      if (b.score !== a.score) return b.score - a.score;
      return a.dish.time - b.dish.time;
    });

  const main =
    candidates.find((c) => c.dish.type === "荤菜" || c.dish.type === "主食") || candidates[0];
  if (!main) return null;

  // 配菜：素菜或汤，优先清淡口味平衡主菜，且不与主菜重复
  const sides = candidates.filter(
    (c) => c.dish.id !== main.dish.id && (c.dish.type === "素菜" || c.dish.type === "汤")
  );
  sides.sort((a, b) => {
    const balA = main.dish.taste !== "清淡" && a.dish.taste === "清淡" ? 1 : 0;
    const balB = main.dish.taste !== "清淡" && b.dish.taste === "清淡" ? 1 : 0;
    if (balB !== balA) return balB - balA;
    return b.score - a.score;
  });
  const side = main.dish.type === "主食" ? null : sides[0] || null;
  return { main: main.dish, side: side ? side.dish : null, hitMain: main.hitMain };
}

// ---------- 渲染菜品卡 ----------
function dishCard(dish, role) {
  const ings = dish.ingredients
    .map((i) => `<li>${i.name} ${i.amount}${i.unit}</li>`)
    .join("");
  const steps = dish.steps
    .map(
      (s, idx) =>
        `<li><span class="step-no">${idx + 1}</span> ${s.text} <span class="step-meta">${s.heat} · ${s.time}</span></li>`
    )
    .join("");
  const inList = shoppingSet.has(dish.id);
  return `
  <article class="dish-card">
    <header>
      <span class="role">${role}</span>
      <h3>${dish.name}</h3>
      <span class="tags">${dish.taste} · ${dish.type} · 约 ${dish.time} 分钟</span>
    </header>
    <div class="dish-cols">
      <div>
        <h4>食材（1 人份）</h4>
        <ul class="ings">${ings}</ul>
      </div>
      <div>
        <h4>做法</h4>
        <ol class="steps">${steps}</ol>
      </div>
    </div>
    <button class="btn-small ${inList ? "added" : ""}" data-add="${dish.id}">
      ${inList ? "✓ 已加入购物清单" : "＋ 加入购物清单"}
    </button>
  </article>`;
}

function onRecommend() {
  const userIngs = getUserIngredients();
  const timeLimit = parseInt($("#timeLimit").value, 10);
  const taste = $("#tastePref").value;
  const box = $("#recommendResult");

  if (userIngs.length === 0) {
    box.innerHTML = `<p class="hint">先勾几个家里有的食材，或者在输入框里打出来，我再给你配菜。</p>`;
    return;
  }
  const rec = recommend(userIngs, timeLimit, taste);
  if (!rec) {
    box.innerHTML = `<p class="hint">${timeLimit} 分钟内没有能做的菜了——把时间放宽一点，或者今天先点个外卖吧。</p>`;
    return;
  }
  const total = rec.side ? rec.main.time + 5 : rec.main.time;
  const hitText = rec.hitMain.length
    ? `用上了你冰箱里的：${rec.hitMain.join("、")}`
    : "冰箱食材命中不多，这是按口味和时间选的最稳一套";
  box.innerHTML = `
    <p class="summary">今晚这一套：<strong>${rec.main.name}${rec.side ? " + " + rec.side.name : ""}</strong>，
    总耗时约 <strong>${total} 分钟</strong>（配菜可与主菜穿插进行）。${hitText}。</p>
    ${dishCard(rec.main, "主菜")}
    ${rec.side ? dishCard(rec.side, "配菜") : ""}`;
  bindAddButtons(box);
}

function bindAddButtons(scope) {
  scope.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-add");
      if (shoppingSet.has(id)) shoppingSet.delete(id);
      else shoppingSet.add(id);
      renderShoppingList();
      btn.classList.toggle("added", shoppingSet.has(id));
      btn.textContent = shoppingSet.has(id) ? "✓ 已加入购物清单" : "＋ 加入购物清单";
    });
  });
}

// ---------- 一周晚餐计划 ----------
function weeklyPlan() {
  const mains = DISHES.filter((d) => d.type === "荤菜" || d.type === "主食");
  const sides = DISHES.filter((d) => d.type === "素菜" || d.type === "汤");
  // 按口味轮换挑主菜，保证 7 天不重样且口味不连续重复
  const tasteOrder = ["下饭", "辣", "清淡", "下饭", "辣", "下饭", "清淡"];
  const usedMain = new Set();
  const usedSide = new Set();
  const days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
  let prevTaste = null;
  const plan = days.map((day, i) => {
    let main =
      mains.find((d) => !usedMain.has(d.id) && d.taste === tasteOrder[i]) ||
      mains.find((d) => !usedMain.has(d.id) && d.taste !== prevTaste) ||
      mains.find((d) => !usedMain.has(d.id));
    usedMain.add(main.id);
    prevTaste = main.taste;
    let side = null;
    if (main.type !== "主食") {
      side =
        sides.find((d) => !usedSide.has(d.id) && d.taste === "清淡") ||
        sides.find((d) => !usedSide.has(d.id));
      if (side) usedSide.add(side.id);
    }
    return { day, main, side };
  });
  return plan;
}

function onWeeklyPlan() {
  const plan = weeklyPlan();
  const box = $("#planResult");
  const rows = plan
    .map(
      (p) =>
        `<tr><td>${p.day}</td><td><strong>${p.main.name}</strong>（${p.main.taste} · ${p.main.time}分钟）</td><td>${p.side ? p.side.name : "—"}</td></tr>`
    )
    .join("");
  box.innerHTML = `
    <table class="plan-table">
      <thead><tr><th>日期</th><th>主菜</th><th>配菜</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <button id="planToShopping" class="btn">把整周加入购物清单</button>`;
  $("#planToShopping").addEventListener("click", () => {
    plan.forEach((p) => {
      shoppingSet.add(p.main.id);
      if (p.side) shoppingSet.add(p.side.id);
    });
    renderShoppingList();
    document.querySelector("#shoppingSection").scrollIntoView({ behavior: "smooth" });
  });
}

// ---------- 购物清单（聚合） ----------
function aggregateShopping() {
  const map = new Map(); // key: 名称|单位 → {name, amount, unit, count}
  for (const id of shoppingSet) {
    const dish = DISHES.find((d) => d.id === id);
    if (!dish) continue;
    for (const ing of dish.ingredients) {
      const key = `${ing.name}|${ing.unit}`;
      if (map.has(key)) {
        const cur = map.get(key);
        cur.amount = Math.round((cur.amount + ing.amount) * 10) / 10;
        cur.count += 1;
      } else {
        map.set(key, { name: ing.name, amount: ing.amount, unit: ing.unit, count: 1 });
      }
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "zh"));
}

function renderShoppingList() {
  const box = $("#shoppingResult");
  const names = $("#shoppingDishes");
  if (shoppingSet.size === 0) {
    names.textContent = "还没选菜。在推荐结果里点「加入购物清单」，或生成一周计划一键加入。";
    box.innerHTML = "";
    return;
  }
  const dishNames = [...shoppingSet]
    .map((id) => DISHES.find((d) => d.id === id).name)
    .join("、");
  names.textContent = `已选 ${shoppingSet.size} 道菜：${dishNames}`;
  const items = aggregateShopping();
  box.innerHTML =
    `<ul class="shopping-list">` +
    items
      .map(
        (i) =>
          `<li><label><input type="checkbox"> ${i.name} <strong>${i.amount}${i.unit}</strong>${i.count > 1 ? ` <span class="from">（${i.count} 道菜共用）</span>` : ""}</label></li>`
      )
      .join("") +
    `</ul><button id="clearShopping" class="btn-small">清空清单</button>`;
  $("#clearShopping").addEventListener("click", () => {
    shoppingSet.clear();
    renderShoppingList();
  });
}

// ---------- 初始化 ----------
document.addEventListener("DOMContentLoaded", () => {
  renderFridge();
  renderShoppingList();
  $("#recommendBtn").addEventListener("click", onRecommend);
  $("#planBtn").addEventListener("click", onWeeklyPlan);
});
