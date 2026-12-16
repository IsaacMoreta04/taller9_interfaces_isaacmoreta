import { correo, redes } from '../data/portafolio';

function Footer() {
  return (
    <footer className="footer" id="contacto">
      <p className="eyebrow">// Contacto</p>
      <h2>¿Trabajamos juntos?</h2>
      <p className="footer-text">
        Cuéntame tu idea, aunque todavía sea un garabato.
      </p>
      <a href={`mailto:${correo}`} className="btn btn-primary">
        {correo}
      </a>

      <div className="socials">
        {redes.map((r) => (
          <a key={r.nombre} href={r.url} target="_blank" rel="noreferrer">
            {r.nombre}
          </a>
        ))}
      </div>

      <small>© 2026 Brithany Quelal · Hecho con React + Vite</small>
    </footer>
  );
}
export default Footer;