/**
 * Semua konten portfolio ada di sini — ubah teks, link, angka, atau foto tanpa menyentuh komponen.
 */
import profilePhoto from "@/assets/aldi_profile.jpg.asset.json";
import pklCabutIc from "@/assets/pkl_cabut_ic.jpg.asset.json";
import pklServisBoard from "@/assets/pkl_servis_board.jpg.asset.json";
import pklLaptop from "@/assets/pkl_laptop_teardown.jpg.asset.json";
import pklTestBench from "@/assets/pkl_test_bench.jpg.asset.json";
import pklRakitPc from "@/assets/pkl_rakit_pc.jpg.asset.json";
import pklToko from "@/assets/pkl_toko_customer.jpg.asset.json";
import pklCounter from "@/assets/pkl_harco_counter.jpg.asset.json";

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Jl.+Bintara+IX+No.74,+RT.001/RW.005,+Bintara,+Kec.+Bekasi+Bar.,+Kota+Bks,+Jawa+Barat+17134";

export const contactSubtitle = "Mau kolaborasi, atau sekadar menyapa? Kirim pesan aja.";

export const profile = {
  name: "Aldi Nugroho",
  firstName: "Aldi",
  photo: profilePhoto.url,
  roles: ["Vocational School Students", "Tech Enthusiast", "TKJ Student"],
  tagline:
    "Pelajar TKJ yang senang Main Roblox, sekaligus belajar membangun web modern,hihu",
  location: "Jl. Melur 2, Jakasampurna, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17145",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Jl. Melur 2, Jakasampurna, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17145"),
  bio: [
    "Halo Saya Aldi Nugroho, Pelajar Kelas XI Jurusan Teknik Komputer Jaringan atau bisa di singkat (TKJ) di SMK Bina Mandiri Kota Bekasi.",
    "Gua Juga Belajar Bikin Website Pake React dan Tailwind,Oh iye Gua bikin Web Ini Tuh Cuma Gabut Wkk, Gapapa Lah, Gabut Gua Aneh Kaga? Kaga Kan!?",
  ],
  hobbies: [
    { emoji: "🎸", title: "Musik", text: "Lagi sering muter The Kick The Jeblogs dan Dongker." },
    { emoji: "📖", title: "Baca AU", text: "Suka tenggelam di cerita AU (Alternate Universe)." },
    { emoji: "✍️", title: "Substack", text: "Rajin baca tulisan-tulisan menarik di Substack." },
  ],
};

export const education = [
  {
    school: "SMK Bina Mandiri Kota Bekasi",
    major: "Teknik Komputer dan Jaringan (TKJ)",
    period: "2026 — Sekarang",
    status: "Kelas XI · sedang berjalan",
    address: "Jl. Bintara IX No.7 4, RT.001/RW.005, Bintara, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17134",
    mapsUrl: MAPS_URL,
  },
  {
    school: "SMPN 54 Kota Bekasi",
    major: "Sekolah Menengah Pertama",
    period: "Lulus 2025",
    status: "Lulus",
    address: "Jl. Anggrek Raya, RT.009/RW.007, Jakasampurna, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17145",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("SMPN 54 Kota Bekasi, Jl. Anggrek Raya, RT.009/RW.007, Jakasampurna, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17145"),
  },
  {
    school: "SDN Jakasampurna V",
    major: "Sekolah Dasar",
    period: "Lulus 2022",
    status: "Lulus",
    address: "Jl. Anggrek Raya, RT.009/RW.007, Jakasampurna, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17145",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Jl. Anggrek Raya, RT.009/RW.007, Jakasampurna, Bekasi Barat, Kota Bekasi 17145"),
  },
  {
    school: "TK Budi Darma",
    major: "Taman Kanak-kanak",
    period: "Lulus 2016",
    status: "Lulus",
    address: "Jl. Bungur Raya, Perumnas I (sekitar RT.012/RW.007), Jakasampurna, Bekasi Barat, Kota Bekasi 17145",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Jl. Bungur Raya, Perumnas I, RT.012/RW.007, Jakasampurna, Bekasi Barat, Kota Bekasi 17145"),
  },
];

