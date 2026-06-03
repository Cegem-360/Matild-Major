// Pages: 4 services

function ServiceCoaching({ setPage }) {
  return (
    <div className="page-enter" data-screen-label="Service - Coaching">
      <Subhero
        crumb="Szolgáltatások / 01"
        title={<>Lóval asszisztált <em>coaching</em></>}
        lede="Önismereti és személyiségfejlesztő folyamat, amelyben a ló őszinte tükröt tart — itt és most, játszmák nélkül."
        photoSrc={window.__resources.girlTender}
        photoLabel="Coaching"
      />

      <section className="section">
        <div className="container">
          <div className="service-intro">
            <div className="intro-text">
              <p>A ló nem hazudik, nem ítélkezik, nem rágódik a múlton és nem aggódik a jövő miatt. Kizárólag a jelenben él és érzékenyen reagál a környezetében lévő energiákra, érzelmekre. A lovak érzékelik a bennünk lévő feszültséget, félelmeinket, belső működésünket, kapcsolati mintáinkat és reagálnak rá. A lóasszisztált coaching ezt a tiszta kommunikációt alkalmazza az önismereti folyamatban.</p>
              <p>A lóval való kapcsolódás és a 600–700 kg-os állattal végzett feladatok kézzelfogható, élményalapú tapasztalást adnak magunkról, működésünkről. Igazi felismeréseket élhetünk át, ami valódi változást indít el az életben.</p>
              <p>A természet közelsége, a lóval való kapcsolódás és együttlét oldja a szorongást és csökkenti a stresszhormonok szintjét. Ezt a jótékony hatást már számos tudományos kísérlet is alátámasztja. Csökken a pulzus és lecsendesedik az idegrendszer, mivel az ember és a ló szívritmusa, idegrendszere összehangolódik. A legelő csendje és a lovak jelenléte lelassít minket, meghalljuk saját gondolatainkat és megéljük érzéseinket.</p>
              <p>Saját önismereti utam során számos önsegítő, személyiségfejlesztő módszert tanultam, tapasztaltam és bátran mondhatom, hogy a lovas coaching egy valóban hatékony élményalapú módszer, ami igazi segítséget ad a változáshoz.</p>
              <p>Lovas coachként segítek a lovak reakcióit értelmezni és elfogadó, biztonságos teret létrehozni az őszinte beszélgetésekhez. A lovak tükrében tisztábban láthatod gyengeségeidet és erősségeidet.</p>
              <p>Értő figyelmemmel és személyreszabott coaching folyamattal kísérlek a saját felismeréseid felé és támogatlak önismereti utadon önsegítő technikákkal, módszerekkel.</p>
            </div>
            <div>
              <div className="infobox">
                <h4>A foglalkozás</h4>
                <dl>
                  <dt>Foglalkozás</dt>
                  <dd>Egyéni / pároknak</dd>
                  <dt>Időtartam</dt>
                  <dd>1,5 – 2 óra / alkalom</dd>
                  <dt>Folyamat</dt>
                  <dd>3 – 5 alkalom egy elakadásra, élethelyzetre</dd>
                  <dt>Díj</dt>
                  <dd>15 000 Ft / óra</dd>
                  <dt>Helyszín</dt>
                  <dd>Dunaföldvár, Matildi Lovas Major — legelő, pálya</dd>
                </dl>
              </div>
              <div className="notice">
                <strong>Fontos tudnivalók és szakmai keretek</strong>
                A lóval asszisztált coaching folyamathoz nem szükséges lovas tudás. A foglalkozás egy önismereti és fejlesztő, támogató szemléletű folyamat, amely nem minősül pszichoterápiának. Mentális betegségek, pszichés zavarok, súlyos lelki krízisek esetén nem helyettesíti az egészségügyi és mentálhigiénés szakellátást.
              </div>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <div className="quote-block">
            <blockquote>"A lovak <em>nem rágódnak a múlton, nem aggódnak a jövő miatt</em> — a jelenbe hoznak minket."</blockquote>
            <div className="quote-attr">Tóthné Dr. Vida Tímea</div>
          </div>
        </div>
      </Reveal>

      <Marquee items={[{label:"Önismeret"},{label:"Stresszkezelés"},{label:"Önbizalom"},{label:"Kommunikáció"},{label:"Határtartás"},{label:"Vezetői képességek"},{label:"Párkapcsolat"}]}/>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Miben segíthet a ló?</div>
            <h2 className="h2" style={{maxWidth:'20ch'}}>Élethelyzetek, elakadások, amelyekben a <em>ló mellett</em> tisztábban lát az ember.</h2>
          </Reveal>
          <ul className="bulletlist">
            <li>Önismeret, személyiségfejlődés</li>
            <li>Mentális egészség támogatása</li>
            <li>Stresszkezelés, szorongásoldás</li>
            <li>Konfliktuskezelés, határtartás</li>
            <li>Önbizalom, belső egyensúly</li>
            <li>Tiszta kommunikáció</li>
            <li>Vezetői képességek fejlesztése</li>
            <li>Párkapcsolati kommunikáció</li>
          </ul>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <div className="quote-block">
            <blockquote>"A legelő csendje és a lovak jelenléte <em>lelassít minket</em> — meghalljuk saját gondolatainkat."</blockquote>
            <div className="quote-attr">Tóthné Dr. Vida Tímea</div>
          </div>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">A coach</div>
            <h2 className="h2">Ki <em>kísér</em> a folyamatban?</h2>
          </Reveal>
          <TimeaBio/>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow" style={{textAlign:'center'}}>
          <Reveal>
            <h2 className="h1" style={{marginBottom: 32}}>Kezdjük el <em>együtt</em>.</h2>
            <button className="btn btn-primary" onClick={() => setPage("contact")}>
              Időpont kérés <span className="arrow">→</span>
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function ServiceMozgas({ setPage }) {
  return (
    <div className="page-enter" data-screen-label="Service - Mozgás">
      <Subhero
        crumb="Szolgáltatások / 02"
        title={<><em>Mozgásfejlesztés</em> lóháton gyerekeknek</>}
        lede="Komplex, játékos mozgásfejlesztés óvodás és kisiskolás korú gyerekeknek — a ló háta a legjobb mozgásfejlesztő »terem«."
        photoSrc={window.__resources.horsewomanHelmet}
        photoLabel="Mozgásfejlesztés"
      />

      <section className="section">
        <div className="container">
          <div className="service-intro">
            <div className="intro-text">
              <p>A ló lépés közben olyan háromdimenziós mozgást végez, amely egyszerre fel-le, előre-hátra és oldalirányú elmozdulást, impulzust közvetít a lovas teste felé percenként több mint 100-szor. Ez eleve fejlesztő, erősítő hatású a medence és a törzs izmaira. Javul a testtartás, az egyensúlyérzék és a mozgáskoordináció. Ezt egészítjük ki játékos, mozgás- és képességfejlesztő feladatokkal, dalokkal, mondókákkal. Számos eszköz — labdák, karikák, csipeszek, bóják, gyöngyök — használatával még színesebbek és érdekesebbek a foglalkozások.</p>
              <p>Gyerekek számára egy fejlesztő óra fárasztó kötelesség. Lovon ülve viszont elvarázsolódnak és észre sem veszik, hogy közben komplex, multiszenzoros fejlesztésen vesznek részt.</p>
              <p>A ló különös hatással van a gyerekekre: megnyitja őket, örömmel együttműködnek, közben figyelmük és felelősségtudatuk erősödik. A lovakkal való kapcsolat csökkenti a gyerekek szorongását, növeli önbizalmukat és javítja szociális készségeiket.</p>
              <p>A foglalkozások visszajelzést nyújtanak a gyermek aktuális fejlettségi szintjéről és alkalmasak iskolaelőkészítő folyamatként is.</p>
            </div>
            <div>
              <div className="infobox">
                <h4>A foglalkozás</h4>
                <dl>
                  <dt>Korosztály</dt>
                  <dd>Óvodás és kisiskolás kor</dd>
                  <dt>Foglalkozás</dt>
                  <dd>Egyéni, csoportos</dd>
                  <dt>Időtartam</dt>
                  <dd>35 perc / alkalom</dd>
                  <dt>Díjszabás</dt>
                  <dd>7 000 Ft / alkalom<br/>8 alkalmas bérlettel 6 500 Ft / alkalom<br/>Óvodás csoportoknak ár megegyezés szerint</dd>
                </dl>
              </div>
              <div className="notice">
                <strong>Fontos szakmai keret</strong>
                A lóháton végzett mozgásfejlesztő foglalkozások nem minősülnek terápiás eljárásnak, nem helyettesítik a gyógypedagógiai, fejlesztőpedagógiai és egyéb terápiás ellátásokat. Célja a mozgásfejlesztésen keresztül az idegrendszer érésének támogatása és a részképesség-zavarok csökkentése, fejlesztése — más terápiás szakellátással együttműködve, azokat nem helyettesítve, hanem támogatva a gyermek komplex fejlődését. Felelősségvállalási nyilatkozat kitöltése és kobak használata kötelező!
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop: 0}}>
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Mit fejleszt</div>
            <h2 className="h2" style={{maxWidth:'18ch'}}>A ló háta a legjobb <em>mozgásfejlesztő terem</em>.</h2>
          </Reveal>
          <ul className="bulletlist">
            <li>Nagymozgások és finommotorika</li>
            <li>Egyensúlyérzékelés, mozgáskoordináció</li>
            <li>Testkép, testfogalom</li>
            <li>Térérzékelés, téri tájékozódás</li>
            <li>Látási, hallási és tapintási észlelés</li>
            <li>Szem-kéz koordináció</li>
            <li>Szeriális észlelés</li>
            <li>Figyelem, emlékezet, gondolkodás</li>
            <li>Beszédkészség</li>
            <li>Felelősség és feladattudat</li>
            <li>Szorongásoldás, stresszoldás</li>
            <li>Szociális készség, önbizalom, szabálykövetés</li>
          </ul>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Pillanatok</div>
            <h2 className="h2">Játék és <em>fejlődés</em> a nyeregben.</h2>
          </Reveal>
          <div className="mozgas-gallery">
            <Photo src={window.__resources.mozgas1} alt="Kisgyermek pónin, karikás feladat" ratio="3/2"/>
            <Photo src={window.__resources.mozgas3} alt="Labdás feladat lóháton" ratio="3/2"/>
            <Photo src={window.__resources.mozgas2} alt="Kapcsolódás a lovakkal a legelőn" ratio="3/2"/>
          </div>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">A fejlesztő</div>
            <h2 className="h2">Ki <em>tartja</em> a foglalkozásokat?</h2>
          </Reveal>
          <TimeaBio/>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow" style={{textAlign:'center'}}>
          <Reveal>
            <h2 className="h1" style={{marginBottom: 32}}>Hozd el a <em>kicsit</em>.</h2>
            <button className="btn btn-primary" onClick={() => setPage("contact")}>
              Időpont kérés <span className="arrow">→</span>
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function ServiceBertartas({ setPage }) {
  return (
    <div className="page-enter" data-screen-label="Service - Bértartás">
      <Subhero
        crumb="Szolgáltatások / 03"
        title={<><em>Bértartás</em></>}
        lede="Egy hely, ahol a ló lóként élhet."
        photoSrc={window.__resources.horseBlackStable}
        photoLabel="Istálló"
      />

      <section className="section">
        <div className="container">
          <div className="service-intro">
            <div className="intro-text">
              <p>2 új istálló, 4 lovaspálya, hamarosan épülő fedeles pálya, tágas karámok és legelők, terep lehetőség — barátságos, családias környezetben.</p>
              <p>Nálunk a ló lóként élhet: nappal legelőn, beállóval, önitatóval és ad libitum szénával, éjszakára igény szerint boxos ellátással. Mindegy, hogy hobbiból tartod vagy versenyszinten dolgozol vele — a hozzáállás ugyanaz.</p>
            </div>
            <div>
              <div className="infobox">
                <h4>Bértartási formák</h4>
                <dl>
                  <dt>Bértartás</dt>
                  <dd>95 000 Ft / hó</dd>
                  <dt>Félrideg tartás</dt>
                  <dd>75 000 Ft / hó</dd>
                  <dt>Félbértartás</dt>
                  <dd>45 000 Ft / hó</dd>
                  <dt>Részbértartás</dt>
                  <dd>4 500 Ft / alkalom</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Infrastruktúra</div>
            <h2 className="h2">Istállóink és <em>pályáink</em>.</h2>
          </Reveal>

          <div className="infra-cols">
            <div className="infra-block">
              <h4 className="infra-h">Istállók</h4>
              <ul className="infra-list">
                <li>9 boxos istálló</li>
                <li>16 boxos istálló</li>
                <li>Nyerges helyiség</li>
                <li>Önitató</li>
                <li>Napi szalmás alomcsere</li>
                <li>Fűtött szociális helyiség</li>
              </ul>
            </div>
            <div className="infra-block">
              <h4 className="infra-h">Pályák</h4>
              <ul className="infra-list">
                <li>Homokos-textiles körkarám</li>
                <li>20 × 40 m homokos díjlovas pálya</li>
                <li>23 × 43 m homokos-textiles pálya</li>
                <li>35 × 60 m homokos ugrópálya akadályparkkal</li>
                <li><em>2026-ban épülő fedeles pálya</em></li>
              </ul>
            </div>
            <div className="infra-block">
              <h4 className="infra-h">Legelők</h4>
              <ul className="infra-list">
                <li>Tágas legelők beállókkal</li>
                <li>Önitatók</li>
                <li>Ad libitum széna</li>
                <li>Terep lehetőség</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Bértartási formák</div>
            <h2 className="h2">Válaszd a hozzád illő <em>formát</em>.</h2>
          </Reveal>
          <div className="tariff-grid">
            <div className="tariff-card">
              <h3 className="tariff-name">Bértartás</h3>
              <ul className="tariff-list">
                <li>Éjszakára boxos ellátás</li>
                <li>Szemestakarmány, kérésre tápok, kiegészítők</li>
                <li>Napi szalma alomcsere</li>
                <li>Nappal legelő beállóval, ad libitum szénával, önitatóval</li>
              </ul>
              <div className="tariff-price">95 000 Ft<span>/ hó</span></div>
            </div>
            <div className="tariff-card">
              <h3 className="tariff-name">Félrideg tartás</h3>
              <ul className="tariff-list">
                <li>Legelőn, beállóval</li>
                <li>Önitatóval</li>
                <li>Ad libitum szénával</li>
              </ul>
              <div className="tariff-price">75 000 Ft<span>/ hó</span></div>
            </div>
            <div className="tariff-card">
              <h3 className="tariff-name">Félbértartás</h3>
              <ul className="tariff-list">
                <li>Ha nincs saját lovad, bérelhetsz</li>
                <li>Heti 3 alkalom lovaglás</li>
                <li>Állatorvosi, körmölési / patkolási költség nincs</li>
              </ul>
              <div className="tariff-price">45 000 Ft<span>/ hó</span></div>
            </div>
            <div className="tariff-card">
              <h3 className="tariff-name">Részbértartás</h3>
              <ul className="tariff-list">
                <li>Ha bizonytalan, hányszor tudsz jönni lovagolni</li>
                <li>Bérelhetsz lovat alkalmanként is</li>
              </ul>
              <div className="tariff-price">4 500 Ft<span>/ alkalom</span></div>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="feature-row">
          <div className="feature-text moss">
            <div className="eyebrow" style={{marginBottom: 20, color:'rgba(250,246,238,0.7)'}}>Hamarosan</div>
            <h3 className="h2" style={{marginBottom: 24}}>2026-ban épülő <em>fedeles pálya</em>.</h3>
            <p className="body-lg">Egész éves edzés télen-nyáron — sár, fagy, hőség nem akadály többé.</p>
          </div>
          <Photo label="Fedeles pálya terv" fill/>
        </div>
      </Reveal>

      <Marquee items={[{label:"Két istálló"},{label:"Négy pálya"},{label:"Tágas legelők"},{label:"Beállók"},{label:"Önitató"},{label:"Ad libitum széna"},{label:"Terep lehetőség"}]}/>

      <section className="section">
        <div className="container-narrow" style={{textAlign:'center'}}>
          <Reveal>
            <h2 className="h1" style={{marginBottom: 32}}>Hozd el <em>megnézni</em>.</h2>
            <p className="lede" style={{marginBottom: 40, maxWidth:'40ch', margin:'0 auto 40px'}}>Egy személyes körbevezetés többet mond minden honlapnál.</p>
            <button className="btn btn-primary" onClick={() => setPage("contact")}>
              Időpont kérés <span className="arrow">→</span>
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function ServiceSport({ setPage }) {
  return (
    <div className="page-enter" data-screen-label="Service - Sport">
      <Subhero
        crumb="Szolgáltatások / 04"
        title={<><em>Lovaglás</em></>}
        lede="Akár hobby, akár versenyszinten lovagolsz — itt minden feltétel adott a kikapcsolódáshoz, sporthoz és fejlődéshez."
        photoSrc={window.__resources.girlRiderArena}
        photoLabel="Lovaglás"
      />

      <section className="section">
        <div className="container">
          <div className="service-intro">
            <div className="intro-text">
              <p>Akár hobby, akár versenyszinten lovagolsz, itt minden feltétel adott a kikapcsolódáshoz, sporthoz és fejlődéshez. 4 pálya, bérelhető lovak és tapasztalt edzők várnak Matild majorban.</p>
              <p>A major körül gyönyörű gyógynövény-ültetvények, halastó és erdők nyújtanak kiváló tereplovaglási lehetőséget. A Duna-part is gyakori úti cél a közelsége miatt, főleg a nyári melegben.</p>
            </div>
            <div>
              <div className="infobox">
                <h4>Pályáink</h4>
                <dl>
                  <dt>Körkarám</dt>
                  <dd>Homokos-textiles</dd>
                  <dt>Díjlovas pálya</dt>
                  <dd>20 × 40 m homokos</dd>
                  <dt>Négy évszakos pálya</dt>
                  <dd>23 × 43 m homokos-textiles</dd>
                  <dt>Ugratópálya</dt>
                  <dd>35 × 60 m, akadályparkkal</dd>
                  <dt>Fedeles pálya</dt>
                  <dd>2026-ban épül</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={[{label:"Hobby"},{label:"Verseny"},{label:"Bérelhető lovak"},{label:"Tapasztalt edzők"},{label:"Tereplovaglás"},{label:"Duna-part"},{label:"Akadálypark"}]}/>

      <section className="section">
        <div className="container-narrow" style={{textAlign:'center'}}>
          <Reveal>
            <h2 className="h1" style={{marginBottom: 32}}>Edzeni <em>jönnél</em>?</h2>
            <button className="btn btn-primary" onClick={() => setPage("contact")}>
              Egyeztetés <span className="arrow">→</span>
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

window.ServiceCoaching = ServiceCoaching;
window.ServiceMozgas = ServiceMozgas;
window.ServiceBertartas = ServiceBertartas;
window.ServiceSport = ServiceSport;
