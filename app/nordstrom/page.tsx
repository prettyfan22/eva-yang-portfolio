import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Nordstrom Student Beauty Plan", description: "A choice-based conjoint study of what would make a college student choose Nordstrom beauty over Sephora or Ulta." };

export default function Nordstrom() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Beauty as a gateway</h1>
          <p className="lede">A choice-based conjoint study of what would make a college student choose Nordstrom beauty over Sephora or Ulta, and the student tier that would win them.</p>
          <dl className="meta"><div><dt>Context</dt><dd>MKT 566 Decision Making Using Marketing Analytics · USC Marshall</dd></div><div><dt>My part</dt><dd>Market simulation, scenario waterfall and segment breakdown</dd></div><div><dt>Timeline</dt><dd>Fall 2026 · team of seven</dd></div></dl>
        </div>
      </header>

      <section id="nordstrom">
        <div className="wrap story">
          <div className="story-text">
            <p>Students spend on beauty, but Nordstrom barely registers with them: in our sample, 63% belonged to Sephora&apos;s Beauty Insider and 7% to Nordy Club. Our question was whether a student benefit plan could make beauty the first purchase that brings students into Nordstrom.</p>
            <p>We designed a choice-based conjoint in Sawtooth with seven attributes, ran it with 71 students, and split them into segments with latent class analysis. I built the market simulation: holding Sephora and Ulta at today&apos;s programs and changing Nordstrom&apos;s offer one feature at a time.</p>
            <div className="stats">
              <div><b>71</b><span>students, 12 choice tasks each</span></div>
              <div><b>7</b><span>attributes tested, with a none option</span></div>
              <div><b>3</b><span>latent class segments, chosen by BIC</span></div>
              <div><b>14→60%</b><span>Nordstrom&apos;s simulated share with the full student tier</span></div>
            </div>
          </div>
          <div className="story-media">
            <div className="chapter-l reveal">
              <h4>What we asked students to trade off.</h4>
              <div className="pgrid">
                <div className="pcard"><h5>Earning</h5><p>Student points multiplier from 1x to 1.7x, and what 100 points are worth, $1 to $3 off.</p></div>
                <div className="pcard"><h5>Barrier</h5><p>Minimum annual spend to qualify, from $0 to $800.</p></div>
                <div className="pcard"><h5>Perks</h5><p>Finals-season gifts, a skincare or makeup appointment, and campus pop-up access.</p></div>
              </div>
              <p className="bigq">The spending requirement carried <em>43% of relative importance</em>, more than twice the retailer&apos;s name at 19%. Lowering it is a lever Nordstrom controls that is about as big as Sephora&apos;s brand advantage.</p>
            </div>
            <div className="chapter-l reveal">
              <h4>My part: building the offer one lever at a time.</h4>
              <div className="pcard">
                <p>Simulated share of preference for Nordstrom, against Sephora and Ulta as they are today</p>
                <div className="bars" role="img" aria-label="Waterfall: Nordy Club today 14%, plus 28 points from a 1.7x multiplier, plus 11 from the combined appointment, plus 7 from 100 points worth $3, for 60% with the full student tier against 32% for Sephora.">
                  <div className="bar-row"><span><strong>Nordy Club today</strong>Already free, yet it wins few students</span><span className="track"><i style={{ left: "0%", width: "14%" }} /></span><b>14%</b></div>
                  <div className="bar-row up"><span><strong>1.7x student multiplier</strong>The biggest single lever</span><span className="track"><i style={{ left: "14%", width: "28%" }} /></span><b>+28</b></div>
                  <div className="bar-row up"><span><strong>Skincare + makeup appointment</strong>Builds on consultations Nordstrom already offers</span><span className="track"><i style={{ left: "42%", width: "11%" }} /></span><b>+11</b></div>
                  <div className="bar-row up"><span><strong>100 points worth $3</strong>Closes the redemption gap</span><span className="track"><i style={{ left: "53%", width: "7%" }} /></span><b>+7</b></div>
                  <div className="bar-row total"><span><strong>Full student tier</strong>Sephora at 32%, marked by the line</span><span className="track"><i style={{ left: "0%", width: "60%" }} /><em style={{ left: "32%" }} aria-hidden="true" /></span><b>60%</b></div>
                </div>
              </div>
            </div>
            <div className="chapter-l reveal">
              <h4>Who the offer wins.</h4>
              <div className="pgrid">
                <div className="pcard"><h5>Low-barrier value seekers</h5><p>The largest group. No minimum, faster earning, better redemption. Goes from 15% to 76%.</p></div>
                <div className="pcard"><h5>Pamper &amp; commit</h5><p>Responds most to the combined appointment. Goes from 20% to 58%.</p></div>
                <div className="pcard"><h5>Sephora loyalists</h5><p>Barely moves, even with a richer offer. We chose not to design for them.</p></div>
              </div>
              <div className="kpis">
                <div><b>$0</b><span>minimum spend: join free once student status is verified</span></div>
                <div><b>1.7x</b><span>points on beauty from the first purchase</span></div>
                <div><b>4</b><span>campuses in a paired pilot, two with the tier and two without</span></div>
              </div>
              <p className="note-l">Shares are directional, from a 71-person sample that skews toward graduate and Asian students. Results are share of preference within the study, not market share.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap next"><Link href="/archer"><span><small>Next project</small><b>Archer Aviation</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
