import Link from 'next/link';

export default function Home() {
  return (
    <main className="house-home">
      <div className="home-image" aria-hidden="true" />
      <div className="home-shade" aria-hidden="true" />
      <header className="home-header">
        <Link href="/" className="wordmark"><b>✳</b><span>THE LAST HOUSE<small>ON THE INTERNET</small></span></Link>
        <Link href="/archive" className="home-small-link">THE LOST &amp; FOUND ARCHIVE ↗</Link>
      </header>
      <section className="home-copy">
        <span className="eyebrow">A HOUSE AT THE EDGE OF THE INTERNET</span>
        <h1>Somewhere,<br/><em>a light is still on.</em></h1>
        <p>Every lost address leaves a room behind.</p>
        <div className="home-actions">
          <Link className="gold-button home-enter" href="/a/door/that/does/not/exist">Enter the house <span>↗</span></Link>
          <Link className="quiet-link" href="/archive">Visit the archive</Link>
        </div>
      </section>
      <div className="home-caption">THE LAST HOUSE · EST. WHEN THE FIRST LINK WAS LOST</div>
    </main>
  );
}
