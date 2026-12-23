// --- 1. DATABASE KONTEN BREWPEDIA ---
        const toolsData = [
            {
                id: 'v60',
                name: 'Hario V60 Dripper',
                category: 'Manual Brew',
                level: 'Pemula - Menengah',
                grindGuide: 'Medium (Seukuran pasir pantai / garam dapur)',
                tagline: 'Alat seduh tuang (pour over) ikonik untuk rasa kopi yang bersih dan menonjolkan aroma.',
                svg: `<svg class="w-16 h-16 text-caramel" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M12 14h40L36 44h-8L12 14z" fill="#F3ECE1"/>
                        <path d="M22 44h20v4H22z" fill="#C87D4B"/>
                        <path d="M52 18c5 0 7 4 7 8s-2 8-7 8h-4" stroke-linecap="round"/>
                        <path d="M20 20l10 18M28 18l8 20M38 20l-4 18" stroke-width="1.5" stroke-opacity="0.5"/>
                      </svg>`,
                description: 'V60 dinamai berdasarkan bentuk kerucutnya yang bersudut 60 derajat dengan rusuk spiral di bagian dalam. Alat ini menghasilkan secangkir kopi hitam yang jernih (tanpa ampas) dan memperjelas karakter rasa buah atau bunga pada biji kopi.',
                steps: [
                    'Lipat bagian jahitan kertas filter (paper filter) dan letakkan di dalam V60.',
                    'Bilas kertas filter dengan air panas untuk menghilangkan bau kertas dan menghangatkan alat, lalu buang air bilasannya.',
                    'Masukkan bubuk kopi gilingan medium (seperti pasir pantai), ratakan permukaannya.',
                    'Tuang air panas secara perlahan dengan gerakan melingkar dari tengah ke luar dalam beberapa tahap (blooming lalu pouring).'
                ],
                maintenance: 'Cukup buang kertas filter beserta ampasnya, lalu bilas dripper V60 dengan air mengalir dan sabun lembut.'
            },
            {
                id: 'frenchpress',
                name: 'French Press',
                category: 'Manual Brew',
                level: 'Sangat Mudah (Pemula)',
                grindGuide: 'Coarse / Kasar (Seukuran garam laut / merica tumbuk)',
                tagline: 'Metode perendaman praktis tanpa kertas filter, menghasilkan kopi bertekstur tebal (bold).',
                svg: `<svg class="w-16 h-16 text-espresso" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
                        <rect x="18" y="14" width="24" height="38" rx="3" fill="#F3ECE1"/>
                        <path d="M30 6v32" stroke="#C87D4B" stroke-width="3"/>
                        <circle cx="30" cy="6" r="2.5" fill="#C87D4B"/>
                        <path d="M19 38h22" stroke="#C87D4B" stroke-width="3"/>
                        <path d="M42 20h6a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-6"/>
                      </svg>`,
                description: 'French Press bekerja dengan metode perendaman penuh (immersion). Karena menggunakan saringan logam (mesh) dan bukan kertas, minyak alami kopi ikut tersaji sehingga rasa kopi terasa lebih rich, tebal, dan mantap.',
                steps: [
                    'Masukkan bubuk kopi gilingan kasar (coarse, seperti garam laut) ke dalam tabung.',
                    'Tuang seluruh air panas sekaligus, aduk perlahan agar semua bubuk terendam.',
                    'Pasang tutup tanpa menekan tuas saringan, diamkan selama 4 menit.',
                    'Tekan tuas plunger secara perlahan ke bawah, lalu segera tuang kopi ke cangkir.'
                ],
                maintenance: 'Bongkar bagian saringan logam secara berkala untuk membersihkan sisa minyak kopi dan bubuk halus yang terselip.'
            },
            {
                id: 'mokapot',
                name: 'Moka Pot',
                category: 'Espresso & Moka',
                level: 'Pemula - Menengah',
                grindGuide: 'Medium-Fine (Lebih halus dari pasir, lebih kasar dari tepung)',
                tagline: 'Alat pembuat kopi pekat ala espresso di atas kompor rumah tanpa listrik.',
                svg: `<svg class="w-16 h-16 text-espresso" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M20 14h24l-3 18H23L20 14z" fill="#F3ECE1"/>
                        <path d="M23 32h18l4 20H19l4-20z" fill="#C87D4B" fill-opacity="0.25"/>
                        <path d="M28 10h8v4h-8z" fill="#2C1E16"/>
                        <path d="M44 18h6v10h-5" stroke-linecap="round"/>
                      </svg>`,
                description: 'Moka Pot menggunakan tekanan uap air mendidih dari ruang bawah yang mendorong air melewati bubuk kopi ke ruang atas. Hasilnya adalah kopi pekat yang sangat cocok dijadikan bahan dasar Es Kopi Susu atau Cappuccino rumahan.',
                steps: [
                    'Isi tabung bawah dengan air panas hingga tepat di bawah katup pengaman (safety valve).',
                    'Pasang corong saringan dan isi penuh dengan bubuk kopi gilingan medium-fine (jangan ditekan/tamping).',
                    'Putar kencang bagian atas dan bawah (gunakan lap jika tabung bawah panas).',
                    'Masak di atas api kecil. Saat terdengar suara mendesis dan kopi keluar penuh, segera angkat dari kompor.'
                ],
                maintenance: 'Cuci hanya dengan air hangat dan keringkan sempurna sebelum disimpan. Hindari sabun cuci piring keras pada Moka Pot berbahan aluminium.'
            },
            {
                id: 'espresso-machine',
                name: 'Mesin Espresso Rumahan',
                category: 'Espresso & Moka',
                level: 'Menengah',
                grindGuide: 'Fine / Halus (Seukuran gula halus / tepung terigu)',
                tagline: 'Mengekstrak kopi bertekanan tinggi untuk menghasilkan espresso pekat dengan lapisan crema.',
                svg: `<svg class="w-16 h-16 text-caramel" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
                        <rect x="14" y="12" width="36" height="40" rx="4" fill="#F3ECE1"/>
                        <path d="M14 24h36" stroke="#2C1E16"/>
                        <rect x="26" y="24" width="12" height="6" fill="#2C1E16"/>
                        <path d="M38 27h10" stroke="#C87D4B" stroke-width="3" stroke-linecap="round"/>
                        <path d="M25 38h14v10a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4V38z" fill="#FFF"/>
                      </svg>`,
                description: 'Mesin espresso mendorong air panas bersuhu ~92°C dengan tekanan tinggi (9 bar) melewati bubuk kopi halus yang sudah dipadatkan. Dilengkapi juga dengan steam wand untuk memanaskan dan membuat busa susu (microfoam).',
                steps: [
                    'Isi portafilter dengan 18g bubuk kopi gilingan halus (fine), ratakan, lalu tekan padat (tamping).',
                    'Pasang portafilter ke group head mesin, lalu mulai ekstraksi selama 25–30 detik hingga keluar ~36ml espresso.',
                    'Untuk menu susu, panaskan susu dingin dengan steam wand hingga bertekstur lembut mengkilap.'
                ],
                maintenance: 'Bilas group head (flushing) setelah dipakai dan lap steam wand menggunakan kain basah bersih setiap selesai memanaskan susu.'
            },
            {
                id: 'grinder',
                name: 'Manual Hand Grinder',
                category: 'Grinder & Aksesoris',
                level: 'Wajib Punya',
                grindGuide: 'Bisa diatur (Fine, Medium, hingga Coarse)',
                tagline: 'Penggiling biji kopi manual untuk menjaga kesegaran aroma maksimal sebelum diseduh.',
                svg: `<svg class="w-16 h-16 text-caramel" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
                        <rect x="22" y="20" width="20" height="34" rx="4" fill="#F3ECE1"/>
                        <path d="M32 20v-8h14v4" stroke="#2C1E16" stroke-linecap="round"/>
                        <circle cx="46" cy="18" r="3" fill="#C87D4B"/>
                        <path d="M22 36h20" stroke-dasharray="3 3"/>
                      </svg>`,
                description: 'Biji kopi yang baru digiling sesaat sebelum diseduh memiliki aroma jauh lebih harum dibanding kopi bubuk kemasan. Hand grinder dilengkapi mata pisau kerucut (conical burr) yang bisa diatur kehalusannya.',
                steps: [
                    'Atur tingkat kehalusan (klik) di bagian bawah burr sesuai metode seduh (halus untuk espresso, sedang untuk V60, kasar untuk French Press).',
                    'Timbang biji kopi utuh dan masukkan ke tabung bagian atas.',
                    'Pasang tuas pemutar dan giling dengan kecepatan stabil hingga biji habis.'
                ],
                maintenance: 'JANGAN dicuci dengan air! Bersihkan sisa serbuk kopi menggunakan kuas kecil kering setelah pemakaian.'
            },
            {
                id: 'scale-kettle',
                name: 'Timbangan Digital & Teko Leher Angsa',
                category: 'Grinder & Aksesoris',
                level: 'Direkomendasikan',
                grindGuide: 'Pendukung presisi takaran & tuangan air',
                tagline: 'Kombinasi akurasi gramasi (0.1g), timer, dan kontrol aliran air tuangan yang stabil.',
                svg: `<svg class="w-16 h-16 text-espresso" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M18 18h20l3 20H15l3-20z" fill="#F3ECE1"/>
                        <path d="M39 34c5 0 7-12 11-15" stroke="#C87D4B" stroke-linecap="round"/>
                        <rect x="10" y="42" width="44" height="10" rx="2" fill="#2C1E16"/>
                      </svg>`,
                description: 'Timbangan kopi memastikan rasio kopi dan air selalu akurat hingga 0.1 gram. Sementara teko leher angsa (gooseneck kettle) memungkinkanmu menuang air panas secara perlahan dan vertikal tanpa merusak permukaan bubuk kopi.',
                steps: [
                    'Letakkan alat seduh di atas timbangan, lalu tekan tombol "TARE" untuk menolkan angka.',
                    'Tuang air panas dari teko leher angsa secara tenang dengan jarak 3–5 cm di atas bubuk kopi sambil memantau berat air dan timer.'
                ],
                maintenance: 'Kosongkan sisa air di dalam teko setelah menyeduh dan hindari tumpahan air langsung ke tombol timbangan.'
            }
        ];

        const ingredientsData = [
            {
                id: 'gayo',
                name: 'Arabika Aceh Gayo',
                type: 'Biji Kopi',
                flavorTag: 'Nutty',
                roastLevel: 'Medium',
                roastColor: 'bg-amber-800',
                notes: ['Dark Chocolate', 'Brown Sugar', 'Rempah Halus'],
                acidity: 'Rendah - Sedang',
                body: 'Tebal (Full Body)',
                bestFor: 'V60, Tubruk Modern, Es Kopi Susu',
                aromaEffect: 'Menghasilkan aroma cokelat panggang dan karamel yang hangat. Sangat ramah di lambung pemula karena tingkat keasamannya rendah dan tidak menusuk.'
            },
            {
                id: 'ethiopia',
                name: 'Arabika Ethiopia Yirgacheffe',
                type: 'Biji Kopi',
                flavorTag: 'Fruity',
                roastLevel: 'Light - Medium',
                roastColor: 'bg-amber-600',
                notes: ['Jeruk Mandarin', 'Bunga Melati', 'Teh Hitam'],
                acidity: 'Tinggi & Segar',
                body: 'Ringan (Tea-like)',
                bestFor: 'V60 Pour Over, Iced Black Coffee',
                aromaEffect: 'Saat diseduh, aromanya wangi seperti bunga dan buah citrus segar. Cocok untuk kamu yang ingin merasakan sisi unik kopi hitam tanpa rasa pahit berlebih.'
            },
            {
                id: 'robusta',
                name: 'Fine Robusta Temanggung',
                type: 'Biji Kopi',
                flavorTag: 'Bold',
                roastLevel: 'Medium - Dark',
                roastColor: 'bg-stone-900',
                notes: ['Kacang Sangrai', 'Cokelat Pahit', 'Tembakau'],
                acidity: 'Sangat Rendah',
                body: 'Sangat Tebal & Crema Melimpah',
                bestFor: 'Moka Pot, Espresso, Es Kopi Susu Gula Aren',
                aromaEffect: 'Memberikan tendangan kafein tinggi dan rasa kopi yang "nendang". Jika dicampur susu dan gula aren, karakter kopinya tetap kuat dan tidak tenggelam.'
            },
            {
                id: 'houseblend',
                name: 'House Blend (70% Arabika : 30% Robusta)',
                type: 'Biji Kopi',
                flavorTag: 'Nutty',
                roastLevel: 'Medium - Dark',
                roastColor: 'bg-amber-950',
                notes: ['Karamel', 'Hazelnut', 'Cokelat Susu'],
                acidity: 'Rendah',
                body: 'Tebal & Creamy',
                bestFor: 'Caffè Latte, Cappuccino, Americano',
                aromaEffect: 'Racikan seimbang yang dipakai mayoritas kedai kopi. Memadukan wangi harum Arabika dengan kekentalan crema dari Robusta.'
            },
            {
                id: 'freshmilk',
                name: 'Susu Segar (Fresh Milk Full Cream)',
                type: 'Susu',
                flavorTag: 'Nutty',
                roastLevel: 'Pendamping Susu',
                roastColor: 'bg-blue-300',
                notes: ['Gurih Alami', 'Creamy', 'Manis Laktosa'],
                acidity: 'Netral',
                body: 'Lembut & Silky',
                bestFor: 'Caffè Latte, Cappuccino, Es Kopi Susu',
                aromaEffect: 'Kandungan lemak dan proteinnya ideal untuk menghasilkan microfoam halus saat di-steam. Membalut rasa pahit kopi menjadi gurih seperti es krim cair.'
            },
            {
                id: 'oatmilk',
                name: 'Oat Milk (Barista Edition)',
                type: 'Susu',
                flavorTag: 'Nutty',
                roastLevel: 'Nabati / Plant-Based',
                roastColor: 'bg-amber-300',
                notes: ['Biskuit Gandum', 'Sereal', 'Manis Ringan'],
                acidity: 'Netral',
                body: 'Medium Creamy',
                bestFor: 'Oat Latte, Es Kopi Susu Nabati',
                aromaEffect: 'Pilihan terbaik jika kamu sensitif laktosa. Memberikan tambahan aroma wangi sereal panggang yang berpadu harmonis dengan biji kopi karakter cokelat/kacang.'
            },
            {
                id: 'gulaaren',
                name: 'Sirup Gula Aren Cair',
                type: 'Pemanis',
                flavorTag: 'Nutty',
                roastLevel: 'Pemanis Tradisional',
                roastColor: 'bg-amber-700',
                notes: ['Smoky Caramel', 'Manis Legit', 'Nira'],
                acidity: 'Rendah',
                body: 'Kental',
                bestFor: 'Es Kopi Susu Gula Aren',
                aromaEffect: 'Berbeda dari gula pasir biasa yang hanya memberi rasa manis datar, gula aren menambahkan aroma karamel berasap (smoky) khas kopi kekinian Indonesia.'
            }
        ];

        const recipesData = [
            {
                id: 'v60-recipe',
                title: 'V60 Pour Over Klasik',
                category: 'Black Coffee',
                difficulty: 'Menengah',
                time: '3 Menit',
                ratio: 15,
                defaultDose: 15,
                milkRatio: 0,
                summary: 'Secangkir kopi hitam jernih dengan aroma bunga dan buah yang menonjol.',
                beanAdvice: 'Gunakan Arabika (seperti Ethiopia atau Aceh Gayo) dengan grind size Medium.',
                checklist: [
                    { id: 'c1', text: '15g Biji Kopi Arabika (grind size Medium seperti pasir pantai)' },
                    { id: 'c2', text: '225ml Air panas bersuhu 92°C di dalam teko leher angsa' },
                    { id: 'c3', text: 'Dripper V60 & Paper Filter sudah dibilas air panas' },
                    { id: 'c4', text: 'Timbangan digital sudah di-TARE (0.0g)' }
                ],
                steps: [
                    {
                        title: 'Tahap 1: Blooming (Pelepasan Gas)',
                        duration: 30,
                        waterTargetPercent: 0.2,
                        instruction: 'Tuang air sebanyak 2-3x berat kopi secara melingkar dari tengah ke luar. Diamkan selama 30 detik untuk proses blooming agar gas CO2 keluar dan kopi mengembang.',
                        visualType: 'bloom'
                    },
                    {
                        title: 'Tahap 2: Tuangan Utama (First Pour)',
                        duration: 45,
                        waterTargetPercent: 0.65,
                        instruction: 'Tuang air perlahan dengan gerakan melingkar stabil hingga mencapai sekitar 65% total air. Jaga aliran tetap tenang agar proses extraction berjalan merata.',
                        visualType: 'pour'
                    },
                    {
                        title: 'Tahap 3: Tuangan Akhir & Drawdown',
                        duration: 60,
                        waterTargetPercent: 1.0,
                        instruction: 'Lanjutkan tuangan terakhir hingga 100% target air tercapai. Goyangkan dripper perlahan dan tunggu hingga air menetes habis.',
                        visualType: 'finish'
                    }
                ]
            },
            {
                id: 'americano',
                title: 'Iced / Hot Americano',
                category: 'Black Coffee',
                difficulty: 'Mudah',
                time: '2 Menit',
                ratio: 2,
                defaultDose: 18,
                milkRatio: 7,
                summary: 'Kopi hitam klasik berbahan dasar espresso yang diencerkan dengan air.',
                beanAdvice: 'Gunakan Arabika Medium Roast atau House Blend untuk rasa manis pahit yang seimbang.',
                checklist: [
                    { id: 'a1', text: '18g Biji Kopi dengan grind size halus (Fine) untuk Espresso / Moka Pot' },
                    { id: 'a2', text: '130ml Air panas (untuk Hot) atau Air dingin + Es Batu (untuk Iced)' },
                    { id: 'a3', text: 'Cangkir atau gelas saji ukuran 200-250ml' }
                ],
                steps: [
                    {
                        title: 'Tahap 1: Siapkan Air di Gelas Terlebih Dahulu',
                        duration: 10,
                        waterTargetPercent: 1.0,
                        instruction: 'Tips Barista: Isi gelas dengan air panas/dingin terlebih dahulu sebelum espresso dituang agar lapisan crema keemasan tetap utuh.',
                        visualType: 'ice'
                    },
                    {
                        title: 'Tahap 2: Ekstraksi Double Espresso',
                        duration: 28,
                        waterTargetPercent: 1.0,
                        instruction: 'Lakukan extraction 18g kopi menjadi sekitar 36ml espresso dalam waktu 25-30 detik hingga muncul crema cokelat keemasan.',
                        visualType: 'espresso'
                    },
                    {
                        title: 'Tahap 3: Tuang Espresso ke Atas Air',
                        duration: 10,
                        waterTargetPercent: 1.0,
                        instruction: 'Tuang hasil espresso secara perlahan tepat ke atas permukaan air. Nikmati aroma kopi yang segar!',
                        visualType: 'finish'
                    }
                ]
            },
            {
                id: 'caffe-latte',
                title: 'Hot Caffè Latte',
                category: 'Milk Based',
                difficulty: 'Menengah',
                time: '4 Menit',
                ratio: 2,
                defaultDose: 18,
                milkRatio: 8,
                summary: 'Paduan harmonis espresso dan susu hangat bertekstur lembut (velvety microfoam).',
                beanAdvice: 'Gunakan House Blend atau Arabika karakter Cokelat/Nutty.',
                checklist: [
                    { id: 'l1', text: '18g Biji Kopi (grind size Fine) untuk Double Shot Espresso' },
                    { id: 'l2', text: '150ml Fresh Milk Full Cream dingin (atau Oat Milk Barista)' },
                    { id: 'l3', text: 'Milk Jug stainless & alat steam / French Press untuk frothing' }
                ],
                steps: [
                    {
                        title: 'Tahap 1: Ekstraksi Espresso ke Cangkir',
                        duration: 28,
                        waterTargetPercent: 1.0,
                        instruction: 'Buat 36ml espresso ber-crema langsung di cangkir saji berdiameter lebar agar mudah menuang susu.',
                        visualType: 'espresso'
                    },
                    {
                        title: 'Tahap 2: Memanaskan & Membuat Microfoam Susu',
                        duration: 30,
                        waterTargetPercent: 1.0,
                        instruction: 'Lakukan steaming susu dingin hingga suhu hangat nyaman (60-65°C) dan membentuk microfoam halus mengkilap seperti cat basah.',
                        visualType: 'latte'
                    },
                    {
                        title: 'Tahap 3: Pouring Susu ke Espresso',
                        duration: 15,
                        waterTargetPercent: 1.0,
                        instruction: 'Miringkan cangkir, tuang susu dari ketinggian sedang untuk menyatukan crema, lalu dekatkan ujung jug untuk membentuk pola hati sederhana.',
                        visualType: 'finish'
                    }
                ]
            },
            {
                id: 'kopsu-aren',
                title: 'Es Kopi Susu Gula Aren',
                category: 'Milk Based',
                difficulty: 'Sangat Mudah',
                time: '4 Menit',
                ratio: 3,
                defaultDose: 18,
                milkRatio: 6.5,
                summary: 'Menu favorit sejuta umat! Perpaduan kopi pekat, susu creamy, dan legitnya gula aren.',
                beanAdvice: 'Gunakan House Blend atau Robusta Temanggung agar rasa kopinya tetap terasa kuat.',
                checklist: [
                    { id: 'k1', text: '18g Biji Kopi (House Blend / Robusta) untuk ekstraksi pekat' },
                    { id: 'k2', text: '20-25ml Sirup Gula Aren cair di dasar gelas saji' },
                    { id: 'k3', text: '120ml Fresh Milk Full Cream dingin + 100g Es Batu' }
                ],
                steps: [
                    {
                        title: 'Tahap 1: Ekstraksi Kopi Pekat',
                        duration: 30,
                        waterTargetPercent: 1.0,
                        instruction: 'Buat 1 shot Espresso atau seduh dengan Moka Pot hingga menghasilkan sekitar 40-50ml ekstrak kopi kental.',
                        visualType: 'espresso'
                    },
                    {
                        title: 'Tahap 2: Meracik Dasar Gelas',
                        duration: 15,
                        waterTargetPercent: 1.0,
                        instruction: 'Tuang 20-25ml sirup gula aren ke dasar gelas saji, lalu masukkan es batu hingga 3/4 penuh gelas.',
                        visualType: 'ice'
                    },
                    {
                        title: 'Tahap 3: Tuang Susu & Kopi (Layering)',
                        duration: 20,
                        waterTargetPercent: 1.0,
                        instruction: 'Tuang susu segar dingin perlahan ke atas es batu, lalu tuang kopi pekat di paling atas untuk menciptakan gradasi warna cantik. Aduk sebelum diminum!',
                        visualType: 'latte'
                    }
                ]
            },
            {
                id: 'tubruk-modern',
                title: 'Kopi Tubruk Modern',
                category: 'Black Coffee',
                difficulty: 'Sangat Mudah',
                time: '4 Menit',
                ratio: 14,
                defaultDose: 12,
                milkRatio: 0,
                summary: 'Cara paling merakyat menyeduh kopi, disempurnakan dengan takaran dan suhu presisi.',
                beanAdvice: 'Cocok untuk semua jenis biji kopi, terutama Aceh Gayo atau Robusta dengan grind size Medium-Coarse.',
                checklist: [
                    { id: 't1', text: '12g Biji Kopi dengan grind size Medium-Coarse' },
                    { id: 't2', text: '170ml Air panas suhu 90-93°C (jangan air mendidih 100°C)' },
                    { id: 't3', text: 'Sendok untuk mengaduk dan membuang buih permukaan' }
                ],
                steps: [
                    {
                        title: 'Tahap 1: Tuang Air Panas & Rendam',
                        duration: 20,
                        waterTargetPercent: 1.0,
                        instruction: 'Masukkan bubuk kopi ke cangkir, tuang seluruh air panas 92°C secara merata agar semua bubuk terbasahi.',
                        visualType: 'pour'
                    },
                    {
                        title: 'Tahap 2: Diamkan 4 Menit (Ekstraksi)',
                        duration: 240,
                        waterTargetPercent: 1.0,
                        instruction: 'Biarkan proses extraction berjalan tenang selama 4 menit. Bubuk kopi akan mengapung membentuk lapisan kerak di atas.',
                        visualType: 'bloom'
                    },
                    {
                        title: 'Tahap 3: Aduk Perlahan & Sajikan',
                        duration: 15,
                        waterTargetPercent: 1.0,
                        instruction: 'Aduk bagian atas permukaan 3x agar ampas turun ke dasar cangkir. Tunggu 1 menit lalu siap dinikmati!',
                        visualType: 'finish'
                    }
                ]
            }
        ];

        const glossaryData = [
            { term: 'Blooming', key: 'blooming', def: 'Proses menuang sedikit air panas di awal seduhan (sekitar 30 detik) untuk melepaskan gas karbon dioksida (CO2) dari kopi segar agar ekstraksi air berikutnya lebih merata.' },
            { term: 'Brew Ratio', key: 'brew ratio', def: 'Perbandingan berat bubuk kopi terhadap air yang digunakan. Contoh: Rasio 1:15 artinya 15 gram kopi diseduh dengan 225 ml air.' },
            { term: 'Crema', key: 'crema', def: 'Lapisan busa keemasan berwarna cokelat kemerahan di atas espresso. Menandakan biji kopi masih segar dan terekstraksi dengan tekanan yang baik.' },
            { term: 'Extraction', key: 'extraction', def: 'Proses pelarutan senyawa rasa, aroma, dan minyak dari bubuk kopi ke dalam air panas selama penyeduhan berlangsung.' },
            { term: 'Grind Size', key: 'grind size', def: 'Tingkat kehalusan gilingan biji kopi. Kasar (Coarse) seperti garam laut untuk French Press, Sedang (Medium) seperti pasir untuk V60, dan Halus (Fine) seperti tepung untuk Espresso.' },
            { term: 'Microfoam', key: 'microfoam', def: 'Busa susu bergelembung sangat halus yang menyatu dengan cairan susu hangat, menghasilkan tekstur mengkilap dan lembut seperti cat basah untuk Latte.' },
            { term: 'Steaming', key: 'steaming', def: 'Teknik memanaskan dan memasukkan udara ke dalam susu dingin menggunakan uap panas dari steam wand mesin espresso.' },
            { term: 'Tasting Notes', key: 'tasting notes', def: 'Deskripsi aroma dan rasa alami yang muncul pada kopi (misal: cokelat, jeruk, kacang) yang berasal dari varietas tanaman dan proses pascapanen, bukan perasa buatan.' }
        ];

        // --- 2. STATE MANAGEMENT ---
        let activeTab = 'alat';
        let currentGearFilter = 'Semua';
        let currentIngType = 'Semua';
        let currentFlavorFilter = 'Semua';
        let currentRecipeFilter = 'Semua';

        let selectedRecipe = null;
        let currentCoffeeDose = 15;
        let checkedItems = {};
        let currentStepIndex = 0;

        let timerInterval = null;
        let timerSecondsLeft = 30;
        let timerRunning = false;

        // Auth & Favorites State (Terhubung ke Backend REST API + Token JWT)
        let authToken = localStorage.getItem('brewpedia_token') || null;
        let currentUser = JSON.parse(localStorage.getItem('brewpedia_user')) || null;
        let favoriteBrews = [];
        let authMode = 'login';
        let pendingFavoriteDraft = null;

        // --- 3. INITIALIZATION ---
        document.addEventListener('DOMContentLoaded', () => {
            renderGear();
            renderIngredients();
            renderRecipes();
            renderGlossary();
            calculatePairing();
            updateAuthUI();
            if (authToken && currentUser) {
                fetchFavoritesFromServer();
            } else {
                renderFavorites();
            }
        });

        // --- 4. TAB NAVIGATION ---
        function switchTab(tabName) {
            activeTab = tabName;
            clearGlobalSearch(false);
            hideInlineTooltip();

            ['alat', 'bahan', 'resep', 'favorit'].forEach(t => {
                const btn = document.getElementById(`tab-${t}`);
                const sec = document.getElementById(`section-${t}`);
                if (t === tabName) {
                    btn.classList.add('tab-active');
                    btn.classList.remove('text-espresso/75', 'hover:bg-crema');
                    sec.classList.remove('hidden');
                } else {
                    btn.classList.remove('tab-active');
                    btn.classList.add('text-espresso/75', 'hover:bg-crema');
                    sec.classList.add('hidden');
                }
            });

            if (tabName === 'resep') {
                closeRecipeDetail();
            }
            if (tabName === 'favorit') {
                renderFavorites();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // --- 5. MENU 1: ALAT SEDUH RENDER & FILTER ---
        function filterGear(category) {
            currentGearFilter = category;
            const buttons = document.querySelectorAll('#gearFilters button');
            buttons.forEach(btn => {
                const isMatch = (category === 'Semua' && btn.textContent.includes('Semua')) || btn.textContent.includes(category);
                btn.className = isMatch 
                    ? 'pill-active px-4 py-2 rounded-full border border-espresso/15 text-xs font-semibold whitespace-nowrap transition'
                    : 'px-4 py-2 rounded-full border border-espresso/15 bg-white text-espresso/80 hover:bg-crema text-xs font-semibold whitespace-nowrap transition';
            });
            renderGear();
        }

        function renderGear() {
            const grid = document.getElementById('gearGrid');
            const filtered = currentGearFilter === 'Semua' 
                ? toolsData 
                : toolsData.filter(t => t.category === currentGearFilter);

            grid.innerHTML = filtered.map(tool => `
                <div onclick="openToolDetail('${tool.id}')" class="group bg-white rounded-2xl border border-espresso/10 p-5 shadow-xs hover:shadow-md hover:border-caramel/50 transition cursor-pointer flex flex-col justify-between">
                    <div>
                        <div class="flex items-start justify-between mb-4">
                            <div class="w-20 h-20 rounded-2xl bg-latte border border-espresso/5 flex items-center justify-center group-hover:scale-105 transition">
                                ${tool.svg}
                            </div>
                            <span class="px-2.5 py-1 rounded-lg bg-crema text-espresso/80 text-[11px] font-semibold">
                                ${tool.category}
                            </span>
                        </div>
                        <h3 class="font-serif text-lg font-bold text-espresso group-hover:text-caramel transition">${tool.name}</h3>
                        <p class="text-xs text-espresso/70 mt-1.5 leading-relaxed">${tool.tagline}</p>
                    </div>
                    <div class="mt-4 pt-3 border-t border-espresso/5 flex items-center justify-between text-xs">
                        <span class="text-espresso/50 font-medium">Level: ${tool.level}</span>
                        <span class="font-bold text-caramel group-hover:translate-x-1 transition">Cara Pakai →</span>
                    </div>
                </div>
            `).join('');
        }

        function openToolDetail(toolId) {
            const tool = toolsData.find(t => t.id === toolId);
            if (!tool) return;

            const modalContent = document.getElementById('toolModalContent');
            modalContent.innerHTML = `
                <div class="flex items-start justify-between gap-4 mb-4">
                    <div class="flex items-center gap-3.5">
                        <div class="w-16 h-16 rounded-2xl bg-crema flex items-center justify-center shrink-0">
                            ${tool.svg}
                        </div>
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-caramel">${tool.category}</span>
                            <h3 class="font-serif text-2xl font-bold text-espresso leading-tight">${tool.name}</h3>
                        </div>
                    </div>
                    <button onclick="closeModal('toolModal')" class="w-8 h-8 rounded-full bg-crema flex items-center justify-center text-espresso hover:bg-espresso/10 shrink-0">✕</button>
                </div>

                <p class="text-sm text-espresso/80 leading-relaxed mb-4 bg-white p-3.5 rounded-xl border border-espresso/10">
                    ${tool.description}
                </p>

                <div class="bg-caramel/10 border border-caramel/25 rounded-xl p-3.5 mb-5 flex items-center gap-3">
                    <span class="text-xl">⚙️</span>
                    <div>
                        <span class="text-[10px] font-bold uppercase tracking-wider text-caramelDark block">Panduan Grind Size (Kehalusan Gilingan)</span>
                        <p class="text-xs font-semibold text-espresso mt-0.5">${tool.grindGuide}</p>
                    </div>
                </div>

                <div class="mb-5">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-espresso mb-2.5 flex items-center gap-1.5">
                        <span>📋</span> Cara Pengoperasian Dasar
                    </h4>
                    <ol class="space-y-2.5">
                        ${tool.steps.map((step, idx) => `
                            <li class="flex items-start gap-3 text-xs sm:text-sm text-espresso/85 bg-white p-3 rounded-xl border border-espresso/5">
                                <span class="w-5 h-5 rounded-full bg-caramel text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                                <span>${step}</span>
                            </li>
                        `).join('')}
                    </ol>
                </div>

                <div class="bg-sage/10 border border-sage/25 rounded-xl p-3.5">
                    <h4 class="text-xs font-bold text-sage mb-1 flex items-center gap-1.5">
                        <span>🧼</span> Tips Perawatan Singkat
                    </h4>
                    <p class="text-xs text-espresso/80 leading-relaxed">${tool.maintenance}</p>
                </div>
            `;
            openModal('toolModal');
        }

        // --- 6. MENU 2: BAHAN & KARAKTER RASA ---
        function filterIngredients(type, flavor) {
            currentIngType = type;
            currentFlavorFilter = flavor;

            document.querySelectorAll('#ingredientTypeFilters button').forEach(btn => {
                const isMatch = (type === 'Semua' && btn.textContent.includes('Semua')) || btn.textContent.includes(type);
                btn.className = isMatch 
                    ? 'pill-active px-3.5 py-1.5 rounded-xl border border-espresso/15 text-xs font-semibold transition'
                    : 'px-3.5 py-1.5 rounded-xl border border-espresso/15 bg-latte text-espresso/80 hover:bg-crema text-xs font-semibold transition';
            });

            document.querySelectorAll('#flavorFilters button').forEach(btn => {
                const isMatch = (flavor === 'Semua' && btn.textContent.includes('Semua')) || btn.textContent.includes(flavor);
                btn.className = isMatch 
                    ? 'pill-active px-3 py-1.5 rounded-xl border border-espresso/15 text-xs font-semibold transition'
                    : 'px-3 py-1.5 rounded-xl border border-espresso/15 bg-latte text-espresso/80 hover:bg-crema text-xs font-semibold transition';
            });

            renderIngredients();
        }

        function renderIngredients() {
            const grid = document.getElementById('ingredientsGrid');
            const filtered = ingredientsData.filter(item => {
                const matchType = currentIngType === 'Semua' || item.type === currentIngType;
                const matchFlavor = currentFlavorFilter === 'Semua' || item.flavorTag === currentFlavorFilter;
                return matchType && matchFlavor;
            });

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-espresso/10">
                        <p class="text-sm font-semibold text-espresso/70">Tidak ada bahan yang cocok dengan kombinasi filter ini.</p>
                        <button onclick="filterIngredients('Semua', 'Semua')" class="mt-3 px-4 py-2 rounded-xl bg-caramel text-white text-xs font-semibold">Reset Filter</button>
                    </div>
                `;
                return;
            }

            grid.innerHTML = filtered.map(item => `
                <div class="bg-white rounded-2xl border border-espresso/10 p-5 shadow-xs flex flex-col justify-between">
                    <div>
                        <div class="flex items-start justify-between gap-2 mb-3">
                            <div>
                                <span class="inline-block px-2.5 py-0.5 rounded-md bg-crema text-espresso/80 text-[11px] font-bold mb-1">
                                    ${item.type}
                                </span>
                                <h3 class="font-serif text-lg font-bold text-espresso">${item.name}</h3>
                            </div>
                            <div class="flex items-center gap-1.5 bg-latte px-2.5 py-1 rounded-lg border border-espresso/10 shrink-0">
                                <span class="w-2.5 h-2.5 rounded-full ${item.roastColor}"></span>
                                <span class="text-[11px] font-semibold text-espresso/80">${item.roastLevel}</span>
                            </div>
                        </div>

                        <div class="flex flex-wrap gap-1.5 mb-3">
                            ${item.notes.map(note => `
                                <span class="px-2.5 py-1 rounded-full bg-caramel/10 text-caramelDark text-[11px] font-semibold">
                                    ✦ ${note}
                                </span>
                            `).join('')}
                        </div>

                        <div class="bg-latte rounded-xl p-3.5 border border-espresso/5 mb-3">
                            <p class="text-[11px] font-bold uppercase tracking-wider text-espresso/50 mb-1">Aroma & Efek ke Rasa Kopi:</p>
                            <p class="text-xs text-espresso/85 leading-relaxed">${item.aromaEffect}</p>
                        </div>
                    </div>

                    <div class="pt-3 border-t border-espresso/10 grid grid-cols-2 gap-2 text-xs">
                        <div>
                            <span class="text-[10px] text-espresso/50 block">Keasaman / Tekstur</span>
                            <span class="font-semibold text-espresso">${item.acidity} • ${item.body}</span>
                        </div>
                        <div class="text-right">
                            <span class="text-[10px] text-espresso/50 block">Paling Cocok Untuk</span>
                            <span class="font-bold text-caramel">${item.bestFor}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function setPairingChoice(selectId, value, group) {
    const select = document.getElementById(selectId);

    if (!select) return;

    // Mengubah nilai pilihan
    select.value = value;

    // Memperbarui tampilan kartu aktif
    document.querySelectorAll(
        `[data-pairing-group="${group}"]`
    ).forEach(button => {
        const isActive = button.dataset.value === value;

        button.classList.toggle(
            'pairing-choice-active',
            isActive
        );

        button.setAttribute(
            'aria-pressed',
            String(isActive)
        );
    });

    // Memperbarui rekomendasi racikan
    calculatePairing();
}

        function calculatePairing() {
            const bean = document.getElementById('pairBeanSelect').value;
            const milk = document.getElementById('pairMilkSelect').value;
            const box = document.getElementById('pairingResultBox');

            const combinations = {
                'fruity-none': {
                    title: 'Segar Seperti Teh Buah (Fruity & Floral)',
                    desc: 'Tanpa susu, karakter asam segar jeruk dan aroma bunga dari biji kopi akan keluar maksimal. Sangat nikmat diseduh dingin (Iced V60).',
                    badge: 'Rekomendasi: V60 Pour Over'
                },
                'fruity-fresh': {
                    title: 'Unik Seperti Stroberi / Jeruk Susu (Berry Milk)',
                    desc: 'Keasaman buah dari kopi berpadu dengan gurihnya susu segar menciptakan rasa manis seperti yogurt atau susu rasa buah.',
                    badge: 'Rekomendasi: Iced Fruity Latte'
                },
                'fruity-oat': {
                    title: 'Manis Sereal & Segar (Aromatik)',
                    desc: 'Oat milk meredam keasaman tajam biji fruity dan menambahkan sentuhan rasa biskuit gandum yang lembut.',
                    badge: 'Rekomendasi: Iced Oat Latte'
                },
                'fruity-aren': {
                    title: 'Kurang Disarankan (Rasa Bertabrakan)',
                    desc: 'Aroma smoky gula aren cenderung menutupi wangi bunga halus pada biji fruity, dan rasa asam kopi bisa terasa kurang menyatu dengan aren.',
                    badge: 'Tips: Ganti ke biji Nutty/Bold'
                },
                'nutty-none': {
                    title: 'Kopi Hitam Klasik yang Nyaman (Balanced)',
                    desc: 'Rasa cokelat dan kacang yang hangat dengan keasaman rendah. Cocok diminum pagi hari tanpa membuat perut kaget.',
                    badge: 'Rekomendasi: Americano / Tubruk'
                },
                'nutty-fresh': {
                    title: 'Creamy Seperti Cokelat Susu (Cafe Quality)',
                    desc: 'Kombinasi paling aman dan disukai semua orang! Rasa kacang dan cokelat pada biji menyatu sempurna dengan lemak susu menjadi sangat silky.',
                    badge: 'Rekomendasi: Hot Caffè Latte'
                },
                'nutty-oat': {
                    title: 'Gurih Hazelnut & Biskuit (Super Harmonis)',
                    desc: 'Perpaduan antara rasa kacang pada kopi dan gandum pada oat milk menciptakan sensasi rasa praline/hazelnut alami tanpa sirup tambahan.',
                    badge: 'Rekomendasi: Oat Cappuccino'
                },
                'nutty-aren': {
                    title: 'Es Kopi Susu Gula Aren Ideal!',
                    desc: 'Keseimbangan sempurna antara manis legit gula aren, gurihnya susu, dan body kopi yang medium.',
                    badge: 'Rekomendasi: Es Kopi Susu Gula Aren'
                },
                'bold-none': {
                    title: 'Pahit Mantap & Nendang (Strong Kick)',
                    desc: 'Sangat pekat, tidak asam sama sekali, dan tinggi kafein. Cocok untuk penyuka kopi hitam tradisional yang kuat.',
                    badge: 'Rekomendasi: Kopi Tubruk / Espresso'
                },
                'bold-fresh': {
                    title: 'Kopi Susu Klasik dengan Karakter Kopi Kuat',
                    desc: 'Rasa kopinya tidak akan kalah oleh susu. Kamu tetap bisa merasakan pahit cokelat gelap di balik gurihnya susu.',
                    badge: 'Rekomendasi: Kopi Susu Moka Pot'
                },
                'bold-oat': {
                    title: 'Bold & Creamy Nabati',
                    desc: 'Manis alami dari oat milk membantu melembutkan rasa pahit pekat dari biji Robusta/Dark Roast.',
                    badge: 'Rekomendasi: Iced Bold Oat Coffee'
                },
                'bold-aren': {
                    title: 'Juara Kedai Kopi Kekinian!',
                    desc: 'Karakter kopi yang tebal dan pahit berpadu dengan manis karamel gula aren menghasilkan rasa kopi susu kekinian yang autentik dan nendang.',
                    badge: 'Rekomendasi: Es Kopi Susu Gula Aren'
                }
            };

            const res = combinations[`${bean}-${milk}`];
            box.innerHTML = `
                <span class="inline-block px-2.5 py-0.5 rounded-md bg-caramel text-white text-[11px] font-bold mb-1.5">${res.badge}</span>
                <h4 class="font-serif text-base font-bold text-espresso mb-1">${res.title}</h4>
                <p class="text-xs text-espresso/80 leading-relaxed">${res.desc}</p>
            `;
        }

        // --- 7. INLINE TOOLTIP FORMATTER UNTUK KAMUS KOPI ---
        function formatTextWithTooltips(text) {
            let formatted = text;
            const sortedTerms = [...glossaryData].sort((a, b) => b.key.length - a.key.length);
            sortedTerms.forEach(item => {
                const regex = new RegExp(`\\b(${item.key})\\b`, 'gi');
                formatted = formatted.replace(regex, (match) => {
                    return `<span class="coffee-term" onclick="showInlineTooltip(event, '${item.key}')" onmouseenter="showInlineTooltip(event, '${item.key}')">${match}</span>`;
                });
            });
            return formatted;
        }

        function showInlineTooltip(event, termKey) {
            event.stopPropagation();
            const item = glossaryData.find(g => g.key.toLowerCase() === termKey.toLowerCase());
            if (!item) return;

            const popover = document.getElementById('inlineTooltipPopover');
            document.getElementById('tooltipTermTitle').textContent = `📖 ${item.term}`;
            document.getElementById('tooltipTermDef').textContent = item.def;

            popover.classList.remove('hidden');

            const rect = event.target.getBoundingClientRect();
            const popWidth = 280;
            let leftPos = rect.left;
            if (leftPos + popWidth > window.innerWidth - 16) {
                leftPos = window.innerWidth - popWidth - 16;
            }
            if (leftPos < 16) leftPos = 16;

            let topPos = rect.bottom + 8;
            if (topPos + 130 > window.innerHeight) {
                topPos = Math.max(16, rect.top - 135);
            }

            popover.style.width = `${popWidth}px`;
            popover.style.left = `${leftPos}px`;
            popover.style.top = `${topPos}px`;
        }

        function hideInlineTooltip() {
            const popover = document.getElementById('inlineTooltipPopover');
            if (popover) {
                popover.classList.add('hidden');
            }
        }

        window.addEventListener('click', (e) => {
            if (!e.target.closest('.coffee-term') && !e.target.closest('#inlineTooltipPopover')) {
                hideInlineTooltip();
            }
        });

        // --- 8. MENU 3: RESEP, CHECKLIST & STEP-BY-STEP VISUAL GUIDE ---
        function filterRecipes(category) {
            currentRecipeFilter = category;
            document.querySelectorAll('#recipeFilters button').forEach(btn => {
                const isMatch = (category === 'Semua' && btn.textContent.includes('Semua')) || btn.textContent.includes(category);
                btn.className = isMatch 
                    ? 'pill-active px-4 py-2 rounded-full border border-espresso/15 text-xs font-semibold whitespace-nowrap transition'
                    : 'px-4 py-2 rounded-full border border-espresso/15 bg-white text-espresso/80 hover:bg-crema text-xs font-semibold whitespace-nowrap transition';
            });
            renderRecipes();
        }

        function renderRecipes() {
            const grid = document.getElementById('recipesGrid');
            const filtered = currentRecipeFilter === 'Semua' 
                ? recipesData 
                : recipesData.filter(r => r.category === currentRecipeFilter);

            grid.innerHTML = filtered.map(recipe => `
                <div onclick="openRecipeDetail('${recipe.id}')" class="group bg-white rounded-2xl border border-espresso/10 p-5 shadow-xs hover:shadow-md hover:border-caramel/50 transition cursor-pointer flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="px-2.5 py-1 rounded-lg bg-crema text-espresso font-semibold text-[11px]">
                                ${recipe.category === 'Black Coffee' ? '☕ Black Coffee' : '🥛 Milk Based'}
                            </span>
                            <span class="text-xs font-medium text-espresso/60">⏱️ ${recipe.time}</span>
                        </div>
                        <h3 class="font-serif text-xl font-bold text-espresso group-hover:text-caramel transition mb-1.5">${recipe.title}</h3>
                        <p class="text-xs text-espresso/70 leading-relaxed mb-4">${recipe.summary}</p>
                    </div>

                    <div class="pt-3 border-t border-espresso/10 flex items-center justify-between">
                        <span class="text-[11px] font-semibold text-espresso/60">Level: ${recipe.difficulty}</span>
                        <span class="px-3 py-1.5 rounded-xl bg-espresso text-crema text-xs font-semibold group-hover:bg-caramel transition">
                            Mulai Panduan →
                        </span>
                    </div>
                </div>
            `).join('');
        }

        function openRecipeDetail(recipeId) {
            selectedRecipe = recipesData.find(r => r.id === recipeId);
            if (!selectedRecipe) return;

            currentCoffeeDose = selectedRecipe.defaultDose;
            checkedItems = {};
            currentStepIndex = 0;
            stopTimer();
            timerSecondsLeft = selectedRecipe.steps[0].duration;

            document.getElementById('recipeListView').classList.add('hidden');
            document.getElementById('recipeDetailView').classList.remove('hidden');

            renderRecipeWorkspace();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function closeRecipeDetail() {
            stopTimer();
            hideInlineTooltip();
            document.getElementById('recipeDetailView').classList.add('hidden');
            document.getElementById('recipeListView').classList.remove('hidden');
        }

        function adjustRecipeDose(newDose) {
            currentCoffeeDose = parseInt(newDose, 10);
            renderRecipeWorkspace();
        }

        function toggleChecklistItem(itemId) {
            checkedItems[itemId] = !checkedItems[itemId];
            renderRecipeWorkspace();
        }

        function setStep(index) {
            if (!selectedRecipe || index < 0 || index >= selectedRecipe.steps.length) return;
            stopTimer();
            hideInlineTooltip();
            currentStepIndex = index;
            timerSecondsLeft = selectedRecipe.steps[currentStepIndex].duration;
            renderRecipeWorkspace();
        }

        function getStepIllustrationSVG(type) {
            const visuals = {
                bloom: `
                    <svg class="w-32 h-32 mx-auto" viewBox="0 0 120 120" fill="none">
                        <path d="M25 35h70L72 90H48L25 35z" fill="#F3ECE1" stroke="#2C1E16" stroke-width="3"/>
                        <path d="M40 65c8-6 32-6 40 0" stroke="#C87D4B" stroke-width="4" stroke-linecap="round"/>
                        <circle cx="52" cy="55" r="3" fill="#C87D4B"/>
                        <circle cx="66" cy="52" r="4" fill="#C87D4B"/>
                        <circle cx="60" cy="45" r="2.5" fill="#C87D4B"/>
                        <path d="M60 12v22" stroke="#3B82F6" stroke-width="3" stroke-dasharray="4 4" stroke-linecap="round"/>
                    </svg>`,
                pour: `
                    <svg class="w-32 h-32 mx-auto" viewBox="0 0 120 120" fill="none">
                        <path d="M25 40h70L72 95H48L25 40z" fill="#F3ECE1" stroke="#2C1E16" stroke-width="3"/>
                        <ellipse cx="60" cy="58" rx="22" ry="6" stroke="#C87D4B" stroke-width="2.5"/>
                        <ellipse cx="60" cy="58" rx="12" ry="3" stroke="#C87D4B" stroke-width="2"/>
                        <path d="M85 15c-15 5-25 15-25 40" stroke="#3B82F6" stroke-width="3.5" stroke-linecap="round"/>
                    </svg>`,
                espresso: `
                    <svg class="w-32 h-32 mx-auto" viewBox="0 0 120 120" fill="none">
                        <rect x="35" y="15" width="50" height="20" rx="4" fill="#2C1E16"/>
                        <path d="M52 35v25M68 35v25" stroke="#C87D4B" stroke-width="4" stroke-linecap="round"/>
                        <path d="M38 62h44v24a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12V62z" fill="#F3ECE1" stroke="#2C1E16" stroke-width="3"/>
                        <path d="M40 70h40" stroke="#C87D4B" stroke-width="5"/>
                    </svg>`,
                ice: `
                    <svg class="w-32 h-32 mx-auto" viewBox="0 0 120 120" fill="none">
                        <path d="M35 25h50l-6 75H41L35 25z" fill="#F3ECE1" stroke="#2C1E16" stroke-width="3"/>
                        <rect x="45" y="45" width="14" height="14" rx="2" transform="rotate(-10 45 45)" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2"/>
                        <rect x="62" y="55" width="14" height="14" rx="2" transform="rotate(15 62 55)" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2"/>
                        <path d="M41 82h38l-2 16H43l-2-16z" fill="#92400E"/>
                    </svg>`,
                latte: `
                    <svg class="w-32 h-32 mx-auto" viewBox="0 0 120 120" fill="none">
                        <path d="M35 25h50l-6 75H41L35 25z" fill="#FFFFFF" stroke="#2C1E16" stroke-width="3"/>
                        <path d="M38 45h44l-2 22H40l-2-22z" fill="#C87D4B" fill-opacity="0.7"/>
                        <path d="M41 82h38l-2 16H43l-2-16z" fill="#78350F"/>
                    </svg>`,
                finish: `
                    <svg class="w-32 h-32 mx-auto" viewBox="0 0 120 120" fill="none">
                        <path d="M30 45h52v32a18 18 0 0 1-18 18H48a18 18 0 0 1-18-18V45z" fill="#F3ECE1" stroke="#2C1E16" stroke-width="3"/>
                        <path d="M82 52h8a8 8 0 0 1 0 16h-8" stroke="#2C1E16" stroke-width="3"/>
                        <path d="M46 28c0-6 6-6 6-12M58 28c0-6 6-6 6-12" stroke="#C87D4B" stroke-width="3" stroke-linecap="round"/>
                        <circle cx="92" cy="30" r="10" fill="#5E7A65"/>
                        <path d="M88 30l3 3 5-6" stroke="#FFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>`
            };
            return visuals[type] || visuals.finish;
        }

        function renderRecipeWorkspace() {
            const container = document.getElementById('recipeWorkspaceContent');
            if (!container || !selectedRecipe) return;
            const r = selectedRecipe;

            const totalWater = Math.round(currentCoffeeDose * r.ratio);
            const totalMilk = r.milkRatio > 0 ? Math.round(currentCoffeeDose * r.milkRatio) : 0;

            const totalChecks = r.checklist.length;
            const completedChecks = r.checklist.filter(item => checkedItems[item.id]).length;
            const progressPercent = Math.round((completedChecks / totalChecks) * 100);
            const isAllReady = completedChecks === totalChecks;

            const step = r.steps[currentStepIndex];
            const stepWaterTarget = Math.round(totalWater * step.waterTargetPercent);

            container.innerHTML = `
                <div class="bg-white rounded-2xl border border-espresso/10 p-5 sm:p-6 mb-6 shadow-xs">
                    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-espresso/10">
                        <div>
                            <div class="flex items-center gap-2 mb-1">
                                <span class="px-2.5 py-0.5 rounded-md bg-caramel/15 text-caramelDark text-xs font-bold">${r.category}</span>
                                <span class="text-xs text-espresso/60">• Estimasi ${r.time}</span>
                            </div>
                            <h2 class="font-serif text-2xl sm:text-3xl font-bold text-espresso">${r.title}</h2>
                            <p class="text-xs text-espresso/70 mt-1">💡 <strong>Saran Biji:</strong> ${formatTextWithTooltips(r.beanAdvice)}</p>
                        </div>

                        <div class="bg-crema rounded-xl p-3.5 border border-espresso/10 shrink-0">
                            <div class="flex items-center justify-between gap-4 mb-2">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-espresso/70">⚖️ Takaran Seduh (1:${r.ratio})</span>
                                <span class="text-xs font-bold text-caramel">${currentCoffeeDose}g Kopi</span>
                            </div>
                            <input type="range" min="10" max="36" value="${currentCoffeeDose}" oninput="adjustRecipeDose(this.value)" class="w-full accent-caramel cursor-pointer mb-2">
                            <div class="flex flex-wrap items-center gap-2 text-xs font-bold text-espresso mb-3">
                                <span class="bg-white px-2.5 py-1 rounded-lg border border-espresso/10">🫘 ${currentCoffeeDose}g Kopi</span>
                                <span class="bg-white px-2.5 py-1 rounded-lg border border-espresso/10">💧 ${totalWater}ml Air</span>
                                ${totalMilk > 0 ? `<span class="bg-white px-2.5 py-1 rounded-lg border border-espresso/10">🥛 ${totalMilk}ml ${r.id === 'americano' ? 'Air Tambahan' : 'Susu'}</span>` : ''}
                            </div>
                            <button onclick="triggerSaveFromRecipe()" class="w-full py-2 px-3 rounded-xl bg-caramel hover:bg-caramelDark text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs">
                                <span>❤️</span> Simpan Racikan Favorit
                            </button>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
                        <div class="lg:col-span-5 bg-latte rounded-2xl p-4 sm:p-5 border border-espresso/10 flex flex-col justify-between">
                            <div>
                                <div class="flex items-center justify-between mb-2">
                                    <h3 class="font-serif text-lg font-bold text-espresso flex items-center gap-2">
                                        <span>✅</span> Preparation Checklist
                                    </h3>
                                    <span class="text-xs font-bold ${isAllReady ? 'text-sage' : 'text-caramel'}">${completedChecks}/${totalChecks} Siap</span>
                                </div>
                                <p class="text-xs text-espresso/65 mb-3">Centang semua alat & bahan sebelum mulai menyeduh agar tidak panik di tengah jalan.</p>

                                <div class="w-full h-2 bg-espresso/10 rounded-full overflow-hidden mb-4">
                                    <div class="h-full ${isAllReady ? 'bg-sage' : 'bg-caramel'} transition-all duration-300" style="width: ${progressPercent}%"></div>
                                </div>

                                <div class="space-y-2.5">
                                    ${r.checklist.map(item => {
                                        const isChecked = !!checkedItems[item.id];
                                        return `
                                            <label class="flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition
                                        ${isChecked
                                            ? 'bg-sage/10 border-sage/30'
                                            : 'bg-white border-espresso/10 hover:border-caramel/40'}">

                                        <input
                                            type="checkbox"
                                            ${isChecked ? 'checked' : ''}
                                            onchange="toggleChecklistItem('${item.id}')"
                                            class="mt-0.5 w-4 h-4 accent-sage rounded cursor-pointer shrink-0">

                                        <span class="text-xs leading-relaxed
                                            ${isChecked
                                                ? 'line-through text-espresso/50'
                                                : 'text-espresso font-medium'}">
                                            ${formatTextWithTooltips(item.text)}
                                        </span>
                                    </label>
                                        `;
                                    }).join('')}
                                </div>
                            </div>

                            <div class="mt-4 pt-3 border-t border-espresso/10">
                                ${isAllReady 
                                    ? `<div class="p-3 rounded-xl bg-sage text-white text-xs font-semibold text-center shadow-xs">🎉 Semua bahan siap! Silakan ikuti panduan di samping.</div>`
                                    : `<div class="p-3 rounded-xl bg-crema text-espresso/75 text-xs text-center">Lengkapi checklist di atas untuk memastikan kesiapan seduh.</div>`
                                }
                            </div>
                        </div>

                        <div class="lg:col-span-7 bg-espresso text-crema rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-md">
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-5">
                                    <div class="flex items-center gap-1.5 flex-wrap">
                                        ${r.steps.map((_, idx) => `
                                            <button onclick="setStep(${idx})" class="px-3 py-1 rounded-full text-xs font-bold transition ${idx === currentStepIndex ? 'bg-caramel text-white' : 'bg-crema/10 text-crema/60 hover:bg-crema/20'}">
                                                Langkah ${idx + 1}
                                            </button>
                                        `).join('')}
                                    </div>
                                    <span class="text-xs text-crema/60 font-medium">${currentStepIndex + 1} dari ${r.steps.length}</span>
                                </div>

                                <div class="bg-roast/80 border border-crema/10 rounded-2xl p-4 mb-4 text-center">
                                    ${getStepIllustrationSVG(step.visualType)}
                                    ${r.id === 'v60-recipe' ? `
                                        <div class="mt-2 inline-block px-3 py-1 rounded-full bg-caramel/20 text-caramel text-xs font-bold">
                                            🎯 Target Timbangan Air: ${stepWaterTarget} ml
                                        </div>
                                    ` : ''}
                                </div>

                                <h4 class="font-serif text-xl font-bold text-white mb-2">${formatTextWithTooltips(step.title)}</h4>
                                <p class="text-xs sm:text-sm text-crema/85 leading-relaxed mb-2">${formatTextWithTooltips(step.instruction)}</p>
                                <p class="text-[11px] text-crema/55 mb-5">Klik istilah bergaris putus-putus untuk melihat artinya.</p>
                            </div>

                            <div class="pt-4 border-t border-crema/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div class="flex items-center gap-3 bg-roast px-4 py-2.5 rounded-xl border border-crema/15 w-full sm:w-auto justify-between sm:justify-start">
                                    <div>
                                        <span class="text-[10px] uppercase tracking-wider text-crema/50 block">Brew Timer</span>
                                        <span id="timerDisplay" class="font-mono text-xl font-bold text-caramel">${formatTime(timerSecondsLeft)}</span>
                                    </div>
                                    <div class="flex items-center gap-1.5">
                                        <button onclick="toggleTimer()" id="timerToggleBtn" class="px-3 py-1.5 rounded-lg bg-caramel hover:bg-caramelDark text-white text-xs font-bold transition">
                                            ${timerRunning ? 'Pause' : 'Start'}
                                        </button>
                                        <button onclick="resetTimer()" class="px-2.5 py-1.5 rounded-lg bg-crema/10 hover:bg-crema/20 text-crema text-xs font-semibold transition">
                                            Reset
                                        </button>
                                    </div>
                                </div>

                                <div class="flex items-center gap-2 w-full sm:w-auto justify-end">
                                    <button onclick="setStep(${currentStepIndex - 1})" ${currentStepIndex === 0 ? 'disabled' : ''} class="px-4 py-2.5 rounded-xl bg-crema/10 hover:bg-crema/20 disabled:opacity-30 text-xs font-semibold transition">
                                        ← Sebelumnya
                                    </button>
                                    ${currentStepIndex < r.steps.length - 1 ? `
                                        <button onclick="setStep(${currentStepIndex + 1})" class="px-4 py-2.5 rounded-xl bg-crema text-espresso hover:bg-white text-xs font-bold transition">
                                            Lanjut →
                                        </button>
                                    ` : `
                                        <button onclick="closeRecipeDetail()" class="px-4 py-2.5 rounded-xl bg-sage text-white hover:opacity-90 text-xs font-bold transition">
                                            Selesai Menyeduh 🎉
                                        </button>
                                    `}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // --- 9. BREW TIMER LOGIC ---
        function formatTime(sec) {
            const m = Math.floor(sec / 60).toString().padStart(2, '0');
            const s = (sec % 60).toString().padStart(2, '0');
            return `${m}:${s}`;
        }

        function toggleTimer() {
            if (timerRunning) {
                stopTimer();
            } else {
                if (timerSecondsLeft <= 0) {
                    timerSecondsLeft = selectedRecipe.steps[currentStepIndex].duration;
                }
                timerRunning = true;
                const btn = document.getElementById('timerToggleBtn');
                if (btn) btn.textContent = 'Pause';

                timerInterval = setInterval(() => {
                    timerSecondsLeft--;
                    const display = document.getElementById('timerDisplay');
                    if (display) display.textContent = formatTime(Math.max(0, timerSecondsLeft));

                    if (timerSecondsLeft <= 0) {
                        stopTimer();
                        if (display) display.textContent = "00:00 ✓";
                    }
                }, 1000);
            }
        }

        function stopTimer() {
            timerRunning = false;
            clearInterval(timerInterval);
            const btn = document.getElementById('timerToggleBtn');
            if (btn) btn.textContent = 'Start';
        }

        function resetTimer() {
            stopTimer();
            if (selectedRecipe) {
                timerSecondsLeft = selectedRecipe.steps[currentStepIndex].duration;
                const display = document.getElementById('timerDisplay');
                if (display) display.textContent = formatTime(timerSecondsLeft);
            }
        }

        // --- 10. GLOBAL SEARCH ACROSS ALL CATEGORIES ---
        function handleGlobalSearch(query) {
            const q = query.trim().toLowerCase();
            const clearBtn = document.getElementById('clearSearchBtn');
            const searchSection = document.getElementById('globalSearchSection');
            const mainSections = ['section-alat', 'section-bahan', 'section-resep', 'section-favorit'];

            if (q.length === 0) {
                clearGlobalSearch();
                return;
            }

            clearBtn.classList.remove('hidden');
            searchSection.classList.remove('hidden');
            mainSections.forEach(id => document.getElementById(id).classList.add('hidden'));

            const matchedTools = toolsData.filter(t => 
                t.name.toLowerCase().includes(q) || t.tagline.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
            );
            const matchedIngredients = ingredientsData.filter(i => 
                i.name.toLowerCase().includes(q) || i.notes.some(n => n.toLowerCase().includes(q)) || i.bestFor.toLowerCase().includes(q)
            );
            const matchedRecipes = recipesData.filter(r => 
                r.title.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q) || r.beanAdvice.toLowerCase().includes(q)
            );

            const totalFound = matchedTools.length + matchedIngredients.length + matchedRecipes.length;
            document.getElementById('searchResultCount').textContent = `Ditemukan ${totalFound} hasil untuk kata kunci "${query}"`;

            const resultsGrid = document.getElementById('globalSearchResultsGrid');
            if (totalFound === 0) {
                resultsGrid.innerHTML = `
                    <div class="col-span-full bg-white rounded-2xl p-8 text-center border border-espresso/10">
                        <p class="text-sm font-bold text-espresso mb-1">Tidak ditemukan hasil untuk "${query}"</p>
                        <p class="text-xs text-espresso/60">Coba kata kunci lain seperti "V60", "Gayo", "Oat", "Espresso", atau "Latte".</p>
                    </div>
                `;
                return;
            }

            let html = '';

            matchedTools.forEach(t => {
                html += `
                    <div onclick="openToolDetail('${t.id}')" class="bg-white p-4 rounded-2xl border border-espresso/10 hover:border-caramel cursor-pointer transition">
                        <span class="inline-block px-2 py-0.5 rounded bg-espresso text-crema text-[10px] font-bold mb-2">⚙️ Alat Seduh</span>
                        <h4 class="font-serif font-bold text-base text-espresso">${t.name}</h4>
                        <p class="text-xs text-espresso/70 mt-1 line-clamp-2">${t.tagline}</p>
                    </div>
                `;
            });

            matchedIngredients.forEach(i => {
                html += `
                    <div onclick="switchTab('bahan')" class="bg-white p-4 rounded-2xl border border-espresso/10 hover:border-caramel cursor-pointer transition">
                        <span class="inline-block px-2 py-0.5 rounded bg-caramel text-white text-[10px] font-bold mb-2">🫘 ${i.type}</span>
                        <h4 class="font-serif font-bold text-base text-espresso">${i.name}</h4>
                        <p class="text-xs text-espresso/70 mt-1">Notes: ${i.notes.join(', ')}</p>
                    </div>
                `;
            });

            matchedRecipes.forEach(r => {
                html += `
                    <div onclick="switchTab('resep'); openRecipeDetail('${r.id}')" class="bg-white p-4 rounded-2xl border border-espresso/10 hover:border-caramel cursor-pointer transition">
                        <span class="inline-block px-2 py-0.5 rounded bg-sage text-white text-[10px] font-bold mb-2">☕ Resep Seduh</span>
                        <h4 class="font-serif font-bold text-base text-espresso">${r.title}</h4>
                        <p class="text-xs text-espresso/70 mt-1 line-clamp-2">${r.summary}</p>
                    </div>
                `;
            });

            resultsGrid.innerHTML = html;
        }

        function clearGlobalSearch(restoreTab = true) {
            document.getElementById('globalSearchInput').value = '';
            document.getElementById('clearSearchBtn').classList.add('hidden');
            document.getElementById('globalSearchSection').classList.add('hidden');
            if (restoreTab) {
                document.getElementById(`section-${activeTab}`).classList.remove('hidden');
            }
        }

        // --- 11. GLOSSARY MODAL ---
        function renderGlossary() {
            const list = document.getElementById('glossaryList');
            list.innerHTML = glossaryData.map(item => `
                <div class="bg-white p-3.5 rounded-xl border border-espresso/10">
                    <h4 class="font-serif font-bold text-sm text-caramelDark mb-1">${item.term}</h4>
                    <p class="text-xs text-espresso/80 leading-relaxed">${item.def}</p>
                </div>
            `).join('');
        }

        function openModal(id) {
            document.getElementById(id).classList.remove('hidden');
        }

        function closeModal(id) {
            document.getElementById(id).classList.add('hidden');
        }

        window.addEventListener('click', (e) => {
            ['toolModal', 'glossaryModal', 'pairingModal', 'saveBrewModal', 'authModal'].forEach(id => {
                const modal = document.getElementById(id);
                if (e.target === modal) {
                    closeModal(id);
                }
            });
        });

        // --- 12. AUTH & SIMPAN RACIKAN FAVORIT LOGIC (TERHUBUNG BACKEND API) ---
        function showToast(msg, icon = '✅') {
            const toast = document.getElementById('toastBanner');
            document.getElementById('toastIcon').textContent = icon;
            document.getElementById('toastMessage').textContent = msg;
            toast.classList.remove('hidden');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 3200);
        }

        function getAuthHeaders() {
            const headers = { 'Content-Type': 'application/json' };
            if (authToken) {
                headers['Authorization'] = `Bearer ${authToken}`;
            }
            return headers;
        }

        async function fetchFavoritesFromServer() {
            if (!authToken) {
                favoriteBrews = [];
                renderFavorites();
                return;
            }
            try {
                const res = await fetch('/api/favorites', {
                    method: 'GET',
                    headers: getAuthHeaders()
                });
                if (res.status === 401 || res.status === 403) {
                    logoutUser(true);
                    return;
                }
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || 'Gagal memuat favorit');

                favoriteBrews = data.favorites || [];
                updateAuthUI();
                renderFavorites();
            } catch (err) {
                console.error('Error fetchFavoritesFromServer:', err);
                showToast('Gagal memuat daftar racikan favorit dari server.', '⚠️');
            }
        }

        function updateAuthUI() {
            const desktopBox = document.getElementById('desktopAuthContainer');
            const mobileBox = document.getElementById('mobileAuthContainer');
            const badge = document.getElementById('favCountBadge');
            const headerUserBadge = document.getElementById('favHeaderUserBadge');

            if (currentUser && authToken) {
                badge.textContent = favoriteBrews.length;
                badge.classList.remove('hidden');

                desktopBox.innerHTML = `
                    <div class="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-espresso/15">
                        <span class="w-6 h-6 rounded-full bg-caramel text-white text-xs font-bold flex items-center justify-center uppercase">${currentUser.name.charAt(0)}</span>
                        <span class="text-xs font-bold text-espresso">${currentUser.name}</span>
                        <button onclick="logoutUser()" class="text-[11px] text-espresso/50 hover:text-red-600 font-semibold ml-1 pl-2 border-l border-espresso/10">Keluar</button>
                    </div>
                `;
                mobileBox.innerHTML = `
                    <button onclick="logoutUser()" class="px-2.5 py-2 rounded-xl bg-white border border-espresso/15 text-espresso text-xs font-bold">
                        👤 ${currentUser.name} (Keluar)
                    </button>
                `;
                if (headerUserBadge) {
                    headerUserBadge.innerHTML = `
                        <div class="px-3.5 py-2 rounded-xl bg-crema/10 border border-crema/15 text-xs">
                            <span class="text-crema/70 block text-[10px]">Masuk sebagai</span>
                            <span class="font-bold text-white">👤 ${currentUser.name}</span>
                        </div>
                    `;
                }
            } else {
                badge.classList.add('hidden');
                desktopBox.innerHTML = `
                    <button onclick="openAuthModal(false)" class="px-4 py-2.5 rounded-xl bg-espresso hover:bg-roast text-crema text-xs font-bold transition shadow-xs">
                        Masuk / Daftar
                    </button>
                `;
                mobileBox.innerHTML = `
                    <button onclick="openAuthModal(false)" class="px-3 py-2 rounded-xl bg-espresso text-crema text-xs font-bold">
                        Masuk
                    </button>
                `;
                if (headerUserBadge) {
                    headerUserBadge.innerHTML = `
                        <button onclick="openAuthModal(false)" class="px-4 py-2 rounded-xl bg-crema text-espresso hover:bg-white text-xs font-bold transition">
                            Masuk / Daftar Akun
                        </button>
                    `;
                }
            }
        }

        function openAuthModal(fromSaveAction = false) {
            const alertBox = document.getElementById('authContextAlert');
            if (fromSaveAction) {
                alertBox.classList.remove('hidden');
            } else {
                alertBox.classList.add('hidden');
            }
            switchAuthMode('login');
            openModal('authModal');
        }

        function switchAuthMode(mode) {
            authMode = mode;
            const tabLogin = document.getElementById('authTabLogin');
            const tabReg = document.getElementById('authTabRegister');
            const nameField = document.getElementById('authNameField');
            const nameInput = document.getElementById('authNameInput');
            const submitBtn = document.getElementById('authSubmitBtn');

            if (mode === 'login') {
                tabLogin.className = 'py-2 rounded-lg bg-espresso text-crema text-xs font-bold transition';
                tabReg.className = 'py-2 rounded-lg text-espresso/70 hover:text-espresso text-xs font-bold transition';
                nameField.classList.add('hidden');
                nameInput.required = false;
                submitBtn.textContent = 'Masuk ke Brewpedia';
            } else {
                tabReg.className = 'py-2 rounded-lg bg-espresso text-crema text-xs font-bold transition';
                tabLogin.className = 'py-2 rounded-lg text-espresso/70 hover:text-espresso text-xs font-bold transition';
                nameField.classList.remove('hidden');
                nameInput.required = true;
                submitBtn.textContent = 'Daftar & Lanjutkan';
            }
        }

        async function handleAuthSubmit(e) {
            e.preventDefault();
            const email = document.getElementById('authEmailInput').value.trim();
            const password = document.getElementById('authPasswordInput').value;
            const name = document.getElementById('authNameInput').value.trim();
            const submitBtn = document.getElementById('authSubmitBtn');

            const endpoint = authMode === 'register' ? '/api/register' : '/api/login';
            const payload = authMode === 'register' ? { name, email, password } : { email, password };

            try {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Memproses...';

                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const data = await res.json();

                if (!res.ok) {
                    showToast(data.message || 'Autentikasi gagal.', '⚠️');
                    return;
                }

                authToken = data.token;
                currentUser = data.user;
                localStorage.setItem('brewpedia_token', authToken);
                localStorage.setItem('brewpedia_user', JSON.stringify(currentUser));

                closeModal('authModal');
                document.getElementById('authPasswordInput').value = '';
                updateAuthUI();
                await fetchFavoritesFromServer();
                showToast(data.message || `Selamat datang, ${currentUser.name}!`, '👋');

                if (pendingFavoriteDraft) {
                    openSaveBrewForm(pendingFavoriteDraft);
                    pendingFavoriteDraft = null;
                }
            } catch (err) {
                console.error('Error handleAuthSubmit:', err);
                showToast('Tidak dapat terhubung ke server backend.', '⚠️');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = authMode === 'register' ? 'Daftar & Lanjutkan' : 'Masuk ke Brewpedia';
            }
        }

        function logoutUser(silent = false) {
            authToken = null;
            currentUser = null;
            favoriteBrews = [];
            pendingFavoriteDraft = null;
            localStorage.removeItem('brewpedia_token');
            localStorage.removeItem('brewpedia_user');
            updateAuthUI();
            renderFavorites();
            if (!silent) {
                showToast('Kamu telah keluar dari akun.', 'ℹ️');
            }
        }

        function triggerSaveFromRecipe() {
            if (!selectedRecipe) return;
            const totalWater = Math.round(currentCoffeeDose * selectedRecipe.ratio);
            const totalMilk = selectedRecipe.milkRatio > 0 ? Math.round(currentCoffeeDose * selectedRecipe.milkRatio) : 0;

            const draft = {
                recipeId: selectedRecipe.id,
                defaultTitle: `${selectedRecipe.title} (${currentCoffeeDose}g)`,
                coffeeGrams: currentCoffeeDose,
                waterMl: totalWater,
                milkMl: totalMilk,
                milkLabel: selectedRecipe.id === 'americano' ? 'Air Tambahan' : 'Susu',
                source: 'Resep Seduh'
            };

            if (!currentUser || !authToken) {
                pendingFavoriteDraft = draft;
                openAuthModal(true);
            } else {
                openSaveBrewForm(draft);
            }
        }

        function triggerSaveFromPairing() {
            const beanSelect = document.getElementById('pairBeanSelect');
            const milkSelect = document.getElementById('pairMilkSelect');
            const beanText = beanSelect.options[beanSelect.selectedIndex].text.split('(')[0].trim();
            const milkText = milkSelect.options[milkSelect.selectedIndex].text.split('(')[0].trim();

            const draft = {
                recipeId: null,
                defaultTitle: `Racikan ${beanText} + ${milkText}`,
                coffeeGrams: 15,
                waterMl: milkSelect.value === 'none' ? 225 : 40,
                milkMl: milkSelect.value === 'none' ? 0 : 140,
                milkLabel: milkText,
                source: 'Pairing Lab'
            };

            closeModal('pairingModal');
            if (!currentUser || !authToken) {
                pendingFavoriteDraft = draft;
                openAuthModal(true);
            } else {
                openSaveBrewForm(draft);
            }
        }

        function openSaveBrewForm(draft) {
            pendingFavoriteDraft = draft;
            document.getElementById('favTitleInput').value = draft.defaultTitle;
            document.getElementById('favNotesInput').value = '';
            document.getElementById('favSummaryPreview').innerHTML = `
                <span class="font-bold text-espresso block mb-1">Komposisi Takaran (${draft.source}):</span>
                <span>🫘 ${draft.coffeeGrams}g Kopi • 💧 ${draft.waterMl}ml Air ${draft.milkMl > 0 ? `• 🥛 ${draft.milkMl}ml ${draft.milkLabel}` : ''}</span>
            `;
            openModal('saveBrewModal');
        }

        async function confirmSaveFavorite(e) {
            e.preventDefault();
            if (!currentUser || !authToken || !pendingFavoriteDraft) return;

            const payload = {
                title: document.getElementById('favTitleInput').value.trim(),
                notes: document.getElementById('favNotesInput').value.trim(),
                recipeId: pendingFavoriteDraft.recipeId,
                coffeeGrams: pendingFavoriteDraft.coffeeGrams,
                waterMl: pendingFavoriteDraft.waterMl,
                milkMl: pendingFavoriteDraft.milkMl,
                milkLabel: pendingFavoriteDraft.milkLabel
            };

            try {
                const res = await fetch('/api/favorites', {
                    method: 'POST',
                    headers: getAuthHeaders(),
                    body: JSON.stringify(payload)
                });
                const data = await res.json();

                if (!res.ok) {
                    showToast(data.message || 'Gagal menyimpan racikan.', '⚠️');
                    return;
                }

                pendingFavoriteDraft = null;
                closeModal('saveBrewModal');
                await fetchFavoritesFromServer();
                showToast(data.message || 'Racikan berhasil disimpan ke Favorit!', '❤️');
            } catch (err) {
                console.error('Error confirmSaveFavorite:', err);
                showToast('Gagal terhubung ke server saat menyimpan.', '⚠️');
            }
        }

        async function deleteFavorite(favId) {
            if (!authToken) return;
            try {
                const res = await fetch(`/api/favorites/${favId}`, {
                    method: 'DELETE',
                    headers: getAuthHeaders()
                });
                const data = await res.json();

                if (!res.ok) {
                    showToast(data.message || 'Gagal menghapus racikan.', '⚠️');
                    return;
                }

                await fetchFavoritesFromServer();
                showToast(data.message || 'Racikan dihapus dari daftar favorit.', '🗑️');
            } catch (err) {
                console.error('Error deleteFavorite:', err);
                showToast('Gagal terhubung ke server saat menghapus.', '⚠️');
            }
        }

        function loadFavoriteToRecipe(favId) {
            const fav = favoriteBrews.find(f => Number(f.id) === Number(favId));
            if (!fav) return;
            if (fav.recipe_id) {
                switchTab('resep');
                openRecipeDetail(fav.recipe_id);
                adjustRecipeDose(fav.coffee_grams);
                showToast(`Takaran "${fav.title}" dimuat!`, '⚖️');
            } else {
                switchTab('bahan');
                openModal('pairingModal');
            }
        }

        function renderFavorites() {
            const container = document.getElementById('favoritesContainer');
            if (!container) return;

            if (!currentUser || !authToken) {
                container.innerHTML = `
                    <div class="bg-white rounded-2xl border border-espresso/10 p-8 sm:p-10 text-center max-w-2xl mx-auto shadow-xs">
                        <div class="w-16 h-16 rounded-2xl bg-crema text-caramel text-3xl flex items-center justify-center mx-auto mb-4">
                            ☕
                        </div>
                        <h3 class="font-serif text-xl sm:text-2xl font-bold text-espresso mb-2">Belum Ada Racikan Favorit Tersimpan</h3>
                        <p class="text-xs sm:text-sm text-espresso/75 leading-relaxed mb-6">
                            Yuk, mulai eksplorasi dan atur takaran seduhmu di menu <strong>Resep & Panduan Seduh</strong> atau coba kombinasi rasa di <strong>Pairing Lab</strong>. Setelah menemukan takaran yang pas, klik tombol <strong>"Simpan Racikan Favorit"</strong> (kamu akan diminta login dulu agar catatan racikanmu tersimpan permanen di database!).
                        </p>
                        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <button onclick="switchTab('resep')" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-caramel hover:bg-caramelDark text-white text-xs font-bold transition shadow-xs">
                                ☕ Mulai Racik di Menu Resep
                            </button>
                            <button onclick="switchTab('bahan'); openModal('pairingModal')" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-crema hover:bg-espresso/10 text-espresso text-xs font-bold transition">
                                🧪 Coba Pairing Lab
                            </button>
                        </div>
                        <p class="text-[11px] text-espresso/50 mt-5 pt-4 border-t border-espresso/10">
                            Sudah pernah menyimpan racikan sebelumnya? <button onclick="openAuthModal(false)" class="text-caramelDark font-bold underline hover:text-espresso">Masuk ke akunmu di sini</button>
                        </p>
                    </div>
                `;
                return;
            }

            if (favoriteBrews.length === 0) {
                container.innerHTML = `
                    <div class="bg-white rounded-2xl border border-espresso/10 p-8 text-center max-w-xl mx-auto shadow-xs">
                        <span class="text-3xl block mb-3">📝</span>
                        <h3 class="font-serif text-xl font-bold text-espresso mb-2">Daftar Favoritmu Masih Kosong, ${currentUser.name}</h3>
                        <p class="text-xs sm:text-sm text-espresso/75 leading-relaxed mb-5">
                            Atur gramasi kopi di menu <strong>Resep & Panduan Seduh</strong> atau racik kombinasi biji dan susu di <strong>Pairing Lab</strong>, lalu klik <strong>Simpan Racikan Favorit</strong> untuk menyimpannya ke database.
                        </p>
                        <button onclick="switchTab('resep')" class="px-5 py-2.5 rounded-xl bg-espresso hover:bg-roast text-crema text-xs font-bold transition">
                            Pilih Resep & Mulai Racik →
                        </button>
                    </div>
                `;
                return;
            }

            container.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    ${favoriteBrews.map(fav => {
                        const formattedDate = fav.created_at
                            ? new Date(fav.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                            : 'Baru saja';
                        return `
                        <div class="bg-white rounded-2xl border border-espresso/10 p-5 shadow-xs flex flex-col justify-between">
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-2">
                                    <span class="text-[11px] font-semibold text-espresso/50">Disimpan ${formattedDate}</span>
                                    <button onclick="deleteFavorite('${String(fav.id)}')" class="text-xs text-espresso/40 hover:text-red-600 transition" title="Hapus Racikan">🗑️ Hapus</button>
                                </div>
                                <h3 class="font-serif text-lg font-bold text-espresso mb-3">${fav.title}</h3>
                                
                                <div class="flex flex-wrap gap-1.5 mb-3 text-xs font-bold text-espresso">
                                    <span class="bg-latte px-2.5 py-1 rounded-lg border border-espresso/10">🫘 ${fav.coffee_grams}g</span>
                                    <span class="bg-latte px-2.5 py-1 rounded-lg border border-espresso/10">💧 ${fav.water_ml}ml</span>
                                    ${fav.milk_ml > 0 ? `<span class="bg-latte px-2.5 py-1 rounded-lg border border-espresso/10">🥛 ${fav.milk_ml}ml ${fav.milk_label || 'Susu'}</span>` : ''}
                                </div>

                                ${fav.notes ? `
                                    <div class="bg-crema/60 rounded-xl p-3 text-xs text-espresso/80 italic mb-4">
                                        "${fav.notes}"
                                    </div>
                                ` : ''}
                            </div>

                            <button onclick="loadFavoriteToRecipe('${String(fav.id)}')" class="w-full py-2.5 px-3 rounded-xl bg-espresso hover:bg-roast text-crema text-xs font-bold transition mt-2">
                                ${fav.recipe_id ? '⚖️ Muat Takaran & Seduh Ulang' : '🧪 Buka di Pairing Lab'}
                            </button>
                        </div>
                    `;
                    }).join('')}
                </div>
            `;
        }
