// script.js

const translations = {
    "nav_beranda": { id: "Beranda", en: "Home" },
    "nav_program": { id: "Program", en: "Programs" },
    "nav_wilayah": { id: "Fokus Wilayah", en: "Focus Areas" },
    "nav_modul": { id: "Modul", en: "Module" },
    "nav_galeri": { id: "Galeri", en: "Gallery" },
    "nav_mitra": { id: "Mitra", en: "Partners" },
    "nav_kontak": { id: "Kontak", en: "Contact" },
    "nav_cta": { id: "Kontak Kami", en: "Contact Us" },
    "stat_regions_label": { id: "Wilayah Fokus", en: "Focus Regions" },
    "stat_pillars_label": { id: "Pilar Utama", en: "Main Pillars" },
    "stat_beneficiaries_label": { id: "Keluarga Terbantu", en: "Families Impacted" },
    "stat_partners_label": { id: "Mitra Global", en: "Global Partners" },
    "modal_open_btn": { id: "Buka Peta Interaktif &rarr;", en: "Open Interactive Map &rarr;" },
    "hero_badge": { id: "UMMA MUDA INDONESIA", en: "UMMA MUDA INDONESIA" },
    "hero_title1": { id: "Aksi Dari Timur Indonesia", en: "Action From Eastern Indonesia" },
    "hero_title2": { id: "Langkah kecil untuk hidup yang lebih layak", en: "Small steps towards a better life" },
    "hero_desc": { id: "Berkomitmen menghadirkan akses dasar air bersih, sanitasi yang layak, intervensi gizi terpadu, dan perlindungan inklusif bagi saudara kita di wilayah 3T.", en: "Committed to providing basic access to clean water, proper sanitation, integrated nutrition interventions, and inclusive protection for our brothers and sisters in 3T regions." },
    "hero_btn1": { id: "Lihat Dokumentasi", en: "View Documentation" },
    "hero_btn2": { id: "Lihat Program", en: "View Programs" },
    "pillar_badge": { id: "Pilar Intervensi", en: "Intervention Pillars" },
    "pillar_title": { id: "4 Pilar Program Utama", en: "4 Main Program Pillars" },
    "pillar_desc": { id: "Inisiatif kami berfokus pada pendekatan holistik untuk menyelesaikan akar permasalahan di daerah sasaran melalui aksi nyata.", en: "Our initiatives focus on a holistic approach to solving root problems in target areas through real action." },
    "pillar1_title": { id: "Air Bersih", en: "Clean Water" },
    "pillar1_desc": { id: "Membangun instalasi air bersih dan menerapkan teknologi filtrasi sederhana berbasis masyarakat untuk memastikan akses air minum yang aman dan berkelanjutan.", en: "Building clean water installations and applying community-based simple filtration technology to ensure safe and sustainable access to drinking water." },
    "pillar2_title": { id: "Sanitasi Kemanusiaan", en: "Humanitarian Sanitation" },
    "pillar2_desc": { id: "Pengadaan fasilitas MCK yang layak serta edukasi masif terkait Perilaku Hidup Bersih dan Sehat (PHBS) untuk menekan angka penyakit menular.", en: "Provision of proper sanitation facilities and massive education regarding Clean and Healthy Living Behaviors (PHBS) to reduce infectious diseases." },
    "pillar3_title": { id: "Gizi & Tumbuh Kembang", en: "Nutrition & Growth" },
    "pillar3_desc": { id: "Pemberian intervensi gizi terpadu, pemantauan kesehatan ibu dan anak, serta program konkret pencegahan stunting secara komprehensif.", en: "Provision of integrated nutrition interventions, maternal and child health monitoring, and comprehensive concrete stunting prevention programs." },
    "pillar4_title": { id: "Inklusi Disabilitas", en: "Disability Inclusion" },
    "pillar4_desc": { id: "Mendorong pemberdayaan ekonomi, penyediaan alat bantu aksesibilitas, serta advokasi hak-hak dasar bagi penyandang disabilitas di daerah terpencil.", en: "Encouraging economic empowerment, providing accessibility aids, and advocating for the basic rights of people with disabilities in remote areas." },
    "focus_badge": { id: "Jangkauan Intervensi", en: "Intervention Reach" },
    "focus_title": { id: "Wilayah Intervensi Fokus", en: "Focus Intervention Areas" },
    "focus_desc": { id: "Mendedikasikan sumber daya pada titik-titik krusial di Indonesia Timur yang sangat membutuhkan akselerasi pembangunan dasar.", en: "Dedicating resources to crucial points in Eastern Indonesia that desperately need acceleration of basic development." },
    "focus1_tag": { id: "Titik Perintis", en: "Pioneer Hub" },
    "focus1_title": { id: "Papua", en: "Papua" },
    "focus1_desc": { id: "Titik mula pergerakan kami. Memfokuskan pada pembangunan sanitasi perintis dan penyediaan akses air di wilayah pedalaman.", en: "The starting point of our movement. Focusing on pioneer sanitation development and water access provision in remote areas." },
    "focus2_tag": { id: "Intervensi Gizi", en: "Nutrition Intervention" },
    "focus2_title": { id: "Nusa Tenggara Barat (NTB)", en: "West Nusa Tenggara (NTB)" },
    "focus2_desc": { id: "Intervensi difokuskan pada penanganan gizi spesifik, penyediaan air bersih di daerah krisis air, dan penguatan kelompok rentan.", en: "Interventions are focused on specific nutrition handling, clean water provision in water crisis areas, and strengthening vulnerable groups." },
    "focus3_tag": { id: "Sanitasi Komunal", en: "Communal Sanitation" },
    "focus3_title": { id: "Nusa Tenggara Timur (NTT)", en: "East Nusa Tenggara (NTT)" },
    "focus3_desc": { id: "Mengatasi tingginya angka stunting melalui kolaborasi lintas sektor serta pemenuhan infrastruktur sanitasi komunal yang adaptif.", en: "Overcoming the high rate of stunting through cross-sector collaboration and the fulfillment of adaptive communal sanitation infrastructure." },
    "focus4_tag": { id: "Infrastruktur Pesisir", en: "Coastal Infrastructure" },
    "focus4_title": { id: "Sulawesi", en: "Sulawesi" },
    "focus4_desc": { id: "Penguatan infrastruktur air bersih pesisir, penanganan stunting terpadu, dan pemberdayaan inklusif di wilayah Sulawesi Selatan dan sekitarnya.", en: "Strengthening coastal clean water infrastructure, integrated stunting intervention, and inclusive empowerment in South Sulawesi and surrounding areas." },
    "focus5_tag": { id: "Inklusi Berbasis Komunitas", en: "Community-Based Inclusion" },
    "focus5_title": { id: "Bali", en: "Bali" },
    "focus5_desc": { id: "Fokus pada pemberdayaan disabilitas berbasis komunitas, sanitasi ramah lingkungan, serta dukungan ketahanan pangan bagi keluarga rentan.", en: "Focusing on community-based disability empowerment, eco-friendly sanitation, and food security support for vulnerable families." },
    "focus6_tag": { id: "Filtrasi Kepulauan", en: "Island Water Filtration" },
    "focus6_title": { id: "Maluku", en: "Maluku" },
    "focus6_desc": { id: "Menjangkau pulau-pulau terpencil dengan penyediaan sistem filtrasi air bersih, penanganan stunting kepulauan, dan aksesibilitas dasar.", en: "Reaching remote outer islands with clean water filtration systems, island stunting interventions, and basic accessibility." },
    "modal_map_title": { id: "Peta Lokasi Intervensi", en: "Intervention Location Map" },
    "modul_badge": { id: "Publikasi &amp; Modul Gratis", en: "Free Publication &amp; Module" },
    "modul_section_title": { id: "Modul Pendampingan Keluarga", en: "Family Mentoring Module" },
    "modul_section_desc": { id: "Panduan praktis berbasis kunjungan rumah untuk mendampingi keluarga dengan anak autisme atau indikasi autisme secara hangat, inklusif, dan mudah dipraktikkan.", en: "A practical home-visit guide for supporting families of children with autism or autism indicators in a warm, inclusive, and actionable way." },
    "modul_cover_hint": { id: "Klik untuk Intip Isi", en: "Click to Preview" },
    "modul_meta_free": { id: "Gratis", en: "Free" },
    "modul_meta_pages": { id: "40 Halaman • A5", en: "40 Pages • A5" },
    "modul_meta_year": { id: "Edisi 2026", en: "2026 Edition" },
    "modul_book_title": { id: "Modul Pendampingan Keluarga", en: "Family Mentoring Module" },
    "modul_book_subtitle": { id: "Buku panduan 4 kunjungan rumah untuk keluarga dengan anak autisme atau indikasi autisme", en: "4-home-visit handbook for families of children with autism or signs of autism" },
    "modul_book_desc": { id: "Disusun oleh Umma Muda Indonesia untuk keluarga Orang Asli Papua di Kota &amp; Kabupaten Sorong. Membantu pendamping dan orang tua menjalankan 4 sesi terarah (60 menit/kunjungan) tanpa menghakimi, lengkap dengan latihan rumah yang praktis.", en: "Developed by Umma Muda Indonesia for Indigenous Papuan families in Sorong City &amp; Sorong Regency. Guides mentors and parents through 4 structured, non-judgmental home visits (60 minutes each) with practical home exercises." },
    "modul_visits_heading": { id: "Isi Utama  4 Kunjungan Terarah", en: "Core Content  4 Structured Home Visits" },
    "modul_v1_title": { id: "Mengenal anak saya", en: "Getting to know my child" },
    "modul_v1_short": { id: "Meluruskan mitos, tanda awal &amp; profil anak", en: "Dispelling myths, early signs &amp; child profile" },
    "modul_v2_title": { id: "Bicara &amp; bermain bersama", en: "Talking &amp; playing together" },
    "modul_v2_short": { id: "5 cara komunikasi &amp; panduan bermain 5 menit", en: "5 communication ways &amp; 5-minute play guide" },
    "modul_v3_title": { id: "Kegiatan harian &amp; saat kewalahan", en: "Daily routines &amp; overwhelm moments" },
    "modul_v3_short": { id: "Jadwal visual, langkah aman &amp; Rencana tenang", en: "Visual schedules, safe steps &amp; Calm plan" },
    "modul_v4_title": { id: "Keluarga tidak sendiri", en: "Families are not alone" },
    "modul_v4_short": { id: "Kesehatan pengasuh, Lingkaran bantuan &amp; Rencana 3 bulan", en: "Caregiver wellbeing, Support circle &amp; 3-month plan" },
    "modul_bonus_text": { id: "<strong>Termasuk Bonus Siap Cetak:</strong> Lembar kerja pendamping, panduan nomor darurat (119 / SAPA 129), serta <strong>12 kartu gambar komunikasi</strong> siap fotokopi &amp; gunting.", en: "<strong>Includes Printable Extras:</strong> Mentor worksheets, emergency contacts guide (119 / SAPA 129), and <strong>12 visual communication flashcards</strong> ready to photocopy &amp; cut." },
    "modul_btn_download": { id: "Unduh Modul PDF", en: "Download PDF Module" },
    "modul_file_size": { id: "21,9 MB • ID", en: "21.9 MB • ID" },
    "modul_btn_preview": { id: "Intip Isi Modul", en: "Preview Module" },
    "modul_supported_by": { id: "Didukung oleh <strong class=\"text-gray-700\">Nathan's Foundation</strong>", en: "Supported by <strong class=\"text-gray-700\">Nathan's Foundation</strong>" },
    "modul_lang_note": { id: "Dokumen PDF berbahasa Indonesia", en: "PDF document is in Indonesian" },
    "modul_modal_kicker": { id: "Pratinjau Modul", en: "Module Preview" },
    "modul_modal_title": { id: "Modul Pendampingan Keluarga", en: "Family Mentoring Module" },
    "modul_modal_meta": { id: "40 Halaman • Format A5 • Papua Autism Outreach (2026)", en: "40 Pages • A5 Format • Papua Autism Outreach (2026)" },
    "modul_tab_summary": { id: "Ringkasan 4 Kunjungan", en: "4-Visit Summary" },
    "modul_tab_pages": { id: "Intip Halaman (6)", en: "Page Previews (6)" },
    "modul_tab_info": { id: "Info &amp; Tim Penyusun", en: "Info &amp; Authors" },
    "modul_acc_intro": { id: "Modul dirancang untuk 4 kali kunjungan rumah berdurasi <strong>60 menit</strong> per kunjungan (Menyapa 10 mnt • Belajar 15 mnt • Mencoba bersama 20 mnt • Latihan rumah 10 mnt • Penutup 5 mnt).", en: "Designed for 4 home visits lasting <strong>60 minutes</strong> each (Greeting 10 min • Learning 15 min • Practicing together 20 min • Home exercise 10 min • Closing 5 min)." },
    "modul_acc0_badge": { id: "Hal. 2–6", en: "Pages 2–6" },
    "modul_acc0_title": { id: "Pembuka, Tujuan &amp; Pegangan Pendamping", en: "Introduction, Goals &amp; Mentor Guide" },
    "modul_acc0_desc": { id: "Memuat panduan penggunaan buku untuk keluarga dan kader, alur kunjungan 60 menit, serta etika pendampingan (datang sebagai teman belajar, menjaga kerahasiaan, tanpa menyalahkan orang tua).", en: "Covers how families and community mentors use the handbook, the 60-minute session flow, and mentoring ethics (visiting as a learning partner, confidentiality, and zero parent blame)." },
    "modul_acc1_badge": { id: "Kunjungan 1 • Hal. 7–14", en: "Visit 1 • Pages 7–14" },
    "modul_acc1_title": { id: "Mengenal anak saya", en: "Getting to know my child" },
    "modul_acc1_desc": { id: "Membantu keluarga memahami autisme secara hangat: meluruskan stigma &amp; mitos (\"Kata orang, dan yang benar\"), mengenali tanda yang perlu diperiksa (acuan CDC), menyusun profil kekuatan anak, dan latihan rumah 1.", en: "Helps families understand autism warmly: addressing stigma and myths, recognizing developmental signs (CDC reference), mapping the child's strengths, and Home Exercise 1." },
    "modul_acc2_badge": { id: "Kunjungan 2 • Hal. 15–20", en: "Visit 2 • Pages 15–20" },
    "modul_acc2_title": { id: "Bicara dan bermain bersama", en: "Talking and playing together" },
    "modul_acc2_desc": { id: "Memahami bahwa anak yang belum bicara tetap berkomunikasi. Berisi 5 cara komunikasi efektif di rumah, panduan bermain bersama 5 menit setiap hari, memberi dua pilihan, serta ceklis latihan rumah 2.", en: "Highlights that non-speaking children still communicate. Features 5 everyday communication methods, a 5-minute daily play guide, offering two choices, and Home Exercise 2 checklist." },
    "modul_acc3_badge": { id: "Kunjungan 3 • Hal. 21–26", en: "Visit 3 • Pages 21–26" },
    "modul_acc3_title": { id: "Kegiatan harian dan saat anak kewalahan", en: "Daily routines and overwhelm moments" },
    "modul_acc3_desc": { id: "Membangun rutinitas visual sederhana (mis. urutan mandi), mengenali pemicu anak kewalahan, langkah aman menenangkan anak (termasuk pesan tegas anti-pasung/ikat), dan lembar \"Rencana tenang\".", en: "Builds simple visual routines, identifies sensory/emotional triggers, outlines safe calming steps (including a firm anti-restraint/pasung message), and provides a \"Calm Plan\" sheet." },
    "modul_acc4_badge": { id: "Kunjungan 4 • Hal. 27–31", en: "Visit 4 • Pages 27–31" },
    "modul_acc4_title": { id: "Keluarga tidak sendiri", en: "Families are not alone" },
    "modul_acc4_desc": { id: "Menjaga kesehatan fisik dan mental pengasuh, latihan menjawab komentar lingkungan dengan tenang, memetakan \"Lingkaran bantuan\", dan menyusun \"Rencana 3 bulan\" bersama keluarga.", en: "Supports caregiver wellbeing, practices calm responses to community stigma, maps a family \"Circle of Support\", and creates an actionable \"3-Month Plan\"." },
    "modul_acc5_badge": { id: "Hal. 32–38", en: "Pages 32–38" },
    "modul_acc5_title": { id: "Nomor Darurat, Lembar Kerja &amp; 12 Kartu Gambar Siap Gunting", en: "Emergency Numbers, Worksheets &amp; 12 Printable Flashcards" },
    "modul_acc5_desc": { id: "Panduan segera cari bantuan (IGD/119, SAPA 129, Polisi 110), lembar persetujuan keluarga, kuis Benar-Salah (pre/post), catatan kunjungan, serta 12 kartu gambar aktivitas &amp; perasaan siap fotokopi dan gunting.", en: "Emergency medical &amp; child-protection contacts (ER/119, SAPA 129, Police 110), family consent form, pre/post True-False quiz, visit notes, and 12 photocopy-and-cut activity &amp; feeling cards." },
    "modul_view_page_sample": { id: "Lihat contoh halaman ini", en: "View sample page" },
    "modul_view_cards_sample": { id: "Lihat contoh Kartu Gambar", en: "View sample Flashcards" },
    "modul_thumb_0": { id: "Sampul", en: "Cover" },
    "modul_thumb_1": { id: "Kunjungan 1", en: "Visit 1" },
    "modul_thumb_2": { id: "Kunjungan 2", en: "Visit 2" },
    "modul_thumb_3": { id: "Kunjungan 3", en: "Visit 3" },
    "modul_thumb_4": { id: "Kunjungan 4", en: "Visit 4" },
    "modul_thumb_5": { id: "Kartu Gambar", en: "Flashcards" },
    "modul_info_prog_lbl": { id: "Inisiatif Program", en: "Program Initiative" },
    "modul_info_area_lbl": { id: "Wilayah Sasaran", en: "Target Area" },
    "modul_info_area_val": { id: "Kota Sorong &amp; Kabupaten Sorong, Papua Barat Daya", en: "Sorong City &amp; Sorong Regency, Southwest Papua" },
    "modul_info_spec_lbl": { id: "Spesifikasi Dokumen", en: "Document Specs" },
    "modul_info_spec_val": { id: "PDF Cetak A5 • 40 Halaman • 21,9 MB • Bahasa Indonesia", en: "Print-ready A5 PDF • 40 Pages • 21.9 MB • Indonesian" },
    "modul_info_partner_lbl": { id: "Didukung Oleh", en: "Supported By" },
    "modul_credits_heading": { id: "Tim Penyusun &amp; Redaksi", en: "Authors &amp; Editorial Team" },
    "modul_credit_authors": { id: "Tim Penyusun", en: "Authors" },
    "modul_credit_editor": { id: "Editor", en: "Editor" },
    "modul_credit_layout": { id: "Tata Letak", en: "Layout &amp; Design" },
    "modul_quote": { id: "“Setiap anak berhak tumbuh dalam lingkungan yang menerima dan mendukung dirinya.”", en: "“Every child deserves to grow up in an environment that accepts and supports them.”" },
    "modul_modal_footer_note": { id: "Gratis untuk keluarga, kader, dan pendamping • Format PDF A5 (21,9 MB)", en: "Free for families, community health workers &amp; mentors • A5 PDF (21.9 MB)" },
    "modul_btn_close": { id: "Tutup", en: "Close" },
    "modul_btn_download_full": { id: "Unduh PDF Lengkap", en: "Download Full PDF" },
    "mitra_badge": { id: "Dukungan Lintas Sektor", en: "Cross-Sector Support" },
    "mitra_title": { id: "Mitra & Pendukung", en: "Partners & Supporters" },
    "mitra_desc": { id: "Kolaborasi strategis demi mewujudkan pembangunan inklusif dan berkelanjutan di Indonesia.", en: "Strategic collaboration to realize inclusive and sustainable development in Indonesia." },
    "mitra_hosted": { id: "Hosted by", en: "Hosted by" },
    "mitra_organized": { id: "Organized by", en: "Organized by" },
    "mitra_strategic": { id: "Strategic / Program Partner", en: "Strategic / Program Partner" },
    "gallery_title": { id: "Galeri Kegiatan", en: "Activity Gallery" },
    "gallery_desc": { id: "Dokumentasi aksi nyata dan rekam jejak terkini @ummamudaindonesia dalam merajut asa di pelosok Indonesia.", en: "Real action documentation and latest track record of @ummamudaindonesia in weaving hope across remote Indonesia." },
    "gallery_btn": { id: "Kunjungi Instagram", en: "Visit Instagram" },
    "gal_link_text": { id: "Lihat di Instagram", en: "View on Instagram" },
    "gal1_tag": { id: "Hak Anak & Perempuan", en: "Girls' Rights" },
    "gal1_title": { id: "Hentikan Perkawinan Anak, Lindungi Masa Depan", en: "Stop Child Marriage, Protect Girls' Future" },
    "gal1_desc": { id: "Setiap anak perempuan berhak belajar, bermimpi, dan bertumbuh di lingkungan yang aman serta mendukung.", en: "Every girl deserves the right to learn, grow, and shape her own future in a safe, supportive environment." },
    "gal2_tag": { id: "Kesehatan Global", en: "Global Health" },
    "gal2_title": { id: "Kolaborasi Sistem Kesehatan Global yang Inklusif", en: "Strengthening Inclusive Global Health Systems" },
    "gal2_desc": { id: "Menyuarakan aspirasi masyarakat sipil dalam reformasi arsitektur kesehatan dunia yang adil dan responsif.", en: "Amplifying civil society voices for a more equitable, inclusive, and responsive global health architecture." },
    "gal3_tag": { id: "Kolaborasi", en: "Collaboration" },
    "gal3_title": { id: "Sesi Kolaborasi & Pembelajaran Digital", en: "Digital Learning & Collaboration Session" },
    "gal3_desc": { id: "Terhubung dan bertukar ide dari mana saja untuk memperkuat dampak positif bagi masyarakat luas.", en: "Connecting and exchanging ideas from anywhere to strengthen positive impact for broader communities." },
    "gal4_tag": { id: "Program ISF", en: "ISF Program" },
    "gal4_title": { id: "Kick-Off Inclusive Seed Fund (ISF) 2026", en: "Inclusive Seed Fund (ISF) 2026 Kick-Off" },
    "gal4_desc": { id: "Langkah awal kolaborasi bersama Nathan's Foundation dalam mendanai inisiatif dampak sosial yang inklusif.", en: "A new collaborative journey with Nathan's Foundation in funding inclusive social impact initiatives." },
    "gal5_tag": { id: "Pemberdayaan", en: "Empowerment" },
    "gal5_title": { id: "Dukungan Tumbuh Tanpa Membatasi", en: "Support Growth Without Limiting Potential" },
    "gal5_desc": { id: "Memberikan ruang eksplorasi dan kebebasan belajar bagi penyandang disabilitas untuk membangun rasa percaya diri.", en: "Giving space to explore and freedom to learn for people with disabilities to build self-confidence." },
    "gal6_tag": { id: "Aksesibilitas", en: "Accessibility" },
    "gal6_title": { id: "Aktivitas Harian Adalah Hak Semua Orang", en: "Everyday Activities Are a Right for Everyone" },
    "gal6_desc": { id: "Menghapus hambatan agar setiap individu bebas beraktivitas, berkumpul, dan menikmati ruang publik setara.", en: "Removing barriers so every individual can freely participate, gather, and enjoy equal public spaces." },
    "contact_title": { id: "Hubungi Kami", en: "Contact Us" },
    "contact_desc": { id: "Untuk informasi lebih lanjut mengenai dokumentasi dan kegiatan Umma Muda Indonesia, Anda dapat menghubungi kami melalui kontak di bawah ini.", en: "For more information regarding Umma Muda Indonesia documentation and activities, you can contact us via the contacts below." },
    "contact_hq": { id: "Kantor Pusat", en: "Head Office" },
    "contact_hq_desc": { id: "Jl. Contoh Alamat No. 123<br>Banda Aceh, Indonesia", en: "123 Example Address St<br>Banda Aceh, Indonesia" },
    "contact_email": { id: "Email Kami", en: "Our Email" },
    "contact_phone": { id: "Telepon / WhatsApp", en: "Phone / WhatsApp" },
    "footer_initiative": { id: "Sebuah Inisiatif dari Perempuan Muda Indonesia", en: "An Initiative of Perempuan Muda Indonesia" },
    "footer_desc": { id: "Hadir untuk menyambung asa dan memastikan hak-hak dasar masyarakat di pelosok negeri terpenuhi.", en: "Present to weave hope and ensure the basic rights of communities in remote areas of the country are fulfilled." },
    "footer_links": { id: "Navigasi", en: "Navigation" },
    "footer_contact_title": { id: "Kontak", en: "Contact" },
    "footer_secretariat_title": { id: "Daftar Sekretariat", en: "Secretariats" },
    "footer_secretariat_label": { id: "Daftar Sekretariat", en: "Secretariats" },
    "contact_email_label": { id: "Email", en: "Email" },
    "contact_phone_label": { id: "No. HP / WhatsApp", en: "Phone / WhatsApp" },
    "footer_sec_sulsel": { id: "<strong class=\"text-white font-medium\">Pangkep, Maros & Gowa</strong> (Sulawesi Selatan)", en: "<strong class=\"text-white font-medium\">Pangkep, Maros & Gowa</strong> (South Sulawesi)" },
    "footer_sec_ntt": { id: "<strong class=\"text-white font-medium\">Kupang</strong> (Nusa Tenggara Timur)", en: "<strong class=\"text-white font-medium\">Kupang</strong> (East Nusa Tenggara)" },
    "footer_sec_papua_barat": { id: "<strong class=\"text-white font-medium\">Teluk Bintuni & Manokwari</strong> (Papua Barat)", en: "<strong class=\"text-white font-medium\">Teluk Bintuni & Manokwari</strong> (West Papua)" },
    "footer_sec_papua_daya": { id: "<strong class=\"text-white font-medium\">Sorong</strong> (Papua Barat Daya)", en: "<strong class=\"text-white font-medium\">Sorong</strong> (Southwest Papua)" },
    "footer_item_loc": { id: "Pangkep (Sulsel), Maros (Sulsel), Gowa (Sulsel), Kupang (NTT), Teluk Bintuni (Papua Barat), Manokwari (Papua Barat), dan Sorong (Papua Barat Daya).", en: "Pangkep (South Sulawesi), Maros (South Sulawesi), Gowa (South Sulawesi), Kupang (East Nusa Tenggara), Teluk Bintuni (West Papua), Manokwari (West Papua), and Sorong (Southwest Papua)." },
    "footer_item_email": { id: "ummamudaindo@gmail.com", en: "ummamudaindo@gmail.com" },
    "footer_item_phone": { id: "+62 821-9895-0801", en: "+62 821-9895-0801" },
    "footer_privacy": { id: "Kebijakan Privasi", en: "Privacy Policy" },
    "footer_terms": { id: "Syarat & Ketentuan", en: "Terms & Conditions" },
    "footer_copyright": { id: "&copy; 2024 Umma Muda Indonesia Hak Cipta Dilindungi.", en: "&copy; 2024 Umma Muda Indonesia. All Rights Reserved." }
};

