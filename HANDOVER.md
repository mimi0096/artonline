# artonline – Handover

Dokument za svakoga ko preuzima projekat. Opisuje šta aplikacija radi, kako je napisana, šta je poznato kao ograničenje i šta je logičan sljedeći korak.

**Trenutna verzija:** v0.4.0
**Status testiranja:** kod je pisan bez pokretanja u pregledniku. Jedina provjera koja je urađena je sintaksa JavaScripta (`node --check`) i balans zagrada. Prije daljeg razvoja treba proći kontrolnu listu u odjeljku 9.

---

## 1. Šta je artonline

Mobilna web aplikacija sa korisničkim sučeljem sličnim Instagramu. Umjesto uploada fotografije, korisnik crta pixel art u ugrađenom editoru i objavljuje ga. Uz svaki crtež se čuva cijeli proces crtanja, pa se on može ponovo pustiti kao **speedpaint**.

Funkcije:

- Feed objava sa sviđanjem, opisom i dugmetom za speedpaint
- Pixel-art editor: olovka, gumica, kantica, poništi, očisti
- Izbor veličine piksela (preko veličine platna) i debljine četkice
- Paleta od 16 boja i birač za proizvoljnu boju
- Profil sa mrežom crteža, **promjenom korisničkog imena i profilne slike**
- **Komentari** na objave, sa mogućnošću slanja slike u komentaru
- **Svijetli i tamni mod** (platno i slike crteža uvijek ostaju bijeli)

## 2. Tehnologija

| Stavka | Vrijednost |
|---|---|
| Fajlovi | `index.html`, `style.css`, `app.js` (isti folder) |
| Frameworci | Nema, čist JavaScript (`var`, bez modula, jedan IIFE) |
| Crtanje | HTML `<canvas>` 2D |
| Pohrana | `localStorage` (tri ključa, vidi odjeljak 4) |
| Fontovi | Nunito (tekst) i Silkscreen (samo logo), oba sa Google Fonts, sa sistemskim rezervnim fontom |
| Backend | Nema |
| Tema | Ručni prekidač, a bez izbora prati sistem (`prefers-color-scheme`) |

**Objavljena verzija:** isti kod je spojen u jedan HTML fajl (CSS i JS ubačeni unutra) i objavljen na https://claude.ai/artifact/PMi6ZQLHeJEWMg9YZ1h8i3. Kad mijenjaš kod u tri fajla, ta kopija se mora ponovo napraviti ručno.

## 3. Struktura koda

**index.html**: skripta u `<head>` koja prije iscrtavanja primjenjuje sačuvanu temu, header sa logom i dugmetom za temu, tri sekcije (`#v-feed`, `#v-create`, `#v-profile`), donja navigacija, `#toast`.

**style.css**: CSS varijable boja na `:root` (svijetla, tamna preko `prefers-color-scheme` i tamna preko `data-theme`), zatim stilovi za header, objave, komentare, editor, profil, navigaciju i toast. Sadrži safe-area pravila za telefone sa urezom.

**app.js** (redoslijed blokova):

1. storage (`load`, `save`), toast
2. profil: `loadProfile`, `saveProfile`, `avatarEl`
3. navigacija (`show`)
4. pomoćne funkcije za canvas
5. speedpaint replay
6. smanjivanje slika (`fileToDataUrl`)
7. komentari (`buildComments`)
8. feed (`buildPost`, `renderFeed`)
9. uređivanje profila (`buildProfileEditor`)
10. profil stranica (`renderProfile`)
11. editor (crtanje, alati, boje, objava)
12. tema
13. init

## 4. Podaci i pohrana

Tri ključa u `localStorage`:

| Ključ | Sadržaj |
|---|---|
| `artonline_posts_v1` | niz objava (uključujući komentare) |
| `artonline_profile_v1` | `{ name, avatar }` |
| `artonline_theme` | `"light"` ili `"dark"` (ako nije postavljen, prati se sistem) |
| `artonline_season` | `spring`, `summer`, `autumn` ili `winter` (ako nije postavljen, nema sezone). Atribut `data-season` na `<html>`, samo boje. |

