export type MenuCategory = 'all' | 'brownies' | 'cookies' | 'cheesecake' | 'hampers';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: string;
  orderName: string;
  price: number;
  sizeLabel: string;
  badge: string;
  badgeVariant: 'primary' | 'tertiary' | 'secondary' | 'neutral' | 'pink' | 'dark-gold';
  description: string;
  tags: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ArticleItem {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  ctaLabel: string;
  imageUrl: string;
  imageAlt: string;
  layout: 'lead' | 'secondary' | 'compact';
  waPrefill: string;
  fullContent: string[];
  chefTip: string;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  location: string;
  quote: string;
}

export const STORE_INFO = {
  brandName: 'BRONY.JO',
  tagline: 'Artisan Pâtisserie',
  whatsappNumber: '6281242732007',
  whatsappDisplay: '0812-4273-2007',
  whatsappIntlDisplay: '+62 812-4273-2007',
  mapsUrl: 'https://maps.app.goo.gl/SmBuLKVzBNMmSmZe6?g_st=com.google.maps.preview.copy',
  pricelistPdfUrl: 'https://drive.google.com/file/d/1PTzMBOqz1QfFVW03N_2B6haYo_sh4xKz/view?usp=drivesdk',
  address: 'Jl. Daan Mogot No.34, Paal IV, Kec. Tikala, Kota Manado, Sulawesi Utara 95129',
  hoursOutlet: 'Senin – Sabtu: 09:00 – 20:00 WITA',
  hoursOutletClosed: 'Minggu: Libur Produksi',
  hoursFooterWeekday: 'Senin – Sabtu: 08:00 – 21:00 WITA',
  hoursFooterSunday: 'Minggu: 10:00 – 19:00 WITA',
  instagram: '@brony.jo.manado',
  logoUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCe_igS1oz7l-4dC2fUcMAEx0UXqEcYrbfzmU3ydy-hY6iDCErrZFnpz7llYGapG62uGwPwunsvbqv3464X54BCE6c1t_xA3XOHmXrq0zigdKGeapYU1yDrWwg0a25DSpmbMr0m1kjvAX8zbhbOoO_quDdjp0u8IIFhMmAVJXKLqhp_KpReXBAo2ojL8d85V8xcFdxj-ACuJx-OwIxWMMrXfYncx0lcWbNnC21QItk',
  heroImageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDCwh_cDL-HZUu8faHa-EdQwEr5oVSISeilCyOQ4yr8SKDJWfz9yvJ4L2HBgSvXAFVZtniQo4JS97FUurue2E8Xkn6YG8qkZoXMHlwGBLEB12hDE6OyMdK70bN4K-gCJElhcDczW_KN7Os-5-Vtd2nCnBOBDWLJAh6ru8x14cfFHiNwk2O7FnHu8bmcqKJvZjG4_BtAhFhfjIdGYVqM9tEbg3rEEMtYwgAo6t8dpMo',
  heroImageAlt:
    'Close up artisanal shot of glistening shiny-crust fudgy brownies cut into dense squares with melting Belgian dark chocolate chunks',
  mapImageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDHylQUJ745UqjWzrGYUIVPsQFMlOq29OdJjPQ3e9Qzam1pBUpY1iQ7EQdS4NUMBVJAwOR9M5hN33C0WSMOOkfA_mMml4LLEFpLSJufhOgG3BwHKLRWV5n57YRd9R5_RyhON09bWN8aZeL3BQ_KQ8lRZRRwEEFmfDFy0Do8M7l8TYOd7FnQbrUWVgdbftgWeXkRx3C9CW7lIRMUXaeasOjhtFIZRkMUuZxRsS4Jo2I',
};

