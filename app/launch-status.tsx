import Link from "next/link";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BibtexCitation } from "./bibtex-citation";
import { getTask1PublicConfig } from "./task1/public-config";
import styles from "./paper-guidance.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const finchainBibtex = readFileSync(join(process.cwd(), "public/references/finchain.bib"), "utf8").trim();
const herculeanBibtex = readFileSync(join(process.cwd(), "public/references/herculean.bib"), "utf8").trim();
const finauditingBibtex = readFileSync(join(process.cwd(), "public/references/finauditing.bib"), "utf8").trim();
const overviewCitations = [
  { id: "cup-overview", label: "Cup overview · All participants", name: "FinReason Cup overview", file: "finreason2026-overview.bib" },
  { id: "task1-overview", label: "Task 1 · Verifiable Financial Chain Reasoning", name: "Task 1 overview", file: "finreason2026-task1-overview.bib" },
  { id: "task2-overview", label: "Task 2 · Market-Neutral Hedging", name: "Task 2 overview", file: "finreason2026-task2-overview.bib" },
  { id: "task3-overview", label: "Task 3 · Financial Audit Verification", name: "Task 3 overview", file: "finreason2026-task3-overview.bib" },
].map((entry) => ({ ...entry, bibtex: readFileSync(join(process.cwd(), "public/references", entry.file), "utf8").trim() }));
const ieeeCupUrl = "https://bigdataieee.org/BigData2026/cup/";
const paperSubmissionUrl =
  "https://wi-lab.com/cyberchair/2026/bigdata26/scripts/submit.php?subarea=SC03";
const ieeeTemplateUrl =
  "https://www.ieee.org/conferences/publishing/templates.html";
const contactEmail = "zhuohan.xie@mbzuai.ac.ae";

export function LaunchStatus() {
  const config = getTask1PublicConfig();
  const spaceLinksAreReady = Boolean(
    config.siteMode === "final" &&
      config.developmentSpace.state === "ready" &&
      config.developmentSpace.url &&
      config.testSpace.state === "ready" &&
      config.testSpace.url,
  );

  return (
    <div className={styles.guidance}>
      <div className={styles.submissionPanel}>
        <div className={styles.panelHeading}>
          <h3>Working Notes submission</h3>
          <span className={styles.status}>UNDER REVIEW</span>
        </div>
        <p className={styles.introduction}>
          Teams seeking final ranking and awards must submit a challenge paper
          through the official FinReason Cup track in CyberChair.
        </p>

        <dl className={styles.requirements}>
          <div>
            <dt>Paper length</dt>
            <dd>Up to 10 pages total, including references</dd>
          </div>
          <div>
            <dt>Format</dt>
            <dd>IEEE two-column conference template</dd>
          </div>
          <div>
            <dt>Review</dt>
            <dd>Single-blind; include author names and affiliations</dd>
          </div>
        </dl>

        <div className={styles.dates} aria-label="Working Notes deadlines">
          <div>
            <span>Working Notes</span>
            <strong>2 November 2026</strong>
            <span>23:59 AoE</span>
          </div>
          <div>
            <span>Review feedback and paper status</span>
            <strong>13 November 2026</strong>
          </div>
          <div>
            <span>Camera-ready</span>
            <strong>19 November 2026</strong>
            <span>23:59 AoE</span>
          </div>
        </div>

        <div className={styles.submissionActions}>
          <a className={styles.primaryLink} href={paperSubmissionUrl} target="_blank" rel="noreferrer">
            Submit paper in CyberChair <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <span>SC03 · FinReason Cup</span>
        </div>
        <div className={styles.resourceLinks}>
          <a href={ieeeTemplateUrl} target="_blank" rel="noreferrer">
            Download the official IEEE conference templates
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="https://bigdataieee.org/BigData2026/calls/papers/">
            Conference single-blind policy
          </a>
          <a href={ieeeCupUrl} target="_blank" rel="noreferrer">
            View the IEEE Big Data Cup overview
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <p className={styles.resourceNote}>
        Working Notes must cite the Cup overview and the overview for every task you enter.
        {" "}<Link href="/#paper-references">View required references and BibTeX</Link>.
      </p>

      <details className={styles.supplement}>
        <summary>Schedule and publication requirements</summary>
        <p>
          The schedule was extended on 18 October 2026. Task 1 and Task 3 Test
          submissions close on 25 October 2026, 23:59 AoE. Task 2 also has additional live-trading rounds on 19–23 October; its final action is due on 23 October at 15:25 New York time. Per-round deadlines still apply.
        </p>
        <p>
          The organizers decide paper acceptance; selected accepted papers may
          enter the proceedings subject to conference requirements. Publication
          is not guaranteed.
        </p>
      </details>

      <details className={styles.supplement}>
        <summary>{spaceLinksAreReady ? "Task 1 is live with frozen participant data and direct uploads" : "Task 1 data and submission availability"}</summary>
        <p>
          Task 1 data and tools are released through the participant hub.
          {spaceLinksAreReady
            ? " No pre-registration or access code is required."
            : " Task 1 participant data is published; its two upload links remain under verification."}
        </p>
        {spaceLinksAreReady && (
          <>
            <p>
              <strong>Development:</strong> accepts Team Name plus a 580-row
              predictions ZIP, immediately returns Final answer, Reasoning steps,
              a receipt, and current rank, and publishes the team’s best eligible
              result on the public leaderboard.
            </p>
            <p>
              <strong>Test:</strong> accepts Team Name, Contact Email, and a 928-row
              predictions ZIP, then shows format feedback and an acceptance
              receipt with no online score or rank.
            </p>
          </>
        )}
        <div className={styles.resourceLinks}>
          <Link href="/task1/">Open Task 1 participant hub</Link>
          <Link href="/task1/leaderboard/">Open Task 1 leaderboard hub</Link>
          <Link href="/terms/">Read the Terms of Participation</Link>
          <Link href="/privacy/">Read the Privacy Notice</Link>
          <a href={`mailto:${contactEmail}`}>Contact the organizer team</a>
        </div>
      </details>
    </div>
  );
}

