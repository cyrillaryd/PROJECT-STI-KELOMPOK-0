import type { CategoryMeta, ClusterId, ClusterMeta, Observation, StrategyPlaybook } from '../types';

export const YEARS = [2020, 2021, 2022, 2023, 2024] as const;

export const CLUSTERS: Record<ClusterId, ClusterMeta> = {
  0: {
    id: 0,
    shortName: 'Segmen 1',
    name: 'Segmen 1 — Pemimpin Pasar Utama',
    role: 'Pemimpin Pasar Utama',
    color: '#4A5D4E',
    tintClass: 'bg-deep-olive-tint',
    textClass: 'text-deep-olive',
    borderClass: 'border-deep-olive',
    dotClass: 'bg-deep-olive',
    proportion: 15.4,
  },
  1: {
    id: 1,
    shortName: 'Segmen 2',
    name: 'Segmen 2 — Berkembang Stabil',
    role: 'Berkembang Stabil',
    color: '#7D9382',
    tintClass: 'bg-warm-sage-tint',
    textClass: 'text-on-warm-sage',
    borderClass: 'border-warm-sage',
    dotClass: 'bg-warm-sage',
    proportion: 29.2,
  },
  2: {
    id: 2,
    shortName: 'Segmen 3',
    name: 'Segmen 3 — ARPU Tinggi & Pertumbuhan Cepat',
    role: 'ARPU Tinggi & Pertumbuhan Cepat',
    color: '#C06C52',
    tintClass: 'bg-terracotta-tint',
    textClass: 'text-on-terracotta',
    borderClass: 'border-terracotta',
    dotClass: 'bg-terracotta',
    proportion: 13.8,
  },
  3: {
    id: 3,
    shortName: 'Segmen 4',
    name: 'Segmen 4 — Penetrasi Tinggi, ARPU Rendah',
    role: 'Penetrasi Tinggi, ARPU Rendah',
    color: '#C9974C',
    tintClass: 'bg-warm-ochre-tint',
    textClass: 'text-on-warm-ochre',
    borderClass: 'border-warm-ochre',
    dotClass: 'bg-warm-ochre',
    proportion: 41.5,
  },
};

export const CATEGORIES: CategoryMeta[] = [
  { name: 'Food', color: '#4A5D4E' },
  { name: 'Fashion', color: '#5E7363' },
  { name: 'Electronics', color: '#C06C52' },
  { name: 'Household Essentials', color: '#C9974C' },
  { name: 'DIY & Hardware Store', color: '#7D9382' },
  { name: 'Beauty & Personal Care', color: '#B88456' },
  { name: 'Beverages', color: '#8FA394' },
  { name: 'Toys & Hobby', color: '#D4886A' },
  { name: 'Tobacco Products', color: '#8C7A6B' },
  { name: 'OTC Pharmaceuticals', color: '#6A7E6E' },
  { name: 'Furniture', color: '#A95B44' },
  { name: 'Eyewear', color: '#9E8462' },
  { name: 'Media', color: '#B5A899' },
];

