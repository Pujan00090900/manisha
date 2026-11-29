import { useEffect, useState } from 'react';
import { Heart, Sparkles, Flower2, Mail, ArrowDown, Music2, Stars, Sun, Moon, Send } from 'lucide-react';

const memories = [
  { number: '01', title: 'The little things', text: 'Your smile, your laugh, and the way ordinary moments become special when you are around.' },
  { number: '02', title: 'A beautiful thought', text: 'Some people make the world feel softer. You are one of those rare people, Manisha.' },
  { number: '03', title: 'A wish for you', text: 'May your days be full of peace, your dreams find their way to you, and your heart always feel loved.' }
];

function App() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [dark, setDark] = useState(false);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!showHearts) return;
    const timer = setTimeout(() => setShowHearts(false), 2600);
    return () => clearTimeout(timer);
  }, [showHearts]);

  const celebrate = () => {
    setShowHearts(true);
    setLetterOpen(true);
  };

  return (
    <main className={dark ? 'site night' : 'site'}>
      <div className="grain" />
      <nav className="nav">
        <a className="brand" href="#home"><span className="brand-icon"><Heart size={15} fill="currentColor" /></span> a little love note</a>
        <div className="nav-right">
          <a href="#little-things">The little things</a>
          <a href="#letter">A letter for you</a>
          <button className="theme-toggle" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> MADE WITH A LITTLE EXTRA HEART <Sparkles size={13}/></div>
          <h1>For you,<br/><em>Manisha Sunar.</em></h1>
          <p className="hero-lead">If I could turn a feeling into a place, it would look a little like this.</p>
          <p className="hero-sub">A small corner of the internet, made to remind you how wonderfully special you are.</p>
          <a className="primary-btn" href="#letter">Open your little surprise <Heart size={16} fill="currentColor"/></a>
          <div className="tiny-note"><span className="tiny-heart">♥</span> A page written from the heart, just for you.</div>
        </div>
        <div className="hero-art" aria-label="Decorative heart illustration">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="sun-glow"></div>
          <div className="flower flower-a">✿</div><div className="flower flower-b">✿</div>
          <div className="heart-main"><Heart size={104} strokeWidth={1.1} fill="currentColor"/></div>
          <div className="sparkle s1">✧</div><div className="sparkle s2">✦</div><div className="sparkle s3">✧</div>
          <div className="art-caption">you make life<br/><em>a little brighter</em></div>
          <div className="art-stamp"><span>WITH</span><Heart size={17} fill="currentColor"/><span>LOVE</span></div>
        </div>
        <a className="scroll-cue" href="#little-things"><ArrowDown size={15}/> SCROLL A LITTLE</a>
        {showHearts && <div className="heart-burst">{Array.from({length:18},(_,i)=><span key={i} style={{'--i':i}}>♥</span>)}</div>}
      </section>

      <section className="intro-strip">
        <span className="strip-star">✳</span>
        <p>Some people are sunshine in human form. <em>You are one of them.</em></p>
        <span className="strip-star">✳</span>
      </section>

      <section className="things section" id="little-things">
        <div className="section-heading">
          <div className="eyebrow">A FEW THINGS WORTH SAYING</div>
          <h2>It's the little things<br/>that mean <em>everything.</em></h2>
          <p>Not every beautiful feeling needs a grand explanation. Sometimes, the simplest words say enough.</p>
        </div>
        <div className="memory-grid">
          {memories.map((item, i) => <article className="memory-card" key={item.number}>
            <div className="card-top"><span>{item.number} / 03</span><span className="card-flower">{i===0?'✿':i===1?'✧':'♡'}</span></div>
            <h3>{item.title}</h3><p>{item.text}</p>
            <div className="card-bottom"><span>FOR MANISHA</span><Heart size={15} fill="currentColor"/></div>
          </article>)}
        </div>
      </section>

      <section className="quote-section">
        <div className="quote-mark">“</div>
        <p>In a world full of passing moments,<br/>some people become <em>your favourite thought.</em></p>
        <span>— JUST A LITTLE REMINDER</span>
        <div className="quote-deco">♡</div>
      </section>

      <section className="letter-section section" id="letter">
        <div className="letter-side">
          <div className="eyebrow">A NOTE, FROM THE HEART</div>
          <h2>Something I<br/>wanted to <em>tell you.</em></h2>
          <p>Take a breath, get comfortable, and open the letter. It's yours.</p>
          <div className="postmark"><Flower2 size={24}/><span>SENT WITH<br/>WARMTH</span></div>
        </div>
        <div className={`envelope-wrap ${letterOpen ? 'opened' : ''}`}>
          <div className="envelope">
            <div className="letter-paper">
              <div className="paper-heart">♡</div>
              <span className="paper-kicker">DEAR MANISHA,</span>
              <h3>A little note for you</h3>
              <p>There are so many things in life that are hard to put into words. But one thing is simple: you deserve happiness, kindness, and all the beautiful things this world has to offer.</p>
              <p>Never forget how special you are. Keep smiling, keep dreaming, and keep being wonderfully you.</p>
              <p className="signoff">With warmth & a smile, <em>someone who wishes you well ♡</em></p>
            </div>
            <div className="envelope-back"></div>
            <div className="envelope-flap"></div>
            <div className="envelope-front"><span>FOR YOU</span><Heart size={24} fill="currentColor"/></div>
          </div>
          <button className="open-letter-btn" onClick={() => setLetterOpen(!letterOpen)}>{letterOpen ? 'Fold the letter' : 'Tap to open your letter'} <Heart size={15}/></button>
        </div>
      </section>

      <section className="wish-section">
        <div className="wish-icon"><Stars size={24}/></div>
        <div><div className="eyebrow">ONE LAST THING</div><h2>Keep being <em>you,</em> Manisha.</h2><p>The world is a little more beautiful with your smile in it.</p></div>
        <button className="celebrate-btn" onClick={celebrate}>Send a little love <Heart size={16} fill="currentColor"/></button>
      </section>

      <section className="guest-note">
        <div className="guest-inner">
          <div className="eyebrow">LEAVE A LITTLE KINDNESS</div>
          <h2>A tiny wish <em>for your day.</em></h2>
          <p>Write a kind thought or a wish. It stays right here on this page.</p>
          <form onSubmit={(e)=>{e.preventDefault(); if(note.trim()) setSent(true);}}>
            <input value={note} onChange={e=>{setNote(e.target.value);setSent(false)}} maxLength={100} placeholder="A little wish for Manisha..." aria-label="Write a wish"/>
            <button type="submit" aria-label="Save wish"><Send size={17}/></button>
          </form>
          {sent && <div className="sent-message"><Heart size={14} fill="currentColor"/> Your kind thought: “{note}”</div>}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand"><Heart size={16} fill="currentColor"/> made with love</div>
        <p>For Manisha Sunar · A little reminder that you are appreciated.</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;