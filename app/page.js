import Navbar from './components/navbar';
import Hero from './components/Hero';
import Skill from './components/Skill';
import About from './components/About';
import Statistics from './components/Statistics';
import Service from './components/Service';
import Project from './components/Project';
import Testimonial from './components/Testimonials';
import Footer from './components/Footer';
import MagicGlow from './components/MagicGlow';

export default function Home() {
  return (
    <main className="overflow-x-hidden w-full">
      <MagicGlow />
      <Navbar />
      <Hero />
      <Skill />
      <About />
      <Statistics />
      <Service />
      <Project />
      <Testimonial />
      <Footer />
    </main>
  );
}

