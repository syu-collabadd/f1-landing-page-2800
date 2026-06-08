import { useEffect, useRef, useState } from 'react'

// Verified Unsplash photo IDs
const IMGS = {
  hero: 'https://images.unsplash.com/photo-1604914834278-075720506483?auto=format&fit=crop&w=1920&q=85',
  raceCar1: 'https://images.unsplash.com/photo-1614949194403-9602bdc14a3a?auto=format&fit=crop&w=800&q=80',
  raceCar2: 'https://images.unsplash.com/photo-1631392426516-affff6b1d41c?auto=format&fit=crop&w=800&q=80',
  raceCar3: 'https://images.unsplash.com/photo-1744841332448-f4a2d6011202?auto=format&fit=crop&w=800&q=80',
  pitCrew: 'https://images.unsplash.com/photo-1659203206829-218b9b5930e5?auto=format&fit=crop&w=800&q=80',
  yellowCar: 'https://images.unsplash.com/photo-1610905376670-5e7e0e8a3cfb?auto=format&fit=crop&w=800&q=80',
  raceStart: 'https://images.unsplash.com/photo-1773142181818-5842662aea51?auto=format&fit=crop&w=800&q=80',
  crowd: 'https://images.unsplash.com/photo-1760456015398-c0119ffb0593?auto=format&fit=crop&w=800&q=80',
  nightRace: 'https://images.unsplash.com/photo-1652090379496-4219a00c8ebf?auto=format&fit=crop&w=800&q=80',
}

interface Race {
  id: number
  name: string
  circuit: string
  location: string
  country: string
  flag: string
  date: string
  round: number
  highlight: string
  image: string
}

interface Driver {
  pos: number
  name: string
  team: string
  nationality: string
  flag: string
  points: number
  wins: number
  teamColor: string
}

interface Constructor {
  pos: number
  name: string
  points: number
  wins: number
  color: string
}

interface Legend {
  name: string
  years: string
  championships: number
  nationality: string
  flag: string
  wins: number
  quote: string
  achievement: string
  image: string
}

const RACES: Race[] = [
  {
    id: 1, round: 9, name: 'Monaco Grand Prix',
    circuit: 'Circuit de Monaco', location: 'Monte Carlo', country: 'Monaco', flag: '🇲🇨',
    date: 'JUN 22, 2026',
    highlight: 'The jewel in the crown — where legends are made on the streets of Monte Carlo.',
    image: IMGS.raceCar1,
  },
  {
    id: 2, round: 10, name: 'Canadian Grand Prix',
    circuit: 'Circuit Gilles Villeneuve', location: 'Montréal', country: 'Canada', flag: '🇨🇦',
    date: 'JUL 6, 2026',
    highlight: 'High-speed straights, heavy braking zones, and unpredictable weather on Île Notre-Dame.',
    image: IMGS.raceCar2,
  },
  {
    id: 3, round: 11, name: 'British Grand Prix',
    circuit: 'Silverstone Circuit', location: 'Silverstone', country: 'United Kingdom', flag: '🇬🇧',
    date: 'JUL 20, 2026',
    highlight: 'Home of British motorsport — fast, sweeping corners and passionate fans.',
    image: IMGS.raceCar3,
  },
  {
    id: 4, round: 12, name: 'Belgian Grand Prix',
    circuit: 'Circuit de Spa-Francorchamps', location: 'Spa', country: 'Belgium', flag: '🇧🇪',
    date: 'AUG 3, 2026',
    highlight: 'Eau Rouge, Raidillon, Pouhon — Spa is the greatest racing circuit in the world.',
    image: IMGS.yellowCar,
  },
  {
    id: 5, round: 13, name: 'Italian Grand Prix',
    circuit: 'Autodromo Nazionale Monza', location: 'Monza', country: 'Italy', flag: '🇮🇹',
    date: 'SEP 7, 2026',
    highlight: 'The Temple of Speed — maximum velocity, tifosi fever, and history in every corner.',
    image: IMGS.raceStart,
  },
  {
    id: 6, round: 14, name: 'Singapore Grand Prix',
    circuit: 'Marina Bay Street Circuit', location: 'Singapore', country: 'Singapore', flag: '🇸🇬',
    date: 'SEP 21, 2026',
    highlight: 'Blazing city lights, crushing humidity — the ultimate night race challenge.',
    image: IMGS.nightRace,
  },
]

