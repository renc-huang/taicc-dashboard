---
title: TAICC 臺灣文化內容消費趨勢調查
---

# TAICC 臺灣文化內容消費趨勢調查

<div class="muted">2020–2024 五年調查資料互動探索器｜資料來源：文化內容策進院 TAICCA</div>

```js
const data = FileAttachment("data/taicc_explorer.csv").csv({ typed: true });
const metadata = FileAttachment("data/taicc_metadata.csv").csv({ typed: true });
```

```js
Inputs.table(metadata, {
  columns: ["survey_year", "sample_n", "n_questions", "n_sections"],
  header: {
    survey_year: "年份",
    sample_n: "樣本數 (N)",
    n_questions: "題目數",
    n_sections: "區段數",
  },
  format: {
    survey_year: d => String(d),
    sample_n: d => d.toLocaleString(),
  },
  width: { survey_year: 80, sample_n: 100, n_questions: 80, n_sections: 80 },
})
```

## 各年區段題目數

```js
const sectionSummary = d3.rollups(
  data,
  v => new Set(v.map(d => d.question)).size,
  d => d.survey_year,
  d => d.section
).flatMap(([year, sections]) =>
  sections.map(([section, count]) => ({ year: String(year), section, count }))
);

// 找出各區段的總題目數（跨年加總），用於排序
const sectionTotals = d3.rollups(sectionSummary, v => d3.sum(v, d => d.count), d => d.section)
  .sort((a, b) => b[1] - a[1])
  .map(d => d[0]);
```

```js
Plot.plot({
  width: 800,
  height: Math.max(350, sectionTotals.length * 22),
  marginLeft: 140,
  marginBottom: 40,
  color: { type: "ordinal", scheme: "observable10", legend: true, label: "年份" },
  x: { label: "題目數" },
  y: { label: null, domain: sectionTotals },
  fx: { label: null },
  marks: [
    Plot.barX(sectionSummary, {
      y: "section",
      x: "count",
      fill: "year",
      fx: "year",
      tip: true,
    }),
    Plot.ruleX([0]),
  ],
})
```

<div class="muted">
本儀表板整合文化內容策進院（TAICCA）2020–2024 年度「臺灣文化內容消費趨勢調查」公開資料。每年調查 2,000 位 15–69 歲臺灣民眾，涵蓋影視、音樂、出版、遊戲、展演等文化內容消費行為。使用「資料探索」頁面瀏覽各年所有題目。
</div>
