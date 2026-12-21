import { useId } from "react";

export const motifs = [
  {
    name: "Parang", ground: "#f4e3bf", ink: "#7b4b1f",
    tile: <>
      <path d="M-15 31Q0 9 16 31T47 31T78 31 M-15 62Q0 40 16 62 M-15 0Q0-22 16 0" strokeWidth="3.5" />
      <circle cx="3" cy="15" r="2" /><circle cx="31" cy="47" r="1.5" />
    </>,
  },
  {
    name: "Kawung", ground: "#1e2a47", ink: "#e7c888",
    tile: [0, 90, 180, 270].map(angle => (
      <ellipse key={angle} transform={`rotate(${angle} 31 31)`} cx="31" cy="15.5" rx="8" ry="15.5" />
    )),
  },
  {
    name: "Mega Mendung", ground: "#902f28", ink: "#f6deb0",
    tile: <path d="M3 56a28 28 0 0 1 56 0 M12 56a19 19 0 0 1 38 0 M21 56a10 10 0 0 1 20 0" />,
  },
  {
    name: "Truntum", ground: "#304c3e", ink: "#efdaa6",
    tile: <>
      <path d="M25 16v30 M10 31h30 M14 20l22 22 M14 42l22-22" />
      {[0, 62].map(y => <path key={y} transform={`translate(56 ${y})`} strokeWidth="6" strokeLinecap="round" d="M-3-3h0 M3-3h0 M-3 3h0 M3 3h0" />)}
    </>,
  },
  {
    name: "Sidomukti", ground: "#e39a22", ink: "#582e0d",
    tile: <path d="M31 4 58 31 31 58 4 31Z M31 18 44 31 31 44 18 31Z M31 29a2 2 0 1 0 0 4 2 2 0 1 0 0-4" />,
  },
  {
    name: "Ceplok", ground: "#f4ebdd", ink: "#1e2a47",
    tile: <>
      <circle cx="31" cy="31" r="5" fill="currentColor" />
      {[0, 90, 180, 270].map(angle => (
        <circle key={angle} transform={`rotate(${angle} 31 31)`} cx="31" cy="17" r="9" />
      ))}
    </>,
  },
];

export function Motifs({ onSelect }: { onSelect: (name: string) => void }) {
  return (
    <section id="motif" aria-labelledby="motif-title" tabIndex={-1}>
      <div className="motif-heading">
        <div>
          <h2 id="motif-title">Pilih berdasarkan motif</h2>
          <p>Setiap motif punya cerita. Mulai dari yang paling Anda suka.</p>
        </div>
        <button onClick={() => onSelect("Koleksi")}>Semua motif</button>
      </div>
      <div id="daftar-motif" className="motif-grid">
        {motifs.map(motif => (
          <button key={motif.name} onClick={() => onSelect(motif.name)}>
            <Pattern {...motif} />
            <span>{motif.name}</span>
            Lihat koleksi
          </button>
        ))}
      </div>
    </section>
  );
}

export function Pattern({ name, ground, ink, tile, square = false }: (typeof motifs)[number] & { square?: boolean }) {
  const id = useId();
  return (
    <svg data-motif={name} viewBox={square ? "0 0 155 155" : "0 0 182 243"} aria-hidden="true" style={{ background: ground, color: ink }}>
      <defs>
        <pattern id={id} width="62" height="62" patternUnits="userSpaceOnUse" stroke="currentColor" strokeWidth="2.4" fill="none">
          {tile}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

const accents: Record<string, { ground?: string; ink?: string }> = {
  Kawung: { ground: "#ead6b2", ink: "var(--brown)" },
  Truntum: { ground: "#1e2a47", ink: "#e39a22" },
  Parang: { ground: "var(--cream)", ink: "#b76017" },
  "Mega Mendung": {},
};

export function ShoppingCTA({ onShop }: { onShop: () => void }) {
  return (
    <section className="shopping-cta" aria-labelledby="shopping-title">
      {motifs.map(motif => {
        const colors = accents[motif.name];
        return colors && <Pattern key={motif.name} {...motif} {...colors} square />;
      })}
      <h2 id="shopping-title">Batik yang pas untuk<br />setiap momen</h2>
      <p>Dapatkan potongan 30% untuk pembelian pertama dan pilihan ukuran S sampai XXL.</p>
      <button onClick={onShop}>Belanja sekarang</button>
    </section>
  );
}