**Objava:**

```js
{
  id: "lq3k9x2abcd",
  n: 32,                       // dimenzija platna (n × n)
  pal: ["#e63946", "#000000"], // boje korištene u objavi
  steps: [                     // potezi, jedan potez = jedan niz
    [[idx, palIndex], ...],
    ...
  ],
  caption: "opis",
  t: 1731000000000,
  likes: 0,
  liked: false,
  comments: [                  // može nedostajati kod starih objava
    { id: "...", t: 1731000000000, text: "tekst", img: "data:image/jpeg;base64,..." }
  ]
}
```

- `idx = y * n + x`; `palIndex = -1` znači gumica (bijelo).
- Konačna slika se ne čuva, računa se primjenom svih poteza redom.
- Unutar editora potezi imaju i staru boju (`[idx, nova, stara]`) zbog poništavanja. Pri objavi se pretvaraju u kompaktan oblik.
- Komentar ne čuva ime ni sliku autora. Ime i avatar se uzimaju iz trenutnog profila.
- Slika u komentaru je JPEG data URL (najduža strana 480 px, kvalitet 0.8). Opis komentara ima najviše 300 znakova.
- Avatar je JPEG data URL, isječen na kvadrat 128×128.
- Ime objave i autora u feedu se uzima iz profila, ne iz objave, pa promjena imena mijenja sve odjednom.

## 5. Ključne funkcije

| Funkcija | Zadatak |
|---|---|
| `load()`, `save()` | Čitanje i upis objava (u `try/catch`). `save()` vraća `false` ako nema memorije. |
| `loadProfile()`, `saveProfile()` | Isto, za profil. Podrazumijevano ime je `ti`. |
| `avatarEl(cls, src, name)` | Pravi avatar: slika ako postoji, inače prvo slovo imena. |
| `show(view)` | Prebacuje feed, editor i profil. |
| `cellFor(n)`, `paintCell(...)`, `postCanvas(post)` | Crtanje konačne slike objave. |
| `replay(post, canvas, btn)` | Speedpaint pomoću `setTimeout`. |
| `fileToDataUrl(file, max, cb)` | Čita sliku, smanji je na `max` px i vraća JPEG data URL. |
| `buildComments(post, onCount)` | Gradi sekciju komentara (lista, pisanje, slika, brisanje). |
| `buildPost(post)` | Gradi jednu objavu u feedu. |
| `buildProfileEditor()` | Panel za promjenu imena i slike. |
| `renderFeed()`, `renderProfile()` | Iscrtavaju ekrane. |
| `currentTheme()`, `syncThemeBtn()` | Tema i ikona dugmeta. |
| `brushAt()`, `line()`, `floodFill()` | Alati za crtanje (Bresenham, iterativna kantica). |
| `setSize(v)`, `updateUI()` | Veličina platna i stanje kontrola editora. |

## 6. Važna ponašanja

- Jedan potez je jedno pritiskanje i puštanje. Kantica je jedan potez.
- Poništi briše potez i iz snimka, pa speedpaint ne sadrži poništene korake.
- Speedpaint traje oko 6 sekundi (kašnjenje `6000 / brojPoteza`, ograničeno na 15–120 ms).
- Veličina platna se mijenja samo dok je platno prazno (“Očisti” otključava).
- Brisanje objave i komentara je odmah, bez potvrde (`confirm()` ne radi pouzdano u ugrađenim okvirima).
- Korisničko ime: 2 do 20 znakova, dozvoljena slova (uključujući č, ć, đ, š, ž), brojevi, tačka i donja crta.
- Komentar mora imati tekst ili sliku. Enter šalje komentar.
- Svaki tekst koji unese korisnik (opis, ime, komentar) ide kroz `textContent`, nikad `innerHTML`.
- Svaki upis u `localStorage` ima rollback: ako ne uspije, promjena se poništava i prikazuje se poruka.

## 7. Poznata ograničenja

