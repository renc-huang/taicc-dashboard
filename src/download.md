---
title: 資料下載
---

# 資料下載

<div class="muted">下載本儀表板使用的結構化 CSV 資料</div>

```js
const explorer = FileAttachment("data/taicc_explorer.csv").csv({ typed: true });
const metadata = FileAttachment("data/taicc_metadata.csv").csv({ typed: true });
```

## 可用資料集

<div class="grid grid-cols-2">
  <div class="card">
    <h3>全題目探索資料</h3>
    <span class="muted">${explorer.length} 筆，涵蓋 2020–2024 五年所有題目與選項</span>
    <br><br>
    <a href="data/taicc_explorer.csv" download>下載 taicc_explorer.csv</a>
  </div>
  <div class="card">
    <h3>調查元資料</h3>
    <span class="muted">${metadata.length} 筆，各年樣本數與題目數</span>
    <br><br>
    <a href="data/taicc_metadata.csv" download>下載 taicc_metadata.csv</a>
  </div>
</div>

## 欄位說明

### taicc_explorer.csv

| 欄位 | 說明 |
|------|------|
| survey_year | 調查年份（2020–2024） |
| section | 區段分類（影視消費、音樂消費、出版與閱讀等） |
| question | 題目全文 |
| question_short | 題目前 100 字（用於顯示） |
| option | 選項文字 |
| total_pct | 全體百分比（0–1） |
| base_n | 該題的樣本數 |
| pct_15-19歲 ~ pct_60-69歲 | 各年齡層的百分比 |

## 使用條款

本資料源自文化內容策進院（TAICCA）公開調查報告，經 pop/sub 研究室結構化處理。使用時請標明原始資料來源。
