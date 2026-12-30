import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, ChevronDown, Copy, ExternalLink, Menu, X } from 'lucide-react';
import { AIRDROP_URL, ASSETS, CONTRACT_ADDRESS, EXPLORER_URL, SOCIALS } from './config';
import { Analytics } from '@vercel/analytics/react';

type GalleryItem = { src: string; alt: string; title: string; tag: string; className?: string };
const allocations = [
  { name: 'Liquidity', value: 80, detail: '800M HUSS • LP Locked at T+0', color: '#a5f23d' },
  { name: 'Airdrop & Bagwork', value: 12, detail: '120M HUSS • Jan 1–17 Snapshot & Raids', color: '#2879ff' },
  { name: 'Marketing & Vault', value: 8, detail: '80M HUSS • Caller & Cabal Partnerships', color: '#b175ff' },
];
const gallery: GalleryItem[] = [
  { src: ASSETS.hero, alt: 'Blue hoodie HUSS mascot at the moonlit neighborhood court', title: 'In this town', tag: 'THE COURT', className: 'gallery-tall' },
  { src: ASSETS.hodl, alt: 'HODL character wearing a HUSS chain', title: 'HODL / HUSS', tag: 'COMMUNITY' },
  { src: ASSETS.hussmas, alt: 'Merry HUSSMAS on a festive basketball court', title: 'Merry HUSSMAS', tag: 'SEASONAL DROP' },
  { src: ASSETS.neighborhood, alt: 'Nighttime neighborhood with green cars', title: 'The neighborhood', tag: 'LATE NIGHT LORE' },
];
const roadmap = [
  {
    phase: 'PHASE 01 • JAN 1 – JAN 17',
    title: 'Airdrop & Founding 100 OGs',
    points: [
      '17-day wallet registration opens on airdrop.HussHero.online',
      'First 100 verified wallets lock Founding OG status (1.5x boost)',
      'Daily X raid drills & community meme push across Robinhood Chain',
    ],
  },
  {
    phase: 'PHASE 02 • JAN 20',
    title: 'Fair Launch & Claim Portal',
    points: [
      'Direct contract deployment on Robinhood Chain (Chain ID: 4663)',
      '800M HUSS added to Liquidity Pool & LP locked at T+0',
      'Airdrop Claim Portal opens at T+1 hour (paste wallet & claim)',
    ],
  },
  {
    phase: 'PHASE 03 • POST-LAUNCH',
    title: 'Bagwork-to-Earn Hub',
    points: [
      '5-Link X Submission Portal goes live for all raiders',
      'Live public leaderboard tracking points per verified X post',
      'Weekly HUSS payouts & DEX tracker trending campaigns',
    ],
  },
];
function App() {
  const [toast, setToast] = useState('');
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const address = CONTRACT_ADDRESS.trim();
  const caLabel = address || 'LAUNCH: JAN 20 . 22:00 UTC';

  async function copyAddress() {
    if (!address) { setToast('Pending Stealth Deployment'); return; }
    try { await navigator.clipboard.writeText(address); setToast('Contract address copied'); }
    catch { setToast('Copy unavailable — select the address to copy'); }
  }

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(null); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active]);
const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    if (!nextMuted) {
      el.volume = 0.6;
      el.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };
  useEffect(() => {
  const el = videoRef.current;
  if (!el) return;
  el.defaultMuted = true;
  el.muted = true;
  const startVideo = () => {
    el.play().catch(() => {});
  };
  startVideo();
  el.addEventListener('loadeddata', startVideo, { once: true });
  return () => el.removeEventListener('loadeddata', startVideo);
}, []);
  return <>
    <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -10,
          overflow: 'hidden',
          backgroundColor: '#000',
        }}
      >
        <video ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/assets/IMG_1194.jpeg"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        >
          <source src="/assets/bg-video.mp4" type="video/mp4" />
        </video>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
          }}
        />
      </div>
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="HUSS home"><img src={ASSETS.feather} alt="" /><span>$HUSS<span className="brand-dot">.</span></span></a>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#lore" onClick={() => setMenuOpen(false)}>Lore</a><a href="#tokenomics" onClick={() => setMenuOpen(false)}>Tokenomics</a><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a><a href="#launch" onClick={() => setMenuOpen(false)}>Launch</a><a href={AIRDROP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} style={{ color: '#a5f23d', fontWeight: 700 }}>Airdrop</a>
          <div className="mobile-social"><SocialLinks /></div>
        </div>
        <div className="nav-actions"><SocialLinks /><button className="ca-pill" onClick={copyAddress} aria-label="Copy contract address"><span className="ca-pill-dot" />CA: {address ? 'READY' : 'LAUNCHING JAN 20'}<Copy size={13} /></button><button type="button" onClick={toggleAudio} className="ca-pill">{isMuted ? 'Sound Off' : 'Sound On'}</button></div>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>
    </header>