export const experience = {
  title: "Praktik Kerja Lapangan (PKL)",
  place: "Harco Mangga Dua, Jakarta Pusat",
  points: [
    "Mencabut berbagai IC langsung di motherboard (rework dengan solder uap).",
    "Merakit PC dari nol — pasang prosesor, RAM, cooler, sampai manajemen kabel.",
    "Menginstal dan mengonfigurasi Windows untuk unit customer.",
    "Menangani servis PC customer yang mati total (matot) hingga menyala normal kembali.",
  ],
};

/** Angka statistik — ganti sesuai pengalaman asli. */
export const stats = [
  { value: 12, suffix: "+", label: "Total Project" },
  { value: 20, suffix: "+", label: "Unit PC Dirakit / Diinstal" },
  { value: 5, suffix: "+", label: "Kasus Matot Selesai" },
  { value: 3, suffix: " bln", label: "Pengalaman PKL" },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  emoji: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "PC Assembly & Windows Deployment",
    category: "Studi Kasus Hardware",
    description:
      "Merakit PC gaming putih full RGB dengan AIO cooler, lalu instal Windows, driver, dan stress test sampai stabil.",
    tags: ["Rakit PC", "Windows", "Driver", "Cable Management"],
    emoji: "🖥️",
    links: [{ label: "Lihat Bukti", href: "#bukti-pkl" }],
  },
  {
    title: "Dead Motherboard / Matot Recovery",
    category: "Studi Kasus Servis",
    description:
      "PC customer mati total. Diagnosa jalur power, cabut & ganti IC bermasalah, sampai unit kembali menyala normal.",
    tags: ["Troubleshooting", "Rework IC", "Multimeter"],
    emoji: "🔧",
    links: [{ label: "Lihat Bukti", href: "#bukti-pkl" }],
  },
  {
    title: "Space Portfolio Website",
    category: "Web Project",
    description:
      "Website portfolio bertema luar angkasa ini — dibangun dengan React, TypeScript, Tailwind CSS, dan Framer Motion.",
    tags: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    emoji: "🚀",
    links: [{ label: "Demo", href: "#home" }],
  },
  {
    title: "Jaringan LAN Lab Sekolah",
    category: "Praktik TKJ",
    description:
      "Crimping kabel UTP, pengaturan IP address, dan sharing resource antar komputer di lab praktik TKJ.",
    tags: ["Networking", "UTP", "IP Address"],
    emoji: "🌐",
    links: [{ label: "Detail", href: "#contact" }],
  },
];

export const techStack = [
  {
    group: "Web & Frontend",
    icon: "💻",
    items: ["React", "Tailwind CSS", "Framer Motion", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    group: "Hardware, OS & Networking",
    icon: "🛠️",
    items: [
      "Rakit PC",
      "Pencabutan / Rework IC",
      "Instalasi Windows",
      "Troubleshooting Windows",
      "Servis PC Matot",
      "Dasar Jaringan TKJ",
    ],
  },
];

export type PklPhoto = { src: string; caption: string; note: string };

/** Ganti `src` dengan foto PKL lain kapan saja. */
export const pklPhotos: PklPhoto[] = [
  { src: pklCabutIc.url, caption: "Cabut IC", note: "Rework IC motherboard laptop pakai solder uap." },
  { src: pklRakitPc.url, caption: "Rakit PC", note: "PC putih full RGB dengan AIO cooler, siap dinyalakan." },
  { src: pklServisBoard.url, caption: "Servis Board", note: "Bongkar dan cek motherboard laptop customer." },
  { src: pklTestBench.url, caption: "Matot → Nyala", note: "Test bench unit matot sampai kembali hidup." },
  { src: pklLaptop.url, caption: "Bongkar Laptop", note: "Cek komponen internal sebelum instal Windows." },
  { src: pklCounter.url, caption: "Harco Mangga Dua", note: "Suasana konter servis saat melayani customer." },
  { src: pklToko.url, caption: "Layani Customer", note: "Menjelaskan hasil servis langsung ke customer." },
];

export const socials = [
  { name: "WhatsApp", handle: "Chat langsung", href: "https://wa.me/qr/HGDD7BHT64CFG1", icon: "whatsapp" },
  {
    name: "Instagram",
    handle: "@aldingrh___",
    href: "https://www.instagram.com/aldingrh___?igsi=NW4ydWozdjhuczd1",
    icon: "instagram",
  },
  {
    name: "TikTok",
    handle: "@oliverral",
    href: "https://www.tiktok.com/@oliverral?_r=1&_t=ZS-9Bc3A9wM3Pe",
    icon: "tiktok",
  },
] as const;
