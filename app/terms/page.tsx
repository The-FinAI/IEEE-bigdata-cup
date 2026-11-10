import { Task1RulesClarification } from "../task1/rules-clarification";
import type { Metadata } from "next";
import Link from "next/link";

const contactEmail = "zhuohan.xie@mbzuai.ac.ae";
const pageUrl = "https://the-finai.github.io/IEEE-bigdata-cup/terms/";
const pageDescription =
  "Organizer-maintained participation terms for the FinReason Cup at IEEE Big Data 2026.";

export const metadata: Metadata = {
  title: "Terms of Participation | FinReason Cup",
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Terms of Participation | FinReason Cup",
    description: pageDescription,
    siteName: "FinReason Cup",
    type: "website",
    url: pageUrl,
    images: [
      {
        url: "https://the-finai.github.io/IEEE-bigdata-cup/og.jpg",
        width: 1200,
        height: 630,
        alt: "FinReason Cup 2026 participant information",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Participation | FinReason Cup",
    description: pageDescription,
    images: ["https://the-finai.github.io/IEEE-bigdata-cup/og.jpg"],
  },
};

export default function TermsPage() {
  return (
    <main className="task-hub-page policy-page">
      <nav className="task-hub-nav" aria-label="Policy navigation">
        <Link href="/">FinReason Cup</Link>
        <Link href="/privacy/">Privacy notice</Link>
      </nav>

      <header className="task-hub-heading policy-heading">
        <p className="section-index">PARTICIPANT INFORMATION / TERMS</p>
        <h1>Terms of Participation.</h1>
        <p>
          These organizer-maintained terms describe the current participation,
          submission, evaluation, and publication routes for FinReason Cup.
        </p>
        <dl className="policy-meta">
          <div>
            <dt>Effective</dt>
            <dd>16 September 2026</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </dd>
          </div>
        </dl>
      </header>

      <div className="policy-content">
        <section className="policy-section" aria-labelledby="terms-scope">
          <p className="section-index">01 / SCOPE</p>
          <h2 id="terms-scope">About these terms</h2>
          <p>
            These terms apply to the organizer-maintained FinReason Cup website
            and participant services operated for the challenge. FinReason Cup
            is listed as Challenge 03 of the IEEE Big Data Cup 2026. The
            organizer team is led by The Fin AI, with contributors affiliated
            with several universities. Those affiliations do not imply
            institutional sponsorship. These terms do not state that IEEE or an
            affiliated university authored or legally endorsed them.
          </p>
          <p>
            By using an organizer-operated participant service or submitting
            competition materials, a team agrees to these terms and the
            task-specific rules published with the applicable verified release.
          </p>
          <p>
            Deadline extension, 18 October 2026: Task 1 and Task 3 Test submissions
            are due on 25 October 2026, 23:59 Anywhere on Earth (AoE, UTC−12).
            Final results for Tasks 1 and 3 are scheduled for 27 October.
            Task 2 also has additional live-trading rounds on 19–23 October, with its final action due on 23 October at 15:25 New York time. Per-round deadlines still apply. Working Notes for all tasks are due separately
            on 2 November 2026, 23:59 AoE.
          </p>
          <p>
            For Task 1, required solution materials mean the canonical Test prediction ZIP
            for all 928 questions, submitted through the Task 1 Test portal. Every team seeking
            final ranking must submit it; Development uploads alone do not qualify. No separate
            source-code archive, model weights, repository link, or additional report is required
            by 25 October. Code and reproducibility materials may be shared voluntarily with
            Working Notes. Teams seeking final ranking and awards must submit the separate
            Working Notes paper through CyberChair SC03 by 2 November 2026, 23:59 AoE.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-routes">
          <p className="section-index">02 / OFFICIAL ROUTES</p>
          <h2 id="terms-routes">Use the route assigned to each item</h2>
          <ul className="policy-list">
            <li>
              Submit the challenge paper through the FinReason Cup SC03 track in
              CyberChair.
            </li>
            <li>
              Submit Task 1 competition files only through the verified
              development or test service linked from the Task 1 participant
              hub.
            </li>
          </ul>
          <p>
            Task 1 does not require pre-registration, organizer approval, an
            access code, or a participant account. Development submission uses
            Team Name and a canonical ZIP. Test submission uses the same Team
            Name, a Contact Email, and a canonical ZIP. The Contact Email is not
            a login, is never published, and is used only for submission
            identification, submission-related support, matching final results
            to the related challenge paper, and selecting the latest accepted test submission
            and handling repeat uploads through a non-public pseudonymous
            identifier.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-conduct">
          <p className="section-index">03 / PARTICIPATION</p>
          <h2 id="terms-conduct">Team and submission conduct</h2>
          <p>
            Teams must use one consistent Team Name, provide an accurate Contact
            Email for test submissions, and submit only materials they are
            permitted to use. Submissions must follow the published schema and
            must not contain malware, credentials, hidden network calls, or
            material intended to access private evaluation data or disrupt the
            service.
          </p>
          <p>
            Task 3 cases are real SEC filings and carry their own identifiers, so
            a team can work out which filing a case came from. Deriving the two
            reported values from the filing materials supplied with the case is
            the task. Reading either value out of an external source that already
            publishes data-quality findings for that filing &mdash; or out of any
            other record of the expected answer &mdash; is not, and a submission
            produced that way is not a valid entry, whether or not the source is
            public. The organizers may ask a team to describe how a result was
            produced before confirming a final ranking.
          </p>
          <p>
            Attempts to obtain hidden answers, bypass submission constraints,
            evade applicable service safeguards, impersonate another team, or interfere with
            evaluation integrity may be rejected or removed from ranking. The
            organizers will document any material enforcement decision and give
            the affected team a contact route.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-task3-revisions">
          <p className="section-index">04 / TASK 3 TEST REVISIONS</p>
          <h2 id="terms-task3-revisions">Which Task 3 Test submission counts</h2>
          <p>
            There is no daily or total Task 3 Test submission-count limit before 25 October
            2026, 23:59 AoE. Use the same Team Name and Contact Email for every revision.
            The latest accepted, valid Test submission before the deadline supersedes earlier
            submissions for final evaluation. Invalid or rejected uploads do not replace the
            last accepted submission. An identical repeat upload returns its original receipt
            and acceptance time and does not create a new latest submission. Earlier records
            remain private for audit purposes. Test scores and ranks remain hidden until final
            results are released.
          </p>
          <p>
            The last submission decides the result rather than the best one. The Test phase
            returns no score precisely so that the held-out cases cannot be used to choose
            between a team&rsquo;s own candidates; ranking the best of several uploads would
            hand back that choice.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-evaluation">
          <p className="section-index">04 / EVALUATION</p>
          <h2 id="terms-evaluation">Task 1 scores and results</h2>
          <p>
            Test submission policy update, 16 September 2026: there is no daily or total
            Test submission-count limit before 25 October 2026, 23:59 AoE. Use the same
            Team Name and Contact Email for every revision. The latest accepted, valid Test
            submission before the deadline supersedes earlier submissions for final evaluation.
            Invalid or rejected uploads do not replace the last accepted submission.
            An identical repeat upload returns its original receipt and acceptance time and
            does not create a new latest submission. This policy supersedes previous Test
            submission-count limits; Development limits are unchanged.
          </p>
          <p>
            Public training materials may be used as described in their release
            documentation. Accepted development submissions return Final answer
            and Reasoning steps scores, a receipt, and current rank, and each
            team&apos;s best eligible result appears on the public development leaderboard.
            Test uploads receive public-format validation feedback and an acceptance receipt when accepted. They do
            not receive an online score, rank, answer-correctness feedback, score-derived signal,
            or scored test leaderboard entry. The organizers perform official test
            evaluation after submissions close.
          </p>
          <p>
            Development scores are feedback for the active development phase.
            Official results are determined from the frozen task contract,
            eligible submission, and organizer evaluation record. The organizers
            may correct a demonstrable technical or scoring error and will
            disclose a material correction that changes published results.
          </p>
        </section>

        <Task1RulesClarification />

        <section className="policy-section" aria-labelledby="terms-public-results">
          <p className="section-index">05 / PUBLIC RESULTS</p>
          <h2 id="terms-public-results">Leaderboard visibility</h2>
          <p>
            Each team&apos;s best eligible development result appears on the
            public development leaderboard. Public fields are limited to Team
            Name, rank, aggregate scores, and acceptance time. Raw submissions,
            Contact Email, private identifiers, hidden evaluation data, and
            evaluation receipts are not public leaderboard fields.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-paper">
          <p className="section-index">06 / PAPER</p>
          <h2 id="terms-paper">Challenge paper and publication</h2>
          <p>
            Include author names and affiliations in the Working Notes PDF. FinReason follows
            the <a href="https://bigdataieee.org/BigData2026/calls/papers/">conference&apos;s single-blind review policy</a>.
            Working Notes must cite the FinReason Cup overview and the overview for every task entered.
            Multi-task papers cite the Cup overview once and include all applicable task overviews.
            Task 1 papers must additionally cite the{" "}
            <a href="https://aclanthology.org/2026.acl-long.662/">FinChain benchmark paper (ACL 2026)</a>.
            Task 2 and Task 3 papers must also cite <a href="https://arxiv.org/abs/2605.14355">Herculean</a>.
            Task 3 papers must additionally cite <a href="https://doi.org/10.1145/3805712.3808578">FinAuditing (SIGIR 2026)</a>.
            Copy or download the BibTeX from the <Link href="/#paper-references">citation guidance</Link>.
            The Cup, Task 1, and Task 3 entries include proposed author lists; Task 2 authors await confirmation. Refresh these provisional entries before final paper submission.
          </p>
          <p>
            Teams seeking final ranking and awards must submit Working Notes
            (a challenge paper) of up to 10 pages total, including references,
            in the IEEE two-column conference format through CyberChair SC03 by
            2 November 2026, 23:59 Anywhere on Earth. The organizers review the
            papers and decide acceptance. Review feedback and paper-status updates
            are planned for 13 November following a delay in reviewing. Not receiving
            a notification does not mean rejection. Accepted teams must submit camera-ready papers by
            19 November 2026, 23:59 Anywhere on Earth.
          </p>
          <p>
            Selected accepted papers may be included in the conference
            proceedings, subject to conference publication, camera-ready,
            registration, and presentation requirements. Submission, ranking,
            or a certificate does not guarantee paper acceptance or publication.
            The organizer overview is due to the conference on 20 November 2026;
            the award announcement is scheduled for 25 November 2026.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-rights">
          <p className="section-index">07 / RIGHTS</p>
          <h2 id="terms-rights">Resources and participant materials</h2>
          <p>
            Each released dataset, code package, or other resource is governed
            only by the license published with that resource. These terms do not
            create a license for a resource that does not include one.
          </p>
          <p>
            Participants retain their rights in their papers, code, models, and
            submission files. Participants permit the organizers to receive,
            validate, securely store, reproduce, and evaluate submitted
            materials as needed to operate the challenge, investigate integrity
            issues, and produce results. The organizers will not publish raw
            submission files or participant source code unless the applicable
            rules state that publication is required or the team separately
            authorizes it.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-certificates">
          <p className="section-index">08 / CERTIFICATES AND PRIZES</p>
          <h2 id="terms-certificates">Certificates and prizes</h2>
          <p>
            FinReason does not offer cash prizes. Registration support is not
            confirmed at this time, and the organizers do not promise
            registration funding. A team will receive a participation
            certificate if it submits both (1) at least one valid final
            solution under the applicable task rules and deadline (25 October 2026,
            23:59 AoE for Tasks 1 and 3; the published live-trading deadlines for Task 2) and (2) Working Notes
            through CyberChair SC03 by 2 November 2026, 23:59 Anywhere on
            Earth. Winning teams will receive a winner certificate.
          </p>
          <p>
            Additional award categories remain provisional until published.
            Certificates do not imply challenge-paper acceptance or
            publication.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="terms-services">
          <p className="section-index">09 / SERVICES</p>
          <h2 id="terms-services">External platforms and rule updates</h2>
          <p>
            CyberChair, GitHub, Hugging Face, the conference website, and other
            external services may apply their own terms and
            privacy notices. The organizers may update technical rules, dates,
            or service routes when needed for a secure and fair competition.
            Material changes will be dated and published on the
            organizer-maintained website before they apply whenever practical.
          </p>
        </section>

        <section className="policy-section policy-contact" aria-labelledby="terms-contact">
          <p className="section-index">10 / CONTACT</p>
          <h2 id="terms-contact">Questions about participation</h2>
          <p>
            Email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Include
            the team name and task number when the question concerns a specific
            submission.
          </p>
          <p>
            See the <Link href="/privacy/">Privacy Notice</Link> for information
            about competition records and correction or deletion requests.
          </p>
        </section>
      </div>
    </main>
  );
}
