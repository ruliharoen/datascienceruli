/**
 * PHASE 05 — SUPERVISED MACHINE LEARNING
 * M09: Regression Algorithms
 * M10: Classification Algorithms
 * M11: Model Evaluation and Optimization
 */
(function () {
  DS_CURRICULUM.registerPhase({
    id: 'phase-05',
    number: 5,
    title: { id: 'Fase 05 — Supervised Machine Learning', en: 'Phase 05 — Supervised Machine Learning' },
    subtitle: {
      id: 'Membangun model Regresi & Klasifikasi, memahami batas keputusan, serta menguasai metrik evaluasi, Cross-Validation, dan Regularisasi.',
      en: 'Build Regression and Classification models, visualize decision boundaries, and master evaluation metrics, Cross-Validation, and Regularization.'
    },
    modules: [
      {
        id: 'm09',
        code: 'M09',
        title: { id: 'Algoritma Regresi', en: 'Regression Algorithms' },
        difficulty: 'Intermediate',
        durationMin: 55,
        prerequisites: { id: 'M07 & M08 Data Preparation', en: 'M07 & M08 Data Preparation' },
        objectives: {
          id: [
            'Membangun Simple & Multiple Linear Regression serta Polynomial Regression.',
            'Memahami fungsi Loss (MSE), intuisi Gradient Descent, serta Ridge (L2) vs Lasso (L1) Regression.'
          ],
          en: [
            'Implement Simple, Multiple, and Polynomial Regression.',
            'Understand MSE Loss, Gradient Descent optimization, and Ridge (L2) vs Lasso (L1) regularization.'
          ]
        },
        lessons: [
          {
            id: 'm09-l1',
            title: {
              id: 'Simple & Multiple Linear Regression, Loss Function & Gradient Descent',
              en: 'Simple & Multiple Linear Regression, Loss Function & Gradient Descent'
            },
            durationMin: 25,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M07', en: 'M07' },
            objectives: {
              id: [
                'Memahami cara kerja Linear Regression mencari garis/bidang terbaik.',
                'Menginterpretasikan koefisien $w$ dan intercept $b$, serta cara Gradient Descent menurunkan MSE.'
              ],
              en: [
                'Understand how Linear Regression fits lines/hyperplanes by minimizing MSE.',
                'Interpret weights $w$, bias $b$, and Gradient Descent step updates.'
              ]
            },
            problem: {
              id: 'Memprediksi angka kontinu—misal harga properti, permintaan stok mingguan, atau tagihan listrik—berdasarkan satu atau beberapa variabel input.',
              en: 'Predict continuous target quantities—house prices, inventory demand, or energy bills—from one or multiple numeric features.'
            },
            concept: {
              id: '**1. Masalah yang Dipecahkan:** Memetakan hubungan linier antara fitur $X$ dan target angka kontinu $y$.\n**2. Mengapa Dibutuhkan:** Cepat, transparan (koefisien langsung menunjukkan dampak tiap fitur), dan menjadi baseline pertama di proyek regresi.\n**3. Cara Kerja:** Mencari bobot $\\mathbf{w}$ dan bias $b$ agar jumlah kuadrat error (MSE) antara nilai asli $y$ dan prediksi $\\hat{y}$ sekecil mungkin.\n**4. Gradient Descent:** Jika fitur sangat banyak, algoritma optimasi berulang menggeser $\\mathbf{w}$ berlawanan arah kemiringan (gradient) Loss sebesar Learning Rate $\\alpha$.\n**5. Kapan Dipakai & Keterbatasan:** Cocok jika pola cenderung linier dan fitur ter-scale rapi. Keterbatasan: sensitif terhadap outlier ekstrem dan gagal menangkap pola melengkung kecuali ditambah fitur polinomial.\n**6. Kesalahpahaman Umum:** Linear Regression tidak otomatis membutuhkan fitur X berdistribusi normal—yang diasumsikan normal adalah **error (residual)** untuk inferensi P-value!',
              en: '**1. Problem:** Continuous target estimation.\n**2. Why needed:** Fast, interpretable baseline.\n**3. Mechanism:** Fits $\\hat{y}=X\\mathbf{w}+b$ minimizing MSE via OLS or iterative Gradient Descent.\n**4. Assumptions & Limits:** Captures linear trends; sensitive to extreme outliers and collinearity.\n**5. Misconception:** Linear Regression does NOT require X to be normal—normality applies to residuals for classical hypothesis tests.'
            },
            math: {
              id: `
**Model Prediksi:**
$$\\hat{y} = w_1 x_1 + w_2 x_2 + b$$

**Loss Function (Mean Squared Error):**
$$MSE = \\frac{1}{N} \\sum_{i=1}^{N} (y_i - \\hat{y}_i)^2$$

**Aturan Update Gradient Descent:**
$$w_{\\text{baru}} = w_{\\text{lama}} - \\alpha \\cdot \\frac{\\partial MSE}{\\partial w}$$

**Contoh Hitungan Manual:**
Misal $\\hat{y} = 5x + 100$. Untuk rumah $x = 80\\text{ m}^2$, harga asli $y = 510$:
* Prediksi: $\\hat{y} = (5 \\times 80) + 100 = 500$
* Error kuadrat: $(510 - 500)^2 = 10^2 = \\mathbf{100}$
              `,
              en: `
**Prediction:** $\\hat{y} = w_1 x_1 + w_2 x_2 + b$ | **Loss:** $MSE = \\frac{1}{N}\\sum (y_i - \\hat{y}_i)^2$ | **Gradient Step:** $w \\leftarrow w - \\alpha \\frac{\\partial MSE}{\\partial w}$.
              `
            },
            simulatorId: 'linear-regression',
            python: {
              code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

df = pd.read_csv('house_prices.csv')
X = df[['Area_m2', 'Bedrooms', 'Distance_km']]
y = df['Price_Million']

model = LinearRegression()
model.fit(X, y)

print(f"Intercept (b): {model.intercept_:.2f}")
for col, coef in zip(X.columns, model.coef_):
    print(f"Bobot {col:12s}: {coef:+.2f} (dampak per +1 satuan)")

# Prediksi rumah baru: 120 m2, 4 kamar, jarak 5 km
sample = pd.DataFrame([[120, 4, 5]], columns=X.columns)
print("\\nPrediksi Harga:", round(model.predict(sample)[0], 1), "Juta")`,
              lineNotes: {
                id: '`.coef_` menyimpan bobot $w$ untuk masing-masing fitur. Nilai positif (+Area) menaikkan harga, sedangkan nilai negatif (-Distance) menurunkan harga tiap 1 km lebih jauh.',
                en: '`.coef_` inspects learned feature weights: positive slopes raise price; negative slopes decrease price per unit distance.'
              },
              output: `Intercept (b): 215.42\nBobot Area_m2     : +6.71 (dampak per +1 satuan)\nBobot Bedrooms    : +24.85 (dampak per +1 satuan)\nBobot Distance_km : -14.12 (dampak per +1 satuan)\n\nPrediksi Harga: 1049.4 Juta`,
              commonErrors: {
                id: '`ValueError: Expected 2D array, got 1D array`: Fitur `X` di Scikit-Learn harus selalu 2D (`df[["Area_m2"]]` dengan kurung siku ganda, bukan `df["Area_m2"]`).',
                en: 'Passing 1D `df["col"]` instead of 2D `df[["col"]]` triggers `Expected 2D array`.'
              }
            },
            exercise: {
              prompt: {
                id: 'Latih `LinearRegression` pada `house_prices.csv` hanya dengan 1 fitur `Area_m2`, lalu cetak slope, intercept, dan prediksi untuk luas `150 m2`.',
                en: 'Fit single-feature `LinearRegression` using `Area_m2` on `house_prices.csv` and predict for `150 m2`.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.linear_model import LinearRegression\ndf = pd.read_csv('house_prices.csv')\n# TODO: Fit LinearRegression dengan X = df[['Area_m2']] dan prediksi [[150]]\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.linear_model import LinearRegression\ndf = pd.read_csv('house_prices.csv')\nmodel = LinearRegression().fit(df[['Area_m2']], df['Price_Million'])\nprint("Slope:", model.coef_[0].round(2), "| Intercept:", model.intercept_.round(2))\nprint("Prediksi 150m2:", model.predict([[150]])[0].round(1))`
            },
            quiz: [
              {
                type: 'interpretation',
                question: { id: 'Jika bobot `Distance_km` dalam Multiple Linear Regression adalah `-14.1`, bagaimana interpretasinya?', en: 'If the weight for `Distance_km` is `-14.1`, how is it interpreted?' },
                options: [
                  'Setiap tambahan 1 km jarak ke pusat kota, harga turun ~14.1 juta (fitur lain konstan)',
                  'Model salah hitung karena bobot tidak boleh negatif',
                  'Harga rumah pasti minus 14.1 juta',
                  'Jarak tidak berpengaruh pada harga'
                ],
                correctIndex: 0,
                explanation: {
                  id: 'Koefisien regresi menunjukkan perubahan prediksi y tiap kenaikan +1 unit fitur tersebut, dengan asumsi fitur lainnya tetap.',
                  en: 'Regression coefficients represent marginal change in target per +1 unit increase in that feature, holding others constant.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Apa peran Learning Rate ($\\alpha$) pada Gradient Descent?', en: 'What is the role of Learning Rate ($\\alpha$) in Gradient Descent?' },
                options: [
                  'Menentukan jumlah pohon',
                  'Mengontrol besarnya langkah pembaruan bobot setiap iterasi',
                  'Menghapus outlier secara otomatis',
                  'Mengubah regresi menjadi klasifikasi'
                ],
                correctIndex: 1,
                explanation: {
                  id: 'Learning Rate mengatur seberapa besar langkah turun mengikuti gradien: terlalu kecil = lambat, terlalu besar = meleset (diverge).',
                  en: 'Learning Rate scales the weight step along the negative gradient.'
                }
              }
            ],
            application: {
              id: 'Estimasi nilai properti otomatis, prediksi gaji berbasis pengalaman, dan peramalan biaya operasional.',
              en: 'Automated property valuation, compensation modeling, and operational cost forecasting.'
            },
            summary: {
              id: 'Linear Regression meminimalkan MSE untuk menemukan bobot terbaik. Koefisien langsung mengukur arah dan kekuatan pengaruh tiap fitur.',
              en: 'Linear Regression minimizes MSE to estimate interpretable feature weights for continuous targets.'
            },
            glossary: [
              { term: 'Gradient Descent', def: { id: 'Algoritma optimasi iteratif yang menggeser bobot ke arah turunan negatif Loss.', en: 'Iterative optimizer stepping weights opposite the loss gradient.' } }
            ]
          },
          {
            id: 'm09-l2',
            title: {
              id: 'Polynomial Regression, Ridge (L2) & Lasso (L1) Regression',
              en: 'Polynomial Regression, Ridge (L2) & Lasso (L1) Regression'
            },
            durationMin: 30,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M09-L1', en: 'M09-L1' },
            objectives: {
              id: [
                'Menangkap kurva non-linier menggunakan `PolynomialFeatures`.',
                'Mencegah Overfitting pada regresi dengan penalti Ridge (L2) dan seleksi fitur otomatis Lasso (L1).'
              ],
              en: [
                'Fit non-linear curves using `PolynomialFeatures`.',
                'Prevent overfitting using Ridge (L2) shrinkage and Lasso (L1) sparse feature selection.'
              ]
            },
            problem: {
              id: 'Banyak hubungan di dunia nyata tidak lurus (contoh: produktivitas naik lalu turun jika lembur berlebihan, membentuk parabola!). Jika kita memakai polinomial derajat tinggi (misal $x^{10}$), kurva malah berbelok-belok ekstrem menghafal noise (Overfitting).',
              en: 'Real relationships often curve (e.g. diminishing returns). Adding high-degree polynomial terms fits curves, but risks severe overfitting unless regularized with Ridge or Lasso.'
            },
            concept: {
              id: '* **Polynomial Regression:** Membuat fitur kuadrat/pangkat baru ($x, x^2, x^3$) lalu tetap dilatih oleh LinearRegression biasa! Hati-hati: derajat terlalu tinggi menyebabkan overfitting.\n* **Ridge Regression (L2 Penalty):** Menambahkan hukuman sebesar $\\alpha \\sum w_j^2$ ke MSE. Menciutkan semua bobot agar tidak ada bobot ekstrem, sangat bagus saat fitur saling berkorelasi (multicollinearity).\n* **Lasso Regression (L1 Penalty):** Menambahkan hukuman $\\alpha \\sum |w_j|$. Keunikan Lasso: mampu menekan bobot fitur yang tidak berguna menjadi **tepat 0**, sehingga sekaligus melakukan **Feature Selection otomatis**!\n* **Catatan:** Selalu lakukan `StandardScaler` sebelum Ridge/Lasso agar hukuman penalti adil bagi semua fitur!',
              en: '* **Polynomial Regression:** Expands features ($x, x^2, \\dots$) to fit curves.\n* **Ridge (L2):** Adds $\\alpha \\sum w_j^2$ penalty, shrinking coefficients smoothly.\n* **Lasso (L1):** Adds $\\alpha \\sum |w_j|$ penalty, zeroing out weak weights for automatic feature selection.\n* Always scale features before Ridge/Lasso so penalties apply uniformly.'
            },
            math: {
              id: `
**Perbandingan Loss Function:**
* **Biasa (OLS):** $\\text{Loss} = MSE$
* **Ridge (L2):** $\\text{Loss} = MSE + \\alpha \\sum_{j=1}^{p} w_j^2$ *(hukum kuadrat bobot)*
* **Lasso (L1):** $\\text{Loss} = MSE + \\alpha \\sum_{j=1}^{p} |w_j|$ *(hukum absolut bobot $\\rightarrow$ bisa jadi 0)*

Semakin besar $\\alpha$, semakin kuat penaltinya (bobot makin kecil $\\rightarrow$ model makin sederhana $\\rightarrow$ mencegah Overfitting).
              `,
              en: `
**Ridge (L2):** $MSE + \\alpha \\sum w_j^2$ | **Lasso (L1):** $MSE + \\alpha \\sum |w_j|$ (drives weak weights to zero).
              `
            },
            simulatorId: 'overfitting',
            python: {
              code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.pipeline import make_pipeline

np.random.seed(42)
X = np.linspace(-3, 3, 25).reshape(-1, 1)
y = 2 * (X[:, 0] ** 2) + np.random.randn(25) * 1.5  # Pola parabola asli

# 1. Garis lurus (Underfit), Degree 2 (Pas), Degree 10 (Overfit), Degree 10 + Ridge (Stabil!)
m_lin = LinearRegression().fit(X, y)
m_poly2 = make_pipeline(PolynomialFeatures(2), LinearRegression()).fit(X, y)
m_poly10 = make_pipeline(PolynomialFeatures(10), StandardScaler(), LinearRegression()).fit(X, y)
m_ridge = make_pipeline(PolynomialFeatures(10), StandardScaler(), Ridge(alpha=5.0)).fit(X, y)

X_plot = np.linspace(-3, 3, 100).reshape(-1, 1)
plt.figure(figsize=(7, 4))
plt.scatter(X, y, color='#0f172a', label='Data Asli')
plt.plot(X_plot, m_lin.predict(X_plot), '--', label='Linear (Underfit)', color='#94a3b8')
plt.plot(X_plot, m_poly2.predict(X_plot), label='Degree 2 (Good Fit)', color='#10b981', linewidth=2.5)
plt.plot(X_plot, m_ridge.predict(X_plot), label='Degree 10 + Ridge', color='#2563eb', linewidth=2)
plt.legend()
plt.title('Polynomial & Ridge Regularization')
plt.show()`,
              lineNotes: {
                id: '`make_pipeline` merangkai `PolynomialFeatures` $\\rightarrow$ `StandardScaler` $\\rightarrow$ `Ridge` secara bersih agar skala fitur pangkat tinggi tidak meledak.',
                en: '`make_pipeline` chains polynomial expansion, scaling, and Ridge penalty cleanly.'
              },
              output: `(Plot menunjukkan garis lurus gagal mengikuti lengkungan, sedangkan Degree 2 & Degree 10 + Ridge membentuk kurva parabola mulus)`,
              commonErrors: {
                id: 'Memakai `Ridge(alpha=10000)` terlalu besar membuat seluruh bobot mendekati nol sehingga model berubah menjadi **Underfitting** (garis datar!).',
                en: 'Setting `alpha` too large over-penalizes weights and causes Underfitting.'
              }
            },
            exercise: {
              prompt: {
                id: 'Pada `house_prices.csv`, bandingkan bobot fitur antara `Ridge(alpha=10)` dan `Lasso(alpha=10)` setelah `StandardScaler`. Lihat apakah Lasso membuat ada bobot jadi `0.0`.',
                en: 'Compare feature weights of `Ridge(alpha=10)` vs `Lasso(alpha=10)` on scaled `house_prices.csv`.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge, Lasso\ndf = pd.read_csv('house_prices.csv')\nX = StandardScaler().fit_transform(df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']])\ny = df['Price_Million']\n# TODO: Fit Ridge(alpha=10) & Lasso(alpha=10) lalu print coef_\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge, Lasso\ndf = pd.read_csv('house_prices.csv')\ncols = ['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']\nX = StandardScaler().fit_transform(df[cols])\ny = df['Price_Million']\nprint("Ridge coef:", Ridge(alpha=10).fit(X, y).coef_.round(2))\nprint("Lasso coef:", Lasso(alpha=10).fit(X, y).coef_.round(2))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Algoritma regularisasi mana yang dapat memaksa bobot fitur tidak penting menjadi tepat `0` (Feature Selection otomatis)?', en: 'Which regularized model can shrink irrelevant feature weights to exact zero?' },
                options: ['Ordinary Least Squares', 'Ridge Regression (L2)', 'Lasso Regression (L1)', 'Polynomial Degree 2'],
                correctIndex: 2,
                explanation: {
                  id: 'Penalti L1 (Lasso) berbentuk sudut tajam (diamond) di sumbu nol sehingga mendorong koefisien fitur lemah menjadi tepat 0.',
                  en: 'L1 penalty (Lasso) induces sparsity, driving weak weights to exact 0.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Menaikkan `alpha` pada Ridge Regression membuat model lebih kompleks dan meningkatkan risiko Overfitting.', en: 'True or False: Increasing `alpha` in Ridge Regression makes the model more complex and prone to Overfitting.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Semakin besar `alpha`, semakin besar hukuman terhadap bobot, sehingga model menjadi lebih sederhana (mengurangi Overfitting).',
                  en: 'False! Larger `alpha` applies stronger shrinkage, simplifying the model and reducing variance.'
                }
              }
            ],
            application: {
              id: 'Memprediksi harga dengan ratusan fitur hasil One-Hot Encoding di mana banyak fitur jarang muncul (Lasso menyaring yang relevan).',
              en: 'High-dimensional pricing/marketing attribution where Lasso selects the top drivers.'
            },
            summary: {
              id: 'PolynomialFeatures memodelkan pola melengkung, sedangkan Ridge (L2) dan Lasso (L1) mengendalikan kompleksitas model agar tidak Overfitting.',
              en: 'Polynomial features capture non-linearity; Ridge (L2) and Lasso (L1) regularize weights to prevent overfitting.'
            },
            glossary: [
              { term: 'Regularization', def: { id: 'Penambahan penalti kompleksitas bobot ke fungsi Loss untuk mencegah Overfitting.', en: 'Penalizing large weights in the loss function to curb overfitting.' } }
            ]
          }
        ]
      },

      {
        id: 'm10',
        code: 'M10',
        title: { id: 'Algoritma Klasifikasi', en: 'Classification Algorithms' },
        difficulty: 'Intermediate',
        durationMin: 55,
        prerequisites: { id: 'M09 Regression Algorithms', en: 'M09 Regression Algorithms' },
        objectives: {
          id: [
            'Memahami Logistic Regression (Sigmoid & probabilitas) serta K-Nearest Neighbors (KNN).',
            'Memahami Decision Tree (Gini Impurity), Random Forest, serta batas keputusan (Decision Boundaries).'
          ],
          en: [
            'Master Logistic Regression (Sigmoid probabilities) and K-Nearest Neighbors (KNN).',
            'Understand Decision Trees (Gini), Random Forest voting, and classification boundaries.'
          ]
        },
        lessons: [
          {
            id: 'm10-l1',
            title: {
              id: 'Logistic Regression, Kurva Sigmoid & K-Nearest Neighbors (KNN)',
              en: 'Logistic Regression, Sigmoid & K-Nearest Neighbors (KNN)'
            },
            durationMin: 25,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M09', en: 'M09' },
            objectives: {
              id: [
                'Mengubah skor linier menjadi probabilitas $[0, 1]$ dengan Sigmoid.',
                'Memahami klasifikasi berbasis jarak tetangga terdekat (KNN) dan pentingnya scaling + pemilihan $K$.'
              ],
              en: [
                'Map linear scores to $[0, 1]$ probabilities via Sigmoid.',
                'Understand distance-based KNN classification, feature scaling, and tuning $K$.'
              ]
            },
            problem: {
              id: 'Banyak masalah bisnis tidak bertanya "berapa harganya?", melainkan "Ya atau Tidak?"—apakah nasabah akan gagal bayar, apakah email ini spam, atau apakah user akan churn?',
              en: 'Many business decisions are categorical Yes/No questions: will a customer churn, default on a loan, or click an ad?'
            },
            concept: {
              id: '**A. Logistic Regression:**\n* **Cara Kerja:** Menghitung kombinasi linier $z = X\\mathbf{w} + b$, lalu memasukkannya ke fungsi **Sigmoid** agar keluarannya berupa **probabilitas** antara 0.0 s/d 1.0 (bukan angka tak terbatas!). Dilatih dengan meminimalkan **Log Loss (Binary Cross-Entropy)**.\n* **Kapan Dipakai:** Baseline wajib untuk klasifikasi biner karena cepat, menghasilkan probabilitas terkalibrasi, dan mudah dijelaskan.\n* **Keterbatasan:** Hanya membentuk batas keputusan lurus (linier).\n\n**B. K-Nearest Neighbors (KNN):**\n* **Cara Kerja:** "Kamu mirip dengan $K$ tetangga terdekatmu." Saat ada data baru, KNN mencari $K$ titik terdekat (jarak Euclidean) di data latih lalu mengambil suara terbanyak.\n* **Kapan Dipakai & Keterbatasan:** Bisa membentuk batas keputusan non-linier yang fleksibel, **WAJIB pakai Feature Scaling**, dan lambat saat memprediksi jutaan baris karena tidak membangun rumus ringkas (lazy learner).',
              en: '**A. Logistic Regression:** Passes $z=X\\mathbf{w}+b$ through Sigmoid to yield calibrated probabilities, trained via Log Loss. Produces linear decision boundaries.\n**B. KNN:** Classifies a query by majority vote of its $K$ closest scaled neighbors. Flexible non-linear boundaries, but requires feature scaling and slows down on huge datasets.'
            },
            math: {
              id: `
**1. Fungsi Sigmoid ($\\sigma(z)$):**
$$\\sigma(z) = \\frac{1}{1 + e^{-z}}$$
* Jika $z = 0 \\Rightarrow \\sigma(0) = \\mathbf{0.50}$
* Jika $z = +2 \\Rightarrow \\sigma(2) = \\frac{1}{1 + e^{-2}} \\approx \\mathbf{0.88}$ (88% peluang Kelas 1!)

**2. Jarak Euclidean (KNN 2 Fitur):**
$$d = \\sqrt{(x_1 - x_1')^2 + (x_2 - x_2')^2}$$
              `,
              en: `
**Sigmoid:** $\\sigma(z) = \\frac{1}{1 + e^{-z}}$ | **Euclidean Distance:** $d = \\sqrt{\\sum (x_j - x_j')^2}$.
              `
            },
            simulatorId: 'logistic',
            python: {
              code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier

df = pd.read_csv('churn.csv')
X = df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']]
y = df['Churn']

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)
sc = StandardScaler()
X_tr_sc = sc.fit_transform(X_tr)
X_te_sc = sc.transform(X_te)

# 1. Logistic Regression + Probabilitas
logreg = LogisticRegression().fit(X_tr_sc, y_tr)
probs = logreg.predict_proba(X_te_sc)[:, 1]
print("LogReg Probabilitas Churn:", probs.round(2))
print("LogReg Accuracy:", round(logreg.score(X_te_sc, y_te), 2))

# 2. K-Nearest Neighbors (K=3)
knn = KNeighborsClassifier(n_neighbors=3).fit(X_tr_sc, y_tr)
print("KNN(K=3) Accuracy:", round(knn.score(X_te_sc, y_te), 2))`,
              lineNotes: {
                id: '`predict_proba(...)[:, 1]` mengambil kolom probabilitas kelas 1 (Churn). Kedua model menerima `X_tr_sc` yang sudah distandardisasi.',
                en: '`predict_proba(...)[:, 1]` extracts positive-class probabilities; both models train on standardized features.'
              },
              output: `LogReg Probabilitas Churn: [0.97 0.04 0.94 0.12 0.89 0.06]\nLogReg Accuracy: 1.0\nKNN(K=3) Accuracy: 1.0`,
              commonErrors: {
                id: 'Memilih $K=1$ pada KNN menyebabkan model menghafal noise (Overfitting ekstrem); memilih $K$ terlalu besar membuat batas terlalu kabur (Underfitting). Selain itu lupa scaling membuat fitur berangka besar mendominasi jarak.',
                en: '`K=1` overfits training noise; overly large `K` underfits. Forgetting scaling breaks KNN distances.'
              }
            },
            exercise: {
              prompt: {
                id: 'Uji `KNeighborsClassifier` dengan `n_neighbors=1`, `3`, dan `7` pada `churn.csv` (pakai `StandardScaler`), lalu cetak akurasi masing-masing di Test set.',
                en: 'Evaluate `KNeighborsClassifier` for `K = 1, 3, 7` on scaled `churn.csv` and print test accuracies.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\ndf = pd.read_csv('churn.csv')\n# TODO: Loop k in [1, 3, 7]\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\ndf = pd.read_csv('churn.csv')\nX = df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']]\ny = df['Churn']\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)\nsc = StandardScaler()\nX_tr, X_te = sc.fit_transform(X_tr), sc.transform(X_te)\nfor k in [1, 3, 7]:\n    acc = KNeighborsClassifier(n_neighbors=k).fit(X_tr, y_tr).score(X_te, y_te)\n    print(f"K={k} -> Test Accuracy: {acc:.2f}")`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Berapa output fungsi Sigmoid ketika input linier $z = 0$?', en: 'What is the Sigmoid output when $z = 0$?' },
                options: ['0.0', '0.5', '1.0', '-1.0'],
                correctIndex: 1,
                explanation: {
                  id: '$\\sigma(0) = \\frac{1}{1 + e^0} = \\frac{1}{1+1} = 0.5$.',
                  en: '$\\sigma(0) = 1 / (1 + 1) = 0.5$.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Logistic Regression adalah algoritma regresi untuk memprediksi harga rumah kontinu.', en: 'True or False: Logistic Regression is a regression algorithm for predicting continuous housing prices.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Meskipun namanya mengandung kata Regression, Logistic Regression adalah algoritma Klasifikasi berbasis probabilitas.',
                  en: 'False! Despite its name, Logistic Regression is a probability-based Classification algorithm.'
                }
              }
            ],
            application: {
              id: 'Credit scoring (probabilitas gagal bayar), filter spam, dan deteksi churn pelanggan.',
              en: 'Credit default probability scoring, spam filtering, and churn risk alerts.'
            },
            summary: {
              id: 'Logistic Regression menghasilkan probabilitas melalui kurva Sigmoid dengan batas linier; KNN mengklasifikasikan berdasar suara $K$ tetangga terdekat pada fitur terskala.',
              en: 'Logistic Regression outputs Sigmoid probabilities with linear boundaries; KNN votes across $K$ nearest scaled neighbors.'
            },
            glossary: [
              { term: 'Decision Boundary', def: { id: 'Garis atau permukaan imajiner yang memisahkan wilayah prediksi antar kelas.', en: 'Surface separating regions assigned to different predicted classes.' } }
            ]
          },
          {
            id: 'm10-l2',
            title: {
              id: 'Decision Tree, Random Forest & Batas Keputusan Non-Linier',
              en: 'Decision Trees, Random Forest & Non-Linear Boundaries'
            },
            durationMin: 30,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M10-L1', en: 'M10-L1' },
            objectives: {
              id: [
                'Memahami cara Decision Tree memecah data dengan Gini Impurity.',
                'Memahami bagaimana Random Forest menggabungkan banyak pohon untuk menghasilkan batas keputusan yang lebih stabil.'
              ],
              en: [
                'Understand Decision Tree splitting via Gini Impurity.',
                'Learn how Random Forests combine diverse trees to stabilize non-linear boundaries.'
              ]
            },
            problem: {
              id: 'Dalam dunia nyata, aturan bisnis jarang berbentuk satu garis lurus (misal: "jika Tenure < 10 DAN Ticket >= 2 -> Churn", atau "jika Usia < 15 -> Selamat"). Decision Tree dan Random Forest secara otomatis mempelajari aturan bercabang non-linier ini!',
              en: 'Real decision rules are rarely linear lines—they follow nested conditions (e.g., short tenure AND high tickets -> Churn). Decision Trees and Random Forests learn these rules naturally.'
            },
            concept: {
              id: '* **Decision Tree:** Membelah data berulang kali dengan pertanyaan `Fitur <= Threshold` yang paling menurunkan ketidaksamaan kelas (**Gini Impurity** atau **Entropy**).\n  - *Kelebihan:* Mudah dijelaskan ke manajemen, tidak butuh Feature Scaling, menangkap pola non-linier.\n  - *Kelemahan:* Satu pohon mudah menghafal noise (Overfitting) jika `max_depth` tidak dibatasi.\n* **Random Forest:** Melatih ratusan pohon pada sampel acak (**Bagging**) dan fitur acak di tiap cabang, lalu mengambil **Voting mayoritas**.\n  - *Hasil:* Batas keputusan menjadi jauh lebih halus dan generalisasinya sangat tinggi!',
              en: '* **Decision Tree:** Recursively splits features minimizing Gini Impurity. Interpretable and scale-invariant, but single trees easily overfit without depth limits.\n* **Random Forest:** Trains an ensemble of trees on bootstrap samples and random feature subsets, aggregating via majority vote for superior generalization.'
            },
            math: {
              id: `
**Rumus Gini Impurity:**
$$Gini = 1 - \\sum_{k} p_k^2$$
* **Node Murni (100% Churn):** $Gini = 1 - (1^2 + 0^2) = \\mathbf{0.0}$
* **Node Campuran (50% Churn, 50% Aman):** $Gini = 1 - (0.5^2 + 0.5^2) = 1 - 0.5 = \\mathbf{0.50}$

Pohon memilih pemisahan yang memaksimalkan **Information Gain** (penurunan rata-rata tertimbang Gini sebelum vs sesudah split).
              `,
              en: `
**Gini Impurity:** $1 - \\sum p_k^2$. Pure node = $0.0$; 50/50 split = $0.5$. Splits maximize Gini reduction.
              `
            },
            simulatorId: 'gini',
            python: {
              code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv('churn.csv')
X = df[['Tenure_Months', 'MonthlyCharge']]
y = df['Churn']

dt = DecisionTreeClassifier(max_depth=2, random_state=42).fit(X, y)
rf = RandomForestClassifier(n_estimators=50, max_depth=3, random_state=42).fit(X, y)

print("Aturan Pohon Keputusan (Decision Tree):\\n")
print(export_text(dt, feature_names=list(X.columns)))

# Visualisasi Batas Keputusan (Decision Boundary) 2D
xx, yy = np.meshgrid(np.linspace(0, 55, 80), np.linspace(45, 100, 80))
Z = rf.predict_proba(np.c_[xx.ravel(), yy.ravel()])[:, 1].reshape(xx.shape)

plt.figure(figsize=(6, 4))
plt.contourf(xx, yy, Z, alpha=0.35, cmap='coolwarm')
plt.scatter(X['Tenure_Months'], X['MonthlyCharge'], c=y, cmap='coolwarm', edgecolors='k', s=55)
plt.xlabel('Tenure (Months)')
plt.ylabel('Monthly Charge')
plt.title('Random Forest Probability Boundary (Churn)')
plt.show()`,
              lineNotes: {
                id: '`export_text` mencetak aturan IF-ELSE yang dipelajari pohon. `contourf` mewarnai peta probabilitas prediksi di seluruh area 2D (biru=aman, merah=berisiko churn).',
                en: '`export_text` prints learned rules; `contourf` visualizes predicted churn probability regions across the 2D grid.'
              },
              output: `|--- Tenure_Months <= 10.00\n|   |--- class: 1\n|--- Tenure_Months >  10.00\n|   |--- class: 0`,
              commonErrors: {
                id: 'Membiarkan `max_depth=None` pada dataset kecil/berisik menghasilkan pohon super dalam dengan 100% akurasi train tetapi buruk di test set.',
                en: 'Leaving `max_depth=None` on noisy datasets leads to deep trees that overfit training data.'
              }
            },
            exercise: {
              prompt: {
                id: 'Bandingkan akurasi `DecisionTreeClassifier(max_depth=2)` dan `RandomForestClassifier(n_estimators=50)` pada `titanic.csv` (fitur `Pclass, Sex_num, Fare`).',
                en: 'Compare `DecisionTreeClassifier(max_depth=2)` vs `RandomForestClassifier(n_estimators=50)` on `titanic.csv`.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\ndf = pd.read_csv('titanic.csv')\ndf['Sex_num'] = (df['Sex'] == 'female').astype(int)\n# TODO: Split X=['Pclass','Sex_num','Fare'], y='Survived', latih & bandingkan akurasi\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\ndf = pd.read_csv('titanic.csv')\ndf['Sex_num'] = (df['Sex'] == 'female').astype(int)\nX = df[['Pclass', 'Sex_num', 'Fare']]\ny = df['Survived']\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42)\nprint("Tree Acc:", round(DecisionTreeClassifier(max_depth=2, random_state=42).fit(X_tr, y_tr).score(X_te, y_te), 2))\nprint("RF   Acc:", round(RandomForestClassifier(n_estimators=50, random_state=42).fit(X_tr, y_tr).score(X_te, y_te), 2))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika sebuah simpul (node) pohon keputusan berisi 100% kelas Positif, berapa nilai Gini Impurity-nya?', en: 'What is the Gini Impurity of a pure node containing 100% Positive class?' },
                options: ['0.0', '0.25', '0.5', '1.0'],
                correctIndex: 0,
                explanation: {
                  id: 'Gini = $1 - (1^2 + 0^2) = 0.0$. Nilai 0 berarti cabang sudah murni sempurna.',
                  en: 'Gini $= 1 - 1^2 = 0.0$, indicating zero impurity.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Parameter mana yang paling efektif mencegah Decision Tree tunggal menjadi Overfitting?', en: 'Which hyperparameter directly prevents a single Decision Tree from growing too deep and overfitting?' },
                options: ['random_state', 'max_depth', 'n_jobs', 'verbose'],
                correctIndex: 1,
                explanation: {
                  id: 'Membatasi `max_depth` (kedalaman maksimum pohon) menghentikan pohon memecah noise detail.',
                  en: 'Capping `max_depth` prevents the tree from memorizing noisy training leaves.'
                }
              }
            ],
            application: {
              id: 'Sistem persetujuan kredit (aturan jelas), diagnosa triase medis, dan klasifikasi pelanggan ritel.',
              en: 'Transparent credit rule underwriting, medical triage, and retail classification.'
            },
            summary: {
              id: 'Decision Tree mempelajari aturan bercabang menggunakan Gini Impurity; Random Forest menggabungkan banyak pohon acak agar prediksi jauh lebih tangguh.',
              en: 'Decision Trees learn IF-ELSE splits minimizing Gini Impurity; Random Forests average many trees to beat overfitting.'
            },
            glossary: [
              { term: 'Gini Impurity', def: { id: 'Ukuran seberapa tercampurnya kelas dalam sebuah simpul pohon (0 = murni, 0.5 = campur 50:50).', en: 'Impurity score of a tree node (0 = pure, 0.5 = 50:50 binary mix).' } }
            ]
          }
        ]
      },

      {
        id: 'm11',
        code: 'M11',
        title: { id: 'Evaluasi Model & Optimasi', en: 'Model Evaluation & Optimization' },
        difficulty: 'Intermediate',
        durationMin: 55,
        prerequisites: { id: 'M09 & M10 Supervised ML', en: 'M09 & M10 Supervised ML' },
        objectives: {
          id: [
            'Menguasai metrik Regresi (MAE, MSE, RMSE, R²) dan Klasifikasi (Confusion Matrix, Precision, Recall, F1, ROC-AUC).',
            'Menerapkan K-Fold Cross-Validation, Hyperparameter Tuning, dan mendiagnosis Overfitting vs Underfitting.'
          ],
          en: [
            'Master Regression (MAE, MSE, RMSE, R²) and Classification (Confusion Matrix, Precision, Recall, F1, ROC-AUC) metrics.',
            'Apply K-Fold Cross-Validation, Hyperparameter Tuning, and Overfitting/Underfitting diagnostics.'
          ]
        },
        lessons: [
          {
            id: 'm11-l1',
            title: {
              id: 'Metrik Regresi (MAE, RMSE, R²) & Klasifikasi (Confusion Matrix, ROC-AUC)',
              en: 'Regression Metrics (MAE, RMSE, R²) & Classification (Confusion Matrix, ROC-AUC)'
            },
            durationMin: 30,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M09 & M10', en: 'M09 & M10' },
            objectives: {
              id: [
                'Memilih antara MAE, RMSE, dan R² sesuai sensitivitas bisnis terhadap error besar.',
                'Menggunakan Precision, Recall, F1-Score, dan ROC-AUC pada kasus data tidak seimbang (Imbalanced).'
              ],
              en: [
                'Choose between MAE, RMSE, and R² depending on large-error penalties.',
                'Evaluate imbalanced classifiers using Precision, Recall, F1-Score, and ROC-AUC.'
              ]
            },
            problem: {
              id: 'Mengandalkan "Accuracy 99%" pada deteksi penipuan kartu kredit di mana 99% transaksi normal adalah jebakan fatal: model yang menebak SEMUA NORMAL pun mendapat akurasi 99% padahal 0 penipu tertangkap!',
              en: 'Relying on 99% accuracy when 99% of transactions are normal fails completely—a dummy classifier predicting "Normal" scores 99% while missing 100% of fraud!'
            },
            concept: {
              id: '**A. Metrik Regresi:**\n* **MAE:** Rata-rata selisih absolut. Mudah dibaca dalam satuan asli.\n* **RMSE:** Akar dari rata-rata kuadrat error. Menghukum berat prediksi yang meleset jauh!\n* **$R^2$ Score:** Persentase variasi data yang berhasil dijelaskan model (maksimal `1.0`; bisa negatif jika model lebih buruk dari tebakan rata-rata!).\n\n**B. Metrik Klasifikasi:**\n* **Precision ($\\frac{TP}{TP+FP}$):** Seberapa akurat tuduhan positif model (penting di Spam Filter agar email penting tidak salah diblokir).\n* **Recall ($\\frac{TP}{TP+FN}$):** Daya tangkap kasus positif asli (penting di Diagnosa Kanker/Fraud agar tidak kecolongan).\n* **F1-Score:** Rata-rata harmonik Precision & Recall.\n* **ROC-AUC:** Mengukur seberapa baik model memisahkan probabilitas kelas positif dan negatif di seluruh ambang batas (0.5 = tebakan acak, 1.0 = sempurna).',
              en: '**Regression:** MAE (unit intuitive), RMSE (penalizes large errors), $R^2$ (explained variance).\n**Classification:** Precision (low false alarms), Recall (low missed positives), F1 (harmonic balance), ROC-AUC (threshold-independent ranking quality).'
            },
            math: {
              id: `
**1. Regresi ($y$ asli vs $\\hat{y}$ prediksi):**
$$MAE = \\frac{1}{N} \\sum |y_i - \\hat{y}_i|, \\qquad RMSE = \\sqrt{\\frac{1}{N} \\sum (y_i - \\hat{y}_i)^2}$$

**2. Klasifikasi (dari Confusion Matrix TP, FP, FN, TN):**
$$\\text{Precision} = \\frac{TP}{TP + FP}, \\qquad \\text{Recall} = \\frac{TP}{TP + FN}$$
$$F_1 = 2 \\times \\frac{\\text{Precision} \\times \\text{Recall}}{\\text{Precision} + \\text{Recall}}$$

*Contoh Manual:* $TP=40, FP=10, FN=5, TN=45$:
* $\\text{Precision} = \\frac{40}{40+10} = \\mathbf{0.80}$ (80%)
* $\\text{Recall} = \\frac{40}{40+5} = \\mathbf{0.889}$ (88.9%)
              `,
              en: `
$MAE = \\frac{1}{N}\\sum|y-\\hat{y}|$, $RMSE = \\sqrt{\\frac{1}{N}\\sum(y-\\hat{y})^2}$, $\\text{Precision} = \\frac{TP}{TP+FP}$, $\\text{Recall} = \\frac{TP}{TP+FN}$.
              `
            },
            simulatorId: 'confmatrix',
            python: {
              code: `from sklearn.metrics import (
    mean_absolute_error, mean_squared_error, r2_score,
    confusion_matrix, precision_score, recall_score, f1_score, roc_auc_score
)
import numpy as np

# 1. Evaluasi Regresi
y_true_reg = [500, 600, 700, 800]
y_pred_reg = [510, 580, 730, 790]
print(f"MAE: {mean_absolute_error(y_true_reg, y_pred_reg):.1f} | RMSE: {np.sqrt(mean_squared_error(y_true_reg, y_pred_reg)):.2f} | R2: {r2_score(y_true_reg, y_pred_reg):.4f}")

# 2. Evaluasi Klasifikasi
y_true_clf = [1, 1, 1, 1, 0, 0, 0, 0]
y_prob_clf = [0.92, 0.81, 0.45, 0.70, 0.15, 0.60, 0.20, 0.10]
y_pred_clf = [1 if p >= 0.5 else 0 for p in y_prob_clf]

print("\\nConfusion Matrix:\\n", confusion_matrix(y_true_clf, y_pred_clf))
print(f"Precision: {precision_score(y_true_clf, y_pred_clf):.2f} | Recall: {recall_score(y_true_clf, y_pred_clf):.2f} | F1: {f1_score(y_true_clf, y_pred_clf):.2f}")
print(f"ROC-AUC  : {roc_auc_score(y_true_clf, y_prob_clf):.3f}")`,
              lineNotes: {
                id: 'Perhatikan `roc_auc_score` menerima probabilitas kontinu (`y_prob_clf`), bukan label keras `0/1`!',
                en: 'Note that `roc_auc_score` expects continuous predicted probabilities (`y_prob_clf`), not hard 0/1 classes.'
              },
              output: `MAE: 17.5 | RMSE: 19.36 | R2: 0.9625\n\nConfusion Matrix:\n [[3 1]\n [1 3]]\nPrecision: 0.75 | Recall: 0.75 | F1: 0.75\nROC-AUC  : 0.938`,
              commonErrors: {
                id: 'Mengirimkan `model.predict(X)` (0/1) ke `roc_auc_score` alih-alih `model.predict_proba(X)[:, 1]` menghasilkan skor AUC yang lebih rendah dan tidak akurat.',
                en: 'Passing hard class labels to `roc_auc_score` instead of `predict_proba` yields an inaccurate AUC.'
              }
            },
            exercise: {
              prompt: {
                id: 'Diberikan `y_true = [1, 1, 0, 0, 1, 0]` dan `y_pred = [1, 0, 0, 0, 1, 1]`, hitung `precision_score`, `recall_score`, dan `f1_score` di Python.',
                en: 'Compute precision, recall, and F1-score for `y_true = [1, 1, 0, 0, 1, 0]` and `y_pred = [1, 0, 0, 0, 1, 1]`.'
              },
              starterCode: `from sklearn.metrics import precision_score, recall_score, f1_score\ny_true = [1, 1, 0, 0, 1, 0]\ny_pred = [1, 0, 0, 0, 1, 1]\n# TODO: Cetak precision, recall, f1\n`,
              solutionCode: `from sklearn.metrics import precision_score, recall_score, f1_score\ny_true = [1, 1, 0, 0, 1, 0]\ny_pred = [1, 0, 0, 0, 1, 1]\nprint("Precision:", round(precision_score(y_true, y_pred), 2))\nprint("Recall   :", round(recall_score(y_true, y_pred), 2))\nprint("F1-Score :", round(f1_score(y_true, y_pred), 2))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Untuk sistem deteksi penyakit menular berbahaya (di mana pasien sakit TIDAK BOLEH lolos sebagai sehat), metrik mana yang paling diutamakan?', en: 'In infectious disease screening where missing a sick patient is critical, which metric matters most?' },
                options: ['Accuracy', 'Precision', 'Recall', 'MAE'],
                correctIndex: 2,
                explanation: {
                  id: 'Recall tinggi meminimalkan False Negative (pasien sakit yang salah ditebak sehat).',
                  en: 'High Recall minimizes False Negatives (missed positive cases).'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Berapa nilai ROC-AUC dari model yang menebak secara acak murni (lempar koin)?', en: 'What is the ROC-AUC score of a purely random coin-flip classifier?' },
                options: ['0.0', '0.5', '0.75', '1.0'],
                correctIndex: 1,
                explanation: {
                  id: 'ROC-AUC = 0.5 berarti model tidak lebih baik daripada tebakan acak 50:50.',
                  en: 'ROC-AUC = 0.5 corresponds to random guessing.'
                }
              }
            ],
            application: {
              id: 'Menyetel threshold probabilitas bisnis di sistem deteksi penipuan bank dan filter spam.',
              en: 'Calibrating decision thresholds in fraud detection and medical screening.'
            },
            summary: {
              id: 'Pilih metrik sesuai biaya kesalahan bisnis: RMSE menghukum outlier error regresi; Precision vs Recall menyeimbangkan False Positive dan False Negative.',
              en: 'Match metrics to business costs: RMSE penalizes large regression errors; Precision vs Recall trade off FP vs FN.'
            },
            glossary: [
              { term: 'ROC-AUC', def: { id: 'Area di bawah kurva TPR vs FPR yang mengukur pemeringkatan probabilitas model (0.5 acak, 1.0 sempurna).', en: 'Area Under ROC Curve measuring probability ranking quality across all thresholds.' } }
            ]
          },
          {
            id: 'm11-l2',
            title: {
              id: 'Train vs Test, Cross-Validation, Hyperparameter Tuning & Bias-Variance',
              en: 'Train vs Test, Cross-Validation, Tuning & Bias-Variance'
            },
            durationMin: 25,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M11-L1', en: 'M11-L1' },
            objectives: {
              id: [
                'Mendiagnosis Underfitting (High Bias) vs Overfitting (High Variance) dari selisih skor Train dan Test.',
                'Menggunakan K-Fold Cross-Validation dan GridSearchCV untuk mencari Hyperparameter optimal.'
              ],
              en: [
                'Diagnose Underfitting vs Overfitting from train-test error gaps.',
                'Apply K-Fold Cross-Validation and GridSearchCV for hyperparameter optimization.'
              ]
            },
            problem: {
              id: 'Menguji model pada 1 potongan Test set saja berisiko bergantung pada keberuntungan pembagian acak. Selain itu, bagaimana cara menemukan `max_depth` atau `alpha` terbaik tanpa menebak manual?',
              en: 'Evaluating on a single random test split can get lucky or unlucky. Plus, tuning hyperparameters manually is slow and error-prone.'
            },
            concept: {
              id: '* **Overfitting vs Underfitting:**\n  - **Underfitting:** Skor Train rendah AND Skor Test rendah $\\rightarrow$ model terlalu sederhana.\n  - **Overfitting:** Skor Train sangat tinggi (misal 99%) TAPI Skor Test anjlok (misal 65%) $\\rightarrow$ model menghafal noise! Perbaiki dengan regularisasi, kurangi kedalaman pohon, atau tambah data.\n* **K-Fold Cross-Validation (CV):** Membagi data Train menjadi $K$ lipatan (biasanya 5). Model dilatih dan diuji bergantian 5 kali, lalu diambil rata-rata skornya. Sangat stabil!\n* **Hyperparameter Tuning (`GridSearchCV`):** Menguji kombinasi hyperparameter (misal `max_depth=[2, 3, 5]` dan `n_estimators=[20, 50]`) menggunakan CV otomatis pada Train set, lalu menyimpan konfigurasi terbaik.',
              en: '* **Diagnostics:** Low train & low test = Underfitting; High train & low test = Overfitting.\n* **K-Fold Cross-Validation:** Rotates $K$ validation folds across training data for reliable variance-reduced scoring.\n* **Hyperparameter Tuning (`GridSearchCV`):** Systematically tests parameter grids inside CV to pick optimal settings without touching the final holdout test set.'
            },
            math: {
              id: `
**Skor K-Fold Cross-Validation (K=5):**
$$\\text{CV Score} = \\frac{1}{5} \\sum_{k=1}^{5} \\text{Score}_k$$
*Contoh:* Skor 5 fold = `[0.82, 0.85, 0.80, 0.84, 0.84]`
* Rata-rata CV = $\\frac{4.15}{5} = \\mathbf{0.83}$ (83.0%) dengan standar deviasi $\\pm 1.8\\%$.
              `,
              en: `
**K-Fold CV:** $\\text{CV} = \\frac{1}{K}\\sum_{k=1}^K \\text{Score}_k$. Average + std dev reveals both accuracy and stability.
              `
            },
            simulatorId: 'overfitting',
            python: {
              code: `import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv('churn.csv')
X = df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']]
y = df['Churn']

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

# 1. 5-Fold Cross-Validation
rf = RandomForestClassifier(random_state=42)
cv_scores = cross_val_score(rf, X_tr, y_tr, cv=4, scoring='f1')
print(f"4-Fold CV F1: {cv_scores.mean():.3f} (+/- {cv_scores.std():.3f})")

# 2. Hyperparameter Tuning dengan GridSearchCV
param_grid = {'n_estimators': [20, 50], 'max_depth': [2, 3, 5]}
grid = GridSearchCV(RandomForestClassifier(random_state=42), param_grid, cv=4, scoring='f1')
grid.fit(X_tr, y_tr)

print("Best Params:", grid.best_params_)
print("Best CV F1 :", round(grid.best_score_, 3))
print("Final Holdout Test Accuracy:", round(grid.best_estimator_.score(X_te, y_te), 3))`,
              lineNotes: {
                id: 'Perhatikan `GridSearchCV` hanya dijalankan di `X_tr, y_tr`. `X_te, y_te` baru disentuh satu kali di baris terakhir sebagai ujian akhir objektif.',
                en: '`GridSearchCV` tunes exclusively on `X_tr, y_tr`; the holdout test set `X_te` is evaluated only once at the end.'
              },
              output: `4-Fold CV F1: 0.900 (+/- 0.115)\nBest Params: {'max_depth': 2, 'n_estimators': 20}\nBest CV F1 : 0.900\nFinal Holdout Test Accuracy: 1.0`,
              commonErrors: {
                id: 'Melakukan `GridSearchCV` menggunakan seluruh dataset (sebelum `train_test_split`) membocorkan info validasi sehingga skor akhir terlihat terlalu optimistis.',
                en: 'Running `GridSearchCV` on the entire dataset prior to train-test split leaks validation knowledge.'
              }
            },
            exercise: {
              prompt: {
                id: 'Jalankan `cross_val_score` dengan `cv=5` menggunakan `LinearRegression()` pada `house_prices.csv` (`scoring="r2"`) dan cetak rata-rata skor R².',
                en: 'Run 5-fold `cross_val_score` (`scoring="r2"`) with `LinearRegression` on `house_prices.csv`.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.linear_model import LinearRegression\ndf = pd.read_csv('house_prices.csv')\n# TODO: Jalankan 5-fold CV\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.linear_model import LinearRegression\ndf = pd.read_csv('house_prices.csv')\nX = df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']]\ny = df['Price_Million']\nscores = cross_val_score(LinearRegression(), X, y, cv=5, scoring='r2')\nprint("5-Fold R2:", scores.round(3), "| Mean:", scores.mean().round(3))`
            },
            quiz: [
              {
                type: 'interpretation',
                question: { id: 'Model menghasilkan Akurasi Training = 99.5% dan Akurasi Test = 68.0%. Diagnosis apa yang paling tepat?', en: 'A model gets 99.5% Train accuracy and 68.0% Test accuracy. What is the diagnosis?' },
                options: ['Underfitting (High Bias)', 'Overfitting (High Variance)', 'Good Fit', 'Data Leakage sempurna'],
                correctIndex: 1,
                explanation: {
                  id: 'Gap besar antara skor Train sangat tinggi dan skor Test rendah menandakan Overfitting (model menghafal data latih).',
                  en: 'A large train-vs-test gap with near-perfect training score is classic Overfitting.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Jika `GridSearchCV` menguji 6 kombinasi parameter dengan 5-Fold Cross-Validation, berapa total kali model dilatih?', en: 'If `GridSearchCV` evaluates 6 hyperparameter combinations with 5-Fold CV, how many model fits occur during search?' },
                options: ['6 kali', '11 kali', '30 kali', '5 kali'],
                correctIndex: 2,
                explanation: {
                  id: '6 kombinasi × 5 lipatan CV = 30 kali pelatihan (plus 1 refit akhir pada model terbaik).',
                  en: '6 combinations × 5 folds = 30 CV fits (plus 1 final refit).'
                }
              }
            ],
            application: {
              id: 'Menyetel model produksi secara objektif tanpa bias keberuntungan pembagian data tunggal.',
              en: 'Objectively benchmarking and tuning production models without split luck.'
            },
            summary: {
              id: 'Bandingkan skor Train vs Test untuk mendiagnosis Bias/Variance; gunakan Cross-Validation dan GridSearchCV di data Train sebelum evaluasi akhir.',
              en: 'Compare train vs test errors for Bias-Variance diagnostics; use CV and GridSearchCV on training data prior to final testing.'
            },
            glossary: [
              { term: 'Hyperparameter', def: { id: 'Pengaturan model yang ditentukan sebelum training (seperti `max_depth`, `alpha`, `K`).', en: 'Configuration settings chosen before training begins (`max_depth`, `alpha`, `K`).' } }
            ]
          }
        ]
      }
    ]
  });
})();
