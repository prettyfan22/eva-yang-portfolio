import type { Metadata } from "next";
import Link from "next/link";
import { CaseBrief } from "@/components/case-brief";
import { FluoStage } from "@/components/fluo-stage";

export const metadata: Metadata = { title: "Fluo Case Study", description: "A money app for socially active college students, taken from research to launch plan in a two-week case competition." };

export default function Fluo() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Launching <span className="wordmark">fluo<i>.</i></span></h1>
          <p className="lede">A money app for socially active college students, taken from research to launch plan in a two-week case competition.</p>
          <dl className="meta"><div><dt>Context</dt><dd>USC Marshall MSMKT Case Competition · Semi-finalist</dd></div><div><dt>My role</dt><dd>Competitor analysis, survey analysis, brand archetype and messaging</dd></div><div><dt>Timeline</dt><dd>Fall 2026 · two weeks · team of five</dd></div><div><dt>Tools &amp; methods</dt><dd>Qualtrics survey (99 responses), cross-tabs, competitor and substitute mapping, brand archetypes</dd></div><div className="span2"><dt>Deliverables</dt><dd>Survey insights report, competitor analysis, The Curator voice guide, hero line and two A/B messages, and the semi-final pitch</dd></div></dl>
          <CaseBrief
            challenge="Students want help paying for the fun, but budgeting apps feel like a lecture, and most can’t see where their money goes."
            goal="A launch plan that gets USC students onto a new money app, judged by a case-competition panel in two weeks."
            strategy="Lead with what students said they want: spend visibility and rewards were the top adoption hooks, rent ranked last. Position Fluo as permissive, not restrictive."
            execution="Built the competitor and substitute analysis, cleaned and cross-tabbed our 99-response Qualtrics survey, created The Curator brand archetype and voice guide, and wrote the hero line and two messages for A/B testing."
            results="Semi-finalist in the USC Marshall MSMKT Case Competition."
            takeaway="Survey data settles arguments. Once the cross-tabs showed rent ranked last, we led with spend visibility and rewards instead."
          />
        </div>
      </header>

      <FluoStage />

      <div className="wrap next"><Link href="/nutea"><span><small>Next project</small><b>Nü Tea</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
