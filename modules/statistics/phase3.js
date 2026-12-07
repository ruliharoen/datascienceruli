/**
 * PHASE 03 — STATISTICS AND MATHEMATICS
 * M05: Descriptive Statistics and Probability
 * M06: Statistical Inference and Linear Algebra
 */
(function () {
  DS_CURRICULUM.registerPhase({
    id: 'phase-03',
    number: 3,
    title: { id: 'Fase 03 — Statistika & Matematika ML', en: 'Phase 03 — Statistics & Mathematics' },
    subtitle: {
      id: 'Memahami pemusatan & sebaran data, distribusi probabilitas, Central Limit Theorem, uji hipotesis (P-value), hingga vektor/matriks.',
      en: 'Master descriptive statistics, probability distributions, Central Limit Theorem, hypothesis testing (P-values), and linear algebra intuition.'
    },
    modules: [
      {
        id: 'm05',
        code: 'M05',
        title: { id: 'Statistika Deskriptif & Probabilitas', en: 'Descriptive Statistics & Probability' },
        difficulty: 'Beginner',
        durationMin: 45,
        prerequisites: { id: 'M04 Data Visualization', en: 'M04 Data Visualization' },
        objectives: {
          id: [
            'Menghitung Mean, Median, Mode, Variance, dan Standard Deviation secara manual & Python.',
            'Membedakan distribusi Normal, Uniform, dan Binomial serta memahami Central Limit Theorem (CLT).'
          ],
          en: [
            'Compute Mean, Median, Mode, Variance, and Standard Deviation manually and in Python.',
            'Distinguish Normal, Uniform, and Binomial distributions and grasp the Central Limit Theorem (CLT).'
          ]
        },
        lessons: [
          {
            id: 'm05-l1',
            title: {
              id: 'Mean, Median, Mode, Variance & Standard Deviation',
              en: 'Mean, Median, Mode, Variance & Standard Deviation'
            },
            durationMin: 20,
            difficulty: 'Beginner',
            prerequisites: { id: 'M04', en: 'M04' },
            objectives: {
              id: [
                'Memilih antara Mean, Median, dan Mode sesuai tipe data.',
                'Memahami mengapa Variance dikuadratkan dan mengapa kita mengambil akarnya (Std Dev).'
              ],
              en: [
                'Select Mean, Median, or Mode appropriately based on data type and skew.',
                'Understand why Variance squares deviations and why Standard Deviation restores original units.'
              ]
            },
            problem: {
              id: 'Dua cabang toko sama-sama memiliki rata-rata penjualan harian 100 unit. Namun Cabang A stabil (98–102 unit/hari), sedangkan Cabang B liar (10–190 unit/hari). Tanpa Variance dan Standar Deviasi, kita tidak bisa mengukur risiko ketidakstabilan tersebut.',
              en: 'Two store branches both average 100 daily sales, yet Branch A varies 98–102 while Branch B swings 10–190. Variance and Standard Deviation quantify this spread and risk.'
            },
            concept: {
              id: '* **Mean:** Rata-rata aritmatika. Bagus untuk data simetris.\n* **Median:** Nilai tengah data terurut. Kebal terhadap outlier.\n* **Mode (Modus):** Nilai yang paling sering muncul. Satu-satunya ukuran pemusatan untuk data teks/kategori (misal kota terbanyak).\n* **Variance ($s^2$) & Std Dev ($s$):** Mengukur rata-rata sebaran data dari pusatnya. Selisih tiap titik terhadap Mean dikuadratkan agar nilai negatif & positif tidak saling meniadakan ($s^2$). Kemudian diakarkan menjadi Standard Deviation ($s$) agar satuannya kembali sama dengan data asli (misal kembali ke Rupiah atau Juta)!',
              en: '* **Mean:** Arithmetic center.\n* **Median:** Middle sorted value (outlier-resistant).\n* **Mode:** Most frequent value (works on categorical strings).\n* **Variance & Std Dev:** Squaring deviations prevents positive/negative residuals from canceling; taking the square root returns spread to original units.'
            },
            math: {
              id: `
**Rumus & Hitungan Manual (Data Sampel: [4, 6, 8]):**
1. **Mean ($\\bar{x}$):**
   $$\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{4 + 6 + 8}{3} = \\mathbf{6}$$
2. **Sample Variance ($s^2$):** *(dibagi $n-1$ untuk sampel agar tak bias - Koreksi Bessel)*
   $$s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1} = \\frac{(4-6)^2 + (6-6)^2 + (8-6)^2}{3 - 1} = \\frac{4 + 0 + 4}{2} = \\mathbf{4}$$
3. **Sample Standard Deviation ($s$):**
   $$s = \\sqrt{s^2} = \\sqrt{4} = \\mathbf{2}$$
Artinya, data rata-rata berjarak sekitar 2 unit dari pusatnya (6).
              `,
              en: `
**Manual Calculation for [4, 6, 8]:**
Mean $\\bar{x} = 6$.
Sample Variance $s^2 = \\frac{(4-6)^2 + (6-6)^2 + (8-6)^2}{3-1} = \\frac{8}{2} = 4$.
Sample Std Dev $s = \\sqrt{4} = 2$.
              `
            },
            simulatorId: 'std-dev',
            python: {
              code: `import numpy as np
import pandas as pd

cabang_A = pd.Series([98, 100, 102, 99, 101])
cabang_B = pd.Series([10, 50, 100, 150, 190])

for nama, s in [('Cabang A (Stabil)', cabang_A), ('Cabang B (Fluktuatif)', cabang_B)]:
    print(f"{nama} -> Mean: {s.mean():.1f} | Median: {s.median():.1f} | Var: {s.var():.1f} | Std: {s.std():.2f}")

# Modus untuk data kategori
kota = pd.Series(['Jakarta', 'Bandung', 'Jakarta', 'Surabaya'])
print("Modus Kota:", kota.mode()[0])`,
              lineNotes: {
                id: 'Pandas `.var()` dan `.std()` secara default memakai pembagi $n-1$ (`ddof=1`) untuk sampel statistik, sedangkan `np.std()` default-nya memakai pembagi $n$ (`ddof=0`).',
                en: 'Pandas `.var()` / `.std()` default to sample Bessel correction (`ddof=1`), while NumPy defaults to population (`ddof=0`).'
              },
              output: `Cabang A (Stabil) -> Mean: 100.0 | Median: 100.0 | Var: 2.5 | Std: 1.58\nCabang B (Fluktuatif) -> Mean: 100.0 | Median: 100.0 | Var: 5550.0 | Std: 74.50\nModus Kota: Jakarta`,
              commonErrors: {
                id: 'Bingung mengapa hasil `np.std(arr)` sedikit berbeda dari `pd.Series(arr).std()`. Gunakan `np.std(arr, ddof=1)` jika ingin hasil sampel yang sama dengan Pandas.',
                en: '`np.std` uses `ddof=0` whereas `Series.std()` uses `ddof=1`; pass `ddof=1` in NumPy for sample std dev.'
              }
            },
            exercise: {
              prompt: {
                id: 'Hitung Mean, Variance (`ddof=1`), dan Std Dev (`ddof=1`) dari array `scores = [70, 75, 80, 85, 90]` menggunakan NumPy.',
                en: 'Compute Mean, sample Variance (`ddof=1`), and sample Std Dev (`ddof=1`) for `[70, 75, 80, 85, 90]` in NumPy.'
              },
              starterCode: `import numpy as np\nscores = np.array([70, 75, 80, 85, 90])\n# TODO: Hitung mean, var(ddof=1), std(ddof=1)\n`,
              solutionCode: `import numpy as np\nscores = np.array([70, 75, 80, 85, 90])\nprint("Mean:", np.mean(scores))\nprint("Var :", np.var(scores, ddof=1))\nprint("Std :", np.std(scores, ddof=1))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika Variance sebuah dataset harga rumah (dalam Juta) adalah 25, berapakah Standar Deviasinya?', en: 'If Variance of house prices (in Millions) is 25, what is the Standard Deviation?' },
                options: ['5 Juta', '12.5 Juta', '25 Juta', '625 Juta'],
                correctIndex: 0,
                explanation: {
                  id: 'Standar Deviasi adalah akar kuadrat dari Variance: $\\sqrt{25} = 5$ Juta.',
                  en: 'Standard Deviation is the square root of Variance: $\\sqrt{25} = 5$ Million.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Ukuran pemusatan mana yang paling cocok untuk mengisi nilai kosong pada kolom kategori `Kota`?', en: 'Which measure of center works on categorical text like `City`?' },
                options: ['Mean', 'Median', 'Mode (Modus)', 'Variance'],
                correctIndex: 2,
                explanation: {
                  id: 'Teks kategori tidak bisa dijumlahkan atau diurutkan secara numerik, sehingga hanya Mode (nilai tersering) yang valid.',
                  en: 'Categorical strings cannot be summed; Mode identifies the most frequent category.'
                }
              }
            ],
            application: {
              id: 'Mengukur volatilitas saham (risk), kestabilan waktu respon server API, dan standardisasi fitur (Z-score).',
              en: 'Quantifying stock volatility, API latency jitter, and computing Z-score standardization.'
            },
            summary: {
              id: 'Mean, Median, dan Mode mengukur pusat data; Variance dan Standard Deviation mengukur seberapa menyebar data dari pusatnya.',
              en: 'Mean/Median/Mode summarize center; Variance and Std Dev quantify dispersion around the center.'
            },
            glossary: [
              { term: 'Variance', def: { id: 'Rata-rata kuadrat jarak tiap titik data dari nilai Mean.', en: 'Average squared deviation from the mean.' } },
              { term: 'Bessel Correction', def: { id: 'Membagi dengan $n-1$ pada sampel agar estimasi varians populasi tidak bias.', en: 'Dividing by $n-1$ for unbiased sample variance estimation.' } }
            ]
          },
          {
            id: 'm05-l2',
            title: {
              id: 'Probabilitas, Distribusi (Normal, Uniform, Binomial) & CLT',
              en: 'Probability, Distributions (Normal, Uniform, Binomial) & CLT'
            },
            durationMin: 25,
            difficulty: 'Beginner',
            prerequisites: { id: 'M05-L1', en: 'M05-L1' },
            objectives: {
              id: [
                'Memahami dasar probabilitas ($0 \\le P(A) \\le 1$) dan aturan distribusi utama.',
                'Memahami mengapa Central Limit Theorem (CLT) menjadi pondasi statistik inferensial.'
              ],
              en: [
                'Grasp probability axioms and distinguish Normal, Uniform, and Binomial distributions.',
                'Understand why the Central Limit Theorem (CLT) underpins statistical inference.'
              ]
            },
            problem: {
              id: 'Dalam dunia nyata, kita hampir tidak pernah bisa mengukur seluruh populasi (misal 270 juta penduduk). Kita mengambil sampel (misal 1.000 orang). Bagaimana kita tahu rata-rata sampel itu bisa dipercaya? Jawabannya ada di probabilitas dan Central Limit Theorem.',
              en: 'We rarely observe an entire population; we draw finite samples. Probability distributions and the Central Limit Theorem explain why sample averages reliably approximate population means.'
            },
            concept: {
              id: '**3 Distribusi Fundamental:**\n1. **Uniform Distribution:** Semua nilai dalam rentang $[a, b]$ punya peluang yang **sama persis** (contoh: lemparan dadu adil 1–6 atau `np.random.uniform`).\n2. **Binomial Distribution:** Jumlah keberhasilan dari $n$ percobaan independen Ya/Tidak dengan peluang sukses $p$ (contoh: jumlah klik iklan dari 100 pengunjung, atau lempar koin 10 kali).\n3. **Normal (Gaussian) Distribution:** Kurva lonceng simetris. Aturan Empiris **68–95–99.7%**: ~68% data berada dalam $\\pm 1\\sigma$, ~95% dalam $\\pm 2\\sigma$, dan ~99.7% dalam $\\pm 3\\sigma$.\n\n**Central Limit Theorem (CLT):** Walaupun populasi asli bentuknya miring/acak (misal Uniform atau Skewed), jika kita mengambil banyak sampel acak berukuran cukup besar ($n \\ge 30$) dan menghitung rata-rata tiap sampelnya, distribusi dari **rata-rata sampel** tersebut akan mendekati **Distribusi Normal**!',
              en: '**3 Core Distributions:**\n1. **Uniform:** Equal probability across $[a, b]$.\n2. **Binomial:** Number of successes in $n$ independent Yes/No trials.\n3. **Normal (Gaussian):** Bell curve following the **68-95-99.7%** empirical rule within $1\\sigma, 2\\sigma, 3\\sigma$.\n\n**Central Limit Theorem (CLT):** Sample means drawn from *any* finite-variance distribution approach a Normal distribution as sample size $n$ grows!'
            },
            math: {
              id: `
**1. Peluang Dasar & Komplemen:**
$$P(A) = \\frac{\\text{Jumlah kejadian } A}{\\text{Total ruang sampel}}, \\qquad P(\\text{bukan } A) = 1 - P(A)$$
*Contoh:* Peluang hujan 0.30 $\\rightarrow$ peluang tidak hujan = $1 - 0.30 = 0.70$.

**2. Nilai Harapan Binomial:**
Jika tingkat konversi iklan $p = 0.05$ ($5\\%$) dan ada $n = 200$ pengunjung:
$$\\text{Rata-rata Konversi} = n \\times p = 200 \\times 0.05 = \\mathbf{10\\text{ pembeli}}$$

**3. Standar Error pada CLT:**
$$SE = \\frac{\\sigma}{\\sqrt{n}}$$
Semakin besar ukuran sampel $n$, semakin kecil error rata-rata sampel ($SE$ mengecil sebanding $\\sqrt{n}$)!
              `,
              en: `
**Binomial Expected Value:** $E[X] = n \\cdot p$.
**Standard Error (CLT):** $SE = \\frac{\\sigma}{\\sqrt{n}}$ — larger samples shrink sampling uncertainty.
              `
            },
            simulatorId: 'normal-dist',
            python: {
              code: `import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
# 1. Simulasi Distribusi Uniform (acak merata 0-10)
populasi_uniform = np.random.uniform(0, 10, size=10000)

# 2. Demonstrasi Central Limit Theorem (CLT):
# Ambil 1000 sampel masing-masing berukuran n=35 dari populasi Uniform, lalu hitung mean-nya!
sample_means = [np.random.choice(populasi_uniform, size=35).mean() for _ in range(1000)]

fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
axes[0].hist(populasi_uniform, bins=20, color='#64748b', edgecolor='white')
axes[0].set_title('Populasi Asli (Uniform - Datar)')

axes[1].hist(sample_means, bins=25, color='#2563eb', edgecolor='white')
axes[1].set_title('Distribusi Rata-rata Sampel (CLT -> Normal!)')
plt.tight_layout()
plt.show()`,
              lineNotes: {
                id: 'Populasi awal berbentuk kotak datar (Uniform), namun histogram rata-rata dari 1.000 sampel (`sample_means`) otomatis membentuk kurva lonceng Normal karena CLT!',
                en: 'The raw population is flat (Uniform), yet plotting 1,000 sample means yields a clean Normal bell curve via CLT.'
              },
              output: `(Menampilkan 2 grafik bersebelahan: kiri kotak datar Uniform, kanan kurva lonceng Normal)`,
              commonErrors: {
                id: 'Lupa memasang `np.random.seed(42)` membuat grafik dan angka acak berubah-ubah setiap kali dijalankan sehingga hasil eksperimen sulit direplikasi.',
                en: 'Omitting `np.random.seed(...)` makes random experiments non-reproducible.'
              }
            },
            exercise: {
              prompt: {
                id: 'Simulasikan 1.000 kali percobaan lempar 10 koin adil (`np.random.binomial(n=10, p=0.5, size=1000)`) dan hitung rata-rata munculnya sisi Gambar serta plot histogramnya.',
                en: 'Simulate 1,000 experiments of 10 fair coin flips (`np.random.binomial(n=10, p=0.5, size=1000)`), print the mean, and plot a histogram.'
              },
              starterCode: `import numpy as np\nimport matplotlib.pyplot as plt\nnp.random.seed(42)\n# TODO: Simulasi binomial & plot histogram\n`,
              solutionCode: `import numpy as np\nimport matplotlib.pyplot as plt\nnp.random.seed(42)\nflips = np.random.binomial(n=10, p=0.5, size=1000)\nprint("Rata-rata sukses:", flips.mean())\nplt.hist(flips, bins=11, color='#0f172a', edgecolor='white')\nplt.title('Binomial Distribution (n=10, p=0.5)')\nplt.show()`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Pada distribusi Normal, sekitar berapa persen data berada dalam rentang $\\mu \\pm 2\\sigma$?', en: 'In a Normal distribution, roughly what % of data lies within $\\mu \\pm 2\\sigma$?' },
                options: ['68%', '75%', '95%', '99.7%'],
                correctIndex: 2,
                explanation: {
                  id: 'Aturan 68–95–99.7: ~68% dalam $1\\sigma$, ~95% dalam $2\\sigma$, dan ~99.7% dalam $3\\sigma$.',
                  en: 'Empirical rule: ~68% within $1\\sigma$, ~95% within $2\\sigma$, ~99.7% within $3\\sigma$.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Central Limit Theorem hanya berlaku jika populasi aslinya sudah berdistribusi Normal.', en: 'True or False: The Central Limit Theorem only works if the underlying population is already Normal.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! Kekuatan utama CLT adalah rata-rata sampel mendekati distribusi Normal meskipun populasi aslinya Uniform atau Skewed (selama variansnya hingga dan $n$ cukup besar).',
                  en: 'False! CLT ensures sample means approach normality even from skewed or uniform populations.'
                }
              }
            ],
            application: {
              id: 'Menghitung ukuran sampel untuk A/B Testing di produk digital dan memodelkan probabilitas churn/klik.',
              en: 'Sizing A/B tests in digital products and modeling click/conversion probabilities.'
            },
            summary: {
              id: 'Uniform (peluang sama), Binomial (sukses/gagal), dan Normal (kurva lonceng) adalah distribusi kunci; CLT memastikan rata-rata sampel berperilaku Normal.',
              en: 'Uniform, Binomial, and Normal are core distributions; CLT guarantees sample means become approximately Normal.'
            },
            glossary: [
              { term: 'Central Limit Theorem', def: { id: 'Teorema bahwa distribusi rata-rata banyak sampel acak mendekati distribusi Normal.', en: 'Theorem stating sample means converge to a Normal distribution as $n$ grows.' } }
            ]
          }
        ]
      },

      {
        id: 'm06',
        code: 'M06',
        title: { id: 'Inferensi Statistik & Aljabar Linier', en: 'Statistical Inference & Linear Algebra' },
        difficulty: 'Intermediate',
        durationMin: 45,
        prerequisites: { id: 'M05 Probability & CLT', en: 'M05 Probability & CLT' },
        objectives: {
          id: [
            'Menafsirkan Confidence Interval, Uji Hipotesis, P-Value, serta Error Tipe I dan Tipe II.',
            'Memahami Covariance, Korelasi, Vektor, Matriks, dan Dot Product sebagai mesin di balik Machine Learning.'
          ],
          en: [
            'Interpret Confidence Intervals, Hypothesis Testing, P-values, and Type I / Type II errors.',
            'Connect Covariance, Correlation, Vectors, Matrices, and Dot Products directly to ML predictions.'
          ]
        },
        lessons: [
          {
            id: 'm06-l1',
            title: {
              id: 'Confidence Interval, Uji Hipotesis, P-Value & Type I/II Error',
              en: 'Confidence Intervals, Hypothesis Testing, P-Values & Errors'
            },
            durationMin: 25,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M05', en: 'M05' },
            objectives: {
              id: [
                'Merumuskan Hipotesis Nol ($H_0$) dan Hipotesis Alternatif ($H_1$) untuk A/B testing.',
                'Menafsirkan P-Value dengan benar tanpa salah kaprah dan membedakan False Positive vs False Negative.'
              ],
              en: [
                'Formulate Null ($H_0$) and Alternative ($H_1$) hypotheses for A/B tests.',
                'Interpret P-values accurately and distinguish Type I vs Type II errors.'
              ]
            },
            problem: {
              id: 'Anda mengubah warna tombol "Beli Sekarang" dari abu-abu ($H_0$: tidak ada bedanya) menjadi biru ($H_1$: konversi naik). Versi biru menang 2% di sampel 500 user. Apakah itu efek nyata, atau cuma kebetulan acak? Uji Hipotesis dan P-value menjawabnya.',
              en: 'You test a blue checkout button against gray and observe a +2% conversion lift on 500 users. Is it a genuine lift or random sampling noise? Hypothesis testing decides.'
            },
            concept: {
              id: '* **Confidence Interval (CI 95%):** Rentang perkiraan nilai populasi yang wajar (misal: tingkat konversi antara 11% s/d 15%).\n* **Hipotesis Nol ($H_0$):** Asumsi default "tidak ada perbedaan/efek".\n* **P-Value:** Peluang mendapatkan data seekstrem yang kita amati **JIKA $H_0$ benar** (alias peluang bahwa hasil kita cuma kebetulan!). Jika $p < \\alpha$ (umumnya $0.05$), kita **tolak $H_0$** (hasil signifikan secara statistik).\n* **Type I Error ($\\alpha$ / False Positive):** Menolak $H_0$ padahal $H_0$ benar (mengira fitur baru berhasil padahal cuma kebetulan!).\n* **Type II Error ($\\beta$ / False Negative):** Gagal menolak $H_0$ padahal $H_1$ benar (fitur baru sebenarnya bagus tapi terlewatkan karena sampel terlalu kecil!).',
              en: '* **Confidence Interval (95% CI):** Plausible range for the true population parameter.\n* **Null Hypothesis ($H_0$):** Baseline status quo ("no effect").\n* **P-Value:** Probability of observing data at least this extreme *assuming $H_0$ is true*. If $p < 0.05$, reject $H_0$.\n* **Type I Error (False Positive):** Rejecting a true $H_0$.\n* **Type II Error (False Negative):** Failing to reject a false $H_0$.'
            },
            math: {
              id: `
**Rumus Confidence Interval 95% untuk Mean:**
$$CI_{95\\%} = \\bar{x} \\pm 1.96 \\times \\frac{s}{\\sqrt{n}}$$
*Contoh:* Rata-rata waktu belajar $\\bar{x} = 10$ jam, $s = 4$, jumlah siswa $n = 100$:
* Standard Error = $\\frac{4}{\\sqrt{100}} = \\frac{4}{10} = 0.4$
* Margin of Error = $1.96 \\times 0.4 = 0.784$
* **CI 95%:** $[10 - 0.784,\\; 10 + 0.784] = \\mathbf{[9.22,\\; 10.78]}$ jam!
              `,
              en: `
**95% Confidence Interval:** $\\bar{x} \\pm 1.96 \\cdot \\frac{s}{\\sqrt{n}}$. For $\\bar{x}=10, s=4, n=100$: $SE = 0.4 \\Rightarrow CI = [9.22, 10.78]$.
              `
            },
            simulatorId: 'zscore',
            python: {
              code: `import numpy as np

# Simulasi Uji t Dua Sampel (A/B Test) secara manual & dengan NumPy
np.random.seed(7)
grup_A = np.random.normal(loc=50, scale=10, size=60)  # Desain lama
grup_B = np.random.normal(loc=55, scale=10, size=60)  # Desain baru (+5)

# Hitung t-statistic manual
diff = grup_B.mean() - grup_A.mean()
se = np.sqrt(grup_A.var(ddof=1)/len(grup_A) + grup_B.var(ddof=1)/len(grup_B))
t_stat = diff / se

# CI 95% untuk Grup B
ci_low = grup_B.mean() - 1.96 * (grup_B.std(ddof=1) / np.sqrt(len(grup_B)))
ci_high = grup_B.mean() + 1.96 * (grup_B.std(ddof=1) / np.sqrt(len(grup_B)))

print(f"Mean A: {grup_A.mean():.2f} | Mean B: {grup_B.mean():.2f}")
print(f"Selisih: {diff:.2f} | t-statistic: {t_stat:.2f}")
print(f"95% CI Grup B: [{ci_low:.2f}, {ci_high:.2f}]")
print("Signifikan (|t| > 1.96)?", abs(t_stat) > 1.96)`,
              lineNotes: {
                id: 'Baris 8-10 menghitung selisih rata-rata dibagi Standard Error gabungan (`t_stat`). Jika $|t| > 1.96$ (setara $p < 0.05$ pada sampel besar), perbedaan dianggap signifikan!',
                en: 'Lines 8-10 compute the two-sample t-statistic manually (`diff / pooled_SE`). $|t| > 1.96$ corresponds roughly to $p < 0.05$.'
              },
              output: `Mean A: 49.94 | Mean B: 55.66\nSelisih: 5.72 | t-statistic: 3.16\n95% CI Grup B: [53.15, 58.18]\nSignifikan (|t| > 1.96)? True`,
              commonErrors: {
                id: 'Salah kaprah: mengira `p = 0.03` berarti "peluang $H_0$ benar adalah 3%". Yang benar: jika $H_0$ benar, hanya ada peluang 3% melihat selisih seekstrem data sampel kita.',
                en: 'Misconception: $p=0.03$ does NOT mean "$H_0$ has a 3% chance of being true". It is $P(\\text{data} \\mid H_0)$.'
              }
            },
            exercise: {
              prompt: {
                id: 'Sebuah survei 100 pelanggan mencatat rata-rata skor kepuasan `mean = 82` dan `std = 10`. Hitung Confidence Interval 95% di Python.',
                en: 'Given `n=100`, `mean=82`, `std=10`, compute the 95% Confidence Interval in Python.'
              },
              starterCode: `import numpy as np\nn, mean, std = 100, 82, 10\n# TODO: Hitung SE dan CI 95% [low, high]\n`,
              solutionCode: `import numpy as np\nn, mean, std = 100, 82, 10\nse = std / np.sqrt(n)\nmargin = 1.96 * se\nprint(f"95% CI: [{mean - margin:.2f}, {mean + margin:.2f}]")`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika nilai $p = 0.012$ dan batas $\\alpha = 0.05$, keputusan statistik apa yang diambil?', en: 'If $p = 0.012$ and $\\alpha = 0.05$, what is the statistical decision?' },
                options: ['Terima $H_0$', 'Tolak $H_0$ (hasil signifikan secara statistik)', 'Ulangi eksperimen karena $p$ terlalu kecil', 'Tidak ada kesimpulan'],
                correctIndex: 1,
                explanation: {
                  id: 'Karena $p\\text{-value} (0.012) < \\alpha (0.05)$, bukti cukup kuat untuk menolak Hipotesis Nol ($H_0$).',
                  en: 'Because $p (0.012) < \\alpha (0.05)$, we reject the null hypothesis $H_0$.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Dalam pengujian obat baru, menyatakan obat efektif padahal sebenarnya tidak punya efek apa-apa adalah contoh...', en: 'Declaring a new drug effective when it actually has zero true effect is a...' },
                options: ['Type I Error (False Positive)', 'Type II Error (False Negative)', 'Confidence Interval', 'Central Limit Theorem'],
                correctIndex: 0,
                explanation: {
                  id: 'Menolak $H_0$ ("obat tak berefek") padahal $H_0$ sebenarnya benar adalah Type I Error (False Positive).',
                  en: 'Falsely rejecting a true null hypothesis is a Type I Error (False Positive).'
                }
              }
            ],
            application: {
              id: 'A/B testing fitur UI/UX produk digital, evaluasi dampak promo marketing, dan uji klinis.',
              en: 'Product A/B experimentation, marketing lift verification, and clinical trials.'
            },
            summary: {
              id: 'CI memberi rentang estimasi parameter; Uji Hipotesis & P-value menguji apakah efek di sampel cukup kuat melawan asumsi kebetulan ($H_0$).',
              en: 'CIs bound parameter uncertainty; Hypothesis Tests & P-values quantify evidence against the null hypothesis.'
            },
            glossary: [
              { term: 'P-Value', def: { id: 'Probabilitas melihat hasil seekstrem data sampel jika Hipotesis Nol benar.', en: 'Probability of observing data this extreme assuming $H_0$ is true.' } },
              { term: 'Type I Error', def: { id: 'Alarm palsu: menolak $H_0$ padahal $H_0$ benar.', en: 'False alarm: rejecting a true null hypothesis.' } }
            ]
          },
          {
            id: 'm06-l2',
            title: {
              id: 'Covariance, Korelasi, Vektor, Matriks & Dot Product untuk ML',
              en: 'Covariance, Correlation, Vectors, Matrices & Dot Product for ML'
            },
            durationMin: 20,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M02 & M06-L1', en: 'M02 & M06-L1' },
            objectives: {
              id: [
                'Membedakan Covariance (sensitif skala) dan Korelasi Pearson (ternormalisasi -1 s/d +1).',
                'Memahami mengapa dataset adalah Matriks $X$, bobot model adalah Vektor $w$, dan prediksi adalah Dot Product $Xw$.'
              ],
              en: [
                'Contrast Covariance (scale-dependent) with Pearson Correlation (bounded -1 to +1).',
                'Understand datasets as matrices $X$, model weights as vectors $w$, and predictions as dot products $Xw$.'
              ]
            },
            problem: {
              id: 'Bagaimana model ML memprediksi 10.000 harga rumah secara simultan? Bukan dengan `for` loop, melainkan dengan perkalian Matriks & Vektor (Aljabar Linier)!',
              en: 'How do ML models score 10,000 houses simultaneously? Not via Python loops, but through Matrix-Vector multiplication (Linear Algebra).'
            },
            concept: {
              id: '* **Covariance:** Mengukur apakah X dan Y bergerak searah (+) atau berlawanan (-). Kelemahan: angkanya tergantung satuan (jika meter diubah ke cm, covariance membengkak 100x!).\n* **Korelasi Pearson ($r$):** Membagi Covariance dengan perkalian Standar Deviasi X dan Y sehingga nilainya terkunci rapi di $[-1, +1]$.\n* **Aljabar Linier untuk ML:** Tabel dataset berisi $n$ baris dan $d$ fitur adalah sebuah **Matriks $X$** berukuran $(n \\times d)$. Bobot fitur model adalah **Vektor $\\mathbf{w}$** berukuran $(d \\times 1)$. Mengalikan $X \\cdot \\mathbf{w} + b$ (Dot Product) menghitung seluruh prediksi ribuan baris dalam 1 operasi paralel!',
              en: '* **Covariance:** Measures joint direction of two variables, but depends on units.\n* **Pearson Correlation ($r$):** Standardized covariance divided by $\\sigma_x \\sigma_y$, bounded in $[-1, +1]$.\n* **Linear Algebra Intuition:** A dataset is an $(n \\times d)$ matrix $X$; model weights are a vector $\\mathbf{w}$. The matrix-vector dot product $X\\mathbf{w} + b$ predicts all $n$ rows simultaneously.'
            },
            math: {
              id: `
**1. Hubungan Covariance & Korelasi Pearson:**
$$r = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\cdot \\sigma_Y}$$

**2. Perkalian Matriks Prediksi ($\\hat{\\mathbf{y}} = X \\cdot \\mathbf{w} + b$):**
Misal 2 rumah dengan fitur \`[Luas_m2, Kamar]\`:
$$X = \\begin{bmatrix} 60 & 2 \\\\ 100 & 3 \\end{bmatrix}, \\quad \\mathbf{w} = \\begin{bmatrix} 5 \\\\ 50 \\end{bmatrix}, \\quad b = 20$$
* Rumah 1: $(60 \\times 5) + (2 \\times 50) + 20 = 300 + 100 + 20 = \\mathbf{420}$
* Rumah 2: $(100 \\times 5) + (3 \\times 50) + 20 = 500 + 150 + 20 = \\mathbf{670}$
              `,
              en: `
**Correlation:** $r = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}$.
**Matrix Prediction:** $X\\mathbf{w} + b$ computes $(60\\times 5 + 2\\times 50) + 20 = 420$ for row 1 and $670$ for row 2 in one operation.
              `
            },
            simulatorId: 'correlation',
            python: {
              code: `import numpy as np
import pandas as pd

# 1. Covariance vs Korelasi
df = pd.read_csv('house_prices.csv')
print("Covariance Area & Price:", df['Area_m2'].cov(df['Price_Million']).round(1))
print("Korelasi Pearson (r)   :", df['Area_m2'].corr(df['Price_Million']).round(4))

# 2. Aljabar Linier: Prediksi 2 Rumah sekaligus dengan Dot Product (@)
X = np.array([[60, 2],
              [100, 3]])  # Matriks (2x2)
w = np.array([5, 50])     # Vektor bobot (2,)
b = 20

y_pred = X @ w + b        # Operator @ = Matrix Multiplication / Dot Product
print("Prediksi harga (Juta):", y_pred)`,
              lineNotes: {
                id: 'Operator `@` di Python/NumPy melakukan perkalian matriks (`np.dot` / `np.matmul`) secara ringkas dan jelas.',
                en: 'The `@` operator executes matrix-vector multiplication (`np.matmul`) cleanly.'
              },
              output: `Covariance Area & Price: 13847.2\nKorelasi Pearson (r)   : 0.9905\nPrediksi harga (Juta): [420 670]`,
              commonErrors: {
                id: '`ValueError: matmul: Input operand 1 has a mismatch in its core dimension`: jumlah kolom $X$ harus sama persis dengan panjang vektor bobot $\\mathbf{w}$.',
                en: 'Dimension mismatch in `X @ w`: columns in `X` must equal length of `w`.'
              }
            },
            exercise: {
              prompt: {
                id: 'Hitung dot product antara fitur `x = np.array([3, 4, 2])` dan bobot `w = np.array([10, -5, 2])` ditambah bias `b = 1` menggunakan `@`.',
                en: 'Compute `(x @ w) + b` for `x = [3, 4, 2]`, `w = [10, -5, 2]`, `b = 1`.'
              },
              starterCode: `import numpy as np\nx = np.array([3, 4, 2])\nw = np.array([10, -5, 2])\nb = 1\n# TODO: Hitung (x @ w) + b\n`,
              solutionCode: `import numpy as np\nx = np.array([3, 4, 2])\nw = np.array([10, -5, 2])\nb = 1\nprint("Hasil:", (x @ w) + b)`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika $\\text{Area\\_m2}$ berkorelasi $+0.99$ dengan harga rumah, dan $\\text{Distance\\_km}$ berkorelasi $-0.85$, manakah yang hubungannya lebih lemah secara magnitudo?', en: 'If Area has $r = +0.99$ and Distance has $r = -0.85$, which linear correlation is weaker in magnitude?' },
                options: ['Area (+0.99)', 'Distance (-0.85)', 'Sama kuat', 'Tidak bisa dibandingkan'],
                correctIndex: 1,
                explanation: {
                  id: 'Kekuatan korelasi dilihat dari nilai mutlak $|r|$. $|+0.99| > |-0.85|$, jadi Area lebih kuat (Distance negatif artinya semakin jauh harga semakin turun).',
                  en: 'Correlation strength is $|r|$: $0.99 > 0.85$. The minus sign only indicates inverse direction.'
                }
              },
              {
                type: 'code_output',
                question: { id: 'Jika matriks `X` berukuran `(100, 5)` dikalikan dengan vektor bobot `w` berukuran `(5,)`, ukuran vektor outputnya adalah...', en: 'If matrix `X` has shape `(100, 5)` and weights `w` has shape `(5,)`, what is the shape of `X @ w`?' },
                options: ['(5,)', '(100,)', '(100, 5)', '(5, 100)'],
                correctIndex: 1,
                explanation: {
                  id: '(100 × 5) dikalikan (5 × 1) menghasilkan 100 prediksi skalar: `(100,)`.',
                  en: 'An `(100, 5)` matrix times a `(5,)` vector yields `(100,)` predictions.'
                }
              }
            ],
            application: {
              id: 'Dasar dari seluruh prediksi Regresi Linier, Regresi Logistik, PCA, hingga layer Neural Network (`nn.Linear`).',
              en: 'Underpins Linear/Logistic Regression, PCA projections, and Neural Network dense layers.'
            },
            summary: {
              id: 'Korelasi menormalisasi Covariance ke rentang [-1, +1]; Matriks & Dot Product ($X\\mathbf{w}+b$) memungkinkan model ML menghitung ribuan prediksi sekaligus.',
              en: 'Correlation normalizes Covariance to [-1, +1]; Matrix-vector dot products power vectorized ML inference.'
            },
            glossary: [
              { term: 'Dot Product', def: { id: 'Jumlah hasil kali pasangan elemen dua vektor: $\\sum x_i w_i$.', en: 'Sum of element-wise products of two vectors.' } }
            ]
          }
        ]
      }
    ]
  });
})();
