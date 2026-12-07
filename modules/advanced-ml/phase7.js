/**
 * PHASE 07 — ADVANCED ML AND PROJECTS
 * M14: Ensemble Learning and Advanced Models
 * M15: Time Series and Deep Learning Introduction
 * M16: End-to-End Data Science Project
 */
(function () {
  DS_CURRICULUM.registerPhase({
    id: 'phase-07',
    number: 7,
    title: { id: 'Fase 07 — Advanced ML, Time Series & Deep Learning', en: 'Phase 07 — Advanced ML & Projects' },
    subtitle: {
      id: 'Menguasai Ensemble (Bagging, Boosting, XGBoost), Time Series, fondasi Deep Learning (Neural Nets & Backprop), dan proyek End-to-End.',
      en: 'Master Ensembles (Bagging, Boosting, XGBoost), Time Series forecasting, Neural Networks & Backpropagation, and End-to-End ML Pipelines.'
    },
    modules: [
      {
        id: 'm14',
        code: 'M14',
        title: { id: 'Ensemble Learning & Model Lanjutan', en: 'Ensemble Learning & Advanced Models' },
        difficulty: 'Advanced',
        durationMin: 45,
        prerequisites: { id: 'M10 & M11 Supervised ML', en: 'M10 & M11 Supervised ML' },
        objectives: {
          id: [
            'Membedakan Bagging (mengurangi Variance secara paralel) vs Boosting (mengurangi Bias secara berurutan).',
            'Menguasai konsep lanjutan Random Forest, Gradient Boosting, dan pengenalan XGBoost.'
          ],
          en: [
            'Contrast parallel Bagging (variance reduction) vs sequential Boosting (bias reduction).',
            'Understand advanced Random Forest, Gradient Boosting, and XGBoost principles.'
          ]
        },
        lessons: [
          {
            id: 'm14-l1',
            title: {
              id: 'Bagging vs Boosting & Random Forest Lanjutan',
              en: 'Bagging vs Boosting & Advanced Random Forest'
            },
            durationMin: 20,
            difficulty: 'Advanced',
            prerequisites: { id: 'M10-L2', en: 'M10-L2' },
            objectives: {
              id: [
                'Memahami mekanisme Bootstrap Aggregating + Feature Randomness (`max_features`).',
                'Menggunakan Out-of-Bag (OOB) score dan Feature Importance pada Random Forest.'
              ],
              en: [
                'Understand Bootstrap sampling + feature subsampling (`max_features`).',
                'Use Out-of-Bag (OOB) validation and Permutation/Impurity Feature Importance.'
              ]
            },
            problem: {
              id: 'Satu Decision Tree mudah goyah jika data training berubah sedikit (High Variance). Bagaimana membuat pohon keputusan menjadi sangat stabil sekaligus tetap kuat pada data tabular?',
              en: 'Single trees suffer high variance when training rows shift slightly. Ensemble aggregation makes tree predictors rock-solid.'
            },
            concept: {
              id: '* **Bagging (Bootstrap Aggregating):** Melatih banyak model secara **paralel dan independen** pada sampel acak dengan pengembalian (Bootstrap). Sekitar ~37% baris yang tidak terambil di tiap pohon disebut **Out-of-Bag (OOB)**—bisa dipakai sebagai validasi gratis!\n* **Mengapa Random Forest Lebih Kuat dari Bagging Biasa:** Selain Bootstrap baris, di setiap percabangan Random Forest hanya memilih acak sebagian fitur (`max_features`), sehingga pohon-pohon tidak seragam dan kesalahannya saling meniadakan saat di-voting.\n* **Kapan Dipakai:** Sangat tangguh untuk dataset tabular, tahan outlier, tanpa butuh scaling.',
              en: '* **Bagging:** Trains independent models in parallel on bootstrap samples; ~37% unselected rows form a free **Out-of-Bag (OOB)** validation set.\n* **Random Forest:** Adds random feature subsampling (`max_features`) per split to decorrelate trees and cut variance dramatically.'
            },
            math: {
              id: `
**Mengapa Rata-Rata Banyak Pohon Menurunkan Variance:**
Jika ada $B$ variabel independen dengan varians masing-masing $\\sigma^2$:
$$\\text{Var}(\\text{Rata-rata } B \\text{ pohon}) = \\frac{\\sigma^2}{B}$$
Semakin banyak pohon independen ($B$ naik), semakin kecil varians kesalahan prediksi!
              `,
              en: `
**Variance Reduction:** Averaging $B$ decorrelated trees shrinks variance roughly toward $\\frac{\\sigma^2}{B} + \\rho\\sigma^2$.
              `
            },
            simulatorId: 'forest',
            python: {
              code: `import pandas as pd
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv('churn.csv')
X = df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']]
y = df['Churn']

# Gunakan Out-of-Bag Score (validasi otomatis tanpa split terpisah!)
rf = RandomForestClassifier(
    n_estimators=100,
    max_features='sqrt',
    oob_score=True,
    random_state=42
)
rf.fit(X, y)

print(f"Out-of-Bag (OOB) Accuracy: {rf.oob_score_:.3f}")
for col, imp in zip(X.columns, rf.feature_importances_):
    print(f"Importance {col:15s}: {imp:.3f}")`,
              lineNotes: {
                id: '`oob_score=True` mengaktifkan validasi otomatis memakai baris-baris yang tidak ikut masuk ke sampel Bootstrap tiap pohon.',
                en: '`oob_score=True` evaluates each sample using only trees that did not train on it.'
              },
              output: `Out-of-Bag (OOB) Accuracy: 0.958\nImportance Tenure_Months  : 0.445\nImportance MonthlyCharge  : 0.312\nImportance SupportTickets : 0.243`,
              commonErrors: {
                id: 'Menyetel `n_estimators` terlalu kecil saat mengaktifkan `oob_score=True` bisa memicu peringatan bahwa sebagian sampel tidak pernah menjadi OOB.',
                en: 'Very small `n_estimators` with `oob_score=True` can leave some rows without OOB predictions.'
              }
            },
            exercise: {
              prompt: {
                id: 'Latih `RandomForestRegressor(n_estimators=80, oob_score=True, random_state=42)` pada `house_prices.csv` dan cetak `oob_score_` (R²).',
                en: 'Fit `RandomForestRegressor(n_estimators=80, oob_score=True)` on `house_prices.csv` and print `oob_score_`.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\ndf = pd.read_csv('house_prices.csv')\n# TODO: Fit RF Regressor dengan oob_score=True\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\ndf = pd.read_csv('house_prices.csv')\nX = df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']]\ny = df['Price_Million']\nrf = RandomForestRegressor(n_estimators=80, oob_score=True, random_state=42).fit(X, y)\nprint("OOB R2 Score:", round(rf.oob_score_, 3))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Tujuan utama Bagging & Random Forest adalah menurunkan...', en: 'The primary goal of Bagging & Random Forest is to reduce...' },
                options: ['Variance (Overfitting)', 'Jumlah baris dataset', 'Skala fitur', 'Bias linier'],
                correctIndex: 0,
                explanation: {
                  id: 'Menggabungkan banyak pohon dalam secara paralel menstabilkan prediksi dan menekan Variance secara drastis.',
                  en: 'Averaging deep decorrelated trees reduces model Variance.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Pohon-pohon dalam Random Forest saling menunggu hasil pohon sebelumnya sebelum dibangun.', en: 'True or False: Trees inside a Random Forest wait sequentially for the previous tree errors before being built.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Random Forest membangun tiap pohon secara paralel & independen. Yang berurutan memperbaiki error adalah Boosting.',
                  en: 'False! Random Forest builds trees independently in parallel; sequential error correction is Boosting.'
                }
              }
            ],
            application: {
              id: 'Model default yang sangat andal untuk kompetisi tabel bisnis, prediksi risiko kredit, dan churn.',
              en: 'Workhorse baseline for tabular classification, risk scoring, and feature importance ranking.'
            },
            summary: {
              id: 'Bagging + feature subsampling menjadikan Random Forest sangat stabil, akurat, dan tahan overfitting.',
              en: 'Bootstrap sampling + random feature subsampling make Random Forest accurate and resistant to overfitting.'
            },
            glossary: [
              { term: 'Out-of-Bag (OOB)', def: { id: 'Sampel data yang tersisih saat bootstrap sampling dan dipakai untuk validasi internal gratis.', en: 'Rows omitted from a tree bootstrap draw, reused for built-in validation.' } }
            ]
          },
          {
            id: 'm14-l2',
            title: {
              id: 'Gradient Boosting & Pengenalan XGBoost',
              en: 'Gradient Boosting & Introduction to XGBoost'
            },
            durationMin: 25,
            difficulty: 'Advanced',
            prerequisites: { id: 'M14-L1', en: 'M14-L1' },
            objectives: {
              id: [
                'Memahami cara Gradient Boosting membangun pohon estafet yang memprediksi residual error.',
                'Memahami keunggulan XGBoost (Regularisasi, kecepatan, penanganan missing values) dan kontrol learning rate.'
              ],
              en: [
                'Understand sequential residual fitting in Gradient Boosting.',
                'Learn what makes XGBoost fast and accurate (regularized trees, shrinkage, native NaN handling).'
              ]
            },
            problem: {
              id: 'Random Forest mengurangi Variance, tapi jika pola datanya rumit sehingga tiap pohon kecil kurang akurat (Bias), Random Forest bisa mentok. Boosting merangkai pohon-pohon dangkal secara estafet untuk terus menajamkan akurasi.',
              en: 'Random Forest reduces variance, but sequential Boosting systematically drives down bias by learning from previous trees’ mistakes.'
            },
            concept: {
              id: '**1. Cara Kerja Gradient Boosting:**\n* Dimulai dari tebakan awal sederhana ($F_0$).\n* Hitung sisa kesalahan (*Residual / Negative Gradient*) di setiap baris.\n* Latih Pohon 1 (pohon dangkal `max_depth=2..4`) khusus untuk memprediksi sisa kesalahan tersebut, lalu tambahkan ke model dikali `learning_rate` kecil (misal 0.1).\n* Ulangi ratusan kali secara **berurutan (estafet)**!\n\n**2. Apa itu XGBoost (eXtreme Gradient Boosting)?**\nImplementasi Gradient Boosting super cepat dan teroptimasi yang menambahkan: a) Regularisasi L1/L2 langsung pada bobot daun pohon, b) Penanganan missing values otomatis (mempelajari arah cabang terbaik untuk `NaN`), dan c) Paralelisasi pencarian split terbaik.\n\n**3. Risiko:** Terlalu banyak pohon + `learning_rate` tinggi bisa menyebabkan Overfitting! Gunakan **Early Stopping** atau `learning_rate` kecil (0.05–0.1).',
              en: '**Gradient Boosting:** Sequentially fits shallow trees to negative loss gradients (residuals) scaled by a small `learning_rate`.\n**XGBoost:** Adds L1/L2 leaf regularization, native missing-value split routing, and parallelized tree construction.\n**Watch out:** Too many boosting rounds without shrinkage/early stopping can overfit.'
            },
            math: {
              id: `
**Pembaruan Estafet Gradient Boosting:**
$$F_m(x) = F_{m-1}(x) + \\eta \\cdot h_m(x)$$
* $F_{m-1}(x)$ = Prediksi gabungan dari $m-1$ pohon sebelumnya
* $\\eta$ = Learning Rate (misal $0.1$)
* $h_m(x)$ = Pohon ke-$m$ yang dilatih pada sisa error $(y - F_{m-1}(x))$

*Contoh Angka:* Target asli $y = 100$. Tebakan awal $F_0 = 70$ (sisa error $= 30$). Jika Pohon 1 memprediksi $+25$ dan $\\eta = 0.2$:
$$F_1 = 70 + (0.2 \\times 25) = \\mathbf{75}$$ (Sisa error menyusut dari 30 jadi 25!).
              `,
              en: `
**Sequential Additive Update:** $F_m(x) = F_{m-1}(x) + \\eta \\cdot h_m(x)$ shrinking residuals step by step.
              `
            },
            simulatorId: 'boosting',
            python: {
              code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error

df = pd.read_csv('house_prices.csv')
X = df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']]
y = df['Price_Million']

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)

# Gradient Boosting (prinsip inti yang sama dengan XGBoost/LightGBM)
gbr = GradientBoostingRegressor(
    n_estimators=80,
    learning_rate=0.08,
    max_depth=3,
    subsample=0.8,
    random_state=42
)
gbr.fit(X_tr, y_tr)
preds = gbr.predict(X_te)

print(f"Gradient Boosting Test MAE: {mean_absolute_error(y_te, preds):.2f} Juta")
print("Train R2:", round(gbr.score(X_tr, y_tr), 3), "| Test R2:", round(gbr.score(X_te, y_te), 3))

# Catatan untuk proyek lokal Anda (install xgboost):
# from xgboost import XGBRegressor
# model = XGBRegressor(n_estimators=200, learning_rate=0.05, max_depth=4)`,
              lineNotes: {
                id: '`subsample=0.8` (Stochastic Gradient Boosting) mengambil 80% baris acak per pohon untuk mencegah overfitting, mirip konsep XGBoost `subsample`.',
                en: '`subsample=0.8` introduces row randomization per boosting round, reducing overfitting just like in XGBoost.'
              },
              output: `Gradient Boosting Test MAE: 42.15 Juta\nTrain R2: 0.998 | Test R2: 0.955`,
              commonErrors: {
                id: 'Menyetel `learning_rate=1.0` dengan `n_estimators=200` hampir selalu membuat model Overfitting parah karena melangkah terlalu agresif mengejar noise.',
                en: 'Large `learning_rate` with many trees aggressively overfits training residuals.'
              }
            },
            exercise: {
              prompt: {
                id: 'Latih `GradientBoostingClassifier(n_estimators=50, learning_rate=0.1, max_depth=2)` pada `churn.csv` dan bandingkan skor Train vs Test.',
                en: 'Train `GradientBoostingClassifier(n_estimators=50, learning_rate=0.1, max_depth=2)` on `churn.csv` and print Train vs Test accuracy.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingClassifier\ndf = pd.read_csv('churn.csv')\n# TODO: Split & fit GradientBoostingClassifier\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingClassifier\ndf = pd.read_csv('churn.csv')\nX = df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']]\ny = df['Churn']\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)\ngbc = GradientBoostingClassifier(n_estimators=50, learning_rate=0.1, max_depth=2, random_state=42).fit(X_tr, y_tr)\nprint("Train Acc:", round(gbc.score(X_tr, y_tr), 3), "| Test Acc:", round(gbc.score(X_te, y_te), 3))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Perbedaan mendasar antara Random Forest (Bagging) dan Gradient Boosting / XGBoost adalah...', en: 'The fundamental difference between Random Forest and Gradient Boosting / XGBoost is...' },
                options: [
                  'Boosting melatih pohon secara berurutan untuk memperbaiki error sisa pohon sebelumnya',
                  'Random Forest hanya untuk regresi',
                  'Boosting wajib memakai StandardScaler',
                  'Random Forest lebih lambat daripada Neural Network'
                ],
                correctIndex: 0,
                explanation: {
                  id: 'Boosting bekerja secara sekuensial (tiap pohon baru memperbaiki residual pohon-pohon sebelumnya), sedangkan Random Forest paralel.',
                  en: 'Boosting trains trees sequentially on prior residual gradients, unlike parallel Random Forest.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Jika Anda menurunkan `learning_rate` pada Gradient Boosting dari `0.2` menjadi `0.05`, biasanya Anda perlu...', en: 'If you lower `learning_rate` in Gradient Boosting from `0.2` to `0.05`, you typically need to...' },
                options: [
                  'Mengurangi jumlah pohon (`n_estimators`)',
                  'Menambah jumlah pohon (`n_estimators`) agar model sempat konvergen',
                  'Menghapus semua fitur numerik',
                  'Mengganti ke K-Means'
                ],
                correctIndex: 1,
                explanation: {
                  id: 'Langkah belajar lebih kecil (`learning_rate`) butuh lebih banyak iterasi pohon (`n_estimators`), namun sering menghasilkan generalisasi lebih bagus.',
                  en: 'Smaller shrinkage steps require more trees (`n_estimators`) to reach convergence, often yielding better generalization.'
                }
              }
            ],
            application: {
              id: 'Standar emas di industri keuangan (credit scoring, deteksi fraud), e-commerce (prediksi konversi), dan data tabel kompleks.',
              en: 'Industry standard for credit scoring, fraud detection, and high-accuracy tabular predictions.'
            },
            summary: {
              id: 'Gradient Boosting & XGBoost menyusun pohon dangkal secara estafet untuk menekan error residual, dengan `learning_rate` & regularisasi sebagai pengendali overfitting.',
              en: 'Gradient Boosting and XGBoost fit shallow trees sequentially on residuals, balanced by learning rate and regularization.'
            },
            glossary: [
              { term: 'Residual', def: { id: 'Selisih antara nilai target asli dan prediksi model saat ini ($y - \\hat{y}$).', en: 'Difference between true target and current model prediction ($y - \\hat{y}$).' } }
            ]
          }
        ]
      },

      {
        id: 'm15',
        code: 'M15',
        title: { id: 'Time Series & Pengenalan Deep Learning', en: 'Time Series & Deep Learning Introduction' },
        difficulty: 'Advanced',
        durationMin: 55,
        prerequisites: { id: 'M09 & M14', en: 'M09 & M14' },
        objectives: {
          id: [
            'Memahami komponen Time Series (Trend, Seasonality, Noise), Lag Features, dan pemisahan kronologis.',
            'Memahami arsitektur Neural Network: Perceptron, Fungsi Aktivasi (ReLU/Sigmoid), dan intuisi Backpropagation.'
          ],
          en: [
            'Decompose Time Series (Trend, Seasonality, Noise) and build chronological forecasts.',
            'Understand Neural Networks: Perceptrons, Activation Functions (ReLU/Sigmoid), and Backpropagation intuition.'
          ]
        },
        lessons: [
          {
            id: 'm15-l1',
            title: {
              id: 'Dasar Time Series: Trend, Seasonality & Forecasting',
              en: 'Time Series Fundamentals: Trend, Seasonality & Forecasting'
            },
            durationMin: 25,
            difficulty: 'Advanced',
            prerequisites: { id: 'M09', en: 'M09' },
            objectives: {
              id: [
                'Mengurai deret waktu menjadi Trend, Seasonality, dan Residual.',
                'Menghindari kesalahan fatal: JANGAN pernah melakukan random shuffle saat membagi data Time Series!'
              ],
              en: [
                'Identify Trend, Seasonality, and Noise in temporal sequences.',
                'Enforce chronological train-test splitting (never random shuffle).'
              ]
            },
            problem: {
              id: 'Data penjualan harian atau bulanan saling terikat oleh urutan waktu. Jika kita memakai `train_test_split` acak, model akan mencuri data Desember 2026 untuk "memprediksi" November 2026—kebocoran masa depan (Look-ahead Bias)!',
              en: 'Time-series observations depend sequentially on the past. Randomly shuffling train/test leaks future months into past predictions.'
            },
            concept: {
              id: '* **Komponen Time Series:**\n  1. **Trend:** Arah kenaikan/penurunan jangka panjang.\n  2. **Seasonality (Musiman):** Pola berulang tetap (misal lonjakan tiap Desember atau akhir pekan).\n  3. **Noise:** Fluktuasi acak yang tidak terprediksi.\n* **Teknik Dasar Forecasting:** Moving Average (rata-rata bergerak), fitur **Lag** (nilai $t-1$, $t-12$), dan regresi/tree dengan fitur waktu.\n* **Aturan Wajib:** Selalu bagi data berdasarkan **urutan waktu** (masa lalu $\\rightarrow$ Train, masa depan terbaru $\\rightarrow$ Test).',
              en: '* **Components:** Trend (long-term direction), Seasonality (periodic cycles), Noise.\n* **Techniques:** Moving averages, Lag features ($y_{t-1}$), calendar indicators.\n* **Rule:** Always split chronologically—train on the past, evaluate on the future.'
            },
            math: {
              id: `
**Simple Moving Average ($k = 3$ bulan terakhir):**
$$\\hat{y}_{t} = \\frac{y_{t-1} + y_{t-2} + y_{t-3}}{3}$$
*Contoh:* Penjualan 3 bulan terakhir = `[185, 210, 245]`:
$$\\hat{y}_{\\text{next}} = \\frac{185 + 210 + 245}{3} = \\frac{640}{3} = \\mathbf{213.3}$$
              `,
              en: `
**3-Period Moving Average:** $\\hat{y}_t = \\frac{y_{t-1} + y_{t-2} + y_{t-3}}{3}$.
              `
            },
            simulatorId: 'timeseries',
            python: {
              code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

df = pd.read_csv('timeseries_sales.csv')
df['Month_Num'] = pd.to_datetime(df['Month']).dt.month
df['Rolling_3M'] = df['Sales'].rolling(window=3).mean()
df['Lag_1'] = df['Sales'].shift(1)
df['Is_Q4'] = (df['Month_Num'] >= 10).astype(int)

# Chronological split: 20 bulan pertama Train, 4 bulan terakhir Test
train, test = df.iloc[:20], df.iloc[20:]
features = ['Period', 'Is_Q4']

model = LinearRegression().fit(train[features], train['Sales'])
forecast = model.predict(test[features])
print(f"Test MAE (Bulan 21-24): {mean_absolute_error(test['Sales'], forecast):.2f}")

plt.figure(figsize=(7, 3.5))
plt.plot(df['Period'], df['Sales'], marker='o', label='Actual Sales', color='#0f172a')
plt.plot(df['Period'], df['Rolling_3M'], '--', label='3-Month Rolling Avg', color='#10b981')
plt.plot(test['Period'], forecast, marker='s', label='Forecast (Test)', color='#2563eb', linewidth=2.5)
plt.legend()
plt.title('Time Series: Trend, Rolling Avg & Forecast')
plt.show()`,
              lineNotes: {
                id: '`.rolling(window=3).mean()` menghitung Moving Average 3 bulan; `.shift(1)` membuat fitur Lag bulan lalu. Split menggunakan `iloc[:20]` dan `iloc[20:]` agar urutan waktu utuh.',
                en: '`.rolling(3).mean()` computes Moving Average; `.shift(1)` creates lag features; `iloc` slicing preserves temporal order.'
              },
              output: `Test MAE (Bulan 21-24): 11.45`,
              commonErrors: {
                id: 'Menggunakan `train_test_split(..., shuffle=True)` pada data deret waktu adalah kesalahan paling umum yang merusak validitas evaluasi.',
                en: 'Random shuffling (`train_test_split` default) leaks future patterns into training.'
              }
            },
            exercise: {
              prompt: {
                id: 'Muat `timeseries_sales.csv`, buat kolom `Lag_1 = df["Sales"].shift(1)` dan `Growth = df["Sales"] - df["Lag_1"]`, lalu cetak 5 baris pertama.',
                en: 'Load `timeseries_sales.csv`, create `Lag_1` and month-over-month `Growth`, and print the first 5 rows.'
              },
              starterCode: `import pandas as pd\ndf = pd.read_csv('timeseries_sales.csv')\n# TODO: Buat Lag_1 dan Growth\n`,
              solutionCode: `import pandas as pd\ndf = pd.read_csv('timeseries_sales.csv')\ndf['Lag_1'] = df['Sales'].shift(1)\ndf['Growth'] = df['Sales'] - df['Lag_1']\nprint(df.head())`
            },
            quiz: [
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Saat mengevaluasi model Time Series, data sebaiknya diacak (`shuffle=True`) sebelum split agar sebaran bulan merata.', en: 'True or False: Time-series datasets should be randomly shuffled before splitting so months distribute evenly.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah fatal! Mengacak deret waktu menyebabkan kebocoran data masa depan ke masa lalu (Look-ahead Bias).',
                  en: 'False! Shuffling causes look-ahead data leakage from future timestamps into training.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Lonjakan penjualan ritel yang berulang konsisten setiap bulan Desember termasuk komponen...', en: 'Consistent sales spikes repeating every December belong to which Time Series component?' },
                options: ['Noise', 'Seasonality (Musiman)', 'Variance', 'Outlier acak'],
                correctIndex: 1,
                explanation: {
                  id: 'Pola siklik yang berulang pada periode kalender tetap adalah Seasonality.',
                  en: 'Periodic calendar-bound cycles represent Seasonality.'
                }
              }
            ],
            application: {
              id: 'Perencanaan stok gudang ritel, prediksi trafik server cloud, dan estimasi beban listrik.',
              en: 'Inventory demand planning, cloud traffic scaling, and energy load forecasting.'
            },
            summary: {
              id: 'Urai deret waktu ke Trend + Seasonality, manfaatkan Lag & Rolling features, dan wajib lakukan pemisahan waktu secara kronologis.',
              en: 'Decompose sequences into Trend + Seasonality, engineer Lags/Rolling stats, and split strictly chronologically.'
            },
            glossary: [
              { term: 'Seasonality', def: { id: 'Pola naik-turun yang berulang secara teratur dalam periode waktu tertentu.', en: 'Predictable repeating periodic variations in a time series.' } }
            ]
          },
          {
            id: 'm15-l2',
            title: {
              id: 'Neural Network, Fungsi Aktivasi & Intuisi Backpropagation',
              en: 'Neural Networks, Activation Functions & Backpropagation Intuition'
            },
            durationMin: 30,
            difficulty: 'Advanced',
            prerequisites: { id: 'M06 & M09', en: 'M06 & M09' },
            objectives: {
              id: [
                'Memahami anatomi Neuron (Perceptron), Hidden Layer (MLP), dan mengapa Fungsi Aktivasi non-linier (ReLU, Sigmoid) wajib ada.',
                'Memahami bagaimana Forward Pass, Loss, dan Backpropagation (Chain Rule) melatih jaringan saraf.'
              ],
              en: [
                'Understand Perceptrons, Multi-Layer Perceptrons (MLP), and why non-linear activations (ReLU, Sigmoid) are essential.',
                'Grasp Forward Pass, Loss computation, and Backpropagation weight updates.'
              ]
            },
            problem: {
              id: 'Untuk data gambar, suara, atau teks (atau pola non-linier sangat kompleks), merekayasa fitur secara manual hampir mustahil. Deep Learning menyusun banyak lapisan neuron yang otomatis belajar mengekstrak fitur dari data mentah!',
              en: 'Hand-crafting features for images, audio, or text is impractical. Deep Learning stacks neural layers that automatically learn hierarchical representations.'
            },
            concept: {
              id: '* **Perceptron (1 Neuron):** Menghitung $z = (w_1 x_1 + w_2 x_2 + \\dots) + b$, lalu melewatinya ke **Fungsi Aktivasi**.\n* **Mengapa Aktivasi Non-Linier (ReLU/Sigmoid) Wajib:** Tanpa fungsi non-linier, tumpukan 100 layer hanyalah perkalian matriks linier yang setara dengan 1 layer Regresi Linier!\n  - **ReLU:** $\\max(0, z)$ — sangat cepat, mencegah masalah *vanishing gradient* di hidden layer.\n  - **Sigmoid:** Memetakan output ke $(0, 1)$ untuk probabilitas klasifikasi biner.\n* **Forward Pass vs Backpropagation:**\n  1. **Forward Pass:** Data mengalir maju dari Input $\\rightarrow$ Hidden Layers $\\rightarrow$ Output prediksi $\\hat{y}$.\n  2. **Loss:** Hitung seberapa meleset $\\hat{y}$ vs $y$ asli.\n  3. **Backpropagation:** Memakai aturan rantai kalkulus (**Chain Rule**) mengalirkan gradien kesalahan mundur dari layer belakang ke depan untuk memperbarui seluruh bobot dengan Gradient Descent.',
              en: '* **Neuron:** $z = Xw + b$ followed by a non-linear **Activation**.\n* **Why Activations Matter:** Without non-linearity (like **ReLU** $\\max(0, z)$), stacked linear layers collapse into a single linear equation.\n* **Training Loop:** Forward Pass computes prediction $\\hat{y}$; Loss quantifies error; **Backpropagation** applies the calculus Chain Rule backward to update weights via Gradient Descent.'
            },
            math: {
              id: `
**1. Persamaan 1 Neuron + ReLU:**
$$z = \\sum w_i x_i + b, \\qquad a = \\text{ReLU}(z) = \\max(0, z)$$
*Contoh Manual:* $x=[2, 3],\\; w=[0.5, -1.0],\\; b=1.0$:
$$z = (2 \\times 0.5) + (3 \\times -1.0) + 1.0 = 1.0 - 3.0 + 1.0 = -1.0$$
$$a = \\text{ReLU}(-1.0) = \\max(0, -1.0) = \\mathbf{0.0}$$

**2. Update Bobot Backpropagation:**
$$W_{\\text{baru}} = W_{\\text{lama}} - \\alpha \\cdot \\frac{\\partial \\text{Loss}}{\\partial W}$$
              `,
              en: `
**Neuron + ReLU:** $z = \\sum w_i x_i + b$, $a = \\max(0, z)$. **Backprop Update:** $W \\leftarrow W - \\alpha \\frac{\\partial \\text{Loss}}{\\partial W}$.
              `
            },
            simulatorId: 'perceptron',
            python: {
              code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
import pandas as pd

# Membangun Neural Network (MLP) langsung di browser dengan Scikit-Learn!
df = pd.read_csv('churn.csv')
X = df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']]
y = df['Churn']

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)
sc = StandardScaler()
X_tr_sc, X_te_sc = sc.fit_transform(X_tr), sc.transform(X_te)

# 2 Hidden Layers: 16 neuron & 8 neuron dengan aktivasi ReLU
mlp = MLPClassifier(hidden_layer_sizes=(16, 8), activation='relu', max_iter=400, random_state=42)
mlp.fit(X_tr_sc, y_tr)

print("MLP Test Accuracy:", round(mlp.score(X_te_sc, y_te), 3))

# Plot kurva penurunan Loss selama proses Backpropagation!
plt.figure(figsize=(6, 3.5))
plt.plot(mlp.loss_curve_, color='#2563eb', linewidth=2)
plt.title('Kurva Penurunan Loss (Backpropagation Training)')
plt.xlabel('Epoch (Iterasi)')
plt.ylabel('Log Loss')
plt.show()`,
              lineNotes: {
                id: '`MLPClassifier(hidden_layer_sizes=(16, 8), activation="relu")` melatih Neural Network 2 hidden layer di Scikit-Learn. `mlp.loss_curve_` memperlihatkan error turun tiap epoch.',
                en: '`MLPClassifier` trains a 2-hidden-layer ReLU Neural Network directly in Python; `loss_curve_` plots error decay across epochs.'
              },
              output: `MLP Test Accuracy: 1.0\n(Grafik menunjukkan kurva Log Loss turun mulus dari ~0.7 mendekati ~0.05)`,
              commonErrors: {
                id: 'Lupa memakai `StandardScaler` sebelum melatih Neural Network menyebabkan gradient meledak atau macet sehingga Loss tidak turun (`ConvergenceWarning`).',
                en: 'Omitting `StandardScaler` before `MLPClassifier` stalls gradient descent and triggers convergence warnings.'
              }
            },
            exercise: {
              prompt: {
                id: 'Ubah `activation="relu"` pada `MLPClassifier` menjadi `"tanh"` atau `"logistic"`, lalu bandingkan kurva `loss_curve_` dan akurasi akhirnya pada `churn.csv`.',
                en: 'Test `MLPClassifier` with `activation="tanh"` on scaled `churn.csv` and print final loss and accuracy.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv('churn.csv')\n# TODO: Latih MLPClassifier dengan activation='tanh'\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv('churn.csv')\nX = StandardScaler().fit_transform(df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']])\ny = df['Churn']\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)\nmlp = MLPClassifier(hidden_layer_sizes=(12, 6), activation='tanh', max_iter=400, random_state=42).fit(X_tr, y_tr)\nprint("Final Loss:", round(mlp.loss_, 4), "| Test Acc:", round(mlp.score(X_te, y_te), 3))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Apa output dari fungsi aktivasi ReLU jika menerima nilai input $z = -4.5$?', en: 'What does the ReLU activation function output for $z = -4.5$?' },
                options: ['-4.5', '0.0', '4.5', '0.5'],
                correctIndex: 1,
                explanation: {
                  id: 'ReLU didefinisikan sebagai $\\max(0, z)$, sehingga semua nilai negatif dipotong menjadi `0.0`.',
                  en: 'ReLU($z$) = $\\max(0, z)$, so negative inputs become `0.0`.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Mengapa Deep Neural Network membutuhkan fungsi aktivasi non-linier di antar-layernya?', en: 'Why do Deep Neural Networks require non-linear activation functions between layers?' },
                options: [
                  'Agar kode berjalan lebih lambat',
                  'Tanpa non-linearitas, tumpukan banyak layer secara matematis menyusut menjadi 1 model linier biasa',
                  'Karena Python tidak bisa mengalikan matriks tanpa ReLU',
                  'Untuk menghapus nilai NaN'
                ],
                correctIndex: 1,
                explanation: {
                  id: 'Komposisi fungsi linier ($W_2(W_1 X)$) tetap menghasilkan fungsi linier. Non-linearitas (ReLU/Sigmoid) memungkinkan jaringan belajar pola kurva kompleks.',
                  en: 'Compositions of linear layers stay linear; non-linear activations unlock universal non-linear approximation.'
                }
              }
            ],
            application: {
              id: 'Pengenalan gambar (CNN), pemrosesan bahasa alami/LLM (Transformer), dan pengenalan suara.',
              en: 'Computer vision (CNNs), NLP/LLMs (Transformers), and speech recognition.'
            },
            summary: {
              id: 'Neural Network menyusun neuron berbobot + aktivasi non-linier (ReLU) dalam layer bertingkat, belajar meminimalkan Loss lewat Backpropagation & Gradient Descent.',
              en: 'Neural Networks stack weighted neurons + non-linear activations (ReLU) and learn via Backpropagation & Gradient Descent.'
            },
            glossary: [
              { term: 'Backpropagation', def: { id: 'Algoritma menghitung gradien kesalahan dari output mundur ke setiap bobot layer menggunakan Chain Rule.', en: 'Reverse-mode gradient computation propagating loss errors back to every weight.' } }
            ]
          }
        ]
      },

      {
        id: 'm16',
        code: 'M16',
        title: { id: 'Proyek End-to-End Data Science', en: 'End-to-End Data Science Project' },
        difficulty: 'Advanced',
        durationMin: 40,
        prerequisites: { id: 'Seluruh Fase 01–07', en: 'All Phases 01–07' },
        objectives: {
          id: [
            'Menyatukan seluruh alur: Problem Definition, EDA, Cleaning, Feature Engineering, Pipeline, Modeling, Evaluation, dan Interpretasi.',
            'Membandingkan beberapa model secara adil dalam Scikit-Learn Pipeline bebas Data Leakage.'
          ],
          en: [
            'Integrate the full lifecycle: Problem Definition, EDA, Cleaning, Feature Engineering, Pipelines, Benchmarking, and Interpretation.',
            'Compare multiple models cleanly inside a leak-free Scikit-Learn Pipeline.'
          ]
        },
        lessons: [
          {
            id: 'm16-l1',
            title: {
              id: 'Arsitektur Pipeline Produksi: Dari Data Mentah Hingga Keputusan Bisnis',
              en: 'End-to-End ML Workflow: From Raw Data to Business Decisions'
            },
            durationMin: 40,
            difficulty: 'Advanced',
            prerequisites: { id: 'M01–M15', en: 'M01–M15' },
            objectives: {
              id: [
                'Merangkai `ColumnTransformer` + `Pipeline` untuk memproses kolom numerik dan kategorikal secara otomatis.',
                'Mengevaluasi dan memilih model pemenang dengan metrik yang sesuai tujuan bisnis.'
              ],
              en: [
                'Assemble `ColumnTransformer` + `Pipeline` for clean numeric and categorical preprocessing.',
                'Benchmark competing models and translate metrics into business recommendations.'
              ]
            },
            problem: {
              id: 'Di proyek nyata, kode notebook yang berantakan sering gagal saat diuji pada data baru karena urutan imputasi, scaling, dan encoding tidak tersimpan dalam satu alur. `Pipeline` membungkus seluruh langkah menjadi 1 objek yang rapi dan aman dari Data Leakage.',
              en: 'Ad-hoc notebooks often break on new production data when imputation, scaling, and encoding aren’t bundled. `Pipeline` unifies every step into one reproducible, leak-free object.'
            },
            concept: {
              id: '**8 Tahap Proyek End-to-End:**\n1. **Problem Definition:** Tentukan target (Regresi/Klasifikasi) dan metrik bisnis (misal: Recall untuk churn, RMSE untuk harga).\n2. **EDA:** Pahami distribusi, missingness, outlier, dan korelasi.\n3. **Split:** Pisahkan data Train/Test sebelum menyentuh preprocessing apa pun.\n4. **Cleaning & Preprocessing (`ColumnTransformer`):** Jalur numerik (`SimpleImputer` + `StandardScaler`) & jalur kategorikal (`SimpleImputer` + `OneHotEncoder`).\n5. **Feature Engineering:** Tambahkan fitur rasio atau interaksi domain.\n6. **Model Training & CV:** Uji minimal 3 keluarga model (Linear/Logistic, Random Forest, Gradient Boosting) via Cross-Validation.\n7. **Evaluation:** Evaluasi model pemenang tepat sekali pada holdout Test set.\n8. **Interpretation:** Terjemahkan Feature Importance menjadi rekomendasi bisnis yang bisa dijalankan tim.',
              en: '**8-Step Lifecycle:** Define problem & metric -> EDA -> Split -> ColumnTransformer Pipeline -> Feature Engineering -> Cross-Validated Benchmarking -> Holdout Evaluation -> Business Interpretation.'
            },
            math: {
              id: `
**Skor Komparasi Multi-Model (Trade-off):**
Selalu pertimbangkan **Performa vs Interpretabilitas vs Kecepatan**:
* **Logistic Regression:** Cepat & sangat mudah dijelaskan (koefisien jelas).
* **Random Forest / Gradient Boosting:** Akurasi non-linier tertinggi di data tabel, interpretasi lewat Feature Importance.
              `,
              en: `
**Model Selection Trade-off:** Balance Validation Metric vs Interpretability vs Latency.
              `
            },
            simulatorId: 'traintest',
            python: {
              code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier

# 1. Load & Feature Engineering sederhana
df = pd.read_csv('titanic.csv')
df['FamilySize'] = df['SibSp'] + 1

num_features = ['Age', 'Fare', 'FamilySize']
cat_features = ['Sex', 'Pclass', 'Embarked']

X = df[num_features + cat_features]
y = df['Survived']

# 2. Split sebelum preprocessing
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

# 3. ColumnTransformer (Alur Terpisah Numerik & Kategorikal)
preprocessor = ColumnTransformer([
    ('num', Pipeline([('imp', SimpleImputer(strategy='median')), ('sc', StandardScaler())]), num_features),
    ('cat', Pipeline([('imp', SimpleImputer(strategy='most_frequent')), ('ohe', OneHotEncoder(handle_unknown='ignore'))]), cat_features)
])

# 4. Benchmark 3 Algoritma via 4-Fold Cross Validation
candidates = {
    'LogisticReg': LogisticRegression(max_iter=500),
    'RandomForest': RandomForestClassifier(n_estimators=60, max_depth=3, random_state=42),
    'GradBoosting': GradientBoostingClassifier(n_estimators=50, learning_rate=0.1, random_state=42)
}

results = {}
for name, clf in candidates.items():
    full_pipe = Pipeline([('prep', preprocessor), ('model', clf)])
    cv = cross_val_score(full_pipe, X_tr, y_tr, cv=4, scoring='accuracy')
    results[name] = cv.mean()
    print(f"{name:13s} | 4-Fold CV Acc: {cv.mean()*100:.1f}%")

# 5. Evaluasi Model Pemenang di Test Set
best_pipe = Pipeline([('prep', preprocessor), ('model', candidates['RandomForest'])]).fit(X_tr, y_tr)
print("\\nFinal Holdout Test Accuracy:", round(best_pipe.score(X_te, y_te)*100, 1), "%")

pd.Series(results).plot(kind='bar', color=['#2563eb', '#10b981', '#0f172a'], figsize=(5.5, 3))
plt.ylim(0, 1)
plt.title('Perbandingan CV Accuracy End-to-End Pipeline')
plt.tight_layout()
plt.show()`,
              lineNotes: {
                id: 'Seluruh alur dari imputasi missing values, scaling, encoding, hingga model berada dalam satu objek `full_pipe`—sehingga `cross_val_score` bebas Data Leakage 100%.',
                en: 'Encapsulating imputation, scaling, encoding, and model inside `Pipeline` guarantees 100% leak-free Cross-Validation.'
              },
              output: `LogisticReg   | 4-Fold CV Acc: 81.7%\nRandomForest  | 4-Fold CV Acc: 86.7%\nGradBoosting  | 4-Fold CV Acc: 81.7%\n\nFinal Holdout Test Accuracy: 87.5 %`,
              commonErrors: {
                id: 'Melakukan `SimpleImputer` atau `StandardScaler` di luar Pipeline sebelum `cross_val_score` akan membocorkan data antar lipatan CV.',
                en: 'Running preprocessing outside the Pipeline before `cross_val_score` leaks statistics across CV folds.'
              }
            },
            exercise: {
              prompt: {
                id: 'Buka tab **Projects** di menu navigasi utama dan kerjakan **Project 7 (End-to-End Machine Learning Pipeline Project)** menggunakan dataset nyata, atau ubah `candidates` di atas untuk menguji `scoring="f1"`.',
                en: 'Modify the `candidates` benchmark above to evaluate `scoring="f1"` and compare which model wins on F1-Score.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\ndf = pd.read_csv('titanic.csv')\n# TODO: Jalankan pipeline dengan scoring='f1'\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\ndf = pd.read_csv('titanic.csv')\nnum_c, cat_c = ['Age', 'Fare'], ['Sex', 'Pclass']\nprep = ColumnTransformer([\n    ('num', Pipeline([('imp', SimpleImputer(strategy='median')), ('sc', StandardScaler())]), num_c),\n    ('cat', OneHotEncoder(handle_unknown='ignore'), cat_c)\n])\npipe = Pipeline([('prep', prep), ('clf', LogisticRegression())])\nprint("4-Fold F1:", cross_val_score(pipe, df[num_c + cat_c], df['Survived'], cv=4, scoring='f1').mean().round(3))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Mengapa kita membungkus Imputer, Scaler, dan Classifier ke dalam `sklearn.pipeline.Pipeline`?', en: 'Why wrap Imputer, Scaler, and Classifier inside `sklearn.pipeline.Pipeline`?' },
                options: [
                  'Untuk membuat grafik otomatis',
                  'Mencegah Data Leakage saat Cross-Validation dan memastikan transformasi konsisten pada data baru',
                  'Agar bisa berjalan tanpa Python',
                  'Untuk menghapus kolom teks'
                ],
                correctIndex: 1,
                explanation: {
                  id: 'Pipeline memastikan setiap fold CV hanya melakukan `.fit()` di lipatan latih dan menyimpan aturan transformasi yang sama untuk produksi.',
                  en: 'Pipelines prevent leakage during CV and guarantee identical preprocessing at inference time.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Tahap terakhir proyek Data Science berhenti ketika angka akurasi dicetak di terminal.', en: 'True or False: A Data Science project ends as soon as test accuracy is printed.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Kita harus menerjemahkan temuan model, Feature Importance, dan keterbatasannya menjadi keputusan bisnis yang dapat ditindaklanjuti.',
                  en: 'False! Models must be interpreted and translated into actionable business recommendations.'
                }
              }
            ],
            application: {
              id: 'Arsitektur standar di tim Data Science profesional saat membawa eksperimen notebook ke sistem produksi.',
              en: 'Standard production architecture transitioning notebooks into deployable ML services.'
            },
            summary: {
              id: 'Gabungkan EDA, Feature Engineering, ColumnTransformer + Pipeline, Cross-Validation, evaluasi Holdout, dan interpretasi bisnis dalam satu siklus terstruktur.',
              en: 'Unite EDA, Feature Engineering, Pipelines, Cross-Validation, Holdout evaluation, and business interpretation into one workflow.'
            },
            glossary: [
              { term: 'ColumnTransformer', def: { id: 'Alat Scikit-Learn untuk menerapkan pipeline preprocessing berbeda pada kolom numerik dan kategorikal sekaligus.', en: 'Scikit-Learn utility applying separate pipelines to numeric and categorical column subsets.' } }
            ]
          }
        ]
      }
    ]
  });
})();
