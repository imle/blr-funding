const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const localFunding = [
  {
    source: 'More MARTA (0.5% Sales Tax)',
    duration: '2016–2057',
    pool: '$4.14B',
    share: '56%',
    commitment:
      'Dedicate 40%–60% of funds to Beltline Rail; halt non-rail diversions and overhead bloat.',
  },
  {
    source: '5-Year TSPLOST Packages (0.4% Sales Tax)',
    duration: '2028–2057',
    pool: '$2.25B',
    share: '30%',
    commitment:
      'Allocate 50% of each 5-year package to 1–3 high-value projects under active construction.',
  },
  {
    source: 'New Transit TAD (optional)',
    duration: '2028–2057',
    pool: '$1.00B',
    share: '14%',
    commitment:
      'Optionally creating a focused Transit TAD could dedicate 50% of proceeds to transit expansion. Not required if More MARTA and TSPLOST commitments hold.',
  },
  {
    source: 'Total Local Pool',
    duration: '2016–2057',
    pool: '$7.39B',
    share: '100%',
    commitment:
      'Establishes local match required to unlock 1:1 federal transit grants.',
  },
]

const tadRows = [
  {
    district: 'Beltline',
    remaining: '$337.2M',
    annual: '$84.3M',
    end: '2030 (4 yrs)',
    cityFlow: '$30,089,896 / yr',
  },
  {
    district: 'Eastside',
    remaining: '$117.6M',
    annual: '$29.4M',
    end: '2030 (4 yrs)',
    cityFlow: '$4,511,227 / yr',
  },
  {
    district: 'Westside',
    remaining: '$368.4M',
    annual: '$30.7M',
    end: '2038 (12 yrs)',
    cityFlow: '$2,953,929 / yr',
  },
  {
    district: 'Perry Bolton',
    remaining: '$195.0M',
    annual: '$13.0M',
    end: '2041 (15 yrs)',
    cityFlow: '$2,790,993 / yr',
  },
  {
    district: 'Campbellton',
    remaining: '$40.8M',
    annual: '$1.7M',
    end: '2050 (24 yrs)',
    cityFlow: '$2,143,131 / yr',
  },
  {
    district: 'Hollowell/MLK',
    remaining: '$16.8M',
    annual: '$0.7M',
    end: '2050 (24 yrs)',
    cityFlow: '$1,884,424 / yr',
  },
  {
    district: 'Metropolitan',
    remaining: '$12.0M',
    annual: '$0.5M',
    end: '2050 (24 yrs)',
    cityFlow: '$943,500 / yr',
  },
  {
    district: 'Stadium',
    remaining: '$33.6M',
    annual: '$1.4M',
    end: '2050 (24 yrs)',
    cityFlow: '$867,122 / yr',
  },
  {
    district: 'Total',
    remaining: '$1.121B',
    annual: '$161.7M',
    end: '2030–2050',
    cityFlow: '$46,184,221 / yr',
  },
]

