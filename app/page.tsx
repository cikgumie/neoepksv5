"use client"

import * as React from "react"
import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  motion,
  AnimatePresence,
  MotionConfig,
  animate,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Ambulance,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calculator,
  CalendarDays,
  Check,
  CheckCheck,
  ChessKnight,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  Cpu,
  Cross,
  Disc,
  Feather,
  FileText,
  Flag,
  Flame,
  FlaskConical,
  Footprints,
  Goal,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MoonStar,
  Network,
  Plus,
  Send,
  ShieldCheck,
  Siren,
  Smartphone,
  Sparkles,
  Sprout,
  Stethoscope,
  Tag,
  Target,
  Tent,
  Trophy,
  Users,
  Video,
  Volleyball,
  X,
  Zap,
  ZoomIn,
  type LucideIcon
} from "lucide-react"

const base = process.env.NEXT_PUBLIC_BASE_PATH || ""
const FORM = "https://forms.gle/wBc9N9BYVN5FZf3f9"
const TELEGRAM = "https://t.me/AppSekolahMalaysia"
const EASE = [0.2, 0.8, 0.2, 1] as const

const shots = [
  {
    name: "Dashboard",
    file: "dashboard",
    title: "Satu pandangan. Gambaran menyeluruh.",
    text: "Lihat jumlah murid, unit kokurikulum, program dan statistik penglibatan dalam satu dashboard.",
    icon: LayoutDashboard,
    width: 3091,
    height: 1839
  },
  {
    name: "Perjumpaan",
    file: "perjumpaan",
    title: "Setiap perjumpaan, direkod dengan kemas.",
    text: "Semak tarikh, kehadiran dan status laporan bagi setiap perjumpaan unit kokurikulum.",
    icon: ClipboardCheck,
    width: 868,
    height: 1835
  },
  {
    name: "Laporan A4",
    file: "laporan",
    title: "Daripada aktiviti kepada dokumentasi.",
    text: "Laporan merangkum kehadiran, aktiviti, refleksi dan foto dalam format A4 untuk dicetak.",
    icon: FileText,
    width: 862,
    height: 1829
  },
  {
    name: "Jawatan unit",
    file: "jawatan",
    title: "Kepimpinan murid, lebih tersusun.",
    text: "Lihat lantikan jawatankuasa dalam paparan carta organisasi atau jadual mengikut unit.",
    icon: Network,
    width: 3808,
    height: 1757
  },
  {
    name: "Pencapaian",
    file: "pencapaian",
    title: "Setiap penglibatan ada ceritanya.",
    text: "Semak rumusan kehadiran, jawatan dan pencapaian murid dengan penapis unit, tingkatan dan kelas.",
    icon: Trophy,
    width: 3801,
    height: 1771
  },
  {
    name: "Paparan mobil",
    file: "mobil",
    title: "Maklumat sekolah, dalam genggaman.",
    text: "Paparan ringkas untuk menyemak dashboard dan mengakses modul melalui telefon.",
    icon: Smartphone,
    width: 870,
    height: 1847
  }
]

const features = [
  {
    icon: ClipboardCheck,
    title: "Kehadiran & perjumpaan",
    text: "Rekod kehadiran ahli dan aktiviti mingguan. Kenal pasti laporan yang sudah lengkap atau masih perlu dikemas kini.",
    tag: "Rekod harian",
    grad: "from-violet-500 to-purple-700",
    glow: "shadow-violet-500/40"
  },
  {
    icon: CalendarDays,
    title: "Program & aktiviti",
    text: "Susun rekod program sekolah supaya maklumat pelaksanaan dan aktiviti mudah dirujuk semula.",
    tag: "Pengurusan aktiviti",
    grad: "from-amber-400 to-orange-600",
    glow: "shadow-orange-500/40"
  },
  {
    icon: Network,
    title: "Jawatan & kepimpinan",
    text: "Urus lantikan jawatankuasa murid dan lihat struktur organisasi bagi setiap unit kokurikulum.",
    tag: "Organisasi unit",
    grad: "from-cyan-400 to-sky-600",
    glow: "shadow-cyan-500/40"
  },
  {
    icon: Trophy,
    title: "Pencapaian murid",
    text: "Kumpulkan rekod pencapaian, penglibatan dan ekstra kurikulum untuk melihat perkembangan setiap murid.",
    tag: "Potensi murid",
    grad: "from-rose-400 to-rose-600",
    glow: "shadow-rose-500/40"
  },
  {
    icon: BarChart3,
    title: "Dashboard & rumusan",
    text: "Fahami taburan ahli dan penglibatan mengikut kategori melalui statistik serta paparan yang mudah dibaca.",
    tag: "Gambaran menyeluruh",
    grad: "from-emerald-400 to-emerald-600",
    glow: "shadow-emerald-500/40"
  },
  {
    icon: FileText,
    title: "Laporan sedia dicetak",
    text: "Dokumentasikan aktiviti bersama foto, kehadiran dan refleksi dalam laporan A4 yang tersusun.",
    tag: "Dokumentasi sekolah",
    grad: "from-fuchsia-500 to-purple-700",
    glow: "shadow-fuchsia-500/40"
  }
]

const roles = [
  {
    title: "Guru penasihat",
    icon: GraduationCap,
    headline: "Lebih masa membimbing. Kurang masa menyusun rekod.",
    text: "Fokus pada aktiviti bersama murid dengan rekod unit yang lebih mudah diurus.",
    items: [
      "Rekod perjumpaan dan kehadiran ahli",
      "Lengkapkan aktiviti, refleksi dan foto",
      "Sediakan laporan perjumpaan A4"
    ]
  },
  {
    title: "Penyelaras kokurikulum",
    icon: Users,
    headline: "Semua unit bergerak. Anda dapat gambaran penuh.",
    text: "Rujuk maklumat unit dan penglibatan murid dalam satu tempat untuk membantu penyelarasan sekolah.",
    items: [
      "Semak statistik penglibatan mengikut kategori",
      "Rujuk jawatankuasa setiap unit",
      "Tapis rumusan pencapaian murid"
    ]
  },
  {
    title: "Pentadbir sekolah",
    icon: ShieldCheck,
    headline: "Maklumat yang jelas untuk semakan yang lebih mudah.",
    text: "Dapatkan gambaran kokurikulum sekolah dan rujuk dokumentasi aktiviti dengan lebih teratur.",
    items: [
      "Lihat ringkasan murid, unit dan program",
      "Semak rumusan kehadiran dan pencapaian",
      "Rujuk laporan untuk dokumentasi sekolah"
    ]
  }
]

