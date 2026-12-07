import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Rekindle Launch", description: "Short-form video and launch content for Rekindle, an Enactus UBC social enterprise that turns Vancouver's wood waste into products." };

export default function Rekindle() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Rekindle, on camera</h1>
          <p className="lede">Short-form video and launch content for Rekindle, an Enactus UBC social enterprise that turns Vancouver&apos;s wood waste into new products.</p>
          <dl className="meta"><div><dt>Role</dt><dd>Marketing Associate, Enactus UBC</dd></div><div><dt>When</dt><dd>Oct 2025 – Apr 2026</dd></div><div><dt>My part</dt><dd>Scripting, filming and editing short-form video</dd></div></dl>
        </div>
      </header>

      <section id="rekindle">
        <div className="wrap story">
          <div className="story-text">
            <p>Rekindle is a student-run venture at Enactus UBC that repurposes wood waste into products like coasters. On the marketing team, I owned short-form video: planning the shot lists, scripting, filming and editing.</p>
            <p>The goal was brand storytelling: show the people and the craft behind the product, build noise before launch, and carry people from the first post to a purchase.</p>
            <div className="stats">
              <div><b>4</b><span>department meetings filmed for executive intros</span></div>
              <div><b>Feb 25</b><span>2026 launch event at UBC</span></div>
              <div><b>3</b><span>campaign phases: final push, launch week, post-launch</span></div>
            </div>
          </div>
          <div className="story-media">
            <div className="chapter-l reveal">
              <h4>Meet the people behind the product.</h4>
              <p className="bigq">Instead of one stiff filming day, I went to each team where it already worked: <em>Internal, External, Marketing and Product meetings</em>, filming executives in their element for a series of introduction videos.</p>
            </div>
            <div className="chapter-l reveal">
              <h4>From workshop footage to launch night.</h4>
              <ol className="timeline-l">
                <li><b>Plan</b><span><strong>Shot lists and series.</strong> Planned which moments to capture at the product workshop, and broke short videos into multi-part series.</span></li>
                <li><b>Shoot</b><span><strong>Exec intros and process.</strong> Filmed across departments and the workshop, so the story covered both the people and the craft.</span></li>
                <li><b>Edit</b><span><strong>Short-form cuts.</strong> Edited for Instagram and TikTok, posted on the team&apos;s Tuesday to Thursday content calendar.</span></li>
                <li><b>Launch</b><span><strong>Pre and post-launch content.</strong> Supported social posts, email marketing, digital invitations and content capture for the February launch party.</span></li>
              </ol>
            </div>
            <div className="chapter-l reveal">
              <h4>What I practised.</h4>
              <ul className="chips"><li>Scripting</li><li>Filming</li><li>Video editing</li><li>Content calendars</li><li>Launch campaigns</li><li>Brand storytelling</li></ul>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap next"><Link href="/channels"><span><small>Next project</small><b>Audience lab</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
