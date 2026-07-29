import { Hero } from "./components/Hero";
import { WhyJoinTheOne } from "./components/WhyJoinTheOne";
import { DoTheMath } from "./components/DoTheMath";
import { LocalLeadership } from "./components/LocalLeadership";
import { Testimonials } from "./components/Testimonials";
import { ResourcesMomentum } from "./components/ResourcesMomentum";
import { FAQ } from "./components/FAQ";
import { FinalCTA } from "./components/FinalCTA";

function App() {
  return (
    <main>
      <Hero />
      <WhyJoinTheOne />
      <DoTheMath />
      <LocalLeadership />
      <Testimonials />
      <ResourcesMomentum />
      <FAQ />
      <FinalCTA />
    </main>
  );
}

export default App;
