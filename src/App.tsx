import { briefHtml, meta } from './generated/brief'

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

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
            <h1>{meta.title}</h1>
            <p className="hero__lede">{meta.lede}</p>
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
              {meta.toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div
            className="brief__content"
            dangerouslySetInnerHTML={{ __html: briefHtml }}
          />
        </div>
      </main>

      <aside className="cta-band">
        <div className="cta-band__inner">
          <div className="cta-band__copy">
            <h2>Take Action</h2>
            <p dangerouslySetInnerHTML={{ __html: meta.takeActionHtml }} />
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
          © {new Date().getFullYear()} Atlanta DSA · {meta.title}
        </div>
      </footer>
    </div>
  )
}

export default App
