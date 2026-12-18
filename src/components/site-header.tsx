import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Apex Archive home">
          <span className="brand-mark">A</span>
          <span>
            <strong>APEX</strong>
            <small>ARCHIVE</small>
          </span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          <Link href="/encyclopedia">Encyclopedia</Link>
          <Link href="/games">Games</Link>
        </nav>
        <form className="search-form" action="/search" role="search">
          <label className="sr-only" htmlFor="site-search">
            Search the archive
          </label>
          <input
            id="site-search"
            name="q"
            type="search"
            placeholder="Search drivers, teams, circuits..."
          />
          <button type="submit" aria-label="Submit search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
          </button>
        </form>
        <Link className="account-link" href="/account">
          Sign in <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
