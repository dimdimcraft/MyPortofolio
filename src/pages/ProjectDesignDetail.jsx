import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Palette,
  Layers,
  Sparkles,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  Calendar,
  Eye,
  FileImage,
  PenTool,
  FolderOpen,
  Share2,
  Sparkle
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { designCategoriesData } from '../data/projectsDesign'
import { cn } from '../utils/cn'
import canvaIcon from '../assets/tools/canva.svg'
import inkscapeIcon from '../assets/tools/inkscape.svg'
import affinityIcon from '../assets/tools/affinity.webp'

export default function ProjectDesignDetail() {
  const [activeTab, setActiveTab] = useState('all') // 'all', 'event-promotional', 'social-media-editorial'
  const [activeImageModal, setActiveImageModal] = useState(null) // { title, images, currentIndex }

  // Horizontal scroll tabs state & refs
  const tabsRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const isDownRef = useRef(false)
  const startXRef = useRef(0)
  const scrollLeftRef = useRef(0)
  const hasDraggedRef = useRef(false)

  const checkTabsScroll = () => {
    if (!tabsRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current
    setCanScrollLeft(scrollLeft > 6)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 6)
  }

  useEffect(() => {
    const el = tabsRef.current
    if (!el) return

    checkTabsScroll()

    const handleScroll = () => checkTabsScroll()

    // Smooth horizontal wheel scroll
    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) > 0) {
        const atLeft = el.scrollLeft <= 0 && e.deltaY < 0
        const atRight = el.scrollLeft >= el.scrollWidth - el.clientWidth && e.deltaY > 0
        if (!atLeft && !atRight) {
          e.preventDefault()
          el.scrollLeft += e.deltaY * 0.9
        }
      }
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    el.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('resize', checkTabsScroll)

    return () => {
      el.removeEventListener('scroll', handleScroll)
      el.removeEventListener('wheel', handleWheel)
      window.removeEventListener('resize', checkTabsScroll)
    }
  }, [])

  const scrollTabs = (direction) => {
    if (!tabsRef.current) return
    const offset = direction === 'left' ? -260 : 260
    tabsRef.current.scrollBy({ left: offset, behavior: 'smooth' })
  }

  const handleMouseDown = (e) => {
    if (!tabsRef.current) return
    isDownRef.current = true
    hasDraggedRef.current = false
    startXRef.current = e.pageX - tabsRef.current.offsetLeft
    scrollLeftRef.current = tabsRef.current.scrollLeft
  }

  const handleMouseLeave = () => {
    isDownRef.current = false
  }

  const handleMouseUp = () => {
    isDownRef.current = false
  }

  const handleMouseMove = (e) => {
    if (!isDownRef.current || !tabsRef.current) return
    const x = e.pageX - tabsRef.current.offsetLeft
    const walk = x - startXRef.current
    if (Math.abs(walk) > 4) {
      hasDraggedRef.current = true
    }
    tabsRef.current.scrollLeft = scrollLeftRef.current - walk
  }

  const handleTabClick = (id) => {
    if (hasDraggedRef.current) {
      hasDraggedRef.current = false
      return
    }
    setActiveTab(id)
  }

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Filter categories to display
  const displayedCategories = activeTab === 'all'
    ? designCategoriesData
    : designCategoriesData.filter((cat) => cat.id === activeTab)

  // Lightbox handlers
  const openLightbox = (categoryTitle, images, index) => {
    setActiveImageModal({ title: categoryTitle, images, currentIndex: index })
  }

  const closeLightbox = () => {
    setActiveImageModal(null)
  }

  const prevImage = (e) => {
    e?.stopPropagation()
    if (!activeImageModal) return
    setActiveImageModal((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
    }))
  }

  const nextImage = (e) => {
    e?.stopPropagation()
    if (!activeImageModal) return
    setActiveImageModal((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length
    }))
  }

  // Handle keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activeImageModal) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'ArrowRight') nextImage()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeImageModal])

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#0A213D] selection:bg-[#FFB800] selection:text-[#0A213D]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-10 md:py-16">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-[#0A213D] hover:text-[#FFB800] transition-colors group px-4 py-2 rounded-full bg-white border border-neutral-200/90 shadow-2xs hover:shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Kembali ke Beranda Portfolio</span>
          </Link>
        </div>

        {/* ========================================================== */}
        {/* HERO SECTION: SLEEK EDITORIAL BANNER (MATCHING 3D LAYOUT) */}
        {/* ========================================================== */}
        <div className="relative mb-12">
          {/* Decorative Corner Sunbursts (Top-Left & Bottom-Left) */}
          <div className="absolute -top-8 -left-8 sm:-top-12 sm:-left-12 w-28 h-28 sm:w-36 sm:h-36 pointer-events-none z-0">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#0A213D]/25" fill="none">
              {Array.from({ length: 36 }).map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={50 + 48 * Math.cos((i * 10 * Math.PI) / 180)}
                  y2={50 + 48 * Math.sin((i * 10 * Math.PI) / 180)}
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
              ))}
              <circle cx="50" cy="50" r="14" fill="#0A213D" fillOpacity="0.06" />
            </svg>
          </div>

          <div className="absolute -bottom-8 -left-4 sm:-bottom-10 sm:-left-8 w-24 h-24 sm:w-32 sm:h-32 pointer-events-none z-0">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#0A213D]/20" fill="none">
              {Array.from({ length: 32 }).map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={50 + 46 * Math.cos((i * 11.25 * Math.PI) / 180)}
                  y2={50 + 46 * Math.sin((i * 11.25 * Math.PI) / 180)}
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
              ))}
              <circle cx="50" cy="50" r="12" fill="#0A213D" fillOpacity="0.05" />
            </svg>
          </div>

          {/* Main Card Container with Soft Ice-Blue Gradient */}
          <div className="relative z-10 bg-gradient-to-br from-[#EAF0F6] via-[#F4F8FA] to-[#E3ECF3] rounded-3xl md:rounded-[2.5rem] border border-white/80 shadow-xl shadow-slate-900/5 p-6 sm:p-10 lg:p-12 overflow-hidden">
            {/* Subtle card surface lighting */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFB800]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              
              {/* ====================================================== */}
              {/* LEFT COLUMN: TITLE & INTRO                             */}
              {/* ====================================================== */}
              <div className="lg:col-span-6 flex flex-col items-start pr-0 lg:pr-4">
                <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#0A213D]/70 uppercase font-sans mb-3">
                  Desain Grafis &amp; Media Digital
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0A213D] uppercase leading-[1.05] mb-5">
                  VISUAL<br />
                  <span className="text-[#0A213D] relative inline-block underline decoration-[#FFB800] decoration-4 underline-offset-8">
                    DESIGN.
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed mb-8 font-normal">
                  Koleksi karya desain grafis terpadu: perancangan publikasi acara skala besar, konten media sosial &amp; editorial, gerbang gantry event, hingga seni poster sinematik siap cetak.
                </p>

                {/* Stylish Pill Button (Matching 3D Layout) */}
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#category-selector"
                    className="inline-flex items-center gap-3 bg-[#0A213D] text-white pl-2.5 pr-6 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase hover:bg-[#122e54] transition-all shadow-lg shadow-[#0A213D]/25 group"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#FFB800] text-[#0A213D] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span>Jelajahi Proyek</span>
                  </a>

                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#0A213D] hover:text-[#FFB800] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Ke Beranda</span>
                  </Link>
                </div>
              </div>

              {/* ====================================================== */}
              {/* CENTER-RIGHT: VERTICAL CARD & FLYING DESIGN TOOLS      */}
              {/* ====================================================== */}
              <div className="lg:col-span-5 relative flex justify-center items-center py-6 sm:py-8 lg:py-4">
                <div className="relative w-full max-w-[320px] sm:max-w-[350px] flex justify-center items-center min-h-[340px] sm:min-h-[380px]">
                  
                  {/* The Vertical Deep Navy Pillar */}
                  <div className="w-48 sm:w-56 h-[320px] sm:h-[360px] bg-[#0A213D] rounded-3xl sm:rounded-[2rem] shadow-2xl shadow-[#0A213D]/30 border border-blue-900/40 relative flex flex-col justify-between items-center p-5 overflow-hidden">
                    {/* Subtle Top Label inside pillar */}
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FFB800] font-bold">
                      Workflow Design
                    </span>

                    {/* Subtle Isometric Grid lines inside pillar */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                    {/* Bottom Dots Indicator */}
                    <div className="flex items-center gap-1.5 z-10">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    </div>
                  </div>

                  {/* 3 FLYING TOOLS OVERLAPPING THE PILLAR */}
                  {/* Tool 1: Inkscape (Flying Top-Left) */}
                  <motion.div
                    animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                    transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
                    className="absolute -top-3 -left-4 sm:-left-8 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-white shadow-xl shadow-slate-900/15 flex items-center gap-3 cursor-default hover:scale-105 transition-transform"
                  >
                    <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center p-1.5 shrink-0 border border-neutral-200">
                      <img src={inkscapeIcon} alt="Inkscape" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0A213D] leading-tight">Inkscape</p>
                      <span className="text-[10px] font-semibold text-neutral-500 block leading-tight">Vektor &amp; Cetak</span>
                    </div>
                  </motion.div>

                  {/* Tool 2: Canva Pro (Flying Prominent Center-Right) */}
                  <motion.div
                    animate={{ y: [0, 12, 0], rotate: [2, -2, 2] }}
                    transition={{ repeat: Infinity, duration: 5.4, ease: 'easeInOut', delay: 0.3 }}
                    className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-8 z-30 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border-2 border-[#FFB800] shadow-2xl shadow-amber-500/20 flex items-center gap-3.5 cursor-default hover:scale-105 transition-transform"
                  >
                    <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center p-2 shrink-0 border border-teal-200">
                      <img src={canvaIcon} alt="Canva Pro" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[9px] font-mono font-bold uppercase text-amber-700">Real-Time</span>
                      </div>
                      <p className="text-xs sm:text-sm font-black text-[#0A213D] leading-tight">Canva Pro</p>
                      <span className="text-[10px] font-semibold text-neutral-500 block leading-tight">Tata Letak &amp; Desain</span>
                    </div>
                  </motion.div>

                  {/* Tool 3: Affinity (Flying Bottom-Left) */}
                  <motion.div
                    animate={{ y: [0, -8, 0], rotate: [-3, 1, -3] }}
                    transition={{ repeat: Infinity, duration: 5.1, ease: 'easeInOut', delay: 0.6 }}
                    className="absolute -bottom-3 -left-2 sm:-left-6 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-white shadow-xl shadow-slate-900/15 flex items-center gap-3 cursor-default hover:scale-105 transition-transform"
                  >
                    <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border border-neutral-200 shadow-2xs">
                      <img src={affinityIcon} alt="Affinity" className="w-full h-full object-cover rounded-lg" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0A213D] leading-tight">Affinity</p>
                      <span className="text-[10px] font-semibold text-neutral-500 block leading-tight">Aset Kreatif</span>
                    </div>
                  </motion.div>

                </div>
              </div>

              {/* ====================================================== */}
              {/* FAR RIGHT: VERTICAL "TOOLS PALETTE" BAR                */}
              {/* ====================================================== */}
              <div className="lg:col-span-1 hidden lg:flex flex-col items-center justify-center gap-5 py-2 border-l border-[#0A213D]/10 pl-4">
                {/* 5 Color Dots (Matching Palette & Tools) */}
                <div className="flex flex-col items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800] ring-2 ring-[#FFB800]/40 shadow-xs" title="Amber Accent" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0A213D] ring-2 ring-[#0A213D]/30 shadow-xs" title="Deep Navy" />
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-rose-500/30 shadow-xs" title="Editorial Rose" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00C4CC] ring-2 ring-teal-400/30 shadow-xs" title="Canva Teal" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white ring-2 ring-neutral-300 shadow-xs" title="Clean White" />
                </div>

                {/* Vertical Text Label */}
                <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#0A213D]/50 uppercase [writing-mode:vertical-rl] rotate-180 select-none">
                  PERANGKAT DESAIN
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* ========================================================== */}
        {/* CATEGORY SWITCHER PILLS (STICKY / FILTER)                  */}
        {/* ========================================================== */}
        {/* ========================================================== */}
        {/* CATEGORY SWITCHER PILLS (SLIDEABLE / FILTER)               */}
        {/* ========================================================== */}
        <div id="category-selector" className="mb-12 scroll-mt-28">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">Bidang Desain Grafis</span>
              <h2 className="text-xl md:text-2xl font-bold text-neutral-900 tracking-tight">
                Pilih Kategori Portofolio
              </h2>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
              <span className="text-xs font-mono text-neutral-500 bg-neutral-100 px-3 py-1.5 rounded-full border border-neutral-200/60">
                Menampilkan {displayedCategories.length} dari {designCategoriesData.length} Bidang Desain
              </span>

              {/* Prev / Next Scroll Buttons (Slide Navigation) */}
              <div className="flex items-center gap-1 bg-neutral-100/80 p-1 rounded-full border border-neutral-200/80">
                <button
                  type="button"
                  onClick={() => scrollTabs('left')}
                  disabled={!canScrollLeft}
                  aria-label="Slide ke kiri"
                  title="Slide ke kiri"
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer',
                    canScrollLeft
                      ? 'bg-white text-[#0A213D] shadow-2xs hover:bg-[#FFB800] hover:text-[#0A213D]'
                      : 'text-neutral-300 opacity-40 cursor-not-allowed'
                  )}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTabs('right')}
                  disabled={!canScrollRight}
                  aria-label="Slide ke kanan"
                  title="Slide ke kanan"
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer',
                    canScrollRight
                      ? 'bg-white text-[#0A213D] shadow-2xs hover:bg-[#FFB800] hover:text-[#0A213D]'
                      : 'text-neutral-300 opacity-40 cursor-not-allowed'
                  )}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Slideable Tabs Wrapper with Left/Right Fade Gradients & Drag/Touch Support */}
          <div className="relative group/tabs">
            {/* Left fade gradient */}
            {canScrollLeft && (
              <div className="absolute left-0 top-0 bottom-2 w-8 sm:w-12 bg-gradient-to-r from-[#FDFDFD] via-[#FDFDFD]/90 to-transparent pointer-events-none z-10" />
            )}

            {/* Right fade gradient */}
            {canScrollRight && (
              <div className="absolute right-0 top-0 bottom-2 w-8 sm:w-12 bg-gradient-to-l from-[#FDFDFD] via-[#FDFDFD]/90 to-transparent pointer-events-none z-10" />
            )}

            <div
              ref={tabsRef}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-3 pt-1 scroll-smooth select-none cursor-grab active:cursor-grabbing touch-pan-x [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:bg-neutral-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-track]:bg-neutral-100/60 [&::-webkit-scrollbar-track]:rounded-full"
            >
              <button
                type="button"
                onClick={() => handleTabClick('all')}
                className={cn(
                  'shrink-0 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer select-none flex items-center gap-2',
                  activeTab === 'all'
                    ? 'bg-[#0A213D] text-white shadow-sm ring-2 ring-[#0A213D]/20'
                    : 'bg-white text-neutral-600 hover:text-neutral-900 border border-neutral-200 hover:bg-neutral-50'
                )}
              >
                <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800] shrink-0" />
                <span className="sm:hidden">Semua ({designCategoriesData.length})</span>
                <span className="hidden sm:inline">Semua Bidang ({designCategoriesData.length} Kategori)</span>
              </button>

              {designCategoriesData.map((cat) => {
                const getCategoryIcon = (id) => {
                  switch (id) {
                    case 'event-promotional':
                      return <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800] shrink-0" />
                    case 'social-editorial':
                    case 'sosial-media-design':
                      return <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800] shrink-0" />
                    case 'gate-entrance':
                      return <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800] shrink-0" />
                    case 'poster-art':
                      return <Palette className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800] shrink-0" />
                    default:
                      return <FolderOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800] shrink-0" />
                  }
                }

                const getShortTitle = (title) => {
                  if (title.includes('Event & Promotional')) return 'Event & Promo'
                  if (title.includes('Editorial Design')) return 'Editorial Design'
                  if (title.includes('Event Gate')) return 'Gate & Entrance'
                  if (title.includes('Poster Art')) return 'Poster Art'
                  return title
                }

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleTabClick(cat.id)}
                    className={cn(
                      'shrink-0 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer select-none flex items-center gap-2',
                      activeTab === cat.id
                        ? 'bg-[#0A213D] text-white shadow-sm ring-2 ring-[#0A213D]/20'
                        : 'bg-white text-neutral-600 hover:text-neutral-900 border border-neutral-200 hover:bg-neutral-50'
                    )}
                  >
                    {getCategoryIcon(cat.id)}
                    <span className="sm:hidden">{getShortTitle(cat.title)} ({cat.items.length})</span>
                    <span className="hidden sm:inline">{cat.title} ({cat.items.length})</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* ========================================================== */}
        {/* 2 MAIN CATEGORY SECTIONS (EVENT & PROMOTION + SOCIAL MEDIA) */}
        {/* ========================================================== */}
        <div className="space-y-20">
          {displayedCategories.map((category, catIndex) => (
            <motion.section
              key={category.id}
              id={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="bg-white rounded-3xl border border-neutral-200/90 p-6 md:p-8 lg:p-10 shadow-sm scroll-mt-24"
            >
              {/* Category Header Card */}
              <div className="pb-8 border-b border-neutral-100">
                <div className="max-w-4xl">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#0A213D] text-white">
                      {category.badge}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200 flex items-center gap-1.5">
                      <FolderOpen className="w-3.5 h-3.5 text-amber-600" />
                      <span>Folder: {category.folderName}</span>
                    </span>
                    <span className="text-xs font-mono text-neutral-500">
                      {category.items.length} Karya Visual
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A213D] tracking-tight mb-2.5">
                    {category.title}
                  </h3>

                  <p className="text-sm sm:text-base font-semibold text-neutral-700 mb-2">
                    {category.summary}
                  </p>

                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-3xl">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Gallery Title & Indicator */}
              <div className="pt-8 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
                    <FileImage className="w-4 h-4 text-[#FFB800]" />
                    <span>Koleksi Foto &amp; Artwork ({category.items.length} Karya)</span>
                  </h4>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Semua karya dari folder <span className="font-mono text-neutral-700">{category.folderName}</span>
                  </p>
                </div>
                <span className="text-[11px] text-neutral-400 italic">
                  Klik gambar untuk melihat resolusi penuh (Full Lightbox)
                </span>
              </div>

              {/* Grid of Photos / Artworks (with optional right-side Phone Mockup Showcase) */}
              {category.items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/70 p-10 text-center text-neutral-500">
                  <FileImage className="w-8 h-8 text-neutral-300 mx-auto mb-2.5" />
                  <p className="text-sm font-semibold text-neutral-700">Koleksi karya segera hadir</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    Tambahkan gambar ke folder <span className="font-mono text-neutral-600">{category.folderName}</span> untuk menampilkannya di sini.
                  </p>
                </div>
              ) : category.showcaseImage ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left: 3x3 Feed Grid */}
                  <div className={cn('lg:col-span-7 grid', category.gridCols || 'grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4')}>
                    {category.items.map((item, itemIdx) => (
                      <div
                        key={item.id}
                        onClick={() =>
                          openLightbox(
                            `${category.title} — ${item.title}`,
                            category.items.map((i) => i.image),
                            itemIdx
                          )
                        }
                        className={cn(
                          'group relative rounded-xl sm:rounded-2xl overflow-hidden border border-neutral-200/90 shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-0.5',
                          category.cardAspect || 'aspect-[3/4] bg-neutral-900'
                        )}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className={cn(
                            'w-full h-full group-hover:scale-103 transition-transform duration-500 ease-out',
                            category.imageFit || 'object-cover'
                          )}
                          loading="lazy"
                        />

                        {/* Subtle dark gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3 text-white">
                          <div className="self-end bg-white/95 text-[#0A213D] p-1.5 rounded-full shadow-md">
                            <Maximize2 className="w-3 h-3" />
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-[#FFB800] uppercase font-bold tracking-wider">
                              {item.categoryTag}
                            </span>
                            <p className="text-xs font-bold leading-tight mt-0.5 line-clamp-2">{item.title}</p>
                          </div>
                        </div>

                        {/* Number Index */}
                        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-white/90 group-hover:opacity-0 transition-opacity">
                          0{itemIdx + 1}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right: Phone Mockup Showcase */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center lg:sticky lg:top-28">
                    <div
                      onClick={() =>
                        openLightbox(
                          `${category.title} — ${category.showcaseCaption || 'Preview Mockup'}`,
                          [category.showcaseImage, ...category.items.map((i) => i.image)],
                          0
                        )
                      }
                      className="group relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-full rounded-3xl bg-gradient-to-br from-[#F4F6FA] via-[#FAFAFA] to-[#EEF2F7] border border-neutral-200/80 p-5 sm:p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-xl transition-all duration-300"
                    >
                      <img
                        src={category.showcaseImage}
                        alt={category.showcaseCaption || category.title}
                        className="w-full max-h-[540px] object-contain drop-shadow-2xl group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                        loading="lazy"
                      />
                      {category.showcaseCaption && (
                        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-neutral-200/80 text-[11px] font-semibold text-[#0A213D] shadow-2xs">
                          <Share2 className="w-3.5 h-3.5 text-[#FFB800]" />
                          <span>{category.showcaseCaption}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className={cn('grid gap-6', category.gridCols || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3')}>
                  {category.items.map((item, itemIdx) => (
                    <div
                      key={item.id}
                      onClick={() =>
                        openLightbox(
                          `${category.title} — ${item.title}`,
                          category.items.map((i) => i.image),
                          itemIdx
                        )
                      }
                      className={cn(
                        'group relative rounded-2xl overflow-hidden border border-neutral-200/90 shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-0.5',
                        category.cardAspect || 'aspect-[4/5] bg-neutral-900'
                      )}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className={cn(
                          'w-full h-full group-hover:scale-103 transition-transform duration-500 ease-out',
                          category.imageFit || 'object-cover'
                        )}
                        loading="lazy"
                      />

                      {/* Subtle dark gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-4 text-white">
                        <div className="self-end bg-white/95 text-[#0A213D] p-2 rounded-full shadow-md">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-[#FFB800] uppercase font-bold tracking-wider">
                            {item.categoryTag}
                          </span>
                          <p className="text-sm font-bold leading-tight mt-0.5">{item.title}</p>
                        </div>
                      </div>

                      {/* Category Tag Badge */}
                      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono text-white/95 group-hover:opacity-0 transition-opacity">
                        {item.categoryTag}
                      </div>

                      {/* Number Index */}
                      <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-white/90 group-hover:opacity-0 transition-opacity">
                        0{itemIdx + 1}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          ))}
        </div>

        {/* ========================================================== */}
        {/* BOTTOM CTA / INQUIRY BANNER                               */}
        {/* ========================================================== */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-[#0A213D] text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
          <div className="max-w-xl">
            <span className="text-xs font-mono uppercase tracking-wider text-[#FFB800] font-bold">
              Kolaborasi Desain Grafis &amp; Publikasi
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 mb-2">
              Punya Kebutuhan Desain Event, Gate, Social Media, atau Poster Sinematik?
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Mulai dari perancangan materi publikasi konser, gerbang masuk event (Event Gate &amp; Entrance),
              poster film sinematik &amp; tribute wisuda, hingga paket visual feed media sosial yang konsisten dan berdampak.
            </p>
            <div className="flex items-center gap-3 mt-3 text-xs text-neutral-300 font-mono flex-wrap">
              <span>dimdimcraft.id@gmail.com</span>
              <span>•</span>
              <span>+62 819-5912-5564</span>
            </div>
          </div>

          <div className="flex flex-row items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href="https://wa.me/6281959125564"
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#FFB800] hover:bg-[#e5a600] text-[#0A213D] font-bold px-4 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap text-center"
            >
              <span>Chat via WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </a>
            <a
              href="mailto:dimdimcraft.id@gmail.com"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm transition-colors border border-white/15 whitespace-nowrap text-center"
            >
              <span>Kirim Email</span>
            </a>
          </div>
        </div>
      </main>

      {/* ============================================================ */}
      {/* FULLSCREEN LIGHTBOX MODAL WITH ZOOM & CONTROLS               */}
      {/* ============================================================ */}
      <AnimatePresence>
        {activeImageModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Top Toolbar */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-20">
              <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-xs font-medium max-w-[80vw] truncate">
                <span className="font-bold">{activeImageModal.title}</span>
                <span className="text-neutral-400 ml-2 font-mono">
                  ({activeImageModal.currentIndex + 1} / {activeImageModal.images.length})
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                className="bg-white/15 hover:bg-white/30 text-white p-2.5 rounded-full backdrop-blur-md border border-white/20 transition-all cursor-pointer"
                title="Tutup (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Prev Image Button */}
            {activeImageModal.images.length > 1 && (
              <button
                type="button"
                onClick={prevImage}
                aria-label="Foto Sebelumnya"
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 bg-white/15 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md border border-white/20 transition-all cursor-pointer hover:scale-110"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Next Image Button */}
            {activeImageModal.images.length > 1 && (
              <button
                type="button"
                onClick={nextImage}
                aria-label="Foto Selanjutnya"
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 bg-white/15 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md border border-white/20 transition-all cursor-pointer hover:scale-110"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Modal Image */}
            <motion.div
              key={activeImageModal.currentIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] flex items-center justify-center p-2"
            >
              <img
                src={activeImageModal.images[activeImageModal.currentIndex]}
                alt={activeImageModal.title}
                className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer with Social Icons */}
      <Footer
        subtitle="Visual & Digital Designer — Graphic, Branding & Editorial Design"
        links={[
          { label: 'Beranda', to: '/' },
          { label: '3D Layout', to: '/work/3d-portfolio' },
          { label: 'Website', to: '/work/website-portfolio' },
          { label: 'Kontak', to: '/#contact' },
        ]}
      />
    </div>
  )
}
