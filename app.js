(function(){
'use strict';
function $(s){return document.querySelector(s);}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}

/* ---------- jezik (i18n) ---------- */
var LANG_KEY='artonline_lang';
var I18N=/*I18N_START*/{
  sr:{
    capPh:'Dodaj opis svom crtežu', canvasAria:'Platno za pixel art',
    pen:'Olovka', eraser:'Gumica', fill:'Kantica', undo:'Poništi', clear:'Očisti',
    sizeLab:'Veličina piksela (manje polje = veći pikseli)',
    sizeHint:'Veličinu možeš mijenjati samo na praznom platnu. Pritisni “Očisti” da počneš iznova.',
    brushLab:'Debljina četkice', colorLab:'Boja', colorAria:'Izaberi boju', colorWord:'Boja',
    grid:'Prikaži mrežu', pub:'Objavi sa speedpaintom',
    navHome:'Početna', navNew:'Novi crtež', navProfile:'Profil',
    themeToLight:'Uključi svijetli mod', themeToDark:'Uključi tamni mod', langAria:'Promijeni jezik',
    errNotImage:'Izaberi sliku (JPG, PNG, WebP…)', errRead:'Slika se ne može pročitati', errLoad:'Slika se ne može učitati',
    noComments:'Još nema komentara. Budi prvi.', commentImgAlt:'Slika u komentaru', selectedImgAlt:'Odabrana slika',
    del:'Obriši', removeImg:'Ukloni sliku', commentPh:'Napiši komentar…', commentAria:'Komentar',
    attachAria:'Dodaj sliku u komentar', send:'Pošalji', needCommentOrImg:'Napiši komentar ili dodaj sliku',
    memComment:'Nema dovoljno memorije u pregledniku. Obriši neki stari crtež ili komentar.',
    justNow:'upravo sada',
    minAgo:function(n){return 'prije '+n+' min';}, hAgo:function(n){return 'prije '+n+' h';}, dAgo:function(n){return 'prije '+n+' d';},
    like:'Sviđa mi se', drawing:'Crta se…',
    likeCount:function(n){return n+(n===1?' sviđanje':' sviđanja');},
    commentsN:function(n){return 'Komentari ('+n+')';}, hideCommentsN:function(n){return 'Sakrij komentare ('+n+')';},
    postDeleted:'Crtež obrisan',
    emptyTitle:'Još nema crteža', emptyText:'Nacrtaj prvi pixel art i objavi ga zajedno sa speedpaintom.', emptyBtn:'Nacrtaj prvi crtež',
    drawingsWord:'crteža', likesWord:'sviđanja', editProfile:'Uredi profil', openDrawing:'Otvori crtež',
    usernameLab:'Korisničko ime', avatarLab:'Profilna slika', chooseImg:'Izaberi sliku', removePic:'Ukloni sliku',
    saveProfile:'Sačuvaj profil', nameErr:'Korisničko ime: 2 do 20 znakova (slova, brojevi, tačka, _)',
    memProfile:'Nema dovoljno memorije u pregledniku', profileSaved:'Profil sačuvan',
    stepsN:function(n){return n+' koraka';},
    needDraw:'Prvo nacrtaj nešto na platnu',
    memPost:'Nema dovoljno memorije u pregledniku. Obriši neki stari crtež.', posted:'Objavljeno',
    me:'ti',
    navGames:'Igrice', brightLab:'Svjetlina', gBack:'Nazad',
    gMenuHi:'Zdravo, ja sam Pix! Hoćeš da se igramo?',
    gFinishTitle:'Dovrši crtež', gFinishDesc:'Pix nacrta jedan dio slike, a ti dovršiš ostatak.',
    gDrawTitle:'Nacrtaj za 60 sekundi', gDrawDesc:'Pix ti zada šta da nacrtaš, a ti imaš minut vremena.',
    gPlayed:function(n){return 'Odigrano: '+n;}, gBestPct:function(n){return 'najbolje '+n+'%';}, gBestStars:function(n){return 'najbolje '+n+'★';},
    gFinishIntro:'Nacrtao sam jedan dio. Dovrši označeni dio slike!',
    gCheck:'Provjeri', gNext:'Nova igra', gOriginal:'Original',
    gScore:function(n){return 'Tačnost: '+n+'%';},
    gBot90:'Skoro savršeno! Jesi li ti zapravo bot?', gBot70:'Odlično, baš si uhvatio ideju!',
    gBot40:'Nije loše! Još malo vježbe.', gBot0:'Hmm… ovo je prilično apstraktna umjetnost. 😄',
    gPromptIntro:'Nacrtaj:', gDone:'Gotovo', gOtherPrompt:'Drugi zadatak',
    gTimeUp:'Vrijeme je! Ocijeni svoj crtež.', gEmptyRound:'Nisi ništa nacrtao. Pokušaj ponovo!',
    gRateBot:function(n){return ['Ajde, sljedeći put bolje. 💪','Bitno je da si probao!','Solidno, svaka čast.','Baš lijepo!','Pix je oduševljen! 🤩'][n-1];},
    gPost:'Objavi na feed', gNewRound:'Nova runda', gPostCap:function(w){return 'Zadatak: '+w;},
    gPrompts:['kuća','mačka','pizza','sunce','drvo','auto','riba','cvijet','raketa','zmaj','duh','sladoled','robot','kišobran','planina','gitara','jabuka','leptir','zamak','svemirac','pas','šolja kafe','snjegović','balon'],
    gChessTitle:'Šah sa tvojim figurama', gChessDesc:'Pix i ti crtate svoje figure, pa tek onda počinje partija.',
    gChessBotDraw:'Prvo ja crtam svoje figure…', gChessYourTurn:'Gotovo! Sad ti nacrtaj svoje.', gChessGo:'Nacrtaj svoje figure',
    gPieceNames:['pijuna','skakača','lovca','topa','damu','kralja'], gDrawPiece:function(n){return 'Nacrtaj '+n;},
    gNextPiece:'Dalje', gStartGame:'Počni partiju', gDrawMore:'Nacrtaj figuru (bar nekoliko piksela)', gReuse:'Koristi prethodne figure',
    gYourMove:'Tvoj potez (ti si dolje).', gThink:'Pix razmišlja…', gCheckMsg:'Šah! Zaštiti kralja.',
    gWin:'Šah-mat, pobijedio si! 🎉', gLose:'Šah-mat, ovaj put pobjeđujem ja. 😎', gDrawMsg:'Pat. Neriješeno!',
    gRematch:'Revanš', gWins:function(n){return 'pobjeda: '+n;},
    gUnoTitle:'UNO sa tvojim kartama', gUnoDesc:'Pix i ti crtate svoje karte (preskoči, obrni, +2, džoker), pa igrate UNO.',
    gUnoBotDraw:'Prvo ja crtam svoje posebne karte…', gUnoYourTurn:'Gotovo! Sad ti nacrtaj svoje.', gUnoGo:'Nacrtaj svoje karte',
    gUnoNames:['kartu “Preskoči”','kartu “Obrni smjer”','kartu “+2”','kartu “Džoker”'],
    gUYour:'Tvoj red. Odigraj kartu ili vuci iz špila.', gUBot:'Pix razmišlja…', gUChoose:'Izaberi boju.',
    gUDrewPlay:'Izvukao si kartu koju možeš odigrati. Odigraj je ili pasiraj.', gUDrewPass:'Izvukao si kartu, nema poteza. Red je na Pixu.',
    gUBotDrew:'Pix je vukao kartu. Tvoj red.', gUPass:'Pasiraj', gUDraw:'Vuci kartu', gUCards:function(n){return 'Pix: '+n+(n===1?' karta':' karata');},
    gUFx:function(k){return {skipBot:'Pix preskače potez, igraš opet.',skipMe:'Preskačeš potez, Pix igra opet.',d2Bot:'Pix vuče 2 karte, igraš opet.',d2Me:'Vučeš 2 karte, Pix igra opet.',w4Bot:'Pix vuče 4 karte, igraš opet.',w4Me:'Vučeš 4 karte, Pix igra opet.'}[k];},
    gUWin:'Ostao si bez karata, pobijedio si! 🎉', gULose:'Pix je ostao bez karata. Ovaj put pobjeđujem ja. 😎',
    displayLab:'Prikazano ime', displayErr:'Prikazano ime: 1 do 30 znakova', userTaken:'To korisničko ime je već zauzeto',
    follow:'Prati', unfollow:'Prestani pratiti', followersWord:'pratilaca', followingWord:'prati',
    switchTo:'Prebaci', activeWord:'aktivan', addProfile:'Dodaj profil', createProfile:'Napravi profil',
    profilesTitle:'Profili na ovom uređaju', profileCreated:'Profil napravljen', myProfile:'Moj profil',
    tooBig:'Crtež je prevelik za objavu (previše poteza). Probaj manje platno ili manje poteza.', moreBtn:'Prikaži još',
    storageUsed:function(p){return 'Iskorišćena memorija preglednika: oko '+p+'%';},
    loginTab:'Prijava', signupTab:'Registracija', pwLab:'Lozinka', loginBtn:'Prijavi se', signupBtn:'Napravi nalog', logout:'Odjavi se',
    loading:'Učitavam…', loadErr:'Ne mogu da učitam podatke. Provjeri vezu i pokušaj ponovo.',
    badLogin:'Pogrešno korisničko ime ili lozinka.', pwShort:'Lozinka mora imati bar 6 znakova.',
    userRule:'Korisničko ime: 2–20 znakova, samo slova a–z, brojevi, tačka i _ (počinje i završava slovom ili brojem).',
    confirmOn:'Nalog je napravljen, ali Supabase traži potvrdu emaila. Isključi “Confirm email” u postavkama.',
    netErr:'Greška: ', findTitle:'Pronađi korisnike', findPh:'Ime ili korisničko ime', findBtn:'Traži', noResults:'Nema rezultata.',
    usernameFixed:'(ne može se mijenjati)',
    accountsTitle:'Nalozi na ovom uređaju', savedAccs:'Sačuvani nalozi', addAccount:'Dodaj nalog', removeAcc:'Ukloni', cancel:'Otkaži',
    switchFail:'Prijava za taj nalog je istekla. Prijavi se ponovo.',
    gModePick:'Protiv koga igraš?', gVsBot:'Protiv Pixa', gVsFriend:'Protiv prijatelja',
    gVsFriendDesc:'Prijatelj je osoba koju pratiš i koja prati tebe nazad.',
    gPickFriend:'Izaberi prijatelja kojeg pozivaš.',
    gNoFriends:'Nemaš nijednog prijatelja za igru. Prijatelj je osoba koju pratiš i koja prati tebe nazad.',
    gInvite:'Pozovi', gFriendsTitle:'Partije sa prijateljima', gKChess:'Šah', gKUno:'UNO',
    gStInvite:'poziv za tebe', gStWaitAccept:'čeka prihvatanje', gStDrawing:'crtanje figura i karata', gStYourTurn:'tvoj potez', gStTheirTurn:'potez prijatelja',
    gInviteText:function(n){return n+' te poziva na igru.';}, gAccept:'Prihvati', gDecline:'Odbij',
    gWaitAccept:'Čekam da prijatelj prihvati poziv…', gWaitDraw:'Čekam da prijatelj nacrta svoje…',
    gGameGone:'Partija više ne postoji (prijatelj ju je odbio ili obrisao).',
    gWaitFriend:'Čekam potez prijatelja…', gConflict:'Partija je promijenjena, osvježavam…',
    gVs:function(n){return 'Protiv: '+n;}, gBackGames:'Nazad na igrice',
    gDoneWin:'Pobijedio si!', gDoneLose:'Izgubio si.', gDoneDraw:'Neriješeno.',
    gLoseF:'Šah-mat, izgubio si.', gUWinF:'Ostao si bez karata, pobijedio si! 🎉',
    gULoseF:'Prijatelj je ostao bez karata. Izgubio si.', gUDrewPassF:'Izvukao si kartu, nema poteza. Red je na prijatelju.',
    gUFxF:function(k){return {skipBot:'Prijatelj preskače potez, igraš opet.',skipMe:'Preskačeš potez, prijatelj igra opet.',d2Bot:'Prijatelj vuče 2 karte, igraš opet.',d2Me:'Vučeš 2 karte, prijatelj igra opet.',w4Bot:'Prijatelj vuče 4 karte, igraš opet.',w4Me:'Vučeš 4 karte, prijatelj igra opet.'}[k];},
    navSearch:'Pretraga', navNotifs:'Obavještenja', notifTitle:'Obavještenja', notifEmpty:'Još nema obavještenja.',
    notifFollow:function(n){return n+' te sada prati.';}, notifLike:function(n){return 'Tvoj crtež se sviđa korisniku '+n+'.';},
    notifComment:function(n){return 'Komentar od '+n+'.';}, notifInvite:function(n){return n+' te poziva na igru.';},
    followBack:'Prati nazad', openWord:'Otvori', listFollowers:'Pratioci', listFollowing:'Prati', listEmpty:'Nema nikoga na listi.',
    modBtn:'Moderacija', modTitle:'Moderacija', modReason:'Razlog bana (opciono)', modBanned:'Banovani nalozi', modStaff:'Vlasnik i administratori',
    modBan:'Banuj', modUnban:'Skini ban', modPurge:'Obriši sav sadržaj', modMakeAdmin:'Postavi za admina', modRemoveAdmin:'Ukloni admina',
    modConfirm:'Potvrdi?', modDone:'Urađeno.', modNone:'Nema nikoga.', stBanned:'banovan', bannedMsg:'Ovaj nalog je banovan.'
  },
  en:{
    capPh:'Add a caption to your drawing', canvasAria:'Pixel art canvas',
    pen:'Pen', eraser:'Eraser', fill:'Fill bucket', undo:'Undo', clear:'Clear',
    sizeLab:'Pixel size (smaller grid = bigger pixels)',
    sizeHint:'You can only change the size on an empty canvas. Press “Clear” to start over.',
    brushLab:'Brush size', colorLab:'Color', colorAria:'Pick a color', colorWord:'Color',
    grid:'Show grid', pub:'Post with speedpaint',
    navHome:'Home', navNew:'New drawing', navProfile:'Profile',
    themeToLight:'Switch to light mode', themeToDark:'Switch to dark mode', langAria:'Change language',
    errNotImage:'Choose an image (JPG, PNG, WebP…)', errRead:'The image can’t be read', errLoad:'The image can’t be loaded',
    noComments:'No comments yet. Be the first.', commentImgAlt:'Comment image', selectedImgAlt:'Selected image',
    del:'Delete', removeImg:'Remove image', commentPh:'Write a comment…', commentAria:'Comment',
    attachAria:'Add an image to the comment', send:'Send', needCommentOrImg:'Write a comment or add an image',
    memComment:'Not enough browser storage. Delete an old drawing or comment.',
    justNow:'just now',
    minAgo:function(n){return n+' min ago';}, hAgo:function(n){return n+' h ago';}, dAgo:function(n){return n+' d ago';},
    like:'Like', drawing:'Drawing…',
    likeCount:function(n){return n+(n===1?' like':' likes');},
    commentsN:function(n){return 'Comments ('+n+')';}, hideCommentsN:function(n){return 'Hide comments ('+n+')';},
    postDeleted:'Drawing deleted',
    emptyTitle:'No drawings yet', emptyText:'Draw your first pixel art and post it together with its speedpaint.', emptyBtn:'Draw your first piece',
    drawingsWord:'drawings', likesWord:'likes', editProfile:'Edit profile', openDrawing:'Open drawing',
    usernameLab:'Username', avatarLab:'Profile picture', chooseImg:'Choose an image', removePic:'Remove picture',
    saveProfile:'Save profile', nameErr:'Username: 2 to 20 characters (letters, numbers, dot, _)',
    memProfile:'Not enough browser storage', profileSaved:'Profile saved',
    stepsN:function(n){return n+(n===1?' step':' steps');},
    needDraw:'Draw something on the canvas first',
    memPost:'Not enough browser storage. Delete an old drawing.', posted:'Posted',
    me:'you',
    navGames:'Games', brightLab:'Brightness', gBack:'Back',
    gMenuHi:'Hi, I am Pix! Want to play?',
    gFinishTitle:'Finish the drawing', gFinishDesc:'Pix draws part of a picture, you finish the rest.',
    gDrawTitle:'Draw it in 60 seconds', gDrawDesc:'Pix gives you something to draw and you get one minute.',
    gPlayed:function(n){return 'Played: '+n;}, gBestPct:function(n){return 'best '+n+'%';}, gBestStars:function(n){return 'best '+n+'★';},
    gFinishIntro:'I drew one part. Finish the highlighted area!',
    gCheck:'Check', gNext:'New game', gOriginal:'Original',
    gScore:function(n){return 'Accuracy: '+n+'%';},
    gBot90:'Almost perfect! Are you secretly a bot?', gBot70:'Great, you got the idea!',
    gBot40:'Not bad! A bit more practice.', gBot0:'Hmm… that is quite abstract art. 😄',
    gPromptIntro:'Draw:', gDone:'Done', gOtherPrompt:'Another prompt',
    gTimeUp:'Time is up! Rate your drawing.', gEmptyRound:'You did not draw anything. Try again!',
    gRateBot:function(n){return ['Come on, you will do better next time. 💪','What matters is that you tried!','Solid, well done.','Really nice!','Pix is thrilled! 🤩'][n-1];},
    gPost:'Post to feed', gNewRound:'New round', gPostCap:function(w){return 'Prompt: '+w;},
    gPrompts:['house','cat','pizza','sun','tree','car','fish','flower','rocket','dragon','ghost','ice cream','robot','umbrella','mountain','guitar','apple','butterfly','castle','alien','dog','coffee cup','snowman','balloon'],
    gChessTitle:'Chess with your pieces', gChessDesc:'You and Pix each draw your own pieces, then the game starts.',
    gChessBotDraw:'I draw my pieces first…', gChessYourTurn:'Done! Now draw yours.', gChessGo:'Draw your pieces',
    gPieceNames:['a pawn','a knight','a bishop','a rook','a queen','a king'], gDrawPiece:function(n){return 'Draw '+n;},
    gNextPiece:'Next', gStartGame:'Start the game', gDrawMore:'Draw the piece (at least a few pixels)', gReuse:'Use previous pieces',
    gYourMove:'Your move (you are at the bottom).', gThink:'Pix is thinking…', gCheckMsg:'Check! Protect your king.',
    gWin:'Checkmate, you won! 🎉', gLose:'Checkmate, I win this time. 😎', gDrawMsg:'Stalemate. A draw!',
    gRematch:'Rematch', gWins:function(n){return 'wins: '+n;},
    gUnoTitle:'UNO with your cards', gUnoDesc:'You and Pix draw your own cards (skip, reverse, +2, wild), then play UNO.',
    gUnoBotDraw:'I draw my special cards first…', gUnoYourTurn:'Done! Now draw yours.', gUnoGo:'Draw your cards',
    gUnoNames:['the “Skip” card','the “Reverse” card','the “+2” card','the “Wild” card'],
    gUYour:'Your turn. Play a card or draw from the deck.', gUBot:'Pix is thinking…', gUChoose:'Choose a color.',
    gUDrewPlay:'You drew a card you can play. Play it or pass.', gUDrewPass:'You drew a card, no move. Pix goes next.',
    gUBotDrew:'Pix drew a card. Your turn.', gUPass:'Pass', gUDraw:'Draw a card', gUCards:function(n){return 'Pix: '+n+(n===1?' card':' cards');},
    gUFx:function(k){return {skipBot:'Pix skips a turn, you play again.',skipMe:'You skip a turn, Pix plays again.',d2Bot:'Pix draws 2 cards, you play again.',d2Me:'You draw 2 cards, Pix plays again.',w4Bot:'Pix draws 4 cards, you play again.',w4Me:'You draw 4 cards, Pix plays again.'}[k];},
    gUWin:'You are out of cards, you win! 🎉', gULose:'Pix is out of cards. I win this time. 😎',
    displayLab:'Display name', displayErr:'Display name: 1 to 30 characters', userTaken:'That username is already taken',
    follow:'Follow', unfollow:'Unfollow', followersWord:'followers', followingWord:'following',
    switchTo:'Switch', activeWord:'active', addProfile:'Add profile', createProfile:'Create profile',
    profilesTitle:'Profiles on this device', profileCreated:'Profile created', myProfile:'My profile',
    tooBig:'This drawing is too big to post (too many strokes). Try a smaller canvas or fewer strokes.', moreBtn:'Show more',
    storageUsed:function(p){return 'Browser storage used: about '+p+'%';},
    loginTab:'Log in', signupTab:'Sign up', pwLab:'Password', loginBtn:'Log in', signupBtn:'Create account', logout:'Log out',
    loading:'Loading…', loadErr:'Could not load data. Check your connection and try again.',
    badLogin:'Wrong username or password.', pwShort:'Password must have at least 6 characters.',
    userRule:'Username: 2–20 characters, letters a–z, numbers, dot and _ (starts and ends with a letter or number).',
    confirmOn:'Account created, but Supabase wants email confirmation. Turn off “Confirm email” in the settings.',
    netErr:'Error: ', findTitle:'Find people', findPh:'Name or username', findBtn:'Search', noResults:'No results.',
    usernameFixed:'(cannot be changed)',
    accountsTitle:'Accounts on this device', savedAccs:'Saved accounts', addAccount:'Add account', removeAcc:'Remove', cancel:'Cancel',
    switchFail:'Login for that account has expired. Please log in again.',
    gModePick:'Who do you want to play against?', gVsBot:'Against Pix', gVsFriend:'Against a friend',
    gVsFriendDesc:'A friend is someone you follow who also follows you back.',
    gPickFriend:'Pick a friend to invite.',
    gNoFriends:'You have no friends to play with yet. A friend is someone you follow who also follows you back.',
    gInvite:'Invite', gFriendsTitle:'Games with friends', gKChess:'Chess', gKUno:'UNO',
    gStInvite:'invite for you', gStWaitAccept:'waiting for acceptance', gStDrawing:'drawing pieces and cards', gStYourTurn:'your turn', gStTheirTurn:'friend’s turn',
    gInviteText:function(n){return n+' invites you to a game.';}, gAccept:'Accept', gDecline:'Decline',
    gWaitAccept:'Waiting for your friend to accept…', gWaitDraw:'Waiting for your friend to finish drawing…',
    gGameGone:'This game no longer exists (your friend declined or deleted it).',
    gWaitFriend:'Waiting for your friend’s move…', gConflict:'The game changed, refreshing…',
    gVs:function(n){return 'Against: '+n;}, gBackGames:'Back to games',
    gDoneWin:'You won!', gDoneLose:'You lost.', gDoneDraw:'A draw.',
    gLoseF:'Checkmate, you lost.', gUWinF:'You are out of cards, you win! 🎉',
    gULoseF:'Your friend is out of cards. You lost.', gUDrewPassF:'You drew a card, no move. Your friend goes next.',
    gUFxF:function(k){return {skipBot:'Your friend skips a turn, you play again.',skipMe:'You skip a turn, your friend plays again.',d2Bot:'Your friend draws 2 cards, you play again.',d2Me:'You draw 2 cards, your friend plays again.',w4Bot:'Your friend draws 4 cards, you play again.',w4Me:'You draw 4 cards, your friend plays again.'}[k];},
    navSearch:'Search', navNotifs:'Notifications', notifTitle:'Notifications', notifEmpty:'No notifications yet.',
    notifFollow:function(n){return n+' now follows you.';}, notifLike:function(n){return n+' liked your drawing.';},
    notifComment:function(n){return n+' commented on your drawing.';}, notifInvite:function(n){return n+' invited you to a game.';},
    followBack:'Follow back', openWord:'Open', listFollowers:'Followers', listFollowing:'Following', listEmpty:'Nobody on this list yet.',
    modBtn:'Moderation', modTitle:'Moderation', modReason:'Ban reason (optional)', modBanned:'Banned accounts', modStaff:'Owner and admins',
    modBan:'Ban', modUnban:'Unban', modPurge:'Delete all content', modMakeAdmin:'Make admin', modRemoveAdmin:'Remove admin',
    modConfirm:'Confirm?', modDone:'Done.', modNone:'Nobody here.', stBanned:'banned', bannedMsg:'This account is banned.'
  }
}/*I18N_END*/;
function loadLang(){
  try{var l=localStorage.getItem(LANG_KEY);if(l==='sr'||l==='en')return l;}catch(e){}
  return 'sr';
}
var lang=loadLang();
function t(k,a){
  var s=I18N[lang][k];
  if(s===undefined)s=I18N.sr[k];
  if(typeof s==='function')return s(a);
  return s===undefined?k:s;
}
function applyStatic(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(function(e){e.textContent=t(e.getAttribute('data-i18n'));});
  document.querySelectorAll('[data-i18n-ph]').forEach(function(e){e.placeholder=t(e.getAttribute('data-i18n-ph'));});
  document.querySelectorAll('[data-i18n-aria]').forEach(function(e){e.setAttribute('aria-label',t(e.getAttribute('data-i18n-aria')));});
  var lb=$('#lang');lb.textContent=(lang==='sr')?'EN':'SR';lb.setAttribute('aria-label',t('langAria'));
  syncThemeBtn();
  updateUI();
}
function setLang(l){
  lang=l;
  try{localStorage.setItem(LANG_KEY,l);}catch(e){}
  applyStatic();
  if(!me){renderAuth();return;}
  if(!$('#v-feed').hidden)renderFeed();
  if(!$('#v-games').hidden)renderGames();
  if(!$('#v-profile').hidden)renderProfile();
}

/* ---------- Supabase (online podaci) ---------- */
var SB_URL='https://zwtvmcjqxstzlzogqbgs.supabase.co';
var SB_KEY='sb_publishable_o8JlpFOfDJhkrABCFnATzw_Jc0Reon1';
var MAIL='artonline.app'; /* prijava je username+lozinka, a iza kulisa je email username@MAIL */
var sb=window.supabase?window.supabase.createClient(SB_URL,SB_KEY):null;
var me=null,pc={},viewId=null,feedExtra=null,feedLimit=10,feedTok=0,profTok=0,pendingScroll=null;
function okUser(x){return typeof x==='string'&&x.length>=2&&x.length<=20&&x.indexOf('..')<0&&/^[A-Za-z0-9]([A-Za-z0-9._]*[A-Za-z0-9])?$/.test(x);}
function emailOf(u){return u.toLowerCase()+'@'+MAIL;}
function errT(e){return t('netErr')+(e&&e.message?e.message:'');}
function rowProf(r){return {id:r.id,username:r.username,display:r.display_name,avatar:r.avatar_url||'',following:[],role:r.role||'user',banned:!!r.banned};}
function isStaff(){return !!me&&(me.role==='owner'||me.role==='admin');}
function tagEl(pr){return pr&&pr.role==='owner'?el('span','tag','OWNER 👑'):null;}
function nameLine(pr){
  var d=el('div','nline');d.appendChild(el('b',null,pr.display));
  var g=tagEl(pr);if(g)d.appendChild(g);
  return d;
}
function prof(id){return pc[id]||{id:'',username:'?',display:'?',avatar:'',following:[],role:'user',banned:false};}
function avatarEl(cls,src,name){
  var a=el('div','av'+(cls?' '+cls:''));
  if(src){var im=document.createElement('img');im.src=src;im.alt='';a.appendChild(im);}
  else a.textContent=(name||'?').charAt(0).toUpperCase();
  return a;
}
function avatarFor(cls,p){return avatarEl(cls,p.avatar,p.display);}
function fetchProfiles(ids){
  var need=[];
  ids.forEach(function(i){if(i&&!pc[i]&&need.indexOf(i)<0)need.push(i);});
  if(!need.length)return Promise.resolve();
  return sb.from('profiles').select('*').in('id',need).then(function(r){
    if(r.error)throw r.error;
    (r.data||[]).forEach(function(x){pc[x.id]=rowProf(x);});
  });
}
function rowToPost(r){
  return {id:r.id,a:r.author_id,v:2,n:r.n,pal:r.pal,steps:r.steps,caption:r.caption||'',t:Date.parse(r.created_at),
    likedBy:(r.likes||[]).map(function(l){return l.user_id;}),
    comments:(r.comments||[]).map(function(c){return {id:c.id,a:c.author_id,t:Date.parse(c.created_at),text:c.body||'',img:c.img_url||''};})};
}
var POST_SEL='id,author_id,n,pal,steps,caption,created_at,likes(user_id),comments(id,author_id,body,img_url,created_at)';
function loadFeed(ids,limit){
  return sb.from('posts').select(POST_SEL).in('author_id',ids)
    .order('created_at',{ascending:false}).order('created_at',{referencedTable:'comments',ascending:true})
    .range(0,limit).then(function(r){
      if(r.error)throw r.error;
      var ps=(r.data||[]).map(rowToPost),need=[];
      ps.forEach(function(p){need.push(p.a);p.comments.forEach(function(c){need.push(c.a);});});
      return fetchProfiles(need).then(function(){return ps;});
    });
}
function publishPost(nn,pk,caption){
  return sb.from('posts').insert({author_id:me.id,n:nn,pal:pk.pal,steps:pk.steps,caption:caption}).select('id').single()
    .then(function(r){if(r.error)throw r.error;return r.data;});
}
function uploadImage(dataUrl,prefix){
  return fetch(dataUrl).then(function(r){return r.blob();}).then(function(b){
    var path=me.id+'/'+prefix+'-'+Date.now()+'.jpg';
    return sb.storage.from('images').upload(path,b,{contentType:'image/jpeg'}).then(function(r){
      if(r.error)throw r.error;
      return sb.storage.from('images').getPublicUrl(path).data.publicUrl;
    });
  });
}
function loadMe(){
  return sb.auth.getSession().then(function(r){
    var s=r.data&&r.data.session;if(!s)return null;
    return Promise.all([
      sb.from('profiles').select('*').eq('id',s.user.id).single(),
      sb.from('follows').select('followee_id').eq('follower_id',s.user.id)
    ]).then(function(a){
      if(a[0].error)throw a[0].error;
      if(!a[0].data)return null;
      var p=rowProf(a[0].data);
      p.following=(a[1].data||[]).map(function(x){return x.followee_id;});
      pc[p.id]=p;me=p;return p;
    });
  });
}
function toggleFollow(id){
  var k=me.following.indexOf(id);
  var q=k>=0?sb.from('follows').delete().eq('follower_id',me.id).eq('followee_id',id)
            :sb.from('follows').insert({follower_id:me.id,followee_id:id});
  return q.then(function(r){
    if(r.error){toast(errT(r.error));return;}
    if(k>=0)me.following.splice(k,1);else me.following.push(id);
  });
}

/* ---------- prijava i nalozi na uređaju ---------- */
var ACC_KEY='artonline_accounts_v1';
function loadAccs(){
  try{
    var r=JSON.parse(localStorage.getItem(ACC_KEY)||'[]');
    return Array.isArray(r)?r.filter(function(a){return a&&typeof a.id==='string'&&typeof a.rt==='string';}):[];
  }catch(e){return [];}
}
function saveAccs(l){try{localStorage.setItem(ACC_KEY,JSON.stringify(l));}catch(e){}}
function rememberAcc(session){
  if(!session||!session.user||!me||session.user.id!==me.id)return;
  var l=loadAccs().filter(function(a){return a.id!==me.id;});
  l.unshift({id:me.id,username:me.username,display:me.display,avatar:me.avatar,rt:session.refresh_token});
  saveAccs(l.slice(0,8));
}
function forgetAcc(id){saveAccs(loadAccs().filter(function(a){return a.id!==id;}));}
if(sb)sb.auth.onAuthStateChange(function(ev,session){if(session)rememberAcc(session);});
function switchAcc(a){
  sb.auth.refreshSession({refresh_token:a.rt}).then(function(r){
    if(r.error||!r.data||!r.data.session){forgetAcc(a.id);toast(t('switchFail'));if(me)renderProfile();else showAuth();return;}
    me=null;
    return loadMe().then(function(p){if(p)enter();else showAuth();});
  }).catch(function(e){toast(errT(e));});
}
function showAuth(add){
  if(!add)me=null;
  renderAuth.add=!!add;
  document.body.classList.add('guest');
  ['feed','search','create','games','notifs','profile'].forEach(function(k){$('#v-'+k).hidden=true;});
  stopNotifs();
  $('#auth').hidden=false;renderAuth();
}
function enter(){
  if(me&&me.banned){
    var bid=me.id;
    sb.auth.signOut({scope:'local'}).then(function(){forgetAcc(bid);showAuth();toast(t('bannedMsg'));});
    return;
  }
  document.body.classList.remove('guest');$('#auth').hidden=true;
  viewId=null;feedExtra=null;feedLimit=10;show('feed');
  sb.auth.getSession().then(function(r){rememberAcc(r.data&&r.data.session);});
  startNotifs();
}
function accRow(a,btnLabel,fn){
  var r=el('div','acc');
  var who=el('div','who');who.appendChild(avatarEl('sm',a.avatar,a.display));
  var nm=el('div','nm');nm.appendChild(el('b',null,a.display));nm.appendChild(el('span','mut','@'+a.username));
  who.appendChild(nm);r.appendChild(who);
  if(btnLabel){var b=el('button','tb',btnLabel);b.type='button';b.addEventListener('click',fn);r.appendChild(b);}
  return r;
}
function renderAuth(){
  var box=$('#auth');box.innerHTML='';
  var mode=renderAuth.mode||'in';
  var panel=el('div','panel');
  var tabs=el('div','row');tabs.style.marginTop='0';
  [['in','loginTab'],['up','signupTab']].forEach(function(x){
    var b=el('button','tb'+(mode===x[0]?' on':''),t(x[1]));b.type='button';
    b.addEventListener('click',function(){renderAuth.mode=x[0];renderAuth();});
    tabs.appendChild(b);
  });
  panel.appendChild(tabs);
  function field(label,type,max,ac){
    panel.appendChild(el('div','lab',label));
    var i=document.createElement('input');
    i.type=type;i.maxLength=max;i.autocomplete=ac;i.setAttribute('aria-label',label);
    panel.appendChild(i);return i;
  }
  var un=field(t('usernameLab'),'text',20,'username');
  var dn=mode==='up'?field(t('displayLab'),'text',30,'nickname'):null;
  var pw=field(t('pwLab'),'password',72,mode==='up'?'new-password':'current-password');
  var msg=el('div','hint');msg.style.minHeight='18px';
  var go=el('button','primary',t(mode==='up'?'signupBtn':'loginBtn'));go.type='button';
  function submit(){
    var u=un.value.trim(),pass=pw.value,d=dn?dn.value.trim():'';
    if(!okUser(u)){msg.textContent=t('userRule');return;}
    if(pass.length<6){msg.textContent=t('pwShort');return;}
    if(dn&&(!d||d.length>30)){msg.textContent=t('displayErr');return;}
    go.disabled=true;msg.textContent=t('loading');
    var q=mode==='up'
      ?sb.auth.signUp({email:emailOf(u),password:pass,options:{data:{username:u,display_name:d}}})
      :sb.rpc('login_email',{u:u}).then(function(r){
        if(r.error||!r.data)return {error:{message:'bad'},data:{}};
        return sb.auth.signInWithPassword({email:r.data,password:pass});
      });
    q.then(function(r){
      go.disabled=false;
      if(r.error){msg.textContent=/banned/i.test(r.error.message)?t('bannedMsg'):/already|registered|database error/i.test(r.error.message)?t('userTaken'):(mode==='in'?t('badLogin'):errT(r.error));return;}
      if(!r.data.session){msg.textContent=t('confirmOn');return;}
      return loadMe().then(function(pr){if(pr)enter();else msg.textContent=t('loadErr');});
    }).catch(function(e){go.disabled=false;msg.textContent=errT(e);});
  }
  go.addEventListener('click',submit);
  [un,dn,pw].forEach(function(i){if(i)i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();submit();}});});
  panel.appendChild(msg);panel.appendChild(go);
  if(renderAuth.add){
    var cn=el('button','tb',t('cancel'));cn.type='button';cn.style.marginTop='10px';
    cn.addEventListener('click',enter);panel.appendChild(cn);
  }
  box.appendChild(panel);
  var saved=loadAccs().filter(function(a){return !me||a.id!==me.id;});
  if(saved.length){
    var sp=el('div','panel');sp.appendChild(el('div','lab',t('savedAccs')));
    saved.forEach(function(a){sp.appendChild(accRow(a,t('switchTo'),function(){switchAcc(a);}));});
    box.appendChild(sp);
  }
}
function buildAccounts(){
  var box=el('div','panel accs');
  box.appendChild(el('div','lab',t('accountsTitle')));
  var l=loadAccs().filter(function(a){return a.id!==me.id;});
  var cur=accRow(me,null,null);cur.appendChild(el('span','mut',t('activeWord')));box.appendChild(cur);
  l.forEach(function(a){
    var r=accRow(a,t('switchTo'),function(){switchAcc(a);});
    var x=el('button','ghost',t('removeAcc'));x.type='button';
    x.addEventListener('click',function(){forgetAcc(a.id);renderProfile();});
    r.appendChild(x);box.appendChild(r);
  });
  var add=el('button','tb',t('addAccount'));add.type='button';add.style.marginTop='10px';
  add.addEventListener('click',function(){showAuth(true);});
  box.appendChild(add);
  return box;
}

