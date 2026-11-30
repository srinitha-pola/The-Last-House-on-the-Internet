import Link from 'next/link';

export default function Archive() {
  return (
    <main className="subpage-scene archive-scene">
      <div className="subpage-image" />
      <div className="subpage-shade" />
      <header className="subpage-header"><Link href="/" className="wordmark"><b>✳</b><span>THE LAST HOUSE<small>ON THE INTERNET</small></span></Link><Link href="/" className="home-small-link">HOME ↗</Link></header>
      <section className="subpage-copy">
        <span className="eyebrow">THE LOST &amp; FOUND ARCHIVE</span>
        <h1>Nothing is ever<br/><em>entirely lost.</em></h1>
        <p>Every broken address leaves a trace. The house keeps those traces safe.</p>
        <Link href="/a/door/that/does/not/exist" className="gold-button">Wander into a lost room ↗</Link>
      </section>
    </main>
  );
}
