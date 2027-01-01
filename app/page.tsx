"use client";
import { useEffect, useRef, useState } from "react";
import {
  Zap,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  ArrowUp,
  ChevronsDown,
  MapPin,
  BookOpen,
  Users,
  Images,
  Clapperboard,
  Shield,
  ChevronsRight,
  ChevronsLeft,
  Play,
} from "lucide-react";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useInView,
  useMotionValueEvent,
  useTransform,
} from "motion/react";
import Title from "./title";
const images = "/game/assets/assets/images/";
const slides = ["ambatron-outpost", "menu/roster-poster", "arena/pos-merapi"];

const roster = [
  [
    "Si Imut",
    "Pemasok energi",
    "si_imut/idle",
    "Taruh di baris belakang untuk mendapat 25 energi setiap 4 detik.",
    "100",
    "50",
  ],
  [
    "Mas Fuad",
    "Penghadang",
    "mas_fuad/guard",
    "Tempatkan di depan untuk menahan serangan dan melindungi penembak.",
    "300",
    "75",
  ],
  [
    "Mas Faiz",
    "Penembak",
    "mas_faiz/shoot",
    "Tiap tembakan mengurangi 25 HP musuh di jalur yang sama.",
    "120",
    "100",
  ],
  [
    "Amba-Droid V1",
    "Penyerbu standar",
    "amba/standard/walk",
    "Maju dari kanan menuju markas. Ketiga varian Amba punya kecepatan dan kekuatan yang sama.",
    "100",
    "",
  ],
  [
    "Amba Helm Merah",
    "Penyerbu · Helm neon",
    "amba/red_helmet/walk",
    "Kenali dari helm merah yang menyala. Ia menyerang penghadang seperti Amba-Droid V1.",
    "100",
    "",
  ],
  [
    "Amba Heavy Hijau",
    "Penyerbu · Armor berat",
    "amba/green_heavy/walk",
    "Meski zirah hijaunya terlihat lebih tebal, daya tahannya sama dengan dua varian Amba lainnya.",
    "100",
    "",
  ],
  [
    "Pak Vinsen Kurir Gelap",
    "Kurir cepat",
    "pak_vinsen/run",
    "Lebih cepat dari Amba-Droid. Jaga setiap jalur agar ia tak lolos.",
    "60",
    "",
  ],
];
function Roster({
  index,
  select,
}: {
  index: number;
  select: (i: number) => void;
}) {
  const [name, role, file, desc, hp, cost] = roster[index];
  const sprite = (file: string) => ({
    backgroundImage: "url(" + images + "characters/" + file + ".png)",
  });
  return (
    <div className="archive">
      <div className="portraits">
        {roster.map(([label, , file], i) => (
          <motion.button
            whileTap={{ scale: 0.95 }}
            key={label}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <span style={sprite(file)} />
            {label}
          </motion.button>
        ))}
      </div>
      <div className="stage">
        <motion.div
          key={file}
          initial={{ x: -25, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.24 }}
          className="sprite"
          style={sprite(file)}
        />
        <motion.div
          aria-live="polite"
          key={name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <small>
            {cost ? "Pembela" : "Musuh"} / {role}
          </small>
          <h3>{name}</h3>
          <p>{desc}</p>
          <strong>
            {hp} HP {cost && " · " + cost + " energi"}
          </strong>
        </motion.div>
      </div>
    </div>
  );
}

const options = ["Karakter", "Cara Main", "Gameplay", "Galeri", "Tim"] as const;
const ids = ["karakter", "cara-main", "gameplay", "galeri", "tim"];
const icons = [Shield, BookOpen, Clapperboard, Images, Users];
const formation = [
  { unit: 1, x: 35, feet: 56, size: 14 },
  { unit: 6, x: 65, feet: 56, size: 13 },
  { unit: 0, x: 10, feet: 70, size: 19 },
  { unit: 4, x: 90, feet: 69, size: 19 },
  { unit: 2, x: 25, feet: 77, size: 21 },
  { unit: 3, x: 74, feet: 77, size: 21 },
];

function Embers() {
  const layer = useRef<HTMLDivElement>(null);
  const nearby = useInView(layer, { margin: "300px 0px" });
  return (
    <div ref={layer} className="embers" aria-hidden>
      {nearby &&
        Array.from({ length: 24 }, (_, i) => (
          <motion.i
            key={i}
            style={{
              left: ((i * 37) % 100) + "%",
              bottom: ((i * 19) % 64) + "%",
            }}
            animate={{
              y: [0, -140 - i * 6],
              x: [0, 30 + i * 2],
              opacity: [0, 0.95, 0],
            }}
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              delay: -(i % 7),
              ease: "linear",
            }}
          />
        ))}
    </div>
  );
}

