"use client";

import { Catalog, catalog, rupiah, type Product } from "./catalog";
import { Footer, FooterInfo } from "./footer";
import { Community } from "./community";
import { Motifs, motifs, ShoppingCTA } from "./motifs";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const benefits = [
  {
    title: "Batik tulis dan cap",
    description: "Dikerjakan pengrajin dengan kain katun dan linen pilihan.",
    path: "M16 4 28 16 16 28 4 16Z M16 11 21 16 16 21 11 16Z",
  },
  {
    title: "Potongan modern",
    description: "Siluet longgar dan rapi, mudah dipadukan setiap hari.",
    path: "M28 16a12 12 0 1 1-24 0 12 12 0 1 1 24 0 M16 9v7l4 3",
  },
  {
    title: "Kirim ke seluruh Indonesia",
    description: "Pengemasan aman, tukar ukuran gratis dalam 7 hari.",
    path: "M4 9h15v12H4Z M19 13h5l4 4v4h-9 M12 24a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M25 24a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  },
];

const links = ["Motif", "Koleksi", "Pria", "Wanita", "Sale", "Tentang kami"];
const icons = {
  Cari: "M20 20l-5-5 M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14",
  Keranjang: "M4 7h16l-1.5 13h-13z M9 7V6a3 3 0 0 1 6 0v1",
  Menu: "M3 6h18M3 12h18M3 18h18",
};
export default function Home() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState("");
  const [query, setQuery] = useState("");

  const [filter, setFilter] = useState("Semua");
  const [cart, setCart] = useState<Product[]>([]);
  const selected = catalog.find(product => product.name === panel);
  const products = catalog.filter(product => product.name.toLowerCase().includes(query.trim().toLowerCase()));

  function show(title: string) {
    const collection = ["Koleksi", "Pria", "Wanita", "Sale"].includes(title)
      || motifs.some(motif => motif.name === title);
    if (collection || title === "Motif") {
      dialog.current?.close();
      if (collection) setFilter(title === "Koleksi" ? "Semua" : title);
      const section = document.getElementById(collection ? "koleksi" : "motif");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView();
      return;
    }
    setPanel(title);
    setQuery("");
    dialog.current?.showModal();
  }

  const [notice, setNotice] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function add(product: Product) {
    clearTimeout(timer.current);
    setNotice(product.name);
    timer.current = setTimeout(() => setNotice(""), 2200);
    setCart(items => [...items, product]);
  }

  const navigation = links.map(label => (
    <button key={label} onClick={() => show(label)}>{label}</button>
  ));

  return (
    <>
      <header id="beranda">
        <p className="promo">Gabung member Harsa Batik: potongan ongkir Rp 15.000 untuk setiap pesanan</p>
        <div className="navbar">
          <Link className="brand" href="/">HARSA<span>BATIK</span></Link>
          <nav aria-label="Utama">{navigation}</nav>
          <div className="tools">
            {Object.entries(icons).map(([label, path]) => (
              <button key={label} aria-label={label} onClick={() => show(label)}>
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d={path} />
                </svg>
                {label === "Keranjang" && cart.length > 0 && <span className="count" key={cart.length}>{cart.length}</span>}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="photo">
            <Image src="/harsa-assets/hero/hero.jpg" alt="Tiga model mengenakan outer dan kimono batik bernuansa biru dan oranye" fill preload sizes="(max-width: 759px) 100vw, 54vw" />
          </div>
          <div className="copy">
            <h1>Batik untuk gaya khas Anda</h1>
            <p>Kimono, outer, kemeja, dan dress batik dengan motif klasik Jawa yang dipotong modern. Nyaman untuk kerja, acara, dan hari biasa.</p>
            <div className="actions">
              <button onClick={() => show("Koleksi")}>Belanja koleksi</button>
              <button onClick={() => show("Motif")}>Lihat motif</button>
            </div>
          </div>
        </section>
        <ul className="benefits" aria-label="Keunggulan Harsa Batik">
          {benefits.map(({ title, description, path }) => (
            <li key={title}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d={path} />
              </svg>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
        <Motifs onSelect={show} />
        <Catalog filter={filter} onFilter={setFilter} onPreview={product => show(product.name)} onAdd={add} />
        <ShoppingCTA onShop={() => show("Koleksi")} />
        <Community />
        <div role="status">
          {notice && <span className="notice">{notice} ditambahkan ke keranjang</span>}
        </div>
      </main>
      <Footer onSelect={show} />
      <dialog ref={dialog} aria-labelledby="title">
        <button className="close" aria-label="Tutup" onClick={() => dialog.current?.close()}>×</button>
        <h2 id="title">{panel}</h2>
        <FooterInfo panel={panel} />
        {panel === "Menu" && <nav aria-label="Menu">{navigation}</nav>}
        {panel === "Cari" && <>
          <input type="search" aria-label="Cari produk" placeholder="Cari produk" value={query} onChange={event => setQuery(event.target.value)} />
          {!products.length && <p>Produk tidak ditemukan.</p>}
        </>}
        {panel === "Keranjang" && (cart.length ? <>
          {cart.map(({ name, price }, index) => (
            <div className="cart-row" key={index}>
              <span>{name} · {rupiah(price)}</span>
              <button onClick={() => setCart(cart.filter((_, i) => i !== index))}>Hapus</button>
            </div>
          ))}
          <strong>Total {rupiah(cart.reduce((sum, item) => sum + item.price, 0))}</strong>
        </> : <p>Keranjang Anda masih kosong.</p>)}
        {panel === "Tentang kami" && <p>Harsa Batik memadukan motif klasik Jawa dengan potongan modern untuk kerja, acara, dan keseharian.</p>}
        {panel === "Cari" && <div className="gallery">
          {products.map(({ file, name }) => (
            <button key={file} onClick={() => show(name)}>
              <Image src={`/harsa-assets/${file}.jpg`} alt="" width={200} height={250} />
              {name}
            </button>
          ))}
        </div>}
        {selected && <>
          <Image className="detail" src={`/harsa-assets/${selected.file}.jpg`} alt={selected.name} width={400} height={500} />
          <p>{rupiah(selected.price)}</p>
          <button className="add" onClick={() => { add(selected); dialog.current?.close(); }}>Tambah ke keranjang</button>
        </>}
      </dialog>
    </>
  );
}
