import { useEffect, useState } from "react";
import { useL } from "../i18n";
import { supabase } from "../lib/supabase";
import { exportStudentsXlsx } from "../lib/exportData";
import { QuestionBank } from "./QuestionBank";
import { MaterialManager } from "./MaterialManager";
import { ProductManager } from "./ProductManager";
import { Icon } from "../components/ui/Icon";
import { Brand } from "../components/ui/Brand";
import { LangSwitch } from "../components/ui/LangSwitch";
import { Btn } from "../components/ui/Btn";

const ROLES = { student: ["Siswa", "Student"], parent: ["Orang tua", "Parent"], teacher: ["Guru", "Teacher"], admin: ["Admin", "Admin"] };

// Panel guru/admin. Sementara: daftar pengguna + ubah peran/level (khusus admin).
// Berikutnya: kelola bank soal dan materi.
export function Staff({ me, logout, goHome, toast }) {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  const isAdmin = me.role === "admin";
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [tab, setTab] = useState("users");

  const load = async () => {
    const { data, error } = await supabase.from("profiles").select("id, role, full_name, username, nis, level_n, approved, created_at").order("created_at", { ascending: false });
    if (error) setErr(true); else { setErr(false); setRows(data); }
  };
  useEffect(() => { load(); }, []);

  const rpc = async (fn, args, okMsg) => {
    const { error } = await supabase.rpc(fn, args);
    if (error) toast(t("Gagal menyimpan.", "Could not save."), "d"); else { toast(okMsg, "g"); load(); }
  };
  const doExport = async () => {
    setExporting(true);
    try { const n = await exportStudentsXlsx(lang); toast(t(`Data ${n} siswa diunduh.`, `Downloaded data for ${n} students.`), "g"); }
    catch (e) { toast(t("Gagal mengunduh data.", "Could not download the data."), "d"); }
    setExporting(false);
  };
  const resetPw = async (r) => {
    const pw = window.prompt(t(`Kata sandi baru untuk ${r.full_name || r.nis} (minimal 8 karakter). Sampaikan ke yang bersangkutan lewat jalur yang aman.`, `New password for ${r.full_name || r.nis} (at least 8 characters). Share it with them through a safe channel.`));
    if (pw === null) return;
    if (pw.length < 8) { toast(t("Kata sandi minimal 8 karakter.", "Password must be at least 8 characters."), "d"); return; }
    await rpc("admin_reset_password", { target: r.id, new_password: pw }, t("Kata sandi diatur ulang.", "Password reset."));
  };
  const linkParent = async (r) => {
    const em = window.prompt(t(`Email akun orang tua yang ditautkan ke ${r.full_name} (${r.nis}):`, `Email of the parent account to link to ${r.full_name} (${r.nis}):`));
    if (!em) return;
    const { error } = await supabase.rpc("admin_link_parent", { p_email: em, p_nis: r.nis });
    toast(error ? t("Gagal menautkan. Pastikan email orang tua sudah terdaftar sebagai akun orang tua.", "Could not link. Make sure the parent email is registered as a parent account.") : t("Orang tua tertaut ke siswa.", "Parent linked to the student."), error ? "d" : "g");
  };
  const approve = (r, ok) => rpc("admin_set_approved", { target: r.id, ok }, ok ? t(`${r.full_name} disetujui.`, `${r.full_name} approved.`) : t("Persetujuan dicabut.", "Approval revoked."));
  const reject = (r) => {
    if (!window.confirm(t(`Tolak dan hapus pendaftaran ${r.full_name} (${r.nis})? Ini tidak bisa dibatalkan.`, `Reject and delete the registration of ${r.full_name} (${r.nis})? This cannot be undone.`))) return;
    rpc("admin_reject_student", { target: r.id }, t("Pendaftaran ditolak.", "Registration rejected."));
  };
  const pending = (rows || []).filter((x) => x.role === "student" && x.approved === false);
  const count = (r) => (rows || []).filter((x) => x.role === r).length;

  return (
    <div className="min-h-screen bg-cream pb-12">
      <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur border-b-2 border-forest/10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <Brand onClick={goHome} />
          <div className="flex items-center gap-1.5 sm:gap-2">
            <LangSwitch />
            <Btn tone="white" size="sm" onClick={logout} aria-label={t("Keluar")}><Icon n="out" className="w-4 h-4" /><span className="hidden sm:inline">{t("Keluar")}</span></Btn>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">
        <section className="rounded-[2rem] bg-brand text-white p-5 sm:p-7 shadow-[0_6px_0_0_#0B6B3A] mb-6">
          <p className="font-display font-semibold text-white/90">{isAdmin ? "Admin" : t("Guru", "Teacher")}</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight">{t(`Halo, ${me.full_name || "tim Englizilla"}`, `Hello, ${me.full_name || "Englizilla team"}`)}</h1>
          <p className="mt-2 font-semibold text-white/90">{t("Panel pengelolaan pengguna, bank soal, materi, dan produk.", "Management panel for users, questions, materials, and products.")}</p>
        </section>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {Object.keys(ROLES).map((r) => (
            <div key={r} className="card p-4 text-center"><p className="font-display font-bold text-forest text-3xl">{rows ? count(r) : "–"}</p><p className="font-bold text-ink/70 text-sm">{ROLES[r][L]}</p></div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-4" role="tablist">
          {[["users", t("Pengguna", "Users")], ["bank", t("Bank Soal", "Question Bank")], ["materials", t("Materi", "Materials")], ...(isAdmin ? [["products", t("Produk", "Products")]] : [])].map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className="tab">{label}</button>
          ))}
        </div>

        {tab === "users" && isAdmin && pending.length > 0 && (
          <section className="card p-4 sm:p-5 mb-4 !border-orange/50 bg-[#FFF3EA]" aria-label={t("Menunggu persetujuan", "Pending approval")}>
            <h2 className="font-display font-bold text-forest text-xl">{t(`Menunggu persetujuan (${pending.length})`, `Pending approval (${pending.length})`)}</h2>
            <p className="text-sm font-bold text-ink/65">{t("Cocokkan nama dengan daftar siswa Englizilla, lalu setujui. Tolak kalau bukan siswa.", "Match the name with the Englizilla student list, then approve. Reject if not a student.")}</p>
            <ul className="mt-3 divide-y-2 divide-orange/20">
              {pending.map((r) => (
                <li key={r.id} className="py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="min-w-0 flex-1 basis-48"><p className="font-display font-semibold text-forest truncate">{r.full_name}</p><p className="text-sm font-bold text-ink/60">{r.nis} · {new Date(r.created_at).toLocaleDateString(lang === "en" ? "en-US" : "id-ID", { day: "numeric", month: "short", year: "numeric" })}</p></div>
                  <Btn tone="green" size="sm" onClick={() => approve(r, true)}><Icon n="check" className="w-4 h-4" sw={3.5} />{t("Setujui", "Approve")}</Btn>
                  <Btn tone="white" size="sm" onClick={() => reject(r)}>{t("Tolak", "Reject")}</Btn>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tab === "bank" && <QuestionBank toast={toast} />}
        {tab === "materials" && <MaterialManager toast={toast} />}
        {tab === "products" && isAdmin && <ProductManager toast={toast} />}

        {tab === "users" && <div className="card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h2 className="font-display font-bold text-forest text-xl">{t("Pengguna", "Users")}</h2>
            <Btn tone="orange" size="sm" onClick={doExport} disabled={exporting || !rows}><Icon n="chart" className="w-4 h-4" />{exporting ? t("Menyiapkan…", "Preparing…") : t("Unduh data siswa (Excel)", "Download student data (Excel)")}</Btn>
          </div>
          <p className="mb-3 text-sm font-bold text-ink/60">{t("File berisi data pribadi murid. Simpan dengan aman dan bagikan hanya untuk keperluan lembaga atau pelaporan.", "The file contains students' personal data. Store it safely and share it only for institutional or reporting purposes.")}</p>
          {err && <p className="font-extrabold text-[#B8470A]" role="alert">{t("Data pengguna tidak bisa dimuat.", "Could not load users.")}</p>}
          {!rows && !err && <p className="font-bold text-ink/60">{t("Memuat…", "Loading…")}</p>}
          {rows && (
            <ul className="divide-y-2 divide-forest/10">
              {rows.map((r) => (
                <li key={r.id} className="py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="min-w-0 flex-1 basis-48">
                    <p className="font-display font-semibold text-forest truncate">{r.full_name || r.username || t("(tanpa nama)", "(no name)")}</p>
                    <p className="text-sm font-bold text-ink/60 truncate">{r.nis || (r.username ? `@${r.username}` : ROLES[r.role]?.[L])}</p>
                  </div>
                  {isAdmin && r.id !== me.id ? (
                    <select aria-label={t("Peran", "Role")} value={r.role} onChange={(e) => rpc("admin_set_role", { target: r.id, new_role: e.target.value }, t("Peran diperbarui.", "Role updated."))} className="rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink">
                      {Object.keys(ROLES).map((k) => <option key={k} value={k}>{ROLES[k][L]}</option>)}
                    </select>
                  ) : <span className="chip rounded-full bg-mint border-2 border-forest/10 px-3 py-1 font-bold text-forest text-sm">{ROLES[r.role]?.[L]}</span>}
                  {r.role === "student" && r.approved === false && <span className="chip rounded-full bg-[#FFE8DC] border-2 border-orange/30 px-3 py-1 font-bold text-[#8A3A07] text-sm">{t("Menunggu", "Pending")}</span>}
                  {isAdmin && r.role === "student" && r.approved && <Btn tone="white" size="sm" onClick={() => approve(r, false)}>{t("Cabut", "Revoke")}</Btn>}
                  {isAdmin && r.role === "student" && r.nis && <Btn tone="white" size="sm" onClick={() => linkParent(r)}>{t("Tautkan ortu", "Link parent")}</Btn>}
                  {isAdmin && r.id !== me.id && <Btn tone="white" size="sm" onClick={() => resetPw(r)}>{t("Reset sandi", "Reset password")}</Btn>}
                  {r.role === "student" && (isAdmin
                    ? <select aria-label="Level" value={r.level_n} onChange={(e) => rpc("admin_set_level", { target: r.id, new_level: Number(e.target.value) }, t("Level diperbarui.", "Level updated."))} className="rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink">
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>Level {n}</option>)}
                      </select>
                    : <span className="font-bold text-ink/70 text-sm">Level {r.level_n}</span>)}
                </li>
              ))}
            </ul>
          )}
        </div>}
      </main>
    </div>
  );
}
