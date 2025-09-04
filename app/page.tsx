import Image from 'next/image'
import Link from 'next/link'

export default function Page(){
  return (
    <main>
      <header className="hero-gradient">
        <div className="container py-14 text-center">
          <h1 className="text-5xl font-extrabold mb-2">ICAM 2025</h1>
          <p className="text-xl opacity-95">International Conference on Advanced Materials</p>
          <p className="italic opacity-95 mt-1">“Innovations in Materials for Sustainable Technologies”</p>
          <div className="mt-3"><span className="badge">Dec 15–19, 2025 • Da Nang, Vietnam</span></div>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <Link className="btn btn-primary" href="/registration">Register</Link>
            <Link className="btn btn-ghost" href="/submissions">Submit Abstract</Link>
            <a className="btn btn-ghost" href="/ICAM2025_Brochure.pdf" download>Download Brochure</a>
            <a className="btn btn-ghost" href="/icam2025.ics" download>Add to Calendar</a>
          </div>
        </div>
      </header>
      <section className="container grid md:grid-cols-2 gap-4 -mt-8">
        <div className="card">
          <h2 className="h2">Program at a Glance</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><b>Dec 15:</b> Arrival • Registration • Welcome Reception</li>
            <li><b>Dec 16:</b> Opening • Keynotes • Symposia • Posters</li>
            <li><b>Dec 17:</b> Workshops (XPS, ToF‑SIMS, TEM) • Orals</li>
            <li><b>Dec 18:</b> Industry 4.0 Panel • Tech Transfer • Tours</li>
            <li><b>Dec 19:</b> Final Keynote • Awards • Closing</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="h2">Venue & Travel</h2>
          <p>Da Nang International Convention Center • Near DAD airport • Beachfront hotels nearby.</p>
          <div className="mt-2">
            <Image className="rounded" src="/assets/danang.jpg" alt="Da Nang city" width={1200} height={800} />
          </div>
        </div>
      </section>
    </main>
  )
}
