export type LearningStyle = "visual" | "auditori" | "kinestetik";

export const STYLE_ORDER: LearningStyle[] = [
  "visual",
  "auditori",
  "kinestetik",
];

export interface QuizOption {
  label: "A" | "B" | "C";
  text: string;
  style: LearningStyle;
}

export interface Question {
  id: number;
  prompt: string;
  options: QuizOption[];
}

export interface StyleProfile {
  style: LearningStyle;
  name: string;
  short: string;
  description: string;
  tips: string[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt:
      "Saat guru atau dosen menjelaskan materi baru, kamu paling mudah paham kalau...",
    options: [
      {
        label: "A",
        text: "Ada diagram, tabel, atau tulisan yang jelas di papan.",
        style: "visual",
      },
      {
        label: "B",
        text: "Penjelasannya diceritakan dengan suara yang jelas.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Ada contoh yang bisa langsung kamu coba sendiri.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 2,
    prompt: "Sebelum ujian, cara mengulang materi yang paling ampuh buat kamu...",
    options: [
      {
        label: "A",
        text: "Membaca ulang catatan berwarna dan peta konsep.",
        style: "visual",
      },
      {
        label: "B",
        text: "Menjelaskan materi ke teman atau mendengarkan rekamanmu.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Mengerjakan soal latihan dan simulasi ujian.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 3,
    prompt: "Kalau harus menghafal rumus, kamu biasanya...",
    options: [
      {
        label: "A",
        text: "Menulisnya besar-besar lalu memberi warna pada bagian penting.",
        style: "visual",
      },
      {
        label: "B",
        text: "Mengulanginya dengan suara keras seperti menyanyi.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Memakai rumus itu di beberapa soal sampai hafal sendiri.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 4,
    prompt: "Di kelas, kamu paling mudah bosan ketika...",
    options: [
      {
        label: "A",
        text: "Materi hanya berupa teks panjang tanpa gambar.",
        style: "visual",
      },
      {
        label: "B",
        text: "Suasana terlalu sunyi dan tidak ada diskusi.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Harus duduk diam mendengarkan terlalu lama.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 5,
    prompt: "Saat merangkum satu bab, kamu lebih suka...",
    options: [
      {
        label: "A",
        text: "Membuat peta konsep atau tabel perbandingan.",
        style: "visual",
      },
      {
        label: "B",
        text: "Merekam ringkasan singkat dengan suaramu sendiri.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Menyusun langkah praktik atau daftar soal yang harus dicoba.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 6,
    prompt: "Kamu ingat jalan ke tempat baru karena...",
    options: [
      {
        label: "A",
        text: "Mengingat bentuk bangunan dan petunjuk arah yang terlihat.",
        style: "visual",
      },
      {
        label: "B",
        text: "Mengingat nama jalan yang pernah disebutkan orang.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Pernah berjalan atau berkendara ke sana sendiri.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 7,
    prompt: "Waktu belajar kelompok, peran yang paling nyaman buat kamu...",
    options: [
      {
        label: "A",
        text: "Menyiapkan slide, catatan, atau ringkasan visual.",
        style: "visual",
      },
      {
        label: "B",
        text: "Menjadi yang menjelaskan atau memandu diskusi.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Mengatur latihan soal dan kegiatan praktik.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 8,
    prompt: "Setelah membaca satu bab, kamu yakin sudah paham kalau...",
    options: [
      {
        label: "A",
        text: "Bisa menggambar ulang alur materinya dari ingatan.",
        style: "visual",
      },
      {
        label: "B",
        text: "Bisa menceritakannya ulang dengan kata-katamu sendiri.",
        style: "auditori",
      },
      {
        label: "C",
        text: "Bisa menyelesaikan tugas atau soal yang memakai materi itu.",
        style: "kinestetik",
      },
    ],
  },
];

export const STYLE_PROFILES: Record<LearningStyle, StyleProfile> = {
  visual: {
    style: "visual",
    name: "Visual",
    short: "Belajar lewat gambar, warna, dan susunan yang terlihat.",
    description:
      "Kamu menyerap informasi paling cepat lewat gambar, warna, dan susunan yang terlihat. Peta konsep dan catatan bergambar biasanya lebih membantu daripada paragraf panjang.",
    tips: [
      "Ubah catatan menjadi peta konsep, tabel, atau garis waktu.",
      "Pakai dua warna saja: satu untuk istilah, satu untuk contoh.",
      "Cari video atau infografis untuk topik yang sulit dibayangkan.",
      "Sebelum ujian, gambar ulang materi dari ingatan lalu bandingkan dengan catatan.",
    ],
  },
  auditori: {
    style: "auditori",
    name: "Auditori",
    short: "Belajar lewat penjelasan lisan dan diskusi.",
    description:
      "Kamu lebih mudah paham saat mendengar penjelasan atau mengucapkan materi dengan suara sendiri. Diskusi dan rekaman sering kali lebih nempel daripada membaca diam-diam.",
    tips: [
      "Baca bagian penting dengan suara keras, lalu ulangi tanpa melihat catatan.",
      "Rekam ringkasan tiga menit dan dengarkan saat perjalanan.",
      "Jelaskan materi ke teman atau ke diri sendiri seolah sedang mengajar.",
      "Gunakan akronim atau irama untuk menghafal daftar yang panjang.",
    ],
  },
  kinestetik: {
    style: "kinestetik",
    name: "Kinestetik",
    short: "Belajar lewat praktik dan mencoba langsung.",
    description:
      "Kamu paham setelah mencoba langsung. Contoh soal, praktik, dan gerakan kecil saat belajar membantu materi bertahan lebih lama.",
    tips: [
      "Kerjakan contoh soal sebelum membaca teori yang panjang.",
      "Tulis ulang materi dengan tangan sambil berdiri atau berjalan pelan.",
      "Pakai benda nyata atau simulasi untuk konsep yang abstrak.",
      "Setelah membaca satu bagian, tutup buku dan tulis ulang dari ingatan.",
    ],
  },
};
