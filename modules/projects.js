/**
 * DS Pocket — General Data Science Projects Library (Part 8)
 * 7 progressive projects: 2 Beginner, 3 Intermediate, 2 Advanced.
 */
(function (global) {
  const DS_PROJECTS = [
    {
      id: 'proj-titanic-eda',
      level: 'beginner',
      levelLabel: { id: 'Pemula', en: 'Beginner' },
      datasetId: 'titanic',
      estimatedTime: '45 min',
      title: {
        id: '1. Titanic Exploratory Data Analysis (EDA)',
        en: '1. Titanic Exploratory Data Analysis (EDA)'
      },
      problem: {
        id: 'Memahami faktor apa yang paling memengaruhi tingkat keselamatan penumpang kapal Titanic (jenis kelamin, kelas tiket, usia, atau tarif) sebelum membangun model prediksi.',
        en: 'Understand which factors most influenced passenger survival on the Titanic (sex, passenger class, age, or fare) prior to modeling.'
      },
      objectives: {
        id: [
          'Membaca dataset CSV dengan Pandas dan memeriksa dimensi serta tipe kolom.',
          'Mengidentifikasi dan menangani missing values pada kolom Age.',
          'Menghitung survival rate berdasarkan Sex dan Pclass menggunakan groupby.',
          'Membuat visualisasi bar chart dan histogram usia penumpang.'
        ],
        en: [
          'Load CSV dataset with Pandas and inspect schema & data types.',
          'Detect and impute missing values in the Age column.',
          'Compute survival rates grouped by Sex and Pclass.',
          'Build bar charts and age distribution histograms.'
        ]
      },
      datasetDesc: {
        id: 'Dataset titanic.csv berisi 30 sampel penumpang dengan kolom Survived (0/1), Pclass (1-3), Sex, Age, SibSp, Fare, dan Embarked.',
        en: 'titanic.csv contains 30 passenger records with Survived (0/1), Pclass (1-3), Sex, Age, SibSp, Fare, and Embarked.'
      },
      milestones: [
        { id: 'm1', text: { id: 'Inspeksi struktur data (.info, .describe, missing values)', en: 'Inspect structure (.info, .describe, missing values)' } },
        { id: 'm2', text: { id: 'Isi missing values kolom Age dengan Median', en: 'Impute missing Age values with Median' } },
        { id: 'm3', text: { id: 'Hitung survival rate per Sex & Pclass', en: 'Compute survival rate by Sex & Pclass' } },
        { id: 'm4', text: { id: 'Plot visualisasi & tulis interpretasi bisnis', en: 'Plot visualizations & write final interpretation' } }
      ],
      starterCode: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv('titanic.csv')
print("Shape:", df.shape)
print("\\nMissing values:\\n", df.isnull().sum())

# TODO 1: Isi missing values Age dengan median
# df['Age'] = ...

# TODO 2: Hitung rata-rata Survived berdasarkan Sex dan Pclass
# print(df.groupby('Sex')['Survived'].mean())

# TODO 3: Buat bar chart survival rate by Pclass
`,
      solutionCode: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv('titanic.csv')
print("Shape:", df.shape)
print("\\nMissing values sebelum cleaning:\\n", df.isnull().sum())

# 1. Imputasi Age dengan median
df['Age'] = df['Age'].fillna(df['Age'].median())

# 2. Analisis Survival Rate
by_sex = df.groupby('Sex')['Survived'].mean() * 100
by_class = df.groupby('Pclass')['Survived'].mean() * 100
print("\\nSurvival Rate by Sex (%):\\n", by_sex.round(1))
print("\\nSurvival Rate by Pclass (%):\\n", by_class.round(1))

# 3. Visualisasi
fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
by_sex.plot(kind='bar', ax=axes[0], color=['#db2777', '#2563eb'])
axes[0].set_title('Survival Rate by Sex (%)')
axes[0].set_ylim(0, 100)

by_class.plot(kind='bar', ax=axes[1], color=['#0f172a', '#2563eb', '#64748b'])
axes[1].set_title('Survival Rate by Pclass (%)')
axes[1].set_ylim(0, 100)
plt.tight_layout()
plt.show()`,
      expectedResults: {
        id: 'Penumpang wanita memiliki tingkat keselamatan jauh lebih tinggi (~73%) dibandingkan pria (~20%), dan penumpang Kelas 1 jauh lebih tinggi dari Kelas 3.',
        en: 'Female passengers show a substantially higher survival rate (~73%) than males (~20%), and 1st Class outperforms 3rd Class.'
      },
      evaluation: {
        id: 'Pastikan tidak ada lagi NaN di kolom Age dan seluruh grafik memiliki judul serta label sumbu yang jelas.',
        en: 'Verify zero remaining NaNs in Age and clear axis labels/titles on all charts.'
      },
      interpretation: {
        id: 'Protokol evakuasi "Women and children first" serta akses sekoci di dek atas (Pclass 1) terbukti secara kuat dalam pola data historis.',
        en: 'The "Women and children first" protocol and upper-deck lifeboat access (Pclass 1) are strongly reflected in the data.'
      }
    },

    {
      id: 'proj-sales-eda',
      level: 'beginner',
      levelLabel: { id: 'Pemula', en: 'Beginner' },
      datasetId: 'sales',
      estimatedTime: '45 min',
      title: {
        id: '2. Analisis Data Penjualan Ritel (Sales Data Analysis)',
        en: '2. Retail Sales Data Analysis'
      },
      problem: {
        id: 'Manajemen ritel ingin mengetahui kategori produk dan kota mana yang menghasilkan omset serta profit margin tertinggi selama kuartal pertama.',
        en: 'Retail leadership needs to identify top-performing product categories and cities by revenue and profit margin in Q1.'
      },
      objectives: {
        id: [
          'Mengubah kolom Date menjadi tipe datetime dan mengekstrak bulan.',
          'Menghitung metrik turunan Profit Margin (%) per transaksi.',
          'Membandingkan Revenue & Profit per Category dan City.',
          'Memvisualisasikan tren penjualan bulanan.'
        ],
        en: [
          'Parse Date column into datetime and extract monthly periods.',
          'Engineer Profit Margin (%) metric per order.',
          'Compare Revenue and Profit across Categories and Cities.',
          'Plot monthly revenue trends.'
        ]
      },
      datasetDesc: {
        id: 'Dataset sales.csv berisi 24 transaksi dengan kolom OrderId, Date, Category, City, Units, UnitPrice, Discount, Revenue, dan Profit.',
        en: 'sales.csv contains 24 retail transactions with Date, Category, City, Units, UnitPrice, Discount, Revenue, and Profit.'
      },
      milestones: [
        { id: 'm1', text: { id: 'Konversi kolom Date ke datetime & ekstrak Month', en: 'Convert Date to datetime & extract Month' } },
        { id: 'm2', text: { id: 'Buat kolom baru Profit_Margin = Profit / Revenue', en: 'Create derived Profit_Margin column' } },
        { id: 'm3', text: { id: 'Agregasi Revenue & Profit per Category & City', en: 'Aggregate Revenue & Profit by Category & City' } },
        { id: 'm4', text: { id: 'Plot tren bulanan & identifikasi kategori terbaik', en: 'Plot monthly trend & summarize top category' } }
      ],
      starterCode: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv('sales.csv')
df['Date'] = pd.to_datetime(df['Date'])
df['Month'] = df['Date'].dt.to_period('M').astype(str)

# TODO: Hitung Profit_Margin (%)
# df['Profit_Margin'] = ...

# TODO: Groupby Category dan tampilkan total Revenue & Profit
print(df.head())
`,
      solutionCode: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv('sales.csv')
df['Date'] = pd.to_datetime(df['Date'])
df['Month'] = df['Date'].dt.to_period('M').astype(str)
df['Profit_Margin'] = (df['Profit'] / df['Revenue']) * 100

cat_summary = df.groupby('Category')[['Revenue', 'Profit']].sum().sort_values('Revenue', ascending=False)
monthly = df.groupby('Month')['Revenue'].sum()

print("Ringkasan Kategori:\\n", cat_summary)
print("\\nRata-rata Margin (%):\\n", df.groupby('Category')['Profit_Margin'].mean().round(1))

fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
cat_summary['Revenue'].plot(kind='bar', ax=axes[0], color='#2563eb')
axes[0].set_title('Total Revenue per Category')

monthly.plot(kind='line', marker='o', ax=axes[1], color='#059669', linewidth=2)
axes[1].set_title('Monthly Revenue Trend')
plt.tight_layout()
plt.show()`,
      expectedResults: {
        id: 'Electronics mendominasi total Revenue tertinggi, sementara Office memiliki margin persentase paling stabil karena jarang mendapat diskon besar.',
        en: 'Electronics dominates total revenue, whereas Office maintains steady percentage margins with lower discounting.'
      },
      evaluation: {
        id: 'Pastikan total Revenue dan Profit cocok dengan penjumlahan baris dan grafik tren menampilkan urutan bulan yang benar.',
        en: 'Verify totals match row sums and monthly axis is sorted chronologically.'
      },
      interpretation: {
        id: 'Strategi diskon di Electronics efektif menaikkan volume dan omset bulanan, namun toko perlu memantau margin bersih agar promo tidak menggerus profit.',
        en: 'Discounts in Electronics drive strong revenue growth across Q1, though net margin monitoring is advised.'
      }
    },

    {
      id: 'proj-house-price',
      level: 'intermediate',
      levelLabel: { id: 'Menengah', en: 'Intermediate' },
      datasetId: 'house_prices',
      estimatedTime: '60 min',
      title: {
        id: '3. Prediksi Harga Rumah (House Price Prediction)',
        en: '3. House Price Prediction (Regression)'
      },
      problem: {
        id: 'Membangun model regresi untuk memprediksi harga rumah (Price_Million) berdasarkan luas bangunan, jumlah kamar, usia bangunan, dan jarak ke pusat kota.',
        en: 'Build a regression model predicting house prices from living area, bedrooms, building age, and distance to city center.'
      },
      objectives: {
        id: [
          'Mengeksplorasi korelasi fitur numerik terhadap Price_Million.',
          'Membagi data menjadi Train (80%) dan Test (20%) sebelum scaling.',
          'Melatih Linear Regression dan Ridge Regression.',
          'Mengevaluasi model dengan MAE, RMSE, dan R² serta plot Actual vs Predicted.'
        ],
        en: [
          'Inspect feature correlations with Price_Million.',
          'Split data 80/20 before applying feature scaling.',
          'Train Linear Regression and Ridge Regression models.',
          'Evaluate with MAE, RMSE, R², and Actual vs Predicted scatter plot.'
        ]
      },
      datasetDesc: {
        id: 'house_prices.csv berisi 24 properti dengan fitur Area_m2, Bedrooms, Age_Years, Distance_km, dan target Price_Million.',
        en: 'house_prices.csv has 24 properties with Area_m2, Bedrooms, Age_Years, Distance_km, and target Price_Million.'
      },
      milestones: [
        { id: 'm1', text: { id: 'Hitung matriks korelasi terhadap Price_Million', en: 'Compute correlation matrix against Price_Million' } },
        { id: 'm2', text: { id: 'Train-test split 80:20 + StandardScaler (fit di train saja!)', en: '80:20 split + StandardScaler (fit on train only!)' } },
        { id: 'm3', text: { id: 'Bandingkan LinearRegression vs Ridge(alpha=1.0)', en: 'Compare LinearRegression vs Ridge(alpha=1.0)' } },
        { id: 'm4', text: { id: 'Evaluasi MAE, RMSE, R² & plot prediksi vs aktual', en: 'Compute MAE, RMSE, R² & plot actual vs predicted' } }
      ],
      starterCode: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score

df = pd.read_csv('house_prices.csv')
print("Korelasi dengan Harga:\\n", df.corr()['Price_Million'].sort_values(ascending=False))

X = df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']]
y = df['Price_Million']

# TODO: Split, Scale, Train, Evaluate
`,
      solutionCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

df = pd.read_csv('house_prices.csv')
X = df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']]
y = df['Price_Million']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

scaler = StandardScaler()
X_train_sc = scaler.fit_transform(X_train)
X_test_sc = scaler.transform(X_test)

for name, model in [('Linear', LinearRegression()), ('Ridge', Ridge(alpha=1.0))]:
    model.fit(X_train_sc, y_train)
    preds = model.predict(X_test_sc)
    mae = mean_absolute_error(y_test, preds)
    rmse = np.sqrt(mean_squared_error(y_test, preds))
    r2 = r2_score(y_test, preds)
    print(f"{name:6s} -> MAE: {mae:.1f} Jt | RMSE: {rmse:.1f} Jt | R2: {r2:.3f}")

lr = LinearRegression().fit(X_train_sc, y_train)
preds = lr.predict(X_test_sc)
plt.figure(figsize=(5.5, 4))
plt.scatter(y_test, preds, color='#2563eb', s=60)
plt.plot([y.min(), y.max()], [y.min(), y.max()], 'r--', label='Ideal Fit')
plt.xlabel('Actual Price (Million)')
plt.ylabel('Predicted Price (Million)')
plt.title('House Price: Actual vs Predicted')
plt.legend()
plt.show()`,
      expectedResults: {
        id: 'Area_m2 berkorelasi positif sangat kuat (> 0.95) dengan harga; Distance_km berkorelasi negatif. Model mencapai R² > 0.93 pada test set.',
        en: 'Area_m2 strongly correlates (> 0.95) with price while Distance_km correlates negatively. Model achieves R² > 0.93.'
      },
      evaluation: {
        id: 'Verifikasi bahwa StandardScaler hanya di-fit pada X_train untuk mencegah data leakage.',
        en: 'Ensure StandardScaler is fit exclusively on X_train to prevent data leakage.'
      },
      interpretation: {
        id: 'Koefisien positif terbesar berasal dari Area_m2, sedangkan usia bangunan dan jarak yang jauh menurunkan valuasi properti.',
        en: 'Area_m2 drives property valuation upwards, while older building age and greater distance reduce estimated price.'
      }
    },

    {
      id: 'proj-churn',
      level: 'intermediate',
      levelLabel: { id: 'Menengah', en: 'Intermediate' },
      datasetId: 'churn',
      estimatedTime: '60 min',
      title: {
        id: '4. Klasifikasi Customer Churn (Churn Classification)',
        en: '4. Customer Churn Classification'
      },
      problem: {
        id: 'Tim retensi ingin memprediksi pelanggan mana yang berisiko berhenti berlangganan (Churn = 1) agar bisa diberi penawaran khusus lebih awal.',
        en: 'The retention team needs to predict which customers are likely to churn (Churn = 1) to trigger proactive outreach.'
      },
      objectives: {
        id: [
          'Melakukan One-Hot Encoding pada kolom ContractType.',
          'Melatih Logistic Regression dan Random Forest Classifier.',
          'Mengevaluasi dengan Confusion Matrix, Precision, Recall, dan F1-Score.',
          'Menginterpretasikan Recall sebagai metrik utama anti-kecolongan churn.'
        ],
        en: [
          'Apply One-Hot Encoding to ContractType.',
          'Train Logistic Regression and Random Forest classifiers.',
          'Evaluate with Confusion Matrix, Precision, Recall, and F1-Score.',
          'Interpret Recall for minimizing missed churners.'
        ]
      },
      datasetDesc: {
        id: 'churn.csv berisi 24 pelanggan dengan Tenure_Months, MonthlyCharge, SupportTickets, ContractType, dan target Churn (0/1).',
        en: 'churn.csv contains 24 customer records with Tenure_Months, MonthlyCharge, SupportTickets, ContractType, and Churn (0/1).'
      },
      milestones: [
        { id: 'm1', text: { id: 'One-Hot Encoding kolom ContractType dengan pd.get_dummies', en: 'One-Hot Encode ContractType with pd.get_dummies' } },
        { id: 'm2', text: { id: 'Split data stratified (stratify=y) 75:25', en: 'Perform stratified 75:25 train-test split' } },
        { id: 'm3', text: { id: 'Latih LogisticRegression & RandomForestClassifier', en: 'Train LogisticRegression & RandomForestClassifier' } },
        { id: 'm4', text: { id: 'Cetak Classification Report & Confusion Matrix', en: 'Inspect Classification Report & Confusion Matrix' } }
      ],
      starterCode: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix

df = pd.read_csv('churn.csv')
# TODO: Encode ContractType & drop CustomerId
# TODO: Split, train model, print confusion matrix & classification_report
print(df['Churn'].value_counts())
`,
      solutionCode: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix

df = pd.read_csv('churn.csv').drop(columns=['CustomerId'])
df_enc = pd.get_dummies(df, columns=['ContractType'], drop_first=True)

X = df_enc.drop(columns=['Churn'])
y = df_enc['Churn']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

rf = RandomForestClassifier(n_estimators=50, random_state=42)
rf.fit(X_train, y_train)
preds = rf.predict(X_test)

print("Confusion Matrix:\\n", confusion_matrix(y_test, preds))
print("\\nClassification Report:\\n", classification_report(y_test, preds))

imp = pd.Series(rf.feature_importances_, index=X.columns).sort_values()
imp.plot(kind='barh', color='#0f172a', figsize=(6, 3.5))
plt.title('Feature Importance for Customer Churn')
plt.tight_layout()
plt.show()`,
      expectedResults: {
        id: 'Pelanggan dengan kontrak bulanan (Monthly), tenure rendah, dan jumlah SupportTickets tinggi memiliki probabilitas churn sangat tinggi.',
        en: 'Month-to-month contracts, low tenure, and frequent support tickets strongly indicate high churn risk.'
      },
      evaluation: {
        id: 'Fokus pada nilai Recall kelas 1 (Churn) agar pelanggan berisiko tidak terlewatkan oleh model.',
        en: 'Prioritize Recall on class 1 (Churn) so at-risk customers are not missed.'
      },
      interpretation: {
        id: 'Perusahaan dapat menekan churn dengan menawarkan diskon migrasi dari kontrak bulanan ke kontrak tahunan dan memperbaiki SLA tiket keluhan.',
        en: 'Retention improves by incentivizing annual contracts and resolving early support tickets faster.'
      }
    },

    {
      id: 'proj-segmentation',
      level: 'intermediate',
      levelLabel: { id: 'Menengah', en: 'Intermediate' },
      datasetId: 'segmentation',
      estimatedTime: '55 min',
      title: {
        id: '5. Segmentasi Pelanggan (Customer Segmentation)',
        en: '5. Customer Segmentation (K-Means Clustering)'
      },
      problem: {
        id: 'Tim marketing ingin mengelompokkan pengunjung mall menjadi segmen-segmen persona yang berbeda untuk kampanye promosi yang tepat sasaran.',
        en: 'Marketing wants to segment mall shoppers into distinct personas for targeted promotional campaigns.'
      },
      objectives: {
        id: [
          'Melakukan scaling fitur AnnualIncome_k dan SpendingScore.',
          'Menjalankan Elbow Method (K=1 s/d 6) untuk menentukan jumlah klaster optimal.',
          'Menjalankan K-Means dan menghitung Silhouette Score.',
          'Memvisualisasikan scatter plot klaster beserta centroidnya.'
        ],
        en: [
          'Standardize AnnualIncome_k and SpendingScore.',
          'Run Elbow Method (K=1..6) to select optimal K.',
          'Fit K-Means and verify cluster quality with Silhouette Score.',
          'Visualize clusters and centroids on a scatter plot.'
        ]
      },
      datasetDesc: {
        id: 'segmentation.csv berisi 26 data pelanggan tanpa label: Age, AnnualIncome_k, dan SpendingScore.',
        en: 'segmentation.csv contains 26 unlabelled shoppers: Age, AnnualIncome_k, and SpendingScore.'
      },
      milestones: [
        { id: 'm1', text: { id: 'Standardisasi fitur numerik dengan StandardScaler', en: 'Standardize features with StandardScaler' } },
        { id: 'm2', text: { id: 'Plot kurva Elbow Method untuk K=1..6', en: 'Plot Elbow Method inertia curve for K=1..6' } },
        { id: 'm3', text: { id: 'Latih KMeans dengan K optimal & hitung Silhouette Score', en: 'Fit optimal KMeans & compute Silhouette Score' } },
        { id: 'm4', text: { id: 'Beri nama persona marketing untuk setiap klaster', en: 'Profile marketing personas for every cluster' } }
      ],
      starterCode: `import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

df = pd.read_csv('segmentation.csv')
X = df[['AnnualIncome_k', 'SpendingScore']]

# TODO: Scale X, jalankan Elbow Method, lalu latih KMeans(n_clusters=4)
print(df.head())
`,
      solutionCode: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

df = pd.read_csv('segmentation.csv')
X = df[['AnnualIncome_k', 'SpendingScore']]
X_sc = StandardScaler().fit_transform(X)

inertias = []
for k in range(1, 7):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(X_sc)
    inertias.append(km.inertia_)

best_k = 4
km_final = KMeans(n_clusters=best_k, n_init=10, random_state=42)
df['Cluster'] = km_final.fit_predict(X_sc)
sil = silhouette_score(X_sc, df['Cluster'])
print(f"Silhouette Score (K={best_k}): {sil:.3f}")
print("\\nRata-rata per Cluster:\\n", df.groupby('Cluster')[['Age', 'AnnualIncome_k', 'SpendingScore']].mean().round(1))

fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
axes[0].plot(range(1, 7), inertias, marker='o', color='#0f172a')
axes[0].set_title('Elbow Method')
axes[0].set_xlabel('K')

for c in range(best_k):
    sub = df[df['Cluster'] == c]
    axes[1].scatter(sub['AnnualIncome_k'], sub['SpendingScore'], label=f'Cluster {c}', s=55)
axes[1].set_title('Customer Segments')
axes[1].set_xlabel('Annual Income (k)')
axes[1].set_ylabel('Spending Score')
axes[1].legend(fontsize=8)
plt.tight_layout()
plt.show()`,
      expectedResults: {
        id: 'Ditemukan 4–5 klaster jelas (misal: Pendapatan Tinggi-Belanja Tinggi "VIP", Pendapatan Tinggi-Belanja Hemat, dan Pendapatan Rendah-Belanja Tinggi).',
        en: 'Reveals distinct segments (High Income/High Spend VIPs, High Income/Frugal, Low Income/High Spend, etc.) with Silhouette > 0.6.'
      },
      evaluation: {
        id: 'Pastikan fitur sudah di-scale sebelum K-Means dan Silhouette Score positif (> 0.5).',
        en: 'Confirm scaling before clustering and a strong Silhouette Score (> 0.5).'
      },
      interpretation: {
        id: 'Klaster "VIP" cocok diberi program loyalitas eksklusif, sedangkan klaster pendapatan tinggi namun hemat bisa ditarget dengan kampanye kualitas & diskon bundling.',
        en: 'VIP shoppers fit loyalty rewards, while high-income frugal shoppers respond better to value-focused bundles.'
      }
    },

    {
      id: 'proj-timeseries',
      level: 'advanced',
      levelLabel: { id: 'Lanjutan', en: 'Advanced' },
      datasetId: 'timeseries',
      estimatedTime: '65 min',
      title: {
        id: '6. Forecasting Penjualan Bulanan (Time Series)',
        en: '6. Monthly Sales Forecasting (Time Series)'
      },
      problem: {
        id: 'Memprediksi penjualan 4 bulan ke depan menggunakan fitur tren waktu dan musiman (seasonality) tanpa membocorkan data masa depan.',
        en: 'Forecast the next 4 months of retail sales using time trend and seasonality features without future leakage.'
      },
      objectives: {
        id: [
          'Memisahkan data secara kronologis (Train: Bulan 1–20, Test: Bulan 21–24), BUKAN random split.',
          'Membuat fitur Lag (penjualan bulan lalu) dan Month-of-Year untuk menangkap musiman.',
          'Melatih model forecasting berbasis Regresi Linier / Moving Average.',
          'Mengevaluasi MAE dan memplot garis aktual vs forecast.'
        ],
        en: [
          'Split chronologically (Months 1–20 Train, 21–24 Test), NEVER random shuffle.',
          'Engineer lag features and month-of-year indicators for seasonality.',
          'Train regression-based forecasting & compare against baseline.',
          'Evaluate MAE and plot actual vs forecast.'
        ]
      },
      datasetDesc: {
        id: 'timeseries_sales.csv berisi 24 bulan data penjualan (2025-01 s/d 2026-12) dengan tren naik dan lonjakan akhir tahun.',
        en: 'timeseries_sales.csv has 24 monthly periods showing upward growth plus Q4 seasonal peaks.'
      },
      milestones: [
        { id: 'm1', text: { id: 'Buat fitur MonthNum (1-12) & Rolling Mean', en: 'Engineer MonthNum (1-12) & Rolling Mean features' } },
        { id: 'm2', text: { id: 'Chronological split (20 bulan pertama train, 4 bulan akhir test)', en: 'Chronological split (first 20 train, last 4 test)' } },
        { id: 'm3', text: { id: 'Latih model tren + musiman (One-Hot Bulan)', en: 'Fit trend + seasonal model' } },
        { id: 'm4', text: { id: 'Hitung MAE & plot Actual vs Forecast', en: 'Compute MAE & plot Actual vs Forecast' } }
      ],
      starterCode: `import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

df = pd.read_csv('timeseries_sales.csv')
df['Month_of_Year'] = pd.to_datetime(df['Month']).dt.month

# TODO: Buat fitur musiman, lakukan chronological split (iloc[:20] vs iloc[20:]), latih & evaluasi
print(df.head())
`,
      solutionCode: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

df = pd.read_csv('timeseries_sales.csv')
df['MonthNum'] = pd.to_datetime(df['Month']).dt.month
df['Is_Q4'] = (df['MonthNum'] >= 10).astype(int)

X = df[['Period', 'MonthNum', 'Is_Q4']]
y = df['Sales']

# Chronological split (JANGAN acak!)
X_train, X_test = X.iloc[:20], X.iloc[20:]
y_train, y_test = y.iloc[:20], y.iloc[20:]

model = LinearRegression().fit(X_train, y_train)
preds = model.predict(X_test)
print(f"Forecast Test MAE: {mean_absolute_error(y_test, preds):.2f} units")

plt.figure(figsize=(7, 3.8))
plt.plot(df['Period'], df['Sales'], marker='o', label='Actual Sales', color='#0f172a')
plt.plot(df['Period'].iloc[20:], preds, marker='s', linestyle='--', label='Forecast (Test)', color='#2563eb', linewidth=2.5)
plt.axvline(20.5, color='#f59e0b', linestyle=':', label='Train/Test Cutoff')
plt.title('Monthly Sales Time Series Forecast')
plt.xlabel('Period (Month)')
plt.ylabel('Sales')
plt.legend()
plt.show()`,
      expectedResults: {
        id: 'Model berhasil menangkap tren pertumbuhan jangka panjang sekaligus lonjakan penjualan di kuartal ke-4.',
        en: 'Model captures both secular upward growth and Q4 holiday surges.'
      },
      evaluation: {
        id: 'Pastikan split dilakukan secara berurutan waktu (bukan train_test_split acak) untuk menghindari kebocoran masa depan.',
        en: 'Verify chronological ordering is strictly preserved during train/test splitting.'
      },
      interpretation: {
        id: 'Menambahkan indikator musiman (Is_Q4) secara drastis menurunkan error dibanding regresi tren lurus saja.',
        en: 'Adding seasonal indicators markedly reduces forecasting error compared to trend-only baselines.'
      }
    },

    {
      id: 'proj-e2e',
      level: 'advanced',
      levelLabel: { id: 'Lanjutan', en: 'Advanced' },
      datasetId: 'titanic',
      estimatedTime: '75 min',
      title: {
        id: '7. Proyek End-to-End Pipeline Machine Learning',
        en: '7. End-to-End Machine Learning Pipeline Project'
      },
      problem: {
        id: 'Menggabungkan seluruh siklus Data Science dari Problem Definition, Cleaning, Feature Engineering, Scikit-Learn Pipeline, Cross-Validation, hingga perbandingan multi-model.',
        en: 'Unify the entire Data Science lifecycle: Problem Framing, Cleaning, Feature Engineering, Scikit-Learn Pipelines, Cross-Validation, and Multi-Model Comparison.'
      },
      objectives: {
        id: [
          'Membangun Scikit-Learn Pipeline + ColumnTransformer untuk mencegah data leakage total.',
          'Merekayasa fitur baru (FamilySize = SibSp + 1, IsChild).',
          'Membandingkan Logistic Regression, Random Forest, dan Gradient Boosting via Cross-Validation.',
          'Menyimpulkan model terbaik dengan trade-off akurasi dan interpretabilitas.'
        ],
        en: [
          'Construct an end-to-end Pipeline + ColumnTransformer preventing leakage.',
          'Engineer domain features (FamilySize, IsChild).',
          'Benchmark Logistic Regression, Random Forest, and Gradient Boosting via CV.',
          'Select the winning model balancing performance and interpretability.'
        ]
      },
      datasetDesc: {
        id: 'Menggunakan titanic.csv sebagai studi kasus pipeline terstruktur lengkap dari mentah hingga evaluasi CV.',
        en: 'Uses titanic.csv as an end-to-end tabular ML engineering case study.'
      },
      milestones: [
        { id: 'm1', text: { id: 'Feature engineering (FamilySize, IsChild)', en: 'Engineer new features (FamilySize, IsChild)' } },
        { id: 'm2', text: { id: 'Susun ColumnTransformer (Imputer + Scaler + OneHot)', en: 'Build ColumnTransformer (Imputer + Scaler + OneHot)' } },
        { id: 'm3', text: { id: 'Bandingkan 3 algoritma dengan 5-Fold Cross-Validation', en: 'Benchmark 3 models with 5-Fold Cross-Validation' } },
        { id: 'm4', text: { id: 'Tulis ringkasan keputusan model final', en: 'Write final model selection & business interpretation' } }
      ],
      starterCode: `import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv('titanic.csv')
# TODO: Tambahkan fitur baru, susun ColumnTransformer & Pipeline, jalankan cross_val_score
print("Siap membangun End-to-End Pipeline!")
`,
      solutionCode: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier

df = pd.read_csv('titanic.csv')
df['FamilySize'] = df['SibSp'] + 1
df['IsChild'] = (df['Age'].fillna(28) < 15).astype(int)

num_cols = ['Age', 'Fare', 'FamilySize', 'IsChild']
cat_cols = ['Sex', 'Pclass', 'Embarked']

preprocessor = ColumnTransformer([
    ('num', Pipeline([('imp', SimpleImputer(strategy='median')), ('sc', StandardScaler())]), num_cols),
    ('cat', Pipeline([('imp', SimpleImputer(strategy='most_frequent')), ('ohe', OneHotEncoder(handle_unknown='ignore'))]), cat_cols)
])

X = df[num_cols + cat_cols]
y = df['Survived']

models = {
    'LogisticReg': LogisticRegression(max_iter=500),
    'RandomForest': RandomForestClassifier(n_estimators=60, random_state=42),
    'GradBoosting': GradientBoostingClassifier(n_estimators=50, random_state=42)
}

scores = {}
for name, clf in models.items():
    pipe = Pipeline([('prep', preprocessor), ('clf', clf)])
    cv = cross_val_score(pipe, X, y, cv=5, scoring='accuracy')
    scores[name] = cv.mean()
    print(f"{name:14s} -> 5-Fold CV Accuracy: {cv.mean()*100:.1f}% (+/- {cv.std()*100:.1f}%)")

pd.Series(scores).plot(kind='bar', color=['#2563eb', '#059669', '#0f172a'], figsize=(6, 3.5))
plt.ylim(0, 1)
plt.title('End-to-End Pipeline 5-Fold CV Comparison')
plt.ylabel('Accuracy')
plt.tight_layout()
plt.show()`,
      expectedResults: {
        id: 'Pipeline berjalan bersih tanpa error NaN dan menghasilkan skor 5-Fold Cross-Validation yang objektif dan bebas data leakage.',
        en: 'Pipeline handles missing values & encoding cleanly inside CV folds with zero leakage.'
      },
      evaluation: {
        id: 'Pastikan seluruh transformasi (SimpleImputer, StandardScaler, OneHotEncoder) berada di dalam Pipeline agar evaluasi CV benar-benar valid.',
        en: 'Ensure all preprocessing steps live inside the Pipeline before cross_val_score.'
      },
      interpretation: {
        id: 'Dengan Pipeline produksi yang rapi, tim dapat mengganti-ganti algoritma dengan aman dan mereplikasi hasil secara konsisten.',
        en: 'Encapsulating preprocessing in Pipelines ensures reproducible, leak-free model benchmarking.'
      }
    }
  ];

  global.DS_PROJECTS = DS_PROJECTS;
})(window);
