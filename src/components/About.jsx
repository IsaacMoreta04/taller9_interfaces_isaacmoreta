import { habilidades } from '../data/portafolio';

function About() {
  return (
    <section className="section" id="about">
      <p className="eyebrow">// 02 · Sobre mí</p>
      <h2 className="title">Primero la curiosidad</h2>

      <div className="about-grid">
        <div>
          <p className="about-text">
            Soy estudiante de la Escuela Politécnica Nacional. Me gusta aprender
            cosas nuevas, probar ideas y convertirlas en interfaces que den
            ganas de usar.
          </p>
          <div className="stats">
            <div><strong>3+</strong><span>Proyectos</span></div>
            <div><strong>5</strong><span>Tecnologías</span></div>
            <div><strong>100%</strong><span>Ganas</span></div>
          </div>
        </div>

        <div className="skills">
          {habilidades.map((h) => (
            <div className="skill" key={h.nombre}>
              <div className="skill-head">
                <span>{h.nombre}</span>
                <span>{h.nivel}%</span>
              </div>
              <div className="bar" aria-hidden="true">
                <div style={{ width: `${h.nivel}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default About;