const DRIVERS: Driver[] = [
  { pos: 1, name: 'Max Verstappen', team: 'Red Bull Racing', nationality: 'Dutch', flag: '🇳🇱', points: 195, wins: 7, teamColor: '#1e3a5f' },
  { pos: 2, name: 'Lando Norris', team: 'McLaren', nationality: 'British', flag: '🇬🇧', points: 171, wins: 3, teamColor: '#ff8000' },
  { pos: 3, name: 'Charles Leclerc', team: 'Ferrari', nationality: 'Monégasque', flag: '🇲🇨', points: 144, wins: 2, teamColor: '#e10600' },
  { pos: 4, name: 'Oscar Piastri', team: 'McLaren', nationality: 'Australian', flag: '🇦🇺', points: 138, wins: 2, teamColor: '#ff8000' },
  { pos: 5, name: 'Carlos Sainz', team: 'Williams', nationality: 'Spanish', flag: '🇪🇸', points: 97, wins: 1, teamColor: '#005aff' },
  { pos: 6, name: 'Lewis Hamilton', team: 'Ferrari', nationality: 'British', flag: '🇬🇧', points: 85, wins: 0, teamColor: '#e10600' },
  { pos: 7, name: 'George Russell', team: 'Mercedes', nationality: 'British', flag: '🇬🇧', points: 82, wins: 0, teamColor: '#00d2be' },
  { pos: 8, name: 'Fernando Alonso', team: 'Aston Martin', nationality: 'Spanish', flag: '🇪🇸', points: 54, wins: 0, teamColor: '#006f62' },
]

const CONSTRUCTORS: Constructor[] = [
  { pos: 1, name: 'McLaren', points: 309, wins: 5, color: '#ff8000' },
  { pos: 2, name: 'Red Bull Racing', points: 267, wins: 7, color: '#1e3a5f' },
  { pos: 3, name: 'Ferrari', points: 229, wins: 2, color: '#e10600' },
  { pos: 4, name: 'Mercedes', points: 138, wins: 0, color: '#00d2be' },
  { pos: 5, name: 'Aston Martin', points: 68, wins: 0, color: '#006f62' },
]

const LEGENDS: Legend[] = [
  {
    name: 'Ayrton Senna',
    years: '1984–1994',
    championships: 3,
    nationality: 'Brazilian',
    flag: '🇧🇷',
    wins: 41,
    quote: '"If you no longer go for a gap that exists, you are no longer a racing driver."',
    achievement: '3× World Champion · 65 Pole Positions · The greatest qualifier of all time',
    image: IMGS.raceCar1,
  },
  {
    name: 'Michael Schumacher',
    years: '1991–2012',
    championships: 7,
    nationality: 'German',
    flag: '🇩🇪',
    wins: 91,
    quote: '"When you start out in a team, you have to get the teamwork going and then you get something back."',
    achievement: '7× World Champion · 91 Race Wins · The most decorated driver in F1 history',
    image: IMGS.raceCar2,
  },
  {
    name: 'Lewis Hamilton',
    years: '2007–present',
    championships: 7,
    nationality: 'British',
    flag: '🇬🇧',
    wins: 103,
    quote: '"My goal was just to win here, but the goal is always to go as fast as possible."',
    achievement: '7× World Champion · 103 Race Wins · 104 Pole Positions · The record breaker',
    image: IMGS.crowd,
  },
  {
    name: 'Alain Prost',
    years: '1980–1993',
    championships: 4,
    nationality: 'French',
    flag: '🇫🇷',
    wins: 51,
    quote: '"To finish first, first you must finish."',
    achievement: '4× World Champion · The Professor · Known for his meticulous, calculated brilliance',
    image: IMGS.pitCrew,
  },
  {
    name: 'Juan Manuel Fangio',
    years: '1950–1958',
    championships: 5,
    nationality: 'Argentine',
    flag: '🇦🇷',
    wins: 24,
    quote: '"I have no idols. I admire work, dedication and competence."',
    achievement: '5× World Champion · 73.33% win rate · The founding legend of Formula 1',
    image: IMGS.raceStart,
  },
  {
    name: 'Niki Lauda',
    years: '1971–1985',
    championships: 3,
    nationality: 'Austrian',
    flag: '🇦🇹',
    wins: 25,
    quote: '"I was never afraid of failure, for I would sooner attempt to do something great and fail than attempt nothing and succeed."',
    achievement: '3× World Champion · Survived the 1976 Nürburgring inferno · The comeback king',
    image: IMGS.nightRace,
  },
]

