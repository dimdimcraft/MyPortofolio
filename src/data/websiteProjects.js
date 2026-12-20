// Data portofolio Web Development & Website Projects
// Sesuai spesifikasi prompt: 58 domain archive, 2 featured client projects, personal portfolio, UI concepts & tools
import cabinFurniturePreview from '../assets/WEB/cabin-furniture.webp'
import tunasalqudsPreview from '../assets/WEB/tunasalquds.webp'
import wonderkindPreview from '../assets/WEB/wonderkind2027.webp'
import quproindonesiaPreview from '../assets/WEB/quproindonesia.webp'
import vohTiketquPreview from '../assets/WEB/voh-tiketqu.webp'

export const websiteHeroStats = [
  { label: 'Spesialisasi Bidang', value: 'Web Development', desc: 'CMS & Tata Letak Kustom' },
  { label: 'Periode Kontribusi', value: '2024 – 2025', desc: 'Arsip Proyek Klien' },
  { label: 'Total Pengalaman', value: '50+ Proyek Web', desc: 'Beragam Sektor Industri' },
  { label: 'Platform Utama', value: 'WordPress & Elementor', desc: 'Responsif & Semantik' },
]

export const featuredWebsites = [
  {
    id: 'tunas-alquds',
    name: 'Tunas Al-Quds XI',
    domain: 'tunasalquds.com',
    category: 'Website Festival & Kompetisi',
    platformTags: ['Website Event', 'Pendaftaran Lomba', 'Cek Status', 'Desain Responsif'],
    description: 'Website resmi festival kompetisi pelajar tahunan Tunas Al-Quds XI (NFBS Lembang). Menghadirkan informasi 33 cabang lomba jenjang SD, SMP, dan SMA, panduan pendaftaran, cek status peserta, serta portal donasi kemanusiaan terintegrasi.',
    externalUrl: 'https://tunasalquds.com/',
    previewImage: tunasalqudsPreview,
    theme: {
      accent: '#7C3AED',
      badgeBg: 'bg-violet-50 text-violet-900 border-violet-200',
      gradient: 'from-[#1E1035] via-[#2D1B54] to-[#170B2B]',
      highlightColor: '#22D3EE'
    }
  },
  {
    id: 'wonderkind-2027',
    name: 'Wonderkind Festival 2027',
    domain: 'wonderkind2027.com',
    category: 'Website Festival & Event',
    platformTags: ['Website Event', 'Festival Nasional', 'Pendaftaran Online', 'Desain Responsif'],
    description: 'Website resmi Wonderkind Festival 2027 (WOKEFEST) oleh Pesantren Terpadu Darul Qur\'an Mulia bersama QUPRO Indonesia & AKSI. Memuat informasi Wonder Competition, WonderConcert, WonderTalk, serta pendaftaran peserta nasional.',
    externalUrl: 'https://wonderkind2027.com/',
    previewImage: wonderkindPreview,
    theme: {
      accent: '#F59E0B',
      badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
      gradient: 'from-[#0F172A] via-[#1E293B] to-[#0B1120]',
      highlightColor: '#FBBF24'
    }
  },
  {
    id: 'qupro-indonesia',
    name: 'Qupro Indonesia',
    domain: 'quproindonesia.id',
    category: 'Website Company Profile & EO',
    platformTags: ['Company Profile', 'Event Organizer', 'Portofolio Interaktif', 'Desain Responsif'],
    description: 'Website company profile resmi Qupro Indonesia sebagai mitra Event Organizer & Event Management profesional. Menampilkan layanan konsep, produksi panggung, multimedia, serta portofolio acara nasional seperti Rakernas PKS, Milad HNI, dan BRIN.',
    externalUrl: 'https://quproindonesia.id/',
    previewImage: quproindonesiaPreview,
    theme: {
      accent: '#DC2626',
      badgeBg: 'bg-rose-50 text-rose-900 border-rose-200',
      gradient: 'from-[#1F0B0B] via-[#361212] to-[#160808]',
      highlightColor: '#EF4444'
    }
  },
  {
    id: 'voice-of-humanity',
    name: 'Voice of Humanity (TiketQu)',
    domain: 'voh.tiketqu.pro',
    category: 'Website Ticketing & Konser',
    platformTags: ['Ticketing System', 'Konser Amal', 'Landing Page Event', 'Desain Responsif'],
    description: 'Website resmi Voice of Humanity (Nasyid Nusantara Awards & Konser Antar Bangsa) untuk Indonesia & Palestina. Menyajikan informasi pengisi acara lintas negara, jadwal & lokasi acara, pemutaran audio latar, serta sistem pemesanan tiket online.',
    externalUrl: 'https://voh.tiketqu.pro/',
    previewImage: vohTiketquPreview,
    theme: {
      accent: '#D97706',
      badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
      gradient: 'from-[#12100B] via-[#241E12] to-[#0D0B07]',
      highlightColor: '#F59E0B'
    }
  },
  {
    id: 'cabin-furniture',
    name: 'Cabin Furniture',
    domain: 'cabinafurniture.com',
    category: 'Website Bisnis & Furnitur',
    platformTags: ['WordPress', 'Elementor', 'Desain Responsif', 'Katalog Produk'],
    description: 'Proyek website bisnis di bidang furnitur dan kerajinan kayu. Dirancang dengan fokus pada presentasi katalog produk berkualitas tinggi, kurasi koleksi interior ruang, serta kemudahan navigasi bagi calon pembeli furnitur residensial maupun komersial.',
    externalUrl: 'https://cabinafurniture.com/',
    previewImage: cabinFurniturePreview,
    highlights: [
      'Showcase Galeri Koleksi Furnitur & Woodcraft',
      'Layout Katalog Produk Responsif untuk Mobile & Desktop',
      'Integrasi Tombol WhatsApp Direct Inquiry untuk Pemesanan',
      'Optimasi Kecepatan Muat Gambar Portofolio'
    ],
    theme: {
      accent: '#D97706',
      badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
      gradient: 'from-[#1A1612] via-[#2A231C] to-[#17130F]',
      highlightColor: '#F59E0B'
    }
  }
]

