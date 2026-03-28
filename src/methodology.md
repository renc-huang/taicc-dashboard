---
title: 方法論
---

# 方法論

## 資料來源

本儀表板整合**文化內容策進院（TAICCA）**委託執行之「臺灣文化內容消費趨勢調查」2020–2024 年度報告，共五期。

```js
const metadata = FileAttachment("data/taicc_metadata.csv").csv({ typed: true });
```

```js
Inputs.table(metadata, {
  columns: ["survey_year", "sample_n", "source", "method"],
  header: {
    survey_year: "年份",
    sample_n: "樣本數 (N)",
    source: "調查名稱",
    method: "調查方法",
  },
  format: {
    survey_year: d => String(d),
    sample_n: d => d.toLocaleString(),
  },
  width: { survey_year: 60, sample_n: 80, source: 250, method: 80 },
})
```

## 調查設計

- **調查對象**：15–69 歲臺灣民眾
- **調查方法**：網路問卷調查
- **有效樣本**：每年 2,000 份
- **涵蓋領域**：影視、音樂、出版、遊戲、表演藝術、原創角色等文化內容

## 已知方法論限制

1. **網路調查的抽樣偏誤**：以網路使用者為母體，可能低估不使用網路的高齡族群消費行為
2. **自我報告偏差**：受訪者對串流使用時間、消費金額的自我報告通常高估實際值
3. **2022 年問卷改版斷裂**：2022 年調查問卷經歷重大改版，題目編號體系從 Q-number 改為 Section-based，部分題目措辭調整。跨年比較 2020–2021 與 2022–2024 時應留意此斷裂
4. **選項不完全一致**：不同年度同一題目的選項可能有細微差異（如平台名稱增減），直接比較百分比時需注意選項覆蓋範圍

## 資料處理說明

本儀表板所呈現的百分比數據均來自原始調查報告中的交叉分析表，未經二次加工計算。分析流程：

1. 從五年 xlsx 檔案的交叉分析表（Cross Table）提取預計算百分比
2. 以題目文字進行跨年語義匹配，建立統一指標體系
3. 所有百分比均以該年度全體受訪者（N=2,000）為分母

## 引用建議

> pop/sub 研究室（${new Date().getFullYear()}）。TAICC 臺灣文化內容消費趨勢調查儀表板。取自 https://taicc.popsublab.meme。原始資料來源：文化內容策進院。
