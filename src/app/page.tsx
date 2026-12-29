import { Section } from '@/components/ui/Section';
import { DEMOS, SECTIONS } from '@/data/sections';
import { Header } from '@/modules/cabecera';
import { Method } from '@/modules/metodologia';
import { Footer } from '@/modules/pie';
import { Hero } from '@/modules/portada';
import { ProjectStack, ProjectWindow } from '@/modules/proyecto';
import { TechBoard } from '@/modules/tablero';

export default function Home() {
  const { project, technologies, method, demos } = SECTIONS;

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Section id={project.id} title={project.title} surface="ink" aside={<ProjectStack />}>
          <ProjectWindow />
        </Section>
        <Section id={technologies.id} title={technologies.title} surface="plain">
          <TechBoard labelledBy={`t-${technologies.id}`} />
        </Section>
        <Section id={method.id} title={method.title}>
          <Method />
        </Section>
        {/* Las demos, por ahora solo con su título. */}
        <div id={demos.id}>
          <Section id={DEMOS.interface.id} title={DEMOS.interface.title} />
          <Section id={DEMOS.server.id} title={DEMOS.server.title} />
        </div>
      </main>
      <Footer />
    </>
  );
}
