// Pages: About + Team and Contact

const { useState: useStateAC } = React;

function AboutPage({ setPage }) {
  return (
    <div className="page-enter" data-screen-label="About">
      <Subhero
        crumb="Rólunk"
        title={<>Egy uradalmi birtok, <em>új életre keltve</em>.</>}
        lede="Magyarország közepén, Matild majorban — egy hely, ami nemcsak az ország, hanem a mi szívünk közepe is."
        photoSrc={window.__resources.horseGrazing}
        photoLabel="Major"
      />

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="service-intro">
            <div className="intro-text">
              <p>Dunaföldvártól 5 km-re található Matild major, ami egykor a Szitányi nemesi család uradalmi birtoka volt. Négy gyermekük közül Matild lányuk lett a major névadója.</p>
              <p>Családi vállalkozásunk, a Pharma-Vid Kft. 1998-ban kezdett a majorban gyógynövény-termesztéssel foglalkozni. A gazdálkodás mellett a romos uradalmi épületeket, istállókat elkezdtük megvásárolni és felújítani. Ennek eredményeként a major napjainkra újraéledt és egy virágzó lovas majorrá fejlődött.</p>
              <p>2019-ben készült el a 9 boxos istálló, 2025-ben pedig befejeződött a 16 boxos istálló felújítása. Mindkét istállóban önitatós, igényes boxokban pihenhetnek éjszaka a lovak, nappal pedig tágas karámokban, legelőkön mozoghatnak, legelhetnek.</p>
              <p>Fontos szempont számunkra, hogy a lehető legnagyobb mozgásteret, társas kapcsolódási és legelési lehetőséget biztosítsuk a lovak számára, hogy kiegyensúlyozottan, lóként élhessenek. Nagy büszkeség számunkra, hogy egyre több saját tenyésztésű, ígéretes csikónkban gyönyörködhetünk a legelőkön.</p>
              <p>2 istálló, 4 lovaspálya, egy hamarosan épülő fedeles pálya, nyerges és szociális helyiségek állnak a lovasok rendelkezésére. <strong>Matildi Lovas Majorban ló és lovas is egyaránt otthonra talál.</strong></p>
            </div>
            <div>
              <Photo src={window.__resources.horseColt} alt="Saját tenyésztésű csikó" ratio="4/5"/>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{background: 'var(--paper-2)'}}>
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Munkatársak</div>
            <h2 className="h1">A <em>csapat</em>.</h2>
          </Reveal>
          <div className="team-grid">
            <div className="team-card">
              <Photo label="Vida Sándor" ratio="3/4"/>
              <div className="team-name">Vida Sándor</div>
              <div className="team-role">Major-vezető · Pharma-Vid Kft. ügyvezető</div>
              <p className="team-bio">A major mindennapi működésének felelőse. A tartási formák, a takarmányozás és a pályák gondozása az ő keze alatt fut össze. Mindenki ismeri, és mindenki bizalommal fordulhat hozzá.</p>
            </div>
            <div className="team-card team-card-feature">
              <Photo label="Tóthné Dr. Vida Tímea" ratio="3/4"/>
              <div className="team-name">Tóthné Dr. Vida Tímea</div>
              <div className="team-role">Lovas coach · Mozgásfejlesztő · Lovastúra-vezető · Gyógyszerész</div>
              <p className="team-bio">Lovas coach, mozgásfejlesztő, lovastúra-vezető, gyógyszerész és nem utolsó sorban 6 gyermekes édesanya. Gyerekkora óta vonzza a lovak világa — a versenyzés helyett a lovakkal való tiszta, bizalmon alapuló kapcsolat érdekli.</p>
            </div>
            <div className="team-card">
              <Photo label="Mráz Bence" ratio="3/4"/>
              <div className="team-name">Mráz Bence</div>
              <div className="team-role">Lovak ellátása · Pályakarbantartás</div>
              <p className="team-bio">A lovak napi ellátása és a pályák karbantartása az ő feladata. Gondoskodik róla, hogy a major mindennapjai zökkenőmentesen működjenek.</p>
            </div>
            <div className="team-card">
              <Photo label="Cseresnyés László — Pödri bácsi" ratio="3/4"/>
              <div className="team-name">Cseresnyés László <em>(Pödri bácsi)</em></div>
              <div className="team-role">Díjugratás · Díjlovaglás · Military — 2-es szintű edző</div>
              <p className="team-bio">Négyszeres magyar military bajnok, olimpikon — olimpiai 4. helyezett military csapatversenyben. Rendszeres edzéseivel a major versenyzőinek fejlődését segíti.</p>
            </div>
            <div className="team-card">
              <Photo label="Szilveszter-Simon Szilvia" ratio="3/4"/>
              <div className="team-name">Szilveszter-Simon Szilvia</div>
              <div className="team-role">Díjlovaglás — 3-as szintű edző</div>
              <p className="team-bio">Díjlovas edző, aki a klasszikus lovaskiképzés alapjaitól a versenyszintű felkészítésig kíséri a hozzá fordulókat.</p>
            </div>
          </div>

          <div style={{marginTop: 'clamp(40px, 5vw, 72px)'}}>
            <TimeaBio/>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow" style={{textAlign:'center'}}>
          <Reveal>
            <h2 className="h1" style={{marginBottom: 24}}>Gyere <em>el hozzánk</em>.</h2>
            <p className="lede" style={{marginBottom: 40, maxWidth:'42ch', margin:'0 auto 40px'}}>Találkozzunk a Majorban! Egy körbevezetés a legjobb módja, hogy lásd, érezd, mi történik itt.</p>
            <button className="btn btn-primary" onClick={() => setPage("contact")}>
              Időpont kérés <span className="arrow">→</span>
            </button>
          </Reveal>
        </div>
      </section>

    </div>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useStateAC(false);
  const [form, setForm] = useStateAC({name:'', email:'', topic:'coaching', message:''});

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-enter" data-screen-label="Contact">
      <Subhero
        crumb="Kapcsolat"
        title={<>Találkozzunk a <em>Majorban</em>.</>}
        lede="Nincs nyitvatartási időnk — egyeztessünk személyesen. Egy körbevezetés a legjobb mód, hogy érezd, mi történik itt."
        photoSrc={window.__resources.horseMajestic}
        photoLabel="Major bejárat"
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <Reveal>
                <dl>
                  <div>
                    <dt>Cím</dt>
                    <dd>7020 Dunaföldvár,<br/>Matildi Lovas Major</dd>
                  </div>
                  <div>
                    <dt>Telefon — Coaching, mozgásfejlesztés</dt>
                    <dd>Tóthné Dr. Vida Tímea<br/><a href="tel:+36204993565">+36 20 499 3565</a></dd>
                  </div>
                  <div>
                    <dt>Telefon — Lovaglás, bértartás</dt>
                    <dd>Vida Sándor<br/><a href="tel:+36209516433">+36 20 951 6433</a></dd>
                  </div>
                  <div>
                    <dt>E-mail</dt>
                    <dd><a href="mailto:info@matildilovasmajor.hu">info@matildilovasmajor.hu</a></dd>
                  </div>
                  <div>
                    <dt>Megközelítés</dt>
                    <dd>M6-os autópályáról ~2 perc.<br/>Magyarország közepén — Bp, Pécs, Szeged felől hasonló távolság.</dd>
                  </div>
                </dl>
              </Reveal>

              <div style={{marginTop: 48}}>
                <div className="map">
                  <div className="map-pin">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>
                    </svg>
                    <span>Matildi Lovas Major</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              {!submitted ? (
                <form className="form" onSubmit={onSubmit}>
                  <h3 className="h3" style={{marginBottom: 24}}>Írj nekünk üzenetet</h3>
                  <div className="field">
                    <label>Név</label>
                    <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                  </div>
                  <div className="field">
                    <label>E-mail</label>
                    <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                  </div>
                  <div className="field">
                    <label>Miben segíthetünk</label>
                    <select value={form.topic} onChange={e => setForm({...form, topic: e.target.value})}>
                      <option value="coaching">Lóval asszisztált coaching</option>
                      <option value="mozgas">Mozgásfejlesztés gyermeknek</option>
                      <option value="bertartas">Bértartás / félrideg / részbértartás</option>
                      <option value="sport">Lovaglás, edzés, pályahasználat</option>
                      <option value="latogatas">Csak körbenéznék</option>
                      <option value="egyeb">Egyéb</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Üzenet</label>
                    <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} required />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{justifySelf: 'start', marginTop: 16}}>
                    Küldés <span className="arrow">→</span>
                  </button>
                </form>
              ) : (
                <div style={{padding: '64px 0'}}>
                  <div className="eyebrow" style={{marginBottom: 16}}>Köszönjük</div>
                  <h3 className="h2" style={{marginBottom: 24}}>Üzeneted <em>megérkezett</em>.</h3>
                  <p className="body-lg">Hamarosan jelentkezünk. Addig is — nyugalmas napot.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.AboutPage = AboutPage;
window.ContactPage = ContactPage;
