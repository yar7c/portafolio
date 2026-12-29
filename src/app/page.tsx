import { SITE } from '@/data/site';
import { Header } from '@/modules/cabecera';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1} className="wrap py-(--section)">
        {/* Provisional: la portada llega en la etapa 3. */}
        <h1 className="text-h2">{SITE.role}</h1>
      </main>
    </>
  );
}
