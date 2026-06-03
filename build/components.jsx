// Shared components for Matildi Lovas Major site

const { useState, useEffect, useRef } = React;

/* -------- Navigation -------- */
function Nav({ page, setPage, transparent }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isTransparent = transparent && !scrolled;
  return (
    <nav className={`nav ${isTransparent ? "transparent" : "solid"}`}>
      <button className="nav-logo" onClick={() => setPage("home")}>
        <img className="nav-logo-mark" src={window.__resources.logoMark} alt=""/>
        <span>Matildi Lovas Major</span>
      </button>
      <div className="nav-links">
        <button className={page === "home" ? "active" : ""} onClick={() => setPage("home")}>Főoldal</button>
        <button className={page === "service-coaching" ? "active" : ""} onClick={() => setPage("service-coaching")}>Coaching</button>
        <button className={page === "service-mozgas" ? "active" : ""} onClick={() => setPage("service-mozgas")}>Mozgásfejlesztés</button>
        <button className={page === "service-bertartas" ? "active" : ""} onClick={() => setPage("service-bertartas")}>Bértartás</button>
        <button className={page === "service-sport" ? "active" : ""} onClick={() => setPage("service-sport")}>Lovaglás &amp; Sport</button>
        <button className={page === "about" ? "active" : ""} onClick={() => setPage("about")}>Rólunk</button>
        <button className={page === "contact" ? "active" : ""} onClick={() => setPage("contact")}>Kapcsolat</button>
      </div>
      <button className="nav-cta" onClick={() => setPage("contact")}>
        Időpont kérés
      </button>
    </nav>
  );
}

/* -------- Footer -------- */
function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img className="footer-logo-mark" src={window.__resources.logoMark} alt=""/>
            <div className="footer-brand">Matildi Lovas<br/><em>Major</em></div>
            <p className="footer-tag">Magyarország közepén, Dunaföldváron — egy uradalmi birtok új életre keltve, ahol ló és lovas egyaránt otthonra talál.</p>
          </div>
          <div>
            <h4>Szolgáltatások</h4>
            <ul>
              <li><button onClick={() => setPage("service-coaching")}>Lóval asszisztált coaching</button></li>
              <li><button onClick={() => setPage("service-mozgas")}>Mozgásfejlesztés</button></li>
              <li><button onClick={() => setPage("service-bertartas")}>Bértartás</button></li>
              <li><button onClick={() => setPage("service-sport")}>Lovaglás &amp; sport</button></li>
            </ul>
          </div>
          <div>
            <h4>Oldalak</h4>
            <ul>
              <li><button onClick={() => setPage("home")}>Főoldal</button></li>
              <li><button onClick={() => setPage("about")}>Rólunk</button></li>
              <li><button onClick={() => setPage("contact")}>Kapcsolat</button></li>
            </ul>
          </div>
          <div>
            <h4>Kapcsolat</h4>
            <ul>
              <li>7020 Dunaföldvár</li>
              <li>Matildi Lovas Major</li>
              <li>Coaching, mozgásfejlesztés: +36 20 499 3565</li>
              <li>Lovaglás, bértartás: +36 20 951 6433</li>
              <li>info@matildilovasmajor.hu</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Matildi Lovas Major. Minden jog fenntartva.</span>
          <span>Dunaföldvár · Magyarország közepe</span>
          <a className="footer-credit" href="https://cegem360.hu" target="_blank" rel="noopener noreferrer">
            <span>Weboldalt készítette:</span>
            <img src={window.__resources.cegemLogo} alt="cegem360"/>
          </a>
        </div>
      </div>
    </footer>
  );
}

/* -------- Photo (real image or placeholder) -------- */
function Photo({ label, ratio, style, variant, fill, src, alt, position }) {
  const styleObj = fill
    ? { width: '100%', height: '100%', ...style }
    : { aspectRatio: ratio || "4/3", ...style };
  if (src) {
    return (
      <div className="photo image" style={styleObj}>
        <img src={src} alt={alt || label || ""} style={{ objectPosition: position || "center" }}/>
      </div>
    );
  }
  return <div className="photo placeholder" data-label={label || "FOTÓ"} data-variant={variant} style={styleObj}/>;
}

/* -------- Video (hero / fullbleed) -------- */
function Video({ src, poster, fill, ratio, style, label, overlay = true }) {
  const styleObj = fill
    ? { width: '100%', height: '100%', ...style }
    : { aspectRatio: ratio || "16/9", ...style };
  if (!src) {
    return <div className="photo placeholder video-placeholder" data-label={label || "VIDEÓ"} style={styleObj}/>;
  }
  return (
    <div className="video-wrap" style={styleObj}>
      <video src={src} poster={poster} autoPlay muted loop playsInline preload="metadata"/>
      {overlay && <div className="video-overlay"/>}
    </div>
  );
}

