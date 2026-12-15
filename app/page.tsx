/* eslint-disable @next/next/no-img-element */
import { Tile } from "@/components/tile";
import { WorkDetent } from "@/components/work-detent";
import { RESUME } from "@/components/band";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1>Eva Yang</h1>
              <p className="lede">Brand and consumer insights marketer. I turn customer research into <strong>positioning, launch plans and campaigns that move numbers.</strong> MS Marketing (Analytics) at USC Marshall.</p>
              <div className="hero-actions">
                <a className="cta solid" href={RESUME} target="_blank" rel="noopener">Download résumé</a>
                <a className="cta" href="#contact">Get in touch</a>
              </div>
            </div>
            <figure>
              <img src="/img/hero.jpg" alt="Eva Yang at a café table in Vancouver" width="825" height="1100" />
            </figure>
          </div>
          <div className="proof">
            <div><b>Semi-finalist</b><span>USC Marshall MSMKT Case Competition, Fluo</span></div>
            <div><b>+18%</b><span>Sales growth from a seasonal strategy at Nü Tea</span></div>
            <div><b>30+</b><span>Small businesses interviewed for UBC Sauder research</span></div>
            <div><b>12M+</b><span>Views across my own bilingual social channels</span></div>
          </div>
        </div>
      </header>

      <section id="work" style={{paddingTop: '0'}}>
        <WorkDetent />
        <div className="wrap">
          <div className="work-head">
            <h2>Selected work</h2>
            <p className="lede">Five projects that show how I work, from the first customer interview to the launch plan: a fintech launch at USC, a rebrand for a Vancouver tea shop, an LA28 plan for Archer Aviation, a pitch to Louis Vuitton&apos;s board and audience strategy on my own channels.</p>
          </div>
          <div className="tiles">
            <Tile href="/fluo" title="Fluo" tags="Survey research · Competitor analysis · Brand voice · Messaging" flag="Semi-finalist" artClass="fluo-art" wide>
              <span className="fluo-mark" aria-hidden="true">fluo<i>.</i></span>
            </Tile>
            <Tile href="/nutea" title="Nü Tea" tags="Brand audit · Segmentation · Repositioning · Promotions" artClass="logo-art nutea-art">
              <img src="/img/logo-nutea-light.png" alt="" width="1000" height="305" />
            </Tile>
            <Tile href="/archer" title="Archer Aviation" tags="Integrated marketing plan · LA28 · Market analysis" artClass="logo-art archer-art">
              <img src="/img/logo-archer.svg" alt="" width="180" height="44" />
            </Tile>
            <Tile href="/reborn" title="Reborn by LV" tags="Product launch pitch · Luxury fragrance" artClass="logo-art lv-art">
              <img src="/img/logo-lv.png" alt="" width="661" height="800" />
            </Tile>
            <Tile href="/channels" title="Audience lab" tags="Bilingual content strategy · Douyin · Xiaohongshu" artClass="logo-art icon xhs-art">
              <img src="/img/logo-xhs.png" alt="" width="256" height="256" />
            </Tile>
          </div>
          <div className="more">
            <h3>More projects</h3>
            <ul>
              <li><Link href="/earthmeal"><span className="art logo-art earthmeal-art"><img src="/img/logo-earthmeal.svg" alt="" width="556" height="88" /></span><span className="cap"><b>Earthmeal</b><span>Experiential event · Live social campaign</span></span><span className="arrow" aria-hidden="true">→</span></Link></li>
              <li><Link href="/airbnb"><span className="art logo-art airbnb-art"><img src="/img/logo-airbnb.svg" alt="" width="320" height="100" /></span><span className="cap"><b>Airbnb</b><span>Crisis communication · Stakeholder trust</span></span><span className="arrow" aria-hidden="true">→</span></Link></li>
              <li><Link href="/research"><span className="art logo-art sauder-art"><img src="/img/logo-sauder-white.png" alt="" width="716" height="174" /></span><span className="cap"><b>Passing the torch</b><span>Qualitative research · UBC Sauder</span></span><span className="arrow" aria-hidden="true">→</span></Link></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <h2>What I do</h2>
          <ul className="do-list">
            <li>Customer interviews &amp; surveys</li>
            <li>Positioning &amp; brand strategy</li>
            <li>Go-to-market &amp; launch planning</li>
            <li>Business models &amp; partnerships</li>
            <li>Segmentation &amp; promotions</li>
            <li>Channel strategy, EN &amp; CN</li>
          </ul>
        </div>
      </section>
    </>
  );
}