function toast(m){
  var t=$('#toast');t.textContent=m;t.classList.add('on');
  clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on');},2400);
}

/* ---------- navigation ---------- */
var playing=[];
function stopAll(){playing.forEach(function(c){clearTimeout(c._t);});playing=[];}
function show(v){
  stopAll();stopGames();
  ['feed','search','create','games','notifs','profile'].forEach(function(k){$('#v-'+k).hidden=(k!==v);});
  document.querySelectorAll('nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v===v);});
  if(v==='feed')renderFeed();
  if(v==='search')renderSearch();
  if(v==='games')renderGames();
  if(v==='notifs')renderNotifs();
  if(v==='profile')renderProfile();
  window.scrollTo(0,0);
}
document.querySelectorAll('nav button').forEach(function(b){b.addEventListener('click',function(){viewId=null;feedExtra=null;feedLimit=10;show(b.dataset.v);});});

/* ---------- canvas helpers ---------- */
function cellFor(n){return Math.max(1,Math.floor(512/n));}
function paintCell(ctx,n,cell,i,color){
  ctx.fillStyle=color||'#ffffff';
  ctx.fillRect((i%n)*cell,Math.floor(i/n)*cell,cell,cell);
}
function postCanvas(p){
  var c=document.createElement('canvas'),cell=cellFor(p.n);
  c.width=c.height=p.n*cell;
  var ctx=c.getContext('2d');
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);
  p.steps.forEach(function(s){for(var j=1;j<s.length;j++)paintCell(ctx,p.n,cell,s[j],p.pal[s[0]]);});
  return c;
}