export function PaperReferences() {
  return (
    <div className={styles.references}>
      <div className={styles.citationPolicy}>
        <h3>What to cite</h3>
        <p>
          Your Working Notes must cite <strong>the FinReason Cup overview</strong> and
          {" "}<strong>the overview for each task you participate in</strong>.
          If you enter multiple tasks, cite the Cup overview once and include every relevant task overview.
        </p>
        <ul>
          <li><strong>Task 1:</strong> Cup overview + Task 1 overview + FinChain benchmark paper.</li>
          <li><strong>Task 2:</strong> Cup overview + Task 2 overview + Herculean benchmark paper.</li>
          <li><strong>Task 3:</strong> Cup overview + Task 3 overview + Herculean + FinAuditing benchmark papers.</li>
        </ul>
      </div>
      <div className={styles.overviewCollection}>
        <div className={styles.panelHeading}>
          <h3>Organizer overview papers</h3>
          <a href={`${basePath}/references/finreason2026-overviews.bib`} download>Download all four .bib entries</a>
        </div>
        <p className={styles.resourceNote}>
          These organizer-supplied BibTeX entries are provisional. The manuscripts are in preparation;
          The Cup and Task 1 entries include proposed author names and order.
          The Task 2 author list still uses <code>Pending</code> until its task lead confirms it.
          Publication details are not yet assigned.
          Use these citation keys now and refresh the entries here before submitting your final paper.
        </p>
        <div className={styles.overviewList}>
          {overviewCitations.map((entry) => (
            <details className={styles.overviewEntry} id={entry.id} key={entry.id}>
              <summary>{entry.label}</summary>
              <BibtexCitation
                bibtex={entry.bibtex}
                downloadUrl={`${basePath}/references/${entry.file}`}
                label={entry.bibtex.includes("{{Pending}}") ? "Provisional overview BibTeX · Authors pending" : "Provisional overview BibTeX · Proposed authors"}
                citationName={entry.name}
              />
            </details>
          ))}
        </div>
      </div>
      <article className={styles.referencePanel}>
        <span className={styles.referenceLabel}>Required benchmark reference · Task 1</span>
        <h3>
          <a href="https://aclanthology.org/2026.acl-long.662/">
            FinChain: A Symbolic Benchmark for Verifiable Chain-of-Thought Financial Reasoning
          </a>
        </h3>
        <p className={styles.referenceMetadata}>
          Zhuohan Xie et al. (2026) · ACL 2026, Volume 1: Long Papers, pages 14529–14553.
        </p>
        <p>
          Task 1 Working Notes must cite the benchmark paper. Copy the verified
          BibTeX below into your bibliography. It uses the published ACL 2026
          reference from the{" "}
          <a href="https://aclanthology.org/2026.acl-long.662/">ACL Anthology</a>.
        </p>
        <BibtexCitation bibtex={finchainBibtex} downloadUrl={`${basePath}/references/finchain.bib`} />
      </article>
      <article className={styles.referencePanel}>
        <span className={styles.referenceLabel}>Required benchmark reference · Tasks 2 and 3</span>
        <h3><a href="https://arxiv.org/abs/2605.14355">Herculean: An Agentic Benchmark for Financial Intelligence</a></h3>
        <p className={styles.referenceMetadata}>Xueqing Peng et al. (2026) · arXiv:2605.14355.</p>
        <p>Task 2 and Task 3 Working Notes must cite Herculean in addition to the Cup overview and their task overview.</p>
        <BibtexCitation bibtex={herculeanBibtex} downloadUrl={`${basePath}/references/herculean.bib`} label="Herculean arXiv BibTeX" citationName="Herculean" />
      </article>
      <article className={styles.referencePanel}>
        <span className={styles.referenceLabel}>Required benchmark reference · Task 3</span>
        <h3><a href="https://doi.org/10.1145/3805712.3808578">FinAuditing: A Financial Taxonomy-Structured Multi-Document Benchmark for Evaluating LLMs</a></h3>
        <p className={styles.referenceMetadata}>Yan Wang et al. (2026) · SIGIR 2026, pages 3456–3463.</p>
        <p>Task 3 Working Notes must also cite FinAuditing. This BibTeX uses the published SIGIR 2026 version, with the complete published author list and DOI.</p>
        <BibtexCitation bibtex={finauditingBibtex} downloadUrl={`${basePath}/references/finauditing.bib`} label="Published SIGIR 2026 BibTeX" citationName="FinAuditing" />
      </article>
      <p className={styles.resourceNote}>
        Cite the task data, tools, and any other resources used in your system as appropriate.
      </p>
    </div>
  );
}