// Persistent language state via localStorage
const STORAGE_KEY = 'selectedLang';
let currentLang = 'id';

// Read saved preference from localStorage if available
try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') {
        currentLang = saved;
    }
} catch (e) {
    console.warn('localStorage not accessible', e);
}

/**
 * Updates UI translations, html lang attribute, and switcher button labels
 */
function applyLanguage(lang) {
    currentLang = lang;

    // 1. Update <html lang="...">
    document.documentElement.setAttribute('lang', lang);

    // 2. Update button labels while preserving the globe icon
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
        const codeSpan = btn.querySelector('.lang-code');
        if (codeSpan) {
            codeSpan.textContent = lang.toUpperCase();
        } else {
            btn.innerHTML = `<i class="fas fa-globe text-[#D91B5C] text-sm"></i><span class="lang-code text-gray-800 font-bold text-xs tracking-wider">${lang.toUpperCase()}</span>`;
        }
        btn.setAttribute('aria-label', lang === 'id' ? 'Pilih Bahasa (Saat ini: Bahasa Indonesia)' : 'Change Language (Current: English)');
    });

    // 3. Update all [data-i18n] text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[key] && translations[key][lang] !== undefined) {
            el.innerHTML = translations[key][lang];
        }
    });

    // 4. Update map popup language if Leaflet map is initialized
    if (typeof window.updateMapLanguage === 'function') {
        window.updateMapLanguage(lang);
    }

    // 5. Update module preview viewer language if initialized
    if (typeof window.updateModulLanguage === 'function') {
        window.updateModulLanguage(lang);
    }
}