/* ---------- speedpaint replay ---------- */
function replay(p,c,btn){
  clearTimeout(c._t);
  var cell=cellFor(p.n),ctx=c.getContext('2d'),k=0,total=p.steps.length;
  var delay=Math.min(120,Math.max(15,Math.round(6000/Math.max(1,total))));
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);
  btn.disabled=true;btn.textContent=t('drawing');
  if(playing.indexOf(c)<0)playing.push(c);
  function tick(){
    if(k>=total){
      btn.disabled=false;btn.textContent='▶ Speedpaint';
      playing=playing.filter(function(x){return x!==c;});
      return;
    }
    var st=p.steps[k];
    for(var j=1;j<st.length;j++)paintCell(ctx,p.n,cell,st[j],p.pal[st[0]]);
    k++;
    c._t=setTimeout(tick,delay);
  }
  c._t=setTimeout(tick,250);
}

/* ---------- slike (smanjivanje) ---------- */
function fileToDataUrl(f,max,cb){
  if(!f||f.type.indexOf('image/')!==0){toast(t('errNotImage'));return;}
  var fr=new FileReader();
  fr.onerror=function(){toast(t('errRead'));};
  fr.onload=function(){
    var im=new Image();
    im.onerror=function(){toast(t('errLoad'));};
    im.onload=function(){
      var w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,max/Math.max(w,h));
      var cw=Math.max(1,Math.round(w*k)),ch=Math.max(1,Math.round(h*k));
      var c=document.createElement('canvas');c.width=cw;c.height=ch;
      var x=c.getContext('2d');
      x.fillStyle='#ffffff';x.fillRect(0,0,cw,ch);
      x.drawImage(im,0,0,cw,ch);
      cb(c.toDataURL('image/jpeg',0.7));
    };
    im.src=fr.result;
  };
  fr.readAsDataURL(f);
}

/* ---------- komentari ---------- */
function buildComments(p,onCount){
  var box=el('div','csec');
  var list=el('div','clist');
  var draftImg='';

  function renderList(){
    list.innerHTML='';
    if(!p.comments.length){list.appendChild(el('div','mut',t('noComments')));return;}
    p.comments.forEach(function(c){
      var r=el('div','cm');
      var au=prof(c.a);r.appendChild(avatarFor('sm',au));
      var body=el('div','cm-body');
      var line=el('div');
      line.appendChild(el('b',null,au.display));
      var tg=tagEl(au);if(tg)line.appendChild(tg);
      line.appendChild(document.createTextNode(' '+(c.text||'')));
      body.appendChild(line);
      if(typeof c.img==='string'&&c.img.indexOf('https://')===0){
        var im=document.createElement('img');
        im.className='cimg';im.src=c.img;im.alt=t('commentImgAlt');im.loading='lazy';
        body.appendChild(im);
      }
      var meta=el('div','cm-meta');
      meta.appendChild(el('span','mut',ago(c.t||Date.now())));
      var d=el('button','ghost cm-del',t('del'));d.type='button';
      d.addEventListener('click',function(){
        d.disabled=true;
        sb.from('comments').delete().eq('id',c.id).then(function(r){
          if(r.error){d.disabled=false;toast(errT(r.error));return;}
          var k=p.comments.indexOf(c);if(k>=0)p.comments.splice(k,1);
          renderList();onCount();
        });
      });
      if(c.a===me.id||p.a===me.id||isStaff())meta.appendChild(d);
      body.appendChild(meta);
      r.appendChild(body);list.appendChild(r);
    });
  }
  renderList();
  box.appendChild(list);

  var comp=el('div','ccomp');
  var prevWrap=el('div','cprev');prevWrap.hidden=true;
  function setDraft(v){
    draftImg=v;prevWrap.innerHTML='';
    if(v){
      var im=document.createElement('img');im.src=v;im.alt=t('selectedImgAlt');
      var x=el('button',null,'✕');x.type='button';x.setAttribute('aria-label',t('removeImg'));
      x.addEventListener('click',function(){setDraft('');});
      prevWrap.appendChild(im);prevWrap.appendChild(x);
    }
    prevWrap.hidden=!v;
  }
  comp.appendChild(prevWrap);

  var row=el('div','crowin');
  var inp=document.createElement('input');
  inp.type='text';inp.maxLength=300;inp.placeholder=t('commentPh');
  inp.setAttribute('aria-label',t('commentAria'));
  var file=document.createElement('input');
  file.type='file';file.accept='image/*';file.hidden=true;
  file.addEventListener('change',function(){
    var f=file.files&&file.files[0];
    file.value='';
    if(!f)return;
    fileToDataUrl(f,360,setDraft);
  });
  var att=el('button','tb attach','🖼');att.type='button';att.setAttribute('aria-label',t('attachAria'));
  att.addEventListener('click',function(){file.click();});
  var send=el('button','pill',t('send'));send.type='button';

  function submit(){
    var text=inp.value.trim();
    if(!text&&!draftImg){toast(t('needCommentOrImg'));return;}
    send.disabled=true;
    var up=draftImg?uploadImage(draftImg,'c'):Promise.resolve('');
    up.then(function(url){
      return sb.from('comments').insert({post_id:p.id,author_id:me.id,body:text,img_url:url||null}).select('id,created_at').single().then(function(r){
        if(r.error)throw r.error;
        p.comments.push({id:r.data.id,a:me.id,t:Date.parse(r.data.created_at),text:text,img:url});
        inp.value='';setDraft('');renderList();onCount();
      });
    }).catch(function(e){toast(errT(e));}).then(function(){send.disabled=false;});
  }
  send.addEventListener('click',submit);
  inp.addEventListener('keydown',function(e){
    if(e.key==='Enter'&&!e.isComposing){e.preventDefault();submit();}
  });

  row.appendChild(att);row.appendChild(inp);row.appendChild(send);row.appendChild(file);
  comp.appendChild(row);box.appendChild(comp);
  return box;
}

/* ---------- feed ---------- */
function ago(ts){
  var s=(Date.now()-ts)/1000;
  if(s<60)return t('justNow');
  if(s<3600)return t('minAgo',Math.floor(s/60));
  if(s<86400)return t('hAgo',Math.floor(s/3600));
  return t('dAgo',Math.floor(s/86400));
}
function openProfile(id){viewId=id;feedExtra=null;show('profile');}
function buildPost(p){
  var au=prof(p.a);
  var art=el('article','post');art.id='p'+p.id;
  var head=el('div','ph');
  var who=el('button','who');who.type='button';
  who.appendChild(avatarFor('',au));
  var nm=el('div','nm');nm.appendChild(nameLine(au));nm.appendChild(el('span','mut','@'+au.username+' · '+ago(p.t)));
  who.appendChild(nm);who.addEventListener('click',function(){openProfile(p.a);});
  head.appendChild(who);
  if(p.a===me.id||isStaff()){
    var del=el('button','ghost',t('del'));del.type='button';
    del.addEventListener('click',function(){
      del.disabled=true;
      sb.from('posts').delete().eq('id',p.id).then(function(r){
        if(r.error){del.disabled=false;toast(errT(r.error));return;}
        renderFeed();toast(t('postDeleted'));
      });
    });
    head.appendChild(del);
  }
  art.appendChild(head);

  var cv=postCanvas(p);cv.className='pcv';art.appendChild(cv);

  var acts=el('div','pa');
  var like=el('button','like');like.type='button';like.setAttribute('aria-label',t('like'));
  var play=el('button','pill','▶ Speedpaint');play.type='button';
  acts.appendChild(like);acts.appendChild(play);art.appendChild(acts);

  var txt=el('div','pt');
  var cnt=el('b');txt.appendChild(cnt);
  if(p.caption){var cp=el('p');cp.appendChild(el('b',null,au.display+' '));cp.appendChild(document.createTextNode(p.caption));txt.appendChild(cp);}
  var csec=buildComments(p,updC);
  csec.hidden=true;
  var cbtn=el('button','ghost cbtn');cbtn.type='button';
  function updC(){
    var k=p.comments.length;
    cbtn.textContent=csec.hidden?t('commentsN',k):t('hideCommentsN',k);
  }
  cbtn.addEventListener('click',function(){csec.hidden=!csec.hidden;updC();});
  txt.appendChild(cbtn);
  art.appendChild(txt);
  art.appendChild(csec);
  updC();

  function upd(){
    var liked=p.likedBy.indexOf(me.id)>=0;
    like.textContent=liked?'♥':'♡';like.classList.toggle('liked',liked);
    cnt.textContent=t('likeCount',p.likedBy.length);
  }
  upd();
  like.addEventListener('click',function(){
    var k=p.likedBy.indexOf(me.id);
    var q=k>=0?sb.from('likes').delete().eq('post_id',p.id).eq('user_id',me.id)
              :sb.from('likes').insert({post_id:p.id,user_id:me.id});
    if(k>=0)p.likedBy.splice(k,1);else p.likedBy.push(me.id);
    upd();
    q.then(function(r){
      if(!r.error)return;
      if(k>=0)p.likedBy.push(me.id);else p.likedBy.splice(p.likedBy.indexOf(me.id),1);
      upd();toast(errT(r.error));
    });
  });
  play.addEventListener('click',function(){replay(p,cv,play);});
  return art;
}
function renderFeed(){
  stopAll();
  var box=$('#v-feed');box.innerHTML='';
  box.appendChild(el('div','empty mut',t('loading')));
  var ids=[me.id].concat(me.following);
  if(feedExtra&&ids.indexOf(feedExtra)<0)ids.push(feedExtra);
  var tok=++feedTok;
  loadFeed(ids,feedLimit).then(function(ps){
    if(tok!==feedTok)return;
    box.innerHTML='';
    if(!ps.length){
      var e=el('div','empty');
      e.appendChild(el('h2',null,t('emptyTitle')));
      e.appendChild(el('p',null,t('emptyText')));
      var b=el('button','primary',t('emptyBtn'));b.type='button';
      b.addEventListener('click',function(){show('create');});
      e.appendChild(b);box.appendChild(e);return;
    }
    ps.slice(0,feedLimit).forEach(function(p){box.appendChild(buildPost(p));});
    if(ps.length>feedLimit){
      var mb=el('button','tb',t('moreBtn'));mb.type='button';mb.style.cssText='display:block;margin:6px auto 0';
      mb.addEventListener('click',function(){feedLimit+=10;renderFeed();});
      box.appendChild(mb);
    }
    if(pendingScroll){
      var node=document.getElementById('p'+pendingScroll);pendingScroll=null;
      if(node)node.scrollIntoView();
    }
  }).catch(function(e){
    if(tok!==feedTok)return;
    box.innerHTML='';box.appendChild(el('div','empty',t('loadErr')+(e&&e.message?' ('+e.message+')':'')));
  });
}

/* ---------- uređivanje profila ---------- */
function buildProfileEditor(pr){
  var box=el('div','panel pedit');
  var draft=pr.avatar||'';

  box.appendChild(el('div','lab',t('displayLab')));
  var dn=document.createElement('input');
  dn.type='text';dn.maxLength=30;dn.value=pr.display;
  dn.setAttribute('aria-label',t('displayLab'));
  box.appendChild(dn);

  box.appendChild(el('div','lab',t('usernameLab')));
  var uin=document.createElement('input');
  uin.type='text';uin.maxLength=20;uin.value=pr.username;uin.autocomplete='off';
  uin.setAttribute('aria-label',t('usernameLab'));
  box.appendChild(uin);

  box.appendChild(el('div','lab',t('avatarLab')));
  var row=el('div','prow');
  var prev=el('div','prev');
  function drawPrev(){prev.innerHTML='';prev.appendChild(avatarEl('big',draft,dn.value.trim()||pr.username));}
  drawPrev();
  dn.addEventListener('input',drawPrev);

  var file=document.createElement('input');
  file.type='file';file.accept='image/*';file.setAttribute('aria-label',t('chooseImg'));
  file.addEventListener('change',function(){
    var f=file.files&&file.files[0];
    if(!f)return;
    if(f.type.indexOf('image/')!==0){toast(t('errNotImage'));file.value='';return;}
    var fr=new FileReader();
    fr.onerror=function(){toast(t('errRead'));};
    fr.onload=function(){
      var im=new Image();
      im.onerror=function(){toast(t('errLoad'));};
      im.onload=function(){
        var S=128,c=document.createElement('canvas');
        c.width=c.height=S;
        var x=c.getContext('2d');
        x.fillStyle='#ffffff';x.fillRect(0,0,S,S);
        var w=im.naturalWidth,h=im.naturalHeight,m=Math.min(w,h);
        x.drawImage(im,(w-m)/2,(h-m)/2,m,m,0,0,S,S);
        draft=c.toDataURL('image/jpeg',0.75);
        drawPrev();
      };
      im.src=fr.result;
    };
    fr.readAsDataURL(f);
    file.value='';
  });
  var rm=el('button','tb',t('removePic'));rm.type='button';
  rm.addEventListener('click',function(){draft='';drawPrev();});
  var ctl=el('div','pctl');ctl.appendChild(file);ctl.appendChild(rm);
  row.appendChild(prev);row.appendChild(ctl);box.appendChild(row);

  var sv=el('button','primary',t('saveProfile'));sv.type='button';
  sv.addEventListener('click',function(){
    var disp=dn.value.trim(),un=uin.value.trim();
    if(!disp||disp.length>30){toast(t('displayErr'));return;}
    if(!okUser(un)){toast(t('userRule'));return;}
    sv.disabled=true;
    var up=(draft&&draft.indexOf('data:')===0)?uploadImage(draft,'avatar'):Promise.resolve(draft);
    up.then(function(url){
      return sb.from('profiles').update({username:un,display_name:disp,avatar_url:url||null}).eq('id',me.id).then(function(r){
        if(r.error)throw r.error;
        pr.username=un;pr.display=disp;pr.avatar=url||'';
        renderProfile();toast(t('profileSaved'));
      });
    }).catch(function(e){
      toast(e&&e.code==='23505'?t('userTaken'):e&&e.code==='23514'?t('userRule'):errT(e));
    }).then(function(){sv.disabled=false;});
  });
  box.appendChild(sv);
  return box;
}

