/* Ekstra spørsmål: skiltgrupper, varsellamper, blinklys, buss og parkering.
   Bygger på SKILT fra skilt-data.js. Hvert spørsmål har q (tekst), o (svar), a (riktig), n (forklaring), svg (bilde). */
(function(){
const K=window.SKILT;if(!K)return;
const {GROUPS,SIGNS,LAMPS,LAMPCOL,DIAG,byId,scene,car}=K;
const out=[];
/* fast «tilfeldig» utvalg, så spørsmålene er like hver gang */
function pick(arr,n,seed,not){let s=seed*9301+49297;const a=arr.filter(x=>x!==not);const r=[];
  while(r.length<n&&a.length){s=(s*9301+49297)%233280;r.push(a.splice(Math.floor(s/233280*a.length),1)[0])}return r}
const gname=k=>GROUPS.find(g=>g.k===k).n;

/* 1) Hva betyr skiltet? (alle skilt) */
SIGNS.forEach((s,i)=>{
  const same=SIGNS.filter(x=>x.g===s.g&&x.id!==s.id).map(x=>x.n);
  const other=SIGNS.filter(x=>x.g!==s.g).map(x=>x.n);
  let wrong=pick(same,3,i+7);if(wrong.length<3)wrong=wrong.concat(pick(other,3-wrong.length,i+3));
  const o=[s.n].concat(wrong);
  out.push({id:i<200?2000+i:5000+i-200,sett:5,cat:"Skilt og oppmerking",q:s.g==="fare"?"Hva varsler skiltet om?":s.g==="signal"?"Hva betyr dette lyset eller tegnet?":s.g==="under"?"Hva betyr underskiltet?":"Hva betyr skiltet?",o,a:0,i:[],svg:s.s,
    n:s.m+(s.x?" "+s.x.join(" "):""),x:s.dg&&DIAG[s.dg]?DIAG[s.dg]():""});
});
/* 2) Hvilken skiltgruppe? */
["sving-h","vikeplikt","forbikjoring","gangveg","motorveg","lading","tabell","u-tid","retningsmarkering","stans-forbudt","forkjorsveg","gangfelt"].forEach((id,i)=>{
  const s=byId(id);const o=[gname(s.g)].concat(pick(GROUPS.filter(g=>g.k!=="signal").map(g=>g.n),3,i+11,gname(s.g)));
  out.push({id:2200+i,sett:5,cat:"Skilt og oppmerking",q:"Hvilken skiltgruppe hører skiltet til?",o,a:0,i:[],svg:s.s,n:`${gname(s.g)}: ${GROUPS.find(g=>g.k===s.g).d}`});
});
/* 3) Form og farge per gruppe */
const SHAPEQ=[
 ["Hvordan ser et fareskilt vanligvis ut?",["Trekant med rød kant og hvit bunn","Blå sirkel med hvitt symbol","Rund med rød kant","Blå firkant"],"Fareskilt er trekanter med spissen opp, rød kant og hvit bunn."],
 ["Hvordan ser et påbudsskilt ut?",["Blå sirkel med hvitt symbol","Rund med rød kant","Trekant med rød kant","Hvitt rektangel"],"Påbudsskilt er blå og runde. De sier hva du må gjøre."],
 ["Hvordan ser et forbudsskilt vanligvis ut?",["Rund med rød kant","Blå sirkel","Blå firkant","Gul ruter"],"Forbudsskilt er oftest runde med rød kant. De sier hva du ikke har lov til."],
 ["Hva gjør et underskilt?",["Gir tilleggsinformasjon til skiltet over","Opphever skiltet over","Gjelder bare om natta","Er bare en anbefaling"],"Underskilt gir mer informasjon, som tid, avstand eller hvem skiltet gjelder for."],
 ["Hva kjennetegner opplysningsskilt?",["De er oftest blå firkanter","De er alltid runde","De er alltid gule","De har alltid rød kant"],"Opplysningsskilt er oftest blå og firkantede. De gir informasjon, for eksempel om motorveg eller gangfelt."],
 ["Hva betyr gul bunnfarge på et fareskilt, forbudsskilt eller opplysningsskilt?",["At skiltet er midlertidig","At det gjelder tettbygd strøk","At det er en anbefaling","At det gjelder privat veg"],"Gul bunn betyr midlertidig skilt, for eksempel ved vegarbeid. Det gjelder foran faste skilt. Unntak: på vegvisningsskilt er gul bunn helt vanlig."],
 ["Hvor mange skiltgrupper er det?",["Ni","Fem","Sju","Tolv"],"Fare-, vikeplikt- og forkjørs-, forbuds-, påbuds-, opplysnings-, service-, vegvisnings-, under- og markeringsskilt."],
 ["Hva betyr brun farge på et skilt?",["Turistmål og severdigheter","Midlertidig skilt","Privat veg","Forbud for tunge kjøretøy"],"Brune skilt viser turistmål: severdigheter, museer, utsiktspunkter, nasjonale turistveger og lignende."],
 ["Hva betyr en stiplet kant rundt et vegnummer?",["Vegen du er på, fører til den vegen","Vegen er midlertidig stengt","Vegen er under bygging","Vegen er en privat veg"],"Stiplet eller «takket» kant betyr «fører til». Grønt = riksveg eller europaveg, hvitt med svart kant = fylkesveg."],
 ["Hvilken farge har vegvisningsskilt på motorveg?",["Blå","Gul","Hvit","Brun"],"På motorveg og motortrafikkveg er vegvisning blå. På andre veger er den oftest gul, og lokale mål har hvit bunn."],
 ["Hva betyr skilt med teksten «Sone» øverst?",["Regelen gjelder i hele området, også i sidegatene, til sonen slutter","Regelen gjelder bare fram til neste kryss","Skiltet er bare en anbefaling","Regelen gjelder bare om natta"],"Soneskilt (fartsgrensesone, parkeringssone, gatetun osv.) gjelder i hele området til et skilt med grå striper opphever sonen."]];
SHAPEQ.forEach((x,i)=>out.push({id:2300+i,sett:5,cat:"Skilt og oppmerking",q:x[0],o:x[1],a:0,i:[],n:x[2]}));

/* 4) Varsellamper: hva betyr lampen? */
LAMPS.forEach((l,i)=>{
  const o=[l.n].concat(pick(LAMPS.map(x=>x.n),3,i+5,l.n));
  out.push({id:3000+i,sett:6,cat:"Varsellamper",q:"Hva betyr denne varsellampen?",o,a:0,i:[],svg:l.s,n:`${l.m} ${l.a}`});
});
/* 5) Hva gjør du når lampen lyser? */
const ACT=[
 ["olje","Hva bør du gjøre hvis denne lampen lyser mens du kjører?",["Stanse bilen og slå av motoren med en gang","Kjøre til nærmeste bensinstasjon og fylle olje","Stanse og vente til motoren er kald, så kjøre videre","Kjøre til nærmeste verksted"],"Rød oljelampe betyr for lavt oljetrykk. Motoren kan bli ødelagt på kort tid. Stans så snart det er trygt og slå av motoren."],
 ["temp","Denne lampen lyser rødt. Hva er riktig?",["Stans så snart det er trygt og la motoren kjøle seg ned","Kjør fortere så motoren får mer luft","Det betyr at det er kaldt ute","Fyll vann i kjølesystemet med en gang, mens motoren er varm"],"For høy motortemperatur. Ikke åpne kjølesystemet når motoren er varm – det kan sprute kokende væske."],
 ["brems","Denne lampen lyser selv om håndbrekket er av. Hva gjør du?",["Stanser og kjører ikke videre","Kjører forsiktig hjem","Bremser hardere enn vanlig","Ignorerer den, den slukker av seg selv"],"Rød bremselampe kan bety lite bremsevæske eller feil på bremsene. Ikke kjør videre."],
 ["abs","Hva skjer når denne lampen lyser?",["Bremsene virker, men hjulene kan låse seg ved hard bremsing","Bremsene virker ikke i det hele tatt","Bilen kan ikke styres","Du må stanse med en gang"],"Gul ABS-lampe: vanlige bremser virker, men ABS virker ikke. Hold større avstand og få bilen sjekket."],
 ["esp","Lampen blinker mens du kjører på vinterveg. Hva betyr det?",["Antiskrens jobber fordi det er glatt – senk farten","Det er feil på motoren","Dekkene har for lite luft","Du har glemt å slå av tåkelyset"],"Blinker ESP-lampen, hjelper systemet deg å holde bilen på vegen. Det er et tegn på at det er glatt."],
 ["batteri","Hva betyr det når denne lampen lyser mens du kjører?",["Batteriet lades ikke, og bilen kan stoppe","Batteriet er fulladet","Bilen er en elbil","Du har glemt lyset på"],"Ladelampa betyr at dynamoen ikke lader. Slå av unødvendig strøm og kjør korteste vei til verksted."]];
ACT.forEach((x,i)=>{const l=LAMPS.find(y=>y.id===x[0]);out.push({id:3100+i,sett:6,cat:"Varsellamper",q:x[1],o:x[2],a:0,i:[],svg:l.s,n:x[3]})});
[["Hva betyr det vanligvis når en varsellampe lyser rødt?",["Alvorlig feil – stans så snart det er trygt","At en funksjon er slått på","At det er kaldt ute","Ingenting viktig"],"Rød: alvorlig, stans. Gul/oransje: feil eller advarsel, få det sjekket. Grønn/blå: en funksjon er på."],
 ["Hva betyr det vanligvis når en varsellampe lyser gult eller oransje?",["Feil eller advarsel – du kan ofte kjøre, men få bilen sjekket","Du må stanse med en gang","Fjernlyset er på","Alt er i orden"],"Gul/oransje betyr at noe ikke virker som det skal. Kjør forsiktig og få det sjekket."],
 ["Hvilken farge har lampen for fjernlys?",["Blå","Grønn","Gul","Rød"],"Fjernlys er blått. Nærlys og blinklys er grønne."]].forEach((x,i)=>out.push({id:3200+i,sett:6,cat:"Varsellamper",q:x[0],o:x[1],a:0,i:[],n:x[2]}));

/* 6) Blinklys og tegngiving */
const road=(i)=>scene(`<rect x="0" y="40" width="320" height="100" fill="#4a5262"/><path d="M0 90h320" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/><path d="M0 40h320M0 140h320" stroke="#cfd6df" stroke-width="2"/>${i}`);
const blink=(x,y)=>`<g fill="#ffcc00"><circle cx="${x}" cy="${y}" r="4"/><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#ffcc00" stroke-width="2" opacity=".6"/></g>`;
const lane=road(`${car(70,116,1.6,"#e3262b")}${blink(96,104)}<path d="M100 116q50 0 70-26t70-26h40" fill="none" stroke="#fff" stroke-width="4"/><path d="M276 56l14 8-14 8z" fill="#fff"/>`);
const BL=[
 ["Når skal du gi tegn med blinklys før du skifter felt?",["I god tid før du starter feltskiftet","Samtidig som du begynner å svinge over","Etter at du er over i det nye feltet","Bare hvis det er biler bak deg"],"Gi tegn i god tid, så andre rekker å se det. En vanlig tommelfingerregel er omtrent 5–8 sekunder før.",lane],
 ["I hvilken situasjon skal du gi tegn med blinklys?",["Når du svinger i et kryss","Når du kjører rett fram i et kryss","Når du bremser","Når du kjører forbi en gående på fortauet"],"Du skal gi tegn når du svinger, skifter felt, kjører ut fra vegkanten, stanser ved vegkanten og ellers flytter deg vesentlig sideveis."],
 ["Du skal kjøre ut fra vegkanten der du har stått parkert. Hva er riktig?",["Gi tegn til venstre og slipp fram trafikken","Kjør ut uten tegn hvis du er rask","Gi tegn til høyre","Du har forkjørsrett når du har gitt tegn"],"Gi tegn, men husk at du har vikeplikt for trafikken på vegen når du kjører ut fra vegkanten."],
 ["Du skal stanse ved vegkanten. Skal du gi tegn?",["Ja, gi tegn til høyre i god tid","Nei, det trengs ikke","Bare i mørket","Bare på motorveg"],"Gi tegn til høyre når du skal stanse ute ved siden. Da vet trafikken bak hva du skal."],
 ["Når skal du blinke i en rundkjøring?",["Til høyre før avkjøringen du skal ta","Til venstre hele veien rundt","Aldri i rundkjøring","Bare når du kjører inn"],"Blink til høyre før du kjører ut av rundkjøringen. Skal du ta første avkjøring, blinker du til høyre allerede før du kjører inn. Ikke blink for tidlig, det kan forvirre dem som venter på å kjøre inn.",scene(`<circle cx="160" cy="90" r="80" fill="#4a5262"/><circle cx="160" cy="90" r="34" fill="#1e2430" stroke="#cfd6df" stroke-width="2"/><rect x="0" y="66" width="90" height="48" fill="#4a5262"/><rect x="230" y="66" width="90" height="48" fill="#4a5262"/>${car(110,140,1.3,"#e3262b")}${blink(128,132)}<path d="M128 142q40 10 70-10t40-40h70" fill="none" stroke="#fff" stroke-width="4"/>`)],
 ["Du har gitt tegn med blinklys. Får du da forkjørsrett?",["Nei, tegnet gir deg ingen rett","Ja, alle må vike for deg","Ja, hvis du har blinket i 3 sekunder","Bare i rundkjøring"],"Tegnet forteller hva du skal gjøre. Det fritar deg ikke fra vikeplikt."],
 ["Du har kjørt forbi en bil og skal tilbake i høyre felt. Hva er riktig?",["Gi tegn til høyre før du skifter tilbake","Skift tilbake uten tegn","Gi tegn til venstre","Bruk lydsignal"],"Feltskiftet tilbake er også et feltskifte. Gi tegn, og vent til du ser bilen du kjørte forbi i speilet."],
 ["Hva må du gjøre etter at du har svingt eller skiftet felt?",["Sjekke at blinklyset er slått av","Blinke en gang til","La blinklyset stå på","Gi lydsignal"],"Et blinklys som står på, kan lure andre til å tro at du skal svinge."]];
BL.push(
 ["Hvilke av disse situasjonene krever at du gir tegn med blinklys?",["Sving i kryss, feltskifte, ut fra vegkant, stans til siden, ut av rundkjøring og stor sideveis flytting","Bare sving i kryss","Bare feltskifte på motorveg","Bare når det er andre biler rundt deg"],"Seks situasjoner: sving i kryss, feltskifte, kjøre ut fra vegkanten, stanse ute ved siden, kjøre ut av rundkjøring og vesentlig sideveis plasseringsendring."],
 ["Du må flytte deg langt til venstre for å komme forbi en parkert bil. Skal du gi tegn?",["Ja, det er en vesentlig sideveis plasseringsendring","Nei, du skifter ikke felt","Bare hvis det er møtende trafikk","Nei, det er bare ved sving"],"Flytter du deg mye til siden, for eksempel rundt en parkert bil, skal du gi tegn så de bak deg skjønner hva du gjør."],
 ["Du skal svinge i et kryss og ser ingen andre trafikanter. Bør du gi tegn?",["Ja, det kan være noen du ikke har sett","Nei, det er ingen å gi tegn til","Bare om natta","Bare i tettbygd strøk"],"Gi tegn også når du ikke ser noen. Syklister, gående og biler i blindsonen kan lett bli oversett."],
 ["Når kan det være lurt å gi tegn litt senere enn vanlig?",["Når et tidlig tegn kan misforstås, for eksempel ut av rundkjøring eller rett etter et kryss du ikke skal svinge i","Aldri, tegnet skal alltid gis så tidlig som mulig","Når du har det travelt","Når det er mørkt"],"Gir du tegn for tidlig, kan andre tro at du skal svinge et annet sted. Gi tegnet tidlig nok, men ikke så tidlig at det forvirrer."],
 ["Hvor lenge før du svinger eller skifter felt bør du normalt gi tegn med blinklys?",["Omtrent 5–8 sekunder før","1 sekund før","Rett før rattet vris","Minst 30 sekunder før"],"Tegnet skal gis i god tid – normalt 5–8 sekunder før. Da rekker andre å se det og tilpasse seg."],
 ["Hvorfor er rundkjøring et unntak fra regelen om 5–8 sekunder?",["Du blinker til høyre først når du har passert avkjøringen før den du skal ta, så tiden blir kortere","Du skal aldri blinke i rundkjøring","Du skal blinke til venstre hele veien rundt","Du skal blinke enda lenger, minst 15 sekunder"],"Blinker du for tidlig ut av rundkjøringen, kan de som venter tro at du skal ut i avkjøringen foran dem. Blink til høyre når du har passert avkjøringen før din."],
 ["Hva viser bremselysene bak på bilen?",["At føreren bremser","At bilen skal svinge","At bilen står parkert","At føreren vil kjøre forbi"],"Bremselysene tennes automatisk når du bremser. Sammen med blinklyset viser de andre trafikanter hva du skal – bremselys at du senker farten, blinklys hvor du skal."]);
BL.forEach((x,i)=>out.push({id:4000+i,sett:7,cat:"Tegngiving og blinklys",q:x[0],o:x[1],a:0,i:[],n:x[2],svg:x[3]||"",x:DIAG.blink6()}));

/* 7) Buss og holdeplass */
const busScene=(lim)=>scene(`<rect x="0" y="40" width="320" height="110" fill="#4a5262"/><rect x="0" y="20" width="320" height="22" fill="#6b7280"/><path d="M0 96h320" stroke="#ffd21f" stroke-width="3" stroke-dasharray="16 12"/><rect x="120" y="44" width="110" height="30" rx="5" fill="#c62f3f"/><rect x="126" y="48" width="96" height="10" fill="#cde"/>${blink(116,66)}<path d="M116 70q-30 6-50 20h-30" fill="none" stroke="#ffd21f" stroke-width="3"/>${car(290,120,1.5,"#e3262b")}<g transform="translate(250 6)"><circle cx="14" cy="14" r="13" fill="#fff" stroke="#d63a2f" stroke-width="4"/><text x="14" y="19" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12">${lim}</text></g>`);
[["En buss gir tegn for å kjøre ut fra holdeplassen. Fartsgrensen er 50 km/t. Hvem har vikeplikt?",["Jeg har vikeplikt for bussen","Bussen har vikeplikt","Den som kommer først","Ingen har vikeplikt"],"Der fartsgrensen er 60 km/t eller lavere, skal du slippe ut buss som gir tegn for å kjøre ut fra holdeplass.",busScene(50)],
 ["En buss gir tegn for å kjøre ut fra holdeplassen. Fartsgrensen er 80 km/t. Hvem har vikeplikt?",["Bussen har vikeplikt","Jeg har vikeplikt","Jeg må alltid stoppe","Det er gjensidig vikeplikt"],"Over 60 km/t har bussen vikeplikt. Senk likevel farten: gående kan være skjult foran bussen.",busScene(80)],
 ["Hvilken regel gjelder for buss som blinker ut fra holdeplass?",["Jeg har vikeplikt hvis fartsgrensen er 60 km/t eller lavere","Jeg har alltid vikeplikt for buss i rute","Bussen har alltid vikeplikt","Det er gjensidig vikeplikt"],"60 km/t eller lavere: du slipper bussen ut. Over 60 km/t: bussen må vente."],
 ["Du kjører forbi en buss som står på holdeplass. Hva bør du gjøre?",["Senke farten, fordi gående kan komme fram foran bussen","Øke farten for å komme forbi raskt","Bruke lydsignal","Ingenting spesielt"],"Folk som har gått av bussen, kan krysse vegen rett foran den. Vær klar til å stoppe."]
].forEach((x,i)=>out.push({id:4100+i,sett:8,cat:"Vikeplikt og kryss",q:x[0],o:x[1],a:0,i:[],n:x[2],svg:x[3]||""}));

/* 8) Parkering og underskilt-piler */
const parkScene=(arrow)=>scene(`<rect x="0" y="40" width="320" height="100" fill="#4a5262"/><rect x="0" y="140" width="320" height="16" fill="#8a93a3"/><path d="M0 66h320" stroke="#ffd21f" stroke-width="3" stroke-dasharray="16 12"/>${car(80,118,1.6,"#9aa4b2")}<text x="80" y="102" text-anchor="middle" font-family="Arial" font-weight="700" font-size="16" fill="#fff">A</text>${car(250,118,1.6,"#e8ecf1")}<text x="250" y="102" text-anchor="middle" font-family="Arial" font-weight="700" font-size="16" fill="#fff">B</text><g transform="translate(160 132)"><path d="M10 -10v34" stroke="#9aa4b2" stroke-width="3"/><circle cx="10" cy="-24" r="13" fill="#1f5fa8" stroke="#d63a2f" stroke-width="5"/><path d="M1-33 19-15" stroke="#d63a2f" stroke-width="4"/><rect x="-1" y="-8" width="22" height="22" fill="#fff" stroke="#000"/><text x="10" y="10" text-anchor="middle" font-family="Arial" font-size="17" font-weight="700">${arrow}</text></g><path d="M300 24h-40" stroke="#fff" stroke-width="3"/><path d="M262 18l-12 6 12 6z" fill="#fff"/><text x="244" y="28" text-anchor="end" font-family="Arial" font-size="12" fill="#fff">Kjøreretning</text>`);

const P=[
 ["Hva betyr pil opp under et «parkering forbudt»-skilt?",["Forbudet gjelder fra skiltet og videre framover","Forbudet gjelder bare før skiltet","Forbudet gjelder på begge sider av vegen","Det er en anbefaling"],"Pil opp: gjelder etter skiltet i kjøreretningen. Pil ned: gjelder før skiltet. Dobbeltpil: gjelder både før og etter.",DIAG.parkarrows()],
 ["Hva betyr pil ned under et «parkering forbudt»-skilt?",["Forbudet gjelder på strekningen før skiltet","Forbudet gjelder etter skiltet","Forbudet gjelder bare om natta","Du må parkere med fronten ned"],"Pil ned betyr at forbudet gjelder fram til skiltet, altså strekningen du har kjørt før du kommer til det.",DIAG.parkarrows()],
 ["Hva betyr dobbeltpil (opp og ned) under et «parkering forbudt»-skilt?",["Forbudet gjelder både før og etter skiltet","Forbudet gjelder bare ved skiltet","Du kan parkere på begge sider","Det gjelder i begge kjøreretninger samtidig"],"Dobbeltpil: skiltet står midt i en strekning med forbud.",DIAG.parkarrows()],
 ["Hva er forskjellen på «stans forbudt» og «parkering forbudt»?",["Ved stans forbudt kan du ikke engang stanse for av- og påstigning","Det er ingen forskjell","Stans forbudt gjelder bare lastebiler","Parkering forbudt gjelder bare om natta"],"Parkering forbudt: kort stans for av- og påstigning eller lasting er lov. Stans forbudt: ingen stans i det hele tatt.",'<div style="display:flex;gap:16px;justify-content:center">'+byId("stans-forbudt").s.replace("<svg ","<svg width='90' ")+byId("parkering-forbudt").s.replace("<svg ","<svg width='90' ")+"</div>"],
 ["Du står i bilen med motoren i gang der det er parkering forbudt. Er det parkering?",["Ja, det er parkering også når du sitter i bilen","Nei, ikke så lenge motoren går","Nei, ikke så lenge du sitter i bilen","Bare hvis du står mer enn en time"],"Står bilen stille lenger enn det som trengs for av- og påstigning eller lasting, er det parkering."],
 ["På hvilken side av vegen skal du normalt parkere?",["På høyre side i kjøreretningen","På venstre side","Hvor som helst","Midt i vegen"],"Du skal parkere på høyre side i kjøreretningen. I enveiskjørt gate kan du også parkere på venstre side."],
 ["Hva betyr røde tall på et underskilt med tider?",["At skiltet gjelder på søn- og helligdager","At skiltet gjelder mandag–fredag","At det er forbudt å kjøre","At skiltet gjelder om natta"],"Svarte tall: mandag–fredag. Tall i parentes: lørdager. Røde tall: søn- og helligdager.",DIAG.time()],
 ["Hva betyr tall i parentes på et underskilt med tider?",["At skiltet gjelder på lørdager i det tidsrommet","At skiltet gjelder søndager","At tidene er anbefalte","At skiltet gjelder hele uka"],"Tall i parentes gjelder lørdager.",DIAG.time()]];
P.forEach((x,i)=>out.push({id:4200+i,sett:9,cat:"Parkering og stans",q:x[0],o:x[1],a:0,i:[],n:x[2],x:x[3]||""}));
out.push({id:4300,sett:9,cat:"Parkering og stans",q:"Kjøreretningen er mot venstre, og pila under skiltet peker ned. Hvilken bil står ulovlig parkert?",o:["Bare B","Bare A","A og B","Ingen"],a:0,i:[],svg:parkScene("↓"),
  n:"Du kjører mot venstre og kommer først til bil B, så til skiltet. Pil ned betyr at forbudet gjelder strekningen før skiltet – der B står. A står etter skiltet, og der er det lov."});
window.EXTRA=out;
})();
