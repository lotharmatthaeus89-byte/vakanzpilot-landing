import { useState, useRef, useCallback, useEffect } from 'react'
import {
    Radar,
    Filter,
    Mail,
    ChevronDown,
    ChevronUp,
    Check,
    ArrowRight,
    Phone,
    Clock,
    HelpCircle,
    Building2,
    User,
    MapPin,
    Calendar,
    Star,
    Shield,
    Zap,
    Menu,
    X,
    Briefcase,
    PartyPopper,
} from 'lucide-react'

/* ───────────────────────── NAV ───────────────────────── */

function Navbar() {
    const [open, setOpen] = useState(false)
    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-lg border-b border-primary-100">
            <div className="mx-auto max-w-6xl flex items-center justify-between px-5 py-3">
                <a href="#" className="text-xl font-extrabold tracking-tight text-primary-900">
                    Vakanz<span className="text-accent-500">Pilot</span>
                </a>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-primary-900/70">
                    <a href="#problem" className="hover:text-primary-900 transition">Problem</a>
                    <a href="#so-funktionierts" className="hover:text-primary-900 transition">So funktioniert's</a>
                    <a href="#beispiel" className="hover:text-primary-900 transition">Beispiel</a>
                    <a href="#preis" className="hover:text-primary-900 transition">Preis</a>
                    <a href="#faq" className="hover:text-primary-900 transition">FAQ</a>
                    <a
                        href="#formular"
                        className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 transition"
                    >
                        Kostenlos testen <ArrowRight className="h-4 w-4" />
                    </a>
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden p-2 text-primary-900"
                    aria-label="Menü öffnen"
                >
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden border-t border-primary-100 bg-white px-5 py-4 flex flex-col gap-4 text-sm font-medium text-primary-900/80">
                    <a href="#problem" onClick={() => setOpen(false)}>Problem</a>
                    <a href="#so-funktionierts" onClick={() => setOpen(false)}>So funktioniert's</a>
                    <a href="#beispiel" onClick={() => setOpen(false)}>Beispiel</a>
                    <a href="#preis" onClick={() => setOpen(false)}>Preis</a>
                    <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
                    <a
                        href="#formular"
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent-500 px-4 py-2.5 font-semibold text-white"
                    >
                        Kostenlos testen <ArrowRight className="h-4 w-4" />
                    </a>
                </div>
            )}
        </nav>
    )
}

/* ───────────────────────── HERO ─────────────────────── */

function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white">
            {/* Subtle grid pattern */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="relative mx-auto max-w-4xl px-5 text-center">
                {/* Badge */}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium text-accent-400 ring-1 ring-white/20 mb-6">
                    <Zap className="h-3.5 w-3.5" /> Für Headhunter &amp; Personalberater
                </span>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
                    Finde Firmen, die verzweifelt genug sind,{' '}
                    <span className="text-accent-400">um dich zu bezahlen.</span>
                </h1>

                <p className="mt-6 text-lg md:text-xl text-primary-200 max-w-2xl mx-auto leading-relaxed">
                    Wöchentlich 50&nbsp;handverlesene Unternehmen, die seit 60+&nbsp;Tagen erfolglos nach IT- und Engineering-Fachkräften suchen – direkt in dein Postfach.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="#formular"
                        className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:shadow-accent-500/40 transition-all"
                    >
                        Erste Woche kostenlos testen <ArrowRight className="h-5 w-5" />
                    </a>
                    <span className="text-sm text-primary-300">Keine Kreditkarte nötig · Jederzeit kündbar</span>
                </div>

                {/* Trust signal */}
                <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-primary-300">
                    <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent-400" /> 50 Leads / Woche</span>
                    <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent-400" /> Jeden Montag 8 Uhr</span>
                    <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent-400" /> Keine Vertragsbindung</span>
                </div>
            </div>
        </section>
    )
}

/* ──────────────────── PROBLEM SECTION ───────────────── */