1. Nema backenda: postoji samo jedan korisnik, komentare pišeš samo ti, ništa se ne dijeli između uređaja.
2. `localStorage` ima oko 5 MB za sve zajedno (crteži, komentari sa slikama, avatar). Mnogo slika u komentarima može ga brzo popuniti.
3. Objavu i komentar nije moguće uređivati, samo obrisati.
4. Animirani GIF u komentaru postaje obična slika.
5. Nema izvoza crteža (PNG/GIF) i nema pregleda speedpainta u editoru prije objave.
6. Kantica se u speedpaintu pojavi odjednom.
7. Nema odgovora na komentare, sviđanja komentara, praćenja ni pretrage.
8. Fontovi se učitavaju s interneta. Bez veze se koristi rezervni sistemski font.
9. Ručno spajanje u jedan fajl za objavljenu verziju (vidi odjeljak 2).

## 8. Kako pokrenuti

Stavi `index.html`, `style.css` i `app.js` u isti folder i otvori `index.html` u pregledniku. Server nije potreban.

## 9. Kontrolna lista za testiranje

Ništa od ovoga još nije provjereno u pregledniku:

**Crtanje**
- [ ] Crtanje mišem i prstom, bez rupa pri brzom potezu
- [ ] Sve debljine četkice na rubovima platna
- [ ] Kantica na praznom, zatvorenom i već obojenom području
- [ ] Poništi više puta, pa objava: speedpaint ne smije sadržavati poništene korake
- [ ] Izbor veličine zaključan kad ima poteza, otključan poslije “Očisti”

**Feed i profil**
- [ ] Objava sa praznim platnom ne prolazi
- [ ] Osvježavanje stranice zadržava objave
- [ ] Speedpaint na više objava i prebacivanje ekrana usred reprodukcije
- [ ] Sviđanje, brisanje, brojač na profilu, klik na sličicu vodi do objave

**Profil (novo)**
- [ ] Promjena imena: ispravno i neispravno ime (razmak, `<b>`, 1 znak, 21 znak)
- [ ] Upload slike: JPG, PNG, vrlo velika slika, fajl koji nije slika
- [ ] Ime i slika se promijene u feedu, na profilu i u komentarima
- [ ] “Ukloni sliku” vraća prvo slovo
- [ ] Osvježavanje stranice zadržava profil

**Komentari (novo)**
- [ ] Otvaranje i zatvaranje komentara, tačan brojač
- [ ] Slanje samo teksta, samo slike i oboje, kao i slanje praznog komentara
- [ ] Slanje sa Enter tastera
- [ ] Brisanje komentara
- [ ] Komentar sa `<b>` ili `<script>` prikazuje se kao običan tekst
- [ ] Ponašanje kad je memorija puna (komentar se ne šalje, ostali ostaju)
- [ ] Stare objave bez polja `comments` rade

**Tema i izgled**
- [ ] Dugme mijenja temu, izbor ostaje poslije osvježavanja
- [ ] Bez izbora prati sistem (svijetli i tamni)
- [ ] Platno i slike crteža ostaju bijeli u oba moda
- [ ] Nema bljeska pogrešne teme pri učitavanju
- [ ] Telefon sa urezom (safe-area), uski ekran (320 px)

## 10. Preporučeni sljedeći koraci

1. **Prvo testiranje u pregledniku** (odjeljak 9) i ispravka grešaka koje se pojave.
2. **Backend i nalozi:** za pravu društvenu mrežu treba baza, prijava i API. Model podataka iz odjeljka 4 se može prenijeti uz male izmjene (komentar treba autora, a ne tekući profil).
3. Pregled speedpainta u editoru prije objave.
4. Izvoz crteža kao PNG, a speedpainta kao GIF ili video.
5. Pipeta i nedavne boje.
6. Odgovori na komentare, sviđanje komentara, obavještenja.
7. Čuvanje slika izvan `localStorage` (IndexedDB) da se zaobiđe limit od 5 MB.
8. Skripta za automatsko spajanje tri fajla u jedan za objavu.
