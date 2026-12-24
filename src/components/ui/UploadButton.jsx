import { useState } from "react";
import { useL } from "../../i18n";
import { uploadMedia, MAX_UPLOAD_MB } from "../../lib/upload";

export function UploadButton({ accept, folder, label, onDone }) {
  const { t } = useL();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true); setErr("");
    try { onDone(await uploadMedia(file, folder)); }
    catch (x) { setErr(x.message === "size" ? t(`File terlalu besar (maksimal ${MAX_UPLOAD_MB} MB).`, `File is too large (max ${MAX_UPLOAD_MB} MB).`) : t("Gagal mengunggah. Cek jenis file dan koneksi.", "Upload failed. Check the file type and your connection.")); }
    setBusy(false);
  };
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <label className={`btn btn-white btn-sm cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-forest ${busy ? "opacity-60 pointer-events-none" : ""}`}>
        {busy ? t("Mengunggah…", "Uploading…") : label}
        <input type="file" accept={accept} onChange={pick} className="sr-only" />
      </label>
      {err && <span className="text-sm font-extrabold text-[#B8470A]" role="alert">{err}</span>}
    </span>
  );
}