function buildFind(){
  var box=el('div','panel finds');
  box.appendChild(el('div','lab',t('findTitle')));
  var row=el('div','crowin');
  var inp=document.createElement('input');
  inp.type='text';inp.maxLength=30;inp.placeholder=t('findPh');inp.setAttribute('aria-label',t('findTitle'));
  var go=el('button','tb',t('findBtn'));go.type='button';
  row.appendChild(inp);row.appendChild(go);box.appendChild(row);
  var out=el('div');box.appendChild(out);
  function search(){
    var q=inp.value.replace(/[,()%*\\_]/g,'').trim();
    out.innerHTML='';
    if(!q)return;
    sb.from('profiles').select('*').or('username.ilike.%'+q+'%,display_name.ilike.%'+q+'%').neq('id',me.id).limit(10).then(function(r){
      if(r.error){toast(errT(r.error));return;}
      out.innerHTML='';
      var rows=r.data||[];
      if(!rows.length){out.appendChild(el('div','mut',t('noResults')));return;}
      rows.forEach(function(x){
        var pr=rowProf(x);pc[pr.id]=pr;
        var r2=el('div','acc');
        var who=el('button','who');who.type='button';who.appendChild(avatarFor('sm',pr));
        var nm=el('div','nm');nm.appendChild(nameLine(pr));nm.appendChild(el('span','mut','@'+pr.username));
        who.appendChild(nm);who.addEventListener('click',function(){openProfile(pr.id);});
        var fb=el('button','tb');fb.type='button';
        function lbl(){fb.textContent=t(me.following.indexOf(pr.id)>=0?'unfollow':'follow');}
        lbl();
        fb.addEventListener('click',function(){fb.disabled=true;toggleFollow(pr.id).then(function(){fb.disabled=false;lbl();});});
        r2.appendChild(who);r2.appendChild(fb);out.appendChild(r2);
      });
    });
  }
  go.addEventListener('click',search);
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();search();}});
  return box;
}

/* ---------- profile ---------- */
function count(q){return q.then(function(r){return r.count||0;});}
function renderProfile(){
  var box=$('#v-profile');box.innerHTML='';
  box.appendChild(el('div','empty mut',t('loading')));
  var id=viewId||me.id,tok=++profTok;
  Promise.all([
    fetchProfiles([id]),
    loadFeed([id],59),
    count(sb.from('follows').select('*',{count:'exact',head:true}).eq('followee_id',id)),
    count(sb.from('follows').select('*',{count:'exact',head:true}).eq('follower_id',id))
  ]).then(function(a){
    if(tok!==profTok)return;
    var pr=pc[id];
    if(!pr){viewId=null;renderProfile();return;}
    drawProfile(box,pr,a[1],a[2],a[3]);
  }).catch(function(e){
    if(tok!==profTok)return;
    box.innerHTML='';box.appendChild(el('div','empty',t('loadErr')+(e&&e.message?' ('+e.message+')':'')));
  });
}
function drawProfile(box,pr,ps,fN,gN){
  box.innerHTML='';
  var mine=pr.id===me.id;
  var likes=ps.reduce(function(a,p){return a+p.likedBy.length;},0);
  var pf=el('div','pf');pf.appendChild(avatarFor('',pr));
  var info=el('div');
  info.appendChild(nameLine(pr));
  info.appendChild(el('div','mut','@'+pr.username));
  var st=el('div','stats');
  [[ps.length,t('drawingsWord')],[likes,t('likesWord')],[fN,t('followersWord'),'followers'],[gN,t('followingWord'),'following']].forEach(function(x){
    var s=el(x[2]?'button':'span',x[2]?'lnk':null);if(x[2])s.type='button';
    s.appendChild(el('strong',null,String(x[0])));s.appendChild(document.createTextNode(' '+x[1]));
    if(x[2])s.addEventListener('click',function(){showUserList(pr,x[2]);});
    st.appendChild(s);
  });
  info.appendChild(st);
  var btns=el('div','row');btns.style.marginTop='8px';
  info.appendChild(btns);pf.appendChild(info);box.appendChild(pf);
  if(mine){
    var eb=el('button','tb',t('editProfile'));eb.type='button';btns.appendChild(eb);
    var lo=el('button','tb',t('logout'));lo.type='button';btns.appendChild(lo);
    if(isStaff()){
      var mb=el('button','tb',t('modBtn'));mb.type='button';btns.appendChild(mb);
      mb.addEventListener('click',renderAdmin);
    }
    lo.addEventListener('click',function(){
      var id=me.id;
      sb.auth.signOut({scope:'local'}).then(function(){forgetAcc(id);showAuth();});
    });
    var pe=buildProfileEditor(pr);pe.hidden=true;box.appendChild(pe);
    eb.addEventListener('click',function(){pe.hidden=!pe.hidden;});
    box.appendChild(buildAccounts());
  }else{
    var fb=el('button','tb on',t(me.following.indexOf(pr.id)>=0?'unfollow':'follow'));fb.type='button';
    fb.addEventListener('click',function(){fb.disabled=true;toggleFollow(pr.id).then(renderProfile);});
    var bk=el('button','tb',t('myProfile'));bk.type='button';
    bk.addEventListener('click',function(){viewId=null;renderProfile();});
    btns.appendChild(fb);btns.appendChild(bk);
  }
  var g=el('div','grid');
  ps.forEach(function(p){
    var b=el('button');b.type='button';b.setAttribute('aria-label',t('openDrawing'));
    b.appendChild(postCanvas(p));
    b.addEventListener('click',function(){
      feedExtra=p.a;feedLimit=60;pendingScroll=p.id;show('feed');
    });
    g.appendChild(b);
  });
  box.appendChild(g);
}

/* ---------- liste pratilaca, pretraga, obavještenja ---------- */
function userRow(pr){
  var r=el('div','acc');
  var who=el('button','who');who.type='button';who.appendChild(avatarFor('sm',pr));
  var nm=el('div','nm');nm.appendChild(nameLine(pr));nm.appendChild(el('span','mut','@'+pr.username));
  who.appendChild(nm);who.addEventListener('click',function(){openProfile(pr.id);});
  r.appendChild(who);
  if(pr.id!==me.id)r.appendChild(followBtn(pr.id,'follow'));
  return r;
}
function followBtn(id,offKey){
  var fb=el('button','tb');fb.type='button';
  function lbl(){fb.textContent=t(me.following.indexOf(id)>=0?'unfollow':offKey);}
  lbl();
  fb.addEventListener('click',function(){fb.disabled=true;toggleFollow(id).then(function(){fb.disabled=false;lbl();});});
  return fb;
}
function showUserList(pr,kind){
  var box=$('#v-profile');box.innerHTML='';
  var panel=el('div','panel');
  var h=el('div','ghead');
  var bk=el('button','ghost','← '+t('gBack'));bk.type='button';bk.addEventListener('click',renderProfile);
  h.appendChild(bk);h.appendChild(el('b',null,t(kind==='followers'?'listFollowers':'listFollowing')+' · @'+pr.username));
  panel.appendChild(h);
  var out=el('div','mut',t('loading'));panel.appendChild(out);box.appendChild(panel);
  var col=kind==='followers'?'follower_id':'followee_id',flt=kind==='followers'?'followee_id':'follower_id';
  sb.from('follows').select(col).eq(flt,pr.id).order('created_at',{ascending:false}).limit(200).then(function(r){
    if(r.error)throw r.error;
    var ids=(r.data||[]).map(function(x){return x[col];});
    return fetchProfiles(ids).then(function(){
      out.innerHTML='';out.className='';
      if(!ids.length){out.className='mut';out.textContent=t('listEmpty');return;}
      ids.forEach(function(id){out.appendChild(userRow(prof(id)));});
    });
  }).catch(function(e){out.textContent=errT(e);});
}
function renderSearch(){
  var box=$('#v-search');box.innerHTML='';
  box.appendChild(buildFind());
}

var ntTimer=null;
function seenKey(){return 'artonline_seen_'+me.id;}
function setSeen(ts){try{localStorage.setItem(seenKey(),String(ts));}catch(e){}}
function getSeen(){
  var v=null;
  try{v=localStorage.getItem(seenKey());}catch(e){}
  if(v===null){var n=Date.now();setSeen(n);return n;}
  return +v||0;
}
function loadNotifs(){
  var m=me.id;
  return Promise.all([
    sb.from('follows').select('follower_id,created_at').eq('followee_id',m).order('created_at',{ascending:false}).limit(30),
    sb.from('likes').select('user_id,post_id,created_at,posts!inner(author_id)').eq('posts.author_id',m).neq('user_id',m).order('created_at',{ascending:false}).limit(30),
    sb.from('comments').select('id,author_id,post_id,body,img_url,created_at,posts!inner(author_id)').eq('posts.author_id',m).neq('author_id',m).order('created_at',{ascending:false}).limit(30),
    sb.from('games').select('id,kind,p1,created_at').eq('p2',m).eq('status','invited').order('created_at',{ascending:false}).limit(20)
  ]).then(function(a){
    a.forEach(function(r){if(r.error)throw r.error;});
    var items=[];
    (a[0].data||[]).forEach(function(x){items.push({k:'follow',u:x.follower_id,t:Date.parse(x.created_at)});});
    (a[1].data||[]).forEach(function(x){items.push({k:'like',u:x.user_id,post:x.post_id,t:Date.parse(x.created_at)});});
    (a[2].data||[]).forEach(function(x){items.push({k:'comment',u:x.author_id,post:x.post_id,text:x.body||'',img:!!x.img_url,t:Date.parse(x.created_at)});});
    (a[3].data||[]).forEach(function(x){items.push({k:'invite',u:x.p1,game:x.id,kind:x.kind,t:Date.parse(x.created_at)});});
    items.sort(function(p,q){return q.t-p.t;});
    items=items.slice(0,50);
    return fetchProfiles(items.map(function(i){return i.u;})).then(function(){return items;});
  });
}
function setBadge(n){
  var b=document.querySelector('nav button[data-v=notifs] .nbadge');
  if(!b)return;
  b.textContent=n>9?'9+':String(n);b.hidden=!n;
}
function pollNotifs(){
  if(!me)return;
  loadNotifs().then(function(items){
    if(!me||!$('#v-notifs').hidden)return;
    var seen=getSeen();
    setBadge(items.filter(function(i){return i.t>seen;}).length);
  }).catch(function(){});
}
function startNotifs(){stopNotifs();pollNotifs();ntTimer=setInterval(pollNotifs,60000);}
function stopNotifs(){if(ntTimer){clearInterval(ntTimer);ntTimer=null;}setBadge(0);}
function notifRow(it,isNew){
  var pr=prof(it.u),r=el('div','acc'+(isNew?' new':''));
  var name=pr.display+' (@'+pr.username+')';
  var who=el('button','who wrap');who.type='button';who.appendChild(avatarFor('sm',pr));
  var nm=el('div','nm');
  nm.appendChild(el('b',null,t(it.k==='follow'?'notifFollow':it.k==='like'?'notifLike':it.k==='comment'?'notifComment':'notifInvite',name)));
  var sub=ago(it.t);
  if(it.k==='comment')sub+=' · '+(it.text?'“'+it.text+'”':'')+(it.img?' 🖼':'');
  if(it.k==='invite')sub+=' · '+t(GKIND[it.kind].key);
  nm.appendChild(el('span','mut',sub));
  who.appendChild(nm);r.appendChild(who);
  function goPost(){feedExtra=me.id;feedLimit=60;pendingScroll=it.post;show('feed');}
  function goGame(){show('games');openGame($('#v-games'),it.game);}
  who.addEventListener('click',function(){
    if(it.k==='follow')openProfile(it.u);else if(it.k==='invite')goGame();else goPost();
  });
  if(it.k==='follow')r.appendChild(followBtn(it.u,'followBack'));
  else if(it.k==='invite'){
    var ob=el('button','tb',t('openWord'));ob.type='button';ob.addEventListener('click',goGame);r.appendChild(ob);
  }
  return r;
}
function renderNotifs(){
  var box=$('#v-notifs');box.innerHTML='';
  var panel=el('div','panel');panel.appendChild(el('div','lab',t('notifTitle')));
  var out=el('div','mut',t('loading'));panel.appendChild(out);box.appendChild(panel);
  var seen=getSeen();
  loadNotifs().then(function(items){
    out.innerHTML='';out.className='';
    setSeen(Date.now());setBadge(0);
    if(!items.length){out.className='mut';out.textContent=t('notifEmpty');return;}
    items.forEach(function(it){out.appendChild(notifRow(it,it.t>seen));});
  }).catch(function(e){out.textContent=errT(e);});
}

/* ---------- moderacija (owner / admin) ---------- */
function confirmBtn(label,fn){
  var b=el('button','tb',label);b.type='button';
  var armed=false,tm=null;
  b.addEventListener('click',function(){
    if(!armed){armed=true;b.textContent=t('modConfirm');tm=setTimeout(function(){armed=false;b.textContent=label;},4000);return;}
    clearTimeout(tm);armed=false;b.textContent=label;fn();
  });
  return b;
}
function renderAdmin(){
  if(!isStaff()){renderProfile();return;}
  var box=$('#v-profile');box.innerHTML='';
  var panel=el('div','panel');
  var h=el('div','ghead');
  var bk=el('button','ghost','← '+t('gBack'));bk.type='button';bk.addEventListener('click',renderProfile);
  h.appendChild(bk);h.appendChild(el('b',null,t('modTitle')+' · '+(me.role==='owner'?'OWNER':'ADMIN')));
  panel.appendChild(h);
  var why=document.createElement('input');
  why.type='text';why.maxLength=200;why.placeholder=t('modReason');why.setAttribute('aria-label',t('modReason'));
  panel.appendChild(why);
  var row=el('div','crowin');
  var sIn=document.createElement('input');
  sIn.type='text';sIn.maxLength=30;sIn.placeholder=t('findPh');sIn.setAttribute('aria-label',t('findTitle'));
  var sGo=el('button','tb',t('findBtn'));sGo.type='button';
  row.appendChild(sIn);row.appendChild(sGo);panel.appendChild(row);
  var res=el('div');panel.appendChild(res);
  panel.appendChild(el('div','lab',t('modBanned')));
  var lb=el('div');panel.appendChild(lb);
  panel.appendChild(el('div','lab',t('modStaff')));
  var ls=el('div');panel.appendChild(ls);
  box.appendChild(panel);

  function done(err){
    if(err)toast(errT(err));else toast(t('modDone'));
    search();loadLists();
  }
  function modRow(pr,reason){
    var r=el('div','acc mod');
    var who=el('button','who wrap');who.type='button';who.appendChild(avatarFor('sm',pr));
    var nm=el('div','nm');nm.appendChild(nameLine(pr));
    nm.appendChild(el('span','mut','@'+pr.username+(pr.role==='admin'?' · admin':'')+(pr.banned?' · '+t('stBanned')+(reason?': '+reason:''):'')));
    who.appendChild(nm);who.addEventListener('click',function(){openProfile(pr.id);});
    r.appendChild(who);
    var acts=el('div','macts');
    if(pr.id!==me.id&&pr.role!=='owner'){
      var canBan=pr.role!=='admin'||me.role==='owner';
      if(canBan){
        acts.appendChild(confirmBtn(t(pr.banned?'modUnban':'modBan'),function(){
          sb.rpc('admin_set_ban',{target:pr.id,do_ban:!pr.banned,why:why.value.trim()}).then(function(x){done(x.error);});
        }));
        acts.appendChild(confirmBtn(t('modPurge'),function(){
          sb.from('posts').delete().eq('author_id',pr.id).then(function(r1){
            if(r1.error){done(r1.error);return;}
            sb.from('comments').delete().eq('author_id',pr.id).then(function(r2){done(r2.error);});
          });
        }));
      }
      if(me.role==='owner'){
        acts.appendChild(confirmBtn(t(pr.role==='admin'?'modRemoveAdmin':'modMakeAdmin'),function(){
          sb.rpc('owner_set_role',{target:pr.id,new_role:pr.role==='admin'?'user':'admin'}).then(function(x){done(x.error);});
        }));
      }
    }
    r.appendChild(acts);
    return r;
  }
  function fill(out,rows,reasons){
    out.innerHTML='';
    if(!rows.length){out.appendChild(el('div','mut',t('modNone')));return;}
    rows.forEach(function(x){var pr=rowProf(x);pc[pr.id]=pr.id===me.id?me:pr;out.appendChild(modRow(pr,reasons&&reasons[x.id]));});
  }
  function search(){
    var q=sIn.value.replace(/[,()%*\\_]/g,'').trim();
    if(!q){res.innerHTML='';return;}
    sb.from('profiles').select('*').or('username.ilike.%'+q+'%,display_name.ilike.%'+q+'%').limit(15).then(function(r){
      if(r.error){toast(errT(r.error));return;}
      fill(res,r.data||[],null);
    });
  }
  function loadLists(){
    Promise.all([
      sb.from('profiles').select('*').eq('banned',true).limit(50),
      sb.from('bans').select('user_id,reason'),
      sb.from('profiles').select('*').in('role',['owner','admin']).limit(50)
    ]).then(function(a){
      var rs={};(a[1].data||[]).forEach(function(b){rs[b.user_id]=b.reason;});
      fill(lb,a[0].data||[],rs);fill(ls,a[2].data||[],null);
    }).catch(function(e){toast(errT(e));});
  }
  sGo.addEventListener('click',search);
  sIn.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();search();}});
  loadLists();
}