function Battlefield({
  inspect,
  reduce,
}: {
  inspect: (unit: number) => void;
  reduce: boolean;
}) {
  return (
    <>
      {!reduce && <Embers />}
      {formation.map(({ unit, x, feet, size }, i) => (
        <motion.button
          key={i}
          className={"actor unit" + i}
          aria-label={"Profil " + roster[unit][0]}
          onClick={() => inspect(unit)}
          style={{
            left: x + "%",
            top: feet + "%",
            ...{ "--unit-size": size },
          }}
          initial={{ opacity: 0, x: x < 50 ? -50 : 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.055, duration: 0.4 }}
        >
          <span
            className="figure"
            style={{
              backgroundImage:
                "url(" + images + "characters/" + roster[unit][2] + ".png)",
            }}
          />
          <span className="bubble">{roster[unit][0]}</span>
        </motion.button>
      ))}
      <div className="shot" aria-hidden>
        <i />
      </div>
    </>
  );
}

function Gallery({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const pan = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  // Keep the position continuous so the last photo slides into the first.
  const [position, setPosition] = useState(0);
  const wrap = (n: number) =>
    ((n % slides.length) + slides.length) % slides.length;
  const slide = wrap(position);
  const labels = ["Ambatron", "Pasukan Merapi", "Pos Merapi"];
  const move = (delta: number) => setPosition((current) => current + delta);
  return (
    <div className="gallery" ref={ref}>
      <h2 id="gallery-heading">Galeri</h2>
      <motion.div
        className="film"
        onPanEnd={(_, { offset }) => {
          if (
            Math.abs(offset.x) > 45 &&
            Math.abs(offset.x) > Math.abs(offset.y)
          )
            move(offset.x < 0 ? 1 : -1);
        }}
      >
        <motion.div style={{ y: reduce ? 0 : pan }}>
          {[-2, -1, 0, 1, 2].map((delta) => {
            const idx = wrap(position + delta);
            return (
              <motion.div
                key={position + delta}
                initial={false}
                animate={{ x: delta * 100 + "%" }}
                transition={{
                  duration: reduce ? 0 : 0.58,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden={delta !== 0}
              >
                <img
                  draggable={false}
                  src={images + slides[idx] + ".webp"}
                  alt={labels[idx]}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
      <div className="gallery-info">
        <div className="art-title" aria-live="polite">
          <span>
            0{slide + 1} / 0{slides.length}
          </span>
          <motion.h3
            key={slide}
            initial={{ opacity: 0.3, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {labels[slide]}
          </motion.h3>
        </div>
        <div className="thumbnails">
          {slides.map((file, i) => (
            <button
              key={file}
              aria-pressed={slide === i}
              aria-label={labels[i]}
              onClick={() =>
                move(i === slide ? 0 : i === wrap(position + 1) ? 1 : -1)
              }
            >
              <img src={images + file + ".webp"} alt="" />
            </button>
          ))}
        </div>
      </div>
      <div className="gallery-arrows">
        <button aria-label="Gambar sebelumnya" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <button aria-label="Gambar berikutnya" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

function Navigation({ ready, reduce }: { ready: boolean; reduce: boolean }) {
  const [active, setActive] = useState(-1);
  const [hovered, setHovered] = useState(-1);
  const [focused, setFocused] = useState(-1);

  const { scrollY, scrollYProgress: pageProgress } = useScroll();
  const boundaries = useRef<number[]>([]);
  const bottom = useRef(Infinity);
  const current = useRef(-1);
  function highlight(y: number) {
    const next =
      y >= bottom.current
        ? ids.length - 1
        : boundaries.current.reduce(
            (last, start, i) => (y >= start ? i : last),
            -1,
          );
    if (next !== current.current) {
      current.current = next;
      setActive(next);
    }
  }
  useMotionValueEvent(scrollY, "change", highlight);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)!);
    // Measure only when the layout changes, never inside the scroll callback.
    function measure() {
      const y = window.scrollY;
      const anchor = innerHeight * 0.38;
      boundaries.current = sections.map(
        (el) => el.getBoundingClientRect().top + y - anchor,
      );
      bottom.current = document.documentElement.scrollHeight - innerHeight - 3;
      highlight(y);
    }
    const observer = new ResizeObserver(measure);
    for (const el of [...sections, document.body]) observer.observe(el);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <nav aria-label="Menu Pos Merapi" data-ready={ready}>
      <motion.i style={{ scaleX: pageProgress }} />
      {options.map((item, i) => {
        const Icon = icons[i];
        const showLabel = active === i || hovered === i || focused === i;
        return (
          <motion.a
            key={item}
            aria-label={item}
            aria-current={active === i ? "location" : undefined}
            aria-keyshortcuts={String(i + 1)}
            onHoverStart={() => setHovered(i)}
            onHoverEnd={() => setHovered(-1)}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) setFocused(i);
            }}
            onBlur={() => setFocused(-1)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            href={"#" + ids[i]}
          >
            <Icon />
            <motion.span
              initial={false}
              aria-hidden="true"
              animate={{
                width: showLabel ? "auto" : 0,
                opacity: showLabel ? 1 : 0,
              }}
              transition={{ duration: reduce ? 0 : 0.26, ease: "easeOut" }}
            >
              <span>{item}</span>
            </motion.span>
          </motion.a>
        );
      })}
    </nav>
  );
}

export default function Home() {
  const hero = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const reduce = ready && !!prefersReducedMotion;
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "23%"]);
  const fade = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const [unit, setUnit] = useState(0);
  const [sound, setSound] = useState(false);
  const [wide, setWide] = useState(false);
  const [canExpand, setCanExpand] = useState(false);

  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setReady(true);
    // Pause sprite-sheet paints well outside the visible area.
    const animations = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      },
      { rootMargin: "180px 0px" },
    );
    document
      .querySelectorAll(".world, #karakter, #cara-main")
      .forEach((el) => animations.observe(el));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.current?.pause();
    });
    observer.observe(video.current!);
    setCanExpand(document.fullscreenEnabled);
    const sync = () => setWide(!!document.fullscreenElement);
    function shortcuts(e: KeyboardEvent) {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.repeat ||
        e.target === video.current
      )
        return;
      const option = ids[Number(e.key) - 1];
      if (option) document.getElementById(option)?.scrollIntoView();
    }
    document.addEventListener("fullscreenchange", sync);
    window.addEventListener("keydown", shortcuts);
    return () => {
      observer.disconnect();
      animations.disconnect();
      document.removeEventListener("fullscreenchange", sync);
      window.removeEventListener("keydown", shortcuts);
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <div id="beranda" className="world" ref={hero}>
          <motion.div className="sky" style={{ y: reduce ? 0 : skyY }} />
          <div className="hud">
            <span className="location">
              <MapPin size={18} />
              Pos Merapi
            </span>
            <div className="flex gap-3">
              <audio
                ref={audio}
                loop
                preload="none"
                onPlay={() => setSound(true)}
                onPause={() => setSound(false)}
                src="/game/assets/assets/audio/bgm_menu.wav"
              />
              <button
                aria-label="Musik latar"
                aria-pressed={sound}
                onClick={() => {
                  const a = audio.current!;
                  a.volume = 0.35;
                  if (a.paused) void a.play();
                  else a.pause();
                }}
              >
                {sound ? <Volume2 /> : <VolumeX />}
              </button>
              {canExpand && (
                <button
                  aria-label="Layar penuh"
                  aria-pressed={wide}
                  onClick={() => {
                    if (document.fullscreenElement)
                      void document.exitFullscreen();
                    else void document.documentElement.requestFullscreen();
                  }}
                >
                  {wide ? <Minimize /> : <Maximize />}
                </button>
              )}
            </div>
          </div>
          <motion.h1
            style={{ opacity: reduce ? 1 : fade }}
            initial={{ y: -55, scale: 0.86 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ type: "spring", duration: 0.8, bounce: 0.3 }}
          >
            <span className="sr-only">Ambatron Rising</span>
            <Title />
          </motion.h1>
          <Battlefield
            reduce={reduce}
            inspect={(i) => {
              setUnit(i);
              document.getElementById("karakter")?.scrollIntoView();
            }}
          />
          <div className="launch">
            <ChevronsRight />
            <motion.a
              whileTap={{ scale: 0.96 }}
              className="play"
              href="/game/index.html"
            >
              <Play fill="currentColor" />
              Mainkan
            </motion.a>
            <ChevronsLeft />
          </div>
          <a className="explore" href="#karakter">
            Gulir untuk menjelajah <ChevronsDown size={18} />
          </a>
        </div>
        <Navigation ready={ready} reduce={reduce} />
        <div className="chapters">
          <section id="karakter">
            <h2>Karakter</h2>
            <Roster index={unit} select={setUnit} />
          </section>
          <Guide />
          <Gameplay video={video} audio={audio} />
          <section id="galeri" aria-labelledby="gallery-heading">
            <Gallery reduce={reduce} />
          </section>
          <Team />
        </div>
      </main>
      <footer>
        <div className="footer-line">
          <a href="#beranda">
            <ArrowUp size={20} />
            Kembali ke atas
          </a>
          <small>© Ambatron Rising</small>
        </div>
        <div className="footer-mark">
          <div className="logo-crop">
            <Title />
          </div>
          {!reduce && <Embers />}
        </div>
      </footer>
    </MotionConfig>
  );
}

