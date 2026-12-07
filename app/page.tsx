/* eslint-disable @next/next/no-img-element */
import { Tile } from "@/components/tile";
import { WorkDetent } from "@/components/work-detent";

export default function Home() {
  return (
    <>
      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1>Eva Yang</h1>
              <p className="lede">I turn customer research into <strong>positioning, launch plans and campaigns that move numbers.</strong> MS Marketing (Analytics) at USC Marshall.</p>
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
            <p className="lede">From the first interview to the launch plan: a fintech launch at USC, a small-business rebrand in Vancouver, a conjoint study for Nordstrom, client briefs for Archer Aviation, BiotechBeauty and Earthmeal, pitches for Louis Vuitton and Airbnb, GA4 analysis of an online store, launch video for a student venture, audience strategy on my own channels and qualitative research at the University of British Columbia&apos;s Sauder School of Business.</p>
          </div>
          <div className="tiles">
            <Tile href="/fluo" title="Fluo" tags="Research · Positioning · Business model · Launch plan" flag="Semi-finalist" artClass="fluo-art" wide>
              <span className="fluo-mark" aria-hidden="true">fluo<i>.</i></span>
            </Tile>
            <Tile href="/nutea" title="Nü Tea" tags="Brand audit · Segmentation · Repositioning · Promotions" artClass="logo-art nutea-art">
              <img src="/img/logo-nutea-light.png" alt="" width="1000" height="305" />
            </Tile>
            <Tile href="/nordstrom" title="Nordstrom student plan" tags="Conjoint analysis · Latent class segmentation · Market simulation" artClass="word-art nordstrom-art" wide>
              <span className="word-mark" aria-hidden="true">Nordstrom<small>× students</small></span>
            </Tile>
            <Tile href="/archer" title="Archer Aviation" tags="Integrated marketing plan · LA28 · Market analysis" artClass="logo-art archer-art">
              <img src="/img/logo-archer.svg" alt="" width="180" height="44" />
            </Tile>
            <Tile href="/analytics" title="Store analytics" tags="GA4 · Funnel analysis · ROAS and LTV to CAC" artClass="word-art ga-art">
              <span className="word-mark" aria-hidden="true">GA4</span>
            </Tile>
            <Tile href="/goop" title="The Skin Check" tags="IRL to social activation · BiotechBeauty × goop" artClass="word-art goop-art">
              <span className="word-mark" aria-hidden="true">The Skin<br />Check</span>
            </Tile>
            <Tile href="/reborn" title="Reborn by LV" tags="Product launch pitch · Luxury fragrance" artClass="logo-art lv-art">
              <img src="/img/logo-lv.png" alt="" width="661" height="800" />
            </Tile>
            <Tile href="/earthmeal" title="Earthmeal" tags="Experiential event · Live social campaign" artClass="logo-art earthmeal-art">
              <img src="/img/logo-earthmeal.svg" alt="" width="556" height="88" />
            </Tile>
            <Tile href="/airbnb" title="Airbnb" tags="Crisis communication · Stakeholder trust" artClass="logo-art airbnb-art">
              <img src="/img/logo-airbnb.svg" alt="" width="320" height="100" />
            </Tile>
            <Tile href="/rekindle" title="Rekindle launch" tags="Short-form video · Scripting, filming, editing · Enactus UBC" artClass="word-art rekindle-art">
              <span className="word-mark" aria-hidden="true">Rekindle</span>
            </Tile>
            <Tile href="/channels" title="Audience lab" tags="Bilingual content strategy · Douyin · Xiaohongshu" artClass="logo-art icon xhs-art" wide>
              <img src="/img/logo-xhs.png" alt="" width="256" height="256" />
            </Tile>
            <Tile href="/research" title="Passing the torch" tags="Qualitative research · UBC Sauder" artClass="logo-art sauder-art">
              <img src="/img/logo-sauder-white.png" alt="" width="716" height="174" />
            </Tile>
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
            <li>Conjoint &amp; market simulation</li>
            <li>GA4 &amp; paid media analytics</li>
          </ul>
        </div>
      </section>
    </>
  );
}