/* ---------- editor ---------- */
var cv=$('#cv'),ctx=cv.getContext('2d');
var n=32,cell=16,grid=[],steps=[];
var color='#e63946',tool='pen',brush=1,showGrid=true,cur=null,last=null;

function redraw(){
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,cv.width,cv.height);
  for(var i=0;i<grid.length;i++){if(grid[i])paintCell(ctx,n,cell,i,grid[i]);}
  if(showGrid&&cell>=6){
    ctx.strokeStyle='rgba(0,0,0,0.13)';ctx.lineWidth=1;ctx.beginPath();
    for(var k=0;k<=n;k++){
      ctx.moveTo(k*cell+0.5,0);ctx.lineTo(k*cell+0.5,n*cell);
      ctx.moveTo(0,k*cell+0.5);ctx.lineTo(n*cell,k*cell+0.5);
    }
    ctx.stroke();
  }
}
function setSize(v){
  n=v;cell=cellFor(n);cv.width=cv.height=n*cell;
  grid=new Array(n*n).fill(null);steps=[];cur=null;last=null;
  redraw();updateUI();
}
var segNBtns=[];
function updateUI(){
  $('#info').textContent=t('stepsN',steps.length);
  segNBtns.forEach(function(b){b.disabled=steps.length>0;});
  $('#hintN').hidden=steps.length===0;
  $('#undo').disabled=steps.length===0;
}
function pos(e){
  var r=cv.getBoundingClientRect();
  var x=Math.floor((e.clientX-r.left)/r.width*n),y=Math.floor((e.clientY-r.top)/r.height*n);
  return {x:Math.min(n-1,Math.max(0,x)),y:Math.min(n-1,Math.max(0,y))};
}
function brushAt(x,y,s){
  var c=(tool==='eraser')?null:color,o=Math.floor(brush/2);
  for(var dy=0;dy<brush;dy++){
    for(var dx=0;dx<brush;dx++){
      var px=x-o+dx,py=y-o+dy;
      if(px<0||py<0||px>=n||py>=n)continue;
      var i=py*n+px;
      if(grid[i]!==c){s.push([i,c,grid[i]]);grid[i]=c;}
    }
  }
}
function line(a,b,s){
  var x0=a.x,y0=a.y,x1=b.x,y1=b.y;
  var dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,err=dx-dy;
  while(true){
    brushAt(x0,y0,s);
    if(x0===x1&&y0===y1)break;
    var e2=2*err;
    if(e2>-dy){err-=dy;x0+=sx;}
    if(e2<dx){err+=dx;y0+=sy;}
  }
}
function floodFill(x,y,s){
  var start=y*n+x,t=grid[start],c=color;
  if(t===c)return;
  var stack=[start];
  while(stack.length){
    var i=stack.pop();
    if(grid[i]!==t)continue;
    s.push([i,c,t]);grid[i]=c;
    var px=i%n,py=Math.floor(i/n);
    if(px>0)stack.push(i-1);
    if(px<n-1)stack.push(i+1);
    if(py>0)stack.push(i-n);
    if(py<n-1)stack.push(i+n);
  }
}
function commit(s){if(s.length)steps.push(s);redraw();updateUI();}
function endStroke(){if(cur){var s=cur;cur=null;last=null;commit(s);}}

cv.addEventListener('pointerdown',function(e){
  e.preventDefault();
  var p=pos(e);
  if(tool==='fill'){var s=[];floodFill(p.x,p.y,s);commit(s);return;}
  try{cv.setPointerCapture(e.pointerId);}catch(_){}
  cur=[];last=p;brushAt(p.x,p.y,cur);redraw();
});
cv.addEventListener('pointermove',function(e){
  if(!cur)return;
  var p=pos(e);line(last,p,cur);last=p;redraw();
});
cv.addEventListener('pointerup',endStroke);
cv.addEventListener('pointercancel',endStroke);

$('#undo').addEventListener('click',function(){
  var s=steps.pop();if(!s)return;
  for(var k=s.length-1;k>=0;k--){grid[s[k][0]]=s[k][2];}
  redraw();updateUI();
});
$('#clear').addEventListener('click',function(){
  steps=[];grid.fill(null);redraw();updateUI();
});

/* tools */
var toolBtns=document.querySelectorAll('[data-tool]');
function setTool(t){
  tool=t;toolBtns.forEach(function(b){b.classList.toggle('on',b.dataset.tool===t);});
}
toolBtns.forEach(function(b){b.addEventListener('click',function(){setTool(b.dataset.tool);});});

/* segments */
function seg(box,vals,cur0,fmt,cb){
  box.innerHTML='';
  var bs=vals.map(function(v){
    var b=el('button','sg',fmt(v));b.type='button';
    if(v===cur0)b.classList.add('on');
    box.appendChild(b);return b;
  });
  bs.forEach(function(b,k){
    b.addEventListener('click',function(){
      if(b.disabled)return;
      cb(vals[k]);
      bs.forEach(function(x,j){x.classList.toggle('on',j===k);});
    });
  });
  return bs;
}
segNBtns=seg($('#segN'),[8,16,32,48,64],32,function(v){return v+'×'+v;},setSize);
seg($('#segB'),[1,2,3],1,function(v){return v+'×'+v;},function(v){brush=v;});

/* colors (točak boja) */
var wheel=makeWheel(function(c){color=c;if(tool==='eraser')setTool('pen');},color);
$('#pal').appendChild(wheel);
function setColor(c){color=c;wheel.set(c);if(tool==='eraser')setTool('pen');}
$('#gridchk').addEventListener('change',function(){showGrid=this.checked;redraw();});

/* publish */
$('#pub').addEventListener('click',function(){
  if(!steps.length){toast(t('needDraw'));return;}
  var pk=packSteps(steps);
  if(tooBig(pk)){toast(t('tooBig'));return;}
  var b=this;b.disabled=true;
  publishPost(n,pk,$('#cap').value.trim()).then(function(){
    $('#cap').value='';setSize(n);show('feed');toast(t('posted'));
  }).catch(function(e){toast(errT(e));}).then(function(){b.disabled=false;});
});

/* ---------- točak boja ---------- */
function hsv2rgb(h,s,v){
  var c=v*s,hp=h/60,x=c*(1-Math.abs(hp%2-1)),r=0,g=0,b=0;
  if(hp<1){r=c;g=x;}else if(hp<2){r=x;g=c;}else if(hp<3){g=c;b=x;}
  else if(hp<4){g=x;b=c;}else if(hp<5){r=x;b=c;}else{r=c;b=x;}
  var m=v-c;return [Math.round((r+m)*255),Math.round((g+m)*255),Math.round((b+m)*255)];
}
function hsv2hex(h,s,v){
  return '#'+hsv2rgb(h,s,v).map(function(n){return (n<16?'0':'')+n.toString(16);}).join('');
}
function hex2hsv(hex){
  var r=parseInt(hex.substr(1,2),16)/255,g=parseInt(hex.substr(3,2),16)/255,b=parseInt(hex.substr(5,2),16)/255;
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,h=0;
  if(d){
    if(mx===r)h=((g-b)/d+6)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;
    h*=60;
  }
  return {h:h,s:mx?d/mx:0,v:mx};
}
function makeWheel(onPick,initHex){
  var S=200,R=S/2,hsv=hex2hsv(initHex);
  var w=el('div','wheel'),cv=document.createElement('canvas');
  cv.width=cv.height=S;cv.className='wcv';cv.setAttribute('aria-label',t('colorAria'));
  var x=cv.getContext('2d');
  var side=el('div','wside'),sw=el('div','wsw'),hx=el('span','mut');
  var sl=document.createElement('input');
  sl.type='range';sl.min=0;sl.max=100;sl.setAttribute('aria-label',t('brightLab'));
  function paint(){
    var img=x.createImageData(S,S),d=img.data;
    for(var py=0;py<S;py++){
      for(var px=0;px<S;px++){
        var dx=px+0.5-R,dy=py+0.5-R,r=Math.sqrt(dx*dx+dy*dy);
        if(r>R)continue;
        var h=(Math.atan2(dy,dx)*180/Math.PI+360)%360,c=hsv2rgb(h,r/R,hsv.v),k=(py*S+px)*4;
        d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255;
      }
    }
    x.clearRect(0,0,S,S);x.putImageData(img,0,0);
    var a=hsv.h*Math.PI/180,mx=R+Math.cos(a)*hsv.s*R,my=R+Math.sin(a)*hsv.s*R;
    x.beginPath();x.arc(mx,my,7,0,Math.PI*2);
    x.lineWidth=3;x.strokeStyle='#fff';x.stroke();
    x.lineWidth=1;x.strokeStyle='#000';x.stroke();
    var hex=hsv2hex(hsv.h,hsv.s,hsv.v);
    sw.style.background=hex;hx.textContent=hex;sl.value=Math.round(hsv.v*100);
    return hex;
  }
  function pick(e){
    var r=cv.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width*S-R,dy=(e.clientY-r.top)/r.height*S-R;
    hsv.h=(Math.atan2(dy,dx)*180/Math.PI+360)%360;
    hsv.s=Math.min(1,Math.sqrt(dx*dx+dy*dy)/R);
    onPick(paint());
  }
  var down=false;
  cv.addEventListener('pointerdown',function(e){
    e.preventDefault();down=true;
    try{cv.setPointerCapture(e.pointerId);}catch(_){}
    pick(e);
  });
  cv.addEventListener('pointermove',function(e){if(down)pick(e);});
  cv.addEventListener('pointerup',function(){down=false;});
  cv.addEventListener('pointercancel',function(){down=false;});
  sl.addEventListener('input',function(){hsv.v=Math.max(0.02,sl.value/100);onPick(paint());});
  side.appendChild(sw);side.appendChild(hx);side.appendChild(sl);
  w.appendChild(cv);w.appendChild(side);
  w.set=function(hex){hsv=hex2hsv(hex);paint();};
  paint();
  return w;
}

/* ---------- minigames ---------- */
var GK='artonline_games_v1',gTimer=null;
function loadG(){
  var d={fin:{played:0,best:0},drw:{played:0,best:0},ch:{played:0,best:0},uno:{played:0,best:0}};
  try{
    var r=JSON.parse(localStorage.getItem(GK)||'null');
    if(r)['fin','drw','ch','uno'].forEach(function(k){if(r[k]){d[k].played=+r[k].played||0;d[k].best=+r[k].best||0;}});
  }catch(e){}
  return d;
}
var gstats=loadG();
function saveG(){try{localStorage.setItem(GK,JSON.stringify(gstats));}catch(e){}}
function stopGames(){if(gTimer){clearInterval(gTimer);gTimer=null;}}

/* 16x16 sprite-ovi: '.' = prazno */
var SPR=[
{c:{K:'#2b2b3a',R:'#e63946',P:'#ffc2cc'},r:[
'................','...KKKK..KKKK...','..KRRRRKKRRRRK..','.KRPPRRRRRRRRRK.',
'.KRPRRRRRRRRRRK.','.KRRRRRRRRRRRRK.','.KRRRRRRRRRRRRK.','..KRRRRRRRRRRK..',
'...KRRRRRRRRK...','....KRRRRRRK....','.....KRRRRK.....','......KRRK......','.......KK.......']},
{c:{K:'#2b2b3a',Y:'#fcbf49'},r:[
'................','.....KKKKKK.....','...KKYYYYYYKK...','..KYYYYYYYYYYK..',
'.KYYYYYYYYYYYYK.','.KYYKKYYYYKKYYK.','.KYYKKYYYYKKYYK.','.KYYYYYYYYYYYYK.',
'.KYYYYYYYYYYYYK.','.KYKYYYYYYYYKYK.','.KYYKYYYYYYKYYK.','..KYYKKKKKKYYK..',
'...KKYYYYYYKK...','.....KKKKKK.....']},
{c:{K:'#2b2b3a',R:'#e63946',W:'#fff7d6',S:'#eae2b7'},r:[
'................','.....KKKKKK.....','...KKRRRRRRKK...','..KRRWWRRRRRRK..',
'.KRRWWWRRRWWRRK.','.KRRRWRRRRWWRRK.','.KRRRRRRRRRRRRK.','.KRRRRRRRWWRRRK.',
'.KKKKKKKKKKKKKK.','....KSSSSSSK....','....KSSSSSSK....','....KSSSSSSK....',
'....KSSSSSSK....','.....KKKKKK.....']},
{c:{K:'#2b2b3a',R:'#e63946',W:'#f4e3b8',B:'#118ab2',D:'#8d5524'},r:[
'................','.......KK.......','......KRRK......','.....KRRRRK.....',
'....KRRRRRRK....','...KRRRRRRRRK...','..KRRRRRRRRRRK..','.KKKKKKKKKKKKKK.',
'..KWWWWWWWWWWK..','..KWBBWWWWDDWK..','..KWBBWWWWDDWK..','..KWWWWWWWDDWK..',
'..KWWWWWWWDDWK..','..KKKKKKKKKKKK..']}
];
function sprTarget(s,N){
  var o=[];
  for(var y=0;y<N;y++){var row=s.r[y]||'';for(var x=0;x<N;x++){o.push(s.c[row.charAt(x)]||null);}}
  return o;
}

function botSay(txt){
  var d=el('div','bot');
  d.appendChild(el('div','bot-av','🤖'));
  d.appendChild(el('div','bot-msg',txt));
  return d;
}
function botSet(d,txt){d.lastChild.textContent=txt;}
function gHead(box,title){
  var h=el('div','ghead');
  var b=el('button','ghost','← '+t('gBack'));b.type='button';
  b.addEventListener('click',renderGames);
  h.appendChild(b);h.appendChild(el('b',null,title));
  return h;
}

