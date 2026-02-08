import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Portfolio } from "./components/Portfolio";
import { Trips } from "./components/Trips";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="size-full">
      <Navigation />
      <Hero />
      <About />
      <Portfolio />
      <Trips />
      <Contact />
    </div>
  );
}
