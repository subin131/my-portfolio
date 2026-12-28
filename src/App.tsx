import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { awards, education, jobs, links, projects, skills } from './data'

const sections = ['Intro', 'Work', 'Experience', 'Education', 'Awards', 'Toolbox']

// A drawing "sheet": framed panel with a dimension line showing its live width
function Sheet({ id, title, note, children }: { id: string; title: string; note: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const observer = new ResizeObserver(() => setWidth(ref.current!.offsetWidth))
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id={id} className="flex w-full shrink-0 snap-start flex-col md:h-full md:w-[34rem]">
      <div aria-hidden className="mb-2 flex items-center gap-2 text-xs text-line">
        <span className="h-3 flex-1 border-b border-l border-line" />
        {width}px
        <span className="h-3 flex-1 border-r border-b border-line" />
      </div>
      <div className="min-h-0 flex-1 border border-line bg-paper p-6 sm:p-8 md:overflow-y-auto">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mb-6 -rotate-1 font-hand text-xl text-pen">{note}</p>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  const track = useRef<HTMLElement>(null)
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Turn vertical wheel into sideways scroll, unless a sheet still has room to scroll
  useEffect(() => {
    const el = track.current!
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || innerWidth < 768 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const box = (e.target as Element).closest('.overflow-y-auto, [class*="overflow-y-auto"]')
      if (box && (e.deltaY > 0 ? box.scrollTop + box.clientHeight < box.scrollHeight - 1 : box.scrollTop > 0)) return
      e.preventDefault()
      el.style.scrollSnapType = 'none'
      el.scrollLeft += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const go = (id: string) => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)!.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', inline: 'start', block: 'nearest' })
  }

  return (
    <div className="flex min-h-dvh flex-col md:h-dvh">
      <header className="flex items-center justify-between gap-4 px-6 py-4">
        <nav className="flex flex-wrap gap-4 text-sm">
          {sections.map((s) => (
            <button key={s} onClick={() => go(s)} className="cursor-pointer hover:text-pen hover:underline">{s}</button>
          ))}
        </nav>
        <button onClick={() => setDark(!dark)} aria-label="Toggle theme" className="cursor-pointer">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>


      <main ref={track} tabIndex={0} className="flex min-h-0 flex-1 flex-col gap-8 px-6 pb-8 md:flex-row md:overflow-x-auto">
        <Sheet id="Intro" title="Subin Satyal" note="latest: tinkering on ShipKit ↓">
          <p className="text-4xl leading-tight font-medium">I turn ideas into products people can use.</p>
          <p className="mt-6 opacity-80">Software engineer in Banepa, Nepal. Data and AI enthusiast.</p>
          <ul className="mt-8 flex flex-wrap gap-5">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="inline-flex items-center gap-1 underline decoration-line underline-offset-4 hover:text-pen">
                  {l.label}<ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
        </Sheet>

        <Sheet id="Work" title="Things I’ve made" note="newest on top">
          {projects.map((p) => (
            <article key={p.name} className="group border-t border-dashed border-line py-5">
              <h3 className="flex items-baseline justify-between gap-3 font-bold">
                {p.href ? <a href={p.href} className="inline-flex items-center gap-1 hover:text-pen">{p.name}<ArrowUpRight size={14} /></a> : p.name}
                <span className="font-hand text-lg text-pen transition-transform group-hover:-rotate-6 motion-reduce:transition-none">{p.note}</span>
              </h3>
              <p className="mt-1 opacity-80">{p.text}</p>
            </article>
          ))}
        </Sheet>

        <Sheet id="Experience" title="Where I’ve worked" note="and what I did there">
          <ol className="border-l border-line">
            {jobs.map((j) => (
              <li key={j.at} className="relative pb-8 pl-6 before:absolute before:top-2 before:-left-1 before:size-2 before:bg-pen">
                <h3 className="font-bold">{j.role}, {j.at}</h3>
                <p className="text-sm text-pen">{j.when}</p>
                <p className="mt-2 opacity-80">{j.text}</p>
              </li>
            ))}
          </ol>
        </Sheet>

        <Sheet id="Education" title="Education" note="where I studied">
          {education.map((e) => (
            <article key={e.title} className="border-t border-dashed border-line py-4">
              <h3 className="font-bold">{e.title}</h3>
              <p className="text-sm text-pen">{e.when}</p>
              <p className="mt-1 opacity-80">{e.at}</p>
            </article>
          ))}
        </Sheet>

        <Sheet id="Awards" title="Awards" note="proud of this one">
          {awards.map((w) => (
            <article key={w.title} className="border-t border-dashed border-line py-4">
              <h3 className="font-bold">{w.title}, {w.at}</h3>
              <p className="mt-1 opacity-80">{w.text}</p>
            </article>
          ))}
        </Sheet>

        <Sheet id="Toolbox" title="Toolbox" note="what I reach for">
          <dl>
            {Object.entries(skills).map(([group, list]) => (
              <div key={group} className="border-t border-dashed border-line py-4">
                <dt className="font-bold">{group}</dt>
                <dd className="opacity-80">{list}</dd>
              </div>
            ))}
          </dl>
        </Sheet>
      </main>
    </div>
  )
}