import type { Metadata } from "next";
import Link from "next/link";
import { CaseBrief } from "@/components/case-brief";

export const metadata: Metadata = { title: "Small Business Research", description: "How small businesses pass the torch: a grounded-theory study of family business succession." };

export default function Research() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <h1>Passing the torch</h1>
          <p className="lede">How small businesses pass the torch: a grounded-theory study of family business succession.</p>
          <dl className="meta"><div><dt>Context</dt><dd>Family business succession study · UBC Sauder School of Business</dd></div><div><dt>My role</dt><dd>Business Research Assistant</dd></div><div><dt>Timeline</dt><dd>Oct 2025 – now</dd></div><div><dt>Tools &amp; methods</dt><dd>In-depth interviews, AI transcription pipeline, AI-assisted qualitative coding, grounded theory</dd></div><div className="span2"><dt>Deliverables</dt><dd>20+ hours of interview data, 500+ qualitative codes, and two teaching cases in progress</dd></div></dl>
          <CaseBrief
            challenge="Small family businesses rarely plan who takes over, and there is little research on how they actually pass the torch."
            goal="A grounded-theory account of succession, written up as teaching cases."
            strategy="Let the theory come from the field: interview owners first, then code what they say."
            execution="Recruited and interviewed 30+ local small businesses, designed the team’s AI transcription pipeline, and built 500+ qualitative codes."
            results="20+ hours of interviews captured, 80+ hours of manual transcription saved, and a teaching case being finalized for Ivey Publishing."
            takeaway="Automate the slow parts so the team’s time goes to the part that needs people: making sense of the interviews."
          />
        </div>
      </header>

      <section id="research">
        <div className="wrap research">
          <div className="copy reveal">
            <p>As a Business Research Assistant at UBC Sauder, I recruit and interview local small business owners for a grounded-theory study of family business succession. I also designed the AI transcription pipeline the team now uses.</p>
            <p>The work is becoming two teaching cases: one I wrote from field interviews with a small business, being finalized for submission to Ivey Publishing, and one I&apos;m co-authoring on cross-cultural family business succession with a secured publisher.</p>
          </div>
          <div className="copy reveal">
            <div className="stats">
              <div><b>30+</b><span>Businesses interviewed</span></div>
              <div><b>80+</b><span>Hours of manual work saved</span></div>
              <div><b>500+</b><span>Qualitative codes</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap next"><Link href="/fluo"><span><small>Next project</small><b>Fluo</b></span><span className="arrow" aria-hidden="true">→</span></Link></div>
    </>
  );
}
