# Englizilla

Vite + React 18 + Tailwind 3. Konteks proyek dan keputusan klien ada di `HANDOFF.md`.

```
npm install
npm run dev      # http://localhost:5173
npm run build
npx eslint src   # cek referensi yang tidak terdefinisi
```

## Konfigurasi

Salin `.env.example` ke `.env.local` lalu isi `VITE_WA_NUMBER` (format 62..., tanpa +).
Dibaca di `src/config.js`. Selama belum diisi, tombol WhatsApp memakai nomor placeholder.

## Struktur `src/`

| Path | Isi |
|---|---|
| `App.jsx`, `main.jsx`, `storage.js` | Root, state utama, simpan ke localStorage (`englizilla-proto-v3`) |
| `config.js`, `assets.js`, `i18n.js` | Nomor WA, path gambar, konteks bahasa (`useL()` memberi `t(id, en)`) |
| `data/` | `questions`, `levels` (CEFR_LEVELS, STAGES), `classes`, `curriculum` (SKILLS, UNITS), `competition` (COMP, OTHERS), `initialState` |
| `pages/` | `Home`, `PlacementTest`, `Login`, `dashboard/` (`Dashboard`, `LearnTab`, `OlympiadTab`, `ParentSummary`, `Leaderboard`) |
| `components/` | `ClassModal`, `PublicNav`, `WaFloat`, `ui/` (`Btn`, `Bar`, `Ring`, `Modal`, `Toasts`, `Confetti`, `Icon`, `Brand`, `LangSwitch`) |
| `index.css` | Gaya tactile, animasi, dan layer Tailwind |

Gambar ada di `public/assets` (`logo-2d`, `mascot-3d`, `wordmark`, `lockup-white`, semua `.webp`).
