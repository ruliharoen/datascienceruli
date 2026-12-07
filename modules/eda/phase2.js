/**
 * PHASE 02 — EXPLORATORY DATA ANALYSIS (EDA)
 * M03: Data Understanding and EDA
 * M04: Data Visualization and Outlier Analysis
 */
(function () {
  DS_CURRICULUM.registerPhase({
    id: 'phase-02',
    number: 2,
    title: { id: 'Fase 02 — Exploratory Data Analysis', en: 'Phase 02 — Exploratory Data Analysis' },
    subtitle: {
      id: 'Mengenal struktur dataset, analisis univariat/bivariat/multivariat, distribusi, serta deteksi outlier (IQR & Z-score).',
      en: 'Explore dataset structure, univariate/bivariate/multivariate patterns, distributions, and outlier detection (IQR & Z-score).'
    },
    modules: [
      {
        id: 'm03',
        code: 'M03',
        title: { id: 'Data Understanding & EDA', en: 'Data Understanding & EDA' },
        difficulty: 'Beginner',
        durationMin: 40,
        prerequisites: { id: 'M02 NumPy & Pandas', en: 'M02 NumPy & Pandas' },
        objectives: {
          id: [
            'Mengaudit struktur dataset: dimensi, tipe kolom (numerik vs kategorikal), dan missing values.',
            'Membedakan analisis Univariat, Bivariat, dan Multivariat.'
          ],
          en: [
            'Audit dataset structure: shape, column data types, and missing value patterns.',
            'Conduct Univariate, Bivariate, and Multivariate exploratory analysis.'
          ]
        },
        lessons: [
          {
            id: 'm03-l1',
            title: {
              id: 'Struktur Dataset, Tipe Data & Eksplorasi Missing Values',
              en: 'Dataset Structure, Data Types & Missing Values Exploration'
            },
            durationMin: 20,
            difficulty: 'Beginner',
            prerequisites: { id: 'M02', en: 'M02' },
            objectives: {
              id: [
                'Menggunakan `.shape`, `.info()`, `.describe()`, dan `.isnull().sum()`.',
                'Mengenali masalah tipe data tersembunyi (angka yang tersimpan sebagai string/object).'
              ],
              en: [
                'Inspect datasets using `.shape`, `.info()`, `.describe()`, and `.isnull().sum()`.',
                'Spot hidden schema errors such as numbers stored as strings (`object`).'
              ]
            },
            problem: {
              id: 'Sebelum melatih model ML apa pun, kita sering menemukan kolom tanggal terbaca sebagai teks (`object`), kolom usia yang bolong 20% (`NaN`), atau ID pelanggan yang ikut masuk sebagai angka fitur. Jika dilewatkan, hasil prediksi akan kacau.',
              en: 'Before modeling, raw datasets often contain dates stored as strings, 20% missing age entries, or ID columns disguised as numeric features.'
            },
            concept: {
              id: 'EDA (Exploratory Data Analysis) adalah fase "investigasi detektif" sebelum pemodelan.\n\n**4 tipe data analitis utama:**\n1. **Numerik Kontinu:** Bisa diukur dalam desimal (Harga, Tinggi, Suhu).\n2. **Numerik Diskrit:** Bilangan cacah hasil hitung (Jumlah Anak, Jumlah Tiket).\n3. **Kategorikal Nominal:** Label tanpa urutan (Kota, Warna, Jenis Kelamin).\n4. **Kategorikal Ordinal:** Label dengan tingkatan urutan (SD < SMP < SMA, atau Pclass 1, 2, 3).\n\n**Penting:** Jangan langsung menghapus missing value sebelum tahu persentasenya (`isnull().mean() * 100`)!',
              en: 'EDA is the detective phase before modeling.\n\n**4 analytical data types:** Continuous numeric (Price), Discrete numeric (Counts), Nominal categorical (City), Ordinal categorical (Class 1/2/3).\n\nAlways inspect missingness percentages (`isnull().mean() * 100`) before deciding how to clean.'
            },
            math: {
              id: `
**Persentase Missing Value per Kolom:**
$$\\text{Missing \\%} = \\left( \\frac{\\text{Jumlah sel kosong (NaN)}}{\\text{Total jumlah baris}} \\right) \\times 100\\%$$
*Contoh:* Pada 30 baris Titanic, ada 5 baris Age kosong:
$$\\text{Missing \\%} = \\left(\\frac{5}{30}\\right) \\times 100\\% = \\mathbf{16.7\\%}$$
              `,
              en: `
**Missingness Percentage:**
$$\\text{Missing \\%} = \\left( \\frac{\\text{Missing count}}{\\text{Total rows}} \\right) \\times 100\\%$$
With 5 missing out of 30 rows: $(5/30) \\times 100\\% = 16.7\\%$.
              `
            },
            simulatorId: 'mean-median',
            python: {
              code: `import pandas as pd

df = pd.read_csv('titanic.csv')

print("Dimensi (Baris, Kolom):", df.shape)
print("\\nTipe Data:")
print(df.dtypes)

# Hitung jumlah & persentase missing value
missing_cnt = df.isnull().sum()
missing_pct = (df.isnull().mean() * 100).round(1)
audit = pd.DataFrame({'Missing_Count': missing_cnt, 'Missing_%': missing_pct})
print("\\nAudit Missing Values:\\n", audit[audit['Missing_Count'] > 0])

print("\\nStatistik Deskriptif Numerik:\\n", df[['Age', 'Fare', 'SibSp']].describe().round(2))`,
              lineNotes: {
                id: 'Baris 5 mencetak jumlah baris dan kolom. Baris 10-12 membuat tabel audit khusus kolom yang memiliki nilai kosong. Baris 15 menampilkan 5-number summary (min, 25%, 50%/median, 75%, max).',
                en: 'Line 5 prints shape. Lines 10-12 build an audit table of missing columns. Line 15 summarizes numeric distributions.'
              },
              output: `Dimensi (Baris, Kolom): (30, 8)\nAudit Missing Values:\n     Missing_Count  Missing_%\nAge              5       16.7`,
              commonErrors: {
                id: 'Memanggil `df.describe()` saja tanpa `include="all"` membuat kolom teks/kategori tidak muncul di ringkasan.',
                en: '`df.describe()` hides categorical columns by default unless `include="all"` is passed.'
              }
            },
            exercise: {
              prompt: {
                id: 'Muat `titanic.csv`, tampilkan jumlah nilai unik (`.nunique()`) tiap kolom dan cek frekuensi kategori kolom `Embarked` dengan `.value_counts(dropna=False)`.',
                en: 'Load `titanic.csv`, print `.nunique()` per column and value counts of `Embarked` including NaNs.'
              },
              starterCode: `import pandas as pd\ndf = pd.read_csv('titanic.csv')\n# TODO: Tampilkan .nunique() dan .value_counts(dropna=False)\n`,
              solutionCode: `import pandas as pd\ndf = pd.read_csv('titanic.csv')\nprint("Unique per column:\\n", df.nunique())\nprint("\\nEmbarked counts:\\n", df['Embarked'].value_counts(dropna=False))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Manakah yang merupakan tipe data Kategorikal Ordinal?', en: 'Which variable is Ordinal Categorical?' },
                options: ['Warna Baju (Merah, Biru)', 'Ukuran Baju (S, M, L, XL)', 'ID Pelanggan', 'Suhu Ruangan (24.5°C)'],
                correctIndex: 1,
                explanation: {
                  id: 'Ukuran S < M < L < XL memiliki urutan tingkatan yang jelas (Ordinal).',
                  en: 'Shirt sizes S < M < L < XL carry an inherent ranking order (Ordinal).'
                }
              },
              {
                type: 'code_output',
                question: { id: 'Method Pandas apa yang menghasilkan persentase missing value per kolom?', en: 'Which Pandas expression returns the fraction of missing values per column?' },
                options: ['df.isnull().sum()', 'df.isnull().mean()', 'df.dropna().count()', 'df.info()'],
                correctIndex: 1,
                explanation: {
                  id: '`isnull()` menghasilkan True (1) dan False (0); mengambil `.mean()` menghasilkan proporsi 1 terhadap total baris.',
                  en: '`isnull()` yields booleans (1/0), so `.mean()` computes the exact missing proportion.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Kolom `PassengerId` (1, 2, 3...) sebaiknya langsung dimasukkan sebagai fitur prediktif karena bertipe integer.', en: 'True or False: `PassengerId` (1, 2, 3...) should be used directly as a predictive ML feature because it is an integer.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! ID unik hanya pengenal baris, tidak punya pola generalisasi dan bisa membuat model menghafal (overfitting).',
                  en: 'False! Arbitrary row IDs have no predictive pattern and cause memorization.'
                }
              }
            ],
            application: {
              id: 'Checklist wajib hari pertama saat menerima dataset baru dari klien/tim engineering.',
              en: 'Day-1 data quality audit when onboarding any new business dataset.'
            },
            summary: {
              id: 'Selalu audit shape, tipe kolom, unique count, missing %, dan statistik deskriptif sebelum menyentuh algoritma ML.',
              en: 'Always audit shape, dtypes, cardinality, missingness, and summary stats before modeling.'
            },
            glossary: [
              { term: 'Cardinality', def: { id: 'Jumlah nilai unik yang terdapat di dalam sebuah kolom.', en: 'Number of distinct unique values in a column.' } }
            ]
          },
          {
            id: 'm03-l2',
            title: {
              id: 'Analisis Univariat, Bivariat & Multivariat',
              en: 'Univariate, Bivariate & Multivariate Analysis'
            },
            durationMin: 20,
            difficulty: 'Beginner',
            prerequisites: { id: 'M03-L1', en: 'M03-L1' },
            objectives: {
              id: [
                'Menganalisis satu variabel secara terpisah (Univariat).',
                'Menemukan hubungan antara fitur dan target (Bivariat & Multivariat).'
              ],
              en: [
                'Analyze single variables independently (Univariate).',
                'Uncover feature-to-target and multi-feature interactions (Bivariate & Multivariate).'
              ]
            },
            problem: {
              id: 'Melihat kolom satu per satu tidak cukup: misalnya penumpang Kelas 1 punya survival rate tinggi, tapi bagaimana jika dipecah lagi antara Pria Kelas 1 vs Wanita Kelas 1? Analisis bivariat dan multivariat mengungkap pola tersembunyi ini.',
              en: 'Inspecting columns in isolation misses critical interactions: e.g., 1st-class survival differs dramatically between males and females.'
            },
            concept: {
              id: '* **Univariat (1 Variabel):** Fokus pada distribusi, rata-rata, dan frekuensi 1 kolom saja (misal histogram `Fare` atau bar chart `Pclass`).\n* **Bivariat (2 Variabel):** Membandingkan X vs Y (misal `Sex` vs `Survived` lewat crosstab, atau `Area` vs `Price` lewat scatter plot).\n* **Multivariat (3+ Variabel):** Melihat interaksi 3 variabel sekaligus (misal `Sex` + `Pclass` vs `Survived` dengan pivot table, atau korelasi matriks seluruh fitur numerik).',
              en: '* **Univariate (1 var):** Single-column spread & frequency.\n* **Bivariate (2 vars):** Relationship between pairs (crosstab, scatter).\n* **Multivariate (3+ vars):** Multi-way interactions (pivot tables, colored scatter plots, correlation heatmaps).'
            },
            math: {
              id: `
**Proporsi Bersyarat (Conditional Proportion) pada Bivariat:**
$$P(\\text{Survived}=1 \\mid \\text{Female}) = \\frac{\\text{Jumlah Wanita Selamat}}{\\text{Total Wanita}}$$
Ini adalah dasar probabilitas bersyarat yang membuat \`groupby().mean()\` langsung bermakna probabilitas!
              `,
              en: `
**Conditional Proportion:** $P(\\text{Survived}=1 \\mid \\text{Female}) = \\frac{\\text{Survived Females}}{\\text{Total Females}}$.
              `
            },
            simulatorId: 'correlation',
            python: {
              code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv('titanic.csv')

# 1. Univariat: Frekuensi Kelas Tiket
print("Univariat Pclass:\\n", df['Pclass'].value_counts().sort_index())

# 2. Bivariat: Sex vs Survived
print("\\nBivariat (Crosstab %):\\n", pd.crosstab(df['Sex'], df['Survived'], normalize='index').round(2))

# 3. Multivariat: Pivot Table Sex + Pclass -> Survival Rate
pivot = df.pivot_table(index='Pclass', columns='Sex', values='Survived', aggfunc='mean')
print("\\nMultivariat Survival Rate:\\n", (pivot * 100).round(1))

pivot.plot(kind='bar', figsize=(6, 3.5), color=['#ec4899', '#2563eb'])
plt.title('Survival Rate by Pclass & Sex (Multivariate)')
plt.ylabel('Survival Probability')
plt.ylim(0, 1.1)
plt.show()`,
              lineNotes: {
                id: 'Baris 10 membuat tabel silang persentase baris (`normalize="index"`). Baris 13 membuat pivot table 3 variabel sekaligus.',
                en: 'Line 10 creates a row-normalized crosstab. Line 13 computes a 3-variable survival pivot table.'
              },
              output: `Multivariat Survival Rate:\nSex     female   male\nPclass               \n1        100.0   33.3\n2        100.0   50.0\n3         60.0    0.0`,
              commonErrors: {
                id: 'Pada `pd.crosstab`, lupa `normalize="index"` hanya menampilkan jumlah mentah yang bisa menipu jika jumlah sampel pria dan wanita tidak sama.',
                en: 'Raw counts in `crosstab` mislead when group sizes differ—use `normalize="index"` for rates.'
              }
            },
            exercise: {
              prompt: {
                id: 'Gunakan `sales.csv` untuk membuat pivot table multivariat total `Revenue` dengan `City` sebagai baris dan `Category` sebagai kolom.',
                en: 'Using `sales.csv`, build a pivot table of total `Revenue` with `City` as rows and `Category` as columns.'
              },
              starterCode: `import pandas as pd\ndf = pd.read_csv('sales.csv')\n# TODO: pivot_table index='City', columns='Category', values='Revenue', aggfunc='sum'\n`,
              solutionCode: `import pandas as pd\ndf = pd.read_csv('sales.csv')\npv = df.pivot_table(index='City', columns='Category', values='Revenue', aggfunc='sum', fill_value=0)\nprint(pv)`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Membuat scatter plot antara `Luas_Tanah` dan `Harga_Rumah` termasuk analisis apa?', en: 'Plotting a scatter plot of `Area` vs `Price` is which type of analysis?' },
                options: ['Univariat', 'Bivariat', 'Multivariat', 'Time Series'],
                correctIndex: 1,
                explanation: {
                  id: 'Mengamati hubungan 2 variabel numerik secara bersamaan adalah analisis Bivariat.',
                  en: 'Examining two variables simultaneously is Bivariate analysis.'
                }
              },
              {
                type: 'interpretation',
                question: { id: 'Jika pivot table menunjukkan survival rate Pclass 3 pria = 0% dan wanita = 60%, apa artinya?', en: 'If a pivot table shows Pclass 3 survival is 0% for males and 60% for females, what does it reveal?' },
                options: [
                  'Pclass tidak berpengaruh sama sekali',
                  'Terdapat interaksi kuat antara Sex dan Pclass terhadap peluang selamat',
                  'Data rusak karena ada 0%',
                  'Semua pria naik sekoci lebih dulu'
                ],
                correctIndex: 1,
                explanation: {
                  id: 'Dalam kelas yang sama (Pclass 3), peluang selamat berbeda drastis berdasar jenis kelamin—ini adalah interaksi multivariat.',
                  en: 'Within the same Pclass, survival differs sharply by Sex—demonstrating multivariate interaction.'
                }
              }
            ],
            application: {
              id: 'Menemukan segmen pelanggan spesifik di e-commerce (misal: perilaku belanja berbeda antara pengguna Android vs iOS di jam malam).',
              en: 'Uncovering high-value customer segments across combined dimensions like platform + city + category.'
            },
            summary: {
              id: 'Mulailah dari Univariat (cek distribusi tiap kolom), lanjut Bivariat (hubungan fitur vs target), lalu Multivariat (interaksi gabungan).',
              en: 'Progress systematically from Univariate checks to Bivariate relationships and Multivariate interactions.'
            },
            glossary: [
              { term: 'Pivot Table', def: { id: 'Tabel ringkasan 2D yang mengagregasi nilai berdasar kombinasi baris dan kolom kategori.', en: '2D summary table aggregating values across row/column categories.' } }
            ]
          }
        ]
      },

      {
        id: 'm04',
        code: 'M04',
        title: { id: 'Data Visualization & Outlier Analysis', en: 'Data Visualization & Outlier Analysis' },
        difficulty: 'Beginner',
        durationMin: 45,
        prerequisites: { id: 'M03 Data Understanding', en: 'M03 Data Understanding' },
        objectives: {
          id: [
            'Membaca Histogram, Boxplot, Scatter Plot, dan Correlation Heatmap.',
            'Mengukur Skewness, Kurtosis, serta mendeteksi outlier menggunakan metode IQR dan Z-Score.'
          ],
          en: [
            'Interpret Histograms, Boxplots, Scatter Plots, and Correlation Heatmaps.',
            'Measure Skewness, Kurtosis, and detect outliers via IQR and Z-Score.'
          ]
        },
        lessons: [
          {
            id: 'm04-l1',
            title: {
              id: 'Histogram, Scatter Plot, Skewness & Kurtosis',
              en: 'Histograms, Scatter Plots, Skewness & Kurtosis'
            },
            durationMin: 20,
            difficulty: 'Beginner',
            prerequisites: { id: 'M03', en: 'M03' },
            objectives: {
              id: [
                'Memilih jenis grafik yang tepat untuk distribusi vs korelasi.',
                'Memahami arti Skewness (kemencengan) dan Kurtosis (keruncingan ekor).'
              ],
              en: [
                'Choose the right chart for distribution vs pairwise relationships.',
                'Understand Skewness (asymmetry) and Kurtosis (tail heaviness).'
              ]
            },
            problem: {
              id: 'Angka rata-rata saja sering menipu! Dua dataset bisa memiliki Mean = 50 dan Std Dev = 10 yang sama persis, tetapi yang satu simetris seperti lonceng sedangkan yang lain mencong ekstrem ke kanan.',
              en: 'Summary numbers alone mislead: two datasets can share the same mean and std dev yet have completely different shapes and extreme tails.'
            },
            concept: {
              id: '* **Histogram:** Mengelompokkan angka ke dalam interval (*bins*) untuk melihat bentuk distribusi.\n* **Skewness:** Mengukur ketidaksimetrisan distribusi. `Skew = 0` (simetris), `Skew > 0` (ekor panjang ke kanan / Right-Skewed), `Skew < 0` (ekor ke kiri).\n* **Kurtosis:** Mengukur seberapa "berat" ekor distribusi (banyaknya nilai ekstrem dibanding kurva normal). High kurtosis = banyak nilai ekstrem.\n* **Catatan Akurat:** Tidak semua model ML butuh fitur berdistribusi normal! Model berbasis pohon (Decision Tree, Random Forest, XGBoost) bekerja baik meski fitur sangat skewed, sedangkan Linear Regression dan model berbasis jarak/gradien lebih sensitif terhadap skala dan outlier ekstrem.',
              en: '* **Histogram:** Bins continuous values to reveal frequency shape.\n* **Skewness:** Measures asymmetry (0 = symmetric, >0 = right tail, <0 = left tail).\n* **Kurtosis:** Measures tail heaviness / outlier extremity.\n* **Accuracy Note:** Not all ML models require normal features! Tree models handle skewed features natively, whereas linear/distance models are sensitive to extreme skew and outliers.'
            },
            math: {
              id: `
**Indikator Skewness Sederhana:**
* **Simetris:** $\\text{Mean} \\approx \\text{Median}$ ($\\text{Skew} \\approx 0$)
* **Right-Skewed (Mencong Kanan):** $\\text{Mean} > \\text{Median}$ ($\\text{Skew} > 0$)
* **Left-Skewed (Mencong Kiri):** $\\text{Mean} < \\text{Median}$ ($\\text{Skew} < 0$)

**Contoh Hitungan:**
Data harga tiket Titanic (\`Fare\`): mayoritas murah (~8–30), tapi ada 1 tiket VIP = 263.
* Median $\\approx 18.0$, Mean $\\approx 32.1$. Karena $32.1 > 18.0$, kolom \`Fare\` pasti **Positive / Right-Skewed**!
              `,
              en: `
**Skewness Rule of Thumb:**
Right-skewed when $\\text{Mean} > \\text{Median}$; Left-skewed when $\\text{Mean} < \\text{Median}$.
              `
            },
            simulatorId: 'histogram',
            python: {
              code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv('titanic.csv')
fare = df['Fare']

print(f"Mean Fare  : {fare.mean():.2f}")
print(f"Median Fare: {fare.median():.2f}")
print(f"Skewness   : {fare.skew():.2f}")
print(f"Kurtosis   : {fare.kurt():.2f}")

fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
axes[0].hist(fare, bins=10, color='#2563eb', edgecolor='white')
axes[0].set_title('Histogram Fare (Right-Skewed)')
axes[0].set_xlabel('Fare')

axes[1].scatter(df['Age'], df['Fare'], c=df['Survived'], cmap='coolwarm', alpha=0.8)
axes[1].set_title('Scatter: Age vs Fare (Color=Survived)')
axes[1].set_xlabel('Age')
axes[1].set_ylabel('Fare')
plt.tight_layout()
plt.show()`,
              lineNotes: {
                id: '`.skew()` dan `.kurt()` menghitung kemencengan serta kurtosis langsung di Pandas. `plt.hist` memplot frekuensi per bin, dan `plt.scatter` membandingkan Age vs Fare.',
                en: '`.skew()` and `.kurt()` compute shape metrics directly in Pandas; `hist` and `scatter` show distribution and pairwise patterns.'
              },
              output: `Mean Fare  : 29.88\nMedian Fare: 18.00\nSkewness   : 4.35\nKurtosis   : 21.14`,
              commonErrors: {
                id: 'Memilih `bins` terlalu sedikit (misal 2) menyembunyikan pola data; `bins` terlalu banyak (misal 100 pada 30 data) membuat histogram terlihat bergerigi kosong.',
                en: 'Too few bins hide distribution shape; too many bins create sparse, noisy bars.'
              }
            },
            exercise: {
              prompt: {
                id: 'Muat `house_prices.csv`, hitung skewness kolom `Price_Million`, dan buat scatter plot `Area_m2` vs `Price_Million`.',
                en: 'Load `house_prices.csv`, print skewness of `Price_Million`, and plot a scatter chart of `Area_m2` vs `Price_Million`.'
              },
              starterCode: `import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv('house_prices.csv')\n# TODO: Print skew dan buat scatter plot\n`,
              solutionCode: `import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv('house_prices.csv')\nprint("Skewness:", df['Price_Million'].skew().round(2))\nplt.scatter(df['Area_m2'], df['Price_Million'], color='#0f172a')\nplt.xlabel('Area (m2)')\nplt.ylabel('Price (Million)')\nplt.title('Area vs Price')\nplt.show()`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika suatu fitur memiliki Mean = 85 dan Median = 40, kemungkinan besar distribusinya adalah...', en: 'If a feature has Mean = 85 and Median = 40, its distribution is likely...' },
                options: ['Simetris Sempurna', 'Positive / Right-Skewed', 'Negative / Left-Skewed', 'Uniform'],
                correctIndex: 1,
                explanation: {
                  id: 'Mean yang tertarik jauh lebih tinggi dari Median menandakan adanya ekor panjang / outlier besar di sisi kanan (Right-Skewed).',
                  en: 'Mean pulled well above Median indicates a long right tail (Positive/Right-Skewed).'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Semua algoritma Machine Learning mewajibkan setiap kolom fitur berdistribusi Normal sempurna.', en: 'True or False: Every Machine Learning algorithm requires all input features to follow a strict Normal distribution.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Algoritma berbasis pohon (Decision Tree, Random Forest, XGBoost) tidak mengasumsikan distribusi normal pada fitur.',
                  en: 'False! Tree-based models (Decision Trees, Random Forest, XGBoost) make no normality assumptions on features.'
                }
              }
            ],
            application: {
              id: 'Mendeteksi ketimpangan nilai transaksi e-commerce (mayoritas belanja kecil, sedikit whale buyer) sebelum melakukan segmentasi atau regresi.',
              en: 'Detecting heavy-tailed revenue or transaction distributions prior to modeling.'
            },
            summary: {
              id: 'Histogram dan Skewness/Kurtosis mengungkap bentuk serta ekor distribusi; Scatter plot memperlihatkan pola hubungan antar 2 angka.',
              en: 'Histograms, Skewness, and Kurtosis reveal distribution shape and tails; scatter plots uncover pairwise relationships.'
            },
            glossary: [
              { term: 'Skewness', def: { id: 'Ukuran ketidaksimetrisan distribusi di sekitar nilai rata-ratanya.', en: 'Measure of distribution asymmetry around its mean.' } },
              { term: 'Kurtosis', def: { id: 'Ukuran ketebalan ekor distribusi (seberapa sering nilai ekstrem muncul).', en: 'Measure of tail heaviness and outlier extremity.' } }
            ]
          },
          {
            id: 'm04-l2',
            title: {
              id: 'Deteksi Outlier (IQR, Boxplot & Z-Score) + Heatmap Korelasi',
              en: 'Outlier Detection (IQR, Boxplot & Z-Score) + Correlation Heatmap'
            },
            durationMin: 25,
            difficulty: 'Beginner',
            prerequisites: { id: 'M04-L1', en: 'M04-L1' },
            objectives: {
              id: [
                'Mendeteksi outlier secara sistematis dengan metode IQR (tahan skew) dan Z-Score (untuk data mendekati normal).',
                'Membaca Boxplot dan Correlation Heatmap.'
              ],
              en: [
                'Detect outliers via IQR (robust to skew) and Z-Score (best for near-normal data).',
                'Interpret Boxplots and Correlation Heatmaps.'
              ]
            },
            problem: {
              id: 'Angka salah ketik seperti umur `999` tahun atau tarif `263` di antara rata-rata `15` akan menarik garis Regresi Linier menjauh dari mayoritas data. Kita butuh cara matematis yang objektif untuk mendeteksinya.',
              en: 'Typos like age `999` or extreme values pull linear regression lines away from typical observations. We need objective rules to flag them.'
            },
            concept: {
              id: 'Ada dua metode standar industri:\n1. **Metode IQR (Interquartile Range) & Boxplot:** Menggunakan kuartil (Q1=25%, Q3=75%). Sangat bagus karena **tidak terpengaruh oleh outlier itu sendiri** (cocok untuk data skewed).\n2. **Metode Z-Score:** Menghitung berapa banyak Standar Deviasi jarak suatu titik dari Mean. Umumnya titik dengan $|Z| > 3$ dianggap outlier. Peringatan: Z-Score menggunakan Mean dan Std Dev, sehingga cocok untuk data mendekati simetris/normal!\n\n**Jangan langsung hapus outlier!** Selidiki dulu: apakah kesalahan input (hapus/cap) atau data nyata penting (fraud detection).',
              en: 'Two standard methods:\n1. **IQR & Boxplot:** Uses quartiles (Q1, Q3), making it robust even on skewed data.\n2. **Z-Score:** Counts standard deviations from the mean ($|Z| > 3$). Best when data is roughly symmetric because extreme outliers inflate both mean and std dev.\n\nNever delete outliers blindly—verify whether they are typos or critical signals.'
            },
            math: {
              id: `
**1. Rumus IQR (1.5x Rule):**
$$IQR = Q_3 - Q_1$$
$$\\text{Batas Bawah} = Q_1 - 1.5 \\times IQR, \\qquad \\text{Batas Atas} = Q_3 + 1.5 \\times IQR$$
*Contoh:* $Q_1 = 14$, $Q_3 = 19 \\Rightarrow IQR = 5$. Batas Atas = $19 + (1.5 \\times 5) = \\mathbf{26.5}$. Nilai $100 > 26.5$ (Outlier!).

**2. Rumus Z-Score:**
$$Z = \\frac{X - \\mu}{\\sigma}$$
* $\\mu$ = Mean, $\\sigma$ = Standar Deviasi.
*Contoh:* Jika rata-rata skor $\\mu = 70$, $\\sigma = 10$, dan siswa mendapat $X = 95$:
$$Z = \\frac{95 - 70}{10} = \\mathbf{+2.5}$$ (2.5 standar deviasi di atas rata-rata).
              `,
              en: `
**1. IQR Fences:** $IQR = Q_3 - Q_1$; Lower $= Q_1 - 1.5\\cdot IQR$, Upper $= Q_3 + 1.5\\cdot IQR$.
**2. Z-Score:** $Z = \\frac{X - \\mu}{\\sigma}$. Values with $|Z| > 3$ are flagged as extreme.
              `
            },
            simulatorId: 'iqr',
            python: {
              code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

df = pd.read_csv('titanic.csv')
fare = df['Fare']

# 1. Metode IQR
Q1, Q3 = fare.quantile(0.25), fare.quantile(0.75)
IQR = Q3 - Q1
upper = Q3 + 1.5 * IQR
iqr_outliers = df[fare > upper]
print(f"Batas Atas IQR: {upper:.2f} | Jumlah Outlier IQR: {len(iqr_outliers)}")

# 2. Metode Z-Score
z_scores = (fare - fare.mean()) / fare.std()
z_outliers = df[z_scores.abs() > 3]
print(f"Jumlah Outlier Z-Score (|Z|>3): {len(z_outliers)}")

# 3. Boxplot & Correlation Heatmap (Matplotlib murni)
fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
axes[0].boxplot(fare, vert=False)
axes[0].set_title('Boxplot Kolom Fare')

corr = df[['Survived', 'Pclass', 'Age', 'SibSp', 'Fare']].corr()
im = axes[1].imshow(corr, cmap='coolwarm', vmin=-1, vmax=1)
axes[1].set_xticks(range(len(corr.columns)))
axes[1].set_yticks(range(len(corr.columns)))
axes[1].set_xticklabels(corr.columns, rotation=45, fontsize=8)
axes[1].set_yticklabels(corr.columns, fontsize=8)
axes[1].set_title('Correlation Heatmap')
plt.colorbar(im, ax=axes[1])
plt.tight_layout()
plt.show()`,
              lineNotes: {
                id: 'Baris 9-12 menghitung batas atas IQR dan memfilter baris yang melewatinya. Baris 16 menghitung Z-Score secara vektorisasi. Baris 21-30 memplot Boxplot dan Heatmap korelasi.',
                en: 'Lines 9-12 compute IQR upper fence. Line 16 computes vectorized Z-scores. Lines 21-30 draw Boxplot and correlation matrix.'
              },
              output: `Batas Atas IQR: 61.50 | Jumlah Outlier IQR: 2\nJumlah Outlier Z-Score (|Z|>3): 1`,
              commonErrors: {
                id: 'Menggunakan Z-Score pada kolom sangat menceng sering gagal menangkap outlier kecil karena outlier raksasa ikut memperbesar nilai Standar Deviasi (masking effect).',
                en: 'Extreme outliers inflate std dev, masking smaller outliers under Z-Score—prefer IQR for skewed features.'
              }
            },
            exercise: {
              prompt: {
                id: 'Gunakan `house_prices.csv`, hitung batas bawah & atas IQR untuk `Price_Million`, dan cek apakah ada rumah yang dikategorikan sebagai outlier.',
                en: 'On `house_prices.csv`, compute IQR fences for `Price_Million` and print any outlier rows.'
              },
              starterCode: `import pandas as pd\ndf = pd.read_csv('house_prices.csv')\n# TODO: Hitung Q1, Q3, IQR, batas bawah & atas untuk Price_Million\n`,
              solutionCode: `import pandas as pd\ndf = pd.read_csv('house_prices.csv')\np = df['Price_Million']\nQ1, Q3 = p.quantile(0.25), p.quantile(0.75)\nIQR = Q3 - Q1\nlow, high = Q1 - 1.5*IQR, Q3 + 1.5*IQR\nprint(f"Fences: [{low:.1f}, {high:.1f}]")\nprint("Outliers:", df[(p < low) | (p > high)])`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika Q1 = 20 dan Q3 = 40, berapakah batas atas (upper fence) metode IQR?', en: 'If Q1 = 20 and Q3 = 40, what is the IQR upper fence?' },
                options: ['50', '60', '70', '80'],
                correctIndex: 2,
                explanation: {
                  id: 'IQR = 40 - 20 = 20. Batas Atas = Q3 + 1.5 * IQR = 40 + 30 = 70.',
                  en: 'IQR = 20. Upper Fence = 40 + (1.5 * 20) = 70.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Mengapa IQR sering lebih aman daripada Z-Score pada data gaji atau harga rumah yang skewed?', en: 'Why is IQR often safer than Z-Score on skewed income/price data?' },
                options: [
                  'IQR lebih mudah dihitung komputer',
                  'Kuartil (Q1, Q3) tahan terhadap distorsi nilai ekstrem, tidak seperti Mean dan Std Dev',
                  'Z-Score tidak bisa menghitung angka jutaan',
                  'IQR selalu menghapus semua data'
                ],
                correctIndex: 1,
                explanation: {
                  id: 'Mean dan Standar Deviasi ikut melar saat ada 1 angka raksasa, sedangkan Kuartil hanya bergantung pada urutan peringkat.',
                  en: 'Quartiles depend on rank order and resist extreme outliers that distort Mean and Std Dev.'
                }
              }
            ],
            application: {
              id: 'Deteksi lonjakan sensor IoT, validasi input form e-commerce, dan pemilihan fitur melalui Heatmap korelasi.',
              en: 'IoT spike detection, input validation, and feature screening via correlation heatmaps.'
            },
            summary: {
              id: 'Gunakan Boxplot & IQR untuk deteksi outlier yang tangguh, Z-Score untuk jarak standar deviasi dari rata-rata, dan Heatmap untuk memetakan korelasi.',
              en: 'Use Boxplots & IQR for robust outlier detection, Z-Score for normal-like deviations, and Heatmaps for pairwise correlations.'
            },
            glossary: [
              { term: 'IQR', def: { id: 'Interquartile Range ($Q_3 - Q_1$), rentang 50% data di bagian tengah.', en: 'Spread of the middle 50% of sorted data ($Q_3 - Q_1$).' } },
              { term: 'Z-Score', def: { id: 'Jumlah standar deviasi jarak suatu angka dari rata-ratanya.', en: 'Number of standard deviations a value lies from the mean.' } }
            ]
          }
        ]
      }
    ]
  });
})();
