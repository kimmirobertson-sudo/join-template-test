import { Hero } from "./components/Hero";
import { WhyJoinTheOne } from "./components/WhyJoinTheOne";
import { LocalMarketAdvantage } from "./components/LocalMarketAdvantage";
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
      <LocalMarketAdvantage />
      <LocalLeadership />
      <Testimonials />
      <ResourcesMomentum />
      <FAQ />
      <FinalCTA />
    </main>
  );
}

export default App;
