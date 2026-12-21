import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motifs, Pattern } from "./motifs";

const posts = [
  { photo: "kimono-putih-sogan", label: "Kimono Putih Sogan", likes: 120 },
  { label: "Kawung", likes: 157 },
  { photo: "outer-kawung-biru", label: "Outer Kawung Biru", likes: 194 },
  { label: "Parang", likes: 231 },
  { photo: "kimono-parang-oranye", label: "Kimono Parang Oranye", likes: 268 },
  { label: "Mega Mendung", likes: 305 },
];

const slides = [...posts, ...posts, ...posts];

function cycleWidth(list: HTMLUListElement) {
  return list.children[posts.length].getBoundingClientRect().left -
    list.children[0].getBoundingClientRect().left;
}

function move(list: HTMLUListElement, direction: number) {
  list.scrollBy({ left: direction * cycleWidth(list) / posts.length });
}

export function Community() {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover)");
    const pixelsPerSecond = 48;
    let width = cycleWidth(list);
    let position = list.scrollLeft;
    let lastScroll = position;
    let previous = 0;
    let frame = 0;
    let visible = false;
    let manualUntil = 0;

    // Each copy is identical. Keep the fractional offset across the seam.
    const wrap = (offset: number) => width + ((offset % width) + width) % width;
    const write = (offset: number) => {
      position = offset;
      list.scrollTo({ left: position, behavior: "instant" });
      lastScroll = list.scrollLeft;
    };
    const resize = new ResizeObserver(() => {
      const next = cycleWidth(list);
      if (!next) return;
      position = width ? position * next / width : 0;
      width = next;
      write(wrap(position));
    });
    resize.observe(list);

    const onScroll = () => {
      if (list.scrollLeft === lastScroll || !width) return;
      // Leave native swipes and arrow-button scrolling in control until settled.
      manualUntil = performance.now() + 180;
      position = lastScroll = list.scrollLeft;
      if (position < width * 0.5 || position > width * 2.5) write(wrap(position));
    };

    const tick = (now: number) => {
      const elapsed = previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      if (width && now > manualUntil && list.scrollLeft === lastScroll &&
          !list.matches(":active, :focus-visible") && !(hover.matches && list.matches(":hover"))) {
        write(wrap(position + pixelsPerSecond * elapsed / 1000));
      }
      frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && !paused && !motion.matches && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(list);
    list.addEventListener("scroll", onScroll);
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      list.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [paused]);

  return (
    <section className="community" aria-labelledby="community-title" aria-roledescription="karusel">
      <div className="community-heading">
        <div>
          <h2 id="community-title">Dipakai oleh Anda</h2>
          <p>Bagikan gaya batik Anda dengan tag @harsabatik.</p>
        </div>
        <div className="community-controls">
          <button className="autoplay" aria-controls="community-posts"
            aria-label={paused ? "Putar otomatis" : "Jeda putar otomatis"}
            onClick={() => setPaused(value => !value)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M6 4v16l14-8Z" : "M6 5h4v14H6zM14 5h4v14h-4z"} />
            </svg>
          </button>
          {[-1, 1].map(direction => (
            <button key={direction} aria-controls="community-posts"
              aria-label={direction < 0 ? "Unggahan sebelumnya" : "Unggahan berikutnya"}
              onClick={() => track.current && move(track.current, direction)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path transform={direction < 0 ? "rotate(180 12 12)" : undefined} d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <ul id="community-posts" ref={track} tabIndex={0} aria-label="Galeri gaya batik"
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.currentTarget, event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {slides.map(({ photo, label, likes }, index) => {
          const motif = motifs.find(item => item.name === label);
          return (
            <li key={index} aria-hidden={index < posts.length || index >= posts.length * 2}>
              {photo && <Image src={`/harsa-assets/produk-wanita/${photo}.jpg`} alt={label} fill sizes="(max-width: 759px) 54vw, 300px" />}
              {motif && <div role="img" aria-label={`Motif ${label}`}><Pattern {...motif} /></div>}
              <span>@harsabatik · {likes} suka</span>
            </li>
          );
        })}
      </ul>
      <a href="https://www.instagram.com/harsabatik/" target="_blank" rel="noopener noreferrer">Ikuti di Instagram</a>
    </section>
  );
}
