import Link from 'next/link'

export default function NotFound() {
  return <main className="not-found"><p className="eyebrow">404 · Page not found</p><h1>This path has not been built yet.</h1><p>Return home or open the portfolio overview.</p><div><Link className="button button-primary" href="/">Return home</Link><Link className="button button-secondary" href="/#quick-view">Portfolio overview</Link></div></main>
}