const faqs = [
  [
    "Apakah Neo ePKS?",
    "Neo ePKS ialah sistem pengurusan kokurikulum sekolah yang menyatukan rekod perjumpaan, kehadiran, program, jawatan unit dan pencapaian murid dalam satu platform."
  ],
  [
    "Siapa yang boleh mendapat manfaat daripada sistem ini?",
    "Guru penasihat, penyelaras kokurikulum dan pentadbir sekolah boleh menggunakan maklumat yang tersusun untuk urusan rekod, penyelarasan dan semakan. Akses sebenar bergantung pada peranan yang ditetapkan oleh sekolah."
  ],
  [
    "Adakah paparan sesuai untuk telefon?",
    "Ya. Sistem menyediakan paparan mobil dengan navigasi ringkas. Anda boleh melihat contoh sebenar melalui tab Paparan mobil di bahagian Jelajah sistem."
  ],
  [
    "Bolehkah laporan dicetak?",
    "Paparan laporan perjumpaan menyediakan format A4 yang mengandungi butiran aktiviti, analisis kehadiran, refleksi dan foto. Carta organisasi serta senarai rumusan turut mempunyai pilihan cetakan A4."
  ],
  [
    "Berapakah harga dan bagaimana cara menempah sistem ini?",
    "Neo ePKS v5 kini ditawarkan pada harga promosi RM 100 sahaja (harga asal RM 150) sekali bayar tanpa caj bulanan tersembunyi. Anda boleh menempah terus melalui Borang Tempahan dalam talian untuk menerima salinan Google Sheets & Apps Script penuh serta panduan lengkap."
  ],
  [
    "Adakah disediakan bantuan & komuniti selepas pembelian?",
    "Ya! Setiap pengguna dialu-alukan menyertai Support Group rasmi kami di Telegram (t.me/AppSekolahMalaysia) untuk sebarang bimbingan teknikal, sesi soal jawab, dan hebahan kemas kini terkini."
  ]
]

type Unit = { name: string; icon: LucideIcon; grad: string }
const UNIFORM = "from-violet-500 to-purple-700"
const KELAB = "from-cyan-400 to-sky-600"
const SUKAN = "from-rose-400 to-rose-600"
const units: Unit[] = [
  { name: "Pengakap", icon: Tent, grad: UNIFORM },
  { name: "Puteri Islam", icon: MoonStar, grad: UNIFORM },
  { name: "Kadet Remaja Sekolah", icon: ShieldCheck, grad: UNIFORM },
  { name: "PBSM", icon: Cross, grad: UNIFORM },
  { name: "St. John Ambulans", icon: Ambulance, grad: UNIFORM },
  { name: "TKRS", icon: Flame, grad: UNIFORM },
  { name: "Kadet Polis", icon: Siren, grad: UNIFORM },
  { name: "Kelab Sains", icon: FlaskConical, grad: KELAB },
  { name: "Kelab Bahasa Melayu", icon: BookOpen, grad: KELAB },
  { name: "Persatuan Matematik", icon: Calculator, grad: KELAB },
  { name: "Kelab Rukun Negara", icon: Flag, grad: KELAB },
  { name: "Kelab Doktor Muda", icon: Stethoscope, grad: KELAB },
  { name: "Kelab Komputer", icon: Cpu, grad: KELAB },
  { name: "Kelab Alam Sekitar", icon: Sprout, grad: KELAB },
  { name: "Bola Sepak", icon: Goal, grad: SUKAN },
  { name: "Bola Baling", icon: Target, grad: SUKAN },
  { name: "Sepak Takraw", icon: CircleDot, grad: SUKAN },
  { name: "Badminton", icon: Feather, grad: SUKAN },
  { name: "Bola Tampar", icon: Volleyball, grad: SUKAN },
  { name: "Hoki", icon: Disc, grad: SUKAN },
  { name: "Catur", icon: ChessKnight, grad: SUKAN },
  { name: "Olahraga", icon: Footprints, grad: SUKAN }
]

const rotating = ["kehadiran", "perjumpaan", "markah PAJSK", "pencapaian", "laporan A4"]

/* ---------- Komponen kecil ---------- */

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className="group inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight" href="#utama">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-violet-500 via-fuchsia-600 to-rose-500 text-white shadow-lg shadow-fuchsia-500/30 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
        <GraduationCap size={22} />
      </span>
      <span className={light ? "text-white" : ""}>
        neo<span className="font-medium">ePKS</span>
        <span className="text-rose-500">.</span>
      </span>
    </a>
  )
}

function Reveal({
  children,
  delay = 0,
  className = "",
  y = 40
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] ${
        light ? "border-white/20 bg-white/10 text-white backdrop-blur" : "border-primary/20 bg-primary/10 text-primary"
      }`}
    >
      <span className="ping-dot h-2 w-2 rounded-full bg-rose-500" />
      {children}
    </span>
  )
}

function CountUp({
  from,
  to,
  prefix = "",
  suffix = "",
  duration = 1.6
}: {
  from: number
  to: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(to)
  useEffect(() => {
    if (!inView) return
    const ctrl = animate(from, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v))
    })
    return () => ctrl.stop()
  }, [inView, from, to, duration])
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  )
}

function Phone({
  src,
  alt,
  className = "",
  onClick
}: {
  src: string
  alt: string
  className?: string
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={`relative cursor-zoom-in overflow-hidden rounded-[2.4rem] border-[9px] border-zinc-950 bg-zinc-950 shadow-[0_40px_80px_-30px_rgba(30,5,50,0.8)] ${className}`}
    >
      <div className="absolute left-1/2 top-0 z-30 flex h-5 w-20 -translate-x-1/2 items-center justify-center rounded-b-2xl bg-zinc-950">
        <div className="h-1.5 w-9 rounded-full bg-zinc-800" />
      </div>
      <Image src={src} alt={alt} width={400} height={850} className="h-auto w-full object-cover" />
    </div>
  )
}

function Spotlight({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={`spot ${className}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
      }}
    >
      {children}
    </div>
  )
}

