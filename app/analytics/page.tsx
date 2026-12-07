import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Store Analytics", description: "Hands-on Google Analytics 4 and paid media analysis of the Google Merchandise Store demo account." };

export default function Analytics() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Reading the store</h1>
          <p className="lede">Hands-on Google Analytics 4 and paid media analysis of the Google Merchandise Store, from where new shoppers come from to where the next ad dollar should go.</p>
          <dl className="meta"><div><dt>Context</dt><dd>Google Digital Marketing &amp; E-commerce Certificate · GA4 demo account</dd></div><div><dt>My part</dt><dd>Individual analysis and recommendations</dd></div><div><dt>Timeline</dt><dd>Summer 2025</dd></div></dl>
        </div>
      </header>

      <section id="analytics">
        <div className="wrap story">
          <div className="story-text">
            <p>Google&apos;s Merchandise Store runs a live GA4 demo account. I used it to answer the questions a store manager would ask: where new shoppers come from, where they drop off, and whether a spike in sales came from something we did.</p>
            <p>Then I took a campaign debrief and worked out which ad channels actually pay back, and where to move the budget.</p>
            <div className="stats">
              <div><b>56K</b><span>new users in January, sized by source</span></div>
              <div><b>1.16%</b><span>sales conversion rate</span></div>
              <div><b>2,029</b><span>abandoned carts</span></div>
              <div><b>$126K</b><span>revenue for the month</span></div>
            </div>
          </div>
          <div className="story-media">
            <div className="chapter-l reveal">
              <h4>From session to purchase.</h4>
              <div className="pcard">
                <p>January events in GA4</p>
                <ol className="timeline-l">
                  <li><b>80,111</b><span><strong>Sessions started.</strong> Google search brought 26.7% of new users; Baidu brought 3.2% but held them for about 12 seconds.</span></li>
                  <li><b>2,960</b><span><strong>Checkouts begun.</strong> Most of them never finished.</span></li>
                  <li><b>931</b><span><strong>Purchases.</strong> 650 of them from first-time buyers.</span></li>
                </ol>
              </div>
              <p className="bigq">I also built GA4 explorations with anomaly detection, to test whether developer and industry events were behind spikes, like <em>purchases running 89% above the expected range</em> after one event.</p>
            </div>
            <div className="chapter-l reveal">
              <h4>Which channels pay back.</h4>
              <div className="pcard">
                <p>LTV to CAC by channel, with the 2.0 floor the campaign needs to stay profitable</p>
                <div className="bars" role="img" aria-label="LTV to CAC: social 4.68, shopping 3.66, display 1.78, search 1.72. Only social and shopping clear the 2.0 floor.">
                  <div className="bar-row"><span><strong>Social</strong>4.67 ROAS</span><span className="track"><i style={{ width: "93.6%" }} /><em style={{ left: "40%" }} aria-hidden="true" /></span><b>4.68</b></div>
                  <div className="bar-row"><span><strong>Shopping</strong>3.55 ROAS</span><span className="track"><i style={{ width: "73.2%" }} /><em style={{ left: "40%" }} aria-hidden="true" /></span><b>3.66</b></div>
                  <div className="bar-row low"><span><strong>Display</strong>1.76 ROAS</span><span className="track"><i style={{ width: "35.6%" }} /><em style={{ left: "40%" }} aria-hidden="true" /></span><b>1.78</b></div>
                  <div className="bar-row low"><span><strong>Search</strong>1.71 ROAS</span><span className="track"><i style={{ width: "34.4%" }} /><em style={{ left: "40%" }} aria-hidden="true" /></span><b>1.72</b></div>
                </div>
                <p className="bars-note">Line marks the 2.0 floor</p>
              </div>
              <div className="pgrid">
                <div className="pcard"><h5>Social ads</h5><p>4.67 ROAS and 4.68 LTV to CAC. The best return in the campaign.</p></div>
                <div className="pcard"><h5>Shopping ads</h5><p>3.55 ROAS, and the highest share of new customers who buy, at 23%.</p></div>
                <div className="pcard"><h5>Search and display</h5><p>1.71 and 1.76 ROAS. Both under the 2.0 LTV to CAC floor.</p></div>
              </div>
              <div className="pcard feature">
                <h5>My recommendation</h5>
                <p>Move about $80K from search to shopping and $13K from display to social, to bring every channel to an LTV to CAC of at least 3. Then spend on custom landing pages where new shoppers convert least.</p>
                <ul className="chips"><li>ROAS</li><li>AOV</li><li>LTV</li><li>LTV to CAC</li></ul>
              </div>
            </div>
            <div className="chapter-l reveal">
              <h4>Also in the toolkit.</h4>
              <ul className="chips"><li>Google Ads A/B test plan</li><li>Google Ads recommendation triage</li><li>Mailchimp email segmentation</li><li>Social listening</li><li>Shopify listings</li><li>SEO titles and meta descriptions</li><li>Customer personas</li></ul>
              <p className="note-l">Certificate project work on Google&apos;s public demo data, not a client engagement.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap next"><Link href="/goop"><span><small>Next project</small><b>The Skin Check</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
