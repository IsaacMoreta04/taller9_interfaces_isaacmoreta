function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-text">
        <span className="badge">
          <i></i> Disponible para proyectos
        </span>
        <h1>
          Hola, soy <span className="grad">Brithany Quelal</span>.<br />
          Construyo interfaces web.
        </h1>
        <p>
          Estudiante de Tecnología en Desarrollo de Software. Me apasiona crear
          experiencias digitales limpias, rápidas y con buen diseño.
        </p>
        <div className="hero-actions">
          <a href="#proyectos" className="btn btn-primary">Ver proyectos</a>
          <a href="#contacto" className="btn btn-ghost">Hablemos</a>
        </div>
      </div>

      <div className="code-card">
        <div className="code-dots">
          <span></span><span></span><span></span>
        </div>
        <pre>
{`const yo = {
  nombre: "Brithany Quelal",
  rol: "Frontend Developer",
  stack: ["React", "Vite", "CSS"],
  curioso: true,
};`}
        </pre>
      </div>
    </section>
  );
}
export default Hero;