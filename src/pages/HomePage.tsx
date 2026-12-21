import { profile } from '../content/profile';
import { Hero } from '../sections/Hero';
import { Marquee } from '../components/Marquee';
import { FransNews } from '../sections/FransNews';
import { DeliveredProjectsHome } from '../sections/DeliveredProjectsHome';
import { ProjectsShowcase } from '../sections/ProjectsShowcase';
import { InternalSystems } from '../sections/InternalSystems';
import { About } from '../sections/About';
import { Atuacao } from '../sections/Atuacao';
import { Certs, Recognition } from '../sections/Certs';
import { Stack } from '../sections/Stack';
import { Trajetoria } from '../sections/Trajetoria';
import { Contact } from '../sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={profile.marqueeItems} />
      <FransNews />
      <DeliveredProjectsHome />
      <Recognition />
      <ProjectsShowcase />
      <About />
      <Atuacao />
      <Certs />
      <Stack />
      <Trajetoria />
      <InternalSystems />
      <Contact />
    </>
  );
}
