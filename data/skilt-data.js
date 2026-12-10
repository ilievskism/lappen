/* Skilt, varsellamper og illustrasjoner. Alt er tegnet her som SVG. */
(function(){
const R="#d63a2f",B="#1f5fa8",Y="#f2c200",K="#111",W="#fff",G="#2fbf5b";
const S=(inner,vb)=>`<svg viewBox="${vb||"0 0 100 100"}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const mir=s=>`<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
const st=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c||K}" stroke-width="${w||6}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fi=(d,c)=>`<path d="${d}" fill="${c||K}"/>`;
/* former */
const tri=i=>S(`<path d="M50 8 94 86H6Z" fill="${W}" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>${i}`);
const inv=i=>S(`<path d="M6 12h88L50 92Z" fill="${W}" stroke="${R}" stroke-width="10" stroke-linejoin="round"/>${i||""}`);
const ring=(i,slash)=>S(`<circle cx="50" cy="50" r="41" fill="${W}" stroke="${R}" stroke-width="11"/>${i||""}${slash?`<path d="M23 23 77 77" stroke="${R}" stroke-width="9"/>`:""}`);
const blueC=i=>S(`<circle cx="50" cy="50" r="45" fill="${B}" stroke="${W}" stroke-width="3"/>${i}`);
const blueS=i=>S(`<rect x="5" y="5" width="90" height="90" rx="8" fill="${B}" stroke="${W}" stroke-width="3"/>${i}`);
const serv=i=>blueS(`<rect x="17" y="17" width="66" height="66" rx="6" fill="${W}"/>${i}`);
const plate=(i,bg)=>S(`<rect x="4" y="18" width="92" height="64" rx="5" fill="${bg||W}" stroke="${K}" stroke-width="3"/>${i}`);
const txt=(x,y,t,size,c,w)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="${size}" font-weight="${w||700}" fill="${c||K}">${t}</text>`;
/* symboler */
const car=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-14 4v-6l4-8h20l4 8v6z" fill="${c||K}"/><rect x="-14" y="2" width="28" height="7" rx="2" fill="${c||K}"/><circle cx="-8" cy="10" r="3.5" fill="${c||K}"/><circle cx="8" cy="10" r="3.5" fill="${c||K}"/></g>`;
const person=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s||1})" fill="none" stroke="${c||K}" stroke-width="4.5" stroke-linecap="round"><circle cx="0" cy="-16" r="4.5" fill="${c||K}" stroke="none"/><path d="M0-10 -2 4 4 18M-2 4-9 17M-1-7 7-1M-1-7-8-1"/></g>`;
const bike=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s||1})" fill="none" stroke="${c||K}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="-11" cy="6" r="8"/><circle cx="11" cy="6" r="8"/><path d="M-11 6-4-8H8L11 6M-4-8-6-13h-4M6-14 2 6"/></g>`;
const arrowUp=(x,y,h,c,w)=>`<path d="M${x} ${y+h}V${y+10}" stroke="${c}" stroke-width="${w||8}"/><path d="M${x-9} ${y+12} ${x} ${y} ${x+9} ${y+12}Z" fill="${c}"/>`;
const arrowDown=(x,y,h,c,w)=>`<path d="M${x} ${y}V${y+h-10}" stroke="${c}" stroke-width="${w||8}"/><path d="M${x-9} ${y+h-12} ${x} ${y+h} ${x+9} ${y+h-12}Z" fill="${c}"/>`;
const curveR=st("M42 80V64q0-12 12-12h3",7)+fi("M55 43l13 9-13 9z");
const curvesR=st("M40 80v-6q0-8 8-8h2q8 0 8-8v-6",6)+fi("M50 54l8-12 8 12z");
const narrowBoth=st("M38 82V68l6-9V44M62 82V68l-6-9V44",6);
const narrowR=st("M40 82V44M62 82V68l-8-9V44",6);
const slope=fi("M22 80h56L22 52z")+`<g transform="rotate(28 44 52)">${car(44,47,0.8)}</g>`;
const turnL=st("M58 78V54q0-10-10-10H38",8)+fi("M40 33 26 44l14 11z");
const uturn=st("M60 78V46q0-12-11-12T38 46v10",8)+fi("M29 54l9 14 9-14z");
const twoCars=(c1,c2)=>`<g transform="translate(34 50)"><path d="M-12 8v-10l4-8h16l4 8v10z" fill="${c1}"/><rect x="-10" y="-6" width="20" height="5" fill="${W}"/></g><g transform="translate(66 50)"><path d="M-12 8v-10l4-8h16l4 8v10z" fill="${c2}"/><rect x="-10" y="-6" width="20" height="5" fill="${W}"/></g>`;
const roundArrows=c=>`<g fill="none" stroke="${c}" stroke-width="7"><path d="M50 24a26 26 0 0 1 22 13"/><path d="M73 62a26 26 0 0 1-22 14"/><path d="M28 64a26 26 0 0 1 0-28"/></g><g fill="${c}"><path d="M78 28l-2 17-13-8z"/><path d="M40 84l6-16 9 11z"/><path d="M16 42l12-12 4 15z"/></g>`;

const GROUPS=[
 {k:"fare",n:"Fareskilt",d:"Varsler om farer, for eksempel en farlig sving eller elg i vegen.",f:"Trekant med rød kant og hvit bunn"},
 {k:"vike",n:"Vikeplikt- og forkjørsskilt",d:"Forteller hvem som har vikeplikt.",f:"Mange egne former: trekant på hodet, åttekant, gul ruter"},
 {k:"forbud",n:"Forbudsskilt",d:"Forteller hva du ikke har lov til, for eksempel innkjøring forbudt eller fartsgrense.",f:"Oftest rund med rød kant"},
 {k:"pabud",n:"Påbudsskilt",d:"Forteller hva du må gjøre, for eksempel påbudt kjøreretning.",f:"Blå sirkel med hvitt symbol"},
 {k:"opplys",n:"Opplysningsskilt",d:"Gir informasjon om trafikkforhold og regler, for eksempel at du kjører på motorveg.",f:"Oftest blå firkant"},
 {k:"service",n:"Serviceskilt",d:"Viser tjenester og tilbud, for eksempel toalett, lading eller overnatting.",f:"Blå firkant med hvitt felt og svart symbol"},
 {k:"veivis",n:"Vegvisningsskilt",d:"Viser stedsnavn, vegnummer, valg av kjørefelt og avstand.",f:"Tekst med navn og tall"},
 {k:"under",n:"Underskilt",d:"Gir tilleggsinformasjon til skiltet over, for eksempel tid, avstand eller hvem det gjelder for.",f:"Hvit rektangel under et annet skilt"},
 {k:"marker",n:"Markeringsskilt",d:"Markerer en sving eller en hindring på eller ved vegen.",f:"Striper eller piler"}];

const SIGNS=[
/* Fareskilt */
{id:"sving-h",g:"fare",n:"Farlig sving til høyre",s:tri(curveR),m:"Varsler en farlig sving til høyre.",x:["Senk farten før svingen, ikke i den.","Hold deg godt inn i eget felt."],dg:"curveR"},
{id:"sving-v",g:"fare",n:"Farlig sving til venstre",s:tri(mir(curveR)),m:"Varsler en farlig sving til venstre.",x:["Senk farten før svingen.","Ikke kutt svingen – møtende kan komme."],dg:"curveL"},
{id:"svinger-h",g:"fare",n:"Farlige svinger, den første til høyre",s:tri(curvesR),m:"Varsler flere farlige svinger etter hverandre. Den første går i pilens retning.",dg:"scurve"},
{id:"svinger-v",g:"fare",n:"Farlige svinger, den første til venstre",s:tri(mir(curvesR)),m:"Varsler flere farlige svinger etter hverandre. Den første går til venstre."},
{id:"smal-b",g:"fare",n:"Smalere veg (begge sider)",s:tri(narrowBoth),m:"Vegen blir smalere på begge sider.",x:["Se etter møtende. Den som har hindringen på sin side, bør vente."],dg:"narrow"},
{id:"smal-h",g:"fare",n:"Smalere veg (høyre side)",s:tri(narrowR),m:"Vegen blir smalere på høyre side.",dg:"narrow"},
{id:"smal-v",g:"fare",n:"Smalere veg (venstre side)",s:tri(mir(narrowR)),m:"Vegen blir smalere på venstre side.",dg:"narrow"},
{id:"bakke-ned",g:"fare",n:"Bratt bakke (nedover)",s:tri(slope),m:"Bratt nedoverbakke. Underskiltet kan vise helningen i prosent.",x:["Gir ned og bruk motorbremsen.","Hold god avstand – bremselengden blir lengre."],dg:"slope"},
{id:"bakke-opp",g:"fare",n:"Bratt bakke (oppover)",s:tri(mir(slope)),m:"Bratt oppoverbakke. Tenk på igangsetting i bakke.",dg:"slope"},
{id:"ujevn",g:"fare",n:"Ujevn veg",s:tri(st("M22 76q7-14 14 0t14 0t14 0t14 0",6)),m:"Vegen har hull, humper eller telehiv."},
{id:"fartshump-f",g:"fare",n:"Fartshump",s:tri(fi("M24 78q26-30 52 0z")),m:"Varsler fartshump. Kjør rolig over."},
{id:"glatt",g:"fare",n:"Glatt kjørebane",s:tri(car(50,52,1)+st("M40 66q-6 6 0 12M60 66q6 6 0 12",4)),m:"Vegen kan være glatt, for eksempel av is eller regn."},
{id:"sidevind",g:"fare",n:"Sidevind",s:tri(st("M30 80V42",4)+fi("M32 44l38 6v10l-38 6z")),m:"Sterk sidevind kan ta tak i bilen, særlig på bruer og åpne strekninger."},
{id:"ras",g:"fare",n:"Rasfare",s:tri(fi("M24 80V44l16 8 6 28z")+`<circle cx="57" cy="58" r="4"/><circle cx="65" cy="70" r="5"/><circle cx="53" cy="74" r="3"/>`),m:"Stein eller jord kan falle ned i vegen."},
{id:"vegarbeid",g:"fare",n:"Vegarbeid",s:tri(`<circle cx="44" cy="44" r="5"/>`+st("M44 50l-4 14 8 12M42 56l14 8",4.5)+fi("M54 78q8-12 18 0z")),m:"Vegarbeid lenger fram. Senk farten og følg den midlertidige skiltingen."},
{id:"kryss",g:"fare",n:"Farlig vegkryss",s:tri(st("M50 40v42M30 64h40",8)),m:"Varsler et kryss der du har vikeplikt for trafikk fra høyre (høyreregelen)."},
{id:"rundkj-f",g:"fare",n:"Rundkjøring",s:tri(`<g transform="translate(25 33) scale(.5)">${roundArrows(K)}</g>`),m:"Varsler rundkjøring lenger fram."},
{id:"lys-f",g:"fare",n:"Trafikklys",s:tri(`<rect x="42" y="38" width="16" height="40" rx="4" fill="${K}"/><circle cx="50" cy="47" r="4.5" fill="#e3262b"/><circle cx="50" cy="58" r="4.5" fill="${Y}"/><circle cx="50" cy="69" r="4.5" fill="${G}"/>`),m:"Varsler et lysregulert kryss eller gangfelt lenger fram."},
{id:"gangfelt-f",g:"fare",n:"Gangfelt",s:tri(person(50,62,1)),m:"Varsler gangfelt lenger fram."},
{id:"barn",g:"fare",n:"Barn",s:tri(person(42,60,.85)+person(60,64,.7)),m:"Barn ferdes ofte langs vegen, for eksempel ved skole eller lekeplass."},
{id:"syklende",g:"fare",n:"Syklende",s:tri(bike(50,64,.9)),m:"Syklende ferdes ofte langs eller krysser vegen."},
{id:"elg",g:"fare",n:"Elg",s:tri(fi("M34 70q0-12 14-12h12l6-8 4 2-3 8v10h-3v-6h-14v6h-3v-6h-6v6h-3z")+st("M62 50l-4-8M64 48l6-6M58 46l-6-4",3)),m:"Elg krysser ofte vegen her, særlig i skumring og mørke."},
{id:"plan-bom",g:"fare",n:"Planovergang med bom",s:tri(st("M28 58h44M28 68h44",5)+st("M32 52v26M50 52v26M68 52v26",4)),m:"Varsler planovergang med bom."},
{id:"plan-ubom",g:"fare",n:"Planovergang uten bom",s:tri(fi("M28 78V60h24l4-10h12v28z")+`<rect x="33" y="64" width="8" height="6" fill="${W}"/>`),m:"Varsler planovergang uten bom. Se og lytt etter tog."},
{id:"kryssmerke-1",g:"fare",n:"Kryssmerke for planovergang, ett spor",s:S(`<g transform="rotate(45 50 50)"><rect x="8" y="42" width="84" height="16" fill="${W}" stroke="${R}" stroke-width="4"/><rect x="42" y="8" width="16" height="84" fill="${W}" stroke="${R}" stroke-width="4"/></g>`),m:"Står ved selve planovergangen. Ett kryss betyr ett spor."},
{id:"kryssmerke-2",g:"fare",n:"Kryssmerke for planovergang, flere spor",s:S(`<g transform="translate(10 0) scale(.8)"><g transform="rotate(45 50 50)"><rect x="8" y="42" width="84" height="16" fill="${W}" stroke="${R}" stroke-width="4"/><rect x="42" y="8" width="16" height="84" fill="${W}" stroke="${R}" stroke-width="4"/></g></g><path d="M30 96 50 78 70 96" fill="none" stroke="${R}" stroke-width="14" stroke-linejoin="miter"/><path d="M30 96 50 78 70 96" fill="none" stroke="${W}" stroke-width="7" stroke-linejoin="miter"/>`),m:"Planovergang med flere spor. Et tog kan skjule et annet."},
{id:"ko",g:"fare",n:"Kø",s:tri(car(50,50,.7)+car(50,68,1)),m:"Det er ofte kø lenger fram. Vær klar til å bremse."},
{id:"motende",g:"fare",n:"Møtende trafikk",s:tri(arrowUp(58,40,38,K,6)+arrowDown(42,40,38,K,6)),m:"Vegen går over til trafikk i begge retninger, for eksempel etter en strekning med midtdeler."},
{id:"annen-fare",g:"fare",n:"Annen fare",s:tri(st("M50 42v20",8)+`<circle cx="50" cy="73" r="5"/>`),m:"Varsler en fare som ikke har eget skilt. Underskiltet forteller ofte hva det er."},
/* Vikeplikt og forkjørsskilt */
{id:"vikeplikt",g:"vike",n:"Vikeplikt",s:inv(),m:"Du har vikeplikt for all trafikk på vegen du kjører inn på.",x:["Ned i fart, se til begge sider.","Du trenger ikke stoppe hvis vegen er fri."]},
{id:"stopp",g:"vike",n:"Stopp",s:S(`<path d="M30 4h40l26 26v40L70 96H30L4 70V30Z" fill="${R}" stroke="${W}" stroke-width="4"/>${txt(50,60,"STOP",27,W,800)}`),m:"Full stopp ved stopplinja, og vikeplikt for kryssende trafikk.",x:["Stopp helt, også når vegen er tom.","Uten stopplinje stopper du der du ser inn i krysset."]},
{id:"forkjorsveg",g:"vike",n:"Forkjørsveg",s:S(`<path d="M50 4 96 50 50 96 4 50Z" fill="${W}" stroke="${K}" stroke-width="2"/><path d="M50 18 82 50 50 82 18 50Z" fill="${Y}" stroke="${K}" stroke-width="2"/>`),m:"Du kjører på forkjørsveg. Trafikk fra sidevegene har vikeplikt for deg.",x:["Gjelder til skiltet «Slutt på forkjørsveg».","Parkering er forbudt på forkjørsveg der fartsgrensen er over 50 km/t."]},
{id:"slutt-forkjorsveg",g:"vike",n:"Slutt på forkjørsveg",s:S(`<path d="M50 4 96 50 50 96 4 50Z" fill="${W}" stroke="${K}" stroke-width="2"/><path d="M50 18 82 50 50 82 18 50Z" fill="#bbb" stroke="${K}" stroke-width="2"/><path d="M30 62 62 30M36 68 68 36M42 74 74 42" stroke="${K}" stroke-width="4"/>`),m:"Forkjørsvegen slutter. Nå gjelder vanlige vikepliktregler igjen."},
{id:"forkjorskryss",g:"vike",n:"Forkjørskryss",s:tri(st("M50 40v42",9)+st("M32 64h36",4)),m:"Varsler et kryss der du har forkjørsrett. Trafikken fra sidevegene har vikeplikt."},
{id:"vike-motende",g:"vike",n:"Vikeplikt for møtende",s:ring(arrowDown(38,24,52,K,7)+arrowUp(62,24,52,R,7)),m:"Du (rød pil) har vikeplikt for møtende kjøretøy på en smal strekning."},
{id:"motende-vike",g:"vike",n:"Møtende har vikeplikt",s:blueS(arrowDown(38,20,60,R,7)+arrowUp(62,20,60,W,7)),m:"Møtende kjøretøy (rød pil) har vikeplikt for deg (hvit pil)."},
/* Forbudsskilt */
{id:"innkjoring",g:"forbud",n:"Innkjøring forbudt",s:S(`<circle cx="50" cy="50" r="45" fill="${R}" stroke="${W}" stroke-width="3"/><rect x="18" y="41" width="64" height="18" fill="${W}"/>`),m:"Du har ikke lov å kjøre inn her, for eksempel inn i en enveiskjørt gate fra feil side."},
{id:"forbudt-alle",g:"forbud",n:"Forbudt for alle kjøretøy",s:ring(),m:"Ingen kjøretøy har lov å kjøre her. Gående kan gå."},
{id:"forbudt-motorvogn",g:"forbud",n:"Forbudt for motorvogn",s:ring(car(50,38,1)+`<g transform="translate(50 64)"><circle cx="-10" cy="4" r="6" fill="none" stroke="${K}" stroke-width="3.5"/><circle cx="10" cy="4" r="6" fill="none" stroke="${K}" stroke-width="3.5"/><path d="M-10 4 0-6h8l2 10" fill="none" stroke="${K}" stroke-width="3.5"/></g>`,1),m:"Forbudt for alle motoriserte kjøretøy, som bil og motorsykkel."},
{id:"forbudt-gaende-sykkel",g:"forbud",n:"Forbudt for gående og syklende",s:ring(person(38,52,.8)+bike(62,56,.7),1),m:"Gående og syklende har ikke lov å bruke vegen, for eksempel en motorveg."},
{id:"forbudt-venstre",g:"forbud",n:"Forbudt å svinge til venstre",s:ring(turnL,1),m:"Forbudt å svinge til venstre i det første krysset etter skiltet."},
{id:"forbudt-hoyre",g:"forbud",n:"Forbudt å svinge til høyre",s:ring(mir(turnL),1),m:"Forbudt å svinge til høyre i det første krysset etter skiltet."},
{id:"forbudt-snu",g:"forbud",n:"Forbudt å snu",s:ring(uturn,1),m:"Du har ikke lov å snu (U-sving)."},
{id:"forbikjoring",g:"forbud",n:"Forbikjøring forbudt",s:ring(twoCars(R,K)),m:"Forbudt å kjøre forbi motorvogner med mer enn to hjul.",x:["Gjelder til skiltet som opphever forbudet."]},
{id:"slutt-forbikjoring",g:"forbud",n:"Slutt på forbikjøringsforbud",s:S(`<circle cx="50" cy="50" r="44" fill="${W}" stroke="#999" stroke-width="3"/>${twoCars("#aaa","#aaa")}<path d="M24 76 76 24M30 82 82 30M18 70 70 18" stroke="${K}" stroke-width="2.5"/>`),m:"Forbikjøringsforbudet er slutt."},
{id:"fartsgrense",g:"forbud",n:"Fartsgrense",s:ring(txt(50,63,"60",38)),m:"Høyeste tillatte fart. Gjelder til et nytt fartsgrenseskilt eller et skilt som opphever den."},
{id:"slutt-fartsgrense",g:"forbud",n:"Slutt på særskilt fartsgrense",s:S(`<circle cx="50" cy="50" r="44" fill="${W}" stroke="#999" stroke-width="3"/>${txt(50,63,"60",38,"#aaa")}<path d="M24 76 76 24M30 82 82 30M18 70 70 18" stroke="${K}" stroke-width="2.5"/>`),m:"Nå gjelder den generelle fartsgrensen igjen: 50 km/t i tettbygd strøk og 80 km/t utenfor."},
{id:"stans-forbudt",g:"forbud",n:"Stans forbudt",s:S(`<circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="11"/><path d="M24 24 76 76M76 24 24 76" stroke="${R}" stroke-width="9"/>`),m:"Du har ikke lov å stanse, heller ikke for å slippe av eller ta opp passasjerer."},
{id:"parkering-forbudt",g:"forbud",n:"Parkering forbudt",s:S(`<circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="11"/><path d="M24 24 76 76" stroke="${R}" stroke-width="9"/>`),m:"Du har ikke lov å parkere. Kort stans for av- og påstigning eller lasting er lov.",x:["Gjelder fra skiltet til nærmeste kryss, hvis ikke underskilt sier noe annet.","Det er parkering også om du sitter i bilen."],dg:"parkarrows"},
/* Påbudsskilt */
{id:"pabudt-retning",g:"pabud",n:"Påbudt kjøreretning",s:blueC(`<path d="M22 50h40" stroke="${W}" stroke-width="12"/><path d="M58 32 80 50 58 68Z" fill="${W}"/>`),m:"Du må kjøre i pilens retning."},
{id:"pabudt-felt",g:"pabud",n:"Påbudt kjørefelt (hold til høyre)",s:blueC(`<path d="M32 32 62 62" stroke="${W}" stroke-width="12"/><path d="M48 70h24V46Z" fill="${W}"/>`),m:"Du må holde til den siden pila viser, for eksempel forbi en trafikkøy."},
{id:"rundkj-p",g:"pabud",n:"Rundkjøring",s:blueC(roundArrows(W)),m:"Påbudt kjøreretning rundt rundkjøringen. Du har vikeplikt for dem som allerede er i rundkjøringen.",x:["Blink til høyre før avkjøringen du skal ta."]},
{id:"gangveg",g:"pabud",n:"Gangveg",s:blueC(person(50,56,1.3,W)),m:"Vegen er bare for gående."},
{id:"sykkelveg",g:"pabud",n:"Sykkelveg",s:blueC(bike(50,54,1.3,W)),m:"Vegen er for syklende. Gående kan bruke den hvis det ikke er fortau."},
{id:"gang-sykkel",g:"pabud",n:"Gang- og sykkelveg",s:blueC(person(35,54,1,W)+bike(64,56,.9,W)),m:"Vegen er for gående og syklende."},
/* Opplysningsskilt */
{id:"motorveg",g:"opplys",n:"Motorveg",s:blueS(fi("M26 88 44 16h5l-3 72zM74 88 56 16h-5l3 72z",W)+`<rect x="24" y="40" width="52" height="7" fill="${W}"/>`),m:"Du kjører inn på motorveg.",x:["Forbudt for gående, syklende og kjøretøy som ikke kan holde 40 km/t.","Forbudt å stanse, snu og rygge."]},
{id:"slutt-motorveg",g:"opplys",n:"Slutt på motorveg",s:blueS(fi("M26 88 44 16h5l-3 72zM74 88 56 16h-5l3 72z",W)+`<rect x="24" y="40" width="52" height="7" fill="${W}"/><path d="M12 88 88 12" stroke="${R}" stroke-width="8"/>`),m:"Motorvegen slutter. Nå gjelder vanlige regler igjen."},
{id:"motortrafikkveg",g:"opplys",n:"Motortrafikkveg",s:blueS(car(50,52,2,W)),m:"Veg bare for motorvogner som kan holde minst 40 km/t. Lignende regler som motorveg."},
{id:"gangfelt",g:"opplys",n:"Gangfelt",s:blueS(fi("M50 14 86 80H14Z",W)+person(51,58,1)),m:"Gangfelt. Du har vikeplikt for gående som er i eller på vei ut i gangfeltet.",x:["Parkering er forbudt i gangfeltet og nærmere enn 5 meter foran det."]},
{id:"envegs",g:"opplys",n:"Envegskjøring",s:blueS(arrowUp(50,18,66,W,14)),m:"Vegen er enveiskjørt i pilens retning."},
{id:"blindveg",g:"opplys",n:"Blindveg",s:blueS(`<rect x="42" y="38" width="16" height="48" fill="${W}"/><rect x="24" y="20" width="52" height="16" fill="${R}"/>`),m:"Vegen fører ikke videre for kjøretøy."},
{id:"parkering",g:"opplys",n:"Parkering",s:blueS(txt(50,76,"P",72,W,800)),m:"Parkering er tillatt. Underskilt kan begrense tid eller hvem det gjelder for."},
{id:"moteplass",g:"opplys",n:"Møteplass",s:blueS(txt(50,74,"M",64,W,800)),m:"Møteplass på smal veg. Brukes til å slippe forbi møtende.",x:["Det er forbudt å parkere på en møteplass."]},
{id:"gatetun",g:"opplys",n:"Gatetun",s:blueS(fi("M20 52 36 38l16 14v26H20z",W)+person(68,62,1,W)+person(56,70,.6,W)),m:"Gatetun: kjør i gangfart. Gående og lekende barn kan bruke hele gata.",x:["Parkering bare på merkede plasser."]},
{id:"gagate",g:"opplys",n:"Gågate",s:blueS(person(38,58,1.1,W)+person(62,58,1.1,W)),m:"Gågate: bare gående. Varelevering og kjøring til eiendommer kan være tillatt i gangfart."},
{id:"buss-holdeplass",g:"opplys",n:"Holdeplass for buss",s:blueS(`<rect x="18" y="34" width="64" height="30" rx="5" fill="${W}"/><rect x="24" y="40" width="10" height="10" fill="${B}"/><rect x="38" y="40" width="10" height="10" fill="${B}"/><rect x="52" y="40" width="10" height="10" fill="${B}"/><circle cx="32" cy="66" r="5" fill="${W}" stroke="${B}" stroke-width="2"/><circle cx="68" cy="66" r="5" fill="${W}" stroke="${B}" stroke-width="2"/>`),m:"Bussholdeplass. Parkering er forbudt nærmere enn 20 meter fra skiltet.",x:["Du kan stanse kort for av- og påstigning hvis du ikke hindrer bussen."]},
{id:"fartssone",g:"opplys",n:"Fartsgrensesone",s:S(`<rect x="8" y="6" width="84" height="88" rx="6" fill="${W}" stroke="${K}" stroke-width="2"/><circle cx="50" cy="40" r="24" fill="${W}" stroke="${R}" stroke-width="7"/>${txt(50,49,"30",24)}${txt(50,84,"SONE",18)}`),m:"Fartsgrensen gjelder i hele området, også i sidegatene, til sonen slutter."},
{id:"tunnel",g:"opplys",n:"Tunnel",s:blueS(fi("M14 86V52a36 36 0 0 1 72 0v34z",W)+fi("M28 86V56a22 22 0 0 1 44 0v30z",B)),m:"Tunnel. Ha lyset på og hold god avstand."},
{id:"fartshump-o",g:"opplys",n:"Fartshump (opplysning)",s:blueS(fi("M14 70h72v8H14z",W)+fi("M28 70q22-28 44 0z",W)),m:"Viser at det er en fartshump her."},
/* Serviceskilt */
{id:"bensin",g:"service",n:"Bensinstasjon",s:serv(`<rect x="34" y="30" width="22" height="42" rx="2" fill="${K}"/><rect x="38" y="35" width="14" height="10" fill="${W}"/>`+st("M56 40h6v22q0 6 6 4V38",3)),m:"Bensinstasjon eller drivstoff."},
{id:"lading",g:"service",n:"Ladestasjon for elbil",s:serv(fi("M54 24 36 54h12l-4 22 20-32H52z")),m:"Ladestasjon for elbil."},
{id:"wc",g:"service",n:"Toalett",s:serv(txt(50,62,"WC",30)),m:"Toalett."},
{id:"spisested",g:"service",n:"Spisested",s:serv(st("M38 26v48M32 26v14q0 6 6 6t6-6V26M62 74V26q-8 8-8 22h8",4)),m:"Kafé eller restaurant."},
{id:"overnatting",g:"service",n:"Overnatting",s:serv(fi("M24 70V36h6v20h46v14h-6v-6H30v6z")+`<circle cx="38" cy="50" r="5"/>`+fi("M46 48h30v8H46z")),m:"Hotell eller annen overnatting."},
{id:"nodtelefon",g:"service",n:"Nødtelefon",s:serv(txt(50,60,"SOS",22,R)),m:"Nødtelefon, for eksempel i en tunnel."},
{id:"info",g:"service",n:"Turistinformasjon",s:serv(txt(50,68,"i",48,K,800)),m:"Informasjon for reisende."},
/* Vegvisningsskilt */
{id:"tabell",g:"veivis",n:"Avstandstavle",s:S(`<rect x="2" y="22" width="96" height="56" rx="4" fill="${B}" stroke="${W}" stroke-width="2"/>${txt(9,44,"Oslo",12,W).replace('text-anchor="middle"','text-anchor="start"')}${txt(93,44,"38",12,W).replace('text-anchor="middle"','text-anchor="end"')}${txt(9,66,"Drammen",12,W).replace('text-anchor="middle"','text-anchor="start"')}${txt(93,66,"12",12,W).replace('text-anchor="middle"','text-anchor="end"')}`),m:"Viser stedsnavn og avstand i kilometer."},
{id:"evegnr",g:"veivis",n:"Vegnummer for europaveg",s:S(`<rect x="14" y="28" width="72" height="44" rx="5" fill="#1a7a3a" stroke="${W}" stroke-width="3"/>${txt(50,62,"E 6",30,W)}`),m:"Grønt skilt med E viser europaveg."},
{id:"felt-vis",g:"veivis",n:"Kjørefeltvisning",s:S(`<rect x="2" y="16" width="96" height="68" rx="4" fill="${B}" stroke="${W}" stroke-width="2"/><path d="M50 24v56" stroke="${W}" stroke-width="2" stroke-dasharray="6 5"/>${arrowUp(26,30,44,W,6)}<path d="M74 74V50q0-8-8-8h-4" stroke="${W}" stroke-width="6" fill="none"/><path d="M64 34 54 42l10 8z" fill="${W}"/>`),m:"Viser hvilket kjørefelt du skal velge for å komme dit du skal. Velg felt i god tid."},
{id:"omkjoring",g:"veivis",n:"Midlertidig omkjøring",s:S(`<rect x="4" y="24" width="92" height="52" rx="4" fill="${Y}" stroke="${K}" stroke-width="3"/>${txt(42,57,"Omkjøring",15)}<path d="M74 50h12" stroke="${K}" stroke-width="5"/><path d="M84 42 94 50 84 58z" fill="${K}"/>`),m:"Gul bunn betyr midlertidig skilt. Følg omkjøringen."},
/* Underskilt */
{id:"u-avstand",g:"under",n:"Avstand",s:plate(txt(50,62,"150 m",28)),m:"Hvor langt det er til det skiltet over varsler om."},
{id:"u-tid",g:"under",n:"Tidsangivelse",s:S(`<rect x="10" y="8" width="80" height="84" rx="4" fill="${W}" stroke="${K}" stroke-width="3"/>${txt(50,34,"08-17",20)}${txt(50,58,"(08-15)",20)}${txt(50,82,"18-20",20,R)}`),m:"Svarte tall: mandag–fredag. Tall i parentes: lørdager. Røde tall: søn- og helligdager.",dg:"time"},
{id:"u-pil-opp",g:"under",n:"Pil opp (gjelder etter skiltet)",s:plate(arrowUp(50,26,48,K,6)),m:"Skiltet gjelder fra skiltet og videre framover i kjøreretningen.",dg:"parkarrows"},
{id:"u-pil-ned",g:"under",n:"Pil ned (gjelder før skiltet)",s:plate(arrowDown(50,26,48,K,6)),m:"Skiltet gjelder på strekningen før skiltet, fram til skiltet.",dg:"parkarrows"},
{id:"u-pil-begge",g:"under",n:"Dobbeltpil (gjelder begge veier)",s:plate(`<path d="M50 36v28" stroke="${K}" stroke-width="6"/><path d="M41 38 50 26 59 38zM41 62 50 74 59 62z" fill="${K}"/>`),m:"Skiltet gjelder både før og etter skiltet.",dg:"parkarrows"},
{id:"u-unntak",g:"under",n:"Gjelder ikke",s:plate(txt(50,48,"Gjelder",16)+txt(50,68,"ikke buss",16)),m:"Unntak: skiltet over gjelder ikke for det som står."},
{id:"u-tidsbegrenset",g:"under",n:"Tillatt parkeringstid",s:plate(txt(50,62,"2 t",30)),m:"Du kan parkere i høyst så lang tid."},
{id:"u-avgift",g:"under",n:"Avgiftsparkering",s:plate(txt(50,60,"Avgift",22)),m:"Du må betale for å parkere."},
/* Markeringsskilt */
{id:"retningsmarkering",g:"marker",n:"Retningsmarkering",s:S(`<rect x="4" y="30" width="92" height="40" rx="4" fill="${K}"/><path d="M14 34h10l12 16-12 16H14l12-16zM42 34h10l12 16-12 16H42l12-16zM70 34h10l12 16-12 16H70l12-16z" fill="${Y}"/>`),m:"Viser hvilken vei vegen svinger, ofte i en krapp sving eller rundkjøring."},
{id:"hindermarkering",g:"marker",n:"Hindermarkering",s:S(`<clipPath id="hm"><rect x="30" y="6" width="40" height="88" rx="3"/></clipPath><g clip-path="url(#hm)"><rect x="30" y="6" width="40" height="88" fill="${Y}"/><path d="M20 30 80 -10M20 50 80 10M20 70 80 30M20 90 80 50M20 110 80 70M20 130 80 90" stroke="${K}" stroke-width="9"/></g>`),m:"Markerer en hindring i eller ved vegen, for eksempel en trafikkøy eller en bru."}
];

/* Varsellamper */
const lamp=(i)=>S(`<rect x="2" y="2" width="96" height="96" rx="16" fill="#0c0d10"/>${i}`);
const LAMPS=[
{id:"temp",c:"rod",n:"Motortemperatur",s:lamp(st("M50 22v34",6,R)+st("M50 26h8M50 34h6M50 42h8",3,R)+`<circle cx="50" cy="62" r="7" fill="${R}"/>`+st("M22 74q7-6 14 0t14 0t14 0t14 0",4,R)),m:"For høy temperatur på kjølevæsken.",a:"Stans så snart det er trygt og la motoren kjøle seg ned. Sjekk kjølevæsken når motoren er kald."},
{id:"olje",c:"rod",n:"Oljetrykk",s:lamp(st("M18 50h18l8-8h18l20-6-14 22H30z",4,R)+st("M44 42v-6h8",4,R)+`<path d="M84 54q3 6 0 8t-3-4z" fill="${R}"/>`),m:"For lite olje eller for lavt oljetrykk.",a:"Stans og slå av motoren med en gang. Kjører du videre, kan motoren bli ødelagt."},
{id:"batteri",c:"rod",n:"Lading / batteri",s:lamp(`<rect x="20" y="34" width="60" height="38" rx="3" fill="none" stroke="${R}" stroke-width="5"/>`+st("M30 34v-6M70 34v-6M30 52h10M62 48v10M57 53h10",4,R)),m:"Batteriet lades ikke.",a:"Bilen kan stoppe når batteriet er tomt. Slå av unødvendig strøm og kjør korteste vei til verksted."},
{id:"brems",c:"rod",n:"Bremsefeil",s:lamp(`<circle cx="50" cy="50" r="18" fill="none" stroke="${R}" stroke-width="5"/>`+st("M26 34q-8 16 0 32M74 34q8 16 0 32",5,R)+st("M50 40v12",6,R)+`<circle cx="50" cy="60" r="3.5" fill="${R}"/>`),m:"Feil på bremsesystemet, for eksempel lite bremsevæske. På noen biler betyr den også at håndbrekket er på.",a:"Sjekk at håndbrekket er av. Lyser lampen fortsatt, skal du stanse og ikke kjøre videre."},
{id:"handbrekk",c:"rod",n:"Parkeringsbrems",s:lamp(`<circle cx="50" cy="50" r="18" fill="none" stroke="${R}" stroke-width="5"/>`+st("M26 34q-8 16 0 32M74 34q8 16 0 32",5,R)+txt(50,59,"P",24,R)),m:"Parkeringsbremsen (håndbrekket) er på.",a:"Løs ut parkeringsbremsen før du kjører."},
{id:"airbag",c:"rod",n:"Kollisjonsputer",s:lamp(`<circle cx="40" cy="28" r="6" fill="${R}"/>`+st("M40 36v18h14l6 16M40 54l-6 16",5,R)+`<circle cx="66" cy="42" r="11" fill="${R}"/>`),m:"Feil på kollisjonsputene. De kan svikte i en ulykke.",a:"Få bilen sjekket på verksted så snart som mulig."},
{id:"belte",c:"rod",n:"Setebelte",s:lamp(`<circle cx="50" cy="24" r="7" fill="${R}"/>`+st("M42 34h16v30M42 34v30M38 64h24",5,R)+st("M40 36 60 58",4,R)),m:"Noen i bilen har ikke på seg setebelte.",a:"Alle skal bruke belte. Du har ansvar for passasjerer under 15 år."},
{id:"dor",c:"rod",n:"Dør åpen",s:lamp(`<rect x="36" y="20" width="28" height="60" rx="8" fill="none" stroke="${R}" stroke-width="5"/>`+st("M36 44 22 54M64 44 78 54",5,R)),m:"En dør, panseret eller bagasjelokket er ikke ordentlig lukket.",a:"Stans og lukk det som står åpent."},
{id:"abs",c:"gul",n:"ABS",s:lamp(`<circle cx="50" cy="50" r="20" fill="none" stroke="${Y}" stroke-width="5"/>`+st("M24 32q-8 18 0 36M76 32q8 18 0 36",5,Y)+txt(50,57,"ABS",17,Y)),m:"Feil på blokkeringsfrie bremser. Bremsene virker, men hjulene kan låse seg når du bremser hardt.",a:"Kjør forsiktig, hold større avstand og få bilen sjekket."},
{id:"esp",c:"gul",n:"ESP (antiskrens)",s:lamp(car(50,40,1.4,Y)+st("M30 66q-6 6 0 12M44 66q-6 6 0 12M56 66q6 6 0 12M70 66q6 6 0 12",3.5,Y)),m:"Blinker lampen, jobber antiskrens-systemet nå. Lyser den fast, er det feil på systemet.",a:"Blinker den: det er glatt, senk farten. Lyser den fast: kjør forsiktig og få den sjekket."},
{id:"motor",c:"gul",n:"Motorfeil",s:lamp(st("M22 44h8v-8h24v6h10l6-6h8v32h-8l-6-6H54v8H30v-8h-8z",4.5,Y)+st("M14 48v16M38 28h12",4.5,Y)),m:"Feil i motoren eller avgassystemet.",a:"Du kan som regel kjøre videre, men få bilen sjekket snart. Blinker lampen, skal du kjøre forsiktig og stanse så fort som mulig."},
{id:"dekktrykk",c:"gul",n:"Dekktrykk (TPMS)",s:lamp(st("M28 30q-10 20 0 40h44q10-20 0-40",5,Y)+st("M28 76h44",4,Y)+st("M50 38v18",6,Y)+`<circle cx="50" cy="64" r="3.5" fill="${Y}"/>`),m:"For lavt lufttrykk i ett eller flere dekk.",a:"Sjekk og fyll luft i dekkene så snart som mulig. Lavt trykk gir dårligere veggrep."},
{id:"drivstoff",c:"gul",n:"Lite drivstoff",s:lamp(`<rect x="32" y="28" width="24" height="46" rx="2" fill="none" stroke="${Y}" stroke-width="5"/><rect x="37" y="33" width="14" height="10" fill="${Y}"/>`+st("M56 40h6v22q0 6 6 4V36",4,Y)),m:"Det er lite drivstoff igjen på tanken.",a:"Fyll drivstoff snart."},
{id:"frost",c:"gul",n:"Fare for glatt føre",s:lamp(st("M50 20v60M24 35l52 30M24 65l52-30",5,Y)+st("M44 24l6 6 6-6M44 76l6-6 6 6",3,Y)),m:"Temperaturen ute er nær null. Det kan være glatt.",a:"Senk farten, hold større avstand og brems mykt."},
{id:"taakebak",c:"gul",n:"Tåkelys bak",s:lamp(st("M58 28q14 22 0 44H52V28z",5,Y)+st("M44 34H22M44 46H22M44 58H22M44 70H22",4,Y)+st("M30 30v44",3,Y)),m:"Tåkelyset bak er på.",a:"Bruk det bare ved svært dårlig sikt, ellers blender du bilene bak."},
{id:"fjernlys",c:"bla",n:"Fjernlys",s:lamp(st("M58 28q16 22 0 44H52V28z",5,"#3d8bff")+st("M44 34H22M44 46H22M44 58H22M44 70H22",5,"#3d8bff")),m:"Fjernlyset er på.",a:"Blend ned i god tid for møtende og når du kjører bak noen."},
{id:"naerlys",c:"gronn",n:"Nærlys",s:lamp(st("M58 28q16 22 0 44H52V28z",5,G)+st("M44 34 22 42M44 46 22 54M44 58 22 66M44 70 22 78",5,G)),m:"Nærlyset er på.",a:"I Norge skal du alltid kjøre med lys."},
{id:"blinklys",c:"gronn",n:"Blinklys",s:lamp(fi("M14 50 34 34v32z",G)+fi("M86 50 66 34v32z",G)+st("M34 50h8M58 50h8",8,G)),m:"Blinklyset er på (blinker i takt).",a:"Husk å slå det av etter manøveren hvis det ikke går av av seg selv."}
];
const LAMPCOL={rod:["Rød","#e3262b","Alvorlig feil – stans så snart det er trygt."],gul:["Gul/oransje","#f2a900","Feil eller advarsel – du kan ofte kjøre, men få bilen sjekket."],gronn:["Grønn","#2fbf5b","Informasjon – en funksjon er på."],bla:["Blå","#3d8bff","Fjernlyset er på."]};

/* Illustrasjoner (egne tegninger) */
const scene=i=>`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="320" height="180" rx="12" fill="#1e2430"/>${i}</svg>`;
const sign=(svg,x,y,w)=>`<g transform="translate(${x} ${y})"><path d="M${w/2} ${w*.9}v26" stroke="#9aa4b2" stroke-width="3"/>${svg.replace("<svg ",`<svg width="${w}" height="${w}" `)}</g>`;
const DIAG={
 curveR:()=>scene(`<path d="M120 180V110q0-50 50-50h150" fill="none" stroke="#4a5262" stroke-width="64"/><path d="M120 180V110q0-50 50-50h150" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="14 10"/>${sign(byId("sving-h").s,168,104,46)}`),
 curveL:()=>scene(`<g transform="matrix(-1 0 0 1 320 0)"><path d="M120 180V110q0-50 50-50h150" fill="none" stroke="#4a5262" stroke-width="64"/><path d="M120 180V110q0-50 50-50h150" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="14 10"/></g>${sign(byId("sving-v").s,106,104,46)}`),
 scurve:()=>scene(`<path d="M80 180v-40q0-40 40-40h80q40 0 40-40V0" fill="none" stroke="#4a5262" stroke-width="56"/><path d="M80 180v-40q0-40 40-40h80q40 0 40-40V0" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="14 10"/>${sign(byId("svinger-h").s,118,128,40)}`),
 narrow:()=>scene(`<path d="M90 180 110 100 130 60 140 0h40l10 60 20 40 20 80z" fill="#4a5262"/><path d="M160 180V0" stroke="${Y}" stroke-width="3" stroke-dasharray="14 10"/>${sign(byId("smal-b").s,240,96,46)}<text x="16" y="28" fill="#c9d1d8" font-family="Arial" font-size="13">Den som har hindringen på sin side, bør vente.</text>`),
 slope:()=>scene(`<path d="M0 60 320 150v30H0z" fill="#3a4150"/><path d="M0 60 320 150" stroke="#4a5262" stroke-width="18"/>${car(120,84,1.6,"#e3262b").replace('translate(120 84)','translate(120 84) rotate(16)')}<path d="M40 112h180M40 112l180 50" stroke="#fff" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="70" y="140" fill="#fff" font-family="Arial" font-weight="700" font-size="24">10 %</text>${sign(byId("bakke-ned").s,250,20,46)}<text x="16" y="28" fill="#c9d1d8" font-family="Arial" font-size="13">10 % = vegen faller 10 m per 100 m</text>`),
 parkarrows:()=>scene([["↕",40,0,180],["↓",145,90,180],["↑",250,0,90]].map(([a,x,y0,y1])=>`<rect x="${x-20}" y="0" width="60" height="180" fill="#4a5262"/><rect x="${x}" y="${y0}" width="40" height="${y1-y0}" fill="#a83232" opacity=".85"/><g transform="translate(${x+44} 76)"><circle cx="10" cy="0" r="10" fill="${B}" stroke="${R}" stroke-width="4"/><path d="M3-7 17 7" stroke="${R}" stroke-width="3"/><rect x="2" y="12" width="16" height="22" fill="#fff" stroke="#000"/><text x="10" y="29" text-anchor="middle" font-family="Arial" font-size="16" font-weight="700">${a}</text></g>`).join("")+`<text x="8" y="172" fill="#c9d1d8" font-family="Arial" font-size="11">Kjøreretning oppover. Rødt = forbudt å parkere.</text>`),
 time:()=>scene(`<rect x="20" y="20" width="110" height="140" rx="6" fill="#fff" stroke="#000" stroke-width="3"/><text x="75" y="64" text-anchor="middle" font-family="Arial" font-weight="700" font-size="26">08-17</text><text x="75" y="102" text-anchor="middle" font-family="Arial" font-weight="700" font-size="26">(08-15)</text><text x="75" y="140" text-anchor="middle" font-family="Arial" font-weight="700" font-size="26" fill="${R}">18-20</text><g font-family="Arial" font-size="14" fill="#fff"><text x="150" y="60">Mandag–fredag</text><text x="150" y="98">Lørdager</text><text x="150" y="136">Søn- og helligdager</text></g>`)
};

/* Seks situasjoner der du skal gi tegn (egen tegning) */
const topcar=(x,y,rot,side,col)=>`<g transform="translate(${x} ${y}) rotate(${rot||0})"><rect x="-8" y="-14" width="16" height="28" rx="4" fill="${col||"#e3262b"}"/><rect x="-6" y="-8" width="12" height="6" rx="1.5" fill="#1b1f27"/><rect x="-6" y="5" width="12" height="5" rx="1.5" fill="#1b1f27"/>${side?`<circle cx="${side==="h"?7:-7}" cy="-13" r="3.2" fill="#ffcc00"/><circle cx="${side==="h"?7:-7}" cy="13" r="3.2" fill="#ffcc00"/><circle cx="${side==="h"?7:-7}" cy="-13" r="7" fill="none" stroke="#ffcc00" stroke-width="1.5" opacity=".6"/>`:""}</g>`;
const arr=(d,end,rot)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-6-4 0 6 6-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(${end}) rotate(${rot})"/>`;
const panel=(x,y,label,inner)=>`<g transform="translate(${x} ${y})"><rect width="154" height="112" rx="8" fill="#2b3140"/><clipPath id="c${x}${y}"><rect width="154" height="112" rx="8"/></clipPath><g clip-path="url(#c${x}${y})">${inner}</g><rect x="6" y="6" width="${label.length*6.4+14}" height="20" rx="5" fill="#1b1f27" opacity=".9"/><text x="13" y="20" font-family="Arial" font-size="12" font-weight="700" fill="#ffd21f">${label}</text></g>`;
const roadV=(x,w,mid,col)=>`<rect x="${x}" y="0" width="${w}" height="112" fill="#4a5262"/>${mid?`<path d="M${x+w/2} 0v112" stroke="${col||"#ffd21f"}" stroke-width="2" stroke-dasharray="8 6"/>`:""}`;
DIAG.blink6=()=>`<svg viewBox="0 0 320 388" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="320" height="388" rx="12" fill="#1e2430"/>
<text x="160" y="22" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#fff">Gi tegn med blinklys – i god tid</text>
${panel(4,32,"Sving i kryss",roadV(60,44,true)+`<rect x="104" y="44" width="50" height="40" fill="#4a5262"/>`+topcar(93,90,0,"h")+arr("M93 74V66q0-6 6-6h40","139 60",-90))}
${panel(162,32,"Feltskifte",roadV(40,76,true,"#fff")+topcar(97,88,0,"v")+arr("M97 72q0-14-19-24t-19-26","59 20",180))}
${panel(4,150,"Ut fra vegkant",roadV(30,96,true)+topcar(112,88,0,"v")+arr("M112 74q0-14-18-22V24","94 22",180))}
${panel(162,150,"Stans til siden",roadV(30,96,true)+topcar(94,88,0,"h")+arr("M94 74q0-12 18-22V30","112 28",180))}
${panel(4,268,"Rundkjøring",`<circle cx="77" cy="62" r="46" fill="#4a5262"/><circle cx="77" cy="62" r="18" fill="#5d7a4a"/><rect x="118" y="46" width="40" height="32" fill="#4a5262"/>`+topcar(78,86,-70,"h")+arr("M94 80q22-8 26-22h24","144 58",-90))}
${panel(162,268,"Stor sideflytting",roadV(30,96,true)+topcar(104,44,0,"",`#9aa4b2`)+topcar(104,90,0,"v")+arr("M104 78q0-12-20-20V22","84 20",180))}
</svg>`;
function byId(id){return SIGNS.find(s=>s.id===id)}
window.SKILT={GROUPS,SIGNS,LAMPS,LAMPCOL,DIAG,byId,scene,sign,car};
})();
