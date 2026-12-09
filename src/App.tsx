const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const sources = [
  {
    id: 1,
    label: 'Atlanta BeltLine, “A Recap on the BeltLine Transit Study”',
    href: 'https://beltline.org/blog/a-recap-on-the-beltline-transit-study/',
  },
  {
    id: 2,
    label:
      'Urbanize Atlanta, “Underground development pause; MARTA infill stations; $4M penthouse”',
    href: 'https://atlanta.urbanize.city/post/underground-development-pause-marta-infill-stations-4m-penthouse',
  },
  {
    id: 3,
    label:
      'City of Atlanta Auditor, Moving Atlanta Forward 2026 Annual Review',
    href: 'https://www.atlaudit.org/uploads/3/9/5/8/39584481/26.06_moving_atlanta_forward_2026_annual_review_-_final_8.6.26.pdf',
  },
  {
    id: 4,
    label: 'Atlanta Public Schools, unfunded strategic initiatives discussion',
    href: 'https://www.youtube.com/watch?v=VpQDBgVBQto',
  },
  {
    id: 5,
    label: 'Atlanta Public Schools Strategic Plan',
    href: 'https://www.atlantapublicschools.us/about/strategic-plan',
  },
  {
    id: 6,
    label: 'Atlanta Public Schools, Tax Allocation Districts',
    href: 'https://www.atlantapublicschools.us/boe/tax-allocation-districts',
  },
  {
    id: 7,
    label: 'Invest Atlanta, BeltLine TAD financial statements (June 30, 2025)',
    href: 'https://www.investatlanta.com/assets/bl_tad_fs_2025-06-30_final-audited_ZW1WKyP.pdf',
  },
]

