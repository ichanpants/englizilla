import { useL } from "../i18n";
import { PRIVACY_UPDATED, waLink } from "../config";
import { PublicNav } from "../components/PublicNav";
import { Footer } from "../components/Footer";

// Tiap bagian: [judul [id,en], paragraf/daftar]. Daftar = array of [id,en].
const SECTIONS = [
  [["Siapa kami", "Who we are"], [
    ["Englizilla adalah lembaga kursus bahasa Inggris. Kebijakan ini menjelaskan data apa yang kami kumpulkan lewat situs englizilla.id, untuk apa, dan bagaimana kami menjaganya. Pengelolaannya mengacu pada UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.", "Englizilla is an English language course institution. This policy explains what data we collect through englizilla.id, why, and how we protect it. We handle it in line with Indonesia's Personal Data Protection Law (Law No. 27 of 2022)."],
  ]],
  [["Data yang kami kumpulkan", "Data we collect"], [
    ["Data akun: nama, email atau username, dan peran (siswa, orang tua, guru, admin). Kata sandi disimpan dalam bentuk terenkripsi (hash), sehingga tidak bisa dibaca siapa pun, termasuk kami.", "Account data: name, email or username, and role (student, parent, teacher, admin). Passwords are stored encrypted (hashed), so nobody can read them, including us."],
    ["Data belajar: level, hasil placement test, skor latihan dan tes, serta progres belajar.", "Learning data: level, placement test results, practice and test scores, and learning progress."],
    ["Data teknis dasar: pilihan bahasa dan sesi masuk, yang disimpan di browser agar kamu tetap masuk.", "Basic technical data: language choice and login session, stored in your browser so you stay signed in."],
    ["Placement test tanpa daftar tidak menyimpan hasilnya di server kami.", "The no-signup placement test does not store its results on our servers."],
    ["Saat ini kami tidak meminta data pembayaran, NIK, atau alamat rumah lewat situs ini.", "We currently do not ask for payment details, national ID numbers, or home addresses through this site."],
  ]],
  [["Untuk apa data dipakai", "How we use data"], [
    ["Membuat dan mengelola akun, menampilkan materi dan progres belajar, serta menempatkan murid di level yang sesuai.", "Creating and managing accounts, showing learning materials and progress, and placing students at the right level."],
    ["Membantu guru dan orang tua memantau perkembangan murid.", "Helping teachers and parents follow each student's progress."],
    ["Menyusun laporan lembaga, termasuk laporan kepada dinas pendidikan sesuai ketentuan perizinan, dalam bentuk yang diperlukan untuk pelaporan.", "Preparing institutional reports, including reports to the education office as required by our licence, in the form needed for reporting."],
    ["Kami tidak menjual data pribadi dan tidak memakainya untuk iklan.", "We do not sell personal data and do not use it for advertising."],
  ]],
  [["Data anak", "Children's data"], [
    ["Sebagian besar murid kami berusia di bawah 18 tahun. Akun dan data murid didaftarkan oleh atau atas persetujuan orang tua atau wali. Dengan mendaftar, orang tua atau wali menyatakan setuju data anaknya diolah untuk keperluan belajar sesuai kebijakan ini.", "Most of our students are under 18. Student accounts and data are registered by, or with the consent of, a parent or guardian. By signing up, the parent or guardian agrees that the child's data is processed for learning purposes under this policy."],
  ]],
  [["Siapa yang bisa melihat data", "Who can see the data"], [
    ["Murid melihat datanya sendiri. Orang tua melihat data anak yang terhubung ke akunnya. Guru dan admin Englizilla melihat data murid untuk keperluan mengajar dan pengelolaan. Pembatasan ini dijaga di level database, bukan hanya di tampilan situs.", "A student sees their own data. A parent sees the data of the child linked to their account. Englizilla teachers and admins see student data for teaching and administration. These limits are enforced at the database level, not just in the site's display."],
  ]],
  [["Penyedia layanan yang kami pakai", "Service providers we use"], [
    ["Supabase untuk database dan login, serta GitHub Pages untuk menayangkan situs. Font situs dimuat dari Google Fonts, sehingga Google dapat menerima alamat IP pengunjung. Server penyedia-penyedia ini bisa berada di luar Indonesia.", "Supabase for the database and sign-in, and GitHub Pages to host the site. The site's fonts are loaded from Google Fonts, so Google may receive visitors' IP addresses. These providers' servers may be located outside Indonesia."],
  ]],
  [["Penyimpanan di browser", "Browser storage"], [
    ["Kami memakai penyimpanan browser (bukan iklan atau pelacak) untuk menyimpan sesi masuk dan pilihan bahasa. Kami tidak memasang alat analitik atau pelacak iklan.", "We use browser storage (not advertising or tracking) to keep your session and language choice. We do not install analytics or advertising trackers."],
  ]],
  [["Berapa lama data disimpan", "How long we keep data"], [
    ["Selama akun aktif dan selama diperlukan untuk keperluan belajar serta pelaporan lembaga. Data dapat dihapus atas permintaan, kecuali yang wajib kami simpan menurut ketentuan yang berlaku.", "While the account is active and as long as needed for learning and institutional reporting. Data can be deleted on request, except what we must keep under applicable rules."],
  ]],
  [["Hak kamu", "Your rights"], [
    ["Kamu berhak meminta akses, memperbaiki, atau menghapus data, serta menarik persetujuan. Untuk murid di bawah umur, permintaan diajukan oleh orang tua atau wali. Hubungi admin lewat WhatsApp di bawah ini.", "You may ask to access, correct, or delete your data, and to withdraw consent. For minors, the request is made by a parent or guardian. Contact the admin on WhatsApp below."],
  ]],
  [["Perubahan kebijakan", "Changes to this policy"], [
    ["Kebijakan ini bisa diperbarui. Tanggal pembaruan terakhir tercantum di atas halaman ini.", "This policy may be updated. The date of the latest update is shown at the top of this page."],
  ]],
];

export function Privacy({ go }) {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <PublicNav go={go} active="privacy" />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-10 sm:py-14">
        <h1 className="font-display font-bold text-forest text-4xl">{t("Kebijakan Privasi", "Privacy Policy")}</h1>
        <p className="mt-2 font-bold text-ink/60">{t("Terakhir diperbarui:", "Last updated:")} {PRIVACY_UPDATED[L]}</p>
        <div className="mt-8 grid gap-8">
          {SECTIONS.map(([title, items], i) => (
            <section key={i}>
              <h2 className="font-display font-bold text-forest text-2xl">{i + 1}. {title[L]}</h2>
              <div className="mt-2 grid gap-2.5 font-semibold text-ink/85 leading-relaxed">
                {items.length === 1 ? <p>{items[0][L]}</p> : <ul className="grid gap-2.5 list-disc pl-5">{items.map((x, k) => <li key={k}>{x[L]}</li>)}</ul>}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-10 card p-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display font-semibold text-forest">{t("Ada pertanyaan soal data kamu?", "Questions about your data?")}</p>
          <a href={waLink(t("Halo admin Englizilla, saya ingin bertanya soal data pribadi.", "Hello Englizilla admin, I have a question about personal data."))} target="_blank" rel="noopener noreferrer" className="btn btn-orange btn-sm">{t("Hubungi admin lewat WhatsApp")}</a>
        </div>
      </main>
      <Footer go={go} onClass={() => go("home")} />
    </div>
  );
}