const RAW_DATA: Observation[] = [
  // Food (C0 x5)
  { category: 'Food', year: 2020, cluster: 0, revenue: 4.55, growth: 24.8, arpu: 142.1, penetration: 18.4, pca1: 2.35, pca2: 1.42 },
  { category: 'Food', year: 2021, cluster: 0, revenue: 5.42, growth: 19.12, arpu: 146.5, penetration: 19.8, pca1: 2.52, pca2: 1.38 },
  { category: 'Food', year: 2022, cluster: 0, revenue: 6.28, growth: 15.87, arpu: 151.2, penetration: 21.1, pca1: 2.68, pca2: 1.31 },
  { category: 'Food', year: 2023, cluster: 0, revenue: 7.3, growth: 16.24, arpu: 155.4, penetration: 22.3, pca1: 2.84, pca2: 1.45 },
  { category: 'Food', year: 2024, cluster: 0, revenue: 8.45, growth: 15.75, arpu: 161.8, penetration: 23.6, pca1: 3.05, pca2: 1.54 },

  // Fashion (C0 x5)
  { category: 'Fashion', year: 2020, cluster: 0, revenue: 3.6, growth: 21.4, arpu: 128.4, penetration: 16.2, pca1: 1.88, pca2: 0.92 },
  { category: 'Fashion', year: 2021, cluster: 0, revenue: 4.35, growth: 20.83, arpu: 132.9, penetration: 17.5, pca1: 2.04, pca2: 0.98 },
  { category: 'Fashion', year: 2022, cluster: 0, revenue: 5.02, growth: 15.4, arpu: 136.1, penetration: 18.4, pca1: 2.15, pca2: 0.89 },
  { category: 'Fashion', year: 2023, cluster: 0, revenue: 5.84, growth: 16.33, arpu: 140.5, penetration: 19.2, pca1: 2.29, pca2: 1.02 },
  { category: 'Fashion', year: 2024, cluster: 0, revenue: 6.72, growth: 15.07, arpu: 145.2, penetration: 20.1, pca1: 2.44, pca2: 1.12 },

  // Electronics (C2 x5)
  { category: 'Electronics', year: 2020, cluster: 2, revenue: 2.95, growth: 28.4, arpu: 238.5, penetration: 10.4, pca1: 1.15, pca2: -1.85 },
  { category: 'Electronics', year: 2021, cluster: 2, revenue: 3.68, growth: 24.75, arpu: 246.2, penetration: 11.2, pca1: 1.32, pca2: -1.94 },
  { category: 'Electronics', year: 2022, cluster: 2, revenue: 4.45, growth: 20.92, arpu: 254.8, penetration: 11.9, pca1: 1.48, pca2: -2.05 },
  { category: 'Electronics', year: 2023, cluster: 2, revenue: 5.38, growth: 20.9, arpu: 263.4, penetration: 12.6, pca1: 1.66, pca2: -2.14 },
  { category: 'Electronics', year: 2024, cluster: 2, revenue: 6.45, growth: 19.89, arpu: 274.1, penetration: 13.4, pca1: 1.85, pca2: -2.26 },

  // Furniture (C2 x4, C1 x1)
  { category: 'Furniture', year: 2020, cluster: 1, revenue: 0.92, growth: 19.5, arpu: 192.4, penetration: 4.8, pca1: -0.45, pca2: -1.12 },
  { category: 'Furniture', year: 2021, cluster: 2, revenue: 1.18, growth: 28.26, arpu: 208.6, penetration: 5.4, pca1: 0.42, pca2: -1.58 },
  { category: 'Furniture', year: 2022, cluster: 2, revenue: 1.46, growth: 23.73, arpu: 219.5, penetration: 5.9, pca1: 0.64, pca2: -1.72 },
  { category: 'Furniture', year: 2023, cluster: 2, revenue: 1.81, growth: 23.97, arpu: 231.2, penetration: 6.4, pca1: 0.85, pca2: -1.86 },
  { category: 'Furniture', year: 2024, cluster: 2, revenue: 2.24, growth: 23.76, arpu: 244.8, penetration: 7.0, pca1: 1.08, pca2: -1.98 },

  // Household Essentials (C3 x5)
  { category: 'Household Essentials', year: 2020, cluster: 3, revenue: 1.88, growth: 22.1, arpu: 78.4, penetration: 17.8, pca1: -0.82, pca2: 1.75 },
  { category: 'Household Essentials', year: 2021, cluster: 3, revenue: 2.24, growth: 19.15, arpu: 81.2, penetration: 18.9, pca1: -0.74, pca2: 1.84 },
  { category: 'Household Essentials', year: 2022, cluster: 3, revenue: 2.65, growth: 18.3, arpu: 83.9, penetration: 19.6, pca1: -0.65, pca2: 1.92 },
  { category: 'Household Essentials', year: 2023, cluster: 3, revenue: 3.12, growth: 17.74, arpu: 86.5, penetration: 20.5, pca1: -0.58, pca2: 2.01 },
  { category: 'Household Essentials', year: 2024, cluster: 3, revenue: 3.68, growth: 17.95, arpu: 89.8, penetration: 21.4, pca1: -0.48, pca2: 2.12 },

  // Beauty & Personal Care (C3 x5)
  { category: 'Beauty & Personal Care', year: 2020, cluster: 3, revenue: 1.54, growth: 21.8, arpu: 84.2, penetration: 14.9, pca1: -0.96, pca2: 1.38 },
  { category: 'Beauty & Personal Care', year: 2021, cluster: 3, revenue: 1.86, growth: 20.78, arpu: 86.9, penetration: 15.8, pca1: -0.88, pca2: 1.46 },
  { category: 'Beauty & Personal Care', year: 2022, cluster: 3, revenue: 2.21, growth: 18.82, arpu: 89.4, penetration: 16.5, pca1: -0.81, pca2: 1.52 },
  { category: 'Beauty & Personal Care', year: 2023, cluster: 3, revenue: 2.62, growth: 18.55, arpu: 92.1, penetration: 17.2, pca1: -0.72, pca2: 1.61 },
  { category: 'Beauty & Personal Care', year: 2024, cluster: 3, revenue: 3.1, growth: 18.32, arpu: 95.3, penetration: 18.1, pca1: -0.62, pca2: 1.7 },

  // Beverages (C3 x5)
  { category: 'Beverages', year: 2020, cluster: 3, revenue: 1.24, growth: 20.4, arpu: 69.5, penetration: 15.2, pca1: -1.24, pca2: 1.54 },
  { category: 'Beverages', year: 2021, cluster: 3, revenue: 1.48, growth: 19.35, arpu: 71.8, penetration: 16.1, pca1: -1.16, pca2: 1.62 },
  { category: 'Beverages', year: 2022, cluster: 3, revenue: 1.74, growth: 17.57, arpu: 74.1, penetration: 16.9, pca1: -1.08, pca2: 1.68 },
  { category: 'Beverages', year: 2023, cluster: 3, revenue: 2.05, growth: 17.82, arpu: 76.4, penetration: 17.6, pca1: -0.99, pca2: 1.74 },
  { category: 'Beverages', year: 2024, cluster: 3, revenue: 2.41, growth: 17.56, arpu: 79.2, penetration: 18.4, pca1: -0.9, pca2: 1.82 },

  // OTC Pharmaceuticals (C3 x5)
  { category: 'OTC Pharmaceuticals', year: 2020, cluster: 3, revenue: 0.92, growth: 19.8, arpu: 64.2, penetration: 13.4, pca1: -1.48, pca2: 1.18 },
  { category: 'OTC Pharmaceuticals', year: 2021, cluster: 3, revenue: 1.1, growth: 19.57, arpu: 66.5, penetration: 14.1, pca1: -1.4, pca2: 1.25 },
  { category: 'OTC Pharmaceuticals', year: 2022, cluster: 3, revenue: 1.29, growth: 17.27, arpu: 68.8, penetration: 14.8, pca1: -1.32, pca2: 1.31 },
  { category: 'OTC Pharmaceuticals', year: 2023, cluster: 3, revenue: 1.52, growth: 17.83, arpu: 71.2, penetration: 15.5, pca1: -1.25, pca2: 1.38 },
  { category: 'OTC Pharmaceuticals', year: 2024, cluster: 3, revenue: 1.79, growth: 17.76, arpu: 73.9, penetration: 16.2, pca1: -1.16, pca2: 1.44 },

  // Media (C3 x5)
  { category: 'Media', year: 2020, cluster: 3, revenue: 0.56, growth: 14.2, arpu: 52.4, penetration: 11.2, pca1: -1.92, pca2: 0.85 },
  { category: 'Media', year: 2021, cluster: 3, revenue: 0.64, growth: 14.29, arpu: 54.1, penetration: 11.8, pca1: -1.85, pca2: 0.91 },
  { category: 'Media', year: 2022, cluster: 3, revenue: 0.72, growth: 12.5, arpu: 55.8, penetration: 12.3, pca1: -1.78, pca2: 0.96 },
  { category: 'Media', year: 2023, cluster: 3, revenue: 0.81, growth: 12.5, arpu: 57.6, penetration: 12.9, pca1: -1.7, pca2: 1.02 },
  { category: 'Media', year: 2024, cluster: 3, revenue: 0.91, growth: 12.35, arpu: 59.5, penetration: 13.4, pca1: -1.62, pca2: 1.08 },

  // Tobacco Products (C3 x2, C1 x3)
  { category: 'Tobacco Products', year: 2020, cluster: 3, revenue: 0.85, growth: 12.4, arpu: 76.2, penetration: 9.8, pca1: -1.56, pca2: 0.62 },
  { category: 'Tobacco Products', year: 2021, cluster: 3, revenue: 0.96, growth: 12.94, arpu: 78.4, penetration: 10.1, pca1: -1.49, pca2: 0.68 },
  { category: 'Tobacco Products', year: 2022, cluster: 1, revenue: 1.09, growth: 13.54, arpu: 88.6, penetration: 8.6, pca1: -1.12, pca2: -0.24 },
  { category: 'Tobacco Products', year: 2023, cluster: 1, revenue: 1.24, growth: 13.76, arpu: 92.4, penetration: 8.9, pca1: -1.04, pca2: -0.29 },
  { category: 'Tobacco Products', year: 2024, cluster: 1, revenue: 1.42, growth: 14.52, arpu: 96.8, penetration: 9.2, pca1: -0.95, pca2: -0.35 },

  // DIY & Hardware Store (C1 x5)
  { category: 'DIY & Hardware Store', year: 2020, cluster: 1, revenue: 1.48, growth: 23.6, arpu: 144.2, penetration: 7.4, pca1: -0.42, pca2: -0.58 },
  { category: 'DIY & Hardware Store', year: 2021, cluster: 1, revenue: 1.82, growth: 22.97, arpu: 148.9, penetration: 8.1, pca1: -0.31, pca2: -0.64 },
  { category: 'DIY & Hardware Store', year: 2022, cluster: 1, revenue: 2.18, growth: 19.78, arpu: 153.4, penetration: 8.7, pca1: -0.18, pca2: -0.71 },
  { category: 'DIY & Hardware Store', year: 2023, cluster: 1, revenue: 2.61, growth: 19.72, arpu: 158.1, penetration: 9.3, pca1: -0.05, pca2: -0.78 },
  { category: 'DIY & Hardware Store', year: 2024, cluster: 1, revenue: 3.12, growth: 19.54, arpu: 163.5, penetration: 9.9, pca1: 0.09, pca2: -0.84 },

  // Toys & Hobby (C1 x5)
  { category: 'Toys & Hobby', year: 2020, cluster: 1, revenue: 1.04, growth: 22.4, arpu: 124.8, penetration: 6.8, pca1: -0.78, pca2: -0.42 },
  { category: 'Toys & Hobby', year: 2021, cluster: 1, revenue: 1.27, growth: 22.12, arpu: 129.2, penetration: 7.3, pca1: -0.68, pca2: -0.48 },
  { category: 'Toys & Hobby', year: 2022, cluster: 1, revenue: 1.52, growth: 19.69, arpu: 133.5, penetration: 7.8, pca1: -0.58, pca2: -0.54 },
  { category: 'Toys & Hobby', year: 2023, cluster: 1, revenue: 1.81, growth: 19.08, arpu: 138.1, penetration: 8.3, pca1: -0.47, pca2: -0.6 },
  { category: 'Toys & Hobby', year: 2024, cluster: 1, revenue: 2.16, growth: 19.34, arpu: 142.9, penetration: 8.9, pca1: -0.35, pca2: -0.66 },

  // Eyewear (C1 x5)
  { category: 'Eyewear', year: 2020, cluster: 1, revenue: 0.62, growth: 24.8, arpu: 136.4, penetration: 4.1, pca1: -1.18, pca2: -0.86 },
  { category: 'Eyewear', year: 2021, cluster: 1, revenue: 0.78, growth: 25.81, arpu: 141.2, penetration: 4.5, pca1: -1.08, pca2: -0.92 },
  { category: 'Eyewear', year: 2022, cluster: 1, revenue: 0.96, growth: 23.08, arpu: 146.5, penetration: 4.9, pca1: -0.96, pca2: -0.98 },
  { category: 'Eyewear', year: 2023, cluster: 1, revenue: 1.18, growth: 22.92, arpu: 151.8, penetration: 5.3, pca1: -0.84, pca2: -1.04 },
  { category: 'Eyewear', year: 2024, cluster: 1, revenue: 1.45, growth: 22.88, arpu: 157.4, penetration: 5.8, pca1: -0.71, pca2: -1.1 },
];