<a href={AIRDROP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Register for Airdrop</a>
    <main id="top">
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> CUSTOM DEV CONTRACT <i /> STEALTH LAUNCH</div>
          <h1>HUSS<br /><span>HERO</span><sup>™</sup></h1>
          <p className="hero-lede">One court. One neighborhood.<br /><strong>Everybody knows the chant.</strong></p>
          <div className="hero-tags"><span className="ticker-tag">$HUSS</span><span className="chain-tag">ROBINHOOD CHAIN <span>·</span> 4663</span></div>
          <div className="hero-buttons"><a className="button button-green" href="#launch">Enter the neighborhood <ArrowRight size={17} /></a><button className="button button-outline" onClick={copyAddress}><Copy size={16} /> Copy CA</button></div>
          <div className="hero-status"><img src={ASSETS.feather} alt="" /><span><b>STEALTH PREP</b><small>Contract details follow at deployment</small></span><span className="status-live"><i /> IN THE WORKS</span></div>
        </div>
        <div className="hero-art">
          <div className="art-stamp">NIGHT<br />SHIFT <ArrowDownRight size={17} /></div>
          <div className="art-frame"><img src={ASSETS.hero} alt="HUSS mascot dribbling on the moonlit neighborhood court" /><div className="art-caption"><span>ROBINHOOD CHAIN</span><span>IN THIS TOWN! <b>↗</b></span></div></div>
          <div className="art-index">FIG. 001 <span>•</span> THE COURT IS OPEN</div>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        </div>
        <a className="scroll-cue" href="#lore"><span>SCROLL TO THE STORY</span><ChevronDown size={15} /></a>
      </section>

      <section className="ticker-band" aria-label="HUSS mantra"><div className="ticker-inner"><span>HUSS. HUSS. HUSS.</span><b>✳</b><span>IN THIS TOWN!</span><b>✳</b><span>HODL THE LINE</span><b>✳</b><span>HUSS. HUSS. HUSS.</span><b>✳</b><span>IN THIS TOWN!</span><b>✳</b></div></section>

      <section id="lore" className="section lore-section container">
        <div className="section-heading"><div><span className="kicker">01 / THE NEIGHBORHOOD</span><h2>Word gets<br /><em>around.</em></h2></div><p>It starts under the lights. A ball hits the blacktop, the block leans in, and pretty soon the whole town knows the sound. HUSS is the neighborhood signal. Catch it early.</p></div>
        <div className="lore-grid"><div className="lore-photo"><img src={ASSETS.hodl} alt="HODL HUSS community mascot" /><div className="photo-label">LOCAL LEGEND <span>///</span> EST. AFTER DARK</div></div><div className="lore-note"><div className="note-top"><span>BLOCK NOTES · 001</span><span className="note-star">✳</span></div><h3>Never a quiet<br />court.</h3><p>Built for the ones who show up, hold on, and bring the whole block with them. No big speech. Just HUSS.</p><div className="note-sign">HUSS. HUSS. HUSS.</div><div className="note-foot"><span>THE HUSS BLOCK</span><span>ROBINHOOD CHAIN</span></div></div></div>
      </section>

      <section id="tokenomics" className="section token-section">
        <div className="container"><div className="section-heading token-heading"><div><span className="kicker">02 / THE SPLIT</span><h2>Everybody<br /><em>gets a piece.</em></h2></div><div className="token-total"><span>ALLOCATION</span><strong>100<small>%</small></strong><i>Whole block. Full circle.</i></div></div>
          <div className="token-layout"><div className="donut-area"><div className="donut" role="img" aria-label="Token allocation: 80 percent liquidity, 12 percent airdrop, 8 percent marketing" style={{ background: 'conic-gradient(#a5f23d 0% 75%, #2879ff 75% 85%, #27d8c5 85% 95%, #b175ff 95% 100%)' }}><div className="donut-hole"><span>THE SPLIT</span><strong>{hovered === null ? '100%' : `${allocations[hovered].value}%`}</strong><small>{hovered === null ? 'NO FUNNY MATH' : allocations[hovered].name.toUpperCase()}</small></div></div><span className="donut-caption"><i /> TOTAL SUPPLY ALLOCATION</span></div>
            <div className="allocation-list">{allocations.map((item, i) => <button key={item.name} className={`allocation ${hovered === i ? 'allocation-active' : ''}`} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}><span className="allocation-index">0{i + 1}</span><span className="allocation-name"><i style={{ background: item.color }} />{item.name}<small>{item.detail}</small></span><strong>{item.value}<small>%</small></strong><ArrowRight className="allocation-arrow" size={16} /></button>)}</div></div>
          <p className="token-footnote">Final allocation mechanics and liquidity details are subject to the deployed contract. Contract verification details will follow at deployment.</p>
        </div>
      </section>

      <section id="gallery" className="section gallery-section container"><div className="section-heading"><div><span className="kicker">03 / LOCAL SIGHTINGS</span><h2>Proof of<br /><em>the noise.</em></h2></div><p>Moonlit runs, HODL uniforms, and one very festive court. A few snapshots from around the block.</p></div><div className="gallery-grid">{gallery.map((item, index) => <button key={item.src} className={`gallery-card ${item.className || ''}`} onClick={() => setActive(item)} aria-label={`Expand ${item.title}`}><img src={item.src} alt={item.alt} loading="lazy" /><span className="gallery-overlay"><small>{item.tag}</small><strong>{item.title}</strong><span className="gallery-open"><ArrowRight size={17} /></span></span>{index === 2 && <span className="seasonal-badge">✳ SEASONAL DROP</span>}</button>)}</div></section>

      <section className="launch-section" id="launch"><div className="container launch-grid"><div className="launch-copy"><span className="kicker">04 / LAUNCH STATUS</span><h2>Custom dev.<br /><em>Stealth by design.</em></h2><p>$HUSS is launching on Robinhood Chain with a smart contract written by our employed developer. No launchpad. No bonding curve. Just a custom contract and a neighborhood that knows when to move.</p><div className="launch-badge"><span className="launch-badge-icon">✳</span><span><b>Custom Dev Contract</b><small>Stealth Launch · Robinhood Chain</small></span><span className="badge-status">PREP</span></div><div className="launch-points"><span><b>01</b> Dev-written smart contract</span><span><b>02</b> Contract details verified at deployment</span><span><b>03</b> Chain ID <strong>4663</strong></span></div></div>
          <div className="contract-card"><div className="contract-card-top"><span>CONTRACT ADDRESS</span><span className="contract-network"><i /> ROBINHOOD CHAIN</span></div><div className="contract-value">{caLabel}</div><div className="contract-rule" /><p>{address ? 'Contract is live. Copy the address or open it in the explorer.' : 'The address stays under wraps until deployment. Check back when the block lights up.'}</p><button className="contract-copy" onClick={copyAddress}><Copy size={17} /> {address ? 'COPY ADDRESS' : 'PENDING STEALTH DEPLOYMENT'} <ArrowRight size={17} /></button>{address && EXPLORER_URL && <a className="explorer-link" href={EXPLORER_URL} target="_blank" rel="noreferrer">View on explorer <ExternalLink size={14} /></a>}<div className="contract-watermark"><img src={ASSETS.feather} alt="" /></div><div className="contract-bottom"><span>NO ADDRESS. NO FOMO.</span><span>HUSS. HUSS. HUSS.</span></div></div></div></section>

      <section className="roadmap-section container"><div className="roadmap-head"><div><span className="kicker">05 / HOW IT ROLLS</span><h2>Three beats.<br /><em>One block.</em></h2></div><span className="roadmap-mark">THE<br />PLAYBOOK <ArrowDownRight size={18} /></span></div><div className="roadmap-cards"><article><span className="roadmap-num">01</span><div className="roadmap-icon">◌</div><h3>Stealth build</h3><p>Quiet work. Custom contract. The neighborhood starts getting ready.</p><span className="roadmap-state"><i /> CURRENTLY HERE</span></article><article><span className="roadmap-num">02</span><div className="roadmap-icon">↗</div><h3>Dev contract<br />& 80% LP</h3><p>Contract drops on Robinhood Chain. Liquidity gets its own lane.</p><span className="roadmap-state roadmap-next">NEXT UP</span></article><article><span className="roadmap-num">03</span><div className="roadmap-icon">✳</div><h3>Airdrop<br />& raid</h3><p>Early flock gets the signal. Then we make some noise together.</p><span className="roadmap-state roadmap-later">AFTER LAUNCH</span></article></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-main"><a className="brand footer-brand" href="#top"><img src={ASSETS.feather} alt="" /><span>$HUSS<span className="brand-dot">.</span></span></a><p>For the court. For the block.<br /><strong>HUSS. HUSS. HUSS.</strong></p><div className="footer-ca"><span>CA / ROBINHOOD CHAIN</span><button onClick={copyAddress}>{caLabel}<Copy size={14} /></button></div><SocialLinks /></div><div className="footer-bottom"><span>© 2025 HUSS HUSS HUSS. IN THIS TOWN.</span><span>MEME COIN · NO FINANCIAL ADVICE · DO YOUR OWN RESEARCH</span><a href="#top">BACK TO TOP ↑</a></div></div></footer>

    {toast && <div className="toast" role="status"><span>{address && toast.includes('copied') ? <Check size={16} /> : <span className="toast-dot" />}</span>{toast}</div>}
    {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}><button className="lightbox-close" aria-label="Close image" onClick={() => setActive(null)}><X /></button><div className="lightbox-content" onClick={(e) => e.stopPropagation()}><img src={active.src} alt={active.alt} /><div className="lightbox-caption"><span>{active.tag}</span><strong>{active.title}</strong></div></div></div>}
    <Analytics />
  </>;
}

function SocialLinks() { return <div className="social-links"><a href={SOCIALS.x} target="_blank" rel="noreferrer" aria-label="HUSS on X" className="social-button social-x">𝕏</a><a href={SOCIALS.telegram} target="_blank" rel="noreferrer" aria-label="HUSS on Telegram" className="social-button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21.5 3.4-3.2 16.1c-.2 1.1-.8 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.8-8c.4-.3-.1-.5-.6-.2L6.2 13.4l-4.6-1.4c-1-.3-1-1 .2-1.4L20 3.3c.8-.3 1.5.2 1.3.1Z" /></svg></a></div>; }

export default App;