/* -------- Marquee keywords -------- */
function Marquee({ items, setPage }) {
  const all = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {all.map((it, i) => (
          <span className="marquee-item" key={i}>
            {it.page && setPage ? (
              <button className="marquee-link" onClick={() => setPage(it.page)}>{it.label}</button>
            ) : (it.label || it)}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------- Subhero (for inner pages) -------- */
function Subhero({ crumb, title, lede, photoLabel, photoSrc, photoPosition }) {
  return (
    <section className="subhero">
      <div className="container">
        <div className="subhero-grid">
          <div>
            <div className="crumb">{crumb}</div>
            <h1 className="h1" style={{marginBottom: 24}}>{title}</h1>
            <p className="lede">{lede}</p>
          </div>
          <Photo label={photoLabel} ratio="4/5" src={photoSrc} position={photoPosition} />
        </div>
      </div>
    </section>
  );
}

/* -------- Tímea bemutatkozás — accordion (reusable) -------- */
function TimeaBio({ withPhoto = true }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`bio-acc ${open ? "open" : ""}`}>
      <button className="bio-acc-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <div className="bio-acc-head-main">
          <div className="eyebrow" style={{marginBottom: 8}}>Bemutatkozás</div>
          <h3 className="bio-acc-title">Tóthné Dr. Vida Tímea</h3>
          <p className="bio-acc-role">Lovas coach · Mozgásfejlesztő · Lovastúra-vezető · Gyógyszerész · 6 gyermekes édesanya</p>
        </div>
        <span className="bio-acc-icon" aria-hidden="true"></span>
      </button>
      <div className="bio-acc-panel">
        <div className="bio-acc-inner">
          <div className="bio-acc-body">
            <p>Tóthné Dr. Vida Tímea vagyok, lovas coach, mozgásfejlesztő, lovastúra-vezető, gyógyszerész és nem utolsó sorban 6 gyermekes édesanya.</p>
            <p>Dunaföldváron élek férjemmel és 6 gyermekünkkel. Legidősebb fiam egyetemista, a legkisebb gyerkőc óvodás korú. Nagycsaládban nőttem fel én is — három húgom, az ő családjaik és szüleink is Dunaföldváron élnek. A Földvártól 5 km-re fekvő Matild major közel 30 éve családi vállalkozásunk birtoka, mely évtizedek alatt épült-szépült és virágzó lovas majorrá fejlődött.</p>
            <p>Gyerekkorom óta vonz a lovak világa, tizenéves korom óta lovagolok. A versenyzés, a teljesítmény soha nem motivált, sokkal inkább érdekel a lovakkal való kommunikáció és a tiszteleten, bizalmon alapuló kapcsolat. Nagy kedvencem a természetes lókiképzés, amit a nálunk született csikókkal jó pár éve gyakorolok.</p>
            <p>Gyógyszerészként végeztem a Semmelweis Egyetemen 2003-ban. A nyugati orvoslásnak elismerem és értékelem vívmányait, ugyanakkor egyre inkább vallom, hogy az egészséget az elválaszthatatlan test-lélek-szellem egységében, épségében, egyensúlyában kell keresnünk.</p>
            <p>Az utóbbi években egyre többet kerül le rólam a patikai fehér köpeny, és egyre jobban helyeződik át az energiám és a fókuszom a lovak köré. Rengeteget tanultam a lovaktól a jelenlétről, a tiszta kommunikációról és magamról. A hétköznapi mókuskerék, az anyaság és a nagycsaládos élet kihívásai mellett a lovak segítenek nekem a testi-lelki egyensúlyt megtartani.</p>
            <p>Felgyorsult, digitalizált világunkban egyre jobban elszakadunk a természettől. A legelő csendjében, a lovak segítségével újra kapcsolódhatunk egy ősi, tiszta, természetközeli élményhez, érzéshez és valódi önmagunkhoz. Ezt az élményt szeretném megosztani másokkal, és minden tudásommal, tapasztalatommal segíteni a hozzám érkezőket.</p>

            <h4 className="bio-acc-subhead">Végzettségek</h4>
            <ul className="bio-acc-list">
              <li>Gyógyszerész — Semmelweis Egyetem, Gyógyszerésztudományi Kar</li>
              <li>Szakgyógyszerész — Semmelweis Egyetem, posztgraduális képzés</li>
              <li>Lovastúra-vezető képzés — Kardos Lovasiskola</li>
              <li>Lóval asszisztált coach képzés — Lópofa Egészségmegőrző és Oktató Kft.</li>
              <li>Mozgásfejlesztés lóháton — Lópofa Egészségmegőrző és Oktató Kft.</li>
            </ul>

            <h4 className="bio-acc-subhead">További tanfolyamok, webináriumok</h4>
            <ul className="bio-acc-list bio-acc-list-sub">
              <li>Ló asszisztálta önismereti módszertani kurzus — NativMethod</li>
              <li>Másik út, más érzés — Csontó Zoltán, Equitréning</li>
              <li>Belső gyermek online önismereti tréning — Mátrai Vanda</li>
              <li>Feather Light Academy</li>
              <li>A tudatos lókiképzés alapjai — Art of Balance, Gulyás-Eszter Katica</li>
              <li>Traumainformált légzésterápia minikurzus — Nagylevegő Központ</li>
              <li>A belső erő forrása — Anea Energy Academy</li>
              <li>Ló anatómiai alapkurzus — Equi Vivi</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------- Reveal on scroll -------- */
function Reveal({ children, as: Tag = "div", className = "", ...props }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); obs.disconnect(); }
    }, { threshold: 0.15 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} {...props}>{children}</Tag>;
}

Object.assign(window, { Nav, Footer, Photo, Video, Marquee, Subhero, Reveal, TimeaBio });