/**
 * Toggles language between 'id' and 'en' and persists selection
 */
function toggleLanguage() {
    const nextLang = currentLang === 'id' ? 'en' : 'id';
    try {
        localStorage.setItem(STORAGE_KEY, nextLang);
    } catch (e) {
        console.warn('Could not save language preference', e);
    }
    applyLanguage(nextLang);
}

document.addEventListener('DOMContentLoaded', () => {
    // Apply initial language (either saved from localStorage or default 'id')
    applyLanguage(currentLang);

    // Attach click listeners to language toggle buttons
    const toggleBtns = document.querySelectorAll('.lang-toggle-btn');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleLanguage();
        });
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const icon = mobileMenuBtn.querySelector('i');

    function toggleMenu() {
        mobileMenu.classList.toggle('hidden');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.classList.add('shadow-md');
            navbar.classList.remove('shadow-sm');
        } else {
            navbar.classList.remove('shadow-md');
            navbar.classList.add('shadow-sm');
        }
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // ==========================================
    // Map Modal Logic (Leaflet)
    // ==========================================
    const mapModal = document.getElementById('map-modal');
    const closeMapModal = document.getElementById('close-map-modal');
    const regionCards = document.querySelectorAll('.region-card');
    
    if (mapModal && typeof L !== 'undefined') {
        let modalMap = null;
        let currentMarker = null;
        let activeRegionKey = null;

        const locations = {
            "papua": {
                name: "Papua",
                coords: [-4.2699, 138.0803],
                zoom: 6,
                infoId: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_papua.jpg" alt="Anak-anak Papua" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Provinsi Papua</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Sumber: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Gizi (Stunting):</b> Prevalensi tinggi mencapai 34,6%.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Air & Sanitasi:</b> Akses sanitasi komunal dan sumber air bersih masih tertinggal.</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disabilitas:</b> Geografi menantang menyulitkan penyaluran alat bantu.</li>
                        </ul>
                    </div>
                `,
                infoEn: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_papua.jpg" alt="Children of Papua" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Papua Province</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Source: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Nutrition (Stunting):</b> High prevalence reaching 34.6%.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Water & Sanitation:</b> Access to communal sanitation and clean water is lagging.</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disability:</b> Challenging geography makes distributing aids difficult.</li>
                        </ul>
                    </div>
                `
            },
            "ntb": {
                name: "Nusa Tenggara Barat (NTB)",
                coords: [-8.6529, 117.3616],
                zoom: 7,
                infoId: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_ntb.jpg" alt="Anak-anak NTB" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Provinsi NTB</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Sumber: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Gizi (Stunting):</b> Masih tergolong tinggi di angka 32,7%.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Air & Sanitasi:</b> Butuh peningkatan akses MCK komunal di pelosok.</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disabilitas:</b> Fokus pada pemberdayaan kelompok rentan.</li>
                        </ul>
                    </div>
                `,
                infoEn: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_ntb.jpg" alt="Children of NTB" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">NTB Province</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Source: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Nutrition (Stunting):</b> Still relatively high at 32.7%.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Water & Sanitation:</b> Needs improved communal sanitation in remote areas.</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disability:</b> Focus on empowering vulnerable groups.</li>
                        </ul>
                    </div>
                `
            },
            "ntt": {
                name: "Nusa Tenggara Timur (NTT)",
                coords: [-8.6500, 121.0833],
                zoom: 7,
                infoId: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_ntt.jpg" alt="Anak-anak NTT" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Provinsi NTT</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Sumber: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Gizi (Stunting):</b> Tertinggi di Indonesia (35,3%).</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Air & Sanitasi:</b> Rawan krisis air bersih, terutama saat kemarau.</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disabilitas:</b> Sangat minim fasilitas publik yang ramah disabilitas.</li>
                        </ul>
                    </div>
                `,
                infoEn: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_ntt.jpg" alt="Children of NTT" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">NTT Province</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Source: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Nutrition (Stunting):</b> Highest in Indonesia (35.3%).</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Water & Sanitation:</b> Prone to clean water crises, especially in dry seasons.</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disability:</b> Very minimal disability-friendly public facilities.</li>
                        </ul>
                    </div>
                `
            },
            "sulawesi": {
                name: "Sulawesi",
                coords: [-4.8500, 119.6500],
                zoom: 7,
                infoId: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_sulawesi.jpg" alt="Anak-anak Sulawesi" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Wilayah Sulawesi</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Sumber: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Gizi (Stunting):</b> Pendampingan gizi intensif balita dan ibu hamil di kawasan pesisir.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Air & Sanitasi:</b> Pembangunan sumur bor air tawar & fasilitas sanitasi komunal.</li>
                            <li><i class="fas fa-home text-primary-600 w-4"></i> <b>Sekretariat:</b> Simpul koordinasi di Pangkep, Maros, dan Gowa.</li>
                        </ul>
                    </div>
                `,
                infoEn: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_sulawesi.jpg" alt="Children of Sulawesi" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Sulawesi Region</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Source: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Nutrition (Stunting):</b> Intensive nutrition counseling for toddlers and pregnant mothers.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Water & Sanitation:</b> Construction of fresh water wells & communal sanitation.</li>
                            <li><i class="fas fa-home text-primary-600 w-4"></i> <b>Secretariat:</b> Coordination hubs in Pangkep, Maros, and Gowa.</li>
                        </ul>
                    </div>
                `
            },
            "bali": {
                name: "Bali",
                coords: [-8.4095, 115.1889],
                zoom: 9,
                infoId: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_bali.jpg" alt="Anak-anak Bali" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Provinsi Bali</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Sumber: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Inklusi Disabilitas:</b> Pemberdayaan kemandirian ekonomi & penyediaan alat bantu aksesibilitas.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Air & Sanitasi:</b> Edukasi sanitasi ramah lingkungan dan pelestarian sumber air bersih.</li>
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Gizi Keluarga:</b> Intervensi pangan bernutrisi bagi kelompok marginal.</li>
                        </ul>
                    </div>
                `,
                infoEn: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_bali.jpg" alt="Children of Bali" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Bali Province</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Source: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disability Inclusion:</b> Economic empowerment & accessibility aid distribution.</li>
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Water & Sanitation:</b> Eco-friendly sanitation education & watershed conservation.</li>
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Family Nutrition:</b> Nutritious food support for marginalized communities.</li>
                        </ul>
                    </div>
                `
            },
            "maluku": {
                name: "Maluku",
                coords: [-3.6547, 128.1906],
                zoom: 7,
                infoId: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_maluku.jpg" alt="Anak-anak Maluku" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Kepulauan Maluku</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Sumber: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Air Bersih Kepulauan:</b> Instalasi filtrasi air tawar bagi desa pulau terpencil.</li>
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Gizi (Stunting):</b> Penyaluran makanan tambahan untuk menekan angka stunting (26,1%).</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disabilitas:</b> Dukungan alat mobilitas bagi warga disabilitas di pulau terluar.</li>
                        </ul>
                    </div>
                `,
                infoEn: `
                    <div class="p-2 min-w-[220px]">
                        <img src="wilayah_maluku.jpg" alt="Children of Maluku" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; display: block;">
                        <h3 class="font-bold text-lg mb-1 text-primary-900">Maluku Islands</h3>
                        <p class="text-xs text-gray-500 mb-3 border-b pb-2"><i>Source: BPS & SSGI Kemenkes (2022)</i></p>
                        <ul class="text-sm space-y-2 text-gray-700">
                            <li><i class="fas fa-hand-holding-water text-primary-600 w-4"></i> <b>Island Clean Water:</b> Fresh water filtration installations for remote island villages.</li>
                            <li><i class="fas fa-seedling text-primary-600 w-4"></i> <b>Nutrition (Stunting):</b> Supplementary food distribution to address stunting (26.1%).</li>
                            <li><i class="fas fa-wheelchair text-primary-600 w-4"></i> <b>Disability:</b> Mobility aid support for people with disabilities on outer islands.</li>
                        </ul>
                    </div>
                `
            }
        };

        const customIcon = L.divIcon({
            html: '<div style="background-color: #cc0096; color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.3); border: 2px solid white;"><i class="fas fa-map-marker-alt"></i></div>',
            className: 'custom-leaflet-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 30],
            popupAnchor: [0, -30]
        });

        function openMapModal(regionKey) {
            const loc = locations[regionKey];
            if (!loc) return;

            activeRegionKey = regionKey;
            
            // Prevent background scrolling when modal is open
            document.body.classList.add('overflow-hidden');

            // Show modal
            mapModal.classList.remove('hidden');
            mapModal.classList.add('flex');
            
            // We need a tiny timeout so the modal's display:flex renders to the DOM
            // before Leaflet computes the container dimensions, preventing grey map tiles.
            setTimeout(() => {
                if (!modalMap) {
                    modalMap = L.map('modal-map').setView(loc.coords, loc.zoom);
                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        maxZoom: 18,
                        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    }).addTo(modalMap);
                } else {
                    modalMap.setView(loc.coords, loc.zoom);
                }

                modalMap.invalidateSize(); // Fixes tile rendering in modals

                if (currentMarker) {
                    modalMap.removeLayer(currentMarker);
                }

                currentMarker = L.marker(loc.coords, {icon: customIcon}).addTo(modalMap);
                currentMarker.bindPopup(currentLang === 'id' ? loc.infoId : loc.infoEn).openPopup();
                
            }, 100);
        }

        // Add click events to cards
        regionCards.forEach(card => {
            card.addEventListener('click', () => {
                const region = card.getAttribute('data-region');
                openMapModal(region);
            });
        });

        function closeModal() {
            mapModal.classList.add('hidden');
            mapModal.classList.remove('flex');
            activeRegionKey = null;

            // Restore background scrolling when modal is closed
            document.body.classList.remove('overflow-hidden');
        }

        closeMapModal.addEventListener('click', closeModal);

        // Close when clicking outside modal content
        mapModal.addEventListener('click', (e) => {
            if (e.target === mapModal) {
                closeModal();
            }
        });

        // Close when pressing Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mapModal.classList.contains('hidden')) {
                closeModal();
            }
        });

        // Expose function to update popups when language changes
        window.updateMapLanguage = function(lang) {
            if (currentMarker && activeRegionKey && currentMarker.isPopupOpen()) {
                const loc = locations[activeRegionKey];
                currentMarker.setPopupContent(lang === 'id' ? loc.infoId : loc.infoEn);
                currentMarker.openPopup();
            }
        };
    }

    // ==========================================
    // Modul Pendampingan Keluarga Preview Modal
    // ==========================================
    const modulModal = document.getElementById('modul-preview-modal');
    if (modulModal) {
        const openModulBtn = document.getElementById('open-modul-modal');
        const coverModulTrigger = document.getElementById('cover-modul-trigger');
        const tablist = modulModal.querySelector('[role="tablist"]');
        const tabs = Array.from(modulModal.querySelectorAll('[role="tab"]'));
        const panels = Array.from(modulModal.querySelectorAll('[role="tabpanel"]'));

        const previewSlides = [
            {
                src: 'Modul/previews/modul_cover.webp',
                badgeId: 'Hal. 1 • Sampul Depan',
                badgeEn: 'Page 1 • Front Cover',
                captionId: 'Sampul buku panduan A5 — Papua Autism Outreach and Inclusion Initiative.',
                captionEn: 'A5 handbook cover — Papua Autism Outreach and Inclusion Initiative.'
            },
            {
                src: 'Modul/previews/preview_kunjungan1.webp',
                badgeId: 'Hal. 7 • Kunjungan 1',
                badgeEn: 'Page 7 • Visit 1',
                captionId: 'Kunjungan 1: Mengenal anak saya — meluruskan stigma, memahami autisme secara hangat, dan mengenali kekuatan anak.',
                captionEn: 'Visit 1: Getting to know my child — dispelling stigma, understanding autism warmly, and recognizing strengths.'
            },
            {
                src: 'Modul/previews/preview_kunjungan2.webp',
                badgeId: 'Hal. 15 • Kunjungan 2',
                badgeEn: 'Page 15 • Visit 2',
                captionId: 'Kunjungan 2: Bicara dan bermain bersama — 5 cara komunikasi praktis dan panduan bermain 5 menit setiap hari.',
                captionEn: 'Visit 2: Talking and playing together — 5 practical communication methods and a daily 5-minute play guide.'
            },
            {
                src: 'Modul/previews/preview_kunjungan3.webp',
                badgeId: 'Hal. 21 • Kunjungan 3',
                badgeEn: 'Page 21 • Visit 3',
                captionId: 'Kunjungan 3: Kegiatan harian dan saat anak kewalahan — rutinitas visual dan langkah aman menenangkan anak.',
                captionEn: 'Visit 3: Daily routines and overwhelm moments — visual routines and safe calming steps.'
            },
            {
                src: 'Modul/previews/preview_kunjungan4.webp',
                badgeId: 'Hal. 27 • Kunjungan 4',
                badgeEn: 'Page 27 • Visit 4',
                captionId: 'Kunjungan 4: Keluarga tidak sendiri — menjaga kesehatan pengasuh, Lingkaran bantuan, dan Rencana 3 bulan.',
                captionEn: 'Visit 4: Families are not alone — caregiver wellbeing, Circle of Support, and 3-Month Plan.'
            },
            {
                src: 'Modul/previews/preview_kartu_gambar.webp',
                badgeId: 'Hal. 37 • Kartu Gambar Siap Gunting',
                badgeEn: 'Page 37 • Printable Flashcards',
                captionId: 'Bonus siap fotokopi & gunting: 12 kartu gambar aktivitas dan perasaan untuk membantu komunikasi harian anak.',
                captionEn: 'Ready to photocopy & cut: 12 activity and feeling flashcards to support daily child communication.'
            }
        ];

        let activeSlideIdx = 0;
        const mainImg = document.getElementById('preview-main-img');
        const pageBadge = document.getElementById('preview-page-badge');
        const pageCaption = document.getElementById('preview-page-caption');
        const pageCounter = document.getElementById('preview-counter');
        const prevBtn = document.getElementById('preview-prev-btn');
        const nextBtn = document.getElementById('preview-next-btn');
        const thumbBtns = Array.from(modulModal.querySelectorAll('.modul-thumb'));

        function renderPreviewSlide(index) {
            activeSlideIdx = (index + previewSlides.length) % previewSlides.length;
            const slide = previewSlides[activeSlideIdx];
            if (mainImg) {
                mainImg.src = slide.src;
                mainImg.alt = currentLang === 'id' ? slide.badgeId : slide.badgeEn;
            }
            if (pageBadge) {
                pageBadge.textContent = currentLang === 'id' ? slide.badgeId : slide.badgeEn;
            }
            if (pageCaption) {
                pageCaption.textContent = currentLang === 'id' ? slide.captionId : slide.captionEn;
            }
            if (pageCounter) {
                pageCounter.textContent = `${activeSlideIdx + 1} / ${previewSlides.length}`;
            }
            thumbBtns.forEach((btn, idx) => {
                btn.setAttribute('aria-pressed', idx === activeSlideIdx ? 'true' : 'false');
            });
        }

        function selectTab(selectedTab, shouldFocus = false) {
            const targetId = selectedTab.getAttribute('data-tab-target');
            tabs.forEach(tab => {
                const isSelected = tab === selectedTab;
                tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
                tab.toggleAttribute('focusgroupstart', isSelected);
                tab.setAttribute('tabindex', isSelected ? '0' : '-1');
            });
            panels.forEach(panel => {
                const isMatch = panel.id === targetId;
                if (isMatch) {
                    panel.hidden = false;
                    panel.setAttribute('tabindex', '0');
                } else {
                    panel.hidden = 'until-found';
                    panel.removeAttribute('tabindex');
                }
            });
            selectedTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
            if (shouldFocus) {
                selectedTab.focus();
            }
        }

        function openModulModal(tabId = 'tab-ringkasan', slideIdx = null) {
            const tab = document.getElementById(tabId) || tabs[0];
            if (tab) selectTab(tab, false);
            if (slideIdx !== null) renderPreviewSlide(slideIdx);
            if (!modulModal.open) {
                modulModal.showModal();
            }
        }

        // Open triggers
        if (openModulBtn) {
            openModulBtn.addEventListener('click', () => openModulModal('tab-ringkasan'));
        }
        if (coverModulTrigger) {
            coverModulTrigger.addEventListener('click', () => openModulModal('tab-halaman', 0));
        }

        // 4 Visit mini-cards on showcase open directly to that chapter preview
        document.querySelectorAll('[data-open-modul-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.getAttribute('data-open-modul-tab');
                const idx = parseInt(btn.getAttribute('data-preview-index'), 10);
                openModulModal(tabName === 'halaman' ? 'tab-halaman' : 'tab-ringkasan', Number.isNaN(idx) ? 0 : idx);
            });
        });

        // Accordion "View sample page" buttons jump straight to Page Previews tab
        modulModal.querySelectorAll('[data-jump-preview]').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-jump-preview'), 10);
                renderPreviewSlide(Number.isNaN(idx) ? 0 : idx);
                const pageTab = document.getElementById('tab-halaman');
                if (pageTab) selectTab(pageTab, true);
            });
        });

        // Tab click & keyboard arrow navigation (selection follows focus)
        tabs.forEach((tab, idx) => {
            tab.setAttribute('tabindex', tab.getAttribute('aria-selected') === 'true' ? '0' : '-1');
            tab.addEventListener('click', () => selectTab(tab, false));
            tab.addEventListener('keydown', (e) => {
                let nextIdx = null;
                if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
                else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
                else if (e.key === 'Home') nextIdx = 0;
                else if (e.key === 'End') nextIdx = tabs.length - 1;

                if (nextIdx !== null) {
                    e.preventDefault();
                    selectTab(tabs[nextIdx], true);
                }
            });
        });

        // Sync tab state if browser find-in-page reveals a hidden="until-found" panel
        panels.forEach(panel => {
            panel.addEventListener('beforematch', () => {
                const owningTab = tabs.find(t => t.getAttribute('data-tab-target') === panel.id);
                if (owningTab) selectTab(owningTab, false);
            });
        });

        // Preview viewer navigation
        if (prevBtn) prevBtn.addEventListener('click', () => renderPreviewSlide(activeSlideIdx - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => renderPreviewSlide(activeSlideIdx + 1));
        thumbBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-preview-idx'), 10);
                if (!Number.isNaN(idx)) renderPreviewSlide(idx);
            });
        });

        // Reset dialog returnValue on close (per modern <dialog> guidance)
        modulModal.addEventListener('close', () => {
            modulModal.returnValue = '';
        });

        // Mandatory light-dismiss fallback for browsers without native closedby="any" (e.g. Safari)
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const isOutsideDialog = (e) => {
                const rect = modulModal.getBoundingClientRect();
                return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
            };
            let pressedOutside = false;
            modulModal.addEventListener('pointerdown', (e) => {
                pressedOutside = isOutsideDialog(e);
            });
            modulModal.addEventListener('pointerup', (e) => {
                if (pressedOutside && isOutsideDialog(e)) {
                    modulModal.close();
                }
                pressedOutside = false;
            });
        }

        // Initial slide render & language hook
        renderPreviewSlide(0);
        window.updateModulLanguage = function () {
            renderPreviewSlide(activeSlideIdx);
        };
    }

    // ==========================================
    // Scroll Reveal Animations
    // ==========================================
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        reveals.forEach(el => revealObserver.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('active'));
    }

    // ==========================================
    // Back to Top Button
    // ==========================================
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // Active Navigation Scrollspy
    // ==========================================
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('#navbar nav a[href^="#"]');

    if (sections.length > 0 && navLinks.length > 0) {
        window.addEventListener('scroll', () => {
            let currentSectionId = '';
            const scrollPosition = window.scrollY + 140;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSectionId = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                const href = link.getAttribute('href').replace('#', '');
                if (href === currentSectionId) {
                    link.classList.add('text-primary-600', 'font-semibold');
                    link.classList.remove('text-gray-600');
                } else {
                    link.classList.remove('text-primary-600', 'font-semibold');
                    link.classList.add('text-gray-600');
                }
            });
        }, { passive: true });
    }
});
