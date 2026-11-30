import Link from 'next/link';

export default function Page() {
  return <main className="subpage-scene archive-scene">
    <div className="subpage-image" /><div className="subpage-shade" />
    <header className="subpage-header"><Link href="/" className="wordmark"><b>✳</b><span>THE LAST HOUSE<small>ON THE INTERNET</small></span></Link><Link href="/" className="home-small-link">HOME ↗</Link></header>
    <section className="subpage-copy"><span className="eyebrow">THE QUIET STUDY</span><h1>The quiet study is waiting.</h1><p>Leave a message for the keepers of the house.</p><Link href="/" className="gold-button">Return home ↗</Link></section>
  </main>;
}
