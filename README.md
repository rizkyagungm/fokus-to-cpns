# Fokus Tryout SKD

Web app simulasi SKD CPNS 2026–2027 tanpa akun. Pilih salah satu dari lima paket dengan total 550 soal latihan orisinal. Setiap paket mencakup 30 soal TWK, 35 TIU, dan 45 TKP dengan pembahasan. Pengerjaan dan hasil terakhir disimpan di browser yang sama.

Saat ujian, pilih **Jeda waktu** untuk menyimpan sisa waktu dan menyembunyikan soal. Pilih **Lanjutkan** untuk kembali ke soal terakhir, termasuk setelah membuka kembali aplikasi di browser yang sama.

Di layar hasil, pilih **Tryout ulang** untuk kembali ke pemilihan paket. Sesi dan pembahasan mengikuti paket serta versi soal saat percobaan dimulai.

## Menjalankan aplikasi

Dari folder proyek, jalankan server lokal dengan Python 3.

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Buka [localhost:4173](http://127.0.0.1:4173/). Aplikasi ini juga bisa dijalankan melalui hosting statis. Tidak ada dependensi JavaScript yang perlu diinstal.

## Memeriksa aturan dan paket

```powershell
node --test
```

Aturan durasi, komposisi, dan bobot mengacu pada Lampiran I bagian F. Ambang batas mengacu pada Lampiran II. [KepmenPANRB 674/2026 (JDIH)](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf)
