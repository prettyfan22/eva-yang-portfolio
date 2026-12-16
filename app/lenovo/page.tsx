import type { Metadata } from "next";
import Link from "next/link";
import { CaseBrief } from "@/components/case-brief";
import { ZoomImage } from "@/components/zoom-image";

export const metadata: Metadata = { title: "Lenovo Yoga: Make It Visible", description: "A campus community campaign that makes Lenovo Yoga the device students use to turn rough ideas into work they can show." };

export default function Lenovo() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Make It Visible</h1>
          <p className="lede">A campus community campaign for Lenovo Yoga that helps students outside the arts turn rough ideas into work they can show, and makes the Yoga the device they do it on.</p>
          <dl className="meta">
            <div><dt>Context</dt><dd>Lenovo Yoga campus community challenge · GSBA 528 Marketing Management</dd></div>
            <div><dt>My role</dt><dd>The growth strategy: The Builder&apos;s Path, for the Yoga 9i 2-in-1</dd></div>
            <div><dt>Timeline</dt><dd>Fall 2026 · Team 10 · seven people</dd></div>
            <div><dt>Tools &amp; methods</dt><dd>Audience insight, community design, KPI scorecard, ChatGPT for post mockups</dd></div>
            <div className="span2"><dt>Deliverables</dt><dd>Campaign plan: target and insight, The Builder&apos;s Room community, a launch event, five grassroots tactics, three social posts, the growth program and five KPIs</dd></div>
          </dl>
          <CaseBrief
            challenge="Business, communication and engineering students have strong ideas but were never taught design, so their work looks weaker than their thinking. Lenovo Yoga wasn’t part of that story."
            goal="A campus community that makes Lenovo Yoga part of how these students build, and lifts purchase intent along the way."
            strategy="Help, not ads: The Builder’s Room, where students bring a real project, get coached and leave with something they’re proud to show."
            execution="I owned the growth strategy: The Builder’s Path, a semester-long program that takes a student from a 10-second test of their idea to a pitch in front of Lenovo’s marketers."
            results="Proposed: 70 finished projects, 70% of members reporting higher confidence, and 20% more students likely to buy a Yoga by the Showcase."
            takeaway="A brand earns its place in a community by helping people make progress on something they already care about."
          />
        </div>
      </header>

      <section id="lenovo">
        <div className="wrap story">
          <div className="story-text">
            <h2 className="story-title">Big ideas, no design training.</h2>
            <p>We targeted USC students who have to make pitch decks, portfolios and product mock-ups but aren&apos;t art majors. Art students already have their tools and loyalties; these students don&apos;t know what could help them, so Lenovo can be the first brand to show them.</p>
            <p>The community gives them what they lack: skills, time and feedback. My part was growth: how a first visit becomes a finished project, a professional connection and the confidence to pitch the next idea.</p>
            <div className="stats">
              <div><b>12</b><span>student ambassadors, half from design programs</span></div>
              <div><b>6</b><span>partner clubs, with workshops timed to real deadlines</span></div>
              <div><b>70</b><span>finished projects targeted by the Showcase</span></div>
              <div><b>+20%</b><span>target lift in students likely to buy a Yoga</span></div>
            </div>
            <p className="note-l">Post visuals are concept mockups our team made with ChatGPT.</p>
          </div>
          <div className="story-media">
            <div className="chapter-l reveal">
              <h4>Their work looks weaker than their thinking.</h4>
              <p className="bigq">Students want to show their ideas visually, but they were never taught design. <em>Lenovo Yoga can give them the tools, the skills and the people to make those ideas visible.</em></p>
            </div>
            <div className="chapter-l reveal">
              <h4>The big idea: Make It Visible.</h4>
              <div className="pair">
                <ZoomImage style={{'--ar': '0.5625'} as React.CSSProperties} src="/img/lenovo/post-1.jpg" alt="Post 1, awareness Reel: a rough poster sketch becomes a finished USC Film Festival poster. How did that become this?" loading="lazy" width="675" height="1200" />
                <ZoomImage style={{'--ar': '0.5625'} as React.CSSProperties} src="/img/lenovo/post-2.jpg" alt="Post 2, participation Story: the #MakeItVisibleUSC challenge invites students to share an idea they never brought to life" loading="lazy" width="675" height="1200" />
              </div>
              <ZoomImage className="reveal" src="/img/lenovo/post-3.jpg" alt="Post 3, community carousel: a weekly student spotlight showing a rough idea, the process and the final piece" loading="lazy" width="1200" height="799" />
            </div>
            <div className="chapter-l reveal">
              <h4>My part: The Builder&apos;s Path.</h4>
              <p className="bigq">Lenovo helps students grow by giving them real practice turning ideas into work <em>stakeholders say yes to</em>, on one device built for every stage.</p>
              <ol className="timeline-l">
                <li><b>Try it</b><span>At the launch event and the Stranger Test booth, students find out whether their idea lands in 10 seconds.</span></li>
                <li><b>Learn it</b><span>Coaching sessions in The Builder&apos;s Room help them sketch, structure and design the idea on the Yoga 9i 2-in-1.</span></li>
                <li><b>Prove it</b><span>In the case competition, teams borrow a Yoga, work with Lenovo&apos;s marketing team as a real stakeholder and pitch in tent mode for direct feedback.</span></li>
              </ol>
              <div className="pgrid">
                <div className="pcard"><h5>A finished piece</h5><p>A portfolio project students can use in recruiting.</p></div>
                <div className="pcard"><h5>Real feedback</h5><p>Notes from an industry stakeholder, not just classmates.</p></div>
                <div className="pcard"><h5>A connection</h5><p>A professional contact and the confidence to pitch the next idea.</p></div>
              </div>
            </div>
            <div className="chapter-l reveal">
              <h4>How we&apos;d know it worked.</h4>
              <div className="kpis">
                <div><b>30%</b><span>of members attend two or more sessions</span></div>
                <div><b>70%</b><span>report higher confidence, intake vs Showcase</span></div>
                <div><b>100</b><span>#MakeItVisibleUSC posts students share on their own</span></div>
              </div>
              <p className="note-l">All targets are our team&apos;s proposals, not Lenovo results.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap next"><Link href="/channels"><span><small>Next project</small><b>Audience lab</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
