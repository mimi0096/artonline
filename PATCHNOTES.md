# artonline – Patch notes

Svi unosi su iz iste sesije razvoja (21. novembar 2026). Ništa od ovoga nije još testirano u pregledniku, osim provjere sintakse JavaScripta (vidi `HANDOVER.md`, odjeljak 9).

---

## v1.16.0 – Kartice na profilu

### Novo
- Profil ima dvije kartice: **Objave** i **Flipix**. Klik na Flipix u profilu otvara ga.
- Prazna kartica piše “Ovdje još nema ničega...”, a na svom profilu ima i dugme za novu objavu ili Flipix.

### Izmijenjeni fajlovi
`app.js`, `style.css`

---

## v1.17.0 – Dijeljenje

### Novo
- Objave sada imaju dugme **Podijeli** i svoj link.
- Uz link ide poruka “Pogledaj objavu / Flipix korisnika …!”.
- Korisničko ime na Flipixu ima tamnu podlogu pa se vidi i na bijeloj animaciji.

### Izmijenjeni fajlovi
`app.js`, `style.css`

---

## v1.13.0 – VIP okviri

### Novo
- 10 okvira za profilnu sliku (5 mirnih, 5 animiranih), samo za VIP. Biraju se u “Uredi profil”.

### Napomena
- Pokreni `update_v21.sql`.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v21.sql`

---

## v1.15.0 – Flipix

### Novo
- Nova kartica **Flipix**: pixel animacije od 5 sekundi (2–20 kadrova, 24×24), sa sviđanjima, komentarima i dijeljenjem linka.

### Napomena
- Pokreni `update_v23.sql` i postavi novi `index.html`, `app.js` i `style.css`.

### Izmijenjeni fajlovi
`index.html`, `app.js`, `style.css`, `update_v23.sql`

---

## v1.14.0 – VIP boost

### Novo
- Početna sada prikazuje crteže svih korisnika, ne samo onih koje pratiš.
- VIP može boostovati svoj crtež na 24 sata (jedan aktivan boost). Boostovani crteži idu bliže vrhu feeda (najviše 3 po feedu).

### Napomena
- Pokreni `update_v22.sql`.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v22.sql`

---

## v1.12.1 – Pix ocjenjuje crtež

### Promjena
- U igri “Nacrtaj za 60 sekundi” zvjezdice sada daje Pix, prema popunjenosti, bojama i detaljima. Ne prepoznaje šta je nacrtano.

### Izmijenjeni fajlovi
`app.js`

---

## v1.12.0 – Obavijesti u grupi

### Novo
- U chatu grupe piše kad neko napusti grupu, bude izbačen ili dobije admina.
- Dodavanje prijatelja u grupu je sada iza dugmeta **+**.

### Napomena
- Pokreni `update_v20.sql`.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v20.sql`

---

## v1.11.0 – Slike i admini grupa

### Novo
- Admin može postaviti ili ukloniti sliku grupe.
- Onaj ko napravi grupu je admin. Admin može drugima dati admina i izbaciti članove koji nisu admini.
- Ako zadnji admin napusti grupu, admin postaje neko od preostalih.

### Napomena
- Pokreni `update_v19.sql` **prije** postavljanja novog `app.js`.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v19.sql`

---

## v1.10.1 – Brisanje razgovora

### Ispravka
- “Obriši razgovor” više ne pretvara osobu u “?” kod sagovornika: razgovor se sakriva samo kod onoga ko ga briše.

### Napomena
- Pokreni `update_v18.sql` **prije** postavljanja novog `app.js`.

### Izmijenjeni fajlovi
`app.js`, `update_v18.sql`

---

## v1.10.0 – Zakačene objave

### Novo
- Na svom crtežu dugme **Zakači** / **Otkači** (najviše 3).
- Zakačeni crteži su prvi na profilu i imaju oznaku 📌.

