/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ZoomImage } from "@/components/zoom-image";

const SLIDES: [string, string][] = [
  ["01", "Title slide: Meet Me at Midnight. See it, hear it and sit inside it before anyone asks you to ride."],
  ["02", "The challenge: 58% want to try an air taxi, but most can't say what one is"],
  ["03", "The insight: people don't trust what they've never seen, or want what isn't meant for them"],
  ["04", "The big idea: Meet Me at Midnight, built on see it fly, hear how quiet, sit inside"],
  ["05", "Who it's for: three personas, first riders, amplifiers and the community"],
  ["06", "Before the Games: Open Saturdays at Hawthorne, with targets for open days, visitors and understanding"],
  ["07", "During the Games: the Flight Board at L.A. LIVE, 12 minutes by Midnight vs 58 by road"],
  ["08", "After the Games: Your Next Flight, planned LA routes and 10,000 sign-ups"],
  ["09", "How it all connects: paid, earned, shared and owned media before, during and after"],
  ["10", "Results and investment: three targets and the $8M budget split"],
  ["11", "The close: meet it before you ride it"],
];

export const metadata: Metadata = { title: "Archer Aviation Plan", description: "An integrated marketing plan that uses LA28 to turn an unfamiliar air taxi into something Angelenos understand, trust and remember." };