const developers = ["Lintang Arif Setianda", "Sultan Abdul Fatah"];

function Team() {
  return (
    <section id="tim" className="credits" aria-labelledby="team-title">
      <h2 id="team-title">Tim Pengembang</h2>
      <div className="players">
        {developers.map((name, index) => (
          <article key={name} className="player">
            <div className="player-meter" aria-hidden="true">
              P{index + 1}
              <motion.i
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                viewport={{ once: true }}
              />
            </div>
            <h3>{name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Kumpulkan energi",
    cell: 18,
    hint: "Pasang Si Imut di petak paling kiri. Ia menambah 25 energi setiap 4 detik.",
  },
  {
    title: "Hadang penyerbu",
    cell: 22,
    hint: "Pasang Mas Fuad di tengah jalur. Perisainya menahan musuh dari kanan.",
  },
  {
    title: "Tembak dari belakang",
    cell: 20,
    hint: "Letakkan Mas Faiz di belakang Mas Fuad agar ia bisa menembak dari balik perisai.",
  },
];

function Guide() {
  const guide = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const manual = useRef(false);
  const current = steps[step];
  const last = step === steps.length - 1;
  function choose(index: number) {
    manual.current = true;
    setStep(index);
  }

  const { scrollYProgress } = useScroll({
    target: guide,
    offset: ["start start", "end start"],
  });
  const visible = useInView(guide);
  const automatic = useTransform(scrollYProgress, (v) =>
    v > 0.33 ? 2 : v > 0.14 ? 1 : 0,
  );
  useMotionValueEvent(automatic, "change", (value) => {
    if (!manual.current) setStep(value);
  });
  useEffect(() => {
    if (!visible) manual.current = false;
    if (!manual.current) setStep(automatic.get());
  }, [visible, automatic]);

  return (
    <section id="cara-main" ref={guide} className="guide">
      <div className="lesson">
        <header>
          <h2>Cara Main</h2>
        </header>
        <motion.div
          className="field"
          initial={{ opacity: 0.5, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div
            className="board"
            role="img"
            aria-label={`Jalur tengah. ${roster[step][0]} di kolom ${(current.cell % 9) + 1} dari kiri.`}
          >
            {Array.from({ length: 45 }, (_, i) => {
              const defender = steps.findIndex((s) => s.cell === i);
              const unit =
                i === 25 - step ? 3 : defender <= step ? defender : -1;
              return (
                <span key={i} data-selected={i === current.cell}>
                  {unit >= 0 && (
                    <motion.b
                      initial={{ scale: 0.45, y: -10 }}
                      animate={{ scale: 1, y: 0 }}
                      style={{
                        backgroundImage: `url(${images}characters/${roster[unit][2]}.png)`,
                      }}
                    />
                  )}
                  {i === current.cell && <i />}
                </span>
              );
            })}
          </div>
        </motion.div>
        <div className="instructions">
          <ol aria-label="Pilih langkah pertahanan">
            {steps.map(({ title }, index) => (
              <li key={title}>
                <button
                  type="button"
                  aria-label={`Langkah ${index + 1}, ${roster[index][0]}`}
                  aria-pressed={step === index}
                  onClick={() => choose(index)}
                >
                  <span
                    aria-hidden
                    style={{
                      backgroundImage: `url(${images}characters/${roster[index][2]}.png)`,
                    }}
                  />
                  {roster[index][0]}
                </button>
              </li>
            ))}
          </ol>
          <div className="brief" aria-live="polite" aria-atomic="true">
            <div className="phase">
              Langkah {step + 1} / {steps.length}
              <span>
                <Zap size={16} fill="currentColor" />
                {roster[step][5]} energi
              </span>
            </div>
            <div className="step-copy">
              {steps.map(({ title, hint }, i) => (
                <motion.div
                  key={title}
                  aria-hidden={step !== i}
                  initial={false}
                  animate={{
                    x: step === i ? 0 : 10,
                    opacity: step === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <h3>{title}</h3>
                  <p>{hint}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="pager">
            <button
              type="button"
              aria-label="Langkah sebelumnya"
              disabled={step === 0}
              onClick={() => choose(step - 1)}
            >
              <ChevronLeft />
            </button>
            <button type="button" onClick={() => choose(last ? 0 : step + 1)}>
              {last ? (
                <>
                  Ulangi <RotateCcw size={17} />
                </>
              ) : (
                <>
                  Lanjut <ChevronRight size={20} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const chapters = [
  { time: 0, label: "Pembuka" },
  { time: 5, label: "Pilih arena" },
  { time: 9, label: "Pasang Si Imut" },
  { time: 20, label: "Tembakan Mas Faiz" },
];

function Gameplay({
  video,
  audio,
}: {
  video: React.RefObject<HTMLVideoElement | null>;
  audio: React.RefObject<HTMLAudioElement | null>;
}) {
  const [started, setStarted] = useState(false);
  const [chapter, setChapter] = useState(0);
  const resume = useRef(false);
  function jump(time: number) {
    const player = video.current!;
    player.currentTime = time;
    void player.play();
  }
  return (
    <section id="gameplay">
      <div className="replay">
        <h2>Gameplay</h2>
        <a className="play" href="/game/index.html">
          <Play fill="currentColor" size={18} />
          Mainkan
        </a>
        <motion.div
          className="monitor"
          initial={{ y: 26 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <video
            ref={video}
            aria-label="Demo Ambatron Rising di Pos Merapi"
            controls={started}
            playsInline
            preload="metadata"
            src="/demo.mp4"
            onPlay={() => {
              setStarted(true);
              resume.current = !audio.current!.paused;
              audio.current!.pause();
            }}
            onPause={() => {
              if (resume.current) void audio.current!.play();
              resume.current = false;
            }}
            onEnded={() => {
              setStarted(false);
              setChapter(0);
            }}
            onTimeUpdate={(e) => {
              const time = e.currentTarget.currentTime;
              setChapter(
                chapters.reduce(
                  (selected, entry, i) => (time >= entry.time ? i : selected),
                  0,
                ),
              );
            }}
          />
          {!started && (
            <button
              className="cover"
              aria-label="Putar demo gameplay"
              onClick={() => jump(0)}
            >
              <span className="duel" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="watch">
                <Play size={30} fill="currentColor" />
              </span>
              <span className="duration">00:30</span>
            </button>
          )}
        </motion.div>
        <div
          className="chapters-list"
          role="group"
          aria-label="Lompat ke adegan"
        >
          {chapters.map(({ time, label }, i) => (
            <button
              key={time}
              aria-pressed={started && i === chapter}
              onClick={() => jump(time)}
            >
              <span>
                <Play size={12} fill="currentColor" />
                00:{String(time).padStart(2, "0")}
              </span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