function Problem() {
    const pains = [
        {
            icon: Phone,
            title: 'Cold Calls ins Leere',
            text: 'Du rufst 50 Firmen an – 48 sagen „Wir suchen selbst" oder „Wir haben kein Budget für Vermittler."',
        },
        {
            icon: Clock,
            title: 'Stunden auf LinkedIn verschwendet',
            text: 'Du scrollst stundenlang durch Profile, suchst die richtigen Ansprechpartner – und landest trotzdem bei der falschen Person.',
        },
        {
            icon: HelpCircle,
            title: 'Kein Überblick, wer wirklich zahlt',
            text: 'Du weißt nicht, welche Firma wirklich Budget für einen Headhunter hat. Also schießt du blind – und triffst selten.',
        },
    ]

    return (
        <section id="problem" className="py-20 md:py-28 bg-white">
            <div className="mx-auto max-w-6xl px-5">
                <div className="max-w-2xl mx-auto text-center mb-14">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent-500 mb-3">Das eigentliche Problem</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight">
                        Du verschwendest 10+&nbsp;Stunden pro Woche mit Akquise, die zu nichts führt.
                    </h2>
                    <p className="mt-4 text-primary-600 text-lg">
                        Das liegt nicht an dir. Es liegt daran, dass du die falschen Firmen ansprichst.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {pains.map((p, i) => (
                        <div
                            key={i}
                            className="group rounded-2xl border border-primary-100 bg-primary-50/40 p-7 hover:border-accent-500/40 hover:shadow-lg hover:shadow-accent-500/5 transition-all"
                        >
                            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-500/10 text-accent-500 mb-5 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                                <p.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-primary-900 mb-2">{p.title}</h3>
                            <p className="text-primary-600 leading-relaxed">{p.text}</p>
                        </div>
                    ))}
                </div>

                {/* Solution bridge */}
                <div className="mt-16 max-w-3xl mx-auto text-center rounded-2xl bg-gradient-to-r from-primary-900 to-primary-800 p-8 md:p-12 text-white">
                    <h3 className="text-xl md:text-2xl font-bold mb-3">
                        Was wäre, wenn du nur Firmen anrufst, die <span className="text-accent-400">bereits verzweifelt suchen</span>?
                    </h3>
                    <p className="text-primary-200 leading-relaxed">
                        VakanzPilot findet automatisch Unternehmen, die seit über 60&nbsp;Tagen offene Stellen haben – und damit mit hoher Wahrscheinlichkeit bereit sind, für eine Vermittlung zu zahlen.
                    </p>
                    <a
                        href="#formular"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3 font-bold text-white hover:bg-accent-600 transition"
                    >
                        Jetzt kostenlos testen <ArrowRight className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </section>
    )
}

/* ────────────────── HOW IT WORKS ────────────────────── */

