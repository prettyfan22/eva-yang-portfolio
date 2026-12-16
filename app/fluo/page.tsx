import type { Metadata } from "next";
import Link from "next/link";
import { FluoStage } from "@/components/fluo-stage";

export const metadata: Metadata = { title: "Fluo Case Study", description: "A money app for socially active college students, taken from research to launch plan in a two-week case competition." };

export default function Fluo() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Launching <span className="wordmark">fluo<i>.</i></span></h1>
          <p className="lede">Survey data settles arguments. When we split the survey by international and domestic students, rent ranked last, so we led Fluo with spend visibility and rewards instead.</p>
          <dl className="meta"><div><dt>Context</dt><dd>USC Marshall MSMKT Case Competition · Semi-finalist</dd></div><div><dt>My role</dt><dd>Competitor analysis, survey analysis, brand archetype and messaging</dd></div><div><dt>Timeline</dt><dd>Fall 2026 · two weeks · team of five</dd></div><div><dt>Goal</dt><dd>A launch plan that gets USC students onto a new money app, judged by a case-competition panel in two weeks.</dd></div><div><dt>Tools &amp; methods</dt><dd>Qualtrics survey (68 usable responses), cross-tabs, competitor and substitute mapping, brand archetypes</dd></div><div><dt>Deliverables</dt><dd>Survey insights report, competitor analysis, The Curator voice guide, hero line and two A/B messages, and the semi-final pitch</dd></div></dl>
        </div>
      </header>

      <FluoStage />


      <div className="wrap learn"><p><span>Next time</span>Let the interviews shape the survey. Some of our questions came from our own hypotheses and led nowhere. I&apos;d build the survey from what the 14 interviews revealed, reach students outside our program and aim for 200+ responses, so the data holds up.</p></div>

      <div className="wrap next"><Link href="/nutea"><span><small>Next project</small><b>Nü Tea</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