// Normalisasi presisi agar 4 KPI dasar sesuai: $144.28B, 19.96%, $132.22, 12.08%
const totalRevRaw = RAW_DATA.reduce((s, d) => s + d.revenue, 0);
const revScale = 144.28 / totalRevRaw;
const avgGrowthRaw = RAW_DATA.reduce((s, d) => s + d.growth, 0) / RAW_DATA.length;
const growthShift = 19.96 - avgGrowthRaw;
const avgArpuRaw = RAW_DATA.reduce((s, d) => s + d.arpu, 0) / RAW_DATA.length;
const arpuScale = 132.22 / avgArpuRaw;
const avgPenRaw = RAW_DATA.reduce((s, d) => s + d.penetration, 0) / RAW_DATA.length;
const penShift = 12.08 - avgPenRaw;

export const DATA: Observation[] = RAW_DATA.map((d) => ({
  ...d,
  revenue: +(d.revenue * revScale).toFixed(3),
  growth: +(d.growth + growthShift).toFixed(2),
  arpu: +(d.arpu * arpuScale).toFixed(2),
  penetration: +(d.penetration + penShift).toFixed(2),
}));

export const STRATEGY_PLAYBOOKS: Record<ClusterId, StrategyPlaybook> = {
  0: {
    title: 'Segmen 1 — Pemimpin Pasar Utama',
    subtitle: 'Pendapatan Tinggi • Penetrasi Tinggi • Portofolio Inti',
    marketing: {
      title: 'Fokus Pemasaran',
      subtitle: 'Strategi Akuisisi & Retensi',
      icon: 'campaign',
      bullets: [
        'Prioritaskan retensi pelanggan & langganan berkala di seluruh vertikal kebutuhan harian.',
        'Terapkan perjalanan cross-sell terpersonalisasi yang menghubungkan produk Food dan Fashion.',
        'Alihkan anggaran akuisisi dari kesadaran luas ke program loyalitas bernilai seumur hidup (LTV) tinggi.',
      ],
    },
    pricing: {
      title: 'Strategi Harga & Promosi',
      subtitle: 'Optimasi Margin & Paket',
      icon: 'sell',
      bullets: [
        'Jaga margin kotor melalui hadiah nilai keranjang berjenjang alih-alih diskon harga datar.',
        'Hadirkan keanggotaan tahunan (slot pengiriman ekspres gratis & akses awal koleksi musiman).',
        'Terapkan penyesuaian harga dinamis hanya pada 50 SKU utama pendorong trafik.',
      ],
    },
    operations: {
      title: 'Strategi Operasional & Logistik',
      subtitle: 'Pemenuhan & Rantai Pasok',
      icon: 'local_shipping',
      bullets: [
        'Perluas hub micro-fulfillment di kota Tier-1 untuk pengiriman bahan pangan & fesyen di bawah 2 jam.',
        'Otomatisasi peramalan permintaan agar ketersediaan stok SKU inti tetap >98,5%.',
        'Konsolidasi rute rantai dingin dan reguler multi-kategori untuk menekan biaya per pengantaran.',
      ],
    },
    categories: ['Food', 'Fashion'],
    note: 'Prioritas Eksekusi: Pertahankan pangsa pasar dan maksimalkan nilai pelanggan seumur hidup melalui pemenuhan omnichannel yang mulus dan ekosistem loyalitas.',
  },
  1: {
    title: 'Segmen 2 — Berkembang Stabil',
    subtitle: 'Pertumbuhan Seimbang • ARPU Moderat • Ruang Ekspansi',
    marketing: {
      title: 'Fokus Pemasaran',
      subtitle: 'Strategi Akuisisi & Retensi',
      icon: 'campaign',
      bullets: [
        'Perluas penemuan berbasis konten (panduan DIY, komunitas hobi, dan coba-virtual untuk Eyewear).',
        'Sasar rumah tangga suburban & kota Tier-2 di mana penetrasi e-commerce kategori masih <10%.',
        'Manfaatkan kolaborasi kreator dan bundel proyek musiman untuk meningkatkan kunjungan berulang.',
      ],
    },
    pricing: {
      title: 'Strategi Harga & Promosi',
      subtitle: 'Optimasi Margin & Paket',
      icon: 'sell',
      bullets: [
        'Tawarkan paket starter-kit & bundel proyek (mis. perkakas + aksesori) untuk menaikkan nilai pesanan rata-rata.',
        'Jalankan kampanye musiman terarah sesuai puncak renovasi rumah dan musim hadiah.',
        'Sediakan opsi cicilan fleksibel untuk perangkat keras menengah dan bingkai kacamata.',
      ],
    },
    operations: {
      title: 'Strategi Operasional & Logistik',
      subtitle: 'Pemenuhan & Rantai Pasok',
      icon: 'local_shipping',
      bullets: [
        'Bangun kapasitas cross-dock regional untuk barang DIY berukuran besar dan pengiriman optik yang rapuh.',
        'Sederhanakan alur coba-di-rumah dan pengembalian mudah untuk kategori Eyewear & Hobi.',
        'Bermitra dengan penjual marketplace terkurasi untuk memperluas ragam SKU long-tail.',
      ],
    },
    categories: ['DIY & Hardware Store', 'Toys & Hobby', 'Eyewear', 'Tobacco Products (2022–2024)', 'Furniture (2020)'],
    note: 'Prioritas Eksekusi: Akselerasi penetrasi pasar dari ~7% menuju dua digit melalui perdagangan edukatif dan ekspansi variasi produk terkurasi.',
  },
  2: {
    title: 'Segmen 3 — ARPU Tinggi & Pertumbuhan Cepat',
    subtitle: 'ARPU Tertinggi ($240+) • Pertumbuhan Cepat 23%+ • Kelas Premium',
    marketing: {
      title: 'Fokus Pemasaran',
      subtitle: 'Strategi Akuisisi & Retensi',
      icon: 'campaign',
      bullets: [
        'Fokus pada peluncuran produk unggulan, perbandingan spesifikasi, dan visualisasi ruang AR.',
        'Kerahkan pencarian niat tinggi, penargetan ulang, dan layanan concierge untuk pembeli bernilai tinggi.',
        'Bangun siklus peningkatan pasca-pembelian (program tukar-tambah & paket perlindungan ekstra).',
      ],
    },
    pricing: {
      title: 'Strategi Harga & Promosi',
      subtitle: 'Optimasi Margin & Paket',
      icon: 'sell',
      bullets: [
        'Tonjolkan pembiayaan bunga 0% dan kredit tukar-tambah alih-alih pemangkasan harga yang menggerus margin.',
        'Sertakan paket proteksi margin tinggi, jasa instalasi, dan upsell aksesori saat checkout.',
        'Berikan jendela akses awal VIP untuk peluncuran Elektronik unggulan & Furnitur desainer.',
      ],
    },
    operations: {
      title: 'Strategi Operasional & Logistik',
      subtitle: 'Pemenuhan & Rantai Pasok',
      icon: 'local_shipping',
      bullets: [
        'Investasi pada pengiriman terjadwal white-glove dan perakitan di rumah untuk Furnitur berat.',
        'Terapkan pelacakan inventaris berseri dan kemasan anti-rusak untuk Elektronik bernilai tinggi.',
        'Dirikan pusat garansi & logistik balik khusus untuk menyelesaikan klaim dalam 48 jam.',
      ],
    },
    categories: ['Electronics', 'Furniture (2021–2024)'],
    note: 'Prioritas Eksekusi: Tangkap ceruk profit besar dengan memadukan pembiayaan tanpa hambatan, pengiriman white-glove, dan tingkat adopsi layanan tambahan bermargin tinggi.',
  },
  3: {
    title: 'Segmen 4 — Penetrasi Tinggi, ARPU Rendah',
    subtitle: '41,5% dari Observasi • Frekuensi Tinggi • Mesin Volume',
    marketing: {
      title: 'Fokus Pemasaran',
      subtitle: 'Strategi Akuisisi & Retensi',
      icon: 'campaign',
      bullets: [
        'Dorong pengingat pengisian ulang rutin dan langganan kirim-otomatis untuk kebutuhan pokok.',
        'Gunakan paket uji ukuran sampel pada Beauty & Beverages untuk mengonversi pembeli item tunggal.',
        'Optimalkan notifikasi push aplikasi untuk restok kilat dan pengisian keranjang saat gajian.',
      ],
    },
    pricing: {
      title: 'Strategi Harga & Promosi',
      subtitle: 'Optimasi Margin & Paket',
      icon: 'sell',
      bullets: [
        'Terapkan batas minimum belanja untuk gratis ongkir demi menjaga keekonomian per unit.',
        'Promosikan diskon volume multi-pak dan insentif langganan hemat 5–10%.',
        'Jadikan kebutuhan pokok ber-ARPU rendah sebagai penarik trafik yang dipadukan dengan produk Beauty bermargin lebih tinggi.',
      ],
    },
    operations: {
      title: 'Strategi Operasional & Logistik',
      subtitle: 'Pemenuhan & Rantai Pasok',
      icon: 'local_shipping',
      bullets: [
        'Otomatisasi pemenuhan pick-and-pack berkecepatan tinggi untuk paket kecil dan ringan.',
        'Gabungkan pengantaran lingkungan sekitar ke dalam rute terkonsolidasi untuk memangkas biaya last-mile per pesanan.',
        'Jaga kepatuhan regulasi dan masa kedaluwarsa batch secara ketat untuk OTC Pharmaceuticals dan Beverages.',
      ],
    },
    categories: ['Household Essentials', 'Beauty & Personal Care', 'Beverages', 'OTC Pharmaceuticals', 'Media', 'Tobacco Products (2020–2021)'],
    note: 'Prioritas Eksekusi: Lindungi margin kontribusi pada pesanan ber-ARPU rendah melalui bundel minimum belanja, pengisian ulang otomatis, dan pengelompokan rute last-mile yang padat.',
  },
};
