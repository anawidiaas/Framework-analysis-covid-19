import { useState } from "react";

const data = [
  {
    negara: "Vietnam",
    flag: "🇻🇳",
    historis: { skor: 4, label: "Kuat", sub: "Organik" },
    ketimpangan: { skor: 4, label: "Rendah", sub: "Gini ~35" },
    strukturKerja: { skor: 4, label: "Formal", sub: "Dominan" },
    infrastruktur: { skor: 3, label: "Menengah", sub: "Sistem komunitas" },
    healthSpending: { skor: 2, label: "Rendah", sub: "~$171/kapita (2019)" },
    sars: { kena: true, label: "Ya", sub: "2003 — 1st bebas SARS" },
    nakes: { skor: 3, label: "Menengah", sub: "~8 per 1.000 pddk" },
    bedRatio: { skor: 3, label: "Menengah", sub: "~2.6 per 1.000 pddk" },
    covid: { skor: 5, label: "Sangat Baik" },
    catatan: "Berhasil bukan karena spending tinggi — tapi karena modal sosial komunitas organik. tổ dân phố jadi tulang punggung tracing. Bed ratio tidak tinggi, tapi tidak pernah kewalahan karena transmisi terkendali sejak awal.",
  },
  {
    negara: "Korea Selatan",
    flag: "🇰🇷",
    historis: { skor: 5, label: "Kuat", sub: "Organik" },
    ketimpangan: { skor: 3, label: "Menengah", sub: "Gini ~31" },
    strukturKerja: { skor: 4, label: "Formal", sub: "Dominan" },
    infrastruktur: { skor: 4, label: "Kuat", sub: "Universal coverage" },
    healthSpending: { skor: 4, label: "Tinggi", sub: "~$3.405/kapita (2019)" },
    sars: { kena: true, label: "Ya", sub: "2003 — traumatik" },
    nakes: { skor: 5, label: "Sangat Tinggi", sub: "~23 per 1.000 pddk" },
    bedRatio: { skor: 5, label: "Tertinggi OECD", sub: "~12.4 per 1.000 pddk" },
    covid: { skor: 5, label: "Sangat Baik" },
    catatan: "SARS 2003 mempermalukan Korea — CDC diperkuat drastis pasca itu. Bed ratio tertinggi di OECD + drive-thru testing masif = kapasitas absorpsi kasus yang luar biasa. Civic memory Gwangju + organisasi sipil matang.",
  },
  {
    negara: "Taiwan",
    flag: "🇹🇼",
    historis: { skor: 4, label: "Kuat", sub: "Organik" },
    ketimpangan: { skor: 4, label: "Rendah", sub: "Gini ~34" },
    strukturKerja: { skor: 4, label: "Formal", sub: "Dominan" },
    infrastruktur: { skor: 5, label: "Sangat Kuat", sub: "NHI universal" },
    healthSpending: { skor: 4, label: "Tinggi", sub: "~$1.810/kapita (2019)" },
    sars: { kena: true, label: "Ya", sub: "2003 — 73 meninggal" },
    nakes: { skor: 5, label: "Sangat Tinggi", sub: "~21 per 1.000 pddk" },
    bedRatio: { skor: 5, label: "Sangat Tinggi", sub: "~7.0 per 1.000 pddk" },
    covid: { skor: 5, label: "Sangat Baik" },
    catatan: "NHI terintegrasi dengan data perjalanan real-time — kartu NHI langsung terhubung riwayat perjalanan saat COVID. SARS trauma menghasilkan SOP yang langsung diaktifkan tanpa debat. Bed ratio tinggi + kapasitas ICU memadai.",
  },
  {
    negara: "Jepang",
    flag: "🇯🇵",
    historis: { skor: 4, label: "Kuat", sub: "Konformitas tinggi" },
    ketimpangan: { skor: 4, label: "Rendah", sub: "Gini ~32" },
    strukturKerja: { skor: 4, label: "Formal", sub: "Dominan" },
    infrastruktur: { skor: 5, label: "Sangat Kuat", sub: "Universal" },
    healthSpending: { skor: 5, label: "Sangat Tinggi", sub: "~$4.360/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "0 kasus SARS 2003" },
    nakes: { skor: 5, label: "Sangat Tinggi", sub: "~25 per 1.000 pddk" },
    bedRatio: { skor: 5, label: "Tertinggi Dunia", sub: "~13.1 per 1.000 pddk" },
    covid: { skor: 4, label: "Baik" },
    catatan: "Bed ratio tertinggi di dunia tapi paradoks: banyak bed di rumah sakit kecil yang tidak siap COVID, bukan ICU. Tidak kena SARS tapi berhasil karena norma masker + konformitas sosial. Vaksinasi awal lambat karena birokrasi — spending tinggi tidak cukup tanpa kelincahan.",
  },
  {
    negara: "Jerman",
    flag: "🇩🇪",
    historis: { skor: 3, label: "Menengah", sub: "Post-reunifikasi" },
    ketimpangan: { skor: 4, label: "Rendah", sub: "Gini ~31" },
    strukturKerja: { skor: 5, label: "Formal", sub: "Sangat kuat" },
    infrastruktur: { skor: 5, label: "Sangat Kuat", sub: "Universal" },
    healthSpending: { skor: 5, label: "Sangat Tinggi", sub: "~$6.731/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 5, label: "Sangat Tinggi", sub: "~44 per 1.000 pddk" },
    bedRatio: { skor: 5, label: "Sangat Tinggi", sub: "~8.0 per 1.000 pddk" },
    covid: { skor: 4, label: "Baik" },
    catatan: "Merkel (latar sains) komunikasi transparan dan berbasis data. Kurzarbeit (subsidi kerja pendek) memungkinkan pekerja isolasi tanpa kehilangan pendapatan. Bed ratio + kapasitas ICU tinggi memungkinkan absorpsi gelombang pertama tanpa kolaps.",
  },
  {
    negara: "New Zealand",
    flag: "🇳🇿",
    historis: { skor: 3, label: "Menengah", sub: "Post-colonial" },
    ketimpangan: { skor: 3, label: "Menengah", sub: "Gini ~33" },
    strukturKerja: { skor: 4, label: "Formal", sub: "Dominan" },
    infrastruktur: { skor: 4, label: "Kuat", sub: "Universal" },
    healthSpending: { skor: 4, label: "Tinggi", sub: "~$4.028/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 4, label: "Tinggi", sub: "~32 per 1.000 pddk" },
    bedRatio: { skor: 3, label: "Menengah", sub: "~2.6 per 1.000 pddk" },
    covid: { skor: 4, label: "Baik" },
    catatan: "Ardern 'team of 5 million' — kepemimpinan moral kompensasi historis kolektif yang tidak sekuat Asia Timur. Bed ratio tidak tinggi tapi tidak pernah kewalahan karena eliminasi strategi berhasil di fase awal. Membuktikan komunikasi bermoral bisa jadi pengganti civic memory.",
  },
  {
    negara: "Kuba",
    flag: "🇨🇺",
    historis: { skor: 3, label: "Kuat→Retak", sub: "Generasi tua kuat" },
    ketimpangan: { skor: 4, label: "Rendah", sub: "Gini ~38" },
    strukturKerja: { skor: 5, label: "Formal", sub: "Dominan negara" },
    infrastruktur: { skor: 5, label: "Sangat Kuat", sub: "Médico de familia" },
    healthSpending: { skor: 2, label: "Rendah Absolut", sub: "~$971/kapita (merata)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 5, label: "Tertinggi Dunia", sub: "~84 per 1.000 pddk" },
    bedRatio: { skor: 4, label: "Tinggi", sub: "~5.3 per 1.000 pddk" },
    covid: { skor: 4, label: "Baik" },
    catatan: "Anomali terbesar: spending rendah tapi nakes tertinggi dunia + bed ratio tinggi. Médico de familia = dokter tinggal di komunitas yang dilayani, bukan di RS besar. Kembangkan 5 vaksin sendiri meski diembargo 60 tahun. Distribusi > total spending.",
  },
  {
    negara: "Singapura",
    flag: "🇸🇬",
    historis: { skor: 2, label: "Dikonstruksi", sub: "Top-down" },
    ketimpangan: { skor: 2, label: "Tinggi (dual)", sub: "Gini ~45 pre-transfer" },
    strukturKerja: { skor: 2, label: "Dual", sub: "Formal utk warga, informal utk migran" },
    infrastruktur: { skor: 2, label: "Dual", sub: "Kuat utk warga, lemah utk migran" },
    healthSpending: { skor: 4, label: "Tinggi", sub: "~$2.835/kapita (2019)" },
    sars: { kena: true, label: "Ya", sub: "2003 — 33 meninggal" },
    nakes: { skor: 4, label: "Tinggi", sub: "~23 per 1.000 pddk" },
    bedRatio: { skor: 3, label: "Menengah", sub: "~2.5 per 1.000 pddk" },
    covid: { skor: 3, label: "Campuran" },
    catatan: "Paradoks terbesar: spending tinggi + nakes tinggi + kena SARS, tapi gagal di dormitori migran. Bed ratio tidak tinggi untuk negara sekaya ini. 300.000 pekerja migran yang dieksklusi dari kontrak sosial jadi titik lemah sistemik — framework harus berlaku untuk SELURUH populasi.",
  },
  {
    negara: "China",
    flag: "🇨🇳",
    historis: { skor: 2, label: "Dikonstruksi", sub: "Propaganda negara" },
    ketimpangan: { skor: 2, label: "Menengah-Tinggi", sub: "Gini ~38-46" },
    strukturKerja: { skor: 2, label: "Campuran", sub: "Informal besar" },
    infrastruktur: { skor: 3, label: "Menengah", sub: "Variatif kota-desa" },
    healthSpending: { skor: 3, label: "Menengah", sub: "~$535/kapita (2019)" },
    sars: { kena: true, label: "Ya", sub: "Episentrum awal" },
    nakes: { skor: 3, label: "Menengah", sub: "~20 per 1.000 pddk" },
    bedRatio: { skor: 4, label: "Tinggi", sub: "~4.3 per 1.000 pddk" },
    covid: { skor: 3, label: "Campuran" },
    catatan: "Li Wenliang ditangkap saat peringatkan COVID — informasi buruk tidak mengalir ke atas. Bed ratio cukup tinggi tapi Wuhan tetap kolaps di awal karena kecepatan transmisi dan keterlambatan respons. Paradoks otoritarianisme: mobilisasi cepat tapi early warning tersumbat.",
  },
  {
    negara: "UK",
    flag: "🇬🇧",
    historis: { skor: 2, label: "Terfragmentasi", sub: "Post-Brexit" },
    ketimpangan: { skor: 2, label: "Menengah-Tinggi", sub: "Gini ~35" },
    strukturKerja: { skor: 2, label: "Gig Besar", sub: "Uber, Deliveroo, dll" },
    infrastruktur: { skor: 3, label: "Menengah", sub: "NHS underfunded" },
    healthSpending: { skor: 4, label: "Tinggi", sub: "~$4.653/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 4, label: "Tinggi", sub: "~29 per 1.000 pddk" },
    bedRatio: { skor: 2, label: "Rendah", sub: "~2.5 per 1.000 pddk" },
    covid: { skor: 2, label: "Buruk" },
    catatan: "Ironi ganda: spending tinggi + nakes banyak tapi bed ratio terendah di antara negara maju Eropa (dekade underfunding NHS). Partygate bunuh legitimasi moral. Gig economy = jutaan tidak bisa isolasi. Brexit hancurkan kepercayaan publik sebelum pandemi dimulai.",
  },
  {
    negara: "Amerika Serikat",
    flag: "🇺🇸",
    historis: { skor: 1, label: "Sangat Terfragmentasi", sub: "Polarisasi ekstrem" },
    ketimpangan: { skor: 1, label: "Sangat Tinggi", sub: "Gini ~41" },
    strukturKerja: { skor: 1, label: "Gig Masif", sub: "Tanpa jaminan" },
    infrastruktur: { skor: 1, label: "Tidak Universal", sub: "Tergantung asuransi" },
    healthSpending: { skor: 5, label: "Tertinggi Dunia", sub: "~$11.072/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 4, label: "Tinggi", sub: "~26 per 1.000 pddk" },
    bedRatio: { skor: 2, label: "Rendah", sub: "~2.8 per 1.000 pddk" },
    covid: { skor: 1, label: "Sangat Buruk" },
    catatan: "Spending $11.072/kapita (tertinggi dunia) tapi bed ratio rendah — karena sistem kesehatan AS dirancang untuk profit, bukan kapasitas cadangan. Polarisasi ekstrem membuat masker jadi simbol identitas kultural. 1 juta+ kematian. Bukti paling definitif: uang bukan variabel utama.",
  },
  {
    negara: "Brasil",
    flag: "🇧🇷",
    historis: { skor: 1, label: "Lemah", sub: "Terfragmentasi" },
    ketimpangan: { skor: 1, label: "Sangat Tinggi", sub: "Gini ~53" },
    strukturKerja: { skor: 1, label: "Informal Masif", sub: ">40% informal" },
    infrastruktur: { skor: 2, label: "Lemah-Menengah", sub: "SUS underfunded" },
    healthSpending: { skor: 2, label: "Menengah-Rendah", sub: "~$858/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 2, label: "Menengah-Rendah", sub: "~23 per 1.000 pddk (timpang)" },
    bedRatio: { skor: 3, label: "Menengah", sub: "~2.1 per 1.000 pddk" },
    covid: { skor: 1, label: "Sangat Buruk" },
    catatan: "Bolsonaro aktif merusak respons — sebut COVID 'gripezinha', promosi obat tidak terbukti. Favela: kepadatan ekstrem membuat social distancing tidak mungkin secara fisik. Bed ratio menengah tapi terdistribusi sangat timpang antara kota kaya dan miskin.",
  },
  {
    negara: "India",
    flag: "🇮🇳",
    historis: { skor: 1, label: "Sangat Terfragmentasi", sub: "Kasta + agama + etnis" },
    ketimpangan: { skor: 1, label: "Sangat Tinggi", sub: "Gini ~35 (undercount)" },
    strukturKerja: { skor: 1, label: "Informal Masif", sub: ">80% informal" },
    infrastruktur: { skor: 1, label: "Sangat Timpang", sub: "Kota vs desa ekstrem" },
    healthSpending: { skor: 1, label: "Sangat Rendah", sub: "~$73/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 1, label: "Sangat Rendah", sub: "~5 per 1.000 pddk" },
    bedRatio: { skor: 1, label: "Sangat Rendah", sub: "~0.5 per 1.000 pddk" },
    covid: { skor: 1, label: "Sangat Buruk" },
    catatan: "Delta 2021: oksigen habis, RS kolaps total, kremasi di jalan. Bed ratio 0.5 per 1.000 = salah satu terendah di dunia untuk negara sebesar India. Lockdown tanpa jaring pengaman = jutaan pekerja migran jalan kaki ratusan km. Identitas kasta cegah solidaritas horizontal.",
  },
  {
    negara: "Indonesia",
    flag: "🇮🇩",
    historis: { skor: 1, label: "Lemah", sub: "Trauma tak terselesaikan" },
    ketimpangan: { skor: 2, label: "Tinggi", sub: "Gini ~38" },
    strukturKerja: { skor: 1, label: "Informal Masif", sub: ">55% informal" },
    infrastruktur: { skor: 2, label: "Lemah", sub: "Puskesmas underfunded" },
    healthSpending: { skor: 2, label: "Rendah", sub: "~$115/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 1, label: "Rendah", sub: "~0.4 dokter per 1.000 pddk" },
    bedRatio: { skor: 2, label: "Rendah", sub: "~1.0 per 1.000 pddk" },
    covid: { skor: 2, label: "Buruk" },
    catatan: "Bed ratio 1.0 per 1.000 — RS Jakarta kolaps saat Delta Juli 2021, pasien meninggal di IGD karena tidak ada tempat. Modal sosial vertikal tidak berfungsi dalam krisis horizontal. Nakes dan bed terkonsentrasi di Jawa, luar Jawa sangat kekurangan.",
  },
  {
    negara: "Filipina",
    flag: "🇵🇭",
    historis: { skor: 1, label: "Lemah", sub: "Fragmentasi tinggi" },
    ketimpangan: { skor: 1, label: "Tinggi", sub: "Gini ~42" },
    strukturKerja: { skor: 1, label: "Informal Masif", sub: "OFW dependent" },
    infrastruktur: { skor: 1, label: "Lemah", sub: "Tidak merata" },
    healthSpending: { skor: 1, label: "Rendah", sub: "~$160/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 2, label: "Rendah", sub: "~6 per 1.000 pddk" },
    bedRatio: { skor: 2, label: "Rendah", sub: "~1.0 per 1.000 pddk" },
    covid: { skor: 1, label: "Sangat Buruk" },
    catatan: "Ironi terbesar: eksportir nakes terbesar di dunia tapi kekurangan nakes di dalam negeri. Bed ratio rendah + RS Manila kolaps saat Delta. Duterte respons militeristik tanpa fondasi sosial. OFW remitansi berhenti = ekonomi informal kolaps seketika.",
  },
  {
    negara: "Afrika Selatan",
    flag: "🇿🇦",
    historis: { skor: 1, label: "Terfragmentasi", sub: "Warisan apartheid" },
    ketimpangan: { skor: 1, label: "Tertinggi Dunia", sub: "Gini ~63" },
    strukturKerja: { skor: 1, label: "Informal Masif", sub: "Pengangguran >30%" },
    infrastruktur: { skor: 1, label: "Timpang Ekstrem", sub: "Dua sistem paralel" },
    healthSpending: { skor: 2, label: "Menengah-Rendah", sub: "~$499/kapita (2019)" },
    sars: { kena: false, label: "Tidak", sub: "Tidak terdampak" },
    nakes: { skor: 2, label: "Timpang", sub: "~9 per 1.000 pddk (kota vs township)" },
    bedRatio: { skor: 2, label: "Rendah & Timpang", sub: "~2.3 per 1.000 pddk" },
    covid: { skor: 2, label: "Buruk" },
    catatan: "Apartheid mewariskan segregasi spasial: social distancing tidak mungkin di township padat. Dua sistem kesehatan — privat untuk kaya (bed lebih dari cukup) vs publik untuk mayoritas (kolaps). Bed ratio rata-rata menyembunyikan ketimpangan ekstrem ini. Varian Beta & Omicron pertama terdeteksi di sini.",
  },
];

const COLS = [
  { key: "historis", label: "Historis Kolektif" },
  { key: "ketimpangan", label: "Ketimpangan" },
  { key: "strukturKerja", label: "Struktur Kerja" },
  { key: "infrastruktur", label: "Infra. Primer" },
  { key: "healthSpending", label: "Health Spending" },
  { key: "sars", label: "Kena SARS?" },
  { key: "nakes", label: "Jumlah Nakes" },
  { key: "bedRatio", label: "Bed Ratio" },
  { key: "covid", label: "COVID Outcome" },
];

const skorBg = (skor) => {
  if (skor >= 5) return { bg: "#dcfce7", text: "#14532d", border: "#86efac" };
  if (skor >= 4) return { bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" };
  if (skor >= 3) return { bg: "#fef9c3", text: "#713f12", border: "#fde047" };
  if (skor >= 2) return { bg: "#fee2e2", text: "#7f1d1d", border: "#fca5a5" };
  return { bg: "#fecaca", text: "#450a0a", border: "#f87171" };
};

const covidBg = (skor) => {
  if (skor >= 5) return { bg: "#bbf7d0", text: "#14532d", dot: "#16a34a" };
  if (skor >= 4) return { bg: "#d1fae5", text: "#065f46", dot: "#22c55e" };
  if (skor >= 3) return { bg: "#fef08a", text: "#713f12", dot: "#ca8a04" };
  if (skor >= 2) return { bg: "#fecaca", text: "#7f1d1d", dot: "#dc2626" };
  return { bg: "#fca5a5", text: "#450a0a", dot: "#b91c1c" };
};

const ScoreCell = ({ d }) => {
  const c = skorBg(d.skor);
  return (
    <div style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: 6, padding: "5px 10px", minWidth: 110 }}>
      <div style={{ color: c.text, fontSize: 11, fontWeight: 700 }}>{d.label}</div>
      <div style={{ color: c.text, fontSize: 10, opacity: 0.7, marginTop: 1 }}>{d.sub}</div>
    </div>
  );
};

const SarsCell = ({ d }) => (
  <div style={{
    background: d.kena ? "#dbeafe" : "#f8fafc",
    border: `1px solid ${d.kena ? "#93c5fd" : "#e2e8f0"}`,
    borderRadius: 6, padding: "5px 10px", minWidth: 110,
  }}>
    <div style={{ color: d.kena ? "#1e40af" : "#64748b", fontSize: 11, fontWeight: 700 }}>
      {d.kena ? "✓ " : "— "}{d.label}
    </div>
    <div style={{ color: d.kena ? "#1e40af" : "#94a3b8", fontSize: 10, opacity: 0.8, marginTop: 1 }}>{d.sub}</div>
  </div>
);

const CovidCell = ({ d }) => {
  const c = covidBg(d.skor);
  return (
    <div style={{
      background: c.bg, border: `1px solid ${c.dot}60`,
      borderRadius: 6, padding: "5px 12px",
      display: "flex", alignItems: "center", gap: 7, minWidth: 120,
    }}>
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.dot, flexShrink: 0 }} />
      <span style={{ color: c.text, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>{d.label}</span>
    </div>
  );
};

export default function App() {
  const [expanded, setExpanded] = useState(null);
  const [sortBy, setSortBy] = useState("covid");
  const [sortDir, setSortDir] = useState("desc");

  const handleSort = (key) => {
    if (sortBy === key) setSortDir(d => d === "desc" ? "asc" : "desc");
    else { setSortBy(key); setSortDir("desc"); }
  };

  const getSkor = (row, key) => {
    if (key === "sars") return row.sars.kena ? 1 : 0;
    return row[key]?.skor ?? 0;
  };

  const sorted = [...data].sort((a, b) => {
    const diff = getSkor(b, sortBy) - getSkor(a, sortBy);
    return sortDir === "desc" ? diff : -diff;
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8fafc",
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      padding: "36px 24px",
      color: "#1e293b",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        .row-main { transition: background 0.1s; cursor: pointer; }
        .row-main:hover td { background: #f1f5f9 !important; }
        .sort-th { cursor: pointer; user-select: none; transition: color 0.1s; }
        .sort-th:hover { color: #4f46e5 !important; }
      `}</style>

      <div style={{ maxWidth: 1700, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#6366f1", fontWeight: 600, marginBottom: 6, textTransform: "uppercase" }}>
            Framework Analisis Kesehatan Publik
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(22px, 3vw, 36px)",
            fontWeight: 700, margin: "0 0 8px 0", color: "#0f172a", lineHeight: 1.25,
          }}>
            Mengapa Negara Berhasil atau Gagal<br />
            <span style={{ color: "#4f46e5" }}>Menangani COVID-19</span>
          </h1>
          <p style={{ color: "#64748b", fontSize: 13, margin: 0, lineHeight: 1.7, maxWidth: 600 }}>
            Spending tertinggi di dunia tidak menjamin keberhasilan. Klik header kolom untuk mengurutkan. Klik baris untuk baca analisis.
          </p>
        </div>

        {/* Legend */}
        <div style={{
          display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 18,
          padding: "10px 16px", background: "#fff", borderRadius: 8,
          border: "1px solid #e2e8f0", alignItems: "center",
        }}>
          <span style={{ fontSize: 11, color: "#94a3b8", letterSpacing: 1, fontWeight: 600 }}>SKALA:</span>
          {[
            { skor: 5, label: "Sangat Kuat/Baik" },
            { skor: 4, label: "Kuat/Baik" },
            { skor: 3, label: "Menengah" },
            { skor: 2, label: "Lemah/Buruk" },
            { skor: 1, label: "Sangat Lemah/Buruk" },
          ].map(item => {
            const c = skorBg(item.skor);
            return (
              <div key={item.skor} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 11, height: 11, borderRadius: 3, background: c.bg, border: `1px solid ${c.border}` }} />
                <span style={{ fontSize: 11, color: "#64748b" }}>{item.label}</span>
              </div>
            );
          })}
          <div style={{ width: 1, height: 14, background: "#e2e8f0" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 11, height: 11, borderRadius: 3, background: "#dbeafe", border: "1px solid #93c5fd" }} />
            <span style={{ fontSize: 11, color: "#64748b" }}>Pernah kena SARS 2003</span>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto", background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                <th style={{
                  padding: "12px 16px", textAlign: "left", fontSize: 11,
                  letterSpacing: 1, color: "#64748b", fontWeight: 600,
                  whiteSpace: "nowrap", position: "sticky", left: 0,
                  background: "#f8fafc", zIndex: 2, minWidth: 140,
                  borderRight: "1px solid #e2e8f0",
                }}>
                  NEGARA
                </th>
                {COLS.map(col => (
                  <th key={col.key} className="sort-th" onClick={() => handleSort(col.key)}
                    style={{
                      padding: "12px 10px", textAlign: "left", fontSize: 11,
                      letterSpacing: 0.8, whiteSpace: "nowrap", minWidth: 125,
                      color: sortBy === col.key ? "#4f46e5" : "#64748b",
                      fontWeight: sortBy === col.key ? 700 : 600,
                      borderBottom: sortBy === col.key ? "2px solid #4f46e5" : "none",
                    }}>
                    {col.label} {sortBy === col.key ? (sortDir === "desc" ? "↓" : "↑") : "⇅"}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((row, i) => (
                <>
                  <tr
                    key={row.negara}
                    className="row-main"
                    onClick={() => setExpanded(expanded === row.negara ? null : row.negara)}
                    style={{ borderBottom: "1px solid #f1f5f9" }}
                  >
                    <td style={{
                      padding: "10px 16px",
                      position: "sticky", left: 0, zIndex: 1,
                      background: expanded === row.negara ? "#f1f5f9" : i % 2 === 0 ? "#fff" : "#fafafa",
                      borderRight: "1px solid #f1f5f9",
                      borderLeft: `3px solid ${covidBg(row.covid.skor).dot}`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 20 }}>{row.flag}</span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", whiteSpace: "nowrap" }}>{row.negara}</span>
                        <span style={{ color: "#cbd5e1", fontSize: 10 }}>{expanded === row.negara ? "▲" : "▼"}</span>
                      </div>
                    </td>
                    {["historis","ketimpangan","strukturKerja","infrastruktur","healthSpending"].map(k => (
                      <td key={k} style={{ padding: "10px 10px", background: expanded === row.negara ? "#f8fafc" : i % 2 === 0 ? "#fff" : "#fafafa" }}>
                        <ScoreCell d={row[k]} />
                      </td>
                    ))}
                    <td style={{ padding: "10px 10px", background: expanded === row.negara ? "#f8fafc" : i % 2 === 0 ? "#fff" : "#fafafa" }}>
                      <SarsCell d={row.sars} />
                    </td>
                    {["nakes","bedRatio"].map(k => (
                      <td key={k} style={{ padding: "10px 10px", background: expanded === row.negara ? "#f8fafc" : i % 2 === 0 ? "#fff" : "#fafafa" }}>
                        <ScoreCell d={row[k]} />
                      </td>
                    ))}
                    <td style={{ padding: "10px 10px", background: expanded === row.negara ? "#f8fafc" : i % 2 === 0 ? "#fff" : "#fafafa" }}>
                      <CovidCell d={row.covid} />
                    </td>
                  </tr>
                  {expanded === row.negara && (
                    <tr key={`${row.negara}-exp`}>
                      <td colSpan={10} style={{ padding: "0 16px 14px 16px", background: "#f8fafc" }}>
                        <div style={{
                          padding: "12px 18px",
                          background: "#fff",
                          border: "1px solid #e2e8f0",
                          borderLeft: `4px solid ${covidBg(row.covid.skor).dot}`,
                          borderRadius: "0 8px 8px 0",
                          fontSize: 13, color: "#475569", lineHeight: 1.75,
                        }}>
                          <span style={{ color: "#4f46e5", fontWeight: 700, fontSize: 10, letterSpacing: 1.5, marginRight: 10 }}>ANALISIS</span>
                          {row.catatan}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>

        {/* Insight cards */}
        <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {[
            {
              icon: "💰",
              title: "Spending ≠ Outcome",
              desc: "AS: $11.072/kapita, COVID sangat buruk. Kuba: $971/kapita, COVID baik. India: $73/kapita, COVID sangat buruk — tapi karena semua variabel lemah, bukan hanya spending.",
              color: "#4f46e5",
            },
            {
              icon: "🛏️",
              title: "Bed Ratio: Perlu Tapi Tidak Cukup",
              desc: "Jepang punya bed ratio tertinggi dunia (13.1) tapi banyak bed di RS kecil tidak siap COVID. AS punya spending tertinggi tapi bed ratio rendah — sistem dirancang untuk profit, bukan kapasitas cadangan.",
              color: "#0891b2",
            },
            {
              icon: "🦠",
              title: "SARS: Proxy, Bukan Penyebab",
              desc: "Singapura kena SARS tapi gagal di dormitori migran. Jerman & NZ tidak kena SARS tapi berhasil. SARS hanya mengungkap kapasitas institusional yang sudah ada sebelumnya.",
              color: "#059669",
            },
            {
              icon: "⚖️",
              title: "Distribusi > Total",
              desc: "Kuba: nakes tertinggi dunia + merata sampai blok = berhasil. AfSel: nakes dan bed ada tapi dua sistem terpisah = gagal. Brasil: nakes cukup tapi terkonsentrasi di kota kaya = gagal.",
              color: "#d97706",
            },
          ].map(item => (
            <div key={item.title} style={{
              background: "#fff", border: "1px solid #e2e8f0",
              borderTop: `3px solid ${item.color}`, borderRadius: 10, padding: "14px 16px",
            }}>
              <div style={{ fontSize: 18, marginBottom: 5 }}>{item.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 5 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.65 }}>{item.desc}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, fontSize: 11, color: "#94a3b8", textAlign: "center" }}>
          Data: World Bank 2019 (health spending & Gini), WHO Health Workforce (nakes), OECD/WHO (bed ratio per 1.000 penduduk). Klik baris untuk analisis. Klik header untuk mengurutkan.
        </div>
      </div>
    </div>
  );
}
