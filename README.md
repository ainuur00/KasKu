# KasKu — Paket frontend Vercel (tanpa Environment Variables)

Paket ini sengaja **tidak menyertakan `code.gs`**. Isi paket siap disalin ke root repository GitHub:
- `frontend/index.html` — UI KasKu.
- `frontend/config.js` — satu-satunya tempat mengatur URL API; dipakai browser dan fungsi proxy.
- `api/kasku.js` — proxy same-origin ke Apps Script.
- `vercel.json` — routing frontend.

## Konfigurasi dan deploy
1. Pastikan backend Apps Script sudah diperbarui dengan versi terbaru dan Web App sudah dideploy.
2. Buka satu file `frontend/config.js`, pastikan `API_URL` berisi URL Apps Script `/exec`. File ini sudah diisi URL deployment yang diberikan.
3. Salin struktur folder ini ke root repository GitHub, impor repository ke Vercel, lalu deploy. **Tidak perlu membuat Environment Variables.**
4. Jika URL Apps Script berubah, perbarui `API_URL` di `frontend/config.js`, lalu push/redeploy.

Proxy Vercel menghubungkan browser ke Apps Script dan menjaga agar komunikasi browser tetap same-origin. Login dan pemeriksaan role/token tetap dilakukan di backend. URL Apps Script di `config.js` bukan rahasia; jangan pernah menaruh password atau secret privat di file tersebut. Backend menerapkan sesi 6 jam dan pembatasan percobaan login per user ID.
