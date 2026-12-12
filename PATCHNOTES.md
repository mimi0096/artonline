# artonline – Patch notes

Svi unosi su iz iste sesije razvoja (21. novembar 2026). Ništa od ovoga nije još testirano u pregledniku, osim provjere sintakse JavaScripta (vidi `HANDOVER.md`, odjeljak 9).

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
