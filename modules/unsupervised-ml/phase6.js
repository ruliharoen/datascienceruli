/**
 * PHASE 06 — UNSUPERVISED MACHINE LEARNING
 * M12: Clustering (K-Means, Hierarchical, DBSCAN, Elbow, Silhouette)
 * M13: Dimensionality Reduction (PCA) & Anomaly Detection (Isolation Forest)
 */
(function () {
  DS_CURRICULUM.registerPhase({
    id: 'phase-06',
    number: 6,
    title: { id: 'Fase 06 — Unsupervised Machine Learning', en: 'Phase 06 — Unsupervised Machine Learning' },
    subtitle: {
      id: 'Menemukan kelompok tersembunyi tanpa label (K-Means, Hierarchical, DBSCAN), reduksi dimensi (PCA), dan deteksi anomali (Isolation Forest).',
      en: 'Discover hidden structures without labels (K-Means, Hierarchical, DBSCAN), reduce dimensionality (PCA), and detect anomalies (Isolation Forest).'
    },
    modules: [
      {
        id: 'm12',
        code: 'M12',
        title: { id: 'Clustering (Pengelompokan Tanpa Label)', en: 'Clustering' },
        difficulty: 'Intermediate',
        durationMin: 45,
        prerequisites: { id: 'M07 Feature Scaling', en: 'M07 Feature Scaling' },
        objectives: {
          id: [
            'Menerapkan K-Means Clustering serta menentukan $K$ optimal dengan Elbow Method & Silhouette Score.',
            'Memahami kapan memakai Hierarchical Clustering dan DBSCAN dibanding K-Means.'
          ],
          en: [
            'Apply K-Means Clustering and select $K$ using Elbow Method & Silhouette Score.',
            'Contrast Hierarchical Clustering and DBSCAN against K-Means.'
          ]
        },
        lessons: [
          {
            id: 'm12-l1',
            title: {
              id: 'K-Means, Elbow Method & Silhouette Score',
              en: 'K-Means, Elbow Method & Silhouette Score'
            },
            durationMin: 25,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M07-L2', en: 'M07-L2' },
            objectives: {
              id: [
                'Memahami langkah iteratif K-Means (inisialisasi centroid, assignment jarak, update centroid).',
                'Mengevaluasi kualitas klaster dengan Inertia (Elbow) dan Silhouette Score $[-1, +1]$.'
              ],
              en: [
                'Understand K-Means iterative centroid updates.',
                'Evaluate clustering via Elbow Inertia curves and Silhouette Score $[-1, +1]$.'
              ]
            },
            problem: {
              id: 'Anda punya jutaan data transaksi pengunjung tanpa label "Sultan" atau "Hemat". Bagaimana mesin bisa secara otomatis membagi pelanggan menjadi segmen yang seragam di dalam kelompoknya tetapi berbeda jauh antar kelompok?',
              en: 'Given unlabelled shopper behavior data, how do we automatically group customers into tight, distinct marketing segments?'
            },
            concept: {
              id: '**1. Cara Kerja K-Means:**\n1) Pilih jumlah kelompok $K$. 2) Tempatkan $K$ titik pusat (Centroid) awal. 3) Kelompokkan tiap titik ke centroid terdekat (jarak Euclidean). 4) Geser centroid ke rata-rata posisi anggotanya. Ulangi hingga stabil.\n**2. Wajib Scaling:** Karena K-Means mengukur jarak, fitur WAJIB distandardisasi (`StandardScaler`) terlebih dahulu!\n**3. Menentukan $K$:**\n* **Elbow Method:** Plot *Inertia* (total jarak kuadrat dalam klaster) untuk $K=1..8$. Pilih titik tekukan "siku" di mana penurunan inertia mulai melambat.\n* **Silhouette Score:** Mengukur seberapa dekat titik dengan klasternya sendiri dibanding klaster tetangga terdekat ($+1$ sangat rapi, $0$ tumpang tindih, $-1$ salah klaster).\n**4. Keterbatasan:** K-Means harus diberi tahu $K$ di depan, mengasumsikan bentuk klaster bulat (spherical), dan sensitif terhadap outlier.',
              en: '**K-Means:** Iteratively assigns points to nearest centroids and recomputes centroids until convergence. Requires `StandardScaler`. Select $K$ with **Elbow Method** (inertia bend) and **Silhouette Score** ($+1$ well-separated).\n**Limitations:** Requires pre-specifying $K$, assumes convex spherical clusters, and is sensitive to outliers.'
            },
            math: {
              id: `
**1. Inertia (Within-Cluster Sum of Squares):**
$$\\text{Inertia} = \\sum_{k=1}^{K} \\sum_{x_i \\in C_k} \\|x_i - \\mu_k\\|^2$$

**2. Silhouette Score per Titik ($s_i$):**
$$s_i = \\frac{b_i - a_i}{\\max(a_i, b_i)}$$
* $a_i$ = rata-rata jarak ke teman satu klaster (ingin sekecil mungkin).
* $b_i$ = rata-rata jarak ke klaster tetangga terdekat (ingin sebesar mungkin).
* Jika $a_i = 2, b_i = 10 \\Rightarrow s_i = \\frac{10 - 2}{10} = \\mathbf{+0.80}$ (Bagus sekali!).
              `,
              en: `
**Inertia:** $\\sum \\|x_i - \\mu_k\\|^2$ | **Silhouette:** $s_i = \\frac{b_i - a_i}{\\max(a_i, b_i)} \\in [-1, 1]$.
              `
            },
            simulatorId: 'kmeans',
            python: {
              code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

df = pd.read_csv('segmentation.csv')
X = StandardScaler().fit_transform(df[['AnnualIncome_k', 'SpendingScore']])

inertias, sils = [], []
K_range = range(2, 7)
for k in K_range:
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(X)
    inertias.append(km.inertia_)
    sils.append(silhouette_score(X, km.labels_))
    print(f"K={k} -> Inertia: {km.inertia_:5.1f} | Silhouette: {sils[-1]:.3f}")

fig, axes = plt.subplots(1, 2, figsize=(8.5, 3.2))
axes[0].plot(list(K_range), inertias, marker='o', color='#0f172a')
axes[0].set_title('Elbow Method (Inertia)')
axes[1].plot(list(K_range), sils, marker='s', color='#2563eb')
axes[1].set_title('Silhouette Score')
plt.tight_layout()
plt.show()`,
              lineNotes: {
                id: 'Looping $K=2..6$ menghitung baik Inertia (Elbow) maupun Silhouette Score untuk memastikan pemilihan jumlah klaster yang paling objektif.',
                en: 'Sweeping $K=2..6$ evaluates both Elbow Inertia and Silhouette Score simultaneously.'
              },
              output: `K=2 -> Inertia:  24.8 | Silhouette: 0.435\nK=3 -> Inertia:  12.4 | Silhouette: 0.562\nK=4 -> Inertia:   5.1 | Silhouette: 0.701\nK=5 -> Inertia:   1.9 | Silhouette: 0.785`,
              commonErrors: {
                id: 'Menjalankan K-Means pada fitur mentah seperti `Umur (20-50)` dan `Gaji (15.000.000)` tanpa scaling membuat pengelompokan hanya melihat Gaji dan mengabaikan Umur.',
                en: 'Running K-Means on unscaled features makes large-scale columns dominate Euclidean distance.'
              }
            },
            exercise: {
              prompt: {
                id: 'Latih `KMeans(n_clusters=4, n_init=10, random_state=42)` pada `segmentation.csv` yang sudah di-scale, lalu hitung rata-rata `AnnualIncome_k` dan `SpendingScore` tiap klaster.',
                en: 'Fit `KMeans(n_clusters=4)` on scaled `segmentation.csv` and print mean income & spending per cluster.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\ndf = pd.read_csv('segmentation.csv')\n# TODO: Scale, fit_predict cluster, groupby('Cluster').mean()\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\ndf = pd.read_csv('segmentation.csv')\nX_sc = StandardScaler().fit_transform(df[['AnnualIncome_k', 'SpendingScore']])\ndf['Cluster'] = KMeans(n_clusters=4, n_init=10, random_state=42).fit_predict(X_sc)\nprint(df.groupby('Cluster')[['AnnualIncome_k', 'SpendingScore']].mean().round(1))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Jika nilai Silhouette Score suatu klaster mendekati `+1.0`, artinya...', en: 'A Silhouette Score near `+1.0` indicates...' },
                options: [
                  'Klaster saling tumpang tindih parah',
                  'Data berada di klaster yang salah',
                  'Titik sangat rapat di dalam klasternya dan terpisah jauh dari klaster lain',
                  'Model mengalami overfitting'
                ],
                correctIndex: 2,
                explanation: {
                  id: 'Nilai $+1$ berarti jarak intra-klaster ($a$) jauh lebih kecil dibanding jarak ke klaster tetangga ($b$).',
                  en: '$+1$ signifies tight intra-cluster cohesion and clear separation from neighboring clusters.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: K-Means termasuk algoritma Supervised Learning karena kita menentukan jumlah klaster $K$.', en: 'True or False: K-Means is a Supervised algorithm because we choose the number of clusters $K$.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah! K-Means adalah Unsupervised Learning karena data tidak memiliki label target `y` yang benar.',
                  en: 'False! K-Means is Unsupervised because no target labels `y` exist in training data.'
                }
              }
            ],
            application: {
              id: 'Segmentasi pelanggan e-commerce, pengelompokan dokumen berita, dan zonasi wilayah pengiriman logistik.',
              en: 'Customer persona segmentation, document clustering, and logistics zone optimization.'
            },
            summary: {
              id: 'K-Means mengelompokkan data tak berlabel ke $K$ klaster berbasis jarak pada fitur terskala, divalidasi oleh kurva Elbow dan Silhouette Score.',
              en: 'K-Means groups unlabelled scaled features into $K$ clusters validated by Elbow and Silhouette metrics.'
            },
            glossary: [
              { term: 'Centroid', def: { id: 'Titik rata-rata pusat sebuah klaster pada K-Means.', en: 'Mean center coordinate of a K-Means cluster.' } }
            ]
          },
          {
            id: 'm12-l2',
            title: {
              id: 'Hierarchical Clustering & DBSCAN (Bentuk Bebas & Noise)',
              en: 'Hierarchical Clustering & DBSCAN (Arbitrary Shapes & Noise)'
            },
            durationMin: 20,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M12-L1', en: 'M12-L1' },
            objectives: {
              id: [
                'Memahami Hierarchical Clustering (Agglomerative) dan Dendrogram.',
                'Memahami DBSCAN yang mampu menemukan klaster berbentuk melengkung dan menandai outlier sebagai noise (`-1`).'
              ],
              en: [
                'Understand Agglomerative Hierarchical Clustering and Dendrograms.',
                'Use DBSCAN to discover non-spherical clusters and isolate noise points (`-1`).'
              ]
            },
            problem: {
              id: 'K-Means gagal total jika data membentuk pola melengkung (seperti bulan sabit atau cincin konsentris) atau memiliki banyak titik noise acak karena setiap outlier tetap dipaksa masuk ke salah satu klaster!',
              en: 'K-Means fails on crescent/ring shapes and forces extreme noise points into valid clusters. Hierarchical and DBSCAN solve these limitations.'
            },
            concept: {
              id: '* **Hierarchical Clustering (Agglomerative):** Memulai tiap titik sebagai klaster sendiri, lalu secara bertahap menggabungkan dua klaster terdekat dari bawah ke atas hingga membentuk pohon silsilah (**Dendrogram**). Kelebihan: tidak wajib menentukan $K$ di awal (bisa memotong dendrogram di ketinggian mana saja).\n* **DBSCAN (Density-Based):** Mengelompokkan titik yang berkerumun padat (berdasarkan radius `eps` dan jumlah minimum tetangga `min_samples`).\n  - *Kelebihan unik:* Tidak perlu menebak $K$, bisa membentuk klaster berkelok-kelok bebas, dan titik yang terisolasi di daerah sepi otomatis diberi label **`-1` (Noise/Outlier)**!',
              en: '* **Agglomerative Hierarchical Clustering:** Bottom-up merging of closest pairs forming a Dendrogram tree.\n* **DBSCAN:** Density-based clustering driven by neighborhood radius `eps` and `min_samples`. Discovers arbitrary shapes, needs no $K$, and flags sparse outliers as `-1`.'
            },
            math: {
              id: `
**Logika Kepadatan DBSCAN:**
* **Core Point:** Titik yang memiliki minimal \`min_samples\` tetangga dalam radius \`eps\`.
* **Border Point:** Berada dalam radius \`eps\` milik Core Point, tapi tetangganya sendiri kurang dari \`min_samples\`.
* **Noise Point (Label \`-1\`):** Bukan Core dan tidak terjangkau oleh Core Point mana pun!
              `,
              en: `
**DBSCAN Point Types:** Core ($\ge \\text{min\\_samples}$ neighbors within \`eps\`), Border (reachable from Core), Noise (\`-1\`).
              `
            },
            simulatorId: 'kmeans',
            python: {
              code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_moons
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import DBSCAN, AgglomerativeClustering

# Data melengkung (bulan sabit) yang gagal dikelompokkan oleh K-Means
X, _ = make_moons(n_samples=120, noise=0.06, random_state=42)
# Tambah 4 titik outlier ekstrem
X = np.vstack([X, [[2.5, 2.5], [-2.0, 2.0], [2.2, -1.5], [-1.8, -1.5]]])
X_sc = StandardScaler().fit_transform(X)

db = DBSCAN(eps=0.35, min_samples=4)
labels = db.fit_predict(X_sc)

print("Label unik DBSCAN (-1 = Noise):", np.unique(labels))
print("Jumlah titik Noise terdeteksi :", (labels == -1).sum())

plt.figure(figsize=(6, 3.8))
plt.scatter(X_sc[:, 0], X_sc[:, 1], c=labels, cmap='viridis', s=45, edgecolors='k')
plt.title('DBSCAN: Klaster Melengkung + Deteksi Noise (-1)')
plt.show()`,
              lineNotes: {
                id: 'DBSCAN berhasil memisahkan dua bulan sabit dan menandai 4 titik ekstrem di pojok sebagai noise (`-1`) tanpa diberi tahu jumlah klaster.',
                en: 'DBSCAN cleanly separates the two moon shapes while isolating the 4 distant outliers as `-1`.'
              },
              output: `Label unik DBSCAN (-1 = Noise): [-1  0  1]\nJumlah titik Noise terdeteksi : 4`,
              commonErrors: {
                id: 'Menyetel `eps` terlalu kecil di DBSCAN membuat hampir semua titik dianggap noise (`-1`); `eps` terlalu besar menggabungkan semua klaster jadi satu (`0`).',
                en: 'Too small `eps` marks everything as `-1` noise; too large `eps` merges everything into one cluster.'
              }
            },
            exercise: {
              prompt: {
                id: 'Terapkan `AgglomerativeClustering(n_clusters=4)` pada fitur ter-scale dari `segmentation.csv` dan tampilkan jumlah anggota per klaster.',
                en: 'Run `AgglomerativeClustering(n_clusters=4)` on scaled `segmentation.csv` and print cluster sizes.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import AgglomerativeClustering\ndf = pd.read_csv('segmentation.csv')\n# TODO: Scale & fit_predict AgglomerativeClustering(n_clusters=4)\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import AgglomerativeClustering\ndf = pd.read_csv('segmentation.csv')\nX_sc = StandardScaler().fit_transform(df[['AnnualIncome_k', 'SpendingScore']])\nlabels = AgglomerativeClustering(n_clusters=4).fit_predict(X_sc)\nprint(pd.Series(labels).value_counts().sort_index())`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Pada Scikit-Learn `DBSCAN`, label angka berapakah yang diberikan kepada titik data yang dianggap Noise/Outlier?', en: 'In Scikit-Learn `DBSCAN`, which label denotes Noise/Outliers?' },
                options: ['0', '999', '-1', 'None'],
                correctIndex: 2,
                explanation: {
                  id: 'DBSCAN menandai seluruh titik terisolasi yang tidak termasuk klaster padat mana pun dengan label `-1`.',
                  en: 'DBSCAN assigns `-1` to sparse noise points outside dense clusters.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Algoritma mana yang menghasilkan struktur pohon hirarki (Dendrogram) tanpa wajib menentukan $K$ sebelum melatih?', en: 'Which clustering algorithm produces a Dendrogram hierarchy without requiring $K$ before fitting?' },
                options: ['K-Means', 'Hierarchical Clustering', 'Linear Regression', 'Logistic Regression'],
                correctIndex: 1,
                explanation: {
                  id: 'Hierarchical Clustering membangun pohon penggabungan (Dendrogram) yang dapat dipotong di level mana pun.',
                  en: 'Hierarchical Clustering builds a full merge tree (Dendrogram) cuttable at any level.'
                }
              }
            ],
            application: {
              id: 'Pengelompokan titik koordinat GPS pengemudi/hotspot (DBSCAN) dan taksonomi genetik/dokumen (Hierarchical).',
              en: 'Spatial GPS hotspot clustering (DBSCAN) and taxonomy tree discovery (Hierarchical).'
            },
            summary: {
              id: 'Gunakan K-Means untuk klaster bulat cepat, Hierarchical untuk silsilah Dendrogram, dan DBSCAN untuk bentuk bebas serta penyaringan noise otomatis.',
              en: 'Use K-Means for fast spherical clusters, Hierarchical for Dendrograms, and DBSCAN for arbitrary shapes and noise isolation.'
            },
            glossary: [
              { term: 'Dendrogram', def: { id: 'Diagram pohon yang memperlihatkan urutan penggabungan klaster pada Hierarchical Clustering.', en: 'Tree diagram illustrating nested cluster merges.' } }
            ]
          }
        ]
      },

      {
        id: 'm13',
        code: 'M13',
        title: { id: 'Reduksi Dimensi (PCA) & Deteksi Anomali', en: 'Dimensionality Reduction & Anomaly Detection' },
        difficulty: 'Intermediate',
        durationMin: 40,
        prerequisites: { id: 'M06 Linear Algebra & M12', en: 'M06 Linear Algebra & M12' },
        objectives: {
          id: [
            'Memahami intuisi Principal Component Analysis (PCA) dan Explained Variance Ratio.',
            'Mendeteksi transaksi atau observasi mencurigakan menggunakan Isolation Forest.'
          ],
          en: [
            'Understand PCA projection intuition and Explained Variance Ratio.',
            'Detect anomalies and outliers in multi-dimensional data with Isolation Forest.'
          ]
        },
        lessons: [
          {
            id: 'm13-l1',
            title: {
              id: 'PCA (Reduksi Dimensi) & Anomaly Detection (Isolation Forest)',
              en: 'PCA (Dimensionality Reduction) & Isolation Forest (Anomaly Detection)'
            },
            durationMin: 40,
            difficulty: 'Intermediate',
            prerequisites: { id: 'M07 & M12', en: 'M07 & M12' },
            objectives: {
              id: [
                'Memeras puluhan fitur berkorelasi menjadi beberapa Principal Component (PC1, PC2) tanpa kehilangan banyak informasi.',
                'Memahami mengapa Isolation Forest memisahkan anomali jauh lebih cepat di ruang berdimensi tinggi.'
              ],
              en: [
                'Compress correlated high-dimensional features into Principal Components preserving maximum variance.',
                'Understand how Isolation Forest isolates anomalies via random tree splits.'
              ]
            },
            problem: {
              id: '1) Anda memiliki 50 kolom sensor yang mustahil digambar di grafik 2D—PCA memadatkannya menjadi 2 sumbu utama untuk visualisasi atau mempercepat training.\n2) Bagaimana mendeteksi penipuan atau kerusakan mesin yang langka ketika Anda bahkan tidak punya contoh label kecurangannya? Isolation Forest menemukan titik yang "mudah diasingkan".',
              en: '1) Compressing 50 correlated columns into 2 axes for visualization/speed (PCA).\n2) Flagging rare fraud/failures without labels across many dimensions (Isolation Forest).'
            },
            concept: {
              id: '**A. PCA (Principal Component Analysis):**\n* **Intuisi:** Bayangkan memotret teko 3D agar bentuknya tetap terlihat jelas di foto 2D—Anda memutar sudut kamera ke arah dengan **sebaran/varians terbesar**. PC1 menangkap arah variasi terbesar, PC2 menangkap variasi terbesar berikutnya yang tegak lurus (orthogonal) terhadap PC1.\n* **Wajib Scaling:** Selalu pakai `StandardScaler` sebelum PCA, jika tidak fitur berskala jutaan akan memonopoli PC1.\n\n**B. Anomaly Detection (Isolation Forest):**\n* **Intuisi:** Membangun pohon pemisah acak. Titik **normal** berkerumun padat sehingga butuh banyak pemotongan (*path length* panjang) untuk mengisolasinya. Titik **anomali** berdiri sendirian di pinggiran sehingga langsung terisolasi hanya dalam 1–2 potongan (*path length* pendek)!',
              en: '**PCA:** Rotates axes onto orthogonal directions of maximum variance (PC1, PC2...). Always standardize features first!\n**Isolation Forest:** Randomly partitions features; sparse anomalies are isolated near the root in far fewer splits than dense normal points.'
            },
            math: {
              id: `
**Explained Variance Ratio pada PCA:**
Jika total varians data = 10.0, dan:
* $\\text{PC}_1$ menangkap varians $= 7.2 \\Rightarrow \\frac{7.2}{10} = \\mathbf{72\\%}$
* $\\text{PC}_2$ menangkap varians $= 2.0 \\Rightarrow \\frac{2.0}{10} = \\mathbf{20\\%}$
Dengan hanya menyimpan 2 komponen ($\text{PC}_1 + \text{PC}_2$), kita sudah mempertahankan **$92\\%$ informasi asli**!
              `,
              en: `
**Explained Variance Ratio:** Fraction of total dataset variance captured by each Principal Component ($\\text{PC}_1 + \\text{PC}_2 = 92\\%$).
              `
            },
            simulatorId: 'pca',
            python: {
              code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.ensemble import IsolationForest

df = pd.read_csv('house_prices.csv')
X = df[['Area_m2', 'Bedrooms', 'Age_Years', 'Distance_km']]
X_sc = StandardScaler().fit_transform(X)

# 1. PCA: Kompres 4 fitur -> 2 komponen utama
pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_sc)
print("Explained Variance Ratio (PC1, PC2):", pca.explained_variance_ratio_.round(3))
print("Total Informasi Tersimpan:", round(pca.explained_variance_ratio_.sum()*100, 1), "%")

# 2. Isolation Forest (deteksi 10% properti paling tak lazim)
iso = IsolationForest(contamination=0.1, random_state=42)
anom_pred = iso.fit_predict(X_sc)  # 1 = Normal, -1 = Anomali
print("Jumlah Anomali Terdeteksi:", (anom_pred == -1).sum())

plt.figure(figsize=(6, 3.8))
plt.scatter(X_pca[anom_pred==1, 0], X_pca[anom_pred==1, 1], c='#2563eb', label='Normal', s=55)
plt.scatter(X_pca[anom_pred==-1, 0], X_pca[anom_pred==-1, 1], c='#ef4444', marker='X', label='Anomali', s=90)
plt.xlabel('PC1')
plt.ylabel('PC2')
plt.title('Visualisasi PCA 2D + Anomali Isolation Forest')
plt.legend()
plt.show()`,
              lineNotes: {
                id: 'PCA memproyeksikan 4 fitur rumah ke bidang 2D (PC1, PC2) sambil mempertahankan >90% variasi data; Isolation Forest menandai titik ekstrem (`-1`) dengan silang merah.',
                en: 'PCA projects 4 house features into 2D capturing >90% variance while Isolation Forest flags extreme observations (`-1`).'
              },
              output: `Explained Variance Ratio (PC1, PC2): [0.806 0.123]\nTotal Informasi Tersimpan: 92.9 %\nJumlah Anomali Terdeteksi: 3`,
              commonErrors: {
                id: 'Mengira komponen PCA (`PC1`, `PC2`) masih mudah dibaca seperti kolom asli—padahal tiap PC adalah kombinasi linear berbobot dari semua fitur asli (interpretasi fitur asli berkurang).',
                en: 'Expecting `PC1` to map to a single raw feature—each PC is a linear combination of all standardized features.'
              }
            },
            exercise: {
              prompt: {
                id: 'Terapkan `PCA(n_components=2)` pada fitur ter-scale dari `churn.csv` (`Tenure_Months, MonthlyCharge, SupportTickets`) dan cek berapa total % varians yang tersimpan.',
                en: 'Fit `PCA(n_components=2)` on scaled `churn.csv` numeric features and print cumulative explained variance %.'
              },
              starterCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\ndf = pd.read_csv('churn.csv')\n# TODO: Scale & PCA(n_components=2)\n`,
              solutionCode: `import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\ndf = pd.read_csv('churn.csv')\nX_sc = StandardScaler().fit_transform(df[['Tenure_Months', 'MonthlyCharge', 'SupportTickets']])\npca = PCA(n_components=2).fit(X_sc)\nprint("Ratios:", pca.explained_variance_ratio_.round(3))\nprint("Total %:", round(pca.explained_variance_ratio_.sum()*100, 1))`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Mengapa fitur harus distandardisasi (`StandardScaler`) sebelum menjalankan PCA?', en: 'Why must features be standardized prior to PCA?' },
                options: [
                  'Agar fitur berskala besar (misal Gaji jutaan) tidak mendominasi arah varians Principal Component',
                  'Agar jumlah baris menjadi dua kali lipat',
                  'Karena PCA hanya menerima angka positif',
                  'Untuk mengubah data menjadi label 0/1'
                ],
                correctIndex: 0,
                explanation: {
                  id: 'PCA memaksimalkan varians; fitur dengan satuan jutaan punya varians raksasa yang menenggelamkan fitur bersatuan kecil jika tidak di-scale.',
                  en: 'PCA maximizes variance, so unscaled large-magnitude features overpower small-scale features.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Dalam Isolation Forest, titik anomali umumnya membutuhkan jumlah split pohon lebih SEDIKIT untuk terisolasi dibanding titik normal.', en: 'True or False: In Isolation Forest, anomalies generally require FEWER tree splits to isolate than normal points.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 0,
                explanation: {
                  id: 'Benar! Karena berada di area sepi/ekstrem, titik anomali cepat terpisah di dekat akar pohon.',
                  en: 'True! Sparse anomalies are quickly separated near the root of random partition trees.'
                }
              }
            ],
            application: {
              id: 'Visualisasi data berdimensi tinggi (PCA), kompresi fitur, dan deteksi anomali mesin industri / kecurangan transaksi (Isolation Forest).',
              en: 'High-dimensional embedding visualization (PCA) and industrial sensor / fraud anomaly detection (Isolation Forest).'
            },
            summary: {
              id: 'PCA memadatkan fitur berkorelasi ke komponen bervarians tertinggi; Isolation Forest mendeteksi anomali berdasarkan kedalaman pemisahan acak yang dangkal.',
              en: 'PCA compresses correlated dimensions by variance; Isolation Forest flags anomalies via short random isolation paths.'
            },
            glossary: [
              { term: 'Explained Variance', def: { id: 'Persentase informasi/variasi dataset asli yang dipertahankan oleh komponen PCA.', en: 'Percentage of original dataset variance retained by PCA components.' } }
            ]
          }
        ]
      }
    ]
  });
})();
