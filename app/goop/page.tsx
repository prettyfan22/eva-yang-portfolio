import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "The Skin Check", description: "An in-store to social community activation for BiotechBeauty at goop, built on proof instead of hype." };

export default function Goop() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>The Skin Check</h1>
          <p className="lede">An in-store to social community activation for BiotechBeauty at goop Brentwood, built so women with acne-prone skin can see proof on their own skin before they buy.</p>
          <dl className="meta"><div><dt>Context</dt><dd>BiotechBeauty founder challenge · MKT 528 Marketing Management</dd></div><div><dt>My part</dt><dd>Co-developed the concept, customer journey and pitch</dd></div><div><dt>Timeline</dt><dd>Fall 2026 · Team 10 · team of seven</dd></div></dl>
        </div>
      </header>

      <section id="goop">
        <div className="wrap story">
          <div className="story-text">
            <p>BiotechBeauty makes prestige makeup that is clinically tested to support skin health. Its founder challenged us to grow the brand&apos;s following and build a real community, not just attention.</p>
            <p>Her customer is a woman aged 28 to 48 with acne-prone or sensitive skin who has been let down by &ldquo;clean&rdquo; claims before. She trusts proof, education and in-person advice over ads. So we built the idea around proof she can see on her own skin, and partnered with goop, whose shoppers match her in age, need and price point.</p>
            <div className="stats">
              <div><b>15 min</b><span>one-on-one chemist appointments</span></div>
              <div><b>30–40</b><span>guests across one Saturday</span></div>
              <div><b>14 days</b><span>from first test to Results Night</span></div>
              <div><b>$38</b><span>stick, tried free before buying</span></div>
            </div>
          </div>
          <div className="story-media">
            <div className="chapter-l reveal">
              <h4>A claim gets attention. Proof protects the positioning.</h4>
              <p className="bigq">She wears makeup to feel confident, but fears it is making her skin worse. <em>A free trial on her own skin takes away the risk that a $38 stick will cause a breakout.</em></p>
            </div>
            <div className="chapter-l reveal">
              <h4>One experience, from the store to the feed.</h4>
              <ol className="timeline-l">
                <li><b>Day 0</b><span><strong>The Skin Check.</strong> A BiotechBeauty chemist tests skin barrier and pores, shade-matches each guest, takes a bare-skin photo, and sends her home with a free stick.</span></li>
                <li><b>Day 14</b><span><strong>Results Night.</strong> Guests return for repeat tests and a side-by-side report of their Day 0 and Day 14 photos, then a Q&amp;A and first access to the next product.</span></li>
                <li><b>Day 14+</b><span><strong>Share your result.</strong> One before and after with #BiotechBeauty14DaysUserDiary, reposted by the brand and featured by goop as a reader&apos;s skin story.</span></li>
                <li><b>After</b><span><strong>The group chat.</strong> Chemist office hours, shade votes and invites to the next Skin Check keep the community coming back.</span></li>
              </ol>
            </div>
            <div className="chapter-l reveal">
              <h4>Why it works.</h4>
              <div className="pgrid">
                <div className="pcard"><h5>Social proof</h5><p>Real customers&apos; photos persuade more than paid creators or the brand&apos;s own claims.</p></div>
                <div className="pcard"><h5>Needs, not age</h5><p>Guests are targeted by skin need, with one booking question: &ldquo;What has makeup done to your skin?&rdquo;</p></div>
                <div className="pcard"><h5>Open space</h5><p>Competitors like Tower 28 and ILIA don&apos;t show proof in person. This claims that spot.</p></div>
              </div>
              <div className="pcard feature">
                <h5>Call to action</h5>
                <p className="tagline">Book your free Skin Check with BiotechBeauty at goop.</p>
                <ul className="chips"><li>Instagram bios</li><li>goop newsletter</li><li>QR code on the shelf</li></ul>
              </div>
              <p className="note-l">Pitched to BiotechBeauty&apos;s founder and CEO. The activation and goop partnership are proposals, not brand plans.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap next"><Link href="/reborn"><span><small>Next project</small><b>Reborn by Louis Vuitton</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
