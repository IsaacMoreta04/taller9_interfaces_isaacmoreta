import { useEffect, useState } from 'react';

// Devuelve el id de la sección que se está viendo, para resaltarla en el menú.
export function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(ids[0]);

  useEffect(() => {
    function actualizar() {
      const linea = window.innerHeight * 0.4;
      const alFinal =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let actual = ids[0];
      for (const id of ids) {
        const seccion = document.getElementById(id);
        if (seccion && seccion.getBoundingClientRect().top <= linea) actual = id;
      }
      setActiva(alFinal ? ids[ids.length - 1] : actual);
    }

    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar);
    return () => {
      window.removeEventListener('scroll', actualizar);
      window.removeEventListener('resize', actualizar);
    };
  }, [ids]);

  return activa;
}
