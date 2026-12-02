"use client"

import * as React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  Building2,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  House,
  IdCard,
  LayoutGrid,
  Lightbulb,
  Link2,
  Settings,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
  type LucideIcon
} from "lucide-react"
import { PANDUAN_MODUL, type PanduanIcon, type PanduanModul } from "@/lib/panduan"

const base = process.env.NEXT_PUBLIC_BASE_PATH || ""

const ICONS: Record<PanduanIcon, LucideIcon> = {
  home: House,
  report: FileText,
  attendance: ClipboardCheck,
  program: CalendarDays,
  badge: IdCard,
  sparkle: Sparkles,
  trophy: Trophy,
  school: Building2,
  settings: Settings
}

const imgSrc = (file: string) => `${base}/panduan/${file}`

/** Anchor: #panduan-<modul> atau #panduan-<modul>-<langkah> */
export const modulAnchor = (id: string) => `panduan-${id}`
export const stepAnchor = (id: string, step: number) => `panduan-${id}-${step}`

function parseHash(hash: string): { id: string; step: number | null } | null {
  const h = hash.replace(/^#/, "")
  if (!h.startsWith("panduan-")) return null
  const rest = h.slice("panduan-".length)
  // Padanan id terpanjang dahulu (id boleh mengandungi "-")
  const sorted = [...PANDUAN_MODUL].sort((a, b) => b.id.length - a.id.length)
  for (const m of sorted) {
    if (rest === m.id) return { id: m.id, step: null }
    if (rest.startsWith(m.id + "-")) {
      const n = Number(rest.slice(m.id.length + 1))
      if (Number.isInteger(n) && n >= 1 && n <= m.steps.length) return { id: m.id, step: n }
    }
  }
  return null
}

export function PanduanLangkah() {
  const [activeId, setActiveId] = useState<string>(PANDUAN_MODUL[0].id)
  const [zoom, setZoom] = useState<number | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const activeIndex = Math.max(
    0,
    PANDUAN_MODUL.findIndex((m) => m.id === activeId)
  )
  const modul: PanduanModul = PANDUAN_MODUL[activeIndex]
  const prevModul = activeIndex > 0 ? PANDUAN_MODUL[activeIndex - 1] : null
  const nextModul = activeIndex < PANDUAN_MODUL.length - 1 ? PANDUAN_MODUL[activeIndex + 1] : null
  const ModulIcon = ICONS[modul.icon]

  const scrollToId = useCallback((elId: string) => {
    // Tunggu modul baharu selesai dirender (animasi peralihan) sebelum skrol
    let tries = 0
    const attempt = () => {
      const el = document.getElementById(elId)
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      } else if (tries++ < 30) {
        setTimeout(attempt, 50)
      }
    }
    setTimeout(attempt, 50)
  }, [])

  // Buka modul / langkah terus melalui pautan (cth. dari ikon "?" dalam webapp)
  useEffect(() => {
    const applyHash = () => {
      const target = parseHash(window.location.hash)
      if (!target) return
      setActiveId(target.id)
      setZoom(null)
      scrollToId(target.step ? stepAnchor(target.id, target.step) : modulAnchor(target.id))
    }
    applyHash()
    window.addEventListener("hashchange", applyHash)
    return () => window.removeEventListener("hashchange", applyHash)
  }, [scrollToId])

  // Kekunci papan kekunci untuk tetingkap zum
  useEffect(() => {
    if (zoom === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null)
      if (e.key === "ArrowRight") setZoom((z) => (z === null ? z : Math.min(modul.steps.length - 1, z + 1)))
      if (e.key === "ArrowLeft") setZoom((z) => (z === null ? z : Math.max(0, z - 1)))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [zoom, modul.steps.length])

  const selectModul = (id: string) => {
    setActiveId(id)
    setZoom(null)
    history.replaceState(null, "", `#${modulAnchor(id)}`)
    scrollToId(modulAnchor(id))
  }

  const copyLink = (anchor: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${anchor}`
    navigator.clipboard?.writeText(url).catch(() => {})
    history.replaceState(null, "", `#${anchor}`)
    setCopied(anchor)
    setTimeout(() => setCopied((c) => (c === anchor ? null : c)), 2000)
  }

  const zoomStep = zoom !== null ? modul.steps[zoom] : null

  return (
    <section id="panduan" className="scroll-mt-24 mb-20">
      {/* Tajuk ringkas */}
      <div className="text-center max-w-2xl mx-auto mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Panduan <span className="text-primary">Langkah Demi Langkah</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Pilih modul. Setiap langkah ada gambar skrin telefon, penerangan dan cara melakukan.
        </p>
      </div>

      {/* Menu modul: grid ikon ringkas */}
      <div ref={gridRef} id="panduan-menu" className="scroll-mt-24 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 mb-6">
        {PANDUAN_MODUL.map((m) => {
          const Icon = ICONS[m.icon]
          const isActive = m.id === activeId
          return (
            <button
              key={m.id}
              onClick={() => selectModul(m.id)}
              aria-current={isActive ? "true" : undefined}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-center transition-all ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              <Icon size={20} />
              <span className="text-[11px] font-semibold leading-tight">{m.short}</span>
            </button>
          )
        })}
      </div>

      {/* Bar kecil modul semasa (melekat semasa skrol) */}
      <div className="sticky top-20 z-40 -mx-4 sm:mx-0 mb-4 border-y sm:border border-border bg-background/90 backdrop-blur-xl sm:rounded-2xl">
        <div className="flex items-center gap-2 px-4 sm:px-3 py-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <ModulIcon size={16} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground leading-none">
              Modul {activeIndex + 1}/{PANDUAN_MODUL.length}
            </p>
            <p className="truncate text-sm font-bold text-foreground">{modul.title}</p>
          </div>
          <button
            onClick={() => prevModul && selectModul(prevModul.id)}
            disabled={!prevModul}
            className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground disabled:opacity-30"
            aria-label="Modul sebelumnya"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => nextModul && selectModul(nextModul.id)}
            disabled={!nextModul}
            className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground disabled:opacity-30"
            aria-label="Modul seterusnya"
          >
            <ChevronRight size={16} />
          </button>
          <button
            onClick={() => gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground"
            aria-label="Senarai semua modul"
          >
            <LayoutGrid size={15} />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={modul.id}
          ref={contentRef}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Ringkasan modul */}
          <div id={modulAnchor(modul.id)} className="scroll-mt-40 rounded-2xl bg-primary/5 border border-primary/15 px-4 py-3 mb-5">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">{modul.pengguna}:</strong> {modul.ringkasan}
            </p>
          </div>

          {/* Langkah */}
          <ol className="space-y-5">
            {modul.steps.map((step, i) => {
              const anchor = stepAnchor(modul.id, i + 1)
              return (
                <li
                  key={step.image}
                  id={anchor}
                  className="scroll-mt-40 rounded-3xl border border-border bg-card shadow-sm overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[300px_1fr]">
                    {/* Gambar skrin dalam bingkai telefon */}
                    <div className="bg-muted/40 border-b md:border-b-0 md:border-r border-border p-5 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setZoom(i)}
                        className="group relative w-[210px] sm:w-[230px] md:w-full max-w-[250px] rounded-[2rem] border-[7px] border-zinc-900 dark:border-zinc-700 bg-zinc-900 shadow-xl overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
                        aria-label={`Besarkan gambar: ${step.title}`}
                      >
                        <Image
                          src={imgSrc(step.image)}
                          alt={`Langkah ${i + 1}: ${step.title}`}
                          width={526}
                          height={1137}
                          className="h-auto w-full rounded-[1.4rem]"
                          loading="lazy"
                          unoptimized
                        />
                        <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-zinc-900 shadow">
                          <ZoomIn size={15} />
                        </span>
                      </button>
                    </div>

                    {/* Penerangan & langkah */}
                    <div className="p-5 sm:p-6 flex flex-col gap-4">
                      <div className="flex items-start gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-white text-sm font-extrabold">
                          {i + 1}
                        </span>
                        <h3 className="min-w-0 flex-1 text-base sm:text-lg font-bold text-foreground leading-snug pt-1">
                          {step.title}
                        </h3>
                        <button
                          onClick={() => copyLink(anchor)}
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                          aria-label="Salin pautan langkah ini"
                          title="Salin pautan langkah ini"
                        >
                          {copied === anchor ? <Check size={15} className="text-emerald-500" /> : <Link2 size={15} />}
                        </button>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">{step.penerangan}</p>

                      <ol className="space-y-2.5">
                        {step.langkah.map((l, j) => (
                          <li key={j} className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary text-xs font-bold mt-px">
                              {j + 1}
                            </span>
                            <span>{l}</span>
                          </li>
                        ))}
                      </ol>

                      {step.tip && (
                        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                          <Lightbulb size={16} className="shrink-0 mt-0.5 text-amber-500" />
                          <span>{step.tip}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* Modul seterusnya */}
          {nextModul && (
            <button
              onClick={() => selectModul(nextModul.id)}
              className="mt-6 flex w-full items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/10 px-5 py-4 text-left hover:bg-primary/15 transition-all"
            >
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold text-primary">Modul seterusnya</span>
                <span className="block truncate text-sm font-bold text-foreground">{nextModul.title}</span>
              </span>
              <ChevronRight size={18} className="shrink-0 text-primary" />
            </button>
          )}

          <p className="mt-5 text-center text-[11px] text-muted-foreground">
            Nama dan No. KP dalam gambar telah dikaburkan untuk privasi.
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Tetingkap zum gambar */}
      <AnimatePresence>
        {zoomStep && zoom !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={() => setZoom(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoomStep.title}
          >
            <button
              onClick={() => setZoom(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Tutup"
            >
              <X size={24} />
            </button>
            <div className="relative flex flex-col items-center gap-3 max-h-full" onClick={(e) => e.stopPropagation()}>
              <p className="text-white text-sm font-semibold text-center px-10">
                {zoom + 1}. {zoomStep.title}
              </p>
              <Image
                src={imgSrc(zoomStep.image)}
                alt={zoomStep.title}
                width={526}
                height={1137}
                className="h-auto max-h-[80vh] w-auto rounded-2xl shadow-2xl"
                unoptimized
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setZoom(Math.max(0, zoom - 1))}
                  disabled={zoom === 0}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 disabled:opacity-30"
                >
                  <ChevronLeft size={16} /> Sebelum
                </button>
                <span className="text-xs text-white/70 font-mono">
                  {zoom + 1} / {modul.steps.length}
                </span>
                <button
                  onClick={() => setZoom(Math.min(modul.steps.length - 1, zoom + 1))}
                  disabled={zoom === modul.steps.length - 1}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 disabled:opacity-30"
                >
                  Seterus <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
