export default function Speakers(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Speakers</h1>
    <div className="grid-3">
      <div className="card flex items-center gap-3"><div className="avatar">FF</div><div><h3 className="font-bold">Prof. Filipe Fernandes</h3><p>University of Coimbra</p></div></div>
      <div className="card flex items-center gap-3"><div className="avatar">FF</div><div><h3 className="font-bold">Prof. Fabio Ferreira</h3><p>University of Coimbra</p></div></div>
      <div className="card flex items-center gap-3"><div className="avatar">JS</div><div><h3 className="font-bold">Prof. John Smith</h3><p>MIT</p></div></div>
    </div>
  </main>)
}