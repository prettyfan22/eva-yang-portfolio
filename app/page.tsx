/* eslint-disable @next/next/no-img-element */
import { Tile } from "@/components/tile";
import { WorkDetent } from "@/components/work-detent";
import { RESUME } from "@/components/band";

export default function Home() {
  return (
    <>
      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1>Eva Yang</h1>
              <p className="hook">Anyone can do marketing. Few can prove it worked.</p>
              <p className="lede">I&apos;m Eva, an analytical digital marketing strategist. I placed second for an LA28 integrated marketing plan presented to Archer Aviation, reached the semi-finals of the USC Marshall MSMKT Case Competition with Fluo, and have spent six years building audiences on Xiaohongshu and Douyin. <strong>I find where your business belongs in its market and back it with evidence.</strong></p>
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
            <div><b>12M+</b><span>Views on one of my Douyin videos</span></div>
          </div>
        </div>
      </header>

      <section id="work" style={{paddingTop: '0'}}>
        <WorkDetent />
        <div className="wrap">
          <div className="work-head">
            <h2>Selected work</h2>
            <p className="lede">Five projects that show how I work, from the first customer interview to the launch plan: a fintech launch at USC, a rebrand for a Vancouver tea shop, an LA28 plan for Archer Aviation, a campus community for Lenovo Yoga and audience strategy on my own channels.</p>
          </div>
          <div className="tiles">
            <Tile href="/fluo" title="Fluo" tags="Survey research · Competitor analysis · Brand voice · Messaging" flag="Semi-finalist" artClass="fluo-art" wide>
              <span className="fluo-mark" aria-hidden="true">fluo<i>.</i></span>
            </Tile>
            <Tile href="/nutea" title="Nü Tea" tags="Brand audit · Segmentation · Repositioning · Promotions" artClass="logo-art nutea-art">
              <img src="/img/logo-nutea-light.png" alt="" width="1000" height="305" />
            </Tile>
            <Tile href="/archer" title="Archer Aviation" tags="Integrated marketing plan · LA28 · Market analysis" flag="2nd place" artClass="logo-art archer-art">
              <img src="/img/logo-archer.svg" alt="" width="180" height="44" />
            </Tile>
            <Tile href="/lenovo" title="Lenovo Yoga" tags="Campus community · Growth strategy · Social campaign" artClass="logo-art lenovo-art">
              <span className="lenovo-mark" aria-hidden="true">Lenovo<i>YOGA</i></span>
            </Tile>
            <Tile href="/channels" title="Audience lab" tags="Bilingual content strategy · Douyin · Xiaohongshu" artClass="logo-art icon xhs-art">
              <img src="/img/logo-xhs.png" alt="" width="256" height="256" />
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
          </ul>
        </div>
      </section>
    </>
  );
}