/* platno za igrice: olovka/gumica/poništi, bilježi poteze kao editor */
function makePad(n,o){
  var cell=cellFor(n),c=document.createElement('canvas');
  c.className='gcv';c.width=c.height=n*cell;
  var x=c.getContext('2d');
  var P={el:c,n:n,grid:new Array(n*n).fill(null),steps:[],color:'#000000',tool:'pen',locked:false,
         allow:o.allow||null,under:o.under||null,over:o.over||null};
  var cur=null,last=null;
  P.render=function(){
    x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height);
    if(P.under)P.under(x,cell);
    for(var i=0;i<P.grid.length;i++){if(P.grid[i])paintCell(x,n,cell,i,P.grid[i]);}
    if(P.over)P.over(x,cell,P.grid);
    if(cell>=6){
      x.strokeStyle='rgba(0,0,0,0.10)';x.lineWidth=1;x.beginPath();
      for(var k=0;k<=n;k++){
        x.moveTo(k*cell+0.5,0);x.lineTo(k*cell+0.5,n*cell);
        x.moveTo(0,k*cell+0.5);x.lineTo(n*cell,k*cell+0.5);
      }
      x.stroke();
    }
  };
  function pos(e){
    var r=c.getBoundingClientRect();
    var px=Math.floor((e.clientX-r.left)/r.width*n),py=Math.floor((e.clientY-r.top)/r.height*n);
    return {x:Math.min(n-1,Math.max(0,px)),y:Math.min(n-1,Math.max(0,py))};
  }
  function put(px,py,s){
    var i=py*n+px;
    if(P.allow&&!P.allow(i))return;
    var col=P.tool==='eraser'?null:P.color;
    if(P.grid[i]!==col){s.push([i,col,P.grid[i]]);P.grid[i]=col;}
  }
  function line(a,b,s){
    var x0=a.x,y0=a.y,dx=Math.abs(b.x-x0),dy=Math.abs(b.y-y0),sx=x0<b.x?1:-1,sy=y0<b.y?1:-1,err=dx-dy;
    while(true){
      put(x0,y0,s);
      if(x0===b.x&&y0===b.y)break;
      var e2=2*err;
      if(e2>-dy){err-=dy;x0+=sx;}
      if(e2<dx){err+=dx;y0+=sy;}
    }
  }
  function end(){
    if(!cur)return;
    var s=cur;cur=null;last=null;
    if(s.length)P.steps.push(s);
    P.render();
  }
  c.addEventListener('pointerdown',function(e){
    e.preventDefault();if(P.locked)return;
    try{c.setPointerCapture(e.pointerId);}catch(_){}
    var p=pos(e);cur=[];last=p;put(p.x,p.y,cur);P.render();
  });
  c.addEventListener('pointermove',function(e){
    if(!cur)return;
    var p=pos(e);line(last,p,cur);last=p;P.render();
  });
  c.addEventListener('pointerup',end);
  c.addEventListener('pointercancel',end);
  P.undo=function(){
    if(P.locked)return;
    var s=P.steps.pop();if(!s)return;
    for(var k=s.length-1;k>=0;k--)P.grid[s[k][0]]=s[k][2];
    P.render();
  };
  P.render();
  return P;
}
function padTools(P,cols){
  var w=el('div'),row=el('div','row');
  function mk(lbl,fn){var b=el('button','tb',lbl);b.type='button';b.addEventListener('click',fn);row.appendChild(b);return b;}
  var pen=mk(t('pen'),function(){setT('pen');}),er=mk(t('eraser'),function(){setT('eraser');});
  mk(t('undo'),function(){P.undo();});
  function setT(k){P.tool=k;pen.classList.toggle('on',k==='pen');er.classList.toggle('on',k==='eraser');}
  setT('pen');
  if(!cols){
    P.color='#e63946';
    var wh=makeWheel(function(c){P.color=c;setT('pen');},P.color);
    wh.style.marginTop='12px';
    w.appendChild(row);w.appendChild(wh);
    return w;
  }
  var pal=el('div','pal');pal.style.marginTop='12px';
  var sws=cols.map(function(c){
    var b=el('button','sw');b.type='button';b.style.background=c;
    b.setAttribute('aria-label',t('colorWord')+' '+c);
    b.addEventListener('click',function(){P.color=c;setT('pen');mark();});
    pal.appendChild(b);return b;
  });
  function mark(){sws.forEach(function(b,k){b.classList.toggle('on',cols[k]===P.color);});}
  P.color=cols[0];mark();
  w.appendChild(row);w.appendChild(pal);
  return w;
}

/* igra 1: dovrši crtež sa botom */
function gameFinish(box){
  stopGames();box.innerHTML='';
  var N=16,s=SPR[Math.floor(Math.random()*SPR.length)],tg=sprTarget(s,N);
  var side='RLTB'.charAt(Math.floor(Math.random()*4));
  function inReg(i){
    var x=i%N,y=Math.floor(i/N);
    return side==='R'?x>=8:side==='L'?x<8:side==='B'?y>=8:y<8;
  }
  var panel=el('div','panel');
  panel.appendChild(gHead(box,t('gFinishTitle')));
  var bot=botSay(t('gFinishIntro'));panel.appendChild(bot);
  var P=makePad(N,{
    allow:inReg,
    under:function(x,cell){for(var i=0;i<tg.length;i++){if(!inReg(i)&&tg[i])paintCell(x,N,cell,i,tg[i]);}},
    over:function(x,cell,g){
      x.fillStyle='rgba(108,59,255,0.12)';
      for(var i=0;i<g.length;i++){if(inReg(i)&&!g[i])x.fillRect((i%N)*cell,Math.floor(i/N)*cell,cell,cell);}
    }
  });
  panel.appendChild(P.el);
  var cols=Object.keys(s.c).map(function(k){return s.c[k];});
  var tools=padTools(P,cols);panel.appendChild(tools);
  var chk=el('button','primary',t('gCheck'));chk.type='button';
  var res=el('div','gres');
  chk.addEventListener('click',function(){
    P.locked=true;P.over=null;P.render();
    var ink=0,hit=0,bad=0;
    for(var i=0;i<tg.length;i++){
      if(!inReg(i))continue;
      if(tg[i]){ink++;if(P.grid[i]===tg[i])hit++;}else if(P.grid[i])bad++;
    }
    var pct=Math.max(0,Math.round((hit-bad)/Math.max(1,ink)*100));
    gstats.fin.played++;gstats.fin.best=Math.max(gstats.fin.best,pct);saveG();
    tools.hidden=true;chk.hidden=true;
    botSet(bot,t(pct>=90?'gBot90':pct>=70?'gBot70':pct>=40?'gBot40':'gBot0'));
    res.appendChild(el('div','gscore',t('gScore',pct)));
    res.appendChild(el('div','lab',t('gOriginal')));
    var oc=document.createElement('canvas'),cell=cellFor(N);
    oc.className='gorig';oc.width=oc.height=N*cell;
    var ox=oc.getContext('2d');ox.fillStyle='#ffffff';ox.fillRect(0,0,oc.width,oc.height);
    for(var j=0;j<tg.length;j++){if(tg[j])paintCell(ox,N,cell,j,tg[j]);}
    res.appendChild(oc);
    var nx=el('button','primary',t('gNext'));nx.type='button';
    nx.addEventListener('click',function(){gameFinish(box);});
    res.appendChild(nx);
  });
  panel.appendChild(chk);panel.appendChild(res);
  box.appendChild(panel);
}

/* igra 2: bot zada šta da nacrtaš (kao Draw It) */
function packSteps(steps){
  var pal=[],map={},out=[];
  steps.forEach(function(s){
    var cur=null,g=null;
    s.forEach(function(op){
      var c=op[1],pi=-1;
      if(c!==null){if(map[c]===undefined){map[c]=pal.length;pal.push(c);}pi=map[c];}
      if(!g||pi!==cur){g=[pi];out.push(g);cur=pi;}
      g.push(op[0]);
    });
  });
  return {v:2,pal:pal,steps:out};
}
var MAX_STEPS_BYTES=80000;
function tooBig(pk){return JSON.stringify(pk.steps).length>MAX_STEPS_BYTES;}
function gameDraw(box){
  stopGames();box.innerHTML='';
  var list=t('gPrompts'),word=list[Math.floor(Math.random()*list.length)],secs=60,over=false;
  var panel=el('div','panel');
  panel.appendChild(gHead(box,t('gDrawTitle')));
  var bot=botSay(t('gPromptIntro')+' '+word);panel.appendChild(bot);
  var timer=el('div','gtimer',String(secs));panel.appendChild(timer);
  var P=makePad(24,{});panel.appendChild(P.el);
  var tools=padTools(P,null);panel.appendChild(tools);
  var act=el('div','row');
  var done=el('button','primary',t('gDone'));done.type='button';
  var skip=el('button','tb',t('gOtherPrompt'));skip.type='button';
  skip.addEventListener('click',function(){gameDraw(box);});
  act.appendChild(skip);
  var res=el('div','gres');

  function finish(){
    if(over)return;over=true;stopGames();P.locked=true;
    tools.hidden=true;done.hidden=true;act.hidden=true;timer.hidden=true;
    function again(){
      var nr=el('button','primary',t('gNewRound'));nr.type='button';
      nr.addEventListener('click',function(){gameDraw(box);});
      res.appendChild(nr);
    }
    if(!P.steps.length){botSet(bot,t('gEmptyRound'));again();return;}
    gstats.drw.played++;saveG();
    botSet(bot,t('gTimeUp'));
    var stars=el('div','stars'),sb=[];
    for(var k=1;k<=5;k++){(function(k){
      var b=el('button','star','★');b.type='button';b.setAttribute('aria-label',String(k));
      b.addEventListener('click',function(){
        sb.forEach(function(x,j){x.classList.toggle('on',j<k);x.disabled=true;});
        gstats.drw.best=Math.max(gstats.drw.best,k);saveG();
        botSet(bot,t('gRateBot',k));
      });
      sb.push(b);stars.appendChild(b);
    })(k);}
    res.appendChild(stars);
    var pb=el('button','tb',t('gPost'));pb.type='button';
    pb.addEventListener('click',function(){
      var pk=packSteps(P.steps);
      if(tooBig(pk)){toast(t('tooBig'));return;}
      pb.disabled=true;
      publishPost(P.n,pk,t('gPostCap',word)).then(function(){toast(t('posted'));})
        .catch(function(e){pb.disabled=false;toast(errT(e));});
    });
    res.appendChild(pb);again();
  }
  done.addEventListener('click',finish);
  gTimer=setInterval(function(){
    secs--;timer.textContent=String(Math.max(0,secs));
    timer.classList.toggle('low',secs<=10);
    if(secs<=0)finish();
  },1000);
  panel.appendChild(act);panel.appendChild(done);panel.appendChild(res);
  box.appendChild(panel);
}

/* igra 3: šah sa nacrtanim figurama */
var CK='artonline_chess_v1',BOTC='#3a2d6b',CHT=['p','n','b','r','q','k'];
var CSPR={
p:['............','............','....####....','...######...','...######...','....####....','....####....','...######...','...######...','..########..','..########..','............'],
n:['............','...##.......','..#####.....','.#######....','.##.#####...','.######.##..','...####.###.','...#####.##.','...#######..','..#########.','..#########.','............'],
b:['............','.....##.....','....####....','...######...','...##.###...','...######...','....####....','.....##.....','...######...','..########..','..########..','............'],
r:['............','.##.####.##.','.##########.','..########..','...######...','...######...','...######...','...######...','..########..','.##########.','.##########.','............'],
q:['.#..#..#..#.','.#..#..#..#.','.##.####.##.','..########..','...######...','...######...','....####....','....####....','...######...','..########..','..########..','............'],
k:['.....##.....','....####....','.....##.....','...######...','..########..','...######...','...######...','....####....','....####....','...######...','..########..','..########..']};
function cCells(k){var o=[],r=CSPR[k];for(var y=0;y<12;y++)for(var x=0;x<12;x++)if((r[y]||'').charAt(x)==='#')o.push(y*12+x);return o;}
function pieceCanvas(cols){
  var c=document.createElement('canvas');c.width=c.height=12;var x=c.getContext('2d');
  for(var i=0;i<144;i++){if(cols[i]){x.fillStyle=cols[i];x.fillRect(i%12,Math.floor(i/12),1,1);}}
  return c;
}
/* motor: velika slova = ti (dolje), mala = Pix. Bez rokade i en passanta, pješak postaje dama. */
var CV={p:100,n:320,b:330,r:500,q:900,k:20000};
var DIRS={n:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};
DIRS.q=DIRS.b.concat(DIRS.r);DIRS.k=DIRS.q;
function isW(p){return p<'a';}
function startBoard(){
  var b=new Array(64).fill(null),o='rnbqkbnr';
  for(var x=0;x<8;x++){b[x]=o.charAt(x);b[8+x]='p';b[48+x]='P';b[56+x]=o.charAt(x).toUpperCase();}
  return b;
}
function genMoves(b,w){
  var mv=[];
  for(var i=0;i<64;i++){
    var p=b[i];if(!p||isW(p)!==w)continue;
    var k=p.toLowerCase(),x=i%8,y=i>>3;
    if(k==='p'){
      var d=w?-1:1,y1=y+d;if(y1<0||y1>7)continue;
      if(!b[y1*8+x]){mv.push([i,y1*8+x]);if(y===(w?6:1)&&!b[(y1+d)*8+x])mv.push([i,(y1+d)*8+x]);}
      for(var s=-1;s<=1;s+=2){var nx=x+s;if(nx<0||nx>7)continue;var q=b[y1*8+nx];if(q&&isW(q)!==w)mv.push([i,y1*8+nx]);}
    }else{
      var ds=DIRS[k],sl=(k!=='n'&&k!=='k');
      for(var a=0;a<ds.length;a++){
        var cx=x+ds[a][0],cy=y+ds[a][1];
        while(cx>=0&&cx<8&&cy>=0&&cy<8){
          var q2=b[cy*8+cx];
          if(q2){if(isW(q2)!==w)mv.push([i,cy*8+cx]);break;}
          mv.push([i,cy*8+cx]);
          if(!sl)break;
          cx+=ds[a][0];cy+=ds[a][1];
        }
      }
    }
  }
  return mv;
}
function mk(b,m){
  var nb=b.slice(),p=nb[m[0]];nb[m[1]]=p;nb[m[0]]=null;
  if(p==='P'&&m[1]<8)nb[m[1]]='Q';
  if(p==='p'&&m[1]>55)nb[m[1]]='q';
  return nb;
}
function inChk(b,w){
  var ki=b.indexOf(w?'K':'k');if(ki<0)return true;
  return genMoves(b,!w).some(function(m){return m[1]===ki;});
}
function legal(b,w){return genMoves(b,w).filter(function(m){return !inChk(mk(b,m),w);});}
function ev(b,w){
  var s=0;
  for(var i=0;i<64;i++){
    var p=b[i];if(!p)continue;
    var k=p.toLowerCase(),x=i%8,y=i>>3,pw=isW(p);
    var adv=k==='p'?(pw?6-y:y-1)*6:0;
    var cen=(k==='n'||k==='b'||k==='q')?(7-Math.abs(x-3.5)-Math.abs(y-3.5))*4:0;
    s+=(pw?1:-1)*(CV[k]+adv+cen);
  }
  return w?s:-s;
}
function nega(b,d,al,be,w){
  if(d===0)return ev(b,w);
  var ms=genMoves(b,w);if(!ms.length)return 0;
  for(var i=0;i<ms.length;i++){
    var tg=b[ms[i][1]];
    if(tg&&tg.toLowerCase()==='k')return 20000+d;
    var sc=-nega(mk(b,ms[i]),d-1,-be,-al,!w);
    if(sc>al){al=sc;if(al>=be)break;}
  }
  return al;
}
function botPick(b){
  var ms=legal(b,false),best=null,bs=-Infinity;
  ms.forEach(function(m){
    var s=-nega(mk(b,m),2,-Infinity,Infinity,true)+Math.random()*6;
    if(s>bs){bs=s;best=m;}
  });
  return best;
}

function chessPlay(box,imgs,net){
  stopGames();box.innerHTML='';
  var iP2=!!net&&net.g.p2===me.id,oppId=net?(iP2?net.g.p1:net.g.p2):'';
  /* tabla se za drugog igrača okreće (i boje figura zamijene), pa svako igra "odozdo" */
  function f(c){
    if(!iP2)return c.slice();
    var o=new Array(64);
    for(var i=0;i<64;i++){var p=c[63-i];o[i]=p?(isW(p)?p.toLowerCase():p.toUpperCase()):null;}
    return o;
  }
  var b=net?f(net.g.state.board):startBoard(),sel=-1,tg=[],busy=false,over=false,myTurn=net?net.g.turn===me.id:true;
  var panel=el('div','panel');panel.appendChild(gHead(box,t('gChessTitle')));
  if(net)panel.appendChild(el('div','mut',t('gVs',net.opp)));
  var bot=botSay(t(net&&!myTurn?'gWaitFriend':'gYourMove'));panel.appendChild(bot);
  var cv=document.createElement('canvas');cv.className='gcv';cv.width=cv.height=512;cv.style.cursor='pointer';
  var x=cv.getContext('2d');x.imageSmoothingEnabled=false;
  function draw(){
    for(var i=0;i<64;i++){
      var px=(i%8)*64,py=(i>>3)*64;
      x.fillStyle=((i%8+(i>>3))%2)?'#b9a88a':'#f0e6d2';x.fillRect(px,py,64,64);
      if(sel===i){x.fillStyle='rgba(108,59,255,0.4)';x.fillRect(px,py,64,64);}
      var p=b[i];
      if(p){
        var w=isW(p);
        x.fillStyle=w?'rgba(17,138,178,0.30)':'rgba(255,61,129,0.30)';
        x.beginPath();x.arc(px+32,py+32,29,0,Math.PI*2);x.fill();
        x.drawImage(imgs[w?'w':'b'][p.toLowerCase()],px+8,py+8,48,48);
      }
      if(tg.indexOf(i)>=0){
        x.fillStyle='rgba(108,59,255,0.65)';x.beginPath();x.arc(px+32,py+32,b[i]?26:9,0,Math.PI*2);
        if(b[i]){x.lineWidth=4;x.strokeStyle='rgba(108,59,255,0.65)';x.stroke();}else x.fill();
      }
    }
  }
  function end(r){
    if(over)return;
    over=true;botSet(bot,t(r==='win'?'gWin':r==='lose'?(net?'gLoseF':'gLose'):'gDrawMsg'));
    gstats.ch.played++;if(r==='win')gstats.ch.best++;saveG();
    var rb=el('button','primary',t(net?'gBackGames':'gRematch'));rb.type='button';
    rb.addEventListener('click',function(){if(net)renderGames();else chessPlay(box,imgs);});
    panel.appendChild(rb);
  }
  function netMove(){
    var none=!legal(b,false).length,res=none?(inChk(b,false)?'win':'draw'):null;
    var nv=net.g.ver+1,upd={state:{board:f(b)},turn:res?null:oppId,ver:nv,updated_at:nowIso()};
    if(res){upd.status='done';upd.winner=res==='win'?me.id:null;}
    myTurn=false;
    sb.from('games').update(upd).eq('id',net.g.id).eq('ver',net.g.ver).select('ver').then(function(r){
      if(r.error||!r.data||!r.data.length){toast(t('gConflict'));openGame(box,net.g.id);return;}
      net.g.ver=nv;
      if(res)end(res);else botSet(bot,t('gWaitFriend'));
    });
  }
  function after(){
    if(net){netMove();return;}
    if(!legal(b,false).length){end(inChk(b,false)?'win':'draw');return;}
    busy=true;botSet(bot,t('gThink'));
    setTimeout(function(){
      var m=botPick(b);b=mk(b,m);draw();busy=false;
      if(!legal(b,true).length){end(inChk(b,true)?'lose':'draw');return;}
      botSet(bot,t(inChk(b,true)?'gCheckMsg':'gYourMove'));
    },350);
  }
  cv.addEventListener('pointerdown',function(e){
    if(busy||over||(net&&!myTurn))return;
    var r=cv.getBoundingClientRect();
    var cx=Math.min(7,Math.floor((e.clientX-r.left)/r.width*8)),cy=Math.min(7,Math.floor((e.clientY-r.top)/r.height*8));
    var i=cy*8+cx,mv=legal(b,true);
    var m=mv.filter(function(q){return q[0]===sel&&q[1]===i;})[0];
    if(m){b=mk(b,m);sel=-1;tg=[];draw();after();return;}
    if(b[i]&&isW(b[i])){sel=i;tg=mv.filter(function(q){return q[0]===i;}).map(function(q){return q[1];});}
    else{sel=-1;tg=[];}
    draw();
  });
  panel.appendChild(cv);box.appendChild(panel);draw();
  if(net){
    gTimer=setInterval(function(){
      if(over||myTurn)return;
      sb.from('games').select('ver,status,winner,state,turn').eq('id',net.g.id).single().then(function(r){
        var g=r.data;
        if(r.error||!g||g.ver===net.g.ver)return;
        net.g.ver=g.ver;myTurn=g.turn===me.id;
        b=f(g.state.board);sel=-1;tg=[];draw();
        if(g.status==='done')end(g.winner===me.id?'win':g.winner?'lose':'draw');
        else botSet(bot,t(inChk(b,true)?'gCheckMsg':'gYourMove'));
      });
    },2500);
  }
}

