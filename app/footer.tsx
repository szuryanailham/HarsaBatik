import { useState } from "react";

const help = [
  { title: "Hubungi kami", text: "Untuk pertanyaan seputar koleksi, kirim pesan melalui Instagram." },
  { title: "Tukar dan retur", text: "Hubungi kami untuk memeriksa ketentuan tukar ukuran atau retur produk." },
  { title: "Panduan ukuran", text: "Ukur lingkar dada, lebar bahu, dan panjang pakaian yang nyaman Anda pakai. Hubungi kami untuk mencocokkan ukuran tersebut dengan produk pilihan Anda." },
  { title: "Kebijakan privasi", text: "Kebijakan privasi belum dipublikasikan. Formulir kabar terbaru belum menyimpan atau mengirim alamat email." },
];

const terms = "Syarat dan ketentuan";

export function FooterInfo({ panel }: { panel: string }) {
  if (panel === terms) return <p>Syarat dan ketentuan pembelian belum dipublikasikan.</p>;
  const item = help.find(({ title }) => title === panel);
  if (!item) return null;
  return (
    <>
      <p>{item.text}</p>
      {item.title !== "Kebijakan privasi" && (
        <a href="https://www.instagram.com/harsabatik/" target="_blank" rel="noopener noreferrer">@harsabatik</a>
      )}
    </>
  );
}

export function Footer({ onSelect }: { onSelect: (label: string) => void }) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-columns">
        <div>
          <a className="brand" href="#beranda">HARSA<span>BATIK</span></a>
          <p>Busana batik Indonesia dengan motif klasik dan potongan masa kini.</p>
        </div>
        <nav aria-label="Belanja">
          <h2>Belanja</h2>
          {["Wanita", "Pria", "Motif", "Sale"].map(label => (
            <button key={label} onClick={() => onSelect(label)}>{label}</button>
          ))}
        </nav>
        <nav aria-label="Bantuan">
          <h2>Bantuan</h2>
          {help.map(({ title }) => (
            <button key={title} onClick={() => onSelect(title)}>{title}</button>
          ))}
        </nav>
        <div>
          <h2>Dapatkan kabar terbaru</h2>
          <p>Promo dan koleksi baru langsung ke email Anda.</p>
          <form onSubmit={event => {
            event.preventDefault();
            setUnavailable(true);
          }}>
            <input type="email" required autoComplete="email" placeholder="Email Anda" aria-label="Email Anda" />
            <button type="submit">Daftar</button>
          </form>
          <p role="status">{unavailable && "Pendaftaran belum tersedia. Email Anda tidak disimpan."}</p>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">HARSA</div>
      <div className="footer-bottom">
        <small>© 2026 Harsa Batik. Hak cipta dilindungi.</small>
        <button onClick={() => onSelect(terms)}>{terms}</button>
      </div>
    </footer>
  );
}
