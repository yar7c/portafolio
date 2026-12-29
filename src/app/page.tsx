import { Section } from '@/components/ui/Section';
import { DEMOS, SECTIONS } from '@/data/sections';
import { Header } from '@/modules/cabecera';
import { Footer } from '@/modules/pie';
import { Hero } from '@/modules/portada';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        {/* Por ahora solo con su título: se llenan en las etapas 4 a 6. */}
        <Section id={SECTIONS.project.id} title={SECTIONS.project.title} surface="ink" />
        <Section id={SECTIONS.technologies.id} title={SECTIONS.technologies.title} surface="plain" />
        <Section id={SECTIONS.method.id} title={SECTIONS.method.title} />
        <div id={SECTIONS.demos.id}>
          <Section id={DEMOS.interface.id} title={DEMOS.interface.title} />
          <Section id={DEMOS.server.id} title={DEMOS.server.title} />
        </div>
      </main>
      <Footer />
    </>
  );
}
