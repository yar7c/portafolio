import { Icon } from '@/components/ui/Icon';
import { PROJECT } from '@/data/project';
import { TECHNOLOGIES } from '@/data/technologies';
import { technologiesNamed } from '@/domain/technologies';

/** Con qué está hecho, junto al título. */
export function ProjectStack() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-ui text-muted lg:max-w-[30rem] lg:justify-end lg:pb-1.5" aria-label="Con qué">
      {technologiesNamed(TECHNOLOGIES, PROJECT.stack).map((technology) => (
        <li key={technology.name} className="inline-flex items-center gap-[0.4rem]">
          <Icon name={technology.icon} size={16} />
          {technology.name}
        </li>
      ))}
    </ul>
  );
}