function App() {
  return (
    <div className="site">
      <nav className="site-nav" aria-label="Main">
        <div className="site-nav__inner">
          <a className="site-nav__brand" href="https://atldsa.org">
            <img
              className="site-nav__logo"
              src={asset('dsa-rose.svg')}
              width={35}
              height={35}
              alt=""
            />
            <span className="site-nav__name">
              ATL <span className="site-nav__name-dsa">DSA</span>
            </span>
          </a>

          <ul className="site-nav__links">
            <li>
              <a href="https://atldsa.org/join" target="_blank" rel="noreferrer">
                Join
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <header className="hero">
        <div className="hero__inner">
          <div className="hero__copy">
            <h1>Building Atlanta&apos;s Future</h1>
            <p className="hero__lede">
              22 miles of Beltline Light Rail and Universal Pre-K for
              Atlanta&apos;s children, without raising tax rates.
            </p>
            <p className="hero__sub">
              A policy brief on funding both with existing transit taxes and
              Tax Allocation Districts that expire on schedule.
            </p>
          </div>
        </div>
      </header>

      <main className="brief">
        <div className="container">
          <div className="brief__meta">
            <span>Atlanta DSA Policy Brief</span>
            <span>Beltline Rail + Early Childhood Education</span>
            <span>No new tax rates</span>
            <a
              className="brief__download"
              href={asset('building-atlantas-future.pdf')}
              download="building-atlantas-future.pdf"
            >
              Download PDF
            </a>
          </div>

          <nav className="toc" aria-label="Brief contents">
            <h2>Contents</h2>
            <ol>
              <li>
                <a href="#executive-summary">
                  Executive Summary: How We Pay for Both
                </a>
              </li>
              <li>
                <a href="#beltline-rail">
                  Fully Funding 22 Miles of Beltline Light Rail
                </a>
              </li>
              <li>
                <a href="#universal-prek">
                  Unlocking APS Universal Pre-K via TAD Expirations
                </a>
              </li>
            </ol>
          </nav>

          <p>
            Atlanta does not have to choose between expanding public transit and
            early childhood education. By spending existing local taxes more
            carefully, protecting dedicated transit dollars, and letting Tax
            Allocation Districts (TADs) return to the public tax rolls on
            schedule, Atlanta can fund the full 22-mile Beltline Light Rail loop
            and free up tens of millions of dollars a year for Atlanta Public
            Schools (APS) to deliver Universal Pre-K.
          </p>

          <div className="pull-stat">
            <div className="pull-stat__item">
              <div className="pull-stat__value">$7.39B</div>
              <div className="pull-stat__label">
                Local capital pool to unlock 1:1 federal transit match
              </div>
            </div>
            <div className="pull-stat__item">
              <div className="pull-stat__value">$30M+</div>
              <div className="pull-stat__label">
                Annual City revenue when Beltline TAD expires in 2030
              </div>
            </div>
            <div className="pull-stat__item">
              <div className="pull-stat__value">$46M+</div>
              <div className="pull-stat__label">
                Annual City floor as all eight TADs return to tax rolls
              </div>
            </div>
          </div>

          <section id="executive-summary" aria-labelledby="exec-heading">
            <h2 id="exec-heading" className="section-banner">
              Executive Summary: How We Pay for Both Without Raising Taxes
            </h2>

            <p>
              Atlanta can build the full 22-mile Beltline Light Rail loop{' '}
              <strong>
                and fund free Universal Pre-K for every child in Atlanta Public
                Schools
              </strong>
              , without raising tax rates. This plan does not create new taxes.
              It fixes how we spend money we already collect, and it lets
              temporary development zones expire on time so school money returns
              to schools.
            </p>

            <h3>1. Building Beltline Rail</h3>
            <p>
              Billions of dollars in local sales taxes meant for transit are
              sitting unspent or getting pulled into non-rail projects. If we
              manage those funds better, Atlanta can put up its half of the cost
              and unlock matching federal dollars for the full rail loop:
            </p>
            <ul>
              <li>
                <strong>Use More MARTA for what voters approved:</strong>{' '}
                Dedicate 40% to 60% of the existing half-penny &ldquo;More
                MARTA&rdquo; sales tax to Beltline Rail. Stop draining that fund
                for unrelated expenses and bloated overhead.
              </li>
              <li>
                <strong>Focus TSPLOST packages:</strong> About 70% of the current
                Moving Atlanta Forward package is still unspent because the
                project list is too scattered. Starting in 2027, put half of
                every 5-year package into just 1 to 3 major projects, such as
                Southside Beltline Rail, so the city can actually move Atlanta
                forward.
              </li>
              <li>
                <strong>Claim state and federal money:</strong> Steady local
                funding unlocks a 50/50 federal match. We can also ask the state
                to direct its ~$30 million/year rideshare transit tax toward the
                project.
              </li>
              <li>
                <strong>Optionally create a targeted Transit TAD:</strong>{' '}
                When the current Beltline TAD expires, a new Transit District
                that does not use APS funding could capture growth along the
                rail line. This would allow More MARTA money to fund other
                projects in addition to the rail.
              </li>
            </ul>

            <h3>2. Funding Free Universal Pre-K</h3>
            <p>
              For decades, Atlanta froze property tax growth in booming
              neighborhoods through Tax Allocation Districts (TADs), sending that
              growth to real estate redevelopment instead of public schools.
              Those temporary zones have done their job. Letting them expire on
              schedule creates a lasting funding boost for kids:
            </p>
            <ul>
              <li>
                <strong>Let the Beltline TAD expire on time in 2030:</strong> The
                Beltline district currently brings in over $84 million a year.
                When it expires as scheduled in 2030, those property taxes flow
                back to the City and Atlanta Public Schools. That unlocks{' '}
                <strong>$30 million+ a year</strong> for City services, tens of
                millions more for APS, and over{' '}
                <strong>$46 million a year</strong> in City revenue alone as
                other districts expire.
              </li>
              <li>
                <strong>Put that money into classrooms:</strong> Schools receive
                roughly half of local property taxes. Letting the Beltline TAD
                expire gives APS tens of millions of dollars every year, enough
                to fund Universal Pre-K teachers and classrooms without raising
                property taxes.
              </li>
            </ul>
          </section>

          <section id="beltline-rail" aria-labelledby="rail-heading">
            <h2 id="rail-heading" className="section-banner">
              Fully Funding 22 Miles of Beltline Light Rail
            </h2>

            <p>
              Full 22-mile Beltline Light Rail includes connectors like Southside
              Rail, infill stations at Murphy Crossing, and Transit-Oriented
              Development (TOD) at Hulsey Yard. Getting there means pairing
              disciplined local funding with standard federal matching rules.
            </p>

            <h3>1. Local Foundational Funding ($7.39 Billion Pool, 2016–2057)</h3>
            <p>
              Major fixed-guideway transit projects typically use a{' '}
              <strong>50% local / 50% federal</strong> funding split. Atlanta
              already has the local revenue to cover its half through two primary
              streams, More MARTA and reformed TSPLOST. A new Transit TAD is an
              optional third source that can add capacity, but it is not required
              to make the local match:
            </p>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Local Funding Source</th>
                    <th>Duration</th>
                    <th className="num">Est. Capital Pool</th>
                    <th className="num">Share</th>
                    <th>Core Policy Commitment</th>
                  </tr>
                </thead>
                <tbody>
                  {localFunding.map((row) => (
                    <tr key={row.source}>
                      <td>
                        <strong>{row.source}</strong>
                      </td>
                      <td>{row.duration}</td>
                      <td className="num">{row.pool}</td>
                      <td className="num">{row.share}</td>
                      <td>{row.commitment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="source-list">
              <li>
                <strong>More MARTA · $4.14B</strong>
                <span>
                  Protect the ~$4B program from overhead, non-transit scope
                  creep, and unapproved expenses. Dedicating{' '}
                  <strong>40%</strong> over the next 25 years covers{' '}
                  <strong>34.3%</strong> of total local capital needs. Raising
                  that to <strong>60%</strong> covers <strong>51.4%</strong>,
                  enough to anchor funding for the entire loop.
                </span>
              </li>
              <li>
                <strong>TSPLOST · $2.25B</strong>
                <span>
                  Traditional 5-year packages spread money too thin. As of July
                  2026, 70% of Moving Atlanta Forward funds were still unspent.
                  Starting with the 2027/2028 package, put{' '}
                  <strong>50% of each package</strong> into 1–3 high-value
                  projects that begin construction before the next vote. That is
                  roughly $125M per cycle each for Southside Rail, Murphy
                  Crossing infill stations, and Hulsey Yard TOD. The other 50%
                  stays available for neighborhood pedestrian, micromobility, and
                  safety upgrades.
                </span>
              </li>
              <li>
                <strong>Transit TAD · $1.00B (optional)</strong>
                <span>
                  A targeted Transit TAD through 2057 could dedicate{' '}
                  <strong>50%</strong> of proceeds to transit expansion without
                  diverting APS millage. That would strengthen the local pool,
                  but Beltline Rail does not depend on creating one if More MARTA
                  and TSPLOST commitments are locked in.
                </span>
              </li>
            </ul>

            <h3>2. Federal &amp; State Leverage</h3>
            <ul>
              <li>
                <strong>Federal Capital Investment Grants (50% Match):</strong>{' '}
                Dedicated local commitments from More MARTA and TSPLOST put
                Atlanta in position to draw matching federal transit dollars on a
                1:1 basis.
              </li>
              <li>
                <strong>State Transit Funding (~$30 Million/Year):</strong>{' '}
                Georgia collects nearly <strong>$30 million a year</strong> from
                the state rideshare fee, which is legally restricted to transit.
                Directing that money to Beltline Rail would create an immediate,
                recurring stream for construction or operations.
              </li>
            </ul>

            <h3>3. Targeted Secondary &amp; Station-Area Streams</h3>
            <p>
              To close local funding gaps without tapping the general fund, the
              city can use three tools as stations are built:
            </p>
            <ul>
              <li>
                <strong>Station-Area Special Service Districts:</strong> Targeted
                assessments around new and infill stations, with 100% dedicated
                to station financing.
              </li>
              <li>
                <strong>Ground-Level TOD Leasing:</strong> Lease
                authority-owned land at stations to private developers, with 100%
                of ground-lease revenue going to transit.
              </li>
              <li>
                <strong>Beltline Parking Tax &amp; Meter Revenue:</strong> A
                special tax on standalone parking decks and lots near the
                Beltline, plus nearby street-parking fees dedicated to transit
                operations (subject to state law).
              </li>
            </ul>
          </section>

          <section id="universal-prek" aria-labelledby="prek-heading">
            <h2 id="prek-heading" className="section-banner">
              Unlocking APS Universal Pre-K via TAD Expirations
            </h2>

            <p>
              Transit can be funded through dedicated sales taxes and targeted
              transit districts.{' '}
              <strong>
                Atlanta Public Schools (APS) depend directly on property tax
                revenues
              </strong>
              . For decades, Tax Allocation Districts sent property tax growth
              away from APS and the City of Atlanta to subsidize real estate
              redevelopment.
            </p>
            <p>
              Letting those TADs expire on schedule, instead of extending them,
              creates a large, permanent funding boost for APS to establish
              Universal Pre-K for 3- and 4-year-olds.
            </p>

            <h3>Current TAD Revenue &amp; Post-Expiration Windfall</h3>
            <p>
              Across Atlanta&apos;s eight active TADs, more than{' '}
              <strong>$1.12 billion</strong> in remaining collections will come
              in before their scheduled end dates. Once they expire,{' '}
              <strong>$46.18 million per year</strong> returns to the City&apos;s
              general fund. That figure is a conservative floor based on the
              City&apos;s ~25% historical share. APS would receive an even larger
              recurring share:
            </p>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>TAD District</th>
                    <th className="num">Remaining Funds</th>
                    <th className="num">2023 Annual</th>
                    <th>Scheduled End</th>
                    <th className="num">Post-TAD City Flow (Floor)</th>
                  </tr>
                </thead>
                <tbody>
                  {tadRows.map((row) => (
                    <tr key={row.district}>
                      <td>
                        <strong>{row.district}</strong>
                      </td>
                      <td className="num">{row.remaining}</td>
                      <td className="num">{row.annual}</td>
                      <td>{row.end}</td>
                      <td className="num">{row.cityFlow}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="note">
              The table reflects the City of Atlanta&apos;s ~25% portion of
              historical 30-year TAD averages. APS receives roughly half of local
              property tax millage, and 2030 property values are substantially
              higher than those long-run averages. Returning the Beltline TAD
              alone to the tax rolls in 2030 restores tens of millions of dollars
              a year to APS, enough to staff and operate universal early
              childhood classrooms.
            </p>

            <h3>How This Delivers Universal Pre-K</h3>
            <ol>
              <li>
                <strong>Sunset the Beltline TAD in 2030:</strong> The Beltline
                TAD has done its real estate job, generating{' '}
                <strong>$84.3 million</strong> in annual revenue in 2023 alone.
                Letting it expire in 2030 returns that expanded tax base to APS
                and the City.
              </li>
              <li>
                <strong>Earmark returned millage for early childhood:</strong>{' '}
                Dedicate APS&apos;s share of returning TAD revenues to early
                education. That can fund universal Pre-K classrooms, certified
                lead and assistant teachers, and wraparound family support
                without raising property tax rates.
              </li>
              <li>
                <strong>Grow Pre-K as more TADs expire:</strong> Beltline and
                Eastside return in 2030. Later expirations through 2050 add more
                recurring revenue. Stack those dollars into a permanent Universal
                Pre-K program so early childhood capacity expands over time
                instead of staying a one-time bump.
              </li>
            </ol>
          </section>
        </div>
      </main>

      <aside className="cta-band">
        <div className="cta-band__inner">
          <div className="cta-band__copy">
            <h2>Take Action</h2>
            <p>
              Atlanta can fund the rail voters already paid for and put TAD
              revenue into classrooms. Protect transit dollars, let expiring
              districts return to the tax rolls on schedule, and tell city
              leaders to deliver both.
            </p>
          </div>
          <div className="cta-band__actions">
            <a className="btn btn-light" href="#sign-petition">
              Sign the Petition
            </a>
            <a className="btn btn-outline-light" href="#write-officials">
              Write Officials
            </a>
          </div>
        </div>
      </aside>

      <footer className="site-footer">
        <div className="site-footer__social">
          <a href="https://atldsa.org/join" target="_blank" rel="noreferrer">
            Join
          </a>
          <a
            href="https://instagram.com/atldemsoc"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://twitter.com/atldemsoc"
            target="_blank"
            rel="noreferrer"
          >
            Twitter
          </a>
          <a
            href="https://facebook.com/atldemsoc"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
          <a href="https://atldsa.org" target="_blank" rel="noreferrer">
            atldsa.org
          </a>
        </div>
        <div className="site-footer__copy">
          © {new Date().getFullYear()} Atlanta DSA · Building Atlanta&apos;s
          Future
        </div>
      </footer>
    </div>
  )
}

export default App
