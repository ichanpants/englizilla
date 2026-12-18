import { useL } from "../i18n";
import { waLink } from "../config";
import { Brand, Mascot3D } from "../components/ui/Brand";
import { LangSwitch } from "../components/ui/LangSwitch";
import { Btn } from "../components/ui/Btn";
import { Icon } from "../components/ui/Icon";

// Ditampilkan untuk siswa yang sudah registrasi tetapi belum disetujui admin.
export function Pending({ me, logout, goHome }) {
  const { t } = useL();
  return (
    <div className="min-h-screen bg-cream dots">
      <header className="bg-cream/90 border-b-2 border-forest/10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <Brand onClick={goHome} />
          <div className="flex items-center gap-2"><LangSwitch /><Btn tone="white" size="sm" onClick={logout}><Icon n="out" className="w-4 h-4" /><span className="hidden sm:inline">{t("Keluar", "Sign out")}</span></Btn></div>
        </div>
      </header>
      <main className="max-w-md mx-auto px-4 py-10">
        <div className="card p-6 sm:p-8 text-center">
          <Mascot3D className="w-28 h-28 mx-auto" />
          <h1 className="font-display font-bold text-forest text-3xl mt-1">{t("Menunggu persetujuan admin", "Waiting for admin approval")}</h1>
          <p className="font-semibold text-ink/75 mt-2">{t("Registrasimu sudah kami terima. Admin akan mencocokkan datamu dengan daftar siswa Englizilla, lalu menyetujuinya. Setelah itu kamu bisa mulai belajar.", "We received your registration. The admin will match your details with the Englizilla student list and approve it. After that you can start learning.")}</p>
          <p className="mt-4 text-sm font-extrabold uppercase tracking-wider text-forest/60">{t("Nomor Induk Siswa", "Student ID")}</p>
          <p className="inline-block rounded-2xl bg-mint border-2 border-forest/15 px-6 py-2 font-display font-bold text-forest text-4xl tracking-wider">{me.nis}</p>
          <p className="mt-1 font-bold text-ink/70">{me.full_name}</p>
          <a href={waLink(t(`Halo admin Englizilla, saya ${me.full_name} (${me.nis}) sudah registrasi dan menunggu persetujuan.`, `Hello Englizilla admin, I am ${me.full_name} (${me.nis}). I have registered and am waiting for approval.`))} target="_blank" rel="noopener noreferrer" className="btn btn-orange w-full mt-6"><Icon n="chat" className="w-5 h-5" />{t("Tanya admin lewat WhatsApp", "Ask the admin on WhatsApp")}</a>
          <p className="mt-3 text-sm font-bold text-ink/60">{t("Muat ulang halaman ini setelah admin menyetujui.", "Reload this page once the admin approves.")}</p>
        </div>
      </main>
    </div>
  );
}