function Countdown({ targetDate }: { targetDate: string }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const target = new Date(targetDate).getTime()
    const update = () => {
      const now = Date.now()
      const diff = target - now
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return (
    <div className="flex gap-3">
      {[['days', time.days], ['hrs', time.hours], ['min', time.minutes], ['sec', time.seconds]].map(([label, val]) => (
        <div key={label as string} className="text-center">
          <div className="bg-black/50 border border-f1red/30 rounded-lg px-3 py-2 min-w-[52px]">
            <span className="block text-xl font-black text-white tabular-nums">
              {String(val).padStart(2, '0')}
            </span>
            <span className="block text-[10px] text-f1muted uppercase tracking-wider mt-0.5">{label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function useScrollAnimation() {
  useEffect(() => {
    const els = document.querySelectorAll('.animate-on-scroll')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { href: '#events', label: 'Events' },
    { href: '#standings', label: 'Standings' },
    { href: '#hall-of-fame', label: 'Hall of Fame' },
    { href: '#about', label: 'About' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-f1dark/95 backdrop-blur-sm shadow-[0_1px_0_rgba(255,255,255,0.06)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="flex items-center">
              <span className="text-f1red font-black text-xl tracking-tighter">F1</span>
              <span className="w-1 h-1 rounded-full bg-f1red mx-1.5" />
              <span className="text-white font-bold text-sm tracking-widest uppercase">Central</span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#events" className="hidden md:inline-flex btn-primary text-sm py-2">
              View Schedule
            </a>
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <div className={`w-5 h-0.5 bg-white transition-all mb-1 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <div className={`w-5 h-0.5 bg-white transition-all mb-1 ${menuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-f1dark/95 backdrop-blur-sm border-t border-f1border px-4 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-gray-300 hover:text-white font-medium border-b border-f1border last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#events" className="btn-primary mt-4 inline-block text-sm text-center w-full">
            View Schedule
          </a>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${IMGS.hero})` }}
      />
      <div className="hero-overlay absolute inset-0" />

      {/* Speed lines decoration */}
      <div className="absolute top-1/3 right-0 w-2/3 h-px bg-gradient-to-l from-transparent via-f1red/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-1/2 h-px bg-gradient-to-l from-transparent via-f1red/20 to-transparent" />
      <div className="absolute top-2/3 right-0 w-3/4 h-px bg-gradient-to-l from-transparent via-f1red/10 to-transparent" />

      {/* Red left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-f1red" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-20 pb-16 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6 animate-on-scroll">
            <span className="red-line" />
            <span className="section-label">2026 Formula 1 Season</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-6 animate-on-scroll" style={{ transitionDelay: '0.1s' }}>
            THE PINNACLE<br />
            <span className="text-f1red">OF MOTORSPORT</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-8 leading-relaxed animate-on-scroll" style={{ transitionDelay: '0.2s' }}>
            Speed. Precision. Glory. Twenty drivers. Ten teams. Twenty-four races across the globe.
            One world championship. This is Formula 1.
          </p>

          <div className="flex flex-wrap gap-4 mb-12 animate-on-scroll" style={{ transitionDelay: '0.3s' }}>
            <a href="#events" className="btn-primary text-base">
              View Race Schedule →
            </a>
            <a href="#standings" className="btn-secondary text-base">
              Championship Standings
            </a>
          </div>

          <div className="animate-on-scroll" style={{ transitionDelay: '0.4s' }}>
            <p className="text-f1muted text-xs font-medium tracking-widest uppercase mb-3">
              Next Race · Monaco Grand Prix · Jun 22
            </p>
            <Countdown targetDate="2026-06-22T14:00:00Z" />
          </div>
        </div>
      </div>

      {/* Stats bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-4 divide-x divide-white/10">
          {[
            { value: '24', label: 'Races' },
            { value: '20', label: 'Drivers' },
            { value: '10', label: 'Teams' },
            { value: '23', label: 'Countries' },
          ].map((s) => (
            <div key={s.label} className="text-center px-4">
              <div className="text-xl sm:text-2xl font-black text-f1red">{s.value}</div>
              <div className="text-gray-400 text-xs uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Events() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="events" className="py-24 bg-f1dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="animate-on-scroll">
            <div className="flex items-center gap-3 mb-4">
              <span className="red-line" />
              <span className="section-label">2026 Race Calendar</span>
            </div>
            <h2 className="section-title">Upcoming<br /><span className="text-f1red">Grand Prix</span></h2>
          </div>
          <p className="text-f1muted max-w-md text-sm leading-relaxed animate-on-scroll">
            Twenty-four rounds on four continents. From the glamour of Monaco to the intensity of Suzuka — every race a new chapter.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RACES.map((race, i) => (
            <div
              key={race.id}
              className="card-base card-hover relative cursor-pointer group animate-on-scroll"
              style={{ transitionDelay: `${i * 0.08}s` }}
              onMouseEnter={() => setHovered(race.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={race.image}
                  alt={race.circuit}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-f1card via-f1card/40 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="bg-f1red text-white text-[10px] font-black px-2.5 py-1 rounded tracking-widest uppercase">
                    Round {race.round}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="text-2xl">{race.flag}</span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-white font-black text-lg leading-tight">{race.name}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm font-medium">{race.circuit}</span>
                  <span className="text-f1red text-xs font-bold tracking-wider">{race.date}</span>
                </div>
                <div className="flex items-center gap-1.5 mb-3">
                  <svg className="w-3 h-3 text-f1muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-f1muted text-xs">{race.location}, {race.country}</span>
                </div>
                <p className={`text-gray-400 text-xs leading-relaxed transition-all duration-300 ${hovered === race.id ? 'opacity-100 max-h-20' : 'opacity-70 max-h-8 overflow-hidden'}`}>
                  {race.highlight}
                </p>

                <div className="mt-4 pt-4 border-t border-f1border flex items-center justify-between">
                  <span className="text-gray-500 text-xs">Race Day</span>
                  <span className="text-white text-xs font-bold hover:text-f1red transition-colors group-hover:text-f1red">
                    Details →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 animate-on-scroll">
          <button className="btn-secondary text-sm">
            View Full 2026 Calendar (24 Races)
          </button>
        </div>
      </div>
    </section>
  )
}

function Championship() {
  return (
    <section id="standings" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 animate-on-scroll">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="red-line" />
            <span className="section-label">2026 Season · Round 8</span>
            <span className="red-line" />
          </div>
          <h2 className="section-title">Championship<br /><span className="text-f1red">Standings</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Drivers */}
          <div className="animate-on-scroll">
            <div className="flex items-center gap-3 mb-5">
              <svg className="w-5 h-5 text-f1red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <h3 className="text-white font-bold text-lg tracking-wide uppercase">Drivers Championship</h3>
            </div>

            <div className="space-y-2">
              {DRIVERS.map((driver, i) => (
                <div
                  key={driver.pos}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 hover:border-f1red/40 hover:bg-white/[0.02] animate-on-scroll ${
                    i === 0
                      ? 'bg-gradient-to-r from-yellow-500/10 to-transparent border-yellow-500/20 podium-glow-1'
                      : i === 1
                      ? 'bg-gradient-to-r from-gray-400/5 to-transparent border-gray-500/20 podium-glow-2'
                      : i === 2
                      ? 'bg-gradient-to-r from-amber-700/10 to-transparent border-amber-700/20 podium-glow-3'
                      : 'bg-f1card border-f1border'
                  }`}
                  style={{ transitionDelay: `${i * 0.06}s` }}
                >
                  <div className={`position-badge ${
                    driver.pos === 1 ? 'position-1' : driver.pos === 2 ? 'position-2' : driver.pos === 3 ? 'position-3' : 'position-other'
                  }`}>
                    {driver.pos}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{driver.flag}</span>
                      <span className="text-white font-bold text-sm truncate">{driver.name}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: driver.teamColor }} />
                      <span className="text-f1muted text-xs truncate">{driver.team}</span>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="text-white font-black text-lg">{driver.points}</div>
                    <div className="text-f1muted text-[10px] uppercase tracking-wider">PTS</div>
                  </div>

                  {driver.wins > 0 && (
                    <div className="text-right flex-shrink-0 hidden sm:block">
                      <div className="text-f1red font-bold text-sm">{driver.wins}</div>
                      <div className="text-f1muted text-[10px] uppercase tracking-wider">Wins</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Constructors */}
          <div className="animate-on-scroll">
            <div className="flex items-center gap-3 mb-5">
              <svg className="w-5 h-5 text-f1red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <h3 className="text-white font-bold text-lg tracking-wide uppercase">Constructors Championship</h3>
            </div>

            <div className="space-y-3">
              {CONSTRUCTORS.map((team, i) => {
                const maxPts = CONSTRUCTORS[0].points
                const pct = (team.points / maxPts) * 100
                return (
                  <div
                    key={team.pos}
                    className="card-base p-5 animate-on-scroll"
                    style={{ transitionDelay: `${i * 0.07}s` }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`position-badge ${
                          team.pos === 1 ? 'position-1' : team.pos === 2 ? 'position-2' : team.pos === 3 ? 'position-3' : 'position-other'
                        }`}>
                          {team.pos}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ background: team.color }} />
                            <span className="text-white font-bold">{team.name}</span>
                          </div>
                          {team.wins > 0 && (
                            <span className="text-xs text-f1muted">{team.wins} wins this season</span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-black text-xl">{team.points}</div>
                        <div className="text-f1muted text-[10px] uppercase tracking-wider">Points</div>
                      </div>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${pct}%`, background: team.color }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HallOfFame() {
  const [, setActive] = useState<number | null>(null)

  return (
    <section id="hall-of-fame" className="py-24 bg-f1dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 animate-on-scroll">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="red-line" />
            <span className="section-label">Immortal Champions</span>
            <span className="red-line" />
          </div>
          <h2 className="section-title">Hall of<br /><span className="text-f1red">Fame</span></h2>
          <p className="text-f1muted mt-4 max-w-xl mx-auto text-sm">
            The legends who transcended sport and became part of history. Their records endure. Their stories inspire.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEGENDS.map((legend, i) => (
            <div
              key={legend.name}
              className="hof-card card-base relative group cursor-pointer animate-on-scroll"
              style={{ transitionDelay: `${i * 0.08}s` }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={legend.image}
                  alt={legend.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-f1card via-f1card/50 to-transparent" />

                {/* Championship badges */}
                <div className="absolute top-3 right-3 flex gap-1">
                  {Array.from({ length: legend.championships }).map((_, ci) => (
                    <div key={ci} className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M5 3h14l2 6-9 2-9-2L5 3zM3 10h18v2H3v-2zM12 14l-3 7 3-2 3 2-3-7z" />
                      </svg>
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-3 left-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{legend.flag}</span>
                    <div>
                      <h3 className="text-white font-black text-lg leading-tight">{legend.name}</h3>
                      <span className="text-f1red text-xs font-bold">{legend.years}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-black/40 rounded-lg p-3 text-center">
                    <div className="text-2xl font-black text-f1red">{legend.championships}</div>
                    <div className="text-f1muted text-[10px] uppercase tracking-wider">Titles</div>
                  </div>
                  <div className="bg-black/40 rounded-lg p-3 text-center">
                    <div className="text-2xl font-black text-white">{legend.wins}</div>
                    <div className="text-f1muted text-[10px] uppercase tracking-wider">Wins</div>
                  </div>
                </div>

                <p className="text-gray-500 text-xs leading-relaxed mb-3 italic">
                  {legend.quote}
                </p>

                <div className="border-t border-f1border pt-3">
                  <p className="text-gray-400 text-[11px] leading-relaxed">{legend.achievement}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const stats = [
    { value: '75+', label: 'Years of Racing' },
    { value: '500M+', label: 'Global Fans' },
    { value: '24', label: 'Races / Year' },
    { value: '340+', label: 'km/h Top Speed' },
  ]

  return (
    <section id="about" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="animate-on-scroll">
            <div className="flex items-center gap-3 mb-6">
              <span className="red-line" />
              <span className="section-label">The Racing Experience</span>
            </div>
            <h2 className="section-title mb-6">
              More Than a Sport.<br />
              <span className="text-f1red">It's a Religion.</span>
            </h2>
            <p className="text-gray-400 text-base leading-relaxed mb-5">
              Formula 1 is the meeting point of human ambition and machine engineering. At over 340 km/h,
              drivers push the limits of physics and their own courage across 24 circuits on every inhabited continent.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              F1 Central is your premium destination for race schedules, championship standings, and the timeless stories
              of legends who made Formula 1 the most watched motorsport on Earth.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="bg-f1card border border-f1border rounded-xl p-5">
                  <div className="stat-number">{s.value}</div>
                  <div className="text-f1muted text-xs uppercase tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#events" className="btn-primary">Explore Race Calendar</a>
              <a href="#standings" className="btn-secondary">View Standings</a>
            </div>
          </div>

          {/* Images */}
          <div className="relative animate-on-scroll">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden aspect-[4/5]">
                  <img
                    src={IMGS.pitCrew}
                    alt="Pit crew in action"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="rounded-xl overflow-hidden aspect-square">
                  <img
                    src={IMGS.crowd}
                    alt="Race crowd and atmosphere"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-3 mt-8">
                <div className="rounded-xl overflow-hidden aspect-square">
                  <img
                    src={IMGS.raceCar3}
                    alt="Formula 1 car"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="rounded-xl overflow-hidden aspect-[4/5]">
                  <img
                    src={IMGS.nightRace}
                    alt="Night race"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Red accent */}
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-f1red/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-f1red/5 rounded-full blur-2xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Ticker() {
  const items = [
    'MONACO GP · JUN 22', 'CANADIAN GP · JUL 6', 'BRITISH GP · JUL 20', 'BELGIAN GP · AUG 3',
    'ITALIAN GP · SEP 7', 'SINGAPORE GP · SEP 21', '2026 SEASON IN PROGRESS',
    '🏆 VERSTAPPEN LEADS STANDINGS', 'NORRIS P2 · LECLERC P3',
  ]
  const text = [...items, ...items].join('   ·   ')

  return (
    <div className="bg-f1red py-2 overflow-hidden">
      <div className="ticker-wrap">
        <div className="ticker-content text-white text-xs font-bold tracking-[0.15em] uppercase whitespace-nowrap">
          {text}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{text}
        </div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-f1dark border-t border-f1border">
      <Ticker />
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-f1red font-black text-xl">F1</span>
              <span className="w-1 h-1 rounded-full bg-f1red" />
              <span className="text-white font-bold text-sm tracking-widest uppercase">Central</span>
            </div>
            <p className="text-f1muted text-sm leading-relaxed mb-4">
              Your premium destination for Formula 1 events, championship standings, and motorsport history.
            </p>
            <div className="flex gap-3">
              {['X', 'IG', 'YT', 'FB'].map((s) => (
                <button key={s} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:border-f1red hover:text-f1red transition-all text-xs font-bold">
                  {s}
                </button>
              ))}
            </div>
          </div>

          {[
            {
              title: 'Races',
              links: ['Race Calendar', 'Monaco GP', 'British GP', 'Italian GP', 'Singapore GP'],
            },
            {
              title: 'Championship',
              links: ['Driver Standings', 'Constructor Standings', 'Race Results', 'Points System'],
            },
            {
              title: 'Explore',
              links: ['Hall of Fame', 'Historic Races', 'Team Profiles', 'About F1 Central'],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-f1muted text-sm hover:text-f1red transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-f1border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-f1muted text-xs">
            © 2026 F1 Central. Fan-made site. Not affiliated with Formula One World Championship Ltd.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map((l) => (
              <a key={l} href="#" className="text-f1muted text-xs hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useScrollAnimation()
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Trigger hero animations immediately
    const heroEls = document.querySelectorAll('#hero .animate-on-scroll')
    heroEls.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 120)
    })
  }, [])

  return (
    <div ref={heroRef} className="min-h-screen bg-f1dark text-white">
      <Nav />
      <Hero />
      <Events />
      <Championship />
      <HallOfFame />
      <About />
      <Footer />
    </div>
  )
}