export function sanitizePlainText(value: string, maxLength = 500): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function buildWhatsAppUrl(message: string): string {
  const safeMessage = sanitizePlainText(message, 1500);
  const safeNumber = STORE_INFO.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${safeNumber}?text=${encodeURIComponent(safeMessage)}`;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Semua Koleksi (6)' },
  { id: 'brownies', label: 'Fudgy Brownies' },
  { id: 'cookies', label: 'Soft Cookies' },
  { id: 'cheesecake', label: 'Burnt Cheesecake' },
  { id: 'hampers', label: 'Gift Box & Hampers' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'classic-brownies',
    category: 'brownies',
    name: 'Classic Shiny Crust Fudgy Brownies',
    orderName: 'Classic Shiny Crust Fudgy Brownies',
    price: 85000,
    sizeLabel: 'Ukuran: 20x10 cm',
    badge: 'Best Seller',
    badgeVariant: 'primary',
    description:
      'Kombinasi bubuk cokelat Valrhona dan lelehan Callebaut 70%. Bagian dalam lembut basah (fudgy) dengan kerak mengkilat sempurna.',
    tags: ['Pure Butter', 'Belgian Choc', 'Rendah Gula'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB4f61iJo8G5VK229nqBXx0KI_wIqx3IsWFBG0ITngyHpJvzSVkDHNrh6d0SB_1ofBLfuBa01DZnkP_EaVXjwJim4IuuSqFiqikkCVnpQW8v6VoLvTAxvBzlovTPJBpcKPyMRgWnnmMK7npxBLLtmhJ7wM9BfdMNliHKwkHfx7WuEEwD9AiZcd6yk7K4-L4OL8yuH2L7aie9BKjUF62WC3EV8pIe8Qa6FlClB82eDk',
    imageAlt:
      'Gourmet artisanal Belgian chocolate fudgy brownies with paper-thin shiny crinkly crust cut into perfect square bar',
  },
  {
    id: 'biscoff-brownies',
    category: 'brownies',
    name: 'Salted Caramel Lotus Biscoff',
    orderName: 'Salted Caramel Lotus Biscoff Brownies',
    price: 95000,
    sizeLabel: 'Ukuran: 20x10 cm',
    badge: 'Signature Rasa',
    badgeVariant: 'tertiary',
    description:
      'Perpaduan pahit-manis cokelat Belgia dilapisi saus karamel mentega gurih bergaram laut dan remah biskuit Biscoff karamel.',
    tags: ['Biscoff Original', 'Sea Salt Caramel'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHNwYLJSckewaWg2k10LGKSf4toTf6krsHjHybhOWT6q6tUSPck7y557_ZFY6NQEKytC7twMw7f9uxJgRKX0vlf91IYfStshRfxfe4Pv60MCEGR9Y9CM1oRLBXzVbiyUwH5fnEw-sAI20nR-OSiLFFzexmDUdCENccC2cim3uojqbVivEX3Yn0KjusN2WwC7Pq5cC_m2V_U7jzhbS-nhg6chPns96SZF5KaGNhZyw',
    imageAlt:
      'Rich fudgy chocolate brownie topped with thick golden salted caramel drizzle and crushed Lotus Biscoff speculoos cookies',
  },
  {
    id: 'burnt-cheesecake',
    category: 'cheesecake',
    name: 'San Sebastián Burnt Cheesecake',
    orderName: 'San Sebastián Basque Burnt Cheesecake',
    price: 175000,
    sizeLabel: 'Diameter: 16 cm (Whole)',
    badge: 'Cheesecake Primadona',
    badgeVariant: 'secondary',
    description:
      'Krim keju Philadelphia premium dipanggang suhu tinggi. Permukaan gosong beraroma karamel smoky dengan tengah yang lumer lembut.',
    tags: ['Pure Cream Cheese', 'Gluten Conscious'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDcIdTdeVnzJr-vgm9xjCfJC9_UkzBHMxxWp2-St3zpGXx6VWsbmsp8PCnLkWCQ8NurB2okfLrrEUUgj75y8IJs7uaAsaVvZygsRDhXZlYYm7o_YdfYh_Gm2X_54LLwf9ln-D4QoGwPsYwxrfECCdyju-8XWB2kzzDPYJ1hBDgb9E9vgTr3hp0mbcuuXY-n-LeFegGmROrkx0KZk9izRkn6_f2e6jcdwe2P5CgN4AA',
    imageAlt:
      'Basque burnt cheesecake with dark deeply caramelized top surface and an oozing creamy custard soft center',
  },
  {
    id: 'nyc-chunky-cookie',
    category: 'cookies',
    name: 'NYC Chunky Dark Choc & Walnut',
    orderName: 'NYC Chunky Dark Choc & Walnut Cookie',
    price: 32000,
    sizeLabel: 'Berat: 120 gram / pcs',
    badge: 'Fresh Batch',
    badgeVariant: 'neutral',
    description:
      'Cookie tebal ala Levain Bakery New York. Renyah di gigitan pertama, kenyal (chewy) dan padat cokelat leleh di dalam.',
    tags: ['Toasted Walnut', '70% Dark Choc'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAB-HQIyXu5J7C7qcYpQXVcx-pNBe-mSgYRb0xCnTe8-XyeZsV1Z5ibm0kbtjnELVENrVtuAh4TsVE8JnANbPx-qjmMty9JpoAGX24-vW3z8gJGEiRJQx6Q1FPHS4vVthGqXPB4xZKS-AoXh2LinXB2Bv2lANJ6VpfgOBFHImfgA-muE7F9cx0ztFDWy95amrrcM0Uv3TTQRuDAYN0mvVJRbTR-HCg35zXKo8M2_70',
    imageAlt:
      'Giant thick New York style soft cookie broken in half showing melted molten dark chocolate pools inside and toasted walnut pieces',
  },
  {
    id: 'red-velvet-cookie',
    category: 'cookies',
    name: 'Red Velvet Cream Cheese Melt',
    orderName: 'Red Velvet Cream Cheese Melt Cookie',
    price: 35000,
    sizeLabel: 'Berat: 125 gram / pcs',
    badge: 'Favorit',
    badgeVariant: 'pink',
    description:
      'Adonan merah beludru khas dengan isian lumeran cream cheese asam manis yang seimbang, cocok disajikan hangat.',
    tags: ['Philadelphia Inside', 'Soft Chewy'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmsgXCvHvrG1lD6i8OxiYE6P2AQYueKbc1-a4_D9Pj8UpPAQygKbzuzFqwEVkBvfoKlZmKArxUE6TMNWdZyh2qxP5YYFlFAPgheOaUWFAyD4pZdFyzlhh3N2HYdQKaUFF324TfMCyaKJsZz-L9Z4l9x4x9XVjJd_ty1DF5GqE5htOdhRChXLInYbJBixnKHIUcj01CfiCDRj6JnOvIwxkMbiKa_jxAI8X8y6KhY1s',
    imageAlt:
      'Deep ruby red velvet soft cookie stuffed with rich molten tangy white cream cheese filling melting out from the center',
  },
  {
    id: 'triple-choc-hamper',
    category: 'hampers',
    name: 'Triple Choc Brony Hampers Box',
    orderName: 'Triple Choc Brony Hampers Box',
    price: 220000,
    sizeLabel: 'Hardbox • Pita Emas',
    badge: 'Hampers Eksklusif',
    badgeVariant: 'dark-gold',
    description:
      'Paket bingkisan mewah isi 1 box Classic Brownies, 2 NYC Cookies, pita satin, serta kartu ucapan kustom untuk perayaan spesial di Manado.',
    tags: ['Free Custom Card', 'Gift Ready'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBfZPX1sesU64nWyuY4sgC_dGCFPsWtPHnP0K-st-AYt2WdBNrVRSJzk1suuifsxiqw_trM6PkXnySp8OR7i3c3MRWFPlr3KM26cKvRlc7e5K2S_EaazHkBSUfFGiDU8fxdrlKAyw02k7c8tHK1cOXoXTVPZMy7JL_zbgqsFPMZ-nMy0QNGq0pF6fuQHZwmgljoEW82XcKoU70IeX_A9npw0Y1tHi7NgyBb65Gs9tw',
    imageAlt:
      'Luxury terracotta gift hamper box featuring assorted artisan fudgy brownies tied with silk ribbon and custom greeting card',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'shiny-crust-science',
    category: 'Teknik & Sains Kue',
    date: '18 Feb 2025',
    readTime: '4 Menit Baca',
    title: 'Rahasia Di Balik Shiny Crust yang Sempurna: Menakar Suhu & Cokelat Premium Manado',
    excerpt:
      'Banyak yang mengira lapisan mengkilap tipis di atas brownies adalah hasil olesan minyak atau mentega cair. Di dapur Bronyjo Tikala, kami mengandalkan reaksi disolusi gula murni bersama telur hangat sebelum dicampur adonan couverture Callebaut. Pelajari bagaimana presisi suhu oven menghasilkan tekstur fudgy lumer di dalam dan renyah berkilau di luar.',
    ctaLabel: 'Baca Selengkapnya',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXJZaK-tdAEqcdMrpYECoOGSSOMhGv2ER6fotUMspDGsuEVpfq2lzb0iZuUmAq_4f16S4qHAmgHz2KqednOcEDQdxAUa_-eBGM1s0OpePVLa9w6hdIslj1n-huHPaVDP4Tjfmyjt0TrzBHEMwOYMSSRnS40e0QgkEGkv44VWjnTWX39L600n4PaIGhVftsWL99WBSk_j1ndu3Ny4hLtqJfP7nRpQZOEXaoouS_hJE',
    imageAlt:
      'Baker in clean apron pulling hot baking sheet of shiny crinkled brownies from a stone oven',
    layout: 'lead',
    waPrefill: 'Halo Brony.Jo, saya tertarik dengan artikel Shiny Crust dan ingin mencoba Classic Fudgy Brownies.',
    fullContent: [
      'Banyak pencinta kue mengira lapisan tipis berkilau di permukaan fudgy brownies berasal dari olesan mentega atau sirup gula setelah dipanggang. Padahal, shiny crust sejati lahir dari kimia dapur yang presisi sebelum loyang masuk ke dalam oven.',
      'Di dapur BRONY.JO Tikala, Manado, kami memulai proses dengan melarutkan butiran gula bersama telur bersuhu ruang melalui pengocokan bertahap hingga terbentuk emulsi meringue tipis yang stabil. Ketika gula benar-benar larut dan bertemu dengan lemak kakao murni dari lelehan Callebaut 70% dan mentega Prancis, lapisan emulsi naik ke permukaan selama pemanggangan.',
      'Kunci berikutnya adalah kontrol suhu oven yang konstan dan rasio tepung rendah. Kami memanggang setiap batch dalam jumlah terbatas (small batch) agar panas terdistribusi merata—menjaga bagian tepi tetap kokoh renyah sementara bagian tengah mempertahankan kelembaban fudgy yang pekat.',
    ],
    chefTip: 'Potong brownies menggunakan pisau bergerigi yang telah dicelup air hangat lalu dilap kering untuk menghasilkan irisan sudut tajam yang rapi.',
  },
  {
    id: 'basque-burnt-cheesecake',
    category: 'Kuliner Spanyol',
    date: '12 Feb 2025',
    readTime: '3 Menit Baca',
    title: 'Sensasi Basque Burnt Cheesecake: Antara Karamel Eksotis dan Lembutnya Krim Keju Impor',
    excerpt:
      'Kenapa kue keju gosong khas Basque Country ini menjadi kecintaan baru warga Manado? Simak kombinasi kontras antara wangi smoky karamel di lapisan luar dan tekstur lembut meleleh di tengahnya.',
    ctaLabel: 'Baca Selengkapnya',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAnwPOnFHnabhqi9EJ4NYM6n5ilPWnMmtL0qCxQoCGvyQFyO-ISGcNyJIMcbvcfhkC1ychmbYV4I6piROlfvyAT2T6JYVJbLoet2J5ehtQdo66KJaM11yqOiTuJg_Bz6fh1NvAgTpN7jN2Euf73MIj6cFZlksc9yiGZpWKzk42_PLuH9OeJXbG1scjbAjNGlmm44m7qOvvUBAcb8-qRwNsgI51Ab4e-ycn0xL8yLnI',
    imageAlt:
      'Artfully sliced San Sebastian Basque Burnt Cheesecake showing golden blackened crust on top and custardy creamy cheese interior',
    layout: 'secondary',
    waPrefill: 'Halo Brony.Jo, saya ingin tanya ketersediaan San Sebastián Burnt Cheesecake hari ini.',
    fullContent: [
      'Lahir di San Sebastián, wilayah Basque di Spanyol utara, Basque Burnt Cheesecake sengaja dipanggang pada suhu tinggi tanpa loyang biskuit di bagian bawah. Permukaannya yang terkaramelisasi gelap bukan sebuah kesalahan panggang, melainkan sumber aroma smoky-caramel yang menyeimbangkan gurihnya krim keju.',
      'BRONY.JO menggunakan Philadelphia Cream Cheese murni dan krim segar tanpa pengental tepung berlebih. Setelah keluar dari oven, kue diistirahatkan hingga mencapai suhu ruang lalu didinginkan perlahan agar bagian tengahnya menetap seperti custard lembut.',
      'Disajikan dingin langsung dari chiller memberikan tekstur padat bak es krim keju, sementara didiamkan 15 menit di suhu ruang menghadirkan sensasi lumer lembut yang luluh di lidah.',
    ],
    chefTip: 'Padukan satu potong Basque Burnt Cheesecake dengan secangkir kopi hitam tanpa gula atau teh melati hangat untuk kontras rasa yang bersih.',
  },
  {
    id: 'microwave-pairing-guide',
    category: 'Panduan Menikmati',
    date: '05 Feb 2025',
    readTime: '2 Menit',
    title: 'Tips Hangatkan 15 Detik di Microwave untuk Lelehan Cokelat Sempurna',
    excerpt:
      'Keluarkan brownies dari kulkas, hangatkan sebentar, lalu dampingi dengan segelas susu dingin atau kopi seduh manual untuk kenikmatan maksimal.',
    ctaLabel: 'Panduan Penyajian',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuALhq5ICgFfIfU2r-_a-FqLMaA8y4gHxZRjF6CkDuQCjmC5JvRVehBsPjV65fZIlUCBxcX5ZriLp8tGOVK-tyb-IdU-p6RtFkvF10vWsx5mtKDejv9uDtkvec5vPgj5lVWHKgLvPJBN8dtBZTms8ntwoy8CktICpEOgzOEu6-UfbCHL3PMizhfOvNosnEPO_CI-fg0C2Xkd-ApjtDhr8zS_AiSGUkrrkJ3trlPghQ8',
    imageAlt:
      'Warm chocolate brownie cube paired with a glass of cold fresh milk and aromatic black coffee',
    layout: 'compact',
    waPrefill: 'Halo Brony.Jo, saya ingin memesan Fudgy Brownies dan NYC Soft Cookies untuk camilan di rumah.',
    fullContent: [
      'Fudgy Brownies dan NYC Soft Cookies BRONY.JO bisa dinikmati dalam dua karakter tekstur berbeda: padat kenyal saat dingin, atau lumer hangat seperti baru keluar dari oven.',
      'Jika Anda menyimpan brownies atau soft cookies di dalam kulkas (bertahan hingga 7 hari dalam wadah kedap udara), keluarkan potongan yang ingin disantap lalu panaskan di microwave selama 12–15 detik pada daya sedang. Untuk soft cookies, Anda juga bisa memanggangnya 3 menit di air fryer atau oven suhu 160°C agar tepiannya kembali renyah.',
      'Sajikan bersama susu segar dingin atau kopi hitam seduh manual khas Sulawesi untuk menyeimbangkan kekayaan cokelat Belgia 70%.',
    ],
    chefTip: 'Hindari memanaskan brownies lebih dari 20 detik di microwave agar mentega tidak memisah dan shiny crust tetap terjaga.',
  },
  {
    id: 'halal-integrity',
    category: 'Integritas Dapur',
    date: '29 Jan 2025',
    readTime: '3 Menit',
    title: 'Komitmen Halal & Bahan Pilihan Tanpa Pengawet Buatan',
    excerpt:
      'Dedikasi penuh Bronyjo menyajikan camilan manis yang higienis, aman bagi anak-anak, dan berkah untuk setiap keluarga di Sulawesi Utara.',
    ctaLabel: 'Pelajari Standar Mutu',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBdU5QIyfjqHx6hYcOhgbLWDAsPXQkErCoB-oUCLDsHU8OKAsKswvsplPVKUbhcIRLON6fgPcMmpzrgaOPnyrn8v8wibSDiuaqobZNYF3b7zl0mZF8MzOSEMCbC5KsOjOln3FKs1lw19QkqaA6c0hO0YDN3rMiy7bXUbOrrdem2gF_NKr7PRmIWR2ZoipB_x3d1dHcJuLujzvDWHIGtr06yf-4Ra6_ghTDLfeuAgrs',
    imageAlt:
      'Raw high quality baking ingredients including cocoa powder, free-range eggs, vanilla pods, and real butter block',
    layout: 'compact',
    waPrefill: 'Halo Brony.Jo, saya ingin bertanya mengenai komposisi bahan halal dan pemesanan untuk acara keluarga.',
    fullContent: [
      'Kepercayaan keluarga di Manado dan Sulawesi Utara adalah fondasi utama dapur BRONY.JO sejak hari pertama. Seluruh lini produksi kami menerapkan standar 100% Halal tanpa alkohol, tanpa rhum, dan tanpa gelatin non-halal.',
      'Kami memilih bahan baku berkualitas tinggi: cokelat couverture Belgia asli, mentega susu murni Prancis, telur segar pilihan, serta ekstrak vanila alami. Tidak ada pengawet kimia, pelembut buatan, ataupun pemanis sintetis di setiap loyang.',
      'Karena dibuat segar setiap hari (daily fresh oven), produk kami aman dinikmati anak-anak, ibu hamil, hingga menjadi hantaran terhormat untuk relasi dan keluarga besar saat hari raya.',
    ],
    chefTip: 'Simpan kue dalam wadah tertutup rapat di suhu ruang maksimal 3 hari, atau di lemari pendingin hingga 7 hari untuk menjaga kesegaran alami.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'vanessa',
    initials: 'VR',
    name: 'dr. Vanessa R.',
    location: 'Manado City Center',
    quote:
      '“Brownies ter-fudgy di Manado! Kerak shiny crust-nya renyah parah, cokelatnya berasa banget mahalnya bukan cokelat compound murahan. Setiap ada acara kantor di Tikala pasti pesen Bronyjo.”',
  },
  {
    id: 'michael',
    initials: 'ML',
    name: 'Michael Lumangkun',
    location: 'Food Enthusiast Tikala',
    quote:
      '“Burnt cheesecake-nya juara dunia! Tengahnya melted lumer seperti es krim lembut, wangi karamelnya pas tidak pahit berlebihan. Kemasannya rapi banget buat oleh-oleh ke Jakarta.”',
  },
  {
    id: 'gisella',
    initials: 'GW',
    name: 'Gisella Wuwungan',
    location: 'Pelanggan Setia Malalayang',
    quote:
      '“Soft cookienya tebal mantap! Isian lelehan cokelatnya banyak dan ada renyah walnut. Sangat responsif pas pesan lewat WhatsApp, pengiriman instan cuma 30 menit sudah sampai rumah.”',
  },
];

export const EVENT_TYPES = [
  'Hari Raya Idul Fitri',
  'Hari Raya Natal & Tahun Baru',
  'Tahun Baru Imlek (Chinese New Year)',
  'Corporate Hampers / Hantaran Kantor',
  'Souvenir Pernikahan / Sangjit',
  'Acara Arisan / Ulang Tahun Spesial',
];

export const HAMPER_PACKAGES = [
  'Triple Choc Brony Hampers Box (Rp 220.000)',
  'Luxury Royal Hamper (Brownies + Burnt Cheesecake)',
  'Signature Soft Cookies Delight Box (Isi 6 Pcs)',
  'San Sebastián Whole Cheesecake Gift Box',
  'Custom Hampers Sesuai Anggaran (Konsultasi)',
];