function Footnote({ n }: { n: number }) {
  return (
    <sup className="footnote">
      <a href={`#fn-${n}`} aria-label={`Source ${n}`}>
        {n}
      </a>
    </sup>
  )
}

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
              A policy brief on funding both with existing transit taxes and Tax
              Allocation Districts that expire on schedule.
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
                  How We Pay for Both Without Raising Taxes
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
            early childhood education. By changing how we spend existing local
            taxes, taking better advantage of dedicated transit dollars, and
            letting existing Tax Allocation Districts (TADs) expire on schedule,
            Atlanta can fund the full 22-mile Beltline Light Rail loop and at the
            same time free up tens of millions of dollars a year for Atlanta
            Public Schools (APS) to deliver Universal Pre-K.
          </p>

          <div className="pull-stat">
            <div className="pull-stat__item">
              <div className="pull-stat__value">$3.5B</div>
              <div className="pull-stat__label">
                To build Beltline Rail
                <Footnote n={1} />
              </div>
            </div>
            <div className="pull-stat__item">
              <div className="pull-stat__value">$1.3B</div>
              <div className="pull-stat__label">
                To build the 4 infill stations
                <Footnote n={2} />
              </div>
            </div>
          </div>

          <section id="executive-summary" aria-labelledby="exec-heading">
            <h2 id="exec-heading" className="section-banner">
              How We Pay for Both Without Raising Taxes
            </h2>

            <p>
              Atlanta can build the{' '}
              <strong>
                full 22-mile Beltline Light Rail loop and fund free Universal
                Pre-K for every child in Atlanta Public Schools
              </strong>{' '}
              right now, without raising tax rates. This plan does not rely on
              new taxes; instead, it fixes how we spend money we already collect
              and prevents legacy TADs from continuing to pull money from our
              school system. Even under the current Administration, the Federal
              Government has been funding transit projects roughly inline with
              the traditional 50/50 split where, once 50% of funding is secured
              locally, the Federal Government matches the other half.
            </p>

            <h3>1. Building Beltline Rail</h3>
            <p>
              Billions of dollars in local sales taxes meant for transit are
              sitting unspent or getting pulled into non-rail projects. If we
              manage those funds better, Atlanta can put up its half of the cost
              and unlock matching federal dollars for the full rail loop. It
              starts with dedicating More MARTA funding to the project and using
              40%–60% of the remaining collections toward Beltline Rail and a new
              TAD on the Beltline dedicated entirely to transit that forgoes the
              APS-specific increment. As for the remainder of the local funding
              gap, existing Transportation Special Purpose Local Option Sales Tax
              (TSPLOST) funds are left mostly unspent because the project lists
              are often unfocused and scattered. Their next round of projects
              should be limited, with the majority of their funding going to rail
              and infill-station projects. Finally, the state rideshare tax would
              be more than capable of providing supplemental funding for the
              build-out as well as helping fund operations as Beltline Rail comes
              online.
            </p>

            <h3>2. Funding Free Universal Pre-K</h3>
            <p>
              For decades, Atlanta froze property tax growth in underserved
              neighborhoods through Tax Allocation Districts (TADs), sending that
              growth to real estate redevelopment instead of public schools.
              Atlanta&apos;s TADs, especially the Beltline TAD, were meant to
              spur development in these areas and have done so. Letting them
              expire on schedule will prevent further tax dollars from going
              toward the real-estate and developer industry that continues to
              lobby for their extensions, and at the same time help build a
              better future for Atlanta families. First we must let the Beltline
              TAD expire on schedule in order to allow the nearly{' '}
              <strong>$50 million a year</strong> APS is being shorted to flow
              back into the school system. APS has made it clear that universal
              pre-k is the plan, and this will ensure they are able to reach that
              goal.
            </p>
          </section>

          <section id="beltline-rail" aria-labelledby="rail-heading">
            <h2 id="rail-heading" className="section-banner">
              Fully Funding 22 Miles of Beltline Light Rail
            </h2>

            <p>
              Full 22-mile Beltline Light Rail includes connectors like Southside
              Rail, infill stations at Murphy Crossing, and Transit-Oriented
              Development (TOD) at Hulsey Yard. Getting there means ensuring we
              hit the 50% mark with local funds and guaranteeing those funds will
              be dedicated to the build-out of both light and heavy rail
              projects.
            </p>

            <h3>1. Local Foundational Funding</h3>
            <p>
              Major fixed-guideway transit projects typically use a{' '}
              <strong>50% local / 50% federal</strong> funding split. Atlanta can
              cover its half (<strong>$2.35B</strong>) through three dedicated
              local streams: More MARTA, reformed TSPLOST packages, and a new
              Transit TAD:
            </p>

            <ul className="source-list">
              <li>
                <strong>More MARTA</strong>
                <span>
                  <strong>$3.24B</strong> is expected to be collected over the
                  final 30 years of the 40-year program (2027–2057). Dedicating{' '}
                  <strong>40%</strong> of remaining collections provides{' '}
                  <strong>$1.30B</strong> toward Beltline Rail (~55.3% of the
                  $2.35B local need), while raising that commitment to{' '}
                  <strong>60%</strong> provides <strong>$1.94B</strong> (~82.5%
                  of the local need). Across the remaining 30 years, 55% of
                  accruing funds (<strong>$1.78B</strong>) is slated for capital
                  projects and 45% (<strong>$1.46B</strong>) for Operations
                  &amp; Maintenance (O&amp;M). Atlanta must defend capital
                  dollars from overhead bloat and non-transit scope creep (such
                  as non-rail Five Points diversions and excessive program
                  management fees), and issue construction bonds against idle
                  O&amp;M cash balances.
                </span>
              </li>
              <li>
                <strong>TSPLOST</strong>
                <span>
                  Traditional 5-year voter-approved packages spread money too
                  thin, currently generating $375 million per 5-year cycle. As of
                  July 2026, roughly 70% of Moving Atlanta Forward funds were
                  still unspent
                  <Footnote n={3} />. Starting with the 2027/2028 package, put{' '}
                  <strong>50% of each package</strong> into 1–3 high-value
                  projects that begin construction before the next vote. That
                  provides roughly $125M per cycle each for Southside Rail,
                  Murphy Crossing infill stations, and Hulsey Yard TOD. The other
                  50% stays available for neighborhood pedestrian and
                  micromobility improvements, safety upgrades, parks, rec
                  centers, and fire stations.
                </span>
              </li>
              <li>
                <strong>New Transit TAD</strong>
                <span>
                  Replace the expiring Beltline TAD with a targeted Transit TAD
                  through 2057, dedicating 50% (<strong>$0.5B</strong>) of
                  proceeds to transit expansion while leaving APS property taxes
                  untouched. Incorporating undeveloped parcels adjacent to the
                  corridor alongside Neighborhood Reinvestment Initiative (NRI)
                  communities maximizes value capture as transit is built out.
                </span>
              </li>
              <li>
                <strong>State Transit Funding</strong>
                <span>
                  Georgia collects nearly <strong>$30 million a year</strong>{' '}
                  from the state rideshare fee, which is legally restricted to
                  transit. Directing that money to Beltline Rail would create an
                  immediate, recurring stream for construction or operations.
                </span>
              </li>
            </ul>

            <h3>2. Federal Funds</h3>
            <p>
              With all of the funding above going to either light rail or
              infill stations, the final annual tally needed from More MARTA
              would need to be $1.45B (~45%) to meet the halfway mark necessary
              to hit the 1:1 federal match.
            </p>
            <ul>
              <li>
                <strong>Federal Capital Investment Grants (50% Match):</strong>{' '}
                Dedicated local commitments from More MARTA, TSPLOST, and state
                funding put Atlanta in a position to draw matching federal
                transit dollars on a 1:1 basis.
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
                <strong>Ground-Level TOD Leasing:</strong> Lease authority-owned
                land at stations to private developers, with 100% of ground-lease
                revenue going to transit.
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
              While transit can be funded through dedicated sales taxes and
              targeted transit districts,{' '}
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
              Universal Pre-K for 3- and 4-year-olds. APS has stated that it has{' '}
              <strong>$61.5M</strong> worth of unfunded strategic initiatives
              <Footnote n={4} />, which includes universal pre-k by 2030
              <Footnote n={5} />.
            </p>

            <h3>Current TAD Revenue &amp; Post-Expiration Windfall</h3>
            <p>
              Since the inception of the TADs, APS has contributed{' '}
              <strong>$960M</strong> through 2026
              <Footnote n={6} />. Across Atlanta&apos;s eight active TADs, more
              than <strong>$211M</strong> per year is diverted to Atlanta&apos;s
              redevelopment authority, meaning{' '}
              <strong>more than $100M per year is being diverted from APS</strong>
              .
            </p>

            <h3>Delivering Universal Pre-K</h3>
            <ol>
              <li>
                <strong>Sunset the Beltline TAD in 2030:</strong> The Beltline
                TAD has done its job, generating{' '}
                <strong>$107.5 million</strong> in annual revenue in 2025 alone
                <Footnote n={7} />. Letting it expire in 2030 returns that
                expanded tax base to APS.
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

          <section id="sources" className="sources" aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="section-banner">
              Sources
            </h2>
            <ol className="sources__list">
              {sources.map((source) => (
                <li key={source.id} id={`fn-${source.id}`}>
                  <a href={source.href} target="_blank" rel="noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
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