### Napomena
- Pokreni `update_v17.sql` **prije** postavljanja novog `app.js`.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v17.sql`

---

## v1.9.0 – Zahtjevi za poruke

### Novo
- Na tuđem profilu dugme **Poruka**. Ako niste prijatelji, poruka stiže kao zahtjev.
- U Porukama, pored naslova, dugme **Zahtjevi**: otvoriš, pa **Prihvati** ili **Obriši**.
- U Postavkama **Zahtjevi za poruke**: Svi (zadano), Zajednički prijatelji (imate bar jednog), Niko.
- Dok zahtjev nije prihvaćen može se slati samo tekst.

### Napomena
- Pokreni `update_v16.sql` **prije** postavljanja novog `app.js`.
- Nije testirano u pregledniku ni na bazi; provjerena je samo sintaksa JavaScripta.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v16.sql`

---

## v1.8.2 – Glađe animacije

### Novo
- Glatkije prelazi pri promjeni ekrana (blagi fade), otvaranju padajućih djelova (komentari, uređivanje, ikone, baneri) i prozora (modal se pojavljuje sa lagnim "pop" efektom).
- Dugmad, kartice, ikone u navigaciji i boje imaju mekane prelaze i osjećaj pritiska (lagano smanjenje pri kliku).
- Obavještenje (toast) sada klizi nagore dok se pojavljuje.
- Prekidači i polja za unos imaju bolje usklađene prelaze.
- Poštuje se postavka "smanji animacije" na uređaju (sve novo se tada gasi).

### Izmijenjeni fajlovi
`style.css` (samo dodato na kraj; ništa postojeće nije mijenjano, `app.js` i `index.html` netaknuti)

---

## v1.8.1 – Font sa č, ć, đ, š, ž

### Ispravka
- Fredoka (v1.8.0) zapravo nema slova **č, ć, đ** (ima samo š i ž), pa su se ta slova crtala drugim, ružnim fontom. Provjereno u samim fajlovima fonta.
- Novi font za cijeli sajt: **Quicksand** (zaobljen, mekan, lijep). Provjereno da ima sva slova: č ć đ š ž i velika Č Ć Đ Š Ž. Silkscreen ostaje samo za logo.
- Browser sam učitava samo potrebne dijelove fonta, pa je prostor i brzina isti kao prije.

### Izmijenjeni fajlovi
`index.html`, `style.css`

---

## v1.8.0 – Novi font i profil u kutiji

### Novo
- Novi font: **Fredoka** (zaobljen, razigran, podržava č, ć, đ, š, ž). Silkscreen ostaje samo za logo.
- Profil je sada u **kutiji** (kartica sa okvirom i zaobljenim uglovima) koja se jasno odvaja od pozadine. Banner je unutar kutije i **utapa se u boju kutije** (a ne u pozadinu stranice). Isto radi sa sezonama, tamnim modom i bez banera.
- Avatar ima obrub u boji kutije, pa se čisto odvaja od banera.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `index.html`

---

## v1.7.2 – Engleski kao zadani jezik

- Aplikacija se sada prvi put otvara na **engleskom**. Ko želi, u Postavkama > Jezik izabere **Crnogorski**; izbor se pamti. Korisnici koji su već izabrali jezik zadržavaju svoj izbor.

### Izmijenjeni fajlovi
`app.js`, `index.html`

---

## v1.7.1 – Izbor jezika

- U Postavkama red **Jezik** sada ima dvije opcije, **Crnogorski** i **English** (izabrana je istaknuta), umjesto jednog dugmeta koje samo prebacuje.

### Izmijenjeni fajlovi
`app.js`, `style.css`

---

## v1.7.0 – Veliki tekst i prekidač za muziku

