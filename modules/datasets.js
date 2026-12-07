/**
 * DS Pocket — Built-In General Data Science Datasets
 * Accessible in Dataset Playground (with CSV export) and in Pyodide Python Playground
 * via pd.read_csv('titanic.csv') or pd.read_csv('/datasets/titanic.csv').
 */
(function (global) {
  const DS_DATASETS = {
    titanic: {
      id: 'titanic',
      filename: 'titanic.csv',
      title: { id: 'Penumpang Titanic (Sampel Klasik)', en: 'Titanic Passengers (Classic Sample)' },
      description: {
        id: 'Dataset penumpang kapal Titanic untuk latihan EDA, handling missing values (Age), dan klasifikasi keselamatan (Survived).',
        en: 'Classic Titanic passenger dataset for practicing EDA, missing value handling (Age), and survival classification.'
      },
      csv: `PassengerId,Survived,Pclass,Sex,Age,SibSp,Fare,Embarked
1,0,3,male,22,1,7.25,S
2,1,1,female,38,1,71.28,C
3,1,3,female,26,0,7.92,S
4,1,1,female,35,1,53.10,S
5,0,3,male,35,0,8.05,S
6,0,3,male,,0,8.46,Q
7,0,1,male,54,0,51.86,S
8,0,3,male,2,3,21.08,S
9,1,3,female,27,0,11.13,S
10,1,2,female,14,1,30.07,C
11,1,3,female,4,1,16.70,S
12,1,1,female,58,0,26.55,S
13,0,3,male,20,0,8.05,S
14,0,3,male,39,1,31.28,S
15,0,3,female,14,0,7.85,S
16,1,2,female,55,0,16.00,S
17,0,3,male,2,4,29.12,Q
18,1,2,male,,0,13.00,S
19,0,3,female,31,1,18.00,S
20,1,3,female,,0,7.22,C
21,0,2,male,35,0,26.00,S
22,1,2,male,34,0,13.00,S
23,1,3,female,15,0,8.03,Q
24,1,1,male,28,0,35.50,S
25,0,3,female,8,3,21.08,S
26,1,3,female,38,1,31.39,S
27,0,3,male,,0,7.22,C
28,0,1,male,19,3,263.00,S
29,1,3,female,,0,7.88,Q
30,0,3,male,29,0,7.90,S`
    },

    sales: {
      id: 'sales',
      filename: 'sales.csv',
      title: { id: 'Data Penjualan Ritel (Sales Analytics)', en: 'Retail Sales Transactions' },
      description: {
        id: 'Transaksi toko ritel lintas kategori & kota untuk latihan Groupby, agregasi omset, profit margin, dan analisis tren.',
        en: 'Retail store transactions across categories and cities for Groupby, revenue aggregation, and trend analysis.'
      },
      csv: `OrderId,Date,Category,City,Units,UnitPrice,Discount,Revenue,Profit
101,2026-01-05,Electronics,Jakarta,2,150,0.05,285,57
102,2026-01-06,Furniture,Bandung,1,320,0.00,320,80
103,2026-01-08,Office,Surabaya,5,25,0.10,112.5,28
104,2026-01-10,Electronics,Jakarta,3,150,0.00,450,95
105,2026-01-12,Office,Bandung,10,15,0.05,142.5,35
106,2026-01-15,Furniture,Jakarta,2,320,0.10,576,120
107,2026-01-18,Electronics,Surabaya,1,450,0.00,450,110
108,2026-01-20,Office,Medan,8,20,0.00,160,42
109,2026-01-22,Electronics,Bandung,4,120,0.05,456,92
110,2026-01-25,Furniture,Surabaya,1,500,0.15,425,75
111,2026-02-02,Electronics,Jakarta,5,150,0.10,675,135
112,2026-02-05,Office,Jakarta,12,15,0.00,180,48
113,2026-02-09,Furniture,Bandung,2,280,0.05,532,115
114,2026-02-12,Electronics,Medan,2,450,0.05,855,190
115,2026-02-15,Office,Surabaya,6,25,0.00,150,40
116,2026-02-18,Furniture,Jakarta,3,320,0.10,864,180
117,2026-02-21,Electronics,Bandung,3,200,0.00,600,140
118,2026-02-24,Office,Jakarta,15,12,0.05,171,44
119,2026-03-01,Electronics,Surabaya,4,150,0.00,600,130
120,2026-03-04,Furniture,Medan,2,350,0.10,630,135
121,2026-03-08,Office,Bandung,9,20,0.00,180,50
122,2026-03-11,Electronics,Jakarta,6,180,0.10,972,210
123,2026-03-15,Furniture,Surabaya,2,400,0.05,760,165
124,2026-03-19,Office,Medan,7,25,0.00,175,46`
    },

    house_prices: {
      id: 'house_prices',
      filename: 'house_prices.csv',
      title: { id: 'Harga Properti (Regresi Prediksi)', en: 'House Prices (Regression Dataset)' },
      description: {
        id: 'Luas bangunan, jumlah kamar, jarak ke pusat kota, dan harga rumah (dalam juta) untuk latihan Linear/Ridge Regression.',
        en: 'Living area, bedrooms, distance to city center, and house price for Regression modeling and evaluation.'
      },
      csv: `Area_m2,Bedrooms,Age_Years,Distance_km,Price_Million
60,2,12,15,420
72,2,8,12,510
85,3,5,10,630
90,3,10,9,650
105,3,3,7,810
110,3,15,11,720
120,4,4,6,920
135,4,2,5,1050
140,4,7,8,980
155,4,1,4,1210
165,5,6,5,1260
180,5,3,3,1420
55,1,20,18,350
78,2,6,11,560
95,3,4,8,740
115,3,9,7,830
128,4,5,6,960
148,4,2,4,1150
172,5,4,3,1360
200,5,1,2,1620
68,2,10,14,470
88,3,7,9,660
102,3,6,8,760
125,4,3,5,990`
    },

    churn: {
      id: 'churn',
      filename: 'churn.csv',
      title: { id: 'Customer Churn Telekomunikasi (Klasifikasi)', en: 'Customer Churn (Classification)' },
      description: {
        id: 'Lama berlangganan (Tenure), biaya bulanan, jumlah keluhan, dan status berhenti berlangganan (Churn 0/1).',
        en: 'Customer tenure, monthly charges, support tickets, and churn target (0/1) for binary classification.'
      },
      csv: `CustomerId,Tenure_Months,MonthlyCharge,SupportTickets,ContractType,Churn
C01,2,85,4,Monthly,1
C02,36,55,0,TwoYear,0
C03,5,90,3,Monthly,1
C04,24,60,1,OneYear,0
C05,1,95,5,Monthly,1
C06,48,50,0,TwoYear,0
C07,8,78,2,Monthly,1
C08,18,65,1,OneYear,0
C09,3,88,3,Monthly,1
C10,42,52,0,TwoYear,0
C11,12,72,2,Monthly,0
C12,4,92,4,Monthly,1
C13,30,58,1,OneYear,0
C14,6,82,3,Monthly,1
C15,52,49,0,TwoYear,0
C16,14,70,1,OneYear,0
C17,2,94,4,Monthly,1
C18,28,62,0,OneYear,0
C19,9,80,3,Monthly,1
C20,40,54,0,TwoYear,0
C21,7,85,2,Monthly,1
C22,22,64,1,OneYear,0
C23,11,76,2,Monthly,0
C24,3,91,5,Monthly,1`
    },

    segmentation: {
      id: 'segmentation',
      filename: 'segmentation.csv',
      title: { id: 'Segmentasi Pelanggan Mall (Clustering)', en: 'Mall Customer Segmentation (Clustering)' },
      description: {
        id: 'Pendapatan tahunan dan skor belanja pelanggan tanpa label untuk latihan K-Means, Elbow, dan PCA.',
        en: 'Unlabelled annual income and spending score dataset for K-Means clustering and customer profiling.'
      },
      csv: `CustomerID,Age,AnnualIncome_k,SpendingScore
1,19,15,39
2,21,15,81
3,20,16,6
4,23,16,77
5,31,17,40
6,22,17,76
7,35,18,6
8,23,18,94
9,48,48,48
10,50,50,52
11,45,52,46
12,42,54,50
13,38,55,54
14,47,57,45
15,52,58,49
16,44,60,51
17,30,75,82
18,28,78,88
19,32,80,79
20,34,82,91
21,29,85,76
22,36,88,85
23,41,82,18
24,45,86,15
25,39,90,22
26,43,92,14`
    },

    timeseries: {
      id: 'timeseries',
      filename: 'timeseries_sales.csv',
      title: { id: 'Penjualan Bulanan 24 Bulan (Time Series)', en: '24-Month Sales (Time Series)' },
      description: {
        id: 'Data deret waktu bulanan dengan pola tren naik + musiman akhir tahun untuk latihan forecasting.',
        en: 'Monthly time-series data containing upward trend and year-end seasonality for forecasting practice.'
      },
      csv: `Month,Period,Sales
2025-01,1,120
2025-02,2,125
2025-03,3,135
2025-04,4,132
2025-05,5,145
2025-06,6,155
2025-07,7,150
2025-08,8,162
2025-09,9,170
2025-10,10,185
2025-11,11,210
2025-12,12,245
2026-01,13,150
2026-02,14,158
2026-03,15,168
2026-04,16,165
2026-05,17,180
2026-06,18,192
2026-07,19,188
2026-08,20,202
2026-09,21,215
2026-10,22,230
2026-11,23,260
2026-12,24,295`
    }
  };

  function parseCsv(csvText) {
    const lines = csvText.trim().split(/\r?\n/);
    if (lines.length === 0) return { headers: [], rows: [] };
    const headers = lines[0].split(',').map((h) => h.trim());
    const rows = lines.slice(1).map((line) => {
      const vals = line.split(',');
      const obj = {};
      headers.forEach((h, idx) => {
        const raw = vals[idx] !== undefined ? vals[idx].trim() : '';
        if (raw === '') {
          obj[h] = null;
        } else if (!isNaN(raw) && raw !== '') {
          obj[h] = Number(raw);
        } else {
          obj[h] = raw;
        }
      });
      return obj;
    });
    return { headers, rows };
  }

  global.DS_DATASETS = DS_DATASETS;
  global.parseCsvDataset = parseCsv;
})(window);
