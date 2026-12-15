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
          <dl className="meta"><div><dt>Context</dt><dd>USC Marshall MSMKT Case Competition · Semi-finalist</dd></div><div><dt>My role</dt><dd>Business model, roadmap, launch plan, website demo</dd></div><div><dt>Timeline</dt><dd>Fall 2026 · two weeks · team of five</dd></div></dl>
          <CaseBrief
            challenge="Students want help paying for the fun, but budgeting apps feel like a lecture, and most can’t see where their money goes."
            goal="A launch plan that gets USC students onto a new money app, judged by a case-competition panel in two weeks."
            strategy="Position Fluo as permissive, not restrictive: a Money Buddy that says yes, within reason. Free for students, paid by merchants."
            execution="The business model, product roadmap, USC launch plan and website demo, built on our 99-response student survey."
            results="Semi-finalist in the USC Marshall MSMKT Case Competition."
            takeaway="Survey data settles arguments. Once 72% of students said they worried about privacy, a named bank partner went into the launch plan."
          />
        </div>
      </header>

      <FluoStage />

      <div className="wrap next"><Link href="/nutea"><span><small>Next project</small><b>Nü Tea</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