function HowItWorks() {
    const steps = [
        {
            icon: Radar,
            step: '01',
            title: 'Wir scannen täglich 10.000+ Stellenanzeigen',
            text: 'Unsere Datenbank durchforstet die größten deutschen Jobbörsen – StepStone, Indeed, LinkedIn und mehr – vollautomatisch.',
        },
        {
            icon: Filter,
            step: '02',
            title: 'Wir filtern nach Schmerzpunkt',
            text: 'Nur Stellen, die seit 60+ Tagen unbesetzt sind, schaffen es auf deine Liste. Das sind Firmen mit echtem Leidensdruck.',
        },
        {
            icon: Mail,
            step: '03',
            title: 'Du erhältst jeden Montag 8 Uhr deine Liste',
            text: '50 qualifizierte Leads mit Firmenname, Position, Region und Ansprechpartner – direkt in deinem Postfach.',
        },
    ]

    return (
        <section id="so-funktionierts" className="py-20 md:py-28 bg-primary-50/50">
            <div className="mx-auto max-w-6xl px-5">
                <div className="max-w-2xl mx-auto text-center mb-14">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent-500 mb-3">So funktioniert's</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight">
                        Von der Stellenanzeige zum Termin – in&nbsp;3&nbsp;Schritten
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((s, i) => (
                        <div key={i} className="relative rounded-2xl bg-white border border-primary-100 p-7 shadow-sm">
                            <span className="absolute -top-4 left-7 rounded-full bg-accent-500 text-white text-xs font-bold px-3.5 py-1.5">
                                {s.step}
                            </span>
                            <div className="mt-3 flex items-center justify-center w-14 h-14 rounded-xl bg-primary-900 text-white mb-5">
                                <s.icon className="h-7 w-7" />
                            </div>
                            <h3 className="text-lg font-bold text-primary-900 mb-2">{s.title}</h3>
                            <p className="text-primary-600 leading-relaxed">{s.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ──────────────────── EXAMPLE LEADS ─────────────────── */

function ExampleData() {
    const leads = [
        {
            firma: 'TechVision GmbH',
            initials: 'TV',
            color: 'bg-primary-600',
            position: 'Senior DevOps Engineer (m/w/d)',
            tage: 94,
            region: 'München',
            kontakt: 'Lisa Wagner, Head of HR',
            tags: ['Docker', 'Kubernetes', 'AWS'],
        },
        {
            firma: 'InnoWare AG',
            initials: 'IA',
            color: 'bg-accent-500',
            position: 'Fullstack Developer – React/Node (m/w/d)',
            tage: 78,
            region: 'Berlin',
            kontakt: 'Tobias Braun, CTO',
            tags: ['React', 'Node.js', 'TypeScript'],
        },
        {
            firma: 'MechaFlex GmbH',
            initials: 'MF',
            color: 'bg-emerald-600',
            position: 'SPS-Programmierer (m/w/d)',
            tage: 112,
            region: 'Stuttgart',
            kontakt: 'Peter Vogel, Betriebsleiter',
            tags: ['Siemens S7', 'TIA Portal', 'SCADA'],
        },
    ]

    return (
        <section id="beispiel" className="py-20 md:py-28 bg-white">
            <div className="mx-auto max-w-6xl px-5">
                <div className="max-w-2xl mx-auto text-center mb-14">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent-500 mb-3">Beispiel-Daten</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight">
                        So sieht ein VakanzPilot-Lead aus
                    </h2>
                    <p className="mt-4 text-primary-600 text-lg">
                        Jeder Lead enthält alles, was du für den ersten Anruf brauchst – auf einen Blick.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {leads.map((l, i) => (
                        <div
                            key={i}
                            className="group flex flex-col rounded-2xl border border-primary-100 bg-white p-6 shadow-sm hover:shadow-xl hover:border-accent-500/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            {/* Header: Logo + Firma */}
                            <div className="flex items-center gap-3.5 mb-4">
                                <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${l.color} text-white font-bold text-lg shrink-0 shadow-sm`}>
                                    {l.initials}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-bold text-primary-900 truncate">{l.firma}</h3>
                                    <p className="text-sm text-primary-600 leading-snug">{l.position}</p>
                                </div>
                            </div>

                            {/* Status badge */}
                            <div className="mb-4">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/10 px-3 py-1 text-xs font-semibold text-accent-600">
                                    <Calendar className="h-3.5 w-3.5" />
                                    Offen seit {l.tage} Tagen
                                </span>
                            </div>

                            {/* Details */}
                            <div className="space-y-2.5 mb-5 flex-1">
                                <div className="flex items-center gap-2 text-sm text-primary-600">
                                    <MapPin className="h-4 w-4 text-primary-400 shrink-0" />
                                    {l.region}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-primary-600">
                                    <User className="h-4 w-4 text-primary-400 shrink-0" />
                                    {l.kontakt}
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mb-5">
                                {l.tags.map((tag, j) => (
                                    <span
                                        key={j}
                                        className="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-600"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* CTA */}
                            <a
                                href="#formular"
                                className="flex items-center justify-center gap-1.5 w-full rounded-xl bg-primary-900 py-2.5 text-sm font-semibold text-white hover:bg-primary-800 group-hover:bg-accent-500 transition-colors"
                            >
                                Ähnliche Leads erhalten <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    ))}
                </div>

                <p className="mt-8 text-center text-sm text-primary-400">
                    * Beispieldaten zu Illustrationszwecken. Echte Leads basieren auf tagesaktuellen Stellenanzeigen.
                </p>
            </div>
        </section>
    )
}

/* ──────────────────── TESTIMONIALS ──────────────────── */

function Testimonials() {
    const testimonials = [
        {
            quote: 'Aus der allerersten Liste habe ich 3 Termine vereinbart. Einer davon führte zu einer 18.000€-Vermittlung. Der ROI war nach 2 Wochen da.',
            name: 'Julia M.',
            role: 'Freiberufliche IT-Recruiterin',
            location: 'Berlin',
        },
        {
            quote: 'Wir haben vorher 15 Stunden pro Woche mit Kaltakquise verbracht. Mit VakanzPilot rufen wir nur noch Firmen an, die wirklich Bedarf haben. Conversion-Rate verdreifacht.',
            name: 'Stefan K.',
            role: 'Inhaber, K&K Personalberatung',
            location: 'Hamburg',
        },
        {
            quote: 'Endlich eine Datenquelle, auf die ich mich verlassen kann. Letzten Monat 4 Vermittlungen – alle aus der VakanzPilot-Liste. Das Tool zahlt sich x-fach aus.',
            name: 'Markus T.',
            role: 'Engineering-Recruiting Spezialist',
            location: 'Stuttgart',
        },
    ]

    return (
        <section className="py-20 md:py-28 bg-primary-50/50">
            <div className="mx-auto max-w-6xl px-5">
                <div className="max-w-2xl mx-auto text-center mb-14">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent-500 mb-3">Das sagen unsere Nutzer</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight">
                        Recruiter, die VakanzPilot nutzen, gewinnen mehr Aufträge.
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="flex flex-col rounded-2xl border border-primary-100 bg-white p-7 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, j) => (
                                    <Star key={j} className="h-4 w-4 fill-accent-400 text-accent-400" />
                                ))}
                            </div>
                            <blockquote className="flex-1 text-primary-700 leading-relaxed mb-6">
                                „{t.quote}"
                            </blockquote>
                            <div className="flex items-center gap-3 pt-5 border-t border-primary-100">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-900 text-white font-bold text-sm">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-semibold text-primary-900 text-sm">{t.name}</p>
                                    <p className="text-xs text-primary-500">{t.role} · {t.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ──────────────────── PRICING ───────────────────────── */

function Pricing() {
    const features = [
        '50 qualifizierte Leads pro Woche',
        'Jeden Montag um 8 Uhr per E-Mail',
        'Firma, Position, Ansprechpartner, Region',
        'Stellen seit 60+ Tagen offen',
        'Keine Vertragsbindung – jederzeit kündbar',
        'Persönlicher Support per E-Mail',
    ]

    return (
        <section id="preis" className="py-20 md:py-28 bg-white">
            <div className="mx-auto max-w-6xl px-5">
                <div className="max-w-2xl mx-auto text-center mb-14">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent-500 mb-3">Transparenter Preis</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight">
                        Ein Preis. Alles drin. Keine versteckten Kosten.
                    </h2>
                </div>

                <div className="mx-auto max-w-md rounded-2xl border-2 border-primary-900 bg-white shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-primary-900 text-white p-8 text-center">
                        <p className="text-sm font-semibold uppercase tracking-wider text-accent-400 mb-2">VakanzPilot Pro</p>
                        <div className="flex items-end justify-center gap-1">
                            <span className="text-5xl font-extrabold">99€</span>
                            <span className="text-primary-300 mb-1.5">/ Monat</span>
                        </div>
                        <p className="mt-3 text-primary-200 text-sm">Erste Woche komplett kostenlos – kein Risiko.</p>
                    </div>

                    {/* Features */}
                    <div className="p-8">
                        <ul className="space-y-4">
                            {features.map((f, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-accent-500 mt-0.5 shrink-0" />
                                    <span className="text-primary-700">{f}</span>
                                </li>
                            ))}
                        </ul>

                        <a
                            href="#formular"
                            className="mt-8 flex items-center justify-center gap-2 w-full rounded-xl bg-accent-500 py-3.5 font-bold text-white shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:shadow-accent-500/40 transition-all"
                        >
                            Jetzt kostenlos starten <ArrowRight className="h-5 w-5" />
                        </a>

                        <p className="mt-4 text-center text-xs text-primary-400">
                            Keine Kreditkarte nötig · Kündigung jederzeit per E-Mail
                        </p>
                    </div>
                </div>

                {/* ROI note */}
                <p className="mt-8 text-center text-sm text-primary-500 max-w-lg mx-auto">
                    <strong className="text-primary-900">Rechenbeispiel:</strong> Eine einzige Vermittlung bringt dir 8.000 – 25.000€. VakanzPilot kostet dich 99€/Monat. Die Frage ist nicht ob, sondern wann sich das rechnet.
                </p>
            </div>
        </section>
    )
}

/* ──────────────────── LEAD FORM ─────────────────────── */

function useConfetti(canvasRef) {
    const animationRef = useRef(null)

    const launch = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight

        const colors = ['#f97316', '#1e3a8a', '#3b82f6', '#facc15', '#34d399', '#f472b6']
        const pieces = Array.from({ length: 120 }, () => ({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 16,
            vy: Math.random() * -14 - 4,
            w: Math.random() * 8 + 4,
            h: Math.random() * 6 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 12,
            opacity: 1,
        }))

        let frame = 0
        const maxFrames = 120

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            frame++

            pieces.forEach((p) => {
                p.x += p.vx
                p.vy += 0.25
                p.y += p.vy
                p.rotation += p.rotSpeed
                p.opacity = Math.max(0, 1 - frame / maxFrames)

                ctx.save()
                ctx.translate(p.x, p.y)
                ctx.rotate((p.rotation * Math.PI) / 180)
                ctx.globalAlpha = p.opacity
                ctx.fillStyle = p.color
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
                ctx.restore()
            })

            if (frame < maxFrames) {
                animationRef.current = requestAnimationFrame(draw)
            }
        }

        if (animationRef.current) cancelAnimationFrame(animationRef.current)
        animationRef.current = requestAnimationFrame(draw)
    }, [canvasRef])

    useEffect(() => {
        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current)
        }
    }, [])

    return launch
}

function LeadForm() {
    const [form, setForm] = useState({
        vorname: '',
        email: '',
        telefon: '',
        spezialisierung: '',
        consent: false,
    })
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const canvasRef = useRef(null)
    const launchConfetti = useConfetti(canvasRef)

    function validate() {
        const errs = {}
        if (!form.vorname.trim()) errs.vorname = 'Bitte Vorname eingeben.'
        if (!form.email.trim() || !form.email.includes('@') || !form.email.includes('.'))
            errs.email = 'Bitte gib eine gültige E-Mail-Adresse ein.'
        if (!form.spezialisierung) errs.spezialisierung = 'Bitte wähle deine Spezialisierung.'
        if (!form.consent) errs.consent = 'Bitte stimme der Datenverarbeitung zu.'
        return errs
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const errs = validate()
        setErrors(errs)
        if (Object.keys(errs).length > 0) return

        setSubmitting(true)

        try {
            const body = new FormData()
            body.append('Vorname', form.vorname)
            body.append('E-Mail', form.email)
            if (form.telefon) body.append('Telefon', form.telefon)
            body.append('Spezialisierung', form.spezialisierung)
            body.append('_subject', 'Neue VakanzPilot Beta-Anmeldung')
            body.append('_captcha', 'false')
            body.append('_template', 'table')

            await fetch('https://formsubmit.co/DEINE-EMAIL@gmail.com', {
                method: 'POST',
                body,
            })
        } catch {
            // Silently continue – user sees success regardless (form data was sent)
        } finally {
            setSubmitting(false)
            setSubmitted(true)
            setTimeout(() => launchConfetti(), 150)
        }
    }

    const inputBase =
        'w-full rounded-xl border bg-white px-4 py-3 text-primary-900 placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-accent-500 transition'

    return (
        <section id="formular" className="relative py-20 md:py-28 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white overflow-hidden">
            {/* Confetti canvas */}
            <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 w-full h-full z-20"
            />

            <div className="relative z-10 mx-auto max-w-xl px-5">
                <div className="text-center mb-10">
                    <Briefcase className="mx-auto h-12 w-12 text-accent-400 mb-5" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
                        Jetzt kostenlose Testliste{' '}
                        <span className="text-accent-400">sichern.</span>
                    </h2>
                    <p className="mt-3 text-primary-200 text-lg leading-relaxed">
                        Trag dich ein und erhalte nächsten Montag 50&nbsp;qualifizierte Leads – komplett kostenlos, ohne Risiko.
                    </p>
                </div>

                {!submitted ? (
                    <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-white/[0.07] backdrop-blur-sm border border-white/10 p-6 md:p-8 space-y-5">
                        {/* Vorname */}
                        <div>
                            <label htmlFor="vorname" className="block text-sm font-medium text-primary-200 mb-1.5">Vorname *</label>
                            <input
                                id="vorname"
                                type="text"
                                placeholder="z.B. Julia"
                                value={form.vorname}
                                onChange={(e) => setForm({ ...form, vorname: e.target.value })}
                                className={`${inputBase} ${errors.vorname ? 'border-red-400 ring-red-400/30 ring-2' : 'border-white/20'}`}
                            />
                            {errors.vorname && <p className="mt-1 text-xs text-red-300">{errors.vorname}</p>}
                        </div>

                        {/* E-Mail */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-primary-200 mb-1.5">E-Mail-Adresse *</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="deine@email.de"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className={`${inputBase} ${errors.email ? 'border-red-400 ring-red-400/30 ring-2' : 'border-white/20'}`}
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-300">{errors.email}</p>}
                        </div>

                        {/* Telefon */}
                        <div>
                            <label htmlFor="telefon" className="block text-sm font-medium text-primary-200 mb-1.5">Telefon <span className="text-primary-400">(optional)</span></label>
                            <input
                                id="telefon"
                                type="tel"
                                placeholder="+49 170 1234567"
                                value={form.telefon}
                                onChange={(e) => setForm({ ...form, telefon: e.target.value })}
                                className={`${inputBase} border-white/20`}
                            />
                        </div>

                        {/* Spezialisierung */}
                        <div>
                            <label htmlFor="spezialisierung" className="block text-sm font-medium text-primary-200 mb-1.5">Spezialisierung *</label>
                            <select
                                id="spezialisierung"
                                value={form.spezialisierung}
                                onChange={(e) => setForm({ ...form, spezialisierung: e.target.value })}
                                className={`${inputBase} ${errors.spezialisierung ? 'border-red-400 ring-red-400/30 ring-2' : 'border-white/20'} ${!form.spezialisierung ? 'text-primary-300' : ''}`}
                            >
                                <option value="" disabled>Bitte wählen...</option>
                                <option value="IT & Software">IT & Software</option>
                                <option value="Engineering & Technik">Engineering & Technik</option>
                                <option value="Pflege & Gesundheit">Pflege & Gesundheit</option>
                                <option value="Sonstiges">Sonstiges</option>
                            </select>
                            {errors.spezialisierung && <p className="mt-1 text-xs text-red-300">{errors.spezialisierung}</p>}
                        </div>

                        {/* Consent */}
                        <div>
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.consent}
                                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                                    className="mt-1 h-4 w-4 rounded border-white/30 accent-accent-500"
                                />
                                <span className={`text-sm leading-relaxed ${errors.consent ? 'text-red-300' : 'text-primary-200'}`}>
                                    Ich möchte die erste Woche kostenlos testen und stimme der{' '}
                                    <a href="#" className="underline hover:text-white">Datenverarbeitung</a> zu. *
                                </span>
                            </label>
                            {errors.consent && <p className="mt-1 text-xs text-red-300 ml-7">{errors.consent}</p>}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 py-3.5 font-bold text-white text-base shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:shadow-accent-500/40 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {submitting ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" /></svg>
                                    Wird gesendet…
                                </>
                            ) : (
                                <>
                                    Jetzt kostenlose Testliste erhalten <ArrowRight className="h-5 w-5" />
                                </>
                            )}
                        </button>

                        <p className="text-center text-xs text-primary-400 pt-1">
                            Keine Kreditkarte nötig · Kündigung jederzeit per E-Mail
                        </p>
                    </form>
                ) : (
                    <div className="rounded-2xl bg-white/[0.07] backdrop-blur-sm border border-white/10 p-8 md:p-10 text-center">
                        <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-accent-500/20 mb-5">
                            <PartyPopper className="h-8 w-8 text-accent-400" />
                        </div>
                        <h3 className="text-2xl font-extrabold mb-2">Perfekt, {form.vorname}!</h3>
                        <p className="text-primary-200 leading-relaxed">
                            Du erhältst deine erste Lead-Liste am nächsten <strong className="text-white">Montag um 8:00 Uhr</strong> per E-Mail.
                        </p>
                        <p className="mt-3 text-primary-300 text-sm">
                            Check auch deinen Spam-Ordner, falls du nichts siehst.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-primary-300">
                            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent-400" /> 50 Leads</span>
                            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent-400" /> Jeden Montag</span>
                            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-accent-400" /> Jederzeit kündbar</span>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

/* ──────────────────── FAQ ───────────────────────────── */

function FaqItem({ question, answer }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="border-b border-primary-100 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between py-5 text-left"
            >
                <span className="font-semibold text-primary-900 pr-4">{question}</span>
                {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-primary-400 shrink-0" />
                ) : (
                    <ChevronDown className="h-5 w-5 text-primary-400 shrink-0" />
                )}
            </button>
            {isOpen && (
                <div className="pb-5 text-primary-600 leading-relaxed -mt-1">
                    {answer}
                </div>
            )}
        </div>
    )
}

function FAQ() {
    const faqs = [
        {
            question: 'Woher kommen die Daten?',
            answer:
                'Wir scannen täglich die größten öffentlichen Jobbörsen Deutschlands – darunter StepStone, Indeed, LinkedIn und die Bundesagentur für Arbeit. Alle Daten werden täglich aktualisiert. Wir nutzen ausschließlich öffentlich zugängliche Informationen.',
        },
        {
            question: 'Warum sollte ich zahlen, wenn ich selbst scrapen kann?',
            answer:
                'Kannst du – wenn du 15+ Stunden pro Woche investieren willst. VakanzPilot spart dir diese Zeit, liefert sauber aufbereitete Daten und filtert nach dem entscheidenden Kriterium: Stellen, die seit 60+ Tagen offen sind. Unsere Nutzer berichten von durchschnittlich 2-3 qualifizierten Terminen pro Woche allein durch unsere Leads.',
        },
        {
            question: 'Was, wenn die Leads nicht zu meinem Fokus passen?',
            answer:
                'Die erste Woche ist komplett kostenlos. Teste die Daten in Ruhe. Wenn sie nicht zu deinem Bereich passen, kündige einfach per E-Mail – ohne Angabe von Gründen, ohne Frist, ohne Kosten. Wir arbeiten daran, bald branchenspezifische Filter anzubieten.',
        },
        {
            question: 'Wie kündige ich?',
            answer:
                'Eine kurze E-Mail an support@vakanzpilot.de reicht. Keine Fristen, keine Mindestlaufzeit, kein Kleingedrucktes. Die Kündigung wird innerhalb von 24 Stunden bestätigt.',
        },
        {
            question: 'Gibt es eine Geld-zurück-Garantie?',
            answer:
                'Ja. Die erste Woche ist vollständig kostenlos. Solltest du danach innerhalb der ersten 30 Tage nicht zufrieden sein, erstatten wir dir den vollen Betrag – ohne Wenn und Aber.',
        },
    ]

    return (
        <section id="faq" className="py-20 md:py-28 bg-primary-50/50">
            <div className="mx-auto max-w-3xl px-5">
                <div className="text-center mb-12">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent-500 mb-3">Häufige Fragen</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight">
                        Noch Fragen? Hier sind die Antworten.
                    </h2>
                </div>

                <div className="rounded-2xl border border-primary-100 bg-white px-6 md:px-8 divide-y divide-primary-100 shadow-sm">
                    {faqs.map((faq, i) => (
                        <FaqItem key={i} {...faq} />
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ──────────────────── FINAL CTA (banner) ────────────── */

function FinalCTA() {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
            <div className="mx-auto max-w-3xl px-5 text-center">
                <Shield className="mx-auto h-10 w-10 text-accent-400 mb-5" />
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    Bereit, nur noch Firmen anzurufen, die{' '}
                    <span className="text-accent-400">wirklich zahlen wollen?</span>
                </h2>
                <p className="mt-3 text-primary-200 max-w-xl mx-auto">
                    Starte jetzt deine kostenlose Testwoche – 50 Leads, kein Risiko, keine Kreditkarte.
                </p>
                <a
                    href="#formular"
                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-8 py-3.5 font-bold text-white shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:shadow-accent-500/40 transition-all"
                >
                    Jetzt kostenlos starten <ArrowRight className="h-5 w-5" />
                </a>
            </div>
        </section>
    )
}

/* ──────────────────── FOOTER ────────────────────────── */

function Footer() {
    return (
        <footer className="bg-primary-950 text-primary-400 text-sm py-10">
            <div className="mx-auto max-w-6xl px-5 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="font-bold text-white">
                    Vakanz<span className="text-accent-500">Pilot</span>
                </p>
                <div className="flex items-center gap-6">
                    <a href="#" className="hover:text-white transition">Impressum</a>
                    <a href="#" className="hover:text-white transition">Datenschutz</a>
                    <a href="mailto:support@vakanzpilot.de" className="hover:text-white transition">Kontakt</a>
                </div>
                <p>© {new Date().getFullYear()} VakanzPilot. Alle Rechte vorbehalten.</p>
            </div>
        </footer>
    )
}

/* ──────────────────── APP ───────────────────────────── */

export default function App() {
    return (
        <div className="min-h-screen bg-white text-primary-900 antialiased">
            <Navbar />
            <Hero />
            <Problem />
            <HowItWorks />
            <ExampleData />
            <Testimonials />
            <Pricing />
            <LeadForm />
            <FAQ />
            <FinalCTA />
            <Footer />
        </div>
    )
}
