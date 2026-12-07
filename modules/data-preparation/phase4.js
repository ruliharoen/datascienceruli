/**
 * PHASE 04 — DATA PREPARATION
 * M07: Data Cleaning and Preprocessing
 * M08: Feature Engineering and Selection
 */
(function () {
  DS_CURRICULUM.registerPhase({
    id: 'phase-04',
    number: 4,
    title: { id: 'Fase 04 — Persiapan & Rekayasa Fitur', en: 'Phase 04 — Data Preparation' },
    subtitle: {
      id: 'Membersihkan data, encoding kategori, feature scaling, mencegah Data Leakage, dan menciptakan fitur baru yang kuat.',
      en: 'Clean messy data, encode categories, scale features, prevent data leakage, and engineer predictive features.'
    },
    modules: [
      {
        id: 'm07',
        code: 'M07',
        title: { id: 'Data Cleaning & Preprocessing', en: 'Data Cleaning & Preprocessing' },
        difficulty: 'Intermediate',
        durationMin: 50,
        prerequisites: { id: 'M03 & M04 EDA', en: 'M03 & M04 EDA' },
        objectives: {
          id: [
            'Menangani missing values, duplikat, dan mengonversi data kategori (One-Hot vs Ordinal Encoding).',
            'Membedakan Standardization vs Normalization dan melakukan Train-Test Split bebas Data Leakage.'
          ],
          en: [
            'Handle missing values, duplicates, and categorical encoding (One-Hot vs Ordinal).',
            'Contrast Standardization vs Normalization and perform leak-free Train-Test Splits.'
          ]
        },
        lessons: [
          {
            id: 'm07-l1',
            title: {
              id: 'Missing Value Treatment, Duplikat & Categorical Encoding',
              en: 'Missing Values, Duplicates & Categorical Encoding'
            },
            durationMin: 25,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M03', en: 'M03' },
            objectives: {
              id: [
                'Memilih antara Drop, Mean/Median Imputation, dan Mode Imputation.',
                'Menghapus baris duplikat dan menerapkan One-Hot Encoding vs Ordinal Encoding dengan tepat.'
              ],
              en: [
                'Choose between dropping rows, Mean/Median imputation, and Mode imputation.',
                'Deduplicate records and apply One-Hot vs Ordinal encoding accurately.'
              ]
            },
            problem: {
              id: 'Sebagian besar model Scikit-Learn akan error jika bertemu sel `NaN` atau teks `"Jakarta"`. Selain itu, baris transaksi ganda (duplikat) dapat menggelembungkan akurasi secara palsu.',
              en: 'Most Scikit-Learn estimators fail on `NaN` values or raw text like `"Jakarta"`. Duplicate rows also distort training weights and inflate test metrics.'
            },
            concept: {
              id: '* **Duplikat:** Cek dengan `df.duplicated().sum()`, buang dengan `df.drop_duplicates()`.\n* **Missing Values:** Untuk angka simetris pakai Mean, untuk angka skewed/beroutlier pakai Median, untuk teks pakai Mode (atau label `"Unknown"`).\n* **Encoding Kategori:**\n  - **One-Hot Encoding:** Untuk kategori **tanpa urutan** (`Jakarta`, `Bandung`, `Surabaya`). Membuat kolom biner `0/1` sehingga tidak ada kota dianggap lebih besar dari kota lain.\n  - **Ordinal / Label Encoding:** Hanya untuk kategori **bertingkat** (`Low=0, Med=1, High=2`) atau untuk kolom target `y`.',
              en: '* **Duplicates:** Detect via `df.duplicated().sum()` and drop via `drop_duplicates()`.\n* **Imputation:** Median for skewed numerics, Mean for symmetric, Mode/`"Unknown"` for categories.\n* **Encoding:** Use **One-Hot Encoding** for nominal categories (no intrinsic order) and **Ordinal Encoding** strictly for ranked levels or target labels `y`.'
            },
            math: {
              id: `
**Geometri One-Hot vs Label Encoding:**
* Jika pakai Label Encoding: $\\text{Bandung}=1, \\text{Jakarta}=2, \\text{Surabaya}=3$. Jarak Bandung–Surabaya = $2$, sedangkan Bandung–Jakarta = $1$ (Salah! Mengapa Surabaya lebih dekat ke Jakarta?).
* Jika pakai One-Hot:
  * $\\text{Bandung} = [1, 0, 0]$
  * $\\text{Jakarta} = [0, 1, 0]$
  * $\\text{Surabaya} = [0, 0, 1]$
  Jarak Euclidean tiap pasangan kota identik: $\\sqrt{(1-0)^2 + (0-1)^2 + 0} = \\sqrt{2} \\approx 1.414$!
              `,
              en: `
**One-Hot Geometry:** Every pair of one-hot vectors has equal Euclidean distance $\\sqrt{2} \\approx 1.414$, eliminating artificial ordinal bias.
              `
            },
            simulatorId: 'encoding',
            python: {
              code: `import pandas as pd

raw = pd.DataFrame({
    'ID': [1, 2, 2, 3, 4],
    'Kota': ['Jakarta', 'Bandung', 'Bandung', None, 'Surabaya'],
    'Level': ['Junior', 'Senior', 'Senior', 'Mid', 'Junior'],
    'Gaji': [8.0, 15.0, 15.0, None, 9.0]
})

# 1. Hapus duplikat
df = raw.drop_duplicates().copy()

# 2. Imputasi missing values
df['Gaji'] = df['Gaji'].fillna(df['Gaji'].median())
df['Kota'] = df['Kota'].fillna(df['Kota'].mode()[0])

# 3. Ordinal encoding manual untuk kolom bertingkat 'Level'
level_map = {'Junior': 0, 'Mid': 1, 'Senior': 2}
df['Level_Num'] = df['Level'].map(level_map)

# 4. One-Hot Encoding untuk kolom nominal 'Kota'
df_final = pd.get_dummies(df, columns=['Kota'], dtype=int)
print(df_final)`,
              lineNotes: {
                id: 'Baris 11 membuang baris ID=2 yang kembar. Baris 18 memetakan urutan Junior < Mid < Senior menjadi 0, 1, 2. Baris 21 mengubah Kota menjadi kolom biner 0/1.',
                en: 'Line 11 removes duplicate row ID=2. Line 18 maps ordinal levels. Line 21 one-hot encodes nominal cities.'
              },
              output: `   ID   Level  Gaji  Level_Num  Kota_Bandung  Kota_Jakarta  Kota_Surabaya\n0   1  Junior   8.0          0             0             1              0\n1   2  Senior  15.0          2             1             0              0\n3   3     Mid   9.0          1             0             1              0\n4   4  Junior   9.0          0             0             0              1`,
              commonErrors: {
                id: 'Memanggil `pd.get_dummies` secara terpisah di data Train dan data Test bisa menghasilkan jumlah kolom berbeda jika ada kota yang cuma muncul di Train. Gunakan `OneHotEncoder(handle_unknown="ignore")` di pipeline!',
                en: 'Applying `pd.get_dummies` separately on train and test can produce mismatched columns; use `OneHotEncoder(handle_unknown="ignore")` in production.'
              }
            },
            exercise: {
              prompt: {
                id: 'Baca `churn.csv`, buang `CustomerId`, lalu ubah kolom `ContractType` menjadi kolom biner menggunakan `pd.get_dummies(..., drop_first=True, dtype=int)`.',
                en: 'Load `churn.csv`, drop `CustomerId`, and one-hot encode `ContractType` using `pd.get_dummies(..., drop_first=True, dtype=int)`.'
              },
              starterCode: `import pandas as pd\ndf = pd.read_csv('churn.csv').drop(columns=['CustomerId'])\n# TODO: pd.get_dummies pada ContractType\n`,
              solutionCode: `import pandas as pd\ndf = pd.read_csv('churn.csv').drop(columns=['CustomerId'])\ndf_enc = pd.get_dummies(df, columns=['ContractType'], drop_first=True, dtype=int)\nprint(df_enc.head())`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Teknik encoding mana yang tepat untuk kolom `Warna = [Merah, Hijau, Biru]` pada Regresi Linier?', en: 'Which encoding fits `Color = [Red, Green, Blue]` for Linear Regression?' },
                options: ['Label Encoding (0, 1, 2)', 'One-Hot Encoding', 'Z-Score Scaling', 'Log Transform'],
                correctIndex: 1,
                explanation: {
                  id: 'Warna tidak punya urutan numerik, jadi One-Hot Encoding mencegah model menganggap Biru (2) bernilai dua kali Hijau (1).',
                  en: 'Color is nominal (unordered), so One-Hot Encoding avoids imposing false numeric order.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Baris duplikat sebaiknya dibersihkan sebelum membagi data Train dan Test agar sampel yang identik tidak bocor ke Test set.', en: 'True or False: Exact duplicate rows should be removed before Train-Test Split so identical copies do not leak across train and test.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 0,
                explanation: {
                  id: 'Benar! Jika duplikat muncul di Train sekaligus Test, model terlihat 100% akurat padahal hanya melihat baris kembar.',
                  en: 'True! Duplicate rows across train and test cause optimistic data leakage.'
                }
              }
            ],
            application: {
              id: 'Tahap pembersihan tabel pelanggan dan formulir web sebelum masuk ke pelatihan model churn/kredit.',
              en: 'Standardizing messy CRM/web form tables prior to churn or credit modeling.'
            },
            summary: {
              id: 'Buang duplikat, isi nilai kosong secara bijak (Median/Mode), dan bedakan One-Hot Encoding (nominal) vs Ordinal Encoding (bertingkat).',
              en: 'Deduplicate, impute thoughtfully (Median/Mode), and match encoding to nominal vs ordinal semantics.'
            },
            glossary: [
              { term: 'One-Hot Encoding', def: { id: 'Mengubah setiap kategori unik menjadi kolom biner (0 atau 1).', en: 'Converting each category value into a binary 0/1 indicator column.' } }
            ]
          },
          {
            id: 'm07-l2',
            title: {
              id: 'Feature Scaling, Train-Test Split & Mencegah Data Leakage',
              en: 'Feature Scaling, Train-Test Split & Preventing Data Leakage'
            },
            durationMin: 25,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M07-L1', en: 'M07-L1' },
            objectives: {
              id: [
                'Membedakan Standardization (`StandardScaler`) dan Normalization (`MinMaxScaler`).',
                'Menerapkan aturan emas anti Data Leakage: Split dulu, baru `fit` di Train dan `transform` di Test.'
              ],
              en: [
                'Distinguish Standardization (`StandardScaler`) and Normalization (`MinMaxScaler`).',
                'Enforce the anti-leakage rule: Split first, then `fit` on Train and `transform` on Test.'
              ]
            },
            problem: {
              id: 'Bayangkan memprediksi risiko kredit memakai fitur `Umur` (20–60) dan `Pendapatan` (5.000.000–50.000.000). Algoritma berbasis jarak seperti KNN atau Gradient Descent akan didominasi sepenuhnya oleh Pendapatan karena angkanya jutaan kali lebih besar. Selain itu, jika Anda menghitung rata-rata scaling sebelum membagi data Train-Test, informasi masa depan dari Test set bocor ke model!',
              en: 'Distance and gradient algorithms get dominated by large-magnitude features (Income in millions vs Age 20-60). Worse, scaling before Train-Test Split leaks test statistics into training!'
            },
            concept: {
              id: '* **Standardization (`StandardScaler`):** Mengubah fitur menjadi Mean = 0 dan Std Dev = 1. Bagus untuk algoritma berbasis gradien/jarak (Regresi, SVM, Neural Network, PCA) dan lebih tahan terhadap outlier dibanding MinMax.\n* **Normalization (`MinMaxScaler`):** Memeras angka persis ke rentang `[0, 1]`. Berguna untuk piksel gambar (0–255 $\\rightarrow$ 0–1) atau data tanpa outlier ekstrem.\n* **Catatan Penting:** Model berbasis Pohon (Decision Tree, Random Forest, XGBoost) **tidak membutuhkan feature scaling**.\n* **Data Leakage:** Kebocoran informasi dari data evaluasi (Test) ke proses pelatihan. Solusi wajib: `train_test_split` terlebih dahulu, panggil `.fit_transform(X_train)` lalu `.transform(X_test)` (jangan pernah `.fit` pada `X_test`!).',
              en: '* **Standardization (`StandardScaler`):** Centers at Mean=0, Std=1; handles outliers better than MinMax.\n* **Normalization (`MinMaxScaler`):** Rescales strictly to `[0, 1]`.\n* **Note:** Tree models do NOT require feature scaling.\n* **Data Leakage Rule:** Always split BEFORE fitting scalers/imputers: `scaler.fit_transform(X_train)` then `scaler.transform(X_test)`.'
            },
            math: {
              id: `
**1. Standardization (Z-Score):**
$$X_{\\text{std}} = \\frac{X - \\mu_{\\text{train}}}{\\sigma_{\\text{train}}}$$
*Contoh:* $\\mu_{\\text{train}} = 30, \\sigma_{\\text{train}} = 10$. Data $X = 45 \\Rightarrow \\frac{45 - 30}{10} = \\mathbf{+1.5}$

**2. Normalization (Min-Max Scaling):**
$$X_{\\text{norm}} = \\frac{X - X_{\\min}}{X_{\\max} - X_{\\min}}$$
*Contoh:* Rentang $[10, 50]$. Data $X = 30 \\Rightarrow \\frac{30 - 10}{50 - 10} = \\frac{20}{40} = \\mathbf{0.50}$
              `,
              en: `
**Standardization:** $Z = \\frac{X - \\mu_{train}}{\\sigma_{train}}$ | **Normalization:** $X' = \\frac{X - X_{min}}{X_{max} - X_{min}}$.
              `
            },
            simulatorId: 'traintest',
            python: {
              code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, MinMaxScaler

df = pd.read_csv('house_prices.csv')
X = df[['Area_m2', 'Age_Years', 'Distance_km']]
y = df['Price_Million']

# LANGKAH 1: Split dulu SEBELUM scaling (mencegah Data Leakage!)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# LANGKAH 2: fit_transform HANYA pada X_train!
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)

# LANGKAH 3: transform pada X_test memakai mean & std milik X_train
X_test_scaled = scaler.transform(X_test)

print("Mean X_train setelah scaling:", X_train_scaled.mean(axis=0).round(2))
print("Std  X_train setelah scaling:", X_train_scaled.std(axis=0).round(2))
print("Sampel 2 baris X_test scaled:\\n", X_test_scaled[:2].round(2))`,
              lineNotes: {
                id: 'Perhatikan baris 14 memanggil `fit_transform(X_train)`, sedangkan baris 17 HANYA memanggil `transform(X_test)`. Inilah cara standar mencegah Data Leakage.',
                en: 'Line 14 calls `fit_transform(X_train)` while Line 17 calls only `transform(X_test)` so no test statistics leak into training.'
              },
              output: `Mean X_train setelah scaling: [-0.  0.  0.]\nStd  X_train setelah scaling: [1. 1. 1.]\nSampel 2 baris X_test scaled:\n [[-0.08 -0.11 -0.17]\n [ 0.72 -0.58 -0.68]]`,
              commonErrors: {
                id: 'Memanggil `scaler.fit_transform(X_test)` secara tidak sengaja akan mereset skala Test set dengan rata-rata Test sendiri (Data Leakage + ketidakkonsistenan skala!).',
                en: 'Calling `fit_transform(X_test)` instead of `transform(X_test)` leaks test distribution and breaks training scale alignment.'
              }
            },
            exercise: {
              prompt: {
                id: 'Gunakan `house_prices.csv`, lakukan `train_test_split` (25% test, `random_state=1`), lalu terapkan `MinMaxScaler()` dengan benar tanpa leakage.',
                en: 'Split `house_prices.csv` (25% test, `random_state=1`) and apply `MinMaxScaler` leak-free.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import MinMaxScaler\ndf = pd.read_csv('house_prices.csv')\n# TODO: Split dulu, lalu fit_transform train & transform test\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import MinMaxScaler\ndf = pd.read_csv('house_prices.csv')\nX = df[['Area_m2', 'Distance_km']]\ny = df['Price_Million']\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=1)\nmm = MinMaxScaler()\nX_tr_mm = mm.fit_transform(X_tr)\nX_te_mm = mm.transform(X_te)\nprint("Train min/max:", X_tr_mm.min(), X_tr_mm.max())\nprint("Test first row:", X_te_mm[0].round(2))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Manakah urutan yang benar untuk mencegah Data Leakage?', en: 'Which sequence prevents Data Leakage?' },
                options: [
                  'Scale seluruh X -> Train-Test Split',
                  'Train-Test Split -> fit_transform(X_train) -> transform(X_test)',
                  'Train-Test Split -> fit_transform(X_train) -> fit_transform(X_test)',
                  'Isi missing value dengan rata-rata seluruh dataset -> Train-Test Split'
                ],
                correctIndex: 1,
                explanation: {
                  id: 'Statistik scaling/imputasi harus dipelajari hanya dari data Train (`fit_transform(X_train)`), lalu diterapkan ke Test (`transform(X_test)`).',
                  en: 'Parameters must be learned exclusively from `X_train` and applied unchanged to `X_test`.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Algoritma Random Forest wajib memakai `StandardScaler` agar bisa berjalan akurat.', en: 'True or False: Random Forest strictly requires `StandardScaler` to perform accurately.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Algoritma pohon membandingkan ambang batas per fitur secara terpisah dan invariant terhadap scaling monotonik.',
                  en: 'False! Decision trees and Random Forests are invariant to monotonic feature scaling.'
                }
              }
            ],
            application: {
              id: 'Menyiapkan fitur numerik untuk Logistic Regression, KNN, SVM, K-Means, PCA, dan Neural Networks.',
              en: 'Preparing numeric inputs for KNN, SVM, Linear/Logistic Regression, K-Means, PCA, and Neural Nets.'
            },
            summary: {
              id: 'Selalu split dulu sebelum scaling atau imputasi. Gunakan StandardScaler untuk Z-score (Mean=0, Std=1) dan MinMaxScaler untuk rentang [0,1].',
              en: 'Split before fitting preprocessors. Use StandardScaler for zero-mean/unit-variance and MinMaxScaler for [0, 1] bounds.'
            },
            glossary: [
              { term: 'Data Leakage', def: { id: 'Kebocoran informasi data uji (test) ke proses training yang membuat skor akurasi menipu.', en: 'Leaking evaluation-set information into training, inflating validation metrics.' } }
            ]
          }
        ]
      },

      {
        id: 'm08',
        code: 'M08',
        title: { id: 'Feature Engineering & Feature Selection', en: 'Feature Engineering & Feature Selection' },
        difficulty: 'Intermediate',
        durationMin: 40,
        prerequisites: { id: 'M07 Data Cleaning', en: 'M07 Data Cleaning' },
        objectives: {
          id: [
            'Menciptakan fitur baru yang bermakna: fitur domain, fitur waktu (Date/Time), fitur agregasi, dan Log Transform.',
            'Menyeleksi fitur terbaik dan mendeteksi Multicollinearity serta Feature Importance.'
          ],
          en: [
            'Engineer domain features, datetime components, group aggregations, and log transformations.',
            'Select informative features while diagnosing Multicollinearity and Feature Importance.'
          ]
        },
        lessons: [
          {
            id: 'm08-l1',
            title: {
              id: 'Menciptakan Fitur Baru, Date/Time, Agregasi & Log Transform',
              en: 'Creating New Features, Date/Time, Aggregations & Log Transform'
            },
            durationMin: 20,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M07', en: 'M07' },
            objectives: {
              id: [
                'Mengubah kolom tanggal menjadi fitur angka (Hari, Bulan, Akhir Pekan).',
                'Memakai `np.log1p` untuk menjinakkan fitur skewed yang bernilai ekstrem.'
              ],
              en: [
                'Extract numeric calendar features (DayOfWeek, Month, IsWeekend) from dates.',
                'Apply `np.log1p` to tame heavily right-skewed positive features.'
              ]
            },
            problem: {
              id: 'Model ML tidak bisa memahami string `"2026-01-18"` atau menangkap rasio tersembunyi seperti `Harga_per_m2` secara otomatis jika tidak dibantu. Feature engineering sering kali memberikan lonjakan akurasi lebih besar daripada mengganti algoritma!',
              en: 'Raw strings like `"2026-01-18"` or ratios like `Price_per_m2` are invisible unless engineered. Good features often outperform complex model tuning.'
            },
            concept: {
              id: '**4 Teknik Rekayasa Fitur Populer:**\n1. **Domain Ratios/Interactions:** Contoh: `Price_per_m2 = Price / Area`, `FamilySize = SibSp + 1`.\n2. **Date/Time Features:** Pecah tanggal jadi `Month`, `DayOfWeek` (0=Senin..6=Minggu), `Is_Weekend`.\n3. **Aggregation Features:** Menambahkan rata-rata per grup ke baris individu via `.groupby(...).transform("mean")` (contoh: `Avg_City_Revenue`).\n4. **Log Transformation (`np.log1p(x)`):** Menghitung $\\ln(1 + x)$ sehingga angka ekstrem `1000` dan `10` menjadi lebih proporsional (menekan skew kanan).',
              en: '**4 High-Impact Techniques:** Domain ratios (`Price_per_m2`), Datetime components (`Month`, `DayOfWeek`, `IsWeekend`), Group aggregations via `transform()`, and Log transforms (`np.log1p`) for heavily right-skewed values.'
            },
            math: {
              id: `
**Log Transformation ($\\ln(1 + x)$):**
Perhatikan bagaimana \`log1p\` memadatkan jarak angka besar:
* $x = 0 \\Rightarrow \\ln(1 + 0) = \\mathbf{0.00}$
* $x = 10 \\Rightarrow \\ln(11) \\approx \\mathbf{2.40}$
* $x = 1.000 \\Rightarrow \\ln(1.001) \\approx \\mathbf{6.91}$
* $x = 100.000 \\Rightarrow \\ln(100.001) \\approx \\mathbf{11.51}$
Jarak $10$ vs $100.000$ mengecil dari $10.000\\times$ lipat menjadi hanya sekitar $4.8\\times$!
              `,
              en: `
**Log Transform:** $\\ln(1 + 10) \\approx 2.40$, $\\ln(1 + 100{,}000) \\approx 11.51$ — compressing extreme right tails gracefully.
              `
            },
            simulatorId: 'histogram',
            python: {
              code: `import pandas as pd
import numpy as np

df = pd.read_csv('sales.csv')

# 1. Fitur Date & Time
df['Date'] = pd.to_datetime(df['Date'])
df['Month'] = df['Date'].dt.month
df['DayOfWeek'] = df['Date'].dt.dayofweek
df['Is_Weekend'] = (df['DayOfWeek'] >= 5).astype(int)

# 2. Fitur Rasio Domain
df['Effective_Price'] = df['Revenue'] / df['Units']

# 3. Fitur Agregasi (Rata-rata Revenue kota tersebut)
df['City_Avg_Revenue'] = df.groupby('City')['Revenue'].transform('mean').round(1)

# 4. Log Transform pada Revenue
df['Log_Revenue'] = np.log1p(df['Revenue']).round(3)

print(df[['Date', 'City', 'Is_Weekend', 'City_Avg_Revenue', 'Revenue', 'Log_Revenue']].head(5))`,
              lineNotes: {
                id: 'Baris 16 memakai `.transform("mean")` agar hasil rata-rata per kota langsung ditempelkan kembali ke setiap baris sesuai jumlah baris asli DataFrame.',
                en: 'Line 16 uses `.transform("mean")` so group means broadcast back cleanly onto every matching row.'
              },
              output: `        Date      City  Is_Weekend  City_Avg_Revenue  Revenue  Log_Revenue\n0 2026-01-05   Jakarta           0             517.9    285.0        5.656\n1 2026-01-06   Bandung           0             371.8    320.0        5.771`,
              commonErrors: {
                id: 'Memanggil `np.log(x)` ketika ada nilai `0` menghasilkan `-inf` (Error!). Selalu pakai `np.log1p(x)` untuk nilai $\\ge 0$.',
                en: '`np.log(0)` yields `-inf`; always use `np.log1p(x)` for non-negative features.'
              }
            },
            exercise: {
              prompt: {
                id: 'Gunakan `titanic.csv`, buat fitur `Log_Fare = np.log1p(df["Fare"])` dan bandingkan skewness sebelum (`Fare`) dan sesudah (`Log_Fare`).',
                en: 'On `titanic.csv`, create `Log_Fare = np.log1p(df["Fare"])` and compare skewness before vs after.'
              },
              starterCode: `import pandas as pd\nimport numpy as np\ndf = pd.read_csv('titanic.csv')\n# TODO: Buat Log_Fare & bandingkan .skew()\n`,
              solutionCode: `import pandas as pd\nimport numpy as np\ndf = pd.read_csv('titanic.csv')\ndf['Log_Fare'] = np.log1p(df['Fare'])\nprint("Skew sebelum:", df['Fare'].skew().round(2))\nprint("Skew sesudah:", df['Log_Fare'].skew().round(2))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Mengapa `np.log1p(x)` lebih aman daripada `np.log(x)`?', en: 'Why is `np.log1p(x)` safer than `np.log(x)`?' },
                options: [
                  'Lebih cepat 100x',
                  'Aman ketika ada nilai x = 0 karena menghitung log(1 + x)',
                  'Bisa menangani bilangan negatif besar',
                  'Otomatis menghapus missing values'
                ],
                correctIndex: 1,
                explanation: {
                  id: '`log1p(0) = log(1) = 0`, menghindari `-inf` ketika fitur mengandung angka nol.',
                  en: '`log1p(0) = log(1) = 0`, avoiding `-inf` errors on zero values.'
                }
              },
              {
                type: 'code_output',
                question: { id: 'Method apa pada Pandas `groupby` yang mengembalikan kolom berukuran sama dengan jumlah baris asli untuk ditempelkan kembali sebagai fitur?', en: 'Which Pandas `groupby` method returns a Series matching the original DataFrame length?' },
                options: ['.sum()', '.describe()', '.transform("mean")', '.value_counts()'],
                correctIndex: 2,
                explanation: {
                  id: '`.transform()` mengembalikan hasil sepanjang baris asli sehingga bisa langsung dijadikan kolom baru `df["col"] = ...`.',
                  en: '`.transform()` aligns group statistics back to the original index length.'
                }
              }
            ],
            application: {
              id: 'Meningkatkan akurasi prediksi demand ritel dengan mengekstrak hari gajian, akhir pekan, dan rata-rata penjualan toko.',
              en: 'Boosting demand forecasting accuracy using calendar flags and store-level rolling/group features.'
            },
            summary: {
              id: 'Fitur domain, kalender (Date/Time), agregasi grup, dan `np.log1p` sering kali memberikan peningkatan performa paling signifikan di proyek ML.',
              en: 'Domain ratios, calendar extractions, group transforms, and `np.log1p` unlock hidden signal for ML models.'
            },
            glossary: [
              { term: 'Log1p', def: { id: 'Fungsi $\\ln(1+x)$ untuk meredam skew kanan dengan aman termasuk saat $x=0$.', en: '$\\ln(1+x)$ transformation safely compressing right-skewed positive values.' } }
            ]
          },
          {
            id: 'm08-l2',
            title: {
              id: 'Feature Selection, Multicollinearity & Feature Importance',
              en: 'Feature Selection, Multicollinearity & Feature Importance'
            },
            durationMin: 20,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M08-L1', en: 'M08-L1' },
            objectives: {
              id: [
                'Mengenali Multicollinearity (dua fitur independen yang hampir identik) dan dampaknya pada Regresi.',
                'Menggunakan korelasi serta Tree Feature Importance untuk memilih fitur terbaik.'
              ],
              en: [
                'Diagnose Multicollinearity between correlated predictors and its effect on linear models.',
                'Rank and prune features using correlations and tree-based Feature Importance.'
              ]
            },
            problem: {
              id: 'Memasukkan 100 kolom termasuk kolom yang saling duplikat informasi (misal `Luas_m2` dan `Luas_sqft` bersamaan) membuat koefisien regresi menjadi tidak stabil dan memperlambat pelatihan tanpa menambah akurasi.',
              en: 'Feeding redundant predictors (e.g., `Area_m2` and `Area_sqft` together) destabilizes regression weights and adds noise without improving accuracy.'
            },
            concept: {
              id: '* **Multicollinearity:** Kondisi ketika dua atau lebih fitur X saling berkorelasi sangat tinggi ($|r| > 0.85$). Akibatnya model Regresi Linier bingung membagi bobot $w_1$ dan $w_2$, membuat interpretasi koefisien menjadi kacau (walaupun akurasi prediksi total mungkin masih tinggi). Cek dengan Correlation Matrix atau **VIF (Variance Inflation Factor)**.\n* **Feature Selection:** Membuang fitur bervarians nol, fitur redundan, atau fitur dengan importance terendah agar model lebih ringan, cepat, dan terhindar dari *Curse of Dimensionality* / Overfitting.',
              en: '* **Multicollinearity:** High correlation ($|r| > 0.85$) among predictor features destabilizes linear coefficients (VIF > 5 or 10 signals high collinearity).\n* **Feature Selection:** Drop constant, redundant, or low-importance features to reduce overfitting and simplify models.'
            },
            math: {
              id: `
**Rumus VIF (Variance Inflation Factor):**
$$VIF_j = \\frac{1}{1 - R_j^2}$$
di mana $R_j^2$ adalah skor $R^2$ saat fitur $X_j$ diprediksi menggunakan fitur $X$ lainnya:
* Jika $R_j^2 = 0$ (benar-benar unik) $\\Rightarrow VIF = \\frac{1}{1-0} = \\mathbf{1}$ (Ideal).
* Jika $R_j^2 = 0.90$ (90% bisa ditebak fitur lain!) $\\Rightarrow VIF = \\frac{1}{0.10} = \\mathbf{10}$ (Multicollinearity tinggi!).
              `,
              en: `
**VIF:** $VIF_j = \\frac{1}{1 - R_j^2}$. When $R_j^2 = 0.9$, $VIF = 10$, warning of strong predictor redundancy.
              `
            },
            simulatorId: 'correlation',
            python: {
              code: `import pandas as pd
from sklearn.ensemble import RandomForestRegressor

df = pd.read_csv('house_prices.csv')
# Cek korelasi antar fitur X saja (deteksi multicollinearity)
X = df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']]
y = df['Price_Million']

print("Korelasi Antar Fitur X:\\n", X.corr().round(2))

# Hitung Feature Importance menggunakan Random Forest
rf = RandomForestRegressor(n_estimators=50, random_state=42).fit(X, y)
importance = pd.Series(rf.feature_importances_, index=X.columns).sort_values(ascending=False)
print("\\nFeature Importance (Penentu Harga Rumah):\\n", importance.round(3))`,
              lineNotes: {
                id: 'Perhatikan `Area_m2` dan `Bedrooms` punya korelasi tinggi (~0.95) karena rumah luas biasanya punya kamar lebih banyak (indikasi multicollinearity ringan pada dataset kecil).',
                en: 'Notice `Area_m2` and `Bedrooms` strongly correlate (~0.95), illustrating collinear predictors, while RF ranks relative importance.'
              },
              output: `Korelasi Antar Fitur X:\n             Area_m2  Bedrooms  Age_Years  Distance_km\nArea_m2         1.00      0.95      -0.66        -0.89\nBedrooms        0.95      1.00      -0.59        -0.86\n\nFeature Importance (Penentu Harga Rumah):\n Area_m2        0.842\nDistance_km    0.104\nBedrooms       0.033\nAge_Years      0.021`,
              commonErrors: {
                id: 'Melakukan Feature Selection menggunakan data Test akan membocorkan informasi Test ke pemilihan fitur (Selection Leakage). Selalu seleksi fitur hanya berdasar Train set!',
                en: 'Selecting features using the full dataset before splitting causes selection leakage.'
              }
            },
            exercise: {
              prompt: {
                id: 'Muat `churn.csv`, ubah `ContractType` dengan `get_dummies`, lalu tampilkan korelasi semua fitur numerik terhadap `Churn` terurut dari yang paling kuat.',
                en: 'Load `churn.csv`, dummy-encode `ContractType`, and print sorted correlations with `Churn`.'
              },
              starterCode: `import pandas as pd\ndf = pd.read_csv('churn.csv').drop(columns=['CustomerId'])\ndf_enc = pd.get_dummies(df, columns=['ContractType'], dtype=int)\n# TODO: Tampilkan korelasi terhadap 'Churn'\n`,
              solutionCode: `import pandas as pd\ndf = pd.read_csv('churn.csv').drop(columns=['CustomerId'])\ndf_enc = pd.get_dummies(df, columns=['ContractType'], dtype=int)\nprint(df_enc.corr()['Churn'].sort_values(ascending=False).round(3))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika dua fitur input `Pendapatan_IDR` dan `Pendapatan_USD` dimasukkan bersamaan ke Linear Regression, masalah apa yang timbul?', en: 'What issue arises when feeding both `Income_IDR` and `Income_USD` into Linear Regression?' },
                options: ['Underfitting', 'Multicollinearity sempurna', 'Missing values', 'Skewness negatif'],
                correctIndex: 1,
                explanation: {
                  id: 'Keduanya berkorelasi $+1.0$ sempurna sehingga koefisien regresi tidak unik / tidak stabil.',
                  en: 'They are perfectly collinear ($r = 1.0$), making linear regression weights unstable.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Semakin banyak fitur yang dimasukkan ke model ML (meski tidak relevan), performa di Test set selalu meningkat.', en: 'True or False: Adding more features to an ML model—even irrelevant ones—always improves Test set accuracy.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Fitur tidak relevan menambah noise dan memperburuk Overfitting di Test set.',
                  en: 'False! Irrelevant features add noise and increase overfitting risk.'
                }
              }
            ],
            application: {
              id: 'Menyederhanakan model kredit bank dari 80 kolom mentah menjadi 12 fitur inti yang mudah diaudit regulator.',
              en: 'Pruning 80 raw banking columns down to 12 interpretable, stable core features.'
            },
            summary: {
              id: 'Waspadai Multicollinearity antar fitur X dan seleksi hanya fitur bermakna berdasar korelasi, domain, atau Feature Importance (pada data Train).',
              en: 'Detect predictor multicollinearity and prune noisy features using correlation, domain knowledge, and importance scores on train data.'
            },
            glossary: [
              { term: 'Multicollinearity', def: { id: 'Kondisi dua atau lebih fitur prediktor saling berkorelasi tinggi.', en: 'High linear correlation among independent predictor features.' } }
            ]
          }
        ]
      }
    ]
  });
})();
