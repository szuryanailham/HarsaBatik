import Image from "next/image";
import { useState } from "react";

export type Product = {
  name: string;
  category: "Wanita" | "Pria";
  file: string;
  price: number;
  original?: number;
  motif?: string;
};

export const catalog: Product[] = [
  { category: "Wanita", name: "Kimono Putih Sogan", file: "produk-wanita/kimono-putih-sogan", price: 649000 },
  { category: "Pria", name: "Kemeja Burung Hitam Coklat", file: "produk-pria/kemeja-burung-hitam-coklat", price: 449000 },
  { category: "Wanita", motif: "Kawung", name: "Outer Kawung Biru", file: "produk-wanita/outer-kawung-biru", price: 384300, original: 529000 },
  { category: "Pria", name: "Kemeja Mega Biru Emas", file: "produk-pria/kemeja-mega-biru-emas", price: 499000 },
  { category: "Wanita", motif: "Parang", name: "Kimono Parang Oranye", file: "produk-wanita/kimono-parang-oranye", price: 579000 },
  { category: "Pria", name: "Kemeja Flora Hitam", file: "detail/kemeja-flora-hitam", price: 479000 },
  { category: "Wanita", name: "Blus Lasem Oranye", file: "detail/blus-lasem-oranye", price: 479000 },
  { category: "Pria", motif: "Mega Mendung", name: "Kemeja Mega Mendung Emas", file: "detail/kemeja-mega-mendung-emas", price: 529000 },
];

export function rupiah(value: number) {
  return "Rp " + value.toLocaleString("id-ID");
}

type Props = {
  filter: string;
  onFilter: (filter: string) => void;
  onPreview: (product: Product) => void;
  onAdd: (product: Product) => void;
};

export function Catalog({ filter, onFilter, onPreview, onAdd }: Props) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const visible = catalog.filter(product =>
    filter === "Semua" || filter === product.category || filter === product.motif ||
    (filter === "Sale" && product.original)
  );

  return (
    <section id="koleksi" aria-labelledby="catalog-title" tabIndex={-1}>
      <div className="catalog-heading">
        <div>
          <h2 id="catalog-title">Pilihan batik per potong</h2>
          <p>Satu potong, satu cerita. Pilih yang paling cocok untuk Anda.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter koleksi">
          {["Semua", "Wanita", "Pria"].map(label => (
            <button key={label} aria-pressed={filter === label} onClick={() => onFilter(label)}>{label}</button>
          ))}
        </div>
      </div>
      {!["Semua", "Wanita", "Pria"].includes(filter) && (
        <button className="active-filter" onClick={() => onFilter("Semua")} aria-label={`Hapus filter ${filter}`}>{filter} ×</button>
      )}
      {!visible.length && <p role="status">Produk dengan motif ini belum tersedia.</p>}
      <div className="products" key={filter}>
        {visible.map(product => {
          const { file, name, price, original } = product;
          const liked = favorites.includes(file);
          return (
            <article key={file}>
              <div className="product-photo">
                <button className="preview" data-product={file} aria-label={`Lihat cepat ${name}`} onClick={() => onPreview(product)}>
                  <Image src={`/harsa-assets/${file}.jpg`} alt="" fill sizes="(max-width: 759px) 44vw, (max-width: 1000px) 30vw, 20vw" />
                  <span>Lihat cepat</span>
                </button>
                {original && <span className="sale">Sale</span>}
                <button className="favorite" aria-label={`Favorit ${name}`} aria-pressed={liked}
                  onClick={() => setFavorites(liked ? favorites.filter(id => id !== file) : [...favorites, file])}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M12 21C9 18 3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-6 10-9 13Z" />
                  </svg>
                </button>
              </div>
              <small>{name.split(" ")[0]}</small>
              <h3>{name}</h3>
              <p>{rupiah(price)} {original && <del>{rupiah(original)}</del>}</p>
              <button className="add" onClick={() => onAdd(product)}>Tambah ke keranjang</button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