function chessDraw(box,cb){
  var mine=[],i=0,saved=null;
  try{saved=JSON.parse(localStorage.getItem(CK)||'null');}catch(e){}
  if(!(Array.isArray(saved)&&saved.length===6&&saved.every(function(a){return Array.isArray(a)&&a.length===144;})))saved=null;
  function go(arrs){
    try{localStorage.setItem(CK,JSON.stringify(arrs));}catch(e){}
    cb(arrs);
  }
  function step(){
    box.innerHTML='';
    var panel=el('div','panel');panel.appendChild(gHead(box,t('gChessTitle')));
    panel.appendChild(botSay(t('gDrawPiece',t('gPieceNames')[i])+' ('+(i+1)+'/6)'));
    var cells=cCells(CHT[i]);
    var P=makePad(12,{under:function(x,cell){
      x.fillStyle='rgba(0,0,0,0.09)';
      cells.forEach(function(c){x.fillRect((c%12)*cell,Math.floor(c/12)*cell,cell,cell);});
    }});
    panel.appendChild(P.el);panel.appendChild(padTools(P,null));
    var nb=el('button','primary',t(i<5?'gNextPiece':'gStartGame'));nb.type='button';
    nb.addEventListener('click',function(){
      if(P.grid.filter(Boolean).length<4){toast(t('gDrawMore'));return;}
      mine[i]=P.grid.slice();i++;
      if(i<6)step();else go(mine);
    });
    panel.appendChild(nb);
    if(i===0&&saved){
      var rb=el('button','tb',t('gReuse'));rb.type='button';rb.style.marginTop='10px';
      rb.addEventListener('click',function(){go(saved);});
      panel.appendChild(rb);
    }
    box.appendChild(panel);
  }
  step();
}

function gameChess(box){
  stopGames();box.innerHTML='';
  var panel=el('div','panel');panel.appendChild(gHead(box,t('gChessTitle')));
  var bot=botSay(t('gChessBotDraw'));panel.appendChild(bot);
  var row=el('div','cpieces'),q=[];
  var cvs=CHT.map(function(k){var c=document.createElement('canvas');c.width=c.height=12;c.className='cpc';row.appendChild(c);return c;});
  CHT.forEach(function(k,j){cCells(k).forEach(function(c){q.push([j,c]);});});
  panel.appendChild(row);
  var go=el('button','primary',t('gChessGo'));go.type='button';go.hidden=true;
  go.addEventListener('click',function(){
    chessDraw(box,function(arrs){
      var im={w:{},b:{}};
      CHT.forEach(function(k,j){im.w[k]=pieceCanvas(arrs[j]);im.b[k]=cvs[j];});
      chessPlay(box,im);
    });
  });
  panel.appendChild(go);box.appendChild(panel);
  var k=0;
  gTimer=setInterval(function(){
    for(var n=0;n<6&&k<q.length;n++,k++){
      var cx=cvs[q[k][0]].getContext('2d');cx.fillStyle=BOTC;cx.fillRect(q[k][1]%12,Math.floor(q[k][1]/12),1,1);
    }
    if(k>=q.length){stopGames();botSet(bot,t('gChessYourTurn'));go.hidden=false;}
  },40);
}

/* igra 4: UNO sa nacrtanim kartama */
var UK='artonline_uno_v1',UKEYS=['skip','rev','d2','wild'];
var UCOL={R:'#e63946',Y:'#fcbf49',G:'#2a9d8f',B:'#118ab2',W:'#2b2b3a'};
var UREV=['............','...#........','..##........','.###########','..##........','...#........','........#...','........##..','###########.','........##..','........#...','............'];
function uArtCells(k){
  var o=[];
  for(var y=0;y<12;y++)for(var x=0;x<12;x++){
    var dx=x-5.5,dy=y-5.5,d=Math.sqrt(dx*dx+dy*dy),ad=Math.abs(dx)+Math.abs(dy),on=false;
    if(k==='skip')on=d<=5.7&&(d>=3.6||Math.abs(dx+dy)<=0.9);
    else if(k==='wild')on=(ad>=4&&ad<=5.4)||ad<=1.6;
    else if(k==='rev')on=UREV[y].charAt(x)==='#';
    else{
      var eB=x>=1&&x<=7&&y>=1&&y<=8&&(x===1||x===7||y===1||y===8);
      var iF=x>=4&&x<=10&&y>=3&&y<=10,eF=iF&&(x===4||x===10||y===3||y===10);
      on=iF?eF:eB;
    }
    if(on)o.push(y*12+x);
  }
  return o;
}
function uDeck(){
  var d=[];
  'RYGB'.split('').forEach(function(c){
    d.push({c:c,v:'0'});
    for(var n=0;n<2;n++){
      for(var v=1;v<=9;v++)d.push({c:c,v:String(v)});
      ['skip','rev','d2'].forEach(function(s){d.push({c:c,v:s});});
    }
  });
  for(var i=0;i<4;i++){d.push({c:'W',v:'wild'});d.push({c:'W',v:'w4'});}
  return d;
}
function uShuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function uCard(cd,art,tag){
  var d=el(tag||'div','uc');if(tag)d.type='button';
  d.style.background=UCOL[cd.c];
  var mid=el('div','uc-mid'),dig=/^\d$/.test(cd.v);
  if(dig){mid.textContent=cd.v;mid.style.color=UCOL[cd.c];}
  else{
    var cv=document.createElement('canvas');cv.width=cv.height=12;cv.className='uc-art';
    cv.getContext('2d').drawImage(art[(cd.v==='wild'||cd.v==='w4')?'wild':cd.v],0,0);
    mid.appendChild(cv);
  }
  d.appendChild(mid);
  var lab=dig?cd.v:cd.v==='d2'?'+2':cd.v==='w4'?'+4':'';
  if(lab){var l=el('span','uc-tl',lab);if(cd.c==='Y')l.style.color='#181526';d.appendChild(l);}
  return d;
}

function unoInitState(){
  var deck=uShuffle(uDeck()),disc=[],h1=[],h2=[];
  for(var i=0;i<7;i++){h1.push(deck.pop());h2.push(deck.pop());}
  var f=deck.pop();
  while(!/^\d$/.test(f.v)){deck.unshift(f);f=deck.pop();}
  f.o='p2';disc.push(f);
  return {deck:deck,disc:disc,cur:f.c,drew:false,fx:'',by:'',p1:h1,p2:h2};
}
function unoPlay(box,art,net){
  stopGames();box.innerHTML='';
  var myK=net&&net.g.p1===me.id?'p1':'p2',opK=myK==='p1'?'p2':'p1',oppId=net?(myK==='p1'?net.g.p2:net.g.p1):'';
  var K=net?{wait:'gWaitFriend',fx:'gUFxF',dpass:'gUDrewPassF',win:'gUWinF',lose:'gULoseF'}
           :{wait:'gUBot',fx:'gUFx',dpass:'gUDrewPass',win:'gUWin',lose:'gULose'};
  var deck=[],disc=[],hands={me:[],bot:[]},cur='',turn='me',drew=false,over=false,pend=-1,busy=false,lastFx='',lastBy='';
  function cl(c){return {c:c.c,v:c.v};}
  function pull(){
    if(!deck.length){var tp=disc.pop();deck=uShuffle(disc);disc=[tp];}
    return deck.pop();
  }
  function give(w,n){for(var i=0;i<n;i++){var c=pull();if(c)hands[w].push(c);}}
  function apply(st,turnId){
    deck=st.deck.map(cl);
    disc=st.disc.map(function(c){return {c:c.c,v:c.v,o:c.o===myK?'me':'bot'};});
    hands.me=st[myK].map(cl);hands.bot=st[opK].map(cl);
    cur=st.cur;drew=!!st.drew;lastFx=st.fx||'';lastBy=st.by||'';
    turn=turnId===me.id?'me':'bot';pend=-1;
  }
  function snap(){
    var st={deck:deck.map(cl),disc:disc.map(function(c){return {c:c.c,v:c.v,o:c.o==='me'?myK:opK};}),cur:cur,drew:drew,fx:lastFx,by:lastBy};
    st[myK]=hands.me.map(cl);st[opK]=hands.bot.map(cl);
    return st;
  }
  if(net)apply(net.g.state,net.g.turn);
  else{
    deck=uShuffle(uDeck());
    give('me',7);give('bot',7);
    var f=pull();
    while(!/^\d$/.test(f.v)){deck.unshift(f);f=pull();}
    f.o='bot';disc.push(f);cur=f.c;
  }
  function playable(cd){return cd.c==='W'||cd.c===cur||cd.v===disc[disc.length-1].v;}
  function ok(i){return turn==='me'&&!over&&!busy&&pend<0&&playable(hands.me[i])&&(!drew||i===hands.me.length-1);}

  var panel=el('div','panel');panel.appendChild(gHead(box,t('gUnoTitle')));
  if(net)panel.appendChild(el('div','mut',t('gVs',net.opp)));
  var bot=botSay(t(net&&turn!=='me'?'gWaitFriend':'gUYour'));panel.appendChild(bot);
  var botRow=el('div','ubot'),mid=el('div','upile'),chooser=el('div','uchoose'),hand=el('div','uhand'),tail=el('div');
  'RYGB'.split('').forEach(function(c){
    var b=el('button','ucol');b.type='button';b.style.background=UCOL[c];
    b.setAttribute('aria-label',t('colorWord')+' '+c);
    b.addEventListener('click',function(){var i=pend;pend=-1;play('me',i,c);});
    chooser.appendChild(b);
  });
  chooser.hidden=true;
  var pass=el('button','tb',t('gUPass'));pass.type='button';pass.hidden=true;pass.style.marginTop='12px';
  pass.addEventListener('click',function(){
    if(turn!=='me'||!drew||over||busy)return;
    drew=false;turn='bot';lastFx='';lastBy='';botSet(bot,t(K.wait));render();
    if(net)commit(null);else botAct();
  });
  [botRow,mid,chooser,hand,pass,tail].forEach(function(n){panel.appendChild(n);});
  box.appendChild(panel);

  function render(){
    botRow.innerHTML='';
    botRow.appendChild(el('div','mut',net?net.opp+': '+hands.bot.length:t('gUCards',hands.bot.length)));
    var bk=el('div','ubk');
    hands.bot.forEach(function(){bk.appendChild(el('div','uc back sm'));});
    botRow.appendChild(bk);
    mid.innerHTML='';
    var dp=el('button','uc back','UNO');dp.type='button';dp.setAttribute('aria-label',t('gUDraw'));
    dp.addEventListener('click',onDraw);mid.appendChild(dp);
    var tp=disc[disc.length-1],tc=uCard(tp,art[tp.o]);
    tc.style.boxShadow='0 0 0 4px '+UCOL[cur];mid.appendChild(tc);
    hand.innerHTML='';
    hands.me.forEach(function(cd,i){
      var c=uCard(cd,art.me,'button');
      if(!ok(i))c.classList.add('dim');
      c.addEventListener('click',function(){onPlay(i);});
      hand.appendChild(c);
    });
    chooser.hidden=pend<0;pass.hidden=!(drew&&turn==='me'&&!over&&!busy);
  }
  /* online: upis stanja u bazu (samo ako se verzija nije promijenila) */
  function commit(winner){
    busy=true;render();
    var nv=net.g.ver+1,upd={state:snap(),turn:winner?null:(turn==='me'?me.id:oppId),ver:nv,updated_at:nowIso()};
    if(winner){upd.status='done';upd.winner=me.id;}
    sb.from('games').update(upd).eq('id',net.g.id).eq('ver',net.g.ver).select('ver').then(function(r){
      if(r.error||!r.data||!r.data.length){toast(t('gConflict'));openGame(box,net.g.id);return;}
      net.g.ver=nv;busy=false;render();
    });
  }
  function play(who,i,col){
    var cd=hands[who].splice(i,1)[0],other=who==='me'?'bot':'me',fx='';
    cd.o=who;disc.push(cd);cur=col;drew=false;
    if(cd.v==='d2'){give(other,2);fx='d2';}
    else if(cd.v==='w4'){give(other,4);fx='w4';}
    else if(cd.v==='skip'||cd.v==='rev')fx='skip';
    turn=fx?who:other;
    lastFx=fx;lastBy=who==='me'?me.id:oppId;
    if(!hands[who].length){render();if(net)commit('me');finish(who);return;}
    botSet(bot,fx?t(K.fx,fx+(who==='me'?'Bot':'Me')):t(turn==='me'?'gUYour':K.wait));
    render();
    if(net)commit(null);else if(turn==='bot')botAct();
  }
  function onPlay(i){
    if(!ok(i))return;
    if(hands.me[i].c==='W'){pend=i;botSet(bot,t('gUChoose'));render();return;}
    play('me',i,hands.me[i].c);
  }
  function onDraw(){
    if(turn!=='me'||over||drew||pend>=0||busy)return;
    give('me',1);lastFx='';lastBy='';
    var n=hands.me[hands.me.length-1];
    if(n&&playable(n)){drew=true;botSet(bot,t('gUDrewPlay'));render();if(net)commit(null);}
    else{turn='bot';botSet(bot,t(K.dpass));render();if(net)commit(null);else botAct();}
  }
  function best(h){
    var cnt={R:0,Y:0,G:0,B:0},m='RYGB'.charAt(Math.floor(Math.random()*4)),mx=0;
    h.forEach(function(c){if(cnt[c.c]!==undefined)cnt[c.c]++;});
    for(var k in cnt)if(cnt[k]>mx){mx=cnt[k];m=k;}
    return m;
  }
  function rank(c){return c.v==='w4'?0:c.v==='wild'?1:/^\d$/.test(c.v)?2:3;}
  function botAct(){
    setTimeout(function(){
      if(over||turn!=='bot')return;
      var h=hands.bot,pl=[];
      h.forEach(function(c,i){if(playable(c))pl.push(i);});
      if(!pl.length){
        give('bot',1);var n=h.length-1;
        if(n<0||!playable(h[n])){turn='me';botSet(bot,t('gUBotDrew'));render();return;}
        pl=[n];
      }
      pl.sort(function(a,b){return rank(h[b])-rank(h[a]);});
      var cd=h[pl[0]];
      play('bot',pl[0],cd.c==='W'?best(h):cd.c);
    },850);
  }
  function finish(w){
    over=true;gstats.uno.played++;if(w==='me')gstats.uno.best++;saveG();
    botSet(bot,t(w==='me'?K.win:K.lose));
    var rb=el('button','primary',t(net?'gBackGames':'gRematch'));rb.type='button';
    rb.addEventListener('click',function(){if(net)renderGames();else unoPlay(box,art);});
    tail.appendChild(rb);
  }
  render();
  if(net){
    gTimer=setInterval(function(){
      if(over||turn==='me'||busy)return;
      sb.from('games').select('ver,status,winner,state,turn').eq('id',net.g.id).single().then(function(r){
        var g=r.data;
        if(r.error||!g||g.ver===net.g.ver||over)return;
        net.g.ver=g.ver;apply(g.state,g.turn);
        if(g.status==='done'){render();finish(g.winner===me.id?'me':'bot');return;}
        botSet(bot,turn==='me'?(lastFx?t(K.fx,lastFx+(lastBy===me.id?'Bot':'Me')):t('gUYour')):t(K.wait));
        render();
      });
    },2500);
  }
}

