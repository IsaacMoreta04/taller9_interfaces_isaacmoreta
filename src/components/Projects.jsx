import { proyectos } from '../data/portafolio';

function Projects() {
  return (
    <section className="section" id="proyectos">
      <p className="eyebrow">// 01 · Proyectos</p>
      <h2 className="title">Cosas que he construido</h2>

      <div className="grid">
        {proyectos.map((p) => (
          <article className="card" key={p.titulo}>
            <div className={`card-top ${p.grad}`}>
              <span>{p.titulo.charAt(0)}</span>
            </div>
            <div className="card-body">
              <h3>{p.titulo}</h3>
              <p>{p.desc}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <small key={t}>{t}</small>
                ))}
              </div>
              {p.url ? (
                <a href={p.url} className="card-link" target="_blank" rel="noreferrer">
                  Ver proyecto →
                </a>
              ) : (
                <span className="card-link">En construcción</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;    