export default function Archer() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Meet Me at Midnight</h1>
          <p className="lede">With new technology, familiarity comes before persuasion. People have to meet the product before an ad can work.</p>
          <dl className="meta"><div><dt>Context</dt><dd>Archer Aviation client brief · GSBA 528 Marketing Management · 2nd place</dd></div><div><dt>My role</dt><dd>Company and market analysis, SWOT, the pitch&apos;s hook and insight</dd></div><div><dt>Timeline</dt><dd>Fall 2026 · Team 10</dd></div><div><dt>Goal</dt><dd>Angelenos who understand, trust and want to ride Midnight before, during and after the Games.</dd></div><div><dt>Tools &amp; methods</dt><dd>SWOT, competitor mapping, personas, PESO media plan (paid, earned, shared and owned), Canva</dd></div><div><dt>Deliverables</dt><dd>A written integrated strategic marketing plan, an 11-slide pitch deck and a pitch video</dd></div></dl>
        </div>
      </header>

      <section id="archer">
        <div className="wrap story">
          <div className="story-text">
            <span className="badge">2nd place</span>
            <h2 className="story-title">An air taxi nobody has met.</h2>
            <p>Archer is building Midnight, a piloted, all-electric air taxi, and it is the official air taxi provider of LA28. The brief: use the Games to turn a technology most people have never seen into a brand they understand, trust, want and remember.</p>
            <p>I wrote our company and market analysis, including the SWOT, and opened our pitch video with the hook and the human insight the whole campaign rests on. Our plan placed second.</p>
            <div className="stats">
              <div><b>58%</b><span>of US flyers want to try an air taxi; most can&apos;t say what one is</span></div>
              <div><b>87 hrs</b><span>a year each LA driver loses to traffic</span></div>
              <div><b>$8M</b><span>proposed budget, 35% on live experiences</span></div>
              <div><b>50K</b><span>target waitlist sign-ups by the end of 2028</span></div>
            </div>
          </div>
          <div className="story-media">
            <div className="chapter-l reveal">
              <h4>People don&apos;t trust what they&apos;ve never seen.</h4>
              <p className="bigq">Angelenos accept losing 87 hours a year to traffic because it&apos;s familiar. Flying feels risky because it&apos;s new. <em>Until people see Midnight for themselves, they picture a loud, risky helicopter only the rich can afford.</em></p>
            </div>
            <div className="chapter-l reveal">
              <h4>The big idea: an invitation, not an ad.</h4>
              <div className="idea">
                <div className="pcard feature">
                  <h5>Meet Me at Midnight</h5>
                  <p className="tagline">Meet it before you ride it.</p>
                  <p>Before anyone is asked to ride, they see Midnight fly, hear how quiet it is and sit in the cabin next to the pilot. Every channel and activation does one job: get people to meet it.</p>
                  <ul className="chips"><li>See it fly</li><li>Hear how quiet</li><li>Sit inside</li></ul>
                </div>
                <ZoomImage src="/img/archer/key-art.jpg" alt="Key art concept: an invitation reading You're invited, Meet Me at Midnight, meet it before you ride it, over a photo of Midnight aircraft (photo: Archer Aviation)" loading="lazy" width="524" height="614" />
              </div>
            </div>
            <div className="chapter-l reveal">
              <h4>Three people Archer has to win over.</h4>
              <div className="pgrid">
                <div className="pcard persona"><img src="/img/archer/persona-daniel.jpg" alt="Illustrated portrait of Daniel, a man in his forties in glasses and a blazer" loading="lazy" width="240" height="194" /><h5>First riders</h5><p className="who">Daniel, 44, Santa Monica</p><blockquote>&ldquo;I&apos;d pay almost anything to skip the 405. But I&apos;m not getting into an aircraft until I know it&apos;s been properly tested.&rdquo;</blockquote><p>Values the time saved, but needs proof it&apos;s safe.</p></div>
                <div className="pcard persona"><img src="/img/archer/persona-maya.jpg" alt="Illustrated portrait of Maya, a woman in her twenties with curly hair and a hoodie" loading="lazy" width="240" height="194" /><h5>Amplifiers</h5><p className="who">Maya, 26, Silver Lake</p><blockquote>&ldquo;If I could film a flight over LA, that&apos;s content for weeks. I just don&apos;t know if this is something people like me will ever actually ride.&rdquo;</blockquote><p>Excited to share a new LA experience, unsure it&apos;s meant for people like her.</p></div>
                <div className="pcard persona"><img src="/img/archer/persona-hannah.jpg" alt="Illustrated portrait of Hannah, a woman in her thirties in a denim jacket" loading="lazy" width="240" height="194" /><h5>Neighbors</h5><p className="who">Hannah, 38, Van Nuys</p><blockquote>&ldquo;I&apos;m curious about the technology, but how will flights affect our neighborhood?&rdquo;</blockquote><p>Curious about the technology and how flights may affect her street.</p></div>
              </div>
            </div>
            <div className="chapter-l reveal">
              <h4>One invitation, before, during and after the Games.</h4>
              <ol className="timeline-l">
                <li><b>Before</b><span><strong>Open Saturdays at Hawthorne.</strong> Free monthly days at Archer&apos;s base from April 2027: watch it fly, sit in the cabin, meet the pilot and engineers. Neighbors get the first Saturday.</span></li>
                <li><b>During</b><span><strong>The Flight Board at L.A. LIVE.</strong> A departures-style board in the fan zone showing every real Midnight flight for Team USA, NBC and LA28, with a cabin to step into. If flights slip, it shows certification progress instead.</span></li>
                <li><b>After</b><span><strong>Your Next Flight.</strong> The board moves to people&apos;s phones: explore planned LA routes and join the waitlist for a first ride.</span></li>
              </ol>
              <div className="mocks">
                <figure style={{'--ar': '0.803'} as React.CSSProperties}><ZoomImage src="/img/archer/open-saturdays.jpg" alt="Before: a proposed Instagram post from Archer announcing Open Saturdays at Hawthorne, first Saturday of every month, free, RSVP" loading="lazy" width="472" height="588" /><figcaption>Before · Open Saturdays post</figcaption></figure>
                <figure style={{'--ar': '1.73'} as React.CSSProperties}><ZoomImage src="/img/archer/flight-board.jpg" alt="During: the Midnight Departures board at the L.A. LIVE fan zone, showing 12 minutes by Midnight vs 58 by road to SoFi and 128 flights completed" loading="lazy" width="697" height="403" /><figcaption>During · The Flight Board</figcaption></figure>
                <figure style={{'--ar': '0.524'} as React.CSSProperties}><ZoomImage src="/img/archer/next-flight.jpg" alt="After: the Your Next Flight phone screen, choosing a planned LA route and signing up for service updates" loading="lazy" width="366" height="698" /><figcaption>After · Your Next Flight</figcaption></figure>
              </div>
              <p className="note-l">Concept mockups from our pitch deck. Proposed routes and partners, figures illustrative.</p>
            </div>
            <div className="chapter-l reveal">
              <h4>How we&apos;d know it worked.</h4>
              <div className="kpis">
                <div><b>+20 pts</b><span>Angelenos who can explain what Midnight is, by the Opening Ceremony</span></div>
                <div><b>+15 pts</b><span>who&apos;d feel safe riding it, by the end of the Games</span></div>
                <div><b>50K</b><span>waitlist sign-ups by December 2028</span></div>
              </div>
              <div className="pcard">
                <p>$8M budget</p>
                <div className="alloc" aria-label="Budget split: experiential 35%, paid 25%, earned 15%, shared 15%, owned 10%">
                  <i style={{ width: "35%", background: "var(--figure)" }} /><i style={{ width: "25%", background: "var(--sage)" }} /><i style={{ width: "15%", background: "#8a9a7c" }} /><i style={{ width: "15%", background: "#b9b39f" }} /><i style={{ width: "10%", background: "var(--ink-2)" }} />
                </div>
                <div className="legend-l">
                  <span style={{ "--c": "var(--figure)" } as React.CSSProperties}>Experiential 35%</span>
                  <span style={{ "--c": "var(--sage)" } as React.CSSProperties}>Paid 25%</span>
                  <span style={{ "--c": "#8a9a7c" } as React.CSSProperties}>Earned 15%</span>
                  <span style={{ "--c": "#b9b39f" } as React.CSSProperties}>Shared 15%</span>
                  <span style={{ "--c": "var(--ink-2)" } as React.CSSProperties}>Owned 10%</span>
                </div>
              </div>
              <p className="note-l">All activations, routes and partnerships are proposals, not Archer plans.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="archer-deck" className="deck-section">
        <div className="wrap">
          <h2>The pitch deck</h2>
          <div className="deck">
            {SLIDES.map(([n, alt]) => (
              <ZoomImage key={n} className="reveal" src={`/img/archer/slide-${n}.jpg`} alt={alt} loading="lazy" width={1440} height={810} />
            ))}
          </div>
        </div>
      </section>


      <div className="wrap learn"><p><span>What I&apos;d repeat</span>Start from the client&apos;s biggest worry. Archer&apos;s was trust, so we researched it first, tested whether the concern held up, and built every activation to answer it, while keeping the ideas ambitious but buildable.</p></div>

      <div className="wrap next"><Link href="/lenovo"><span><small>Next project</small><b>Lenovo Yoga</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
