import Link from 'next/link';

export default function Page() {
  return <main className="subpage-scene archive-scene">
    <div className="subpage-image" /><div className="subpage-shade" />
    <header className="subpage-header"><Link href="/" className="wordmark"><b>✳</b><span>THE LAST HOUSE<small>ON THE INTERNET</small></span></Link><Link href="/" className="home-small-link">HOME ↗</Link></header>
    <section className="subpage-copy"><span className="eyebrow">THE HOUSE</span><h1>A house for every missing address.</h1><p>A little place for pages that slipped through the cracks.</p><Link href="/" className="gold-button">Return home ↗</Link></section>
  </main>;
}
