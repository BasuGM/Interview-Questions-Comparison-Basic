import { CategoryChart, PrepChart, RoundsChart } from "@/components/Charts";
import { DataExplorer } from "@/components/DataExplorer";
import { Nav } from "@/components/Nav";
import { Verdicts } from "@/components/Verdicts";
import {
  audit,
  categoryComparison,
  companyLabel,
  dsaQuestions,
  dsaShare,
  formatPct,
  machineCodingSignal,
  prepScenarios,
  roadmap,
  roiSkills,
  roundComparison,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section id="overview" className="section hero">
          <div className="wrap">
            <p className="kicker">Frontend interview evolution</p>
            <h1>How loops change from 6+ to 8+ years</h1>
            <p className="lead">
              Directional analysis of frontend engineering interviews in the Indian
              product company and GCC market, targeting ₹40–70+ LPA as a hands-on
              engineer.
            </p>
            <div className="banner" role="status">
              <p className="banner-label">Sample-size warning</p>
              <p>
                Both CSVs are small and non-representative. The 6+ set has 30
                questions from 8 reports (Flipkart, Razorpay, Swiggy, Kotak);
                experience years are missing. The 8+ set has 45 questions from 4
                reports (Rippling 2021, Compass 2021, Gojek 2021, Cloudflare 2025);
                one report dominates. Treat every number as directional.
              </p>
            </div>
            <div className="kpi-grid">
              <article className="cell">
                <p className="label">6+ questions</p>
                <p className="kpi">30</p>
                <p className="muted">8 reports · 4 companies</p>
              </article>
              <article className="cell">
                <p className="label">8+ questions</p>
                <p className="kpi">45</p>
                <p className="muted">4 reports · 4 companies</p>
              </article>
              <article className="cell">
                <p className="label">Target band</p>
                <p className="kpi">₹40–70+</p>
                <p className="muted">LPA, hands-on frontend</p>
              </article>
            </div>
            <div className="message-grid">
              <article className="cell">
                <p className="label">Still filters</p>
                <h2>Machine coding and JavaScript</h2>
                <p>
                  Timed implementation and JS fundamentals remain high-elimination
                  screens at product companies.
                </p>
              </article>
              <article className="cell">
                <p className="label">Senior differentiators</p>
                <h2>System design and ownership</h2>
                <p>
                  Frontend system design and production ownership of complex UIs
                  rise as compensation rises.
                </p>
              </article>
              <article className="cell">
                <p className="label">Secondary filter</p>
                <h2>DSA at about 10%</h2>
                <p>
                  DSA is real on pure frontend tracks. 50–75 medium problems is
                  sufficient for most targets.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="audit" className="section">
          <div className="wrap">
            <p className="kicker">02 · Dataset audit</p>
            <h2>Two small, biased source sets</h2>
            <p className="lead">
              Use the comparison to set emphasis. Do not read the percentages as a
              census of the Indian frontend market.
            </p>
            <div className="split">
              <article className="cell">
                <p className="label">6+ dataset</p>
                <h3>30 questions · 8 reports</h3>
                <p>
                  Named companies in the notes: Flipkart, Razorpay, Swiggy, Kotak.
                  Experience years are missing on every row. Two machine-coding
                  questions have a blank company field.
                </p>
                <ul className="audit-list">
                  {audit.six.topCompanies.map(([name, count]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span>{count}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="cell">
                <p className="label">8+ dataset</p>
                <h3>45 questions · 4 reports</h3>
                <p>
                  Rippling 2021, Compass 2021, Gojek 2021, Cloudflare 2025. Compass
                  contributes {audit.eight.dominantCount} of 45 questions, so one
                  report dominates the senior sample.
                </p>
                <ul className="audit-list">
                  {audit.eight.topCompanies.map(([name, count]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span>{count}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="categories" className="section">
          <div className="wrap">
            <p className="kicker">03 · Category comparison</p>
            <h2>What the questions actually test</h2>
            <p className="lead">
              Shares below group the CSV category field into a common taxonomy.
              Machine coding is a named round in the 6+ set ({machineCodingSignal.sixRounds}{" "}
              of 30) even when the category is React or JavaScript. Real 2025–2026
              product loops still filter on machine coding even if the small 8+ set
              shows a lower labelled share.
            </p>
            <CategoryChart />
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>6+ count</th>
                    <th>6+ share</th>
                    <th>8+ count</th>
                    <th>8+ share</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryComparison.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      <td>{row.six}</td>
                      <td>{formatPct(row.sixPct)}</td>
                      <td>{row.eight}</td>
                      <td>{formatPct(row.eightPct)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="rounds" className="section">
          <div className="wrap">
            <p className="kicker">04 · Interview rounds</p>
            <h2>Round mix shifts toward design and hiring managers</h2>
            <p className="lead">
              Raw round names differ by report, so rows are grouped into families.
              The 6+ set is heavier on UI technical work and machine coding. The 8+
              set puts more questions in system design and hiring-manager or
              behavioural rounds.
            </p>
            <RoundsChart />
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Round family</th>
                    <th>6+ count</th>
                    <th>6+ share</th>
                    <th>8+ count</th>
                    <th>8+ share</th>
                  </tr>
                </thead>
                <tbody>
                  {roundComparison.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      <td>{row.six}</td>
                      <td>{formatPct(row.sixPct)}</td>
                      <td>{row.eight}</td>
                      <td>{formatPct(row.eightPct)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="dsa" className="section">
          <div className="wrap">
            <p className="kicker">05 · DSA analysis</p>
            <h2>Present in both sets, still secondary</h2>
            <p className="lead">
              DSA is about 10% of both files: {dsaShare.six} of 30 at 6+ and{" "}
              {dsaShare.eight} of 45 at 8+. Keep a medium-problem habit, then spend
              the larger share of prep on JavaScript, machine coding, and system
              design unless the target loop is FAANG-style.
            </p>
            <div className="kpi-grid kpi-grid-two">
              <article className="cell">
                <p className="label">6+ DSA share</p>
                <p className="kpi">{formatPct((dsaShare.six / 30) * 100)}</p>
                <p className="muted">{dsaShare.six} questions</p>
              </article>
              <article className="cell">
                <p className="label">8+ DSA share</p>
                <p className="kpi">{formatPct((dsaShare.eight / 45) * 100)}</p>
                <p className="muted">{dsaShare.eight} questions</p>
              </article>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Dataset</th>
                    <th>Company</th>
                    <th>Round</th>
                    <th>Topic</th>
                    <th>Question</th>
                  </tr>
                </thead>
                <tbody>
                  {dsaQuestions.map((row) => (
                    <tr key={row.id}>
                      <td>{row.dataset}</td>
                      <td>{companyLabel(row.company)}</td>
                      <td>{row.round}</td>
                      <td>{row.topic}</td>
                      <td>{row.question}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="prep" className="section">
          <div className="wrap">
            <p className="kicker">06 · Preparation allocation</p>
            <h2>Where the hours should go</h2>
            <p className="lead">
              Each scenario sums to 100%. React + MC is React plus machine coding.
              Ownership rises with seniority; DSA rises mainly for FAANG-style loops.
            </p>
            <PrepChart />
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th>JS/TS</th>
                    <th>React+MC</th>
                    <th>FE System Design</th>
                    <th>DSA</th>
                    <th>Ownership</th>
                    <th>Other</th>
                  </tr>
                </thead>
                <tbody>
                  {prepScenarios.map((row) => (
                    <tr key={row.scenario}>
                      <td>{row.scenario}</td>
                      <td>{row.js}%</td>
                      <td>{row.react}%</td>
                      <td>{row.design}%</td>
                      <td>{row.dsa}%</td>
                      <td>{row.ownership}%</td>
                      <td>{row.other}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ol className="roi-list">
              {roiSkills.map((skill, index) => (
                <li key={skill} className="cell">
                  <span className="label">0{index + 1}</span>
                  <span>{skill}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="roadmap" className="section">
          <div className="wrap">
            <p className="kicker">07 · Three-year roadmap</p>
            <h2>Build the senior signal in sequence</h2>
            <div className="roadmap-grid">
              {roadmap.map((item) => (
                <article key={item.year} className="cell">
                  <p className="label">{item.year}</p>
                  <h3>{item.focus}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="verdicts" className="section">
          <div className="wrap">
            <p className="kicker">08 · Final verdicts</p>
            <h2>What to believe, and how hard</h2>
            <p className="lead">
              Expand each verdict. The first three follow the analysis; the last
              keeps the sample-size limit in view.
            </p>
            <Verdicts />
          </div>
        </section>

        <section id="explorer" className="section">
          <div className="wrap">
            <p className="kicker">09 · Raw data explorer</p>
            <h2>Every source question, unedited</h2>
            <p className="lead">
              30 rows from the 6+ file and 45 from the 8+ file. Filter by dataset
              or search company, role, round, topic, or question text.
            </p>
            <DataExplorer />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p className="label">Sources</p>
          <p>
            InterviewAtlas Crawl4AI 6+ extract and InterviewAtlas 8+ / ₹50 LPA
            extract. Figures are directional.
          </p>
        </div>
      </footer>
    </>
  );
}
