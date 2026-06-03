// Page: Home (Főoldal)

function HomePage({ setPage }) {
  const services = [
    { id: "service-coaching", num: "01", title: "Lóval asszisztált coaching", desc: "Önismereti és személyiségfejlesztő folyamat, amelyben a ló őszinte tükröt tart." },
    { id: "service-mozgas", num: "02", title: "Mozgásfejlesztés", desc: "Játékos, komplex idegrendszeri fejlesztés gyermekeknek lóháton." },
    { id: "service-bertartas", num: "03", title: "Bértartás", desc: "Új, rendezett istállók, négy évszakos pályák — a ló lóként élhet." },
    { id: "service-sport", num: "04", title: "Lovaglás & Sport", desc: "Díjugrató edzések, akadálypark, pályahasználat versenyzőknek és hobbi lovasoknak." },
  ];

  return (
    <div className="page-enter" data-screen-label="Home">
      {/* Hero */}
      <section className="hero" data-screen-label="Hero">
        <div className="hero-media">
          <video src={window.__resources.heroVideo} autoPlay muted loop playsInline preload="auto" poster={window.__resources.bayHorseFlowers}/>
        </div>
        <div className="hero-content">
          <div className="hero-eyebrow">Dunaföldvár · Magyarország közepe</div>
          <h1 className="display hero-title">Egy hely. <em>Négy</em> út a lovakhoz.</h1>
          <div className="hero-bottom">
            <ul className="hero-services">
              <li>Lóval asszisztált coaching</li>
              <li>Mozgásfejlesztés lóháton</li>
              <li>Lovaglás <span>(hobby és verseny)</span></li>
              <li>Bértartás</li>
            </ul>
            <div className="hero-scroll">
              <span>Tovább</span>
              <span className="hero-scroll-line"/>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee — clickable service links */}
      <Marquee setPage={setPage} items={[
        {label:"Lóval asszisztált coaching", page:"service-coaching"},
        {label:"Mozgásfejlesztés", page:"service-mozgas"},
        {label:"Bértartás", page:"service-bertartas"},
        {label:"Lovaglás & Sport", page:"service-sport"},
      ]}/>

      {/* Intro statement */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">— Matildi Lovas Major</div>
            <h2 className="h1" style={{maxWidth: '20ch'}}>
              Egyetlen birtokon, ahol a <em>ló</em> lóként élhet és az <em>ember</em> önmagához talál vissza.
            </h2>
          </Reveal>

          <Reveal className="feature-row" style={{marginTop: 64}}>
            <Photo src={window.__resources.horseGrazing} alt="Legelésző ló a Majorban" fill/>
            <div className="feature-text cream">
              <div className="eyebrow" style={{marginBottom: 20}}>A helyszínről</div>
              <h3 className="h2" style={{marginBottom: 20}}>Egy uradalmi birtok <em>új életre keltve</em>.</h3>
              <p className="body-lg" style={{marginBottom: 28}}>Magyarország közepén, Matild majorban — egy hely, ami nemcsak az ország, hanem a mi szívünk közepe is.</p>
              <ul className="invite-list">
                <li>Nézz a ló szemébe!</li>
                <li>Figyelj a lelkedre!</li>
                <li>Ülj nyeregbe!</li>
              </ul>
              <button className="btn btn-ghost" style={{marginTop: 32}} onClick={() => setPage("about")}>
                Rólunk <span className="arrow">→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="section" style={{paddingTop: 0}}>
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Szolgáltatások</div>
            <h2 className="h1">Négy út, egy <em>helyszín</em>.</h2>
          </Reveal>
          <div className="services-grid">
            {services.map(s => {
              const imgs = {
                "service-coaching": window.__resources.girlTender,
                "service-mozgas": window.__resources.horsewomanHelmet,
                "service-bertartas": window.__resources.horseBlackStable,
                "service-sport": window.__resources.girlRiderArena,
              };
              return (
              <div key={s.id} className="service-card" onClick={() => setPage(s.id)}>
                <div className="service-img-wrap">
                  <img src={imgs[s.id]} alt={s.title} style={{width:'100%', height:'100%', objectFit:'cover', display:'block'}}/>
                </div>
                <div className="service-content">
                  <div>
                    <div className="service-num">{s.num} / 04</div>
                  </div>
                  <div>
                    <h3 className="service-title">{s.title}</h3>
                    <p className="service-desc">{s.desc}</p>
                    <span className="service-link">Tovább <span className="arrow">→</span></span>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Pillanatok</div>
            <h2 className="h2">A Major <em>mindennapjai</em>.</h2>
          </div>
          <div className="gallery">
            <Photo src={window.__resources.bayHorseFlowers} alt="Virágzó mezőőn szabadon" />
            <Photo src={window.__resources.girlRiderArena} alt="Edzés a pályán" />
            <Photo src={window.__resources.horseColt} alt="Csikó és anyja" />
            <Photo src={window.__resources.horseFieldAndalusian} alt="Ló a réten" />
            <Photo src={window.__resources.horseBlackStable} alt="Ló az istállóban" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-narrow" style={{textAlign: 'center'}}>
          <Reveal>
            <h2 className="h1" style={{marginBottom: 32}}>Gyere el, <em>nézz körül</em>.</h2>
            <p className="lede" style={{marginBottom: 40, maxWidth: '40ch', margin: '0 auto 40px'}}>
              Egy bemutatkozó látogatás a legjobb módja annak, hogy érezd, mi történik itt.
            </p>
            <button className="btn btn-primary" onClick={() => setPage("contact")}>
              Időpont kérés <span className="arrow">→</span>
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

window.HomePage = HomePage;
