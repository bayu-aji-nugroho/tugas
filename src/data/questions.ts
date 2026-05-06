import { Question, LearningIdentity, LearningObjective } from "@/types";

export const LEARNING_IDENTITY: LearningIdentity = {
  grade: "3 SD",
  subject: "Bahasa Indonesia",
  topic: "Menemukan Informasi dan Pesan Moral dari Cerita Fiksi (Fabel)",
  duration: "2JP",
};

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    icon: "📺",
    text: 'Melalui tayangan media audio-visual "Kisah Itik Buruk Rupa", siswa mampu mengidentifikasi tokoh, latar, dan urutan peristiwa dalam dongeng dengan benar.',
  },
  {
    icon: "✍️",
    text: "Setelah kegiatan menyimak selesai, siswa mampu menjawab pertanyaan secara tepat berdasarkan informasi dari cerita yang diperdengarkan.",
  },
  {
    icon: "💡",
    text: 'Melalui pemahaman cerita, siswa mampu menyimpulkan pesan moral dari dongeng "Kisah Itik Buruk Rupa" dengan tepat.',
  },
];

// YouTube Video ID untuk "Kisah Itik Buruk Rupa"
// Ganti VIDEO_ID di bawah dengan ID video YouTube yang sesuai
export const YOUTUBE_VIDEO_ID = "cPPH7Udub_U";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Di manakah Ibu Itik menetaskan telur-telurnya?",
    options: [
      { key: "A", label: "Di tengah hutan" },
      { key: "B", label: "Di tepi danau" },
      { key: "C", label: "Di atas pohon" },
      { key: "D", label: "Di kandang peternakan" },
    ],
    answer: "B",
  },
  {
    id: 2,
    text: "Saat menetas, ada satu anak itik yang fisiknya berbeda dari saudara-saudaranya. Bagaimana ciri-ciri anak itik yang berbeda tersebut?",
    options: [
      { key: "A", label: "Berwarna kuning terang dan kecil" },
      { key: "B", label: "Berwarna cokelat dan memiliki ekor panjang" },
      { key: "C", label: "Berwarna abu-abu dan berbadan besar" },
      { key: "D", label: "Berwarna hitam dan bersuara paling keras" },
    ],
    answer: "C",
  },
  {
    id: 3,
    text: "Apa julukan yang diberikan oleh hewan-hewan lain dan saudara-saudaranya kepada itik berwarna abu-abu tersebut?",
    options: [
      { key: "A", label: "Si itik pemberani" },
      { key: "B", label: "Si itik buruk rupa" },
      { key: "C", label: "Si angsa kecil" },
      { key: "D", label: "Si itik yang aneh" },
    ],
    answer: "B",
  },
  {
    id: 4,
    text: "Karena merasa sedih selalu diejek, apa keputusan yang diambil oleh si itik buruk rupa?",
    options: [
      { key: "A", label: "Ia marah dan memusuhi saudara-saudaranya" },
      { key: "B", label: "Ia bersembunyi di bawah sayap ibu itik selamanya" },
      { key: "C", label: "Ia mengusir hewan-hewan lain dari danau" },
      { key: "D", label: "Ia memutuskan pergi untuk mencari teman baru yang mau menerimanya" },
    ],
    answer: "D",
  },
  {
    id: 5,
    text: "Hewan apa yang pertama kali ditemui oleh si itik buruk rupa dalam perjalanannya, tetapi malah menjauhinya?",
    options: [
      { key: "A", label: "Seekor Kucing" },
      { key: "B", label: "Seekor Anjing" },
      { key: "C", label: "Seekor Ayam" },
      { key: "D", label: "Seekor Angsa" },
    ],
    answer: "B",
  },
  {
    id: 6,
    text: "Saat kelelahan dan tertidur di depan sebuah rumah, ada dua hewan yang datang lalu mengusir si itik buruk rupa. Hewan apakah itu?",
    options: [
      { key: "A", label: "Kucing dan Ayam" },
      { key: "B", label: "Anjing dan Kucing" },
      { key: "C", label: "Kuda dan Sapi" },
      { key: "D", label: "Ayam dan Bebek" },
    ],
    answer: "A",
  },
  {
    id: 7,
    text: "Setelah musim berganti dan ia tumbuh semakin besar, hewan apa yang dilihatnya saat beristirahat di pinggir sungai?",
    options: [
      { key: "A", label: "Sekelompok anak itik yang sedang bermain" },
      { key: "B", label: "Serombongan angsa yang sangat cantik" },
      { key: "C", label: "Ikan-ikan yang melompat di air" },
      { key: "D", label: "Seekor elang yang terbang tinggi" },
    ],
    answer: "B",
  },
  {
    id: 8,
    text: "Saat si itik bercerita tentang kesedihannya, apa yang diminta oleh rombongan angsa tersebut kepadanya?",
    options: [
      { key: "A", label: "Memintanya untuk terbang setinggi mungkin" },
      { key: "B", label: "Memintanya untuk segera pergi dari sungai" },
      { key: "C", label: "Mengajaknya untuk turun ke sungai melihat pantulan dirinya" },
      { key: "D", label: "Mengajaknya untuk bernyanyi bersama" },
    ],
    answer: "C",
  },
  {
    id: 9,
    text: "Betapa terkejutnya si itik saat melihat pantulan dirinya di air sungai. Ternyata, ia telah berubah menjadi apa?",
    options: [
      { key: "A", label: "Seekor angsa putih yang sangat cantik" },
      { key: "B", label: "Seekor bebek jantan yang gagah" },
      { key: "C", label: "Seekor bangau putih yang tinggi" },
      { key: "D", label: "Seekor burung merak yang indah" },
    ],
    answer: "A",
  },
  {
    id: 10,
    text: "Apa pesan moral (pelajaran berharga) yang disampaikan pada akhir cerita ini?",
    options: [
      { key: "A", label: "Kita harus selalu lari jika ada yang mengejek kita" },
      { key: "B", label: "Jangan menilai dirimu lebih rendah, karena setiap orang punya kelebihan dan kekurangan" },
      { key: "C", label: "Jangan pernah berteman dengan hewan lain" },
      { key: "D", label: "Kita harus membalas perbuatan orang yang mengejek kita" },
    ],
    answer: "B",
  },
];