function unoDraw(box,cb){
  var mine=[],i=0,saved=null;
  try{saved=JSON.parse(localStorage.getItem(UK)||'null');}catch(e){}
  if(!(Array.isArray(saved)&&saved.length===4&&saved.every(function(a){return Array.isArray(a)&&a.length===144;})))saved=null;
  function go(arrs){
    try{localStorage.setItem(UK,JSON.stringify(arrs));}catch(e){}
    cb(arrs);
  }
  function step(){
    box.innerHTML='';
    var panel=el('div','panel');panel.appendChild(gHead(box,t('gUnoTitle')));
    panel.appendChild(botSay(t('gDrawPiece',t('gUnoNames')[i])+' ('+(i+1)+'/4)'));
    var P=makePad(12,{});panel.appendChild(P.el);panel.appendChild(padTools(P,null));
    var nb=el('button','primary',t(i<3?'gNextPiece':'gStartGame'));nb.type='button';
    nb.addEventListener('click',function(){
      if(P.grid.filter(Boolean).length<4){toast(t('gDrawMore'));return;}
      mine[i]=P.grid.slice();i++;
      if(i<4)step();else go(mine);
    });
    panel.appendChild(nb);
    if(i===0&&saved){
      var rb=el('button','tb',t('gReuse'));rb.type='button';rb.style.marginTop='10px';
      rb.addEventListener('click',function(){go(saved);});
      panel.appendChild(rb);
    }
    box.appendChild(panel);
  }
  step();
}
function gameUno(box){
  stopGames();box.innerHTML='';
  var panel=el('div','panel');panel.appendChild(gHead(box,t('gUnoTitle')));
  var bot=botSay(t('gUnoBotDraw'));panel.appendChild(bot);
  var row=el('div','cpieces ucp'),q=[];
  var cvs=UKEYS.map(function(k,j){
    var c=document.createElement('canvas');c.width=c.height=12;c.className='cpc';row.appendChild(c);
    uArtCells(k).forEach(function(x){q.push([j,x]);});return c;
  });
  panel.appendChild(row);
  var go=el('button','primary',t('gUnoGo'));go.type='button';go.hidden=true;
  go.addEventListener('click',function(){
    unoDraw(box,function(arrs){
      var a={me:{},bot:{}};
      UKEYS.forEach(function(k,j){a.me[k]=pieceCanvas(arrs[j]);a.bot[k]=cvs[j];});
      unoPlay(box,a);
    });
  });
  panel.appendChild(go);box.appendChild(panel);
  var k=0;
  gTimer=setInterval(function(){
    for(var n=0;n<5&&k<q.length;n++,k++){
      var cx=cvs[q[k][0]].getContext('2d');cx.fillStyle=BOTC;cx.fillRect(q[k][1]%12,Math.floor(q[k][1]/12),1,1);
    }
    if(k>=q.length){stopGames();botSet(bot,t('gUnoYourTurn'));go.hidden=false;}
  },40);
}

/* ---------- partije sa prijateljima (online) ---------- */
var GKIND={chess:{key:'gKChess',draw:chessDraw,names:CHT},uno:{key:'gKUno',draw:unoDraw,names:UKEYS}};
function nowIso(){return new Date().toISOString();}
function artSet(names,arrs){var o={};names.forEach(function(k,j){o[k]=pieceCanvas(arrs[j]);});return o;}
function gamePanel(box,title){
  stopGames();box.innerHTML='';
  var p=el('div','panel');p.appendChild(gHead(box,title));box.appendChild(p);return p;
}
function loadFriends(){
  return sb.from('follows').select('follower_id').eq('followee_id',me.id).then(function(r){
    if(r.error)throw r.error;
    var ids=(r.data||[]).map(function(x){return x.follower_id;}).filter(function(i){return me.following.indexOf(i)>=0;});
    return fetchProfiles(ids).then(function(){return ids.map(prof);});
  });
}
function gameMode(box,kind){
  var p=gamePanel(box,t(GKIND[kind].key));
  p.appendChild(botSay(t('gModePick')));
  var a=el('button','gcard');a.type='button';a.appendChild(iconEl('bot'));a.appendChild(el('b',null,t('gVsBot')));
  a.addEventListener('click',function(){(kind==='chess'?gameChess:gameUno)(box);});
  var b=el('button','gcard');b.type='button';
  b.appendChild(iconEl('friends'));
  var bt=el('div','gtxt');bt.appendChild(el('b',null,t('gVsFriend')));bt.appendChild(el('span','mut',t('gVsFriendDesc')));b.appendChild(bt);
  b.addEventListener('click',function(){friendPicker(box,kind);});
  p.appendChild(a);p.appendChild(b);
}
function friendPicker(box,kind){
  var p=gamePanel(box,t(GKIND[kind].key));
  p.appendChild(botSay(t('gPickFriend')));
  var out=el('div','mut',t('loading'));p.appendChild(out);
  loadFriends().then(function(fr){
    out.innerHTML='';
    if(!fr.length){out.textContent=t('gNoFriends');return;}
    fr.forEach(function(pr){
      var r=el('div','acc');
      var who=el('div','who');who.appendChild(avatarFor('sm',pr));
      var nm=el('div','nm');nm.appendChild(nameLine(pr));nm.appendChild(el('span','mut','@'+pr.username));
      who.appendChild(nm);
      var go=el('button','tb',t('gInvite'));go.type='button';
      go.addEventListener('click',function(){
        go.disabled=true;
        sb.from('games').insert({kind:kind,p1:me.id,p2:pr.id,status:'invited'}).select('id').single().then(function(r2){
          if(r2.error){go.disabled=false;toast(errT(r2.error));return;}
          openGame(box,r2.data.id);
        });
      });
      r.appendChild(who);r.appendChild(go);out.appendChild(r);
    });
  }).catch(function(e){out.textContent=errT(e);});
}
function openGame(box,id){
  var p=gamePanel(box,t('gFriendsTitle'));p.appendChild(el('div','mut',t('loading')));
  sb.from('games').select('*').eq('id',id).single().then(function(r){
    if(r.error||!r.data){renderGames();return;}
    routeGame(box,r.data);
  });
}
function watchGame(box,g,msgKey){
  var p=gamePanel(box,t(GKIND[g.kind].key));
  p.appendChild(botSay(t(msgKey)));
  gTimer=setInterval(function(){
    sb.from('games').select('updated_at,status').eq('id',g.id).single().then(function(r){
      if(r.error){if(r.error.code==='PGRST116'){toast(t('gGameGone'));renderGames();}return;}
      if(r.data.updated_at!==g.updated_at||r.data.status!==g.status)openGame(box,g.id);
    });
  },3000);
}
function routeGame(box,g){
  var K=GKIND[g.kind],iP1=g.p1===me.id,oppId=iP1?g.p2:g.p1;
  fetchProfiles([oppId]).then(function(){
    var opp=prof(oppId),oppName=opp.display+' (@'+opp.username+')';
    if(g.status==='invited'){
      if(iP1){watchGame(box,g,'gWaitAccept');return;}
      var p=gamePanel(box,t(K.key));
      p.appendChild(botSay(t('gInviteText',oppName)));
      var ac=el('button','primary',t('gAccept'));ac.type='button';
      var dc=el('button','tb',t('gDecline'));dc.type='button';dc.style.marginTop='10px';
      ac.addEventListener('click',function(){
        sb.from('games').update({status:'drawing',updated_at:nowIso()}).eq('id',g.id).eq('status','invited').then(function(){openGame(box,g.id);});
      });
      dc.addEventListener('click',function(){sb.from('games').delete().eq('id',g.id).then(function(){renderGames();});});
      p.appendChild(ac);p.appendChild(dc);return;
    }
    if(g.status==='drawing'){
      var mine=iP1?g.art1:g.art2,theirs=iP1?g.art2:g.art1;
      if(!mine){
        K.draw(box,function(arrs){
          var u={updated_at:nowIso()};u[iP1?'art1':'art2']=arrs;
          sb.from('games').update(u).eq('id',g.id).then(function(r){
            if(r.error){toast(errT(r.error));return;}
            openGame(box,g.id);
          });
        });
        return;
      }
      if(!theirs){watchGame(box,g,'gWaitDraw');return;}
      sb.from('games').update({status:'playing',state:g.kind==='chess'?{board:startBoard()}:unoInitState(),turn:g.p1,ver:1,updated_at:nowIso()})
        .eq('id',g.id).eq('status','drawing').then(function(r){
          if(r.error){toast(errT(r.error));return;}
          openGame(box,g.id);
        });
      return;
    }
    if(g.status==='playing'){
      var A=artSet(K.names,iP1?g.art1:g.art2),B=artSet(K.names,iP1?g.art2:g.art1),net={g:g,opp:oppName};
      if(g.kind==='chess')chessPlay(box,{w:A,b:B},net);else unoPlay(box,{me:A,bot:B},net);
      return;
    }
    var p2=gamePanel(box,t(K.key));
    p2.appendChild(botSay(t(g.winner===me.id?'gDoneWin':g.winner?'gDoneLose':'gDoneDraw')));
  }).catch(function(e){toast(errT(e));});
}
function gamesList(panel){
  var out=el('div');panel.appendChild(out);
  sb.from('games').select('id,kind,p1,p2,status,turn,updated_at').in('status',['invited','drawing','playing'])
    .order('updated_at',{ascending:false}).limit(10).then(function(r){
      if(r.error||!r.data||!r.data.length)return;
      var ids=[];r.data.forEach(function(g){ids.push(g.p1,g.p2);});
      return fetchProfiles(ids).then(function(){
        out.appendChild(el('div','lab',t('gFriendsTitle')));
        r.data.forEach(function(g){
          var iP1=g.p1===me.id,opp=prof(iP1?g.p2:g.p1);
          var st=g.status==='invited'?(iP1?'gStWaitAccept':'gStInvite'):g.status==='drawing'?'gStDrawing':(g.turn===me.id?'gStYourTurn':'gStTheirTurn');
          var row=el('div','acc');
          var b=el('button','who');b.type='button';b.appendChild(avatarFor('sm',opp));
          var nm=el('div','nm');nm.appendChild(el('b',null,t(GKIND[g.kind].key)+' · '+opp.display));nm.appendChild(el('span','mut',t(st)));
          b.appendChild(nm);b.addEventListener('click',function(){openGame($('#v-games'),g.id);});
          var d=el('button','ghost',t('del'));d.type='button';
          d.addEventListener('click',function(){sb.from('games').delete().eq('id',g.id).then(function(){renderGames();});});
          row.appendChild(b);row.appendChild(d);out.appendChild(row);
        });
      });
    }).catch(function(){});
}

/* ---------- nacrtane (pixel) ikonice za igre ---------- */
var ICO_PAL={K:'#2b2b3a',R:'#e63946',P:'#ffc2cc',G:'#b8aee0',S:'#9fb3d9',W:'#ffffff'};
var ICO_ROWS={
heart:['................','...KKKK..GGGG...','..KRRRRKG....G..','.KRPPRRR......G.','.KRPRRRR......G.','.KRRRRRR......G.','.KRRRRRR......G.','..KRRRRR.....G..','...KRRRR....G...','....KRRR...G....','.....KRR..G.....','......KRG.......','.......KG.......','................','................','................'],
bot:['................','.......KK.......','.......RR.......','.......KK.......','..KKKKKKKKKKKK..','.KSSSSSSSSSSSSK.','.KSSWWSSSSWWSSK.','.KSSWKSSSSWKSSK.','.KSSWWSSSSWWSSK.','.KSSSSSSSSSSSSK.','.KSSKKKKKKKKSSK.','.KSSSSSSSSSSSSK.','..KKKKKKKKKKKK..','....KK....KK....','....KK....KK....','................']
};
function iconPix(kind){
  var o=new Array(256).fill(null),x,y;
  function set(a,b,c){if(a>=0&&a<16&&b>=0&&b<16)o[b*16+a]=c;}
  if(ICO_ROWS[kind]){
    for(y=0;y<16;y++)for(x=0;x<16;x++){var ch=ICO_ROWS[kind][y].charAt(x);if(ICO_PAL[ch])set(x,y,ICO_PAL[ch]);}
  }else if(kind==='clock'){
    for(y=0;y<16;y++)for(x=0;x<16;x++){
      var d=Math.sqrt((x-7.5)*(x-7.5)+(y-9.5)*(y-9.5));
      if(d<=6.3&&d>=4.9)set(x,y,'#2b2b3a');else if(d<4.9)set(x,y,'#ffffff');
    }
    for(x=6;x<=9;x++)set(x,1,'#2b2b3a');
    set(7,2,'#2b2b3a');set(8,2,'#2b2b3a');set(7,3,'#2b2b3a');set(8,3,'#2b2b3a');
    for(y=5;y<=9;y++)set(7,y,'#2b2b3a');
    for(x=8;x<=11;x++)set(x,9,'#e63946');
  }else if(kind==='knight'){
    cCells('n').forEach(function(c){set(2+c%12,1+Math.floor(c/12),BOTC);});
    for(x=3;x<=12;x++){set(x,13,BOTC);set(x,14,BOTC);}
  }else if(kind==='uno'){
    for(y=1;y<=12;y++)for(x=7;x<=14;x++)set(x,y,(x===7||x===14||y===1||y===12)?'#2b2b3a':'#118ab2');
    for(y=4;y<=15;y++)for(x=2;x<=9;x++){
      var e=(x===2||x===9||y===4||y===15),dx=(x-5.5)/2.3,dy=(y-9.5)/4.2;
      set(x,y,e?'#2b2b3a':(dx*dx+dy*dy<=1?'#ffffff':'#e63946'));
    }
    set(5,9,'#fcbf49');set(6,9,'#fcbf49');set(5,10,'#fcbf49');set(6,10,'#fcbf49');
  }else if(kind==='friends'){
    [[5.5,'#ff3d81'],[10.5,'#6c3bff']].forEach(function(p){
      for(y=0;y<16;y++)for(x=0;x<16;x++){
        var hd=Math.sqrt((x-p[0])*(x-p[0])+(y-5.5)*(y-5.5)),bx=(x-p[0])/4.2,by=(y-14.5)/5.2;
        if(hd<=3.1||(y>=9&&bx*bx+by*by<=1))set(x,y,p[1]);
      }
    });
  }
  return o;
}
function iconEl(kind){
  var c=document.createElement('canvas');c.width=c.height=16;c.className='gic';
  var x=c.getContext('2d'),p=iconPix(kind);
  for(var i=0;i<256;i++){if(p[i]){x.fillStyle=p[i];x.fillRect(i%16,i>>4,1,1);}}
  return c;
}
var GICON={fin:'heart',drw:'clock',ch:'knight',uno:'uno'};

function renderGames(){
  stopGames();
  var box=$('#v-games');box.innerHTML='';
  var panel=el('div','panel');
  panel.appendChild(botSay(t('gMenuHi')));
  gamesList(panel);
  [['fin','gFinishTitle','gFinishDesc',gameFinish,'gBestPct'],
   ['drw','gDrawTitle','gDrawDesc',gameDraw,'gBestStars'],
   ['ch','gChessTitle','gChessDesc',function(b){gameMode(b,'chess');},'gWins'],
   ['uno','gUnoTitle','gUnoDesc',function(b){gameMode(b,'uno');},'gWins']].forEach(function(g){
    var b=el('button','gcard');b.type='button';
    b.appendChild(iconEl(GICON[g[0]]));
    var tx=el('div','gtxt');
    tx.appendChild(el('b',null,t(g[1])));
    tx.appendChild(el('span','mut',t(g[2])));
    var st=gstats[g[0]];
    if(st.played)tx.appendChild(el('span','mut',t('gPlayed',st.played)+(st.best?' · '+t(g[4],st.best):'')));
    b.appendChild(tx);
    b.addEventListener('click',function(){g[3](box);});
    panel.appendChild(b);
  });
  box.appendChild(panel);
}

/* ---------- theme ---------- */
var THEME_KEY='artonline_theme';
var rootEl=document.documentElement;
function currentTheme(){
  var t=rootEl.getAttribute('data-theme');
  if(t==='light'||t==='dark')return t;
  return (window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
}
function syncThemeBtn(){
  var dark=currentTheme()==='dark';
  $('#theme').textContent=dark?'\u2600\uFE0E':'\u263E';
  $('#theme').setAttribute('aria-label',dark?t('themeToLight'):t('themeToDark'));
}
$('#theme').addEventListener('click',function(){
  var next=currentTheme()==='dark'?'light':'dark';
  rootEl.setAttribute('data-theme',next);
  try{localStorage.setItem(THEME_KEY,next);}catch(e){}
  syncThemeBtn();
});
syncThemeBtn();

$('#lang').addEventListener('click',function(){setLang(lang==='sr'?'en':'sr');});

/* init */
(function(){
  var nb=document.querySelector('nav button[data-v=notifs]');
  if(nb){var bd=el('span','nbadge');bd.hidden=true;nb.appendChild(bd);}
})();
setSize(32);setColor(color);setTool('pen');applyStatic();
document.body.classList.add('guest');
if(!sb){$('#auth').hidden=false;$('#auth').textContent='Supabase library failed to load. Check your connection.';}
else loadMe().then(function(p){if(p)enter();else showAuth();}).catch(function(){showAuth();});
})();