/* ---------- Halaman ---------- */

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [role, setRole] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const [word, setWord] = useState(0)
  const [showBar, setShowBar] = useState(false)
  const current = shots[active]
  const selectedRole = roles[role]

  // Bar kemajuan skrol
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })
  useEffect(() => scrollY.on("change", (y) => setShowBar(y > 720)), [scrollY])

  // Condong 3D hero ikut tetikus
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 90, damping: 18 })
  const sy = useSpring(my, { stiffness: 90, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9])
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7])
  const parX = useTransform(sx, [-0.5, 0.5], [-24, 24])
  const parY = useTransform(sy, [-0.5, 0.5], [-18, 18])
  const handleHeroMove = (e: React.MouseEvent) => {
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  // Perkataan berputar dalam hero
  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % rotating.length), 2200)
    return () => clearInterval(t)
  }, [])

  // Tab jelajah bertukar sendiri sehingga pengguna klik
  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setActive((a) => (a + 1) % shots.length), 6000)
    return () => clearTimeout(t)
  }, [active, auto])

  // Kunci skrol semasa pratonton
  useEffect(() => {
    document.body.style.overflow = preview !== null ? "hidden" : "unset"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreview(null)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = "unset"
      window.removeEventListener("keydown", onKey)
    }
  }, [preview])

  const nav = [
    ["Fungsi", "fungsi"],
    ["Jelajah sistem", "jelajah"],
    ["Untuk siapa", "untuk-siapa"],
    ["Harga & Tempahan", "tempahan"],
    ["Soalan lazim", "soalan"]
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-background selection:bg-fuchsia-500/25">
        {/* Bar kemajuan */}
        <motion.div
          style={{ scaleX: progress }}
          className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-linear-to-r from-violet-500 via-fuchsia-500 to-rose-500"
        />

        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/75 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
            <Brand />

            <nav className="hidden items-center gap-1 text-sm font-semibold text-muted-foreground lg:flex">
              {nav.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="relative rounded-lg px-3 py-2 transition-colors hover:bg-primary/5 hover:text-foreground"
                >
                  {label}
                </a>
              ))}
              <Link
                href="/tutorial"
                className="ml-1 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-bold text-primary transition-colors hover:bg-primary/10"
              >
                <Video size={16} /> Tutorial
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href="#tempahan"
                className="btn-grad hidden items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold md:inline-flex"
              >
                Tempah Sekarang
                <span className="rounded-full bg-white/25 px-2 py-0.5 text-xs font-extrabold">RM100</span>
              </a>
              <button
                aria-label="Menu"
                className="p-2 text-foreground lg:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-border bg-background px-6 lg:hidden"
              >
                <div className="flex flex-col gap-2 py-4">
                  {nav.map(([label, id], i) => (
                    <motion.a
                      key={id}
                      href={`#${id}`}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-2 font-semibold text-foreground"
                    >
                      {label}
                      <ArrowUpRight size={16} className="text-muted-foreground" />
                    </motion.a>
                  ))}
                  <Link
                    href="/tutorial"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-t border-border py-2.5 pt-3 font-bold text-primary"
                  >
                    <span className="flex items-center gap-2">
                      <Video size={18} /> Tutorial Video (10 Panduan)
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* ===== Hero ===== */}
          <section
            id="utama"
            onMouseMove={handleHeroMove}
            className="bg-plum-hero relative overflow-hidden pb-40 pt-20 text-white md:pb-52 md:pt-24"
          >
            <div className="blob drift-1 left-[-10%] top-[-20%] h-[460px] w-[460px] bg-violet-600/40" />
            <div className="blob drift-2 right-[-8%] top-[10%] h-[380px] w-[380px] bg-rose-600/30" />
            <div className="blob drift-3 bottom-[-10%] left-[30%] h-[420px] w-[420px] bg-cyan-500/20" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
              <motion.a
                href="#tempahan"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 text-xs font-bold tracking-wide text-white backdrop-blur-md transition-colors hover:bg-white/15 md:text-sm"
              >
                <span className="ping-dot rounded-full bg-linear-to-r from-rose-500 to-orange-500 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest">
                  Promosi
                </span>
                RM 100 <span className="text-white/50 line-through">RM 150</span> • Jimat RM 50
                <ArrowRight size={14} />
              </motion.a>

              <h1 className="mx-auto mt-8 max-w-5xl text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[5.2rem]">
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    className="block"
                    initial={{ y: "110%", rotate: 3 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                  >
                    Urus lebih mudah.
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-3">
                  <motion.span
                    className="block"
                    initial={{ y: "110%", rotate: 3 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.9, delay: 0.22, ease: EASE }}
                  >
                    Bimbing <span className="text-grad-light">lebih bermakna.</span>
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
              >
                Daripada kehadiran hingga pencapaian murid, satukan urusan kokurikulum sekolah dalam satu ruang
                yang tersusun dan profesional.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-white/80"
              >
                <Zap size={16} className="text-amber-400" />
                Rekod
                <span className="relative inline-flex h-8 min-w-[9.5rem] items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-white/10 px-3">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={word}
                      initial={{ y: 24, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -24, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="font-extrabold text-cyan-300"
                    >
                      {rotating[word]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                dalam satu sistem
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <a
                  href="#tempahan"
                  className="btn-grad group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-8 py-4 text-base font-bold sm:w-auto"
                >
                  Tempah Sekarang (RM100)
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#jelajah"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/15 sm:w-auto"
                >
                  Jelajah Fungsi & Demo
                  <ChevronDown size={18} className="transition-transform group-hover:translate-y-0.5" />
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-5 flex items-center justify-center gap-2 text-xs text-white/60 md:text-sm"
              >
                <span>Perlukan bantuan atau pertanyaan?</span>
                <a
                  href={TELEGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-cyan-300 hover:underline"
                >
                  <Send size={13} /> Support Group Telegram
                </a>
              </motion.div>
            </div>
          </section>

          {/* Paparan 3D bertindih dengan hero */}
          <section className="relative z-20 -mt-32 px-6 md:-mt-44" onMouseMove={handleHeroMove}>
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
              style={{ rotateX, rotateY, transformPerspective: 1400 }}
              className="relative mx-auto max-w-5xl"
            >
              <div className="halo absolute inset-x-10 inset-y-6 -z-10 rounded-[3rem] opacity-50 blur-3xl" />
              <div
                className="group relative cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-card shadow-[0_50px_100px_-40px_rgba(42,15,61,0.8)]"
                onClick={() => setPreview(3)}
              >
                <div className="flex h-10 items-center gap-2 border-b border-border bg-muted/80 px-4">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-rose-400" />
                    <div className="h-3 w-3 rounded-full bg-amber-400" />
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="mx-auto flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                    <ShieldCheck size={12} /> Neo ePKS / Carta Organisasi
                  </div>
                </div>
                <Image
                  src={`${base}/screenshots/jawatan.jpg`}
                  alt="Carta Organisasi Neo ePKS"
                  width={1500}
                  height={900}
                  className="w-full object-cover"
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                  <div className="flex items-center gap-2 rounded-full bg-background/90 px-4 py-2 text-sm font-semibold text-foreground opacity-0 shadow-lg backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <ZoomIn size={16} /> Klik untuk besarkan
                  </div>
                </div>
              </div>

              {/* Telefon bertindih */}
              <motion.div
                initial={{ opacity: 0, y: 120, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: -6 }}
                whileHover={{ y: -20, rotate: 0, scale: 1.05 }}
                transition={{ type: "spring", bounce: 0.45, duration: 1, delay: 0.9 }}
                className="absolute -bottom-8 -right-2 z-20 w-28 md:-bottom-14 md:-right-10 md:w-60"
              >
                <div className="float">
                  <Phone
                    src={`${base}/screenshots/mobil.jpg`}
                    alt="Paparan Telefon Pintar Neo ePKS"
                    onClick={() => setPreview(5)}
                    className="rounded-[1.4rem] border-[5px] md:rounded-[2.4rem] md:border-[9px]"
                  />
                </div>
              </motion.div>

              {/* Kad terapung: jumlah murid */}
              <motion.div
                style={{ x: parX, y: parY }}
                className="absolute -left-10 top-16 z-20 hidden md:block"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 1.2 }}
                  className="float float-d1 flex items-center gap-4 rounded-2xl border border-white/40 bg-white/85 p-4 pr-6 shadow-2xl shadow-purple-900/20 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/85"
                >
                  <svg viewBox="0 0 100 100" className="h-16 w-16 -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" strokeWidth="12" className="stroke-muted" />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      strokeWidth="12"
                      strokeLinecap="round"
                      stroke="#06b6d4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.49 }}
                      transition={{ duration: 1.4, delay: 1.4, ease: EASE }}
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      strokeWidth="12"
                      strokeLinecap="round"
                      stroke="#e11d48"
                      style={{ rotate: 182, originX: "50px", originY: "50px" }}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.47 }}
                      transition={{ duration: 1.4, delay: 1.6, ease: EASE }}
                    />
                  </svg>
                  <div className="text-left">
                    <div className="text-2xl font-extrabold text-foreground">
                      <CountUp from={0} to={984} duration={2} />
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Jumlah murid</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Kad terapung: kehadiran */}
              <motion.div
                style={{ x: parY, y: parX }}
                className="absolute -right-12 top-10 z-20 hidden lg:block"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 1.4 }}
                  className="float float-d2 flex items-center gap-3 rounded-2xl border border-white/40 bg-white/85 p-3 pr-5 shadow-2xl shadow-purple-900/20 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/85"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-emerald-400 to-emerald-600 text-white">
                    <CheckCheck size={20} />
                  </span>
                  <div className="text-left">
                    <div className="text-sm font-bold text-foreground">Kehadiran direkod</div>
                    <div className="text-xs text-muted-foreground">Kelab Sains • 32/34 hadir</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Kad terapung: laporan */}
              <motion.div
                style={{ x: parX, y: parY }}
                className="absolute -left-6 bottom-10 z-20 hidden lg:block"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 1.6 }}
                  className="float flex items-center gap-3 rounded-2xl border border-white/40 bg-white/85 p-3 pr-5 shadow-2xl shadow-purple-900/20 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/85"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-amber-400 to-orange-600 text-white">
                    <FileText size={20} />
                  </span>
                  <div className="text-left">
                    <div className="text-sm font-bold text-foreground">Laporan A4 siap</div>
                    <div className="text-xs text-muted-foreground">Sedia untuk dicetak</div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </section>

          {/* ===== Statistik ===== */}
          <section className="relative mx-auto mt-24 max-w-6xl px-6 md:mt-32">
            <Reveal>
              <div className="relative grid grid-cols-2 overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-purple-900/5 md:grid-cols-4">
                <div className="pan absolute inset-x-0 top-0 h-1 bg-linear-to-r from-violet-500 via-rose-500 to-cyan-500" />
                {[
                  { node: <CountUp from={0} to={3} />, label: "Unit utama kokurikulum" },
                  { node: <CountUp from={0} to={6} />, label: "Modul pengurusan" },
                  { node: <CountUp from={0} to={10} />, label: "Video tutorial percuma" },
                  { node: <CountUp from={150} to={100} prefix="RM" />, label: "Sekali bayar sahaja" }
                ].map((s, i) => (
                  <div
                    key={i}
                    className={`p-6 text-center transition-colors hover:bg-primary/5 md:p-8 ${i % 2 ? "border-l border-border" : ""} ${
                      i > 1 ? "border-t border-border md:border-t-0" : ""
                    } ${i === 2 ? "md:border-l" : ""}`}
                  >
                    <div className="text-grad text-4xl font-extrabold tracking-tight md:text-5xl">{s.node}</div>
                    <div className="mt-1 text-sm font-semibold text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* Jalur unit */}
          <section className="py-14">
            <p className="mb-5 text-center text-xs font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
              Beruniform • Kelab & Persatuan • Sukan & Permainan
            </p>
            <div className="marquee space-y-3 overflow-hidden" aria-label="Contoh unit kokurikulum">
              {[
                [...units.slice(0, 7), ...units.slice(14, 18)],
                [...units.slice(7, 14), ...units.slice(18)]
              ].map((row, r) => (
                <div key={r} className={`track ${r ? "rev" : ""}`}>
                  {[...row, ...row].map((u, i) => (
                    <span
                      key={i}
                      aria-hidden={i >= row.length}
                      className="group inline-flex items-center gap-3 whitespace-nowrap rounded-2xl border border-border bg-card py-2 pl-2 pr-5 text-sm font-bold text-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-purple-900/10"
                    >
                      <span
                        className={`grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 ${u.grad}`}
                      >
                        <u.icon size={18} strokeWidth={2.2} />
                      </span>
                      {u.name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* ===== Fungsi ===== */}
          <section id="fungsi" className="py-24">
            <div className="mx-auto max-w-7xl px-6">
              <Reveal className="mx-auto mb-16 max-w-2xl text-center">
                <Eyebrow>Dari Rekod ke Rumusan</Eyebrow>
                <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                  Kerja lebih <span className="text-grad">tersusun.</span>
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">
                  Urus rutin kokurikulum dengan lebih jelas, supaya lebih banyak perhatian dapat diberikan kepada
                  perkembangan murid.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {features.map((f, i) => (
                  <Reveal key={i} delay={(i % 3) * 0.1}>
                    <Spotlight className="wiggle-hover group h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-purple-900/10">
                      <div
                        className={`wiggle mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ${f.grad} ${f.glow}`}
                      >
                        <f.icon size={26} />
                      </div>
                      <h3 className="mb-3 text-xl font-bold text-foreground">{f.title}</h3>
                      <p className="leading-relaxed text-muted-foreground">{f.text}</p>
                      <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-bold text-foreground/80">
                        <Sparkles size={12} className="text-primary" /> {f.tag}
                      </div>
                    </Spotlight>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ===== Jelajah sistem ===== */}
          <section id="jelajah" className="relative bg-muted/40 py-24">
            <div className="mx-auto max-w-7xl px-6">
              <Reveal className="mx-auto mb-12 max-w-2xl text-center">
                <Eyebrow>Jelajah Sistem</Eyebrow>
                <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                  Bukan sekadar cerita.
                  <br />
                  <span className="text-grad">Lihat sendiri caranya.</span>
                </h2>
              </Reveal>

              <Reveal>
                <div className="mx-auto mb-10 flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-3xl border border-border bg-card p-1.5 shadow-sm md:rounded-full">
                  {shots.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setAuto(false)
                        setActive(i)
                      }}
                      className={`relative flex items-center gap-2 overflow-hidden rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                        active === i ? "text-white" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {active === i && (
                        <motion.span
                          layoutId="tab-pill"
                          transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                          className="absolute inset-0 rounded-full bg-linear-to-r from-violet-600 via-fuchsia-600 to-rose-500 shadow-lg shadow-fuchsia-500/30"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        <s.icon size={16} /> {s.name}
                      </span>
                      {active === i && auto && (
                        <motion.span
                          key={`bar-${active}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 6, ease: "linear" }}
                          className="absolute inset-x-4 bottom-1 z-10 h-0.5 origin-left rounded-full bg-white/80"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </Reveal>

              <Reveal>
                <div className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-purple-900/10 lg:flex-row">
                  <div className="flex flex-col justify-center border-b border-border p-10 lg:w-1/3 lg:border-b-0 lg:border-r">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        <span className="text-grad mb-4 block font-mono text-sm font-extrabold tracking-widest">
                          0{active + 1} / 0{shots.length}
                        </span>
                        <h3 className="mb-4 text-3xl font-extrabold text-foreground">{current.title}</h3>
                        <p className="mb-8 leading-relaxed text-muted-foreground">{current.text}</p>
                        <button
                          onClick={() => setPreview(active)}
                          className="group inline-flex items-center gap-2 font-bold text-primary"
                        >
                          Besarkan paparan
                          <ArrowUpRight
                            size={18}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </button>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div
                    className="stripes group relative flex cursor-zoom-in items-center justify-center overflow-hidden bg-linear-to-br from-violet-100 via-fuchsia-50 to-rose-100 p-6 dark:from-plum dark:via-plum-2/60 dark:to-plum md:p-12 lg:w-2/3"
                    onClick={() => setPreview(active)}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 30, rotate: -2, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 1.03 }}
                        transition={{ type: "spring", bounce: 0.3, duration: 0.7 }}
                        className="relative overflow-hidden rounded-xl border border-border shadow-2xl"
                      >
                        <Image
                          src={`${base}/screenshots/${current.file}.jpg`}
                          alt={current.name}
                          width={1200}
                          height={800}
                          className={`h-auto object-cover ${current.width < 1000 ? "mx-auto max-h-[500px] w-auto" : "w-full"}`}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-2xl backdrop-blur-md transition-opacity group-hover:opacity-100">
                            <ZoomIn size={24} />
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ===== Mudah alih ===== */}
          <section className="bg-plum-hero relative overflow-hidden py-32 text-white">
            <div className="blob drift-2 left-[10%] top-[10%] h-[400px] w-[400px] bg-fuchsia-600/25" />
            <div className="blob drift-1 bottom-0 right-[5%] h-[380px] w-[380px] bg-cyan-500/15" />
            <div className="relative z-10 mx-auto max-w-7xl px-6">
              <Reveal className="mx-auto mb-20 max-w-2xl text-center">
                <Eyebrow light>Pengalaman Mudah Alih</Eyebrow>
                <h2 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
                  Pengurusan dalam <span className="text-grad-light">poket anda.</span>
                </h2>
                <p className="mt-5 text-lg text-white/70">
                  Neo ePKS direka khusus dengan paparan responsif. Urus kehadiran, semak perjumpaan dan lihat laporan
                  terus melalui telefon pintar.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-8">
                {[
                  {
                    file: "mobil",
                    i: 5,
                    t: "Dashboard Ringkas",
                    d: "Rujuk statistik penglibatan murid dan status unit secara langsung melalui paparan utama yang mesra telefon.",
                    r: -6
                  },
                  {
                    file: "perjumpaan",
                    i: 1,
                    t: "Rekod Perjumpaan",
                    d: "Kemas kini kehadiran ahli dan status aktiviti mingguan di mana-mana sahaja anda berada.",
                    r: 0
                  },
                  {
                    file: "laporan",
                    i: 2,
                    t: "Semakan Laporan",
                    d: "Teliti refleksi, foto dan pengesahan laporan secara langsung dari peranti pintar dengan mudah.",
                    r: 6
                  }
                ].map((p, idx) => (
                  <div key={p.file} className="flex flex-col items-center">
                    <motion.div
                      initial={{ opacity: 0, y: 80, rotate: 0 }}
                      whileInView={{ opacity: 1, y: idx === 1 ? -24 : 0, rotate: p.r }}
                      whileHover={{ y: -36, rotate: 0, scale: 1.04 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ type: "spring", bounce: 0.4, duration: 1, delay: idx * 0.12 }}
                      className="relative mb-10 w-60"
                    >
                      <div className="halo absolute inset-6 -z-10 rounded-full opacity-40 blur-2xl" />
                      <Phone src={`${base}/screenshots/${p.file}.jpg`} alt={p.t} onClick={() => setPreview(p.i)} />
                    </motion.div>
                    <h3 className="mb-3 text-xl font-bold">{p.t}</h3>
                    <p className="max-w-[260px] text-center text-sm leading-relaxed text-white/65">{p.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== Untuk siapa ===== */}
          <section id="untuk-siapa" className="py-24">
            <div className="mx-auto max-w-7xl px-6">
              <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                <Reveal>
                  <Eyebrow>Dibina untuk warga pendidik</Eyebrow>
                  <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                    Peranan berbeza.
                    <br />
                    <span className="text-grad">Matlamat yang sama.</span>
                  </h2>
                  <p className="mb-10 mt-5 text-lg text-muted-foreground">
                    Kokurikulum yang terurus bermula dengan maklumat yang mudah dicapai.
                  </p>

                  <div className="flex flex-col gap-3">
                    {roles.map((r, i) => (
                      <button
                        key={i}
                        onClick={() => setRole(i)}
                        className="relative flex items-center justify-between rounded-2xl p-5 text-left"
                      >
                        {role === i && (
                          <motion.span
                            layoutId="role-pill"
                            transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                            className="absolute inset-0 rounded-2xl border border-primary/40 bg-card shadow-xl shadow-purple-900/10 ring-1 ring-primary/30"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-4">
                          <span
                            className={`grid h-11 w-11 place-items-center rounded-xl transition-all duration-300 ${
                              role === i
                                ? "bg-linear-to-br from-violet-500 to-fuchsia-600 text-white shadow-lg shadow-fuchsia-500/30"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            <r.icon size={22} />
                          </span>
                          <span className={`font-bold ${role === i ? "text-foreground" : "text-muted-foreground"}`}>
                            {r.title}
                          </span>
                        </span>
                        <ArrowRight
                          size={20}
                          className={`relative z-10 text-primary transition-all duration-300 ${
                            role === i ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </Reveal>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={role}
                    initial={{ opacity: 0, y: 30, rotateX: -12 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    style={{ transformPerspective: 1000 }}
                    className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-2xl shadow-purple-900/10 md:p-12"
                  >
                    <div className="halo absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-20 blur-3xl" />
                    <motion.div
                      initial={{ scale: 0.5, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                      className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 via-fuchsia-600 to-rose-500 text-white shadow-xl shadow-fuchsia-500/30"
                    >
                      <selectedRole.icon size={30} />
                    </motion.div>
                    <h3 className="mb-4 text-2xl font-extrabold text-foreground">{selectedRole.headline}</h3>
                    <p className="mb-8 text-lg text-muted-foreground">{selectedRole.text}</p>
                    <ul className="space-y-4">
                      {selectedRole.items.map((item, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + idx * 0.1 }}
                          className="flex items-start gap-3 font-semibold text-foreground"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                            <Check size={14} strokeWidth={3} />
                          </span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* ===== Tutorial ===== */}
          <section id="tutorial" className="relative overflow-hidden bg-muted/40 py-24">
            <div className="relative z-10 mx-auto max-w-7xl px-6">
              <Reveal className="mx-auto mb-16 max-w-3xl text-center">
                <Eyebrow>Pusat Tutorial & Panduan Rasmi</Eyebrow>
                <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                  <span className="text-grad">10 Video Panduan</span> Lengkap Untuk Anda
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                  Kami sediakan 10 video panduan langkah demi langkah percuma untuk membantu guru penasihat,
                  penyelaras dan pentadbir menguasai Neo ePKS v5 dengan mudah dan pantas.
                </p>
              </Reveal>

              <div className="mx-auto mb-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  {
                    order: "01",
                    title: "Persediaan Awal & Kebenaran Google Drive",
                    desc: "Langkah pertama selepas pembelian — salinan master Google Sheets & tetapan profil sekolah.",
                    tag: "Persediaan",
                    dur: "05:30"
                  },
                  {
                    order: "05",
                    title: "Rekod Kehadiran Mingguan Menggunakan Telefon",
                    desc: "Cara pantas guru penasihat menanda kehadiran perjumpaan ahli secara langsung tanpa lag.",
                    tag: "Kehadiran",
                    dur: "08:10"
                  },
                  {
                    order: "07",
                    title: "Menjana Laporan Perjumpaan Format A4 Rasmi",
                    desc: "Satu klik untuk jana lembaran laporan A4 lengkap analisis dan foto aktiviti sedia dicetak.",
                    tag: "Laporan A4",
                    dur: "05:45"
                  }
                ].map((item, idx) => (
                  <Reveal key={idx} delay={idx * 0.1} className="h-full">
                    <Link
                      href="/tutorial"
                      className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-purple-900/10"
                    >
                      <div className="bg-plum-hero relative grid h-32 place-items-center">
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-transform duration-500 group-hover:scale-125">
                          <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-white" />
                        </span>
                        <span className="absolute left-4 top-3 font-mono text-sm font-extrabold text-white/80">
                          #{item.order}
                        </span>
                        <span className="absolute bottom-3 right-4 rounded-md bg-black/40 px-2 py-0.5 text-xs font-bold text-white">
                          {item.dur}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div className="space-y-3">
                          <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                            {item.tag}
                          </span>
                          <h3 className="text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                            {item.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                        </div>
                        <span className="mt-6 flex items-center gap-1 border-t border-border pt-4 text-sm font-bold text-primary">
                          Tonton
                          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>

              <Reveal className="flex flex-col items-stretch justify-center gap-3 text-center sm:flex-row sm:items-center">
                <Link
                  href="/tutorial#panduan"
                  className="btn-grad inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 text-sm font-bold"
                >
                  <Smartphone size={18} /> Panduan Bergambar Setiap Modul <ArrowRight size={18} />
                </Link>
                <Link
                  href="/tutorial#video"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-card px-8 py-4 text-sm font-bold text-foreground transition-all hover:bg-muted"
                >
                  <Video size={18} className="text-primary" /> 10 Video Tutorial Penuh
                </Link>
              </Reveal>
            </div>
          </section>

          {/* ===== Harga & tempahan ===== */}
          <section id="tempahan" className="relative overflow-hidden py-24">
            <div className="blob drift-3 left-[-10%] top-[20%] h-[400px] w-[400px] bg-fuchsia-500/15" />
            <div className="blob drift-1 bottom-0 right-[-10%] h-[400px] w-[400px] bg-cyan-500/10" />
            <div className="relative z-10 mx-auto max-w-7xl px-6">
              <Reveal className="mx-auto mb-16 max-w-2xl text-center">
                <Eyebrow>Pakej Pengenalan Rasmi</Eyebrow>
                <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                  Miliki Sistem <span className="text-grad">Neo ePKS v5</span> Sekarang
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">
                  Satu pelaburan pintar untuk menjimatkan ratusan jam pengurusan kokurikulum sekolah anda sepanjang
                  tahun.
                </p>
              </Reveal>

              <Reveal className="mx-auto max-w-2xl">
                <div className="ring-spin rounded-[2rem] p-[2.5px] shadow-2xl shadow-fuchsia-500/20">
                  <div className="relative overflow-hidden rounded-[calc(2rem-2.5px)] bg-card p-8 md:p-12">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />

                    <div className="relative mb-6 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
                          Lesen Penuh Penggunaan
                        </p>
                        <h3 className="mt-1 text-2xl font-extrabold text-foreground">Sistem Neo ePKS v5 (Edisi 2026)</h3>
                      </div>
                      <motion.span
                        animate={{ rotate: [0, -6, 6, -3, 0], scale: [1, 1.08, 1] }}
                        transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 2.5 }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 px-3 py-1 text-xs font-extrabold text-white shadow-lg shadow-emerald-500/30"
                      >
                        <Tag size={12} /> Jimat RM 50
                      </motion.span>
                    </div>

                    <div className="relative mb-8 flex items-baseline gap-4 border-b border-border pb-8">
                      <span className="text-grad text-6xl font-extrabold tracking-tight md:text-7xl">
                        <CountUp from={150} to={100} prefix="RM " duration={1.8} />
                      </span>
                      <div className="flex flex-col">
                        <span className="relative text-lg font-bold text-muted-foreground">
                          RM 150
                          <motion.span
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 1 }}
                            className="absolute left-0 right-0 top-1/2 h-0.5 origin-left bg-rose-500"
                          />
                        </span>
                        <span className="text-xs text-muted-foreground">Harga promosi sekali bayar</span>
                      </div>
                    </div>

                    <div className="relative mb-10 space-y-4">
                      <p className="text-sm font-bold text-foreground">Apa yang anda dapat dalam pakej ini:</p>
                      <ul className="space-y-3.5">
                        {[
                          "Salinan penuh Google Sheets & Google Apps Script Neo ePKS v5",
                          "Pengurusan 3 Unit Utama (Badan Beruniform, Kelab/Persatuan, Sukan)",
                          "Modul Kehadiran Perjumpaan Mingguan Pantas & Analisis",
                          "Pengiraan Markah PAJSK & Gred Automatik Format KPM",
                          "Modul Ekstrakurikulum & Pengurusan Rekod Jawatan / Pencapaian Murid",
                          "Penjana Laporan & Sijil Format A4 Sedia Cetak",
                          "Paparan Responsif Mesra Telefon Pintar (Mobile-friendly)",
                          "Bimbingan & Akses Komuniti Support Group Telegram Rasmi"
                        ].map((feature, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + idx * 0.07, ease: EASE }}
                            className="flex items-start gap-3 text-sm text-foreground md:text-base"
                          >
                            <motion.span
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ type: "spring", bounce: 0.6, delay: 0.3 + idx * 0.07 }}
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"
                            >
                              <Check size={13} strokeWidth={3} />
                            </motion.span>
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative flex flex-col gap-4 sm:flex-row">
                      <a
                        href={FORM}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-grad group inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-bold"
                      >
                        <FileText size={18} /> Borang Tempahan
                        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      <a
                        href={TELEGRAM}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-4 text-sm font-bold text-foreground transition-all hover:-translate-y-0.5 hover:bg-muted"
                      >
                        <Send size={16} className="text-sky-500" /> Support Group Telegram
                      </a>
                    </div>

                    <p className="relative mt-6 text-center text-xs text-muted-foreground">
                      ⚡ Borang tempahan dibuka secara rasmi. Bantuan disediakan melalui komuniti Telegram kami.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ===== Soalan lazim ===== */}
          <section id="soalan" className="py-24">
            <div className="mx-auto max-w-3xl px-6">
              <Reveal className="mb-16 text-center">
                <Eyebrow>Soalan Lazim</Eyebrow>
                <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                  Masih ada <span className="text-grad">soalan?</span>
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">Jawapan ringkas sebelum anda bermula.</p>
              </Reveal>

              <div className="space-y-4">
                {faqs.map(([q, a], i) => (
                  <Reveal key={i} delay={i * 0.05} y={24}>
                    <details className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/30 open:border-primary/40 open:shadow-xl open:shadow-purple-900/10">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-foreground [&::-webkit-details-marker]:hidden">
                        {q}
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-500 group-open:rotate-[135deg] group-open:bg-linear-to-br group-open:from-violet-500 group-open:to-rose-500 group-open:text-white">
                          <Plus size={18} />
                        </span>
                      </summary>
                      <p className="mt-4 leading-relaxed text-muted-foreground">{a}</p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ===== CTA akhir ===== */}
          <section className="px-4 pb-24 md:px-6">
            <Reveal>
              <div className="bg-plum-hero relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-20 text-center text-white md:py-24">
                <div className="blob drift-1 -right-20 -top-32 h-[420px] w-[420px] bg-orange-500/35" />
                <div className="blob drift-2 -bottom-40 -left-20 h-[420px] w-[420px] bg-fuchsia-500/35" />
                {Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={i}
                    className="twinkle absolute rounded-full bg-white shadow-[0_0_12px_2px_rgba(255,255,255,0.6)]"
                    style={{
                      left: `${(i * 37) % 100}%`,
                      top: `${(i * 53) % 100}%`,
                      width: 2 + (i % 4),
                      height: 2 + (i % 4),
                      animationDelay: `${(i * 0.37) % 3}s`
                    }}
                  />
                ))}
                <div className="relative z-10 mx-auto max-w-4xl">
                  <Eyebrow light>🔥 Tawaran Pengenalan: RM 100 Sahaja (Jimat RM 50)</Eyebrow>
                  <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-6xl">
                    Beri ruang untuk potensi murid.
                    <br />
                    <span className="text-grad-light">Biar rekod lebih mudah diurus.</span>
                  </h2>
                  <p className="mx-auto mb-10 mt-6 max-w-2xl text-xl text-white/75">
                    Dapatkan salinan sistem penuh Neo ePKS v5 untuk sekolah anda hari ini.
                  </p>
                  <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <motion.a
                      href={FORM}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-extrabold text-plum shadow-2xl shadow-black/30"
                    >
                      Isi Borang Tempahan (RM100) <ArrowUpRight size={18} />
                    </motion.a>
                    <a
                      href={TELEGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/20"
                    >
                      <Send size={16} /> Support Group Telegram
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </main>

        <footer className="border-t border-border bg-card py-12 pb-28 md:pb-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
            <div className="flex flex-col items-center gap-4 md:items-start">
              <Brand />
              <p className="text-center text-sm text-muted-foreground md:text-left">
                Pengurusan kokurikulum yang lebih teratur.
                <br />
                Untuk pendidik. Untuk masa depan murid.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
                <Link href="/tutorial" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  <Video size={14} /> 10 Video Tutorial
                </Link>
                <span className="text-muted-foreground">•</span>
                <a
                  href={FORM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <FileText size={14} /> Borang Tempahan (RM100)
                </a>
                <span className="text-muted-foreground">•</span>
                <a
                  href={TELEGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <Send size={14} /> Support Group Telegram
                </a>
              </div>
            </div>
            <div className="text-center text-sm text-muted-foreground md:text-right">
              © {new Date().getFullYear()} Neo ePKS.
              <br />
              Dibina dengan tujuan. Untuk pendidikan.
            </div>
          </div>
        </footer>

        {/* CTA melekat (telefon) */}
        <AnimatePresence>
          {showBar && (
            <motion.div
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              exit={{ y: 120 }}
              transition={{ type: "spring", bounce: 0.35, duration: 0.6 }}
              className="fixed inset-x-3 bottom-3 z-[60] md:hidden"
            >
              <a
                href="#tempahan"
                className="btn-grad flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold"
              >
                Tempah Sekarang • RM100 <ArrowRight size={18} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pratonton imej skrin penuh */}
        <AnimatePresence>
          {preview !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md md:p-10"
              onClick={() => setPreview(null)}
            >
              <button
                aria-label="Tutup"
                className="absolute right-6 top-6 z-50 rounded-full border border-border bg-card p-2 text-foreground shadow-lg hover:bg-muted"
              >
                <X size={24} />
              </button>
              <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                className="relative max-h-full w-full max-w-7xl overflow-auto rounded-xl border border-border bg-card shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-muted/80 p-4 backdrop-blur">
                  <div className="font-bold text-foreground">{shots[preview].name}</div>
                </div>
                <Image
                  src={`${base}/screenshots/${shots[preview].file}.jpg`}
                  alt={shots[preview].name}
                  width={shots[preview].width}
                  height={shots[preview].height}
                  className="h-auto w-full"
                  unoptimized
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