### Novo
- U **Postavkama** novi red **Veliki tekst** sa prekidačem: povećava slova u cijeloj aplikaciji za oko 20% (za one koji slabije vide sitna slova). Logo, ikone, dugmad u zaglavlju i UNO karte ostaju iste veličine da se ništa ne razjuri.
- **Muzika** je sada prekidač (uključeno/isključeno) umjesto dugmeta. Radi isto kao prije (isti ključ u pregledniku).
- Oba izbora se pamte; veliki tekst se primjenjuje odmah pri učitavanju stranice (`index.html` ima jedan red više), bez bljeska sitnog teksta.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `index.html`

---

## v1.5.0 – VIP

### Novo
- Novi tag **VIP 😎** sa zlatnim gradijentom (blago se presijava). Vidi se uz ime svuda gdje i ostali tagovi.
- **Vlasnik (owner) je uvijek VIP**: automatski ima tag VIP 😎 i pristup VIP igrama, bez ikakve izmjene u bazi.
- **Samo vlasnik** daje i skida stalni VIP drugima: u Moderaciji, uz svakog korisnika, dugme “Daj VIP” / “Ukloni VIP”.
- Pobjednik dana u **Daily Draw-u** (1. mjesto) automatski dobija VIP na **24 sata** čim vlasnik proglasi pobjednika. Ako se pobjednik promijeni ili mu se crtež ukloni, dnevni VIP se skida. Stalni VIP se time ne dira.
- Tri nove umjetničke igre u Igricama, samo za VIP:
  - **Mješač boja**: RGB klizačima pogodi ciljnu boju, 5 rundi.
  - **Pamti crtež**: zapamti raspored boja, pa ga oboji iz glave, 5 rundi (mreža raste od 3×3 do 5×5).
  - **Nijanse po redu**: poredaj pločice od najtamnije do najsvjetlije, što manje poteza.
