import type { Metadata } from "next";
import Link from "next/link";
import { ZoomImage } from "@/components/zoom-image";

export const metadata: Metadata = { title: "Nü Tea Rebrand", description: "Turning a neighborhood tea shop that looked like everyone else into the one known for fresh, local ingredients." };

export default function Nutea() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Repositioning Nü Tea</h1>
          <p className="lede">A new look only pays off when the promotions follow the customer segments. The seasonal calendar is what moved sales 18%.</p>
          <dl className="meta"><div><dt>Context</dt><dd>Independent tea shop in Vancouver’s crowded tea market</dd></div><div><dt>My role</dt><dd>Marketing &amp; Branding Lead</dd></div><div><dt>Timeline</dt><dd>May – Aug 2025</dd></div><div><dt>Goal</dt><dd>Give customers a clear reason to choose Nü Tea, and grow sales.</dd></div><div><dt>Tools &amp; methods</dt><dd>Brand audit, customer segmentation, menu and pricing review, competitor benchmarking, promotion calendar, Instagram and Xiaohongshu</dd></div><div><dt>Deliverables</dt><dd>Repositioning and an identity brief, a new menu and loyalty card made with the designers, a seasonal promotion calendar and bilingual social campaigns</dd></div></dl>
        </div>
      </header>

      <section id="nutea">
        <div className="wrap story">
          <div className="story-text">
            <h2 className="story-title">A tea shop that blended in.</h2>
            <p>Vancouver&apos;s tea market is crowded, and Nü Tea looked like everyone else. As its Marketing &amp; Branding Lead in 2025, I ran a brand audit and segmented its customers, then repositioned the shop around what set it apart: fresh, clean ingredients from trusted local suppliers.</p>
            <p>I briefed international designers on the new identity, built a seasonal promotion calendar from the segmentation, and ran bilingual campaigns on Instagram and Xiaohongshu for the key segments.</p>
            <div className="stats">
              <div><b>+18%</b><span>Sales from the seasonal promotion strategy</span></div>
              <div><b>+11%</b><span>Average order value</span></div>
              <div><b>+1,300%</b><span>Social views</span></div>
              <div><b>+933%</b><span>Shares</span></div>
            </div>
            <p className="note-l">Monthly figures, compared with the average month before I joined in May 2025.</p>
            <a className="link-more" href="https://www.instagram.com/nutea_kerrisdale/" target="_blank" rel="noopener">See Nü Tea on Instagram ↗</a>
          </div>
          <div className="story-media">
            <div className="chapter-l reveal">
              <h4>Four customers, four reasons to come in.</h4>
              <div className="pgrid two">
                <div className="pcard"><h5>After-school kids</h5><p>Elementary school students from nearby schools, stopping in after class.</p></div>
                <div className="pcard"><h5>Neighborhood regulars</h5><p>Locals who make Nü Tea part of their routine.</p></div>
                <div className="pcard"><h5>University students</h5><p>Students who travel across the city to get there.</p></div>
                <div className="pcard"><h5>Trend seekers</h5><p>Customers who come for what&apos;s new and seasonal, and share it.</p></div>
              </div>
            </div>
            <ZoomImage className="reveal" src="/img/nutea-bags.jpg" alt="Nü Tea identity on cups and tote bags in white and deep green" loading="lazy" width="1098" height="700" />
            <div className="pair reveal">
              <ZoomImage style={{'--ar': '0.7505'} as React.CSSProperties} src="/img/nutea-mango.jpg" alt="Mango Cheese seasonal drink poster" loading="lazy" width="692" height="922" />
              <ZoomImage style={{'--ar': '0.8000'} as React.CSSProperties} src="/img/nutea-strawberry.jpg" alt="Strawberry Milk series poster" loading="lazy" width="648" height="810" />
            </div>
            <div className="chapter-l reveal">
              <h4>A menu that reads easily and prices to compete.</h4>
              <p className="bigq">I reviewed the whole menu from a customer&apos;s point of view: fewer, clearer categories, icons for customizations, and prices that are <em>consistent across the menu and competitive</em> with three rival tea shops I benchmarked.</p>
            </div>
            <ZoomImage className="reveal" src="/img/nutea-menu.jpg" alt="Nü Tea menu: few categories, with icons for customizations" loading="lazy" width="1100" height="707" />
            <div className="pair reveal">
              <ZoomImage style={{'--ar': '1.7514'} as React.CSSProperties} src="/img/nutea-loyalty.jpg" alt="Nü Tea loyalty stamp card" loading="lazy" width="916" height="523" />
              <ZoomImage style={{'--ar': '1.7611'} as React.CSSProperties} src="/img/nutea-event.jpg" alt="Nü Tea event and catering card" loading="lazy" width="914" height="519" />
            </div>
            <ZoomImage className="reveal" src="/img/nutea-xhs.jpg" alt="Nü Tea Xiaohongshu posts: the rebranding day celebration and two seasonal drink launches" loading="lazy" width="1200" height="506" />
          </div>
        </div>
      </section>

      <div className="wrap learn"><p><span>Next time</span>Aim wider for the launch event. We invited creators the brand already knew; for the biggest event of the year, I&apos;d pitch creators with larger followings. Playing it safe caps how far a launch can reach.</p></div>

      <div className="wrap next"><Link href="/archer"><span><small>Next project</small><b>Archer Aviation</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
