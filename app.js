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
    usernameFixed:'(ne može se mijenjati)'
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
    usernameFixed:'(cannot be changed)'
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
function rowProf(r){return {id:r.id,username:r.username,display:r.display_name,avatar:r.avatar_url||'',following:[]};}
function prof(id){return pc[id]||{id:'',username:'?',display:'?',avatar:'',following:[]};}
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
      if(a[0].error||!a[0].data)return null;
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

/* ---------- prijava ---------- */
function showAuth(){
  me=null;document.body.classList.add('guest');
  ['feed','create','games','profile'].forEach(function(k){$('#v-'+k).hidden=true;});
  $('#auth').hidden=false;renderAuth();
}
function enter(){
  document.body.classList.remove('guest');$('#auth').hidden=true;
  viewId=null;feedExtra=null;feedLimit=10;show('feed');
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
      :sb.auth.signInWithPassword({email:emailOf(u),password:pass});
    q.then(function(r){
      go.disabled=false;
      if(r.error){msg.textContent=/already|registered/i.test(r.error.message)?t('userTaken'):(mode==='in'?t('badLogin'):errT(r.error));return;}
      if(!r.data.session){msg.textContent=t('confirmOn');return;}
      return loadMe().then(function(pr){if(pr)enter();else msg.textContent=t('loadErr');});
    }).catch(function(e){go.disabled=false;msg.textContent=errT(e);});
  }
  go.addEventListener('click',submit);
  [un,dn,pw].forEach(function(i){if(i)i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();submit();}});});
  panel.appendChild(msg);panel.appendChild(go);box.appendChild(panel);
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
  ['feed','create','games','profile'].forEach(function(k){$('#v-'+k).hidden=(k!==v);});
  document.querySelectorAll('nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v===v);});
  if(v==='feed')renderFeed();
  if(v==='games')renderGames();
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
      line.appendChild(el('b',null,au.display+' '));
      line.appendChild(document.createTextNode(c.text||''));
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
      if(c.a===me.id||p.a===me.id)meta.appendChild(d);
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
  var nm=el('div','nm');nm.appendChild(el('b',null,au.display));nm.appendChild(el('span','mut','@'+au.username+' · '+ago(p.t)));
  who.appendChild(nm);who.addEventListener('click',function(){openProfile(p.a);});
  head.appendChild(who);
  if(p.a===me.id){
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
    box.innerHTML='';box.appendChild(el('div','empty',t('loadErr')));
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
  box.appendChild(el('div','mut','@'+pr.username+' '+t('usernameFixed')));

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
    var disp=dn.value.trim();
    if(!disp||disp.length>30){toast(t('displayErr'));return;}
    sv.disabled=true;
    var up=(draft&&draft.indexOf('data:')===0)?uploadImage(draft,'avatar'):Promise.resolve(draft);
    up.then(function(url){
      return sb.from('profiles').update({display_name:disp,avatar_url:url||null}).eq('id',me.id).then(function(r){
        if(r.error)throw r.error;
        pr.display=disp;pr.avatar=url||'';
        renderProfile();toast(t('profileSaved'));
      });
    }).catch(function(e){toast(errT(e));}).then(function(){sv.disabled=false;});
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
        var nm=el('div','nm');nm.appendChild(el('b',null,pr.display));nm.appendChild(el('span','mut','@'+pr.username));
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
  }).catch(function(){
    if(tok!==profTok)return;
    box.innerHTML='';box.appendChild(el('div','empty',t('loadErr')));
  });
}
function drawProfile(box,pr,ps,fN,gN){
  box.innerHTML='';
  var mine=pr.id===me.id;
  var likes=ps.reduce(function(a,p){return a+p.likedBy.length;},0);
  var pf=el('div','pf');pf.appendChild(avatarFor('',pr));
  var info=el('div');
  info.appendChild(el('b',null,pr.display));
  info.appendChild(el('div','mut','@'+pr.username));
  var st=el('div','stats');
  [[ps.length,t('drawingsWord')],[likes,t('likesWord')],[fN,t('followersWord')],[gN,t('followingWord')]].forEach(function(x){
    var s=el('span');s.appendChild(el('strong',null,String(x[0])));s.appendChild(document.createTextNode(' '+x[1]));st.appendChild(s);
  });
  info.appendChild(st);
  var btns=el('div','row');btns.style.marginTop='8px';
  info.appendChild(btns);pf.appendChild(info);box.appendChild(pf);
  if(mine){
    var eb=el('button','tb',t('editProfile'));eb.type='button';btns.appendChild(eb);
    var lo=el('button','tb',t('logout'));lo.type='button';btns.appendChild(lo);
    lo.addEventListener('click',function(){sb.auth.signOut().then(showAuth);});
    var pe=buildProfileEditor(pr);pe.hidden=true;box.appendChild(pe);
    eb.addEventListener('click',function(){pe.hidden=!pe.hidden;});
    box.appendChild(buildFind());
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

function chessPlay(box,imgs){
  stopGames();box.innerHTML='';
  var b=startBoard(),sel=-1,tg=[],busy=false,over=false;
  var panel=el('div','panel');panel.appendChild(gHead(box,t('gChessTitle')));
  var bot=botSay(t('gYourMove'));panel.appendChild(bot);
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
    over=true;botSet(bot,t(r==='win'?'gWin':r==='lose'?'gLose':'gDrawMsg'));
    gstats.ch.played++;if(r==='win')gstats.ch.best++;saveG();
    var rb=el('button','primary',t('gRematch'));rb.type='button';
    rb.addEventListener('click',function(){chessPlay(box,imgs);});
    panel.appendChild(rb);
  }
  function after(){
    if(!legal(b,false).length){end(inChk(b,false)?'win':'draw');return;}
    busy=true;botSet(bot,t('gThink'));
    setTimeout(function(){
      var m=botPick(b);b=mk(b,m);draw();busy=false;
      if(!legal(b,true).length){end(inChk(b,true)?'lose':'draw');return;}
      botSet(bot,t(inChk(b,true)?'gCheckMsg':'gYourMove'));
    },350);
  }
  cv.addEventListener('pointerdown',function(e){
    if(busy||over)return;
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
}

function chessDraw(box,botImgs){
  var mine=[],i=0,saved=null;
  try{saved=JSON.parse(localStorage.getItem(CK)||'null');}catch(e){}
  if(!(Array.isArray(saved)&&saved.length===6&&saved.every(function(a){return Array.isArray(a)&&a.length===144;})))saved=null;
  function go(arrs){
    try{localStorage.setItem(CK,JSON.stringify(arrs));}catch(e){}
    var im={w:{},b:{}};
    CHT.forEach(function(k,j){im.w[k]=pieceCanvas(arrs[j]);im.b[k]=botImgs[j];});
    chessPlay(box,im);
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
  go.addEventListener('click',function(){chessDraw(box,cvs);});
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

function unoPlay(box,art){
  stopGames();box.innerHTML='';
  var deck=uShuffle(uDeck()),disc=[],hands={me:[],bot:[]},cur='',turn='me',drew=false,over=false,pend=-1;
  function pull(){
    if(!deck.length){var tp=disc.pop();deck=uShuffle(disc);disc=[tp];}
    return deck.pop();
  }
  function give(w,n){for(var i=0;i<n;i++){var c=pull();if(c)hands[w].push(c);}}
  give('me',7);give('bot',7);
  var f=pull();
  while(!/^\d$/.test(f.v)){deck.unshift(f);f=pull();}
  f.o='bot';disc.push(f);cur=f.c;
  function playable(cd){return cd.c==='W'||cd.c===cur||cd.v===disc[disc.length-1].v;}
  function ok(i){return turn==='me'&&!over&&pend<0&&playable(hands.me[i])&&(!drew||i===hands.me.length-1);}

  var panel=el('div','panel');panel.appendChild(gHead(box,t('gUnoTitle')));
  var bot=botSay(t('gUYour'));panel.appendChild(bot);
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
    if(turn!=='me'||!drew||over)return;
    drew=false;turn='bot';botSet(bot,t('gUBot'));render();botAct();
  });
  [botRow,mid,chooser,hand,pass,tail].forEach(function(n){panel.appendChild(n);});
  box.appendChild(panel);

  function render(){
    botRow.innerHTML='';botRow.appendChild(el('div','mut',t('gUCards',hands.bot.length)));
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
    chooser.hidden=pend<0;pass.hidden=!(drew&&turn==='me'&&!over);
  }
  function play(who,i,col){
    var cd=hands[who].splice(i,1)[0],other=who==='me'?'bot':'me',fx='';
    cd.o=who;disc.push(cd);cur=col;drew=false;
    if(cd.v==='d2'){give(other,2);fx='d2';}
    else if(cd.v==='w4'){give(other,4);fx='w4';}
    else if(cd.v==='skip'||cd.v==='rev')fx='skip';
    turn=fx?who:other;
    if(!hands[who].length){render();finish(who);return;}
    botSet(bot,fx?t('gUFx',fx+(who==='me'?'Bot':'Me')):t(turn==='me'?'gUYour':'gUBot'));
    render();
    if(turn==='bot')botAct();
  }
  function onPlay(i){
    if(!ok(i))return;
    if(hands.me[i].c==='W'){pend=i;botSet(bot,t('gUChoose'));render();return;}
    play('me',i,hands.me[i].c);
  }
  function onDraw(){
    if(turn!=='me'||over||drew||pend>=0)return;
    give('me',1);
    var n=hands.me[hands.me.length-1];
    if(n&&playable(n)){drew=true;botSet(bot,t('gUDrewPlay'));render();}
    else{turn='bot';botSet(bot,t('gUDrewPass'));render();botAct();}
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
    botSet(bot,t(w==='me'?'gUWin':'gULose'));
    var rb=el('button','primary',t('gRematch'));rb.type='button';
    rb.addEventListener('click',function(){unoPlay(box,art);});
    tail.appendChild(rb);
  }
  render();
}

function unoDraw(box,botArt){
  var mine=[],i=0,saved=null;
  try{saved=JSON.parse(localStorage.getItem(UK)||'null');}catch(e){}
  if(!(Array.isArray(saved)&&saved.length===4&&saved.every(function(a){return Array.isArray(a)&&a.length===144;})))saved=null;
  function go(arrs){
    try{localStorage.setItem(UK,JSON.stringify(arrs));}catch(e){}
    var a={me:{},bot:{}};
    UKEYS.forEach(function(k,j){a.me[k]=pieceCanvas(arrs[j]);a.bot[k]=botArt[j];});
    unoPlay(box,a);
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
  go.addEventListener('click',function(){unoDraw(box,cvs);});
  panel.appendChild(go);box.appendChild(panel);
  var k=0;
  gTimer=setInterval(function(){
    for(var n=0;n<5&&k<q.length;n++,k++){
      var cx=cvs[q[k][0]].getContext('2d');cx.fillStyle=BOTC;cx.fillRect(q[k][1]%12,Math.floor(q[k][1]/12),1,1);
    }
    if(k>=q.length){stopGames();botSet(bot,t('gUnoYourTurn'));go.hidden=false;}
  },40);
}

function renderGames(){
  stopGames();
  var box=$('#v-games');box.innerHTML='';
  var panel=el('div','panel');
  panel.appendChild(botSay(t('gMenuHi')));
  [['fin','gFinishTitle','gFinishDesc',gameFinish,'gBestPct'],
   ['drw','gDrawTitle','gDrawDesc',gameDraw,'gBestStars'],
   ['ch','gChessTitle','gChessDesc',gameChess,'gWins'],
   ['uno','gUnoTitle','gUnoDesc',gameUno,'gWins']].forEach(function(g){
    var b=el('button','gcard');b.type='button';
    b.appendChild(el('b',null,t(g[1])));
    b.appendChild(el('span','mut',t(g[2])));
    var st=gstats[g[0]];
    if(st.played)b.appendChild(el('span','mut',t('gPlayed',st.played)+(st.best?' · '+t(g[4],st.best):'')));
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
setSize(32);setColor(color);setTool('pen');applyStatic();
document.body.classList.add('guest');
if(!sb){$('#auth').hidden=false;$('#auth').textContent='Supabase library failed to load. Check your connection.';}
else loadMe().then(function(p){if(p)enter();else showAuth();}).catch(showAuth);
})();
