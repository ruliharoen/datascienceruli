/**
 * PHASE 01 — PYTHON FOUNDATION
 * M01: Python Essentials
 * M02: NumPy and Pandas
 */
(function () {
  DS_CURRICULUM.registerPhase({
    id: 'phase-01',
    number: 1,
    title: { id: 'Fase 01 — Fondasi Python', en: 'Phase 01 — Python Foundation' },
    subtitle: {
      id: 'Menguasai sintaks Python esensial, struktur data, vektorisasi NumPy, dan manipulasi tabel Pandas.',
      en: 'Master essential Python syntax, data structures, NumPy vectorization, and Pandas table manipulation.'
    },
    modules: [
      {
        id: 'm01',
        code: 'M01',
        title: { id: 'Python Essentials', en: 'Python Essentials' },
        difficulty: 'Beginner',
        durationMin: 40,
        prerequisites: { id: 'Tidak ada (Mulai di sini)', en: 'None (Start here)' },
        objectives: {
          id: [
            'Memahami variabel, tipe data dasar, dan operator aritmatika/logika di Python.',
            'Memilih struktur data yang tepat: List, Tuple, Dictionary, dan Set.',
            'Menulis percabangan (if/elif/else), perulangan (for/while), fungsi, dan try/except.'
          ],
          en: [
            'Understand variables, primitive data types, and arithmetic/logical operators.',
            'Choose appropriate structures: List, Tuple, Dictionary, and Set.',
            'Write conditionals, loops, reusable functions, and basic try/except error handling.'
          ]
        },
        lessons: [
          {
            id: 'm01-l1',
            title: {
              id: 'Variabel, Tipe Data, Operator & Struktur Data',
              en: 'Variables, Data Types, Operators & Data Structures'
            },
            durationMin: 20,
            difficulty: 'Beginner',
            prerequisites: { id: 'Tidak ada', en: 'None' },
            objectives: {
              id: [
                'Membedakan int, float, str, dan bool serta operator Python (+, /, //, %, **).',
                'Menggunakan List (dapat diubah), Tuple (tetap), Dictionary (key-value), dan Set (unik).'
              ],
              en: [
                'Distinguish int, float, str, bool and Python operators (+, /, //, %, **).',
                'Use List (mutable), Tuple (immutable), Dictionary (key-value), and Set (unique).'
              ]
            },
            problem: {
              id: 'Saat mengolah data transaksi di aplikasi bisnis, kita perlu menyimpan harga (desimal), jumlah unit (bulat), nama produk (teks), dan memetakan ID pelanggan ke profilnya tanpa duplikasi.',
              en: 'When processing business transactions, we need to store prices (floats), unit counts (ints), product names (strings), and map customer IDs to profiles without duplicates.'
            },
            concept: {
              id: 'Di Python, Anda tidak perlu mendeklarasikan tipe variabel secara manual seperti C/Java; Python menebak tipenya otomatis (dynamic typing). Untuk menyimpan kumpulan data: gunakan **List** `[1, 2, 3]` untuk urutan yang bisa diubah, **Tuple** `(10, 20)` untuk data yang terkunci, **Dictionary** `{"nama": "Ruli", "skor": 95}` untuk lookup cepat berbasis kunci, dan **Set** `{1, 2, 3}` untuk menyaring nilai unik secara instan.\n\n**Kesalahan umum pemula:** Mengira `a / b` menghasilkan bilangan bulat. Di Python 3, `/` selalu menghasilkan float (`5 / 2 == 2.5`), sedangkan `//` adalah pembagian bulat (`5 // 2 == 2`).',
              en: 'Python uses dynamic typing. Store ordered mutable collections in **Lists** `[1, 2]`, immutable records in **Tuples** `(10, 20)`, key-value mappings in **Dictionaries** `{"name": "Ruli"}`, and unique elements in **Sets** `{1, 2}`.\n\n**Common misconception:** In Python 3, `/` always returns a float (`5 / 2 == 2.5`), while `//` performs floor integer division.'
            },
            math: {
              id: `
**Operator Penting untuk Data Science:**
* Pembagian Desimal: $a / b$ (Contoh: $7 / 2 = 3.5$)
* Pembagian Bulat (Floor Division): $a // b$ (Contoh: $7 // 2 = 3$)
* Sisa Bagi (Modulo): $a \\bmod b$ ditulis \`a % b\` (Contoh: $7 \\% 2 = 1$)
* Pangkat: $a^b$ ditulis \`a ** b\` (Contoh: $3^2 = 3 ** 2 = 9$)

**Hitungan Manual Indexing List (Dimulai dari 0!):**
List \`skor = [80, 90, 75, 95]\`
* \`skor[0]\` = 80 (elemen pertama)
* \`skor[-1]\` = 95 (elemen terakhir)
* Rata-rata manual = $\\frac{80 + 90 + 75 + 95}{4} = \\frac{340}{4} = 85.0$
              `,
              en: `
**Key Operators in Data Science:**
* True division: \`7 / 2 = 3.5\`
* Floor division: \`7 // 2 = 3\`
* Modulo remainder: \`7 % 2 = 1\`
* Exponent: $3^2$ is written \`3 ** 2 = 9\`

**Zero-Based Indexing:**
\`scores = [80, 90, 75, 95]\` -> \`scores[0] = 80\`, \`scores[-1] = 95\`. Mean = $(80+90+75+95)/4 = 85.0$.
              `
            },
            simulatorId: 'mean-median',
            python: {
              code: `# 1. Variabel & Tipe Data
product_name = "Laptop Pro"
unit_price = 1250.50       # float
quantity = 3               # int
is_member = True           # bool

# 2. Operator Aritmatika
gross_total = unit_price * quantity
discount = gross_total * 0.10 if is_member else 0.0
net_total = gross_total - discount
print(f"Produk: {product_name} | Net Total: \${net_total:.2f}")

# 3. List, Tuple, Set, Dictionary
daily_orders = [12, 15, 12, 20, 18]
unique_orders = set(daily_orders)  # Hilangkan duplikat
dimensions = (1920, 1080)          # Tuple tetap
customer = {"id": "C01", "city": "Jakarta", "orders": daily_orders}

print("Unique orders:", unique_orders)
print("Customer city:", customer["city"])
print("Rata-rata order:", sum(daily_orders) / len(daily_orders))`,
              lineNotes: {
                id: 'Baris 8 memakai conditional expression untuk diskon member. Baris 14 memakai `set()` untuk membuang nilai 12 yang duplikat. Baris 20 menghitung rata-rata dengan `sum() / len()`.',
                en: 'Line 8 computes member discount inline. Line 14 deduplicates values with `set()`. Line 20 computes average using `sum() / len()`.'
              },
              output: `Produk: Laptop Pro | Net Total: \$3376.35\nUnique orders: {18, 20, 12, 15}\nCustomer city: Jakarta\nRata-rata order: 15.4`,
              commonErrors: {
                id: '`KeyError` muncul jika mengakses key dictionary yang tidak ada (gunakan `customer.get("key", default)` agar aman). `TypeError` muncul jika menjumlahkan string dengan int.',
                en: '`KeyError` occurs on missing dict keys (use `.get()`). `TypeError` happens when adding str + int.'
              }
            },
            exercise: {
              prompt: {
                id: 'Buat dictionary `produk` berisi list harga `[100, 200, 150, 200]`, lalu hitung jumlah total, rata-rata, dan berapa banyak harga uniknya.',
                en: 'Create a dict with prices `[100, 200, 150, 200]`, then print total sum, mean, and unique price count.'
              },
              starterCode: `prices = [100, 200, 150, 200]\n# TODO: Hitung total, rata-rata, dan jumlah nilai unik\n`,
              solutionCode: `prices = [100, 200, 150, 200]\ntotal = sum(prices)\nmean_price = total / len(prices)\nunique_count = len(set(prices))\nprint(f"Total: {total}, Mean: {mean_price}, Unique: {unique_count}")`
            },
            quiz: [
              {
                type: 'code_output',
                question: { id: 'Apa output dari `print(9 // 2, 9 % 2)` di Python?', en: 'What does `print(9 // 2, 9 % 2)` output?' },
                options: ['4.5 1', '4 1', '4 0', '5 1'],
                correctIndex: 1,
                explanation: {
                  id: '`9 // 2` adalah pembagian bulat ke bawah (= 4), dan `9 % 2` adalah sisa pembagian (= 1).',
                  en: '`9 // 2` is floor division (4) and `9 % 2` is remainder (1).'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Elemen di dalam Tuple bisa diubah langsung dengan `my_tuple[0] = 99`.', en: 'True or False: Elements inside a Tuple can be modified via `my_tuple[0] = 99`.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah. Tuple bersifat immutable (tidak dapat diubah setelah dibuat); mencoba mengubahnya akan memicu `TypeError`.',
                  en: 'False. Tuples are immutable; modifying an element raises a `TypeError`.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Struktur data mana yang paling tepat untuk memetakan `CustomerID` ke profil pelanggan?', en: 'Which structure best maps `CustomerID` to customer profiles?' },
                options: ['List', 'Set', 'Dictionary', 'Tuple'],
                correctIndex: 2,
                explanation: {
                  id: 'Dictionary menyimpan pasangan key-value dengan pencarian rata-rata $O(1)$ berbasis kunci.',
                  en: 'Dictionaries store key-value pairs with fast $O(1)$ average key lookup.'
                }
              }
            ],
            application: {
              id: 'Menyimpan konfigurasi pipeline ML (hyperparameter dalam Dictionary), daftar nama kolom fitur (List), dan menyaring kategori unik (Set).',
              en: 'Storing ML hyperparameter configs (Dictionary), feature column lists (List), and extracting unique categories (Set).'
            },
            summary: {
              id: 'Python menggunakan tipe data dinamis. List untuk urutan fleksibel, Tuple untuk data terkunci, Dictionary untuk key-value, dan Set untuk elemen unik.',
              en: 'Python infers types dynamically. Use Lists for mutable sequences, Tuples for constants, Dicts for key-value lookup, and Sets for uniqueness.'
            },
            glossary: [
              { term: 'Mutable', def: { id: 'Bisa diubah isinya setelah dibuat (List, Dict, Set).', en: 'Can be modified after creation (List, Dict, Set).' } },
              { term: 'Immutable', def: { id: 'Tidak bisa diubah setelah dibuat (Tuple, String, Int).', en: 'Cannot be altered after creation (Tuple, String, Int).' } }
            ]
          },
          {
            id: 'm01-l2',
            title: {
              id: 'Kondisional, Loop, Fungsi & Error Handling',
              en: 'Conditionals, Loops, Functions & Error Handling'
            },
            durationMin: 20,
            difficulty: 'Beginner',
            prerequisites: { id: 'M01-L1', en: 'M01-L1' },
            objectives: {
              id: [
                'Mengontrol alur logika dengan `if / elif / else`.',
                'Mengiterasi kumpulan data dengan `for`, `while`, dan List Comprehension.',
                'Membungkus logika pembersihan data ke dalam fungsi `def` dengan `try / except`.'
              ],
              en: [
                'Control logic flow using `if / elif / else`.',
                'Iterate data using `for`, `while`, and List Comprehensions.',
                'Encapsulate reusable cleaning logic in functions with `try / except`.'
              ]
            },
            problem: {
              id: 'Data mentah dari formulir sering mengandung teks aneh seperti `"N/A"` di kolom harga. Jika langsung dikonversi ke angka, program akan crash kecuali kita memakai fungsi yang aman dengan `try/except`.',
              en: 'Raw survey data often contains strings like `"N/A"` in numeric columns. Converting them directly crashes scripts unless wrapped safely in a function with `try/except`.'
            },
            concept: {
              id: 'Fungsi (`def`) mencegah duplikasi kode saat membersihkan ratusan kolom. List Comprehension `[x * 2 for x in angka if x > 0]` adalah cara Python yang ringkas dan cepat untuk memfilter sekaligus mentransformasi list. Blok `try / except` menangkap error (seperti `ValueError` atau `ZeroDivisionError`) sehingga pipeline data tetap berjalan tanpa berhenti mendadak.',
              en: 'Functions (`def`) eliminate duplicate cleaning code. List comprehensions `[x * 2 for x in nums if x > 0]` combine filtering and mapping concisely. `try / except` catches runtime exceptions cleanly.'
            },
            math: {
              id: `
**Logika Transformasi Linear via Fungsi:**
Misalkan kita ingin mengubah nilai mentah $x$ ke skala 0–100 dengan fungsi:
$$f(x) = \\frac{x}{x_{\\max}} \\times 100$$
* Jika $x_{\\max} = 0$, terjadi pembagian nol ($\\frac{x}{0}$ -> \`ZeroDivisionError\`).
* Dengan \`if x_max == 0: return 0\`, fungsi kita tetap aman untuk semua input!
              `,
              en: `
**Safe Scaling Function:**
$$f(x) = \\frac{x}{x_{\\max}} \\times 100$$
Guarding against $x_{\\max} = 0$ prevents \`ZeroDivisionError\`.
              `
            },
            simulatorId: 'histogram',
            python: {
              code: `def safe_parse_float(raw_value, default=None):
    """Konversi teks ke float secara aman tanpa crash."""
    try:
        return float(raw_value)
    except (ValueError, TypeError):
        return default

raw_prices = ["120.5", "N/A", "85.0", "", "210.0"]
cleaned = [safe_parse_float(p) for p in raw_prices]
valid_prices = [p for p in cleaned if p is not None]

# Klasifikasi harga dengan if/elif/else
labels = []
for p in valid_prices:
    if p >= 200:
        labels.append("Premium")
    elif p >= 100:
        labels.append("Standard")
    else:
        labels.append("Budget")

print("Cleaned:", cleaned)
print("Labels :", list(zip(valid_prices, labels)))`,
              lineNotes: {
                id: 'Fungsi `safe_parse_float` menangkap `ValueError` jika teks bukan angka. Baris 9 & 10 memakai List Comprehension untuk konversi lalu menyaring `None`.',
                en: '`safe_parse_float` catches invalid strings safely. Lines 9-10 use List Comprehensions to convert and filter out `None`.'
              },
              output: `Cleaned: [120.5, None, 85.0, None, 210.0]\nLabels : [(120.5, 'Standard'), (85.0, 'Budget'), (210.0, 'Premium')]`,
              commonErrors: {
                id: '`IndentationError` terjadi karena spasi di dalam `def`/`for`/`if` tidak konsisten (gunakan 4 spasi). Menulis `except:` kosong tanpa menyebut tipe error menyulitkan debugging.',
                en: '`IndentationError` stems from inconsistent spacing. Bare `except:` hides real bugs—specify exception types.'
              }
            },
            exercise: {
              prompt: {
                id: 'Tulis fungsi `safe_divide(a, b)` yang mengembalikan `a / b`, atau `0.0` jika `b == 0`. Uji pada pasangan `(10, 2)` dan `(10, 0)`.',
                en: 'Write `safe_divide(a, b)` returning `a / b`, or `0.0` on `ZeroDivisionError`. Test with `(10, 2)` and `(10, 0)`.'
              },
              starterCode: `def safe_divide(a, b):\n    # TODO: Gunakan try/except ZeroDivisionError\n    pass\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))`,
              solutionCode: `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return 0.0\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))`
            },
            quiz: [
              {
                type: 'code_output',
                question: { id: 'Apa output dari `[x*2 for x in [1, 2, 3] if x > 1]`?', en: 'What is `[x*2 for x in [1, 2, 3] if x > 1]`?' },
                options: ['[2, 4, 6]', '[4, 6]', '[2, 4]', '[1, 4, 6]'],
                correctIndex: 1,
                explanation: {
                  id: 'Hanya elemen > 1 (yaitu 2 dan 3) yang dikalikan 2, menghasilkan `[4, 6]`.',
                  en: 'Only elements > 1 (2 and 3) are doubled, producing `[4, 6]`.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Exception apa yang muncul saat memanggil `float("abc")`?', en: 'Which exception is raised by `float("abc")`?' },
                options: ['KeyError', 'ZeroDivisionError', 'ValueError', 'IndexError'],
                correctIndex: 2,
                explanation: {
                  id: 'String `"abc"` bertipe str yang valid, tetapi nilainya tidak bisa diubah menjadi angka, sehingga memicu `ValueError`.',
                  en: '`"abc"` has the right type (`str`) but an invalid value for float conversion, raising `ValueError`.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Blok `elif` akan tetap dieksekusi meskipun kondisi `if` di atasnya sudah bernilai True.', en: 'True or False: An `elif` block still executes even if the preceding `if` was True.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah. Dalam rantai `if-elif-else`, hanya cabang pertama yang bernilai True yang dijalankan.',
                  en: 'False. Only the first matching branch in an `if-elif-else` chain runs.'
                }
              }
            ],
            application: {
              id: 'Membuat fungsi parser tanggal/mata uang kustom di pipeline ETL sebelum masuk ke Pandas DataFrame.',
              en: 'Building resilient ETL parsing helpers for messy CSV/JSON feeds prior to modeling.'
            },
            summary: {
              id: 'Gunakan `def` untuk modularitas, List Comprehension untuk transformasi cepat, dan `try/except` spesifik untuk menjaga stabilitas pipeline.',
              en: 'Use functions for reuse, list comprehensions for concise transforms, and targeted `try/except` for resilient pipelines.'
            },
            glossary: [
              { term: 'List Comprehension', def: { id: 'Sintaks ringkas `[expr for item in list if cond]` untuk membuat list baru.', en: 'Compact syntax `[expr for x in iter if cond]` to build lists.' } },
              { term: 'Exception Handling', def: { id: 'Mekanisme `try/except` agar program tidak langsung berhenti saat error.', en: 'Capturing runtime errors gracefully via `try/except`.' } }
            ]
          }
        ]
      },

      {
        id: 'm02',
        code: 'M02',
        title: { id: 'NumPy dan Pandas', en: 'NumPy and Pandas' },
        difficulty: 'Beginner',
        durationMin: 45,
        prerequisites: { id: 'M01 Python Essentials', en: 'M01 Python Essentials' },
        objectives: {
          id: [
            'Memanfaatkan vektorisasi NumPy array untuk komputasi numerik super cepat.',
            'Mengolah tabel dengan Pandas Series & DataFrame: filter, sort, groupby, merge, dan missing values.'
          ],
          en: [
            'Leverage NumPy array vectorization for fast numeric computation.',
            'Manipulate tabular data with Pandas: filtering, sorting, groupby, merging, and missing value handling.'
          ]
        },
        lessons: [
          {
            id: 'm02-l1',
            title: {
              id: 'NumPy Arrays, Broadcasting & Vektorisasi',
              en: 'NumPy Arrays, Broadcasting & Vectorization'
            },
            durationMin: 20,
            difficulty: 'Beginner',
            prerequisites: { id: 'M01', en: 'M01' },
            objectives: {
              id: [
                'Membuat array 1D dan 2D (matriks) dengan `np.array`.',
                'Mengganti `for` loop lambat dengan operasi vektorisasi NumPy.'
              ],
              en: [
                'Construct 1D vectors and 2D matrices with `np.array`.',
                'Replace slow Python `for` loops with vectorized NumPy operations.'
              ]
            },
            problem: {
              id: 'Menghitung diskon untuk 1 juta baris harga menggunakan `for` loop Python memakan waktu lama. NumPy memproses seluruh array dalam C terkompilasi sekaligus (10–100x lebih cepat).',
              en: 'Computing discounts across 1 million rows using Python `for` loops is slow. NumPy executes vectorized C operations simultaneously (10–100x faster).'
            },
            concept: {
              id: '**Vektorisasi** berarti menerapkan operasi aritmatika langsung ke seluruh array tanpa menulis loop eksplisit. **Broadcasting** memungkinkan NumPy mencocokkan ukuran array otomatis (misal: mengalikan array `[100, 200, 300]` dengan satu angka skalar `0.9`).\n\nBerbeda dari Python List, semua elemen dalam NumPy array harus bertipe seragam (misal semua `float64`), sehingga memorinya jauh lebih hemat.',
              en: '**Vectorization** applies element-wise math across whole arrays without Python loops. **Broadcasting** stretches scalars or compatible shapes automatically (`prices * 0.9`). Unlike Python lists, NumPy arrays hold homogeneous types in contiguous memory.'
            },
            math: {
              id: `
**Operasi Vektor Element-Wise:**
Misalkan vektor harga $\\mathbf{p} = [100, 200, 300]$ dan pajak $10\\%$:
$$\\mathbf{p}_{\\text{final}} = \\mathbf{p} \\times 1.10 = [100 \\times 1.10,\\; 200 \\times 1.10,\\; 300 \\times 1.10] = [110, 220, 330]$$

**Perhitungan Dot Product (Dasar Regresi & Neural Network):**
Jika bobot $\\mathbf{w} = [2, 3]$ dan fitur $\\mathbf{x} = [4, 5]$:
$$\\mathbf{w} \\cdot \\mathbf{x} = (2 \\times 4) + (3 \\times 5) = 8 + 15 = \\mathbf{23}$$
Di NumPy: cukup tulis \`np.dot(w, x)\`!
              `,
              en: `
**Element-wise Vector Math:**
$\\mathbf{p} = [100, 200, 300]$, $\\mathbf{p} \\times 1.1 = [110, 220, 330]$.
**Dot Product:** $\\mathbf{w}=[2, 3], \\mathbf{x}=[4, 5] \\Rightarrow \\mathbf{w}\\cdot\\mathbf{x} = 2(4) + 3(5) = 23$.
              `
            },
            simulatorId: 'std-dev',
            python: {
              code: `import numpy as np

# 1. Membuat Array 1D & 2D
prices = np.array([100, 250, 400, 150])
# Vektorisasi: diskon 15% tanpa for loop!
discounted = prices * 0.85
print("Harga setelah diskon:", discounted)

# 2. Statistik Cepat NumPy
print("Mean:", np.mean(prices), "| Std:", np.std(prices).round(2))

# 3. Filter Boolean Masking
mahal = prices[prices > 200]
print("Harga > 200:", mahal)

# 4. Matriks 2D (3 baris, 2 kolom)
matrix = np.array([[10, 20], [30, 40], [50, 60]])
print("Shape:", matrix.shape)
print("Rata-rata per kolom (axis=0):", matrix.mean(axis=0))`,
              lineNotes: {
                id: 'Baris 5 mengalikan seluruh array dengan `0.85` sekaligus. Baris 12 menyaring elemen > 200. Baris 17 memakai `axis=0` (ke bawah/per kolom).',
                en: 'Line 5 multiplies all elements at once. Line 12 uses boolean masking. Line 17 aggregates down rows (`axis=0`, per column).'
              },
              output: `Harga setelah diskon: [ 85.  212.5 340.  127.5]\nMean: 225.0 | Std: 114.56\nHarga > 200: [250 400]\nShape: (3, 2)\nRata-rata per kolom (axis=0): [30. 40.]`,
              commonErrors: {
                id: 'Tertukar antara `axis=0` (agregasi vertikal/per kolom) dan `axis=1` (agregasi horizontal/per baris). `ValueError: operands could not be broadcast` muncul jika bentuk array tidak kompatibel.',
                en: 'Mixing up `axis=0` (down columns) vs `axis=1` (across rows). Incompatible shapes raise `ValueError` during broadcasting.'
              }
            },
            exercise: {
              prompt: {
                id: 'Diberikan `temps_c = np.array([20, 25, 30, 35])`, konversi ke Fahrenheit dengan rumus `F = C * 1.8 + 32` tanpa loop, lalu hitung rata-ratanya.',
                en: 'Convert `temps_c = np.array([20, 25, 30, 35])` to Fahrenheit (`C * 1.8 + 32`) vectorized, and print the mean.'
              },
              starterCode: `import numpy as np\ntemps_c = np.array([20, 25, 30, 35])\n# TODO: Konversi ke Fahrenheit & cetak rata-rata\n`,
              solutionCode: `import numpy as np\ntemps_c = np.array([20, 25, 30, 35])\ntemps_f = temps_c * 1.8 + 32\nprint("Fahrenheit:", temps_f)\nprint("Mean F    :", np.mean(temps_f))`
            },
            quiz: [
              {
                type: 'code_output',
                question: { id: 'Jika `a = np.array([1, 2, 3])`, apa hasil `a + 10`?', en: 'If `a = np.array([1, 2, 3])`, what is `a + 10`?' },
                options: ['Error', '[1, 2, 3, 10]', 'array([11, 12, 13])', '16'],
                correctIndex: 2,
                explanation: {
                  id: 'NumPy melakukan broadcasting skalar 10 ke setiap elemen array sehingga menghasilkan `[11, 12, 13]`.',
                  en: 'NumPy broadcasts scalar 10 across every element, producing `[11, 12, 13]`.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Parameter mana pada `matrix.mean(...)` yang menghitung rata-rata per BARIS (horizontal)?', en: 'Which `axis` computes row-wise mean across columns?' },
                options: ['axis=0', 'axis=1', 'axis=-2', 'axis=None'],
                correctIndex: 1,
                explanation: {
                  id: '`axis=1` berjalan melintasi kolom untuk tiap baris; `axis=0` berjalan ke bawah untuk tiap kolom.',
                  en: '`axis=1` aggregates across columns for each row; `axis=0` aggregates down rows per column.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: Operasi vektorisasi NumPy umumnya jauh lebih cepat daripada `for` loop Python murni pada array besar.', en: 'True or False: Vectorized NumPy operations are typically much faster than pure Python `for` loops on large arrays.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 0,
                explanation: {
                  id: 'Benar. NumPy mengeksekusi operasi array dalam kode C teroptimasi dengan blok memori berurutan.',
                  en: 'True. NumPy executes tight C loops over contiguous typed memory.'
                }
              }
            ],
            application: {
              id: 'Menjadi mesin utama di balik Pandas, Scikit-Learn, dan perhitungan matriks gambar/tensor di Deep Learning.',
              en: 'Powers Pandas, Scikit-Learn, image matrices, and tensor operations under the hood.'
            },
            summary: {
              id: 'NumPy menyediakan array multidimensi bertipe seragam yang mendukung vektorisasi, boolean masking, dan operasi aljabar linier super cepat.',
              en: 'NumPy provides homogeneous N-dimensional arrays enabling fast vectorized math, masking, and linear algebra.'
            },
            glossary: [
              { term: 'Vectorization', def: { id: 'Menjalankan operasi pada seluruh array sekaligus tanpa for-loop Python.', en: 'Applying operations across whole arrays without explicit Python loops.' } },
              { term: 'Broadcasting', def: { id: 'Mekanisme NumPy menyamakan bentuk array/skalar saat operasi aritmatika.', en: 'Automatic shape alignment between arrays and scalars.' } }
            ]
          },
          {
            id: 'm02-l2',
            title: {
              id: 'Pandas DataFrame: Filter, Groupby, Merge & Manipulasi',
              en: 'Pandas DataFrames: Filtering, Groupby, Merge & Manipulation'
            },
            durationMin: 25,
            difficulty: 'Beginner',
            prerequisites: { id: 'M02-L1 NumPy', en: 'M02-L1 NumPy' },
            objectives: {
              id: [
                'Membuat dan memfilter DataFrame dengan kondisi majemuk (`&`, `|`).',
                'Mengagregasi metrik bisnis menggunakan `groupby()` dan menggabungkan tabel dengan `pd.merge()`.'
              ],
              en: [
                'Filter DataFrames with compound conditions (`&`, `|`) and sort rows.',
                'Aggregate metrics via `groupby()` and combine tables via `pd.merge()`.'
              ]
            },
            problem: {
              id: 'Data bisnis biasanya berbentuk tabel campuran (teks + angka + tanggal) seperti Excel/SQL dan tersebar di beberapa file (misal tabel Transaksi dan tabel Pelanggan). Pandas menyatukan dan meringkas semuanya dalam beberapa baris.',
              en: 'Business data lives in mixed-type tables (text, numbers, dates) often split across files (Orders + Customers). Pandas filters, joins, and summarizes them cleanly.'
            },
            concept: {
              id: '**Series** adalah 1 kolom DataFrame. **DataFrame** adalah tabel 2D dengan baris dan kolom berlabel.\n\n**Operasi inti yang wajib dikuasai:**\n1. **Filtering:** `df[(df["City"] == "Jakarta") & (df["Revenue"] > 300)]` (selalu pakai tanda kurung dan `&`/`|`, jangan `and`/`or`!).\n2. **Groupby (Split-Apply-Combine):** Memecah tabel per grup kategori, menghitung `sum`/`mean`/`count`, lalu menggabungkan hasilnya.\n3. **Merge (SQL Join):** Menyatukan dua DataFrame berdasarkan kolom kunci bersama (`on="CustomerId"`, `how="left"`).',
              en: 'A **Series** is a single labeled column; a **DataFrame** is a 2D table.\n\n**Core operations:**\n1. **Filtering:** Use parentheses with `&` / `|`.\n2. **Groupby:** Split-Apply-Combine pattern for category summaries.\n3. **Merge:** SQL-style joins (`inner`, `left`, `outer`) on shared keys.'
            },
            math: {
              id: `
**Logika Split-Apply-Combine (Groupby):**
Misalkan data:
* Jakarta: [200, 400] $\\rightarrow \\text{Sum} = 600,\\; \\text{Mean} = 300$
* Bandung: [300] $\\rightarrow \\text{Sum} = 300,\\; \\text{Mean} = 300$
Dalam 1 baris: \`df.groupby('City')['Revenue'].agg(['sum', 'mean', 'count'])\`
              `,
              en: `
**Split-Apply-Combine:** Split rows by group key, apply aggregation (\`sum\`, \`mean\`, \`count\`), combine into summary table.
              `
            },
            simulatorId: 'histogram',
            python: {
              code: `import pandas as pd

# Memuat dataset bawaan sales.csv
df = pd.read_csv('sales.csv')

# 1. Filtering & Sorting
jkt_high = df[(df['City'] == 'Jakarta') & (df['Revenue'] >= 400)].sort_values('Revenue', ascending=False)
print("Transaksi Jakarta >= 400:")
print(jkt_high[['OrderId', 'Category', 'Revenue']].head(3))

# 2. Groupby & Agregasi
summary = df.groupby('Category').agg(
    Total_Revenue=('Revenue', 'sum'),
    Avg_Profit=('Profit', 'mean'),
    Orders=('OrderId', 'count')
)
print("\\nRingkasan per Kategori:\\n", summary.round(1))

# 3. Merge dua tabel
targets = pd.DataFrame({'Category': ['Electronics', 'Furniture', 'Office'], 'Target': [4000, 3000, 1500]})
merged = pd.merge(summary.reset_index(), targets, on='Category', how='left')
merged['Achievement_%'] = (merged['Total_Revenue'] / merged['Target'] * 100).round(1)
print("\\nPencapaian Target:\\n", merged[['Category', 'Total_Revenue', 'Target', 'Achievement_%']])`,
              lineNotes: {
                id: 'Baris 7 memfilter 2 kondisi memakai `&` dengan kurung masing-masing. Baris 12 memakai named aggregation pada `.groupby()`. Baris 20 menggabungkan hasil ringkasan dengan tabel target.',
                en: 'Line 7 filters with `&` and parentheses. Line 12 runs multi-metric groupby aggregation. Line 20 performs a left join with `pd.merge()`.'
              },
              output: `Transaksi Jakarta >= 400:\n    OrderId     Category  Revenue\n21      122  Electronics    972.0\n15      116    Furniture    864.0\n10      111  Electronics    675.0\n\nRingkasan per Kategori:\n             Total_Revenue  Avg_Profit  Orders\nCategory                                      \nElectronics        4843.0       131.8       9\nFurniture          4099.0       126.4       7\nOffice             1271.0        41.6       8`,
              commonErrors: {
                id: 'Menulis `df[df["A"] > 1 and df["B"] < 5]` memicu `ValueError: The truth value of a Series is ambiguous`. Selalu gunakan `&` (and) atau `|` (or) dengan tanda kurung.',
                en: 'Using Python `and`/`or` instead of `&`/`|` with parentheses raises `ValueError: The truth value of a Series is ambiguous`.'
              }
            },
            exercise: {
              prompt: {
                id: 'Baca `sales.csv`, hitung total `Profit` untuk setiap `City`, dan urutkan dari kota dengan profit tertinggi ke terendah.',
                en: 'Load `sales.csv`, compute total `Profit` per `City`, and sort descending.'
              },
              starterCode: `import pandas as pd\ndf = pd.read_csv('sales.csv')\n# TODO: Groupby City, sum Profit, urutkan descending\n`,
              solutionCode: `import pandas as pd\ndf = pd.read_csv('sales.csv')\ncity_profit = df.groupby('City')['Profit'].sum().sort_values(ascending=False)\nprint(city_profit)`
            },
            quiz: [
              {
                type: 'mcq',
                question: { id: 'Operator mana yang benar untuk menggabungkan dua kondisi filter di Pandas?', en: 'Which operator combines two Series boolean filters in Pandas?' },
                options: ['and', '&&', '&', '+'],
                correctIndex: 2,
                explanation: {
                  id: 'Pandas memakai operator bitwise `&` (AND) dan `|` (OR) dengan tanda kurung di setiap kondisi.',
                  en: 'Pandas uses `&` (AND) and `|` (OR) around parenthesized conditions.'
                }
              },
              {
                type: 'mcq',
                question: { id: 'Jika Anda ingin mempertahankan semua baris dari tabel kiri saat menggabungkan dua DataFrame, parameter `how` apa yang digunakan?', en: 'Which `how` parameter preserves all rows from the left DataFrame in `pd.merge`?' },
                options: ['inner', 'left', 'right', 'cross'],
                correctIndex: 1,
                explanation: {
                  id: '`how="left"` mempertahankan seluruh baris DataFrame kiri dan mengisi `NaN` jika tidak ada pasangan di kanan.',
                  en: '`how="left"` keeps every left-table row and fills `NaN` for unmatched right rows.'
                }
              },
              {
                type: 'tf',
                question: { id: 'Benar atau Salah: `df.sort_values("Revenue")` langsung mengubah `df` asli secara permanen tanpa assign ulang.', en: 'True or False: `df.sort_values("Revenue")` mutates `df` in-place by default.' },
                options: ['Benar / True', 'Salah / False'],
                correctIndex: 1,
                explanation: {
                  id: 'Salah. Secara default Pandas mengembalikan DataFrame baru (`inplace=False`), jadi Anda harus menyimpannya: `df = df.sort_values(...)`.',
                  en: 'False. Pandas returns a new DataFrame by default (`inplace=False`), so reassign the result.'
                }
              }
            ],
            application: {
              id: 'Analisis laporan penjualan, penggabungan log user dengan data demografi, dan persiapan fitur agregat sebelum masuk ke model ML.',
              en: 'Sales reporting, joining customer tables, and computing grouped aggregate features for ML models.'
            },
            summary: {
              id: 'Pandas memudahkan pemfilteran data majemuk (`&`, `|`), ringkasan per grup (`groupby`), dan penggabungan antar tabel (`merge`).',
              en: 'Pandas simplifies boolean filtering, Split-Apply-Combine aggregation (`groupby`), and SQL-style joins (`merge`).'
            },
            glossary: [
              { term: 'DataFrame', def: { id: 'Struktur tabel 2 dimensi di Pandas dengan label baris (index) dan kolom.', en: '2D labeled tabular data structure in Pandas.' } },
              { term: 'Groupby', def: { id: 'Proses memecah data berdasar kategori, menghitung ringkasan, lalu menggabungkannya kembali.', en: 'Split-Apply-Combine aggregation by category keys.' } }
            ]
          }
        ]
      }
    ]
  });
})();
