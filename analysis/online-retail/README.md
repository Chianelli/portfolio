# Online Retail II — analysis

Code behind the case study at https://luanchianelli.com/projects/online-retail/.

## What it does

1. **Reads** the two yearly sheets of the public [Online Retail II](https://archive.ics.uci.edu/dataset/502/online+retail+ii) dataset (1,067,371 invoice lines, Dec 2009 – Dec 2011).
2. **Cleans** the data, documenting every rule:
   - removes exact duplicate lines;
   - removes cancellation invoices (invoice number starting with `C`), keeping their value to report the cancellation rate;
   - removes lines with zero or negative quantity or price;
   - removes postage, fees and manual adjustments (non-product stock codes).
3. **Analyses**:
   - monthly revenue, orders, customers and average order value;
   - two comparable 12-month windows (Dec–Nov) for year-on-year growth, overall and UK vs. international;
   - revenue by country;
   - customer concentration (share of revenue from the top 10% of customers);
   - RFM segmentation (recency, frequency, monetary quintiles) on the last 12 months.
4. **Writes** `summary.json` and copies it to `src/data/online-retail.json`, which the website's charts read.

## Run it

```bash
cd analysis/online-retail
# download online_retail_II.xlsx from the UCI link above into ./data/
npm install
npm run analyse
```

Requires Node.js 20+. The Excel file is not stored in this repository (45 MB); download it from UCI.

## Data licence

Online Retail II is published by the UCI Machine Learning Repository under CC BY 4.0 (Chen, D., 2019). The figures describe that retailer only.
