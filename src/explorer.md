---
title: 資料探索
---

# 資料探索

<div class="muted">選擇年份、區段與題目，瀏覽完整調查結果</div>

```js
import { taiccColors } from "./components/theme.js";
const c = taiccColors(dark);
```

```js
const data = FileAttachment("data/taicc_explorer.csv").csv({ typed: true });
```

```js
// Step 1: 選擇年份
const years = [...new Set(data.map(d => d.survey_year))].sort();
const selectedYear = view(Inputs.select(years, {
  label: "年份",
  format: d => String(d),
  value: years[years.length - 1],
}));
```

```js
// Step 2: 篩選該年的區段
const yearData = data.filter(d => d.survey_year === selectedYear);
const sections = [...new Set(yearData.map(d => d.section))].sort();
const selectedSection = view(Inputs.select(sections, {
  label: "區段",
  value: sections[0],
}));
```

```js
// Step 3: 篩選該區段的題目
const sectionData = yearData.filter(d => d.section === selectedSection);
const questions = [...new Set(sectionData.map(d => d.question_short))].sort();
const selectedQuestion = view(Inputs.select(questions, {
  label: "題目",
  value: questions[0],
  width: 600,
}));
```

```js
// 偵測選項是否為有序型（金額、頻率、時間等含數字的量表）
function isOrdinalOptions(options) {
  if (options.length < 3) return false;
  const ordinalPatterns = [/\d+元/, /\d+次/, /\d+小時/, /\d+分鐘/, /\d+歲/, /\d+天/,
    /\d+萬/, /每天/, /每週/, /每月/, /以上/, /以下/, /及以/];
  const matchCount = options.filter(o => ordinalPatterns.some(p => p.test(o))).length;
  return matchCount >= options.length * 0.4;
}

// 篩選出選定題目的資料
const rawQuestionData = sectionData.filter(d => d.question_short === selectedQuestion && d.total_pct != null);

const isOrdinal = isOrdinalOptions(rawQuestionData.map(d => d.option));

// 標記層級：[xxx] 為第一層彙總項，其餘為子選項
// 截短標籤：超過 30 字加省略號（完整文字在 tooltip 顯示）
function truncLabel(s, max = 30) {
  return s.length > max ? s.slice(0, max) + "…" : s;
}
const taggedData = rawQuestionData.map(d => ({
  ...d,
  isGroup: /^\[.+\]$/.test(d.option),
  displayLabel: /^\[.+\]$/.test(d.option)
    ? truncLabel(d.option, 30)
    : "　" + truncLabel(d.option, 28),
}));

// 有序型：保留資料原始順序（問卷順序＝升冪）；類別型：按百分比降冪
const questionData = isOrdinal
  ? taggedData
  : taggedData.sort((a, b) => {
      // 第一層項排前面，子選項排後面（各自按百分比降冪）
      if (a.isGroup !== b.isGroup) return a.isGroup ? -1 : 1;
      return (b.total_pct || 0) - (a.total_pct || 0);
    });

// Y 軸 domain 使用 displayLabel
const yDomain = questionData.map(d => d.displayLabel);

const baseN = questionData[0]?.base_n;
```

## ${selectedYear} — ${selectedSection}

**${selectedQuestion}**

<div class="muted">N = ${baseN != null ? baseN.toLocaleString() : "未知"}</div>

### 全體分佈

```js
Plot.plot({
  width: 750,
  height: Math.max(200, questionData.length * 26),
  marginLeft: 240,
  marginRight: 60,
  x: { label: "比例", tickFormat: ".0%", domain: [0, Math.min(1, d3.max(questionData, d => d.total_pct) * 1.15 || 1)] },
  y: { label: null, domain: yDomain },
  color: { scheme: "blues" },
  marks: [
    Plot.barX(questionData, {
      y: "displayLabel",
      x: "total_pct",
      fill: d => d.isGroup ? "var(--ps-color-primary)" : "steelblue",
      fillOpacity: d => d.isGroup ? 1 : 0.6,
      title: d => d.option + "\n" + (d.total_pct * 100).toFixed(1) + "%",
    }),
    Plot.text(questionData, {
      y: "displayLabel",
      x: "total_pct",
      text: d => d.total_pct != null ? (d.total_pct * 100).toFixed(1) + "%" : "",
      dx: 4,
      textAnchor: "start",
      fontSize: 11,
      fontWeight: d => d.isGroup ? 700 : 400,
      fill: "currentColor",
    }),
    Plot.ruleX([0]),
  ],
})
```

### 年齡層分群

```js
// 取出年齡欄位
const ageCols = Object.keys(questionData[0] || {}).filter(k => k.startsWith("pct_") && k.includes("歲"));
const ageLabels = ageCols.map(c => c.replace("pct_", ""));

// 展平為 long format
const ageData = questionData.flatMap(d =>
  ageCols
    .filter(col => d[col] != null)
    .map(col => ({
      option: d.option,
      displayLabel: d.displayLabel,
      age_group: col.replace("pct_", ""),
      pct: d[col],
    }))
);

// 年齡層熱力圖：Y 軸為選項、X 軸為年齡層、顏色為百分比
const ageForHeatmap = ageData.map(d => ({
  ...d,
  label: truncLabel(d.option, 25),
}));

// 保持選項順序與全體分佈圖一致
const heatmapYDomain = questionData.map(d => truncLabel(d.option, 25));
```

```js
ageForHeatmap.length > 0 ? Plot.plot({
  width: 750,
  height: Math.max(200, questionData.length * 24 + 60),
  marginLeft: 200,
  marginBottom: 50,
  padding: 0.05,
  color: {
    type: "linear",
    scheme: "YlOrRd",
    label: "比例",
    tickFormat: ".0%",
    legend: true,
  },
  x: { label: null, domain: ageLabels, tickRotate: -30 },
  y: { label: null, domain: heatmapYDomain },
  marks: [
    Plot.cell(ageForHeatmap, {
      x: "age_group",
      y: "label",
      fill: "pct",
      title: d => d.option + "\n" + d.age_group + ": " + (d.pct * 100).toFixed(1) + "%",
    }),
    Plot.text(ageForHeatmap, {
      x: "age_group",
      y: "label",
      text: d => d.pct != null ? (d.pct * 100).toFixed(0) + "%" : "",
      fontSize: 11,
      fontWeight: 600,
      fill: d => d.pct > 0.25 ? "white" : "#333",
    }),
  ],
}) : html`<div class="muted">此題目無年齡層分群資料</div>`
```

### 原始數據

```js
Inputs.table(questionData, {
  columns: ["option", "total_pct", "base_n", ...ageCols],
  header: {
    option: "選項",
    total_pct: "全體",
    base_n: "N",
    ...Object.fromEntries(ageCols.map(c => [c, c.replace("pct_", "")])),
  },
  format: {
    total_pct: d => d != null ? (d * 100).toFixed(1) + "%" : "—",
    ...Object.fromEntries(ageCols.map(c => [c, d => d != null ? (d * 100).toFixed(1) + "%" : "—"])),
  },
  width: { option: 250 },
})
```