- Korisnik koji nije VIP i klikne VIP igru vidi prozor: “VIP is currently only available to specific users that the owner chose. Sorry! :(”, a ispod sitnim slovima: “Daily Draw 1st place winners get VIP for a day!”.

- Na vlastitom profilu padajući izbornik za prebacivanje naloga je sada na samom vrhu profila, iznad bannera, imena i opisa.

### Štednja prostora
- Jedna logička kolona i jedna vremenska oznaka u tabeli profila, bez novih tabela. Igre su čist kod u pregledniku (rezultati u `localStorage`, kao i ostale igre).

### Napomena
- Zahtijeva `update_v14.sql` (jednom u SQL Editoru, poslije v4, v11 i v13). Zamjenjuje funkcije `dd_pick` i `dd_remove` iz v11.
- VIP igre su zaključane u aplikaciji (klijent); kako su sve solo i bez baze, nema podataka koje bi trebalo štititi na serveru.
- Provjereno u pregledniku bez servera: sve tri igre prolaze do kraja, a prozor i zaključavanje rade. Nije provjereno sa pravom bazom.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v14.sql`

---

## v1.4.0 – Daily Draw

### Novo
- U Igricama nova igra **Dnevni crtež (Daily Draw)**. Pix svaki dan zada istu temu svima (mijenja se u ponoć UTC), a ti nacrtaš crtež 24×24 u 16 boja.
- Svako može igrati **samo jednom dnevno**; dugme “Igraj” se zaključa čim pošalješ crtež (provjerava i baza).
- Dugme **Rang lista** prvo učitava “Svi”; na vrhu su dugmad **Svi** i **Prijatelji** (prijatelji = obostrano praćenje, uključujući tebe). Najviše pobjeda je prvo mjesto, jednak broj pobjeda dijeli mjesto.
- Admini i vlasnik imaju dodatno dugme **Pregled crteža** (zadnjih 7 dana): mogu **ukloniti** neprimjeren crtež; samo vlasnik može **proglasiti pobjednika** dana (može se promijeniti, brojač se ispravlja). Ako se ukloni crtež pobjednika, pobjeda se poništava.
- Crteže vide samo autor, admini i vlasnik.

### Štednja prostora
- Crtež je 576 znakova; crteži se sami brišu poslije 7 dana. Pobjede su jedan sitan red po igraču. Teme su u kodu (bez baze).
- Zahtijeva `update_v11.sql` (jednom u SQL Editoru, poslije v10).

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v11.sql`

---

## v1.3.0 – Pixel banneri

### Novo
- U “Uredi profil” > Banner, pored izbora fajla, novo dugme **“Vidi sve bannere”** otvara 10 gotovih pixel banera (zalazak sunca, noćno nebo, more, šuma, trešnjin cvijet, grad, pustinja, svemir, duga, planine). Klikom se bira; “Sačuvaj profil” ga postavlja.
- Banner se vidi na vrhu profila (i tvog i tuđeg), oštro, bez zamućenja. “Ukloni banner” sada stvarno uklanja banner: profil bez banera ne prikazuje nikakav prostor ni zadani prelaz boja (u bazi ostaje prazno).

- Banner je sada kao na TikToku: ide iza avatara i imena i postepeno se utapa u pozadinu stranice.

### Štednja prostora
- U bazi se čuva samo tekst `pxb:N` (5 bajtova). Slike se crtaju iz koda (oko 5 KB ukupno), bez fajlova u pohrani.
- Kad zamijeniš otpremljeni banner gotovim, stara slika se briše iz pohrane (kao i prije).

### Napomena
- Zahtijeva `update_v10.sql` (jednom u SQL Editoru, poslije v9). Bez njega baza odbija gotove bannere.
- Nije testirano u pregledniku; jedino je provjerena sintaksa JavaScripta i izgled banera.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v10.sql`

---

## v1.2.0 – Banner profila

### Novo
- U “Uredi profil” nova sekcija **Banner profila**: izabereš sliku, vidiš pregled i sačuvaš. “Ukloni banner” vraća zadani prelaz boja.
- Banner se vidi na vrhu svakog profila (i tvog i tuđeg), iznad avatara.
- Slika se sama isječe na odnos 3:1 i jako smanji.

### Štednja prostora
- Banner je 480×160 px i smanjuje se sve dok ne stane u oko **20 KB** (ranije bi 720×240 imao 30–60 KB).
- Kad promijeniš ili ukloniš banner, stara slika se briše iz pohrane. Isto vrijedi za sliku u komentaru kad obrišeš komentar.
- Avatar (otpremljena slika) je sada 96×96 px (ranije 128), a slike u komentarima najviše 320 px (ranije 360), uz jaču kompresiju.
- Brisanje naloga već briše sve slike iz korisnikovog foldera, pa se banner briše zajedno s njim.
- `update_v9.sql` dodatno ograničava svaku sliku u pohrani na 100 KB.

### Sigurnost
- Baza prihvata samo `https://` adrese za banner, a aplikacija ga prikazuje kao običnu sliku.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v9.sql`

---

## v1.1.0 – Pixel ikone za profil

### Novo
- U “Uredi profil” novo dugme “Vidi sve ikone” otvara 16 pixel ikona (mačka, pas, žaba, medvjed, pingvin, duh, robot, vanzemaljac, srce, zvijezda, gljiva, cvijet, mjesec, riba, dijamant, smajli). Klikom se bira ikona; “Sačuvaj” je postavlja kao profilnu sliku.
- Ikona se vidi svuda gdje i profilna slika (feed, komentari, poruke, pretraga).

### Štednja prostora
- U bazi se čuva samo tekst `px:N` (3–4 bajta). Slike ikona se crtaju iz podataka u kodu (oko 2 KB ukupno), bez fajlova.
- Kad zamijeniš otpremljenu sliku ikonom (ili drugom slikom, ili je ukloniš), stara slika se briše iz pohrane (zahtijeva `update_v6.sql`).

### Izmijenjeni fajlovi
`app.js`, `style.css`

---

## v1.0.0 – Upozorenja

### Novo
- Owner i admini mogu poslati upozorenje korisniku: naslov (do 40 znakova) i opis (do 300). Dugme “Upozori” je uz dugme “Tag” u panelu za moderaciju.
- Korisnik vidi upozorenje kao iskačući prozor kad otvori aplikaciju (ili u roku od minut). Prozor se zatvara samo dugmetom “Razumijem”.
- Zatvoreno upozorenje ostaje u obavještenjima (⚠️) da se može ponovo pročitati.
- Pravila: vlasnika i sebe nije moguće upozoriti; admina može upozoriti samo vlasnik.
- Zahtijeva `update_v8.sql` (jednom u SQL Editoru, poslije v4).

### Štednja prostora
- Upozorenja starija od 90 dana brišu se sama pri slanju novog; brišu se i zajedno sa nalogom.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v8.sql`

---

## v0.9.1 – Ravna dugmad u običnoj temi

- Kad nije izabrana sezona, velika dugmad (“Objavi”, “Make a post!” i slična) više nisu gradijent, nego ravna boja malo svjetlija od pozadine, sa tekstom u boji teme. Sa izabranom sezonom ostaju kao prije.

### Izmijenjeni fajlovi
`style.css`

---

## v0.9.0 – Tagovi

### Novo
- Admini dobijaju tamnoplavi tag **ADMIN 🎨** (vlasnik i dalje ima OWNER 👑).
- Owner i admini mogu korisnicima dodijeliti vlastiti tag: tekst (do 16 znakova, emoji dozvoljen) i boja (8 gotovih ili proizvoljna). Boja teksta se sama prilagođava boji taga.
- U panelu za moderaciju svaki korisnik ima dugme “Tag” sa pregledom uživo, dugmetom za čuvanje i uklanjanje.
- Tag se vidi uz ime svuda (feed, profil, komentari, pretraga, poruke).
- Pravila: vlasniku se ne može dodati tag; tag adminu mijenja samo vlasnik; admini ne mogu napraviti tag koji sadrži “owner”, “vlasnik” ili “admin”.
- Zahtijeva `update_v7.sql` (jednom u SQL Editoru, poslije v4).

### Štednja prostora
- Dvije kratke kolone u tabeli profila, bez novih tabela.

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v7.sql`

---

## v0.8.1 – Prazan profil

### Novo
- Profil bez objava prikazuje “There's nothing here...” (na srpskom “Ovdje još nema ničega...”) i dugme “Make a post!” koje vodi u editor. Dugme koristi boje trenutne teme i sezone.
- Dugme “Obriši nalog” je sada zaista na dnu profila, ispod mreže crteža.

### Izmijenjeni fajlovi
`app.js`

---

## v0.8.0 – Brisanje naloga

### Novo
- Na dnu vlastitog profila je crveno dugme “Obriši nalog”. Otvara prozor u kojem se za potvrdu upisuje lozinka.
- Prebacivanje naloga je sada padajući izbornik (klik na tvoje ime otvara listu naloga).
- Trajno briše nalog, crteže, komentare, sviđanja, praćenja, partije, poruke i otpremljene slike. Prazni razgovori se brišu da ne zauzimaju prostor.
- Vlasnik (owner) ne može obrisati nalog.
- Zahtijeva `update_v6.sql` (jednom u SQL Editoru).

### Izmijenjeni fajlovi
`app.js`, `style.css`, `update_v6.sql`

---

## v0.7.1 – Pixel pozadine sezona

### Novo
- Svaka sezona ima pixel-art pozadinu: cvijeće (proljeće), sunce i valovi (ljeto), lišće (jesen), pahulje (zima).
- Pozadina je ispod kartica, pa tekst ostaje čitljiv; u tamnom modu je blaža.

### Štednja prostora
- Uzorci su SVG ugrađen u CSS (oko 1 KB po sezoni), bez slika i bez dodatnih fajlova.

### Izmijenjeni fajlovi
`style.css`

---

## v0.7.0 – Hashtagovi

### Novo
- #tagovi u opisu objave postaju dugmad; klik otvara sve objave sa tim tagom.
- Jedna pretraga za korisnike i hashtagove: ukucaš ime, @korisnika ili #tag i dobiješ obje liste odjednom (Hashtagovi i Korisnici).
- Tag može imati slova sa č, ć, đ, š, ž, brojeve i donju crtu (do 30 znakova); ne razlikuje velika i mala slova. `#art` ne pronalazi `#artist`.

### Štednja prostora
- Hashtagovi se ne čuvaju nigdje posebno: žive u opisu objave (već ograničen na 120 znakova). Nema novih tabela, kolona ni indeksa, pa **nije potrebna SQL izmjena**.

### Izmijenjeni fajlovi
`style.css`, `app.js`

---

## v0.6.0 – Poruke

### Novo
- Dugme ✉ u headeru otvara poruke: lista razgovora sa oznakom nepročitanih i brojačem na dugmetu.
- Privatne poruke samo među prijateljima (obostrano praćenje).
- Grupe: do 10 članova, dodaješ samo svoje prijatelje, možeš napustiti grupu.
- GIF: zalijepi Giphy link (ili direktan .gif sa Tenor-a ili Imgur-a). Čuva se samo link, ne slika.
- Pozivi za igru (šah, UNO) iz privatnog razgovora: kartica sa stanjem partije i dugmetom “Otvori”.
- Brisanje svojih poruka i brisanje/napuštanje razgovora.

### Štednja prostora
- Tekst do 500 znakova; GIF kao link; slike se ne šalju.
- Po razgovoru ostaje najviše 100 poruka i ništa starije od 30 dana (briše se samo pri slanju nove poruke).
- Kad zadnji član napusti razgovor, briše se cijeli razgovor.

### Napomena
- Pokreni `update_v5.sql` jednom u SQL Editoru (zahtijeva v4).
- Nove poruke se provjeravaju svake 4 sekunde dok je razgovor otvoren, a nepročitane svakih 30 sekundi.

### Izmijenjeni fajlovi
`index.html`, `style.css`, `app.js`, `update_v5.sql`

---

## v0.5.0 – Sezonske teme

### Novo
- Dugme u headeru (pored jezika i teme) mijenja sezonu: bez sezone, proljeće 🌸, ljeto ☀️, jesen 🍂, zima ❄️.
- Sezona mijenja samo boje sučelja (pozadina, kartice, akcenti) i radi uz svijetli i tamni mod.
- Izbor se pamti (`artonline_season`) i primjenjuje prije iscrtavanja. Platno i crteži ostaju bijeli.

- Font promijenjen u **Nunito** (zaobljen, prijatan, potpuna podrška za š, đ, č, ć, ž).

### Izmijenjeni fajlovi
`index.html`, `style.css`, `app.js`

---

## v0.4.0 – Komentari

### Novo
- Komentari na objave: dugme “Komentari (N)” ispod opisa otvara listu i polje za pisanje.
- Slanje slike u komentaru: dugme 🖼, pregled odabrane slike prije slanja i dugme ✕ za uklanjanje.
- Komentar može imati samo tekst, samo sliku ili oboje (do 300 znakova teksta).
- Brisanje komentara.
- Slanje komentara tasterom Enter.
- Slike u komentarima se automatski smanjuju (najduža strana 480 px) da ne popune memoriju preglednika.

### Detalji
- Komentari se čuvaju zajedno sa objavom. Stare objave bez komentara rade kao i prije.
- Ime i avatar uz komentar uzimaju se iz tvog trenutnog profila.
- Ako nema dovoljno memorije, komentar se ne šalje i prikazuje se poruka, a ostali komentari ostaju netaknuti.
- Tekst komentara se prikazuje kao običan tekst, pa se uneseni kod ne izvršava.

### Izmijenjeni fajlovi
`app.js`, `style.css`

---

## v0.3.0 – Profil: korisničko ime i slika

### Novo
- Dugme “Uredi profil” na profilu otvara panel za izmjenu.
- Promjena korisničkog imena: 2 do 20 znakova, dozvoljena slova (uključujući č, ć, đ, š, ž), brojevi, tačka i donja crta.
- Profilna slika: izbor iz galerije ili sa računara, automatski isječak na kvadrat i smanjenje na 128×128.
- Dugme “Ukloni sliku” vraća krug sa prvim slovom imena.
- Ime i slika se prikazuju na profilu i u svim objavama.

### Detalji
- Profil se čuva u pregledniku (`artonline_profile_v1`).
- Objave ne čuvaju ime autora, pa promjena imena mijenja sve objave odjednom.
- Ako nema dovoljno memorije, promjena se poništava i prikazuje se poruka.

### Izmijenjeni fajlovi
`app.js`, `style.css`

---

## v0.2.0 – Tema i font

### Novo
- Svijetli i tamni mod sa dugmetom u headeru (mjesec/sunce).
- Izbor teme se pamti (`artonline_theme`). Bez izbora prati se tema sistema.
- Novi font: **Space Grotesk** za cijeli sajt. Silkscreen je ostao samo za logo.
- Blagi prelaz boja pri promjeni teme.

### Detalji
- Platno za crtanje i slike crteža su uvijek bijeli, u oba moda.
- Sačuvana tema se primjenjuje prije iscrtavanja stranice, da ne bljesne pogrešna boja.

### Izmijenjeni fajlovi
`index.html`, `style.css`, `app.js`

---

## v0.1.0 – Prvo izdanje

### Novo

**Feed**
- Feed objava u stilu Instagrama sa avatarom, vremenom objave, sviđanjem i opisom
- Dugme “▶ Speedpaint” koje ponovo crta crtež korak po korak (oko 6 sekundi)
- Brisanje vlastitih objava
- Prazno stanje sa dugmetom “Nacrtaj prvi crtež”

**Pixel-art editor**
- Alati: olovka, gumica, kantica
- Poništi (po potezima) i Očisti
- Veličina platna: 8×8, 16×16, 32×32, 48×48, 64×64 (manje polje znači veći pikseli)
- Debljina četkice: 1×1, 2×2, 3×3
- Paleta od 16 boja i birač za proizvoljnu boju
- Prikaz mreže koji se može uključiti i isključiti
- Brojač koraka, polje za opis i dugme “Objavi sa speedpaintom”

**Profil i navigacija**
- Broj crteža i ukupan broj sviđanja, mreža crteža u 3 kolone, klik vodi do objave
- Donja navigacija: početna, novi crtež, profil
- Prilagođeno telefonima (safe-area, dodir i miš)
- Objave se čuvaju u pregledniku i ostaju poslije osvježavanja stranice

### Odluke u dizajnu
- Veličinu platna nije moguće mijenjati dok na platnu ima poteza, da se rad ne izgubi slučajno.
- Kompaktan zapis objave: samo potezi i paleta boja, konačna slika se računa iz poteza.
- Opis objave se prikazuje kao običan tekst.

---

## Poznata ograničenja (stanje v0.4.0)

- Samo jedan korisnik, bez naloga i servera. Komentare pišeš samo ti.
- Prostor za pohranu je ograničen (oko 5 MB u pregledniku za sve zajedno).
- Objave i komentari se ne mogu uređivati, samo brisati. Brisanje nema potvrdu.
- Animirani GIF u komentaru postaje obična slika.
- Nema izvoza (PNG/GIF) ni pregleda speedpainta u editoru.
- Kantica se u speedpaintu pojavi odjednom.

## Planirano

- Prvo testiranje u pregledniku i ispravke
- Pregled speedpainta u editoru prije objave
- Izvoz kao PNG i GIF
- Pipeta i nedavne boje
- Backend, nalozi, odgovori na komentare i pratioci