export const personalPortfolioProject = {
  title: 'Website Portofolio Pribadi',
  type: 'Website Portofolio Digital',
  role: 'Desainer UI & Pengembang Frontend',
  period: '2025 – 2026',
  description: 'Portofolio digital pribadi yang dirancang dan dikembangkan untuk menyatukan seluruh rekam jejak karya di bidang desain visual, pemodelan 3D, dan pengembangan web ke dalam satu pengalaman digital yang terpadu dan responsif.',
  categoryTags: ['Proyek Pribadi', 'Desain UI', 'Pengembangan Web', 'React + Vite', 'Tailwind CSS', 'Framer Motion'],
  features: [
    'Arsitektur Modular Multi-Disiplin (Tata Ruang 3D, Desain Grafis, dan Pengembangan Web)',
    'Pratinjau Gambar Lightbox Dinamis Beresolusi Penuh',
    'Tab Filter Interaktif & Navigasi Korsel Horizontal Responsif',
    'Hierarki Tipografi Kustom Berpadu Estetika Editorial Modern'
  ]
}


// 58 Original Records dari sumber arsip portofolio web (2024-2025)
// Setiap domain dipelihara persis sesuai catatan sumber asli
export const websiteArchiveGroups = [
  {
    id: 'property-interior',
    name: 'Property, Interior & Furniture',
    code: 'A',
    icon: 'Building2',
    description: 'Pengembangan web sektor residensial, apartemen, studio interior, dan kerajinan furnitur.',
    domains: [
      'Apartemenbranzmegakuningan.com',
      'Cabinafurniture.com',
      'Griya-alumnium.com',
      'Grhainterior.com',
      'Tamandepan.com',
      'Park-serpong-lippoland.com',
      'Luminousinteriourstudio.com',
    ]
  },
  {
    id: 'construction-industrial',
    name: 'Construction, Materials & Industrial',
    code: 'B',
    icon: 'Hammer',
    description: 'Portal perusahaan kontraktor, supplier material baja, beton precast, dan manufaktur.',
    domains: [
      'Elangsaktijasatama.com',
      'Surtatamasejati.com',
      'Sandwichpaneland.com',
      'Pondasirizqi.com',
      'Cvusahamandiriputra.com',
      'Pusak-rakbesi.com',
      'Teknikaintiwiguna.com',
      'Jasa-aspalhotmix.com',
      'Jasabuangpuingdansampah.com',
      'Bintangmasvariase.com',
      'Purnalogamjaya.com',
      'A3precastconcrete.my.id',
      'Ajf.co.id',
      'Insc-depalindo.com',
    ]
  },
  {
    id: 'automotive-logistics',
    name: 'Automotive, Transport & Logistics',
    code: 'C',
    icon: 'Truck',
    description: 'Website armada kargo ekspedisi, rental kendaraan, dealer resmi, dan layanan transportasi.',
    domains: [
      'Gmjcargo',
      'Sekaimotor-cardealer.com',
      'Toyoyabalikpapankaltim.com',
      'Srutrentalmedan.com',
      'Mobilgeelyindonesia.com',
      'Psnbus.com',
      'Deatamovers.my.id',
      'Mandirirentalmobilkupang.com',
      'Cherypikjakarta.com',
      'Beleautowrappsticker.com',
    ]
  },
  {
    id: 'travel-hospitality',
    name: 'Travel, Tourism & Hospitality',
    code: 'D',
    icon: 'Compass',
    description: 'Landing page biro perjalanan wisata, wedding organizer, paket tour, dan hospitality.',
    domains: [
      'Prayanawedding.com',
      'Havilahtravel.com',
      'Berkahsindorosumbing.com',
      'Baliborneo.com',
      'Sukajalanjalan.xyz',
    ]
  },
  {
    id: 'services-business',
    name: 'Professional Services & Business',
    code: 'E',
    icon: 'Briefcase',
    description: 'Solusi website kantor konsultan, jasa kebersihan, drone survey, perizinan, dan perpajakan.',
    domains: [
      'Ptggi.com',
      'Simpelpajak.com',
      'Shineonsisted.id',
      'Silangitgoingcavation.com',
      'Rumahraudhoh.com',
      'Jasa-drone.com',
      'Greatbusinessconsulting.com',
      '2barch.my.id',
      'Berkahbersih.com',
      'Promobydtangsel.com',
      'Sukacleanerservice.com',
      'Sedotwctanggetangselatan.my.id',
      'Sedotwc-profesional.my.id',
      'Ptslb.com',
    ]
  },
  {
    id: 'health-beauty',
    name: 'Health, Beauty & Lifestyle',
    code: 'F',
    icon: 'HeartPulse',
    description: 'Klinik estetika, produk kesehatan herbal, skincare, dan perawatan diri.',
    domains: [
      'Cyn-clinic.com',
      'Ilove-cure.com',
      'Ovisurgold.com',
      'Passionbeautie.com',
    ]
  },
  {
    id: 'education-community',
    name: 'Education, Community & Organizations',
    code: 'G',
    icon: 'GraduationCap',
    description: 'Lembaga kursus bahasa, sekolah kejuruan kreatif, dan pusat percetakan digital.',
    domains: [
      'Arabiclearningctr.com',
      'Smkindustrikreatif.com',
      'Nusantaradigitalprint.com',
    ]
  },
  {
    id: 'agriculture-others',
    name: 'Agriculture & Other Industries',
    code: 'H',
    icon: 'Sprout',
    description: 'Inovasi agrobisnis pertanian, teknologi pangan, dan sektor industri khusus lainnya.',
    domains: [
      'Inspiraagro.id',
    ]
  }
]
