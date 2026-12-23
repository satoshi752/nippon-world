const SUPABASE_URL = 'https://bguvdpxhgdyadnppyfcx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_wOpNQ-Bhaw6g9N4_YpRGHA_ebrqQFAI';
const ROOM_KEY = 'nippon-community-room-v1';
const draftKey = (room,kind) => `nippon-community-draft:${room}:${kind}`;
const copy = {
  ru: { eyebrow:'Сообщество · NIPPON WORLD',title:'Япония — тема для разговора.',intro:'Обменивайтесь маршрутами, впечатлениями и вопросами с другими людьми, которые любят Японию.',roomsLabel:'Выберите круг',roomNote:'Разговоры открыты всем. Публикации видны посетителям сайта.',liveLabel:'Живой разговор',liveTitle:'Сейчас в комнате',rooms:{travel:['Путешествия','Маршруты, районы и открытия по дороге.'],culture:['Культура','Искусство, история, обычаи и повседневность.'],anime:['Аниме','Фильмы, студии, авторы и миры анимации.'],language:['Японский','Практика языка и вопросы о живой речи.'],lounge:['У ирори','Знакомства и разговоры обо всём японском.']},loginTitle:'Войти в сообщество',loginCopy:'Получите одноразовую ссылку для входа на электронную почту. Пароль не нужен.',email:'Электронная почта',sendLink:'Прислать ссылку',mailSent:'Ссылка отправлена. Откройте письмо на этом устройстве, чтобы войти.',loginError:'Не удалось отправить ссылку. Проверьте адрес и попробуйте ещё раз.',privacy:'Профиль, публикации и сообщения открыты посетителям сайта. Не указывайте личные данные.',name:'Имя в сообществе',namePlaceholder:'Как к вам обращаться',saveProfile:'Сохранить имя',saved:'Профиль сохранён',signOut:'Выйти',welcome:'Вы вошли. Теперь можно делиться заметками и писать в комнату.',postLabel:'Ваша заметка для этой комнаты',postPlaceholder:'Расскажите о месте, задайте вопрос или поделитесь наблюдением…',postButton:'Опубликовать',postLogin:'Войдите, чтобы опубликовать заметку',loading:'Загружаем разговоры…',emptyPosts:'Здесь пока тихо. Откройте разговор своим наблюдением или вопросом.',emptyMessages:'Начните короткий разговор — он появится здесь у всех участников.',connection:'В сети · обновления живые',connecting:'Подключаем комнату…',offline:'Нет связи. Повторяем подключение…',like:'Нравится',liked:'Понравилось',delete:'Удалить свою публикацию',chatPlaceholder:'Сообщение в комнату…',sendMessage:'Отправить сообщение',messageLogin:'Войдите, чтобы писать в комнату',loadError:'Не удалось загрузить разговоры. Попробуйте обновить страницу.',sendError:'Не удалось отправить. Текст сохранён в поле — повторите, когда связь вернётся.',savedDraft:'Черновик сохранён на этом устройстве',justNow:'только что',characters:'знаков',deleted:'Удалено'},
  en: { eyebrow:'Community · NIPPON WORLD',title:'Japan is better explored together.',intro:'Share routes, impressions, and questions with people who love Japan.',roomsLabel:'Choose a circle',roomNote:'Conversations are open. Posts can be read by any visitor.',liveLabel:'Live conversation',liveTitle:'In the room now',rooms:{travel:['Travel notes','Routes, neighborhoods, and discoveries along the way.'],culture:['Culture','Art, history, customs, and everyday life.'],anime:['Anime','Films, studios, creators, and animated worlds.'],language:['Japanese','Practice the language and ask about living speech.'],lounge:['By the irori','Introductions and anything Japan brings to mind.']},loginTitle:'Join the community',loginCopy:'Get a one-time sign-in link by email. No password needed.',email:'Email address',sendLink:'Email me a link',mailSent:'Link sent. Open the email on this device to sign in.',loginError:'Could not send the link. Check the address and try again.',privacy:'Profiles, posts, and messages are public to site visitors. Do not share personal information.',name:'Community name',namePlaceholder:'What should people call you?',saveProfile:'Save name',saved:'Profile saved',signOut:'Sign out',welcome:'You are in. Share a note or write to the room.',postLabel:'A note for this room',postPlaceholder:'Share a place, ask a question, or tell us what you noticed…',postButton:'Publish note',postLogin:'Sign in to publish a note',chatPlaceholder:'Message the room…',sendMessage:'Send message',messageLogin:'Sign in to write in the room',loading:'Loading conversations…',emptyPosts:'It is quiet here for now. Start with a question or something you noticed.',emptyMessages:'Start a short conversation and it will appear here for everyone.',connection:'Online · live updates',connecting:'Connecting to the room…',offline:'Connection lost. Trying again…',like:'Like',liked:'Liked',delete:'Delete your post',loadError:'Could not load the conversation. Try refreshing the page.',sendError:'Could not send. Your text remains in the field; try again when online.',savedDraft:'Draft saved on this device',justNow:'just now',characters:'characters',deleted:'Deleted'},
  ja: { eyebrow:'コミュニティ · NIPPON WORLD',title:'日本のことを、みんなで語ろう。',intro:'日本が好きな人たちと、旅の計画や発見、疑問を共有できます。',roomsLabel:'話題を選ぶ',roomNote:'会話は公開されています。投稿はサイトの訪問者に表示されます。',liveLabel:'リアルタイムの会話',liveTitle:'いまのルーム',rooms:{travel:['旅のノート','ルート、街の表情、旅先での発見。'],culture:['文化','芸術、歴史、習慣、日々の暮らし。'],anime:['アニメ','作品、スタジオ、作り手、物語の世界。'],language:['日本語','日本語を練習し、自然な表現を質問。'],lounge:['囲炉裏ばた','自己紹介や日本にまつわる自由な話題。']},loginTitle:'コミュニティに参加',loginCopy:'メールで一度限りのログインリンクを受け取ります。パスワードは不要です。',email:'メールアドレス',sendLink:'ログインリンクを送信',mailSent:'リンクを送信しました。この端末でメールを開いてください。',loginError:'リンクを送信できません。アドレスを確認して再度お試しください。',privacy:'プロフィール、投稿、メッセージは公開されます。個人情報を書き込まないでください。',name:'コミュニティでの名前',namePlaceholder:'表示する名前',saveProfile:'名前を保存',saved:'プロフィールを保存しました',signOut:'ログアウト',welcome:'ログインしました。投稿やルームでの会話を始めましょう。',postLabel:'このルームへの投稿',postPlaceholder:'場所を紹介したり、質問したり、気づいたことを共有できます…',postButton:'投稿する',postLogin:'投稿するにはログインしてください',chatPlaceholder:'ルームにメッセージを書く…',sendMessage:'メッセージを送信',messageLogin:'ルームへの投稿にはログインしてください',loading:'会話を読み込み中…',emptyPosts:'まだ投稿はありません。質問や発見を共有してみましょう。',emptyMessages:'短いメッセージを送ると、ここに参加者みんなに表示されます。',connection:'接続中 · リアルタイム更新',connecting:'ルームに接続中…',offline:'接続が切れました。再接続しています…',like:'いいね',liked:'いいね済み',delete:'自分の投稿を削除',loadError:'会話を読み込めません。ページを再読み込みしてください。',sendError:'送信できません。入力内容は残っています。接続後にもう一度お試しください。',savedDraft:'下書きをこの端末に保存しました',justNow:'たった今',characters:'文字',deleted:'削除しました'}
};
const roomIds = ['travel','culture','anime','language','lounge'];
const roomTags = { ru:{travel:'ПУТЕШЕСТВИЯ',culture:'КУЛЬТУРА',anime:'АНИМЕ',language:'ЯПОНСКИЙ',lounge:'ГОСТИНАЯ'}, en:{travel:'TRAVEL',culture:'CULTURE',anime:'ANIME',language:'JAPANESE',lounge:'LOUNGE'}, ja:{travel:'旅',culture:'文化',anime:'アニメ',language:'日本語',lounge:'談話室'} };
const reportCopy = {
  ru:{eyebrow:'Сообщить модераторам',title:'Что не так с этим сообщением?',intro:'Жалоба будет видна только администрации сообщества.',reason:'Причина',details:'Подробности (необязательно)',placeholder:'Коротко опишите проблему',submit:'Отправить жалобу',cancel:'Отмена',sent:'Спасибо. Жалоба отправлена администрации.',duplicate:'Вы уже сообщали об этом сообщении.',error:'Не удалось отправить жалобу. Повторите позже.',close:'Закрыть',report:'Пожаловаться',reasons:{spam:'Спам или реклама',abuse:'Оскорбления или травля',incorrect:'Опасная или явно неверная информация',other:'Другое'}},
  en:{eyebrow:'Report to moderators',title:'What is wrong with this post?',intro:'Only community moderators can see your report.',reason:'Reason',details:'Details (optional)',placeholder:'Briefly describe the issue',submit:'Send report',cancel:'Cancel',sent:'Thanks. Your report was sent to the moderators.',duplicate:'You have already reported this item.',error:'Could not send the report. Try again later.',close:'Close',report:'Report',reasons:{spam:'Spam or advertising',abuse:'Abuse or harassment',incorrect:'Unsafe or clearly false information',other:'Other'}},
  ja:{eyebrow:'モデレーターに報告',title:'この投稿の問題を教えてください。',intro:'報告内容はコミュニティの管理者のみが確認できます。',reason:'理由',details:'詳細（任意）',placeholder:'問題の内容を簡潔に入力してください',submit:'報告を送信',cancel:'キャンセル',sent:'ありがとうございます。管理者に報告しました。',duplicate:'この投稿はすでに報告済みです。',error:'報告を送信できません。後でもう一度お試しください。',close:'閉じる',report:'報告',reasons:{spam:'スパム・広告',abuse:'侮辱・嫌がらせ',incorrect:'危険または明らかに誤った情報',other:'その他'}}
};
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt = value => { const locale = lang === 'ja' ? 'ja-JP' : lang === 'ru' ? 'ru-RU' : 'en-US'; const date = new Date(value); const now = new Date(); if (now - date < 60000) return text().justNow; return new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(date); };
const text = () => copy[lang] || copy.en;
const safeGet = key => { try { return localStorage.getItem(key); } catch { return null; } };
const savedLanguage = safeGet('nippon-language-v1');
let lang = (() => { try { return JSON.parse(savedLanguage) || ((navigator.language || 'ru').slice(0,2)); } catch { return savedLanguage || ((navigator.language || 'ru').slice(0,2)); } })();
if (!copy[lang]) lang = 'en';
let supabase, user = null, activeRoom = roomIds.includes(safeGet(ROOM_KEY)) ? safeGet(ROOM_KEY) : 'travel', liveChannel = null, booted = false, profile = null, busy = false, reportTarget = null;
const $ = selector => document.querySelector(selector);
function renderStatic() {
  const c = text();
  const report = reportCopy[lang] || reportCopy.en;
  document.querySelectorAll('[data-community]').forEach(node => { const value = c[node.dataset.community]; if (value) node.textContent = value; });
  document.querySelectorAll('[data-community-aria]').forEach(node => { const value = c[node.dataset.communityAria]; if (value) node.setAttribute('aria-label', value); });
  $('#communityRoomList').innerHTML = roomIds.map((id,i) => `<button class="community-room ${id === activeRoom ? 'is-active' : ''}" type="button" data-room="${id}" aria-pressed="${id === activeRoom}"><span class="community-room-number">0${i+1}</span><span><strong>${esc(c.rooms[id][0])}</strong><small>${esc(c.rooms[id][1])}</small></span><span aria-hidden="true">↗</span></button>`).join('');
  const room = c.rooms[activeRoom]; $('#communityRoomKicker').textContent = `NIPPON / ${roomTags[lang][activeRoom]}`; $('#communityRoomTitle').textContent = room[0]; $('#communityRoomDescription').textContent = room[1];
  $('#communityPostLabel').textContent = c.postLabel; $('#communityPostText').placeholder = c.postPlaceholder; $('#communityPostSubmit').textContent = c.postButton; $('#communityPrivacyNote').textContent = c.privacy; $('#communityChatText').placeholder = c.chatPlaceholder; $('#communityChatLabel').textContent = c.chatPlaceholder; $('#communityChatSubmit').setAttribute('aria-label',c.sendMessage);
  document.querySelectorAll('[data-report]').forEach(node=>{node.textContent=report[node.dataset.report];});
  $('#communityReportTitle').textContent=report.title; $('#communityReportIntro').textContent=report.intro; $('#communityReportReasonLabel').textContent=report.reason; $('#communityReportDetailsLabel').textContent=report.details; $('#communityReportDetails').placeholder=report.placeholder; $('#communityReportSubmit').textContent=report.submit; $('#communityReportCancel').textContent=report.cancel; $('#communityReportClose').setAttribute('aria-label',report.close); $('#communityReportReason').innerHTML=Object.entries(report.reasons).map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('');
  if (user) renderAuth(); else renderAuth();
}
function renderAuth(message = '') {
  const c = text();
  if (!user) {
    $('#communityAuth').innerHTML = `<form class="community-login" id="communityLoginForm"><div><strong>${esc(c.loginTitle)}</strong><p>${esc(c.loginCopy)}</p></div><label><span>${esc(c.email)}</span><input id="communityEmail" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"></label><button class="community-login-button" type="submit">${esc(c.sendLink)} ↗</button><span class="community-feedback" id="communityAuthFeedback" role="status">${esc(message)}</span></form>`;
    $('#communityPostForm').classList.add('is-locked'); $('#communityPostText').disabled = true; $('#communityPostText').placeholder = c.postLogin; $('#communityPostSubmit').disabled = true; $('#communityChatText').disabled = true; $('#communityChatText').placeholder = c.messageLogin; $('#communityChatSubmit').disabled = true;
  } else {
    const defaultName = profile?.display_name || user.user_metadata?.display_name || '';
    $('#communityAuth').innerHTML = `<div class="community-member"><span class="community-member-mark" aria-hidden="true">${esc((defaultName || 'N').slice(0,1).toLocaleUpperCase())}</span><div class="community-member-copy"><strong>${esc(c.welcome)}</strong><form id="communityProfileForm"><label><span>${esc(c.name)}</span><input id="communityDisplayName" value="${esc(defaultName)}" maxlength="32" placeholder="${esc(c.namePlaceholder)}" required></label><button type="submit">${esc(c.saveProfile)}</button><span class="community-feedback" id="communityAuthFeedback" role="status">${esc(message)}</span></form></div><button class="community-signout" id="communitySignOut" type="button">${esc(c.signOut)}</button></div>`;
    $('#communityPostForm').classList.remove('is-locked'); $('#communityPostText').disabled = false; $('#communityPostText').placeholder = c.postPlaceholder; $('#communityPostSubmit').disabled = false; $('#communityChatText').disabled = false; $('#communityChatText').placeholder = c.chatPlaceholder; $('#communityChatSubmit').disabled = false;
  }
}
function restoreDrafts() {
  try { $('#communityPostText').value=localStorage.getItem(draftKey(activeRoom,'post'))||''; $('#communityChatText').value=localStorage.getItem(draftKey(activeRoom,'chat'))||''; } catch {}
}
function initials(name) { return [...String(name || 'N')].slice(0,2).join('').toLocaleUpperCase(); }
async function loadProfile() {
  if (!user) { profile = null; return; }
  const { data, error } = await supabase.from('profiles').select('id,display_name,bio').eq('id',user.id).maybeSingle();
  if (!error) profile = data;
}
async function loadRoom() {
  if (!supabase) return;
  const roomId=activeRoom;
  $('#communityPosts').innerHTML = `<p class="community-loading">${esc(text().loading)}</p>`;
  const c = text();
  try {
    const [postResult, messageResult] = await Promise.all([
      supabase.from('posts').select('id,room,body,created_at,author_id').eq('room',roomId).order('created_at',{ascending:false}).limit(30),
      supabase.from('room_messages').select('id,room,body,created_at,sender_id').eq('room',roomId).order('created_at',{ascending:true}).limit(50)
    ]);
    if (postResult.error) throw postResult.error;
    if (messageResult.error) throw messageResult.error;
    const posts = postResult.data || [], messages = messageResult.data || [];
    if(roomId!==activeRoom)return;
    const ids = [...new Set([...posts.map(p=>p.author_id),...messages.map(m=>m.sender_id)].filter(Boolean))];
    const [peopleResult, likesResult] = await Promise.all([
      ids.length ? supabase.from('profiles').select('id,display_name').in('id',ids) : Promise.resolve({data:[],error:null}),
      posts.length ? supabase.from('post_likes').select('post_id,user_id').in('post_id',posts.map(p=>p.id)) : Promise.resolve({data:[],error:null})
    ]);
    const people = new Map((peopleResult.data || []).map(p=>[p.id,p.display_name || 'NIPPON member']));
    const likes = likesResult.data || [];
    $('#communityPosts').innerHTML = posts.length ? posts.map(post => {
      const author = people.get(post.author_id) || (lang === 'ja' ? 'メンバー' : lang === 'ru' ? 'Участник' : 'Member');
      const own = user?.id === post.author_id;
      const postLikes = likes.filter(item=>item.post_id===post.id);
      const liked = postLikes.some(item=>item.user_id===user?.id);
      const report=reportCopy[lang]||reportCopy.en;
      return `<article class="community-post" data-post="${esc(post.id)}"><div class="community-post-mark" aria-hidden="true">${esc(initials(author))}</div><div class="community-post-body"><div class="community-post-meta"><strong>${esc(author)}</strong><time datetime="${esc(post.created_at)}">${esc(dt(post.created_at))}</time></div><p>${esc(post.body).replace(/\n/g,'<br>')}</p><div class="community-post-actions"><button type="button" class="community-like ${liked?'is-liked':''}" data-like="${esc(post.id)}" aria-pressed="${liked}" ${user?'':'disabled'}>${liked?'♥':'♡'} <span>${esc(liked?c.liked:c.like)}</span> <b>${postLikes.length}</b></button>${own?`<button type="button" class="community-delete" data-delete-post="${esc(post.id)}">${esc(c.delete)}</button>`:user?`<button type="button" class="community-report-trigger" data-report-kind="post" data-report-id="${esc(post.id)}">${esc(report.report)}</button>`:''}</div></div></article>`;
    }).join('') : `<p class="community-empty">${esc(c.emptyPosts)}</p>`;
    $('#communityMessages').innerHTML = messages.length ? messages.map(message=>{ const author=people.get(message.sender_id)||(lang==='ja'?'メンバー':lang==='ru'?'Участник':'Member'); const own=user?.id===message.sender_id; const report=reportCopy[lang]||reportCopy.en; return `<article class="community-message"><span class="community-message-avatar" aria-hidden="true">${esc(initials(author))}</span><div><div class="community-message-meta"><strong>${esc(author)}</strong><time datetime="${esc(message.created_at)}">${esc(dt(message.created_at))}</time></div><p>${esc(message.body).replace(/\n/g,'<br>')}</p></div>${own?`<button class="community-message-delete" type="button" data-delete-message="${esc(message.id)}" aria-label="${esc(c.delete)}">×</button>`:user?`<button class="community-message-report" type="button" data-report-kind="message" data-report-id="${esc(message.id)}" aria-label="${esc(report.report)}">⚑</button>`:''}</article>`; }).join('') : `<p class="community-empty community-chat-empty">${esc(c.emptyMessages)}</p>`;
    $('#communityConnection').textContent = c.connection;
  } catch (error) {
    $('#communityPosts').innerHTML = `<p class="community-empty">${esc(c.loadError)}</p>`;
    $('#communityMessages').innerHTML = '';
    $('#communityConnection').textContent = c.offline;
    console.warn('Community room unavailable', error?.message || error);
  }
}
function subscribeRoom() {
  if (!supabase) return;
  if (liveChannel) { supabase.removeChannel(liveChannel); liveChannel = null; }
  $('#communityConnection').textContent = text().connecting;
  liveChannel = supabase.channel(`nippon-room-${activeRoom}`)
    .on('postgres_changes',{event:'*',schema:'public',table:'posts',filter:`room=eq.${activeRoom}`},()=>loadRoom())
    .on('postgres_changes',{event:'*',schema:'public',table:'post_likes'},()=>loadRoom())
    .on('postgres_changes',{event:'*',schema:'public',table:'room_messages',filter:`room=eq.${activeRoom}`},()=>loadRoom())
    .subscribe(status=>{ if (status==='SUBSCRIBED') $('#communityConnection').textContent=text().connection; else if (status==='CHANNEL_ERROR'||status==='TIMED_OUT'||status==='CLOSED') $('#communityConnection').textContent=text().offline; });
}
async function refreshUser() { await loadProfile(); renderAuth(); await loadRoom(); }
async function submitPost(event) {
  event.preventDefault(); if (!user || busy) return;
  const field = $('#communityPostText'), body = field.value.trim(); if (!body) return;
  busy = true; $('#communityPostSubmit').disabled = true;
  try { const {error} = await supabase.from('posts').insert({room:activeRoom,body,author_id:user.id}); if (error) throw error; field.value=''; localStorage.removeItem(draftKey(activeRoom,'post')); await loadRoom(); }
  catch(error) { const status=$('#communityAuthFeedback'); if(status) status.textContent=text().sendError; console.warn('Community post failed',error?.message||error); }
  finally { busy=false; $('#communityPostSubmit').disabled=false; }
}
async function submitMessage(event) {
  event.preventDefault(); if (!user || busy) return;
  const field=$('#communityChatText'), body=field.value.trim(); if(!body) return;
  busy=true; $('#communityChatSubmit').disabled=true;
  try { const {error}=await supabase.from('room_messages').insert({room:activeRoom,body,sender_id:user.id}); if(error) throw error; field.value=''; localStorage.removeItem(draftKey(activeRoom,'chat')); await loadRoom(); $('#communityMessages').scrollTop=$('#communityMessages').scrollHeight; }
  catch(error) { const status=$('#communityAuthFeedback'); if(status) status.textContent=text().sendError; console.warn('Community message failed',error?.message||error); }
  finally { busy=false; $('#communityChatSubmit').disabled=false; }
}
async function startCommunity() {
  if (booted) return; booted=true;
  renderStatic();
  try {
    const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2.121.0');
    supabase=createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{storageKey:'nippon-world-auth'}});
    const {data:{session}}=await supabase.auth.getSession(); user=session?.user||null;
    await loadProfile(); renderAuth(); subscribeRoom(); await loadRoom();
    supabase.auth.onAuthStateChange((_event,session)=>{ user=session?.user||null; queueMicrotask(()=>refreshUser()); });
    $('#communityRoomList').addEventListener('click',event=>{const button=event.target.closest('[data-room]');if(!button||button.dataset.room===activeRoom)return;try{localStorage.setItem(draftKey(activeRoom,'post'),$('#communityPostText').value);localStorage.setItem(draftKey(activeRoom,'chat'),$('#communityChatText').value);}catch{} activeRoom=button.dataset.room;localStorage.setItem(ROOM_KEY,activeRoom);renderStatic();restoreDrafts();subscribeRoom();loadRoom();});
    $('#communityAuth').addEventListener('submit',async event=>{
      event.preventDefault();
      if(event.target.id==='communityLoginForm') {
        const email=$('#communityEmail').value.trim(), feedback=$('#communityAuthFeedback');
        const {error}=await supabase.auth.signInWithOtp({email,options:{emailRedirectTo:`${location.origin}${location.pathname}`}});
        feedback.textContent=error?`${text().loginError} ${error.message}`:text().mailSent;
      } else if(event.target.id==='communityProfileForm') {
        const display_name=$('#communityDisplayName').value.trim().slice(0,32); if(!display_name)return;
        const {error}=await supabase.from('profiles').upsert({id:user.id,display_name},{onConflict:'id'});
        $('#communityAuthFeedback').textContent=error?error.message:text().saved;
        if(!error){profile={...(profile||{}),id:user.id,display_name};await loadRoom();}
      }
    });
    $('#communityAuth').addEventListener('click',event=>{if(event.target.closest('#communitySignOut'))supabase.auth.signOut();});
    $('#communityPostForm').addEventListener('submit',submitPost);
    $('#communityChatForm').addEventListener('submit',submitMessage);
    $('#communityPostText').addEventListener('input',event=>{try{localStorage.setItem(draftKey(activeRoom,'post'),event.target.value);}catch{}});
    $('#communityChatText').addEventListener('input',event=>{try{localStorage.setItem(draftKey(activeRoom,'chat'),event.target.value);}catch{}});
    $('#communityPosts').addEventListener('click',async event=>{
      const like=event.target.closest('[data-like]'), del=event.target.closest('[data-delete-post]');
      if(like&&user){const postId=like.dataset.like;const isLiked=like.getAttribute('aria-pressed')==='true';const query=isLiked?supabase.from('post_likes').delete().eq('post_id',postId).eq('user_id',user.id):supabase.from('post_likes').insert({post_id:postId,user_id:user.id});const {error}=await query;if(!error)await loadRoom();}
      if(del&&user){const {error}=await supabase.from('posts').delete().eq('id',del.dataset.deletePost).eq('author_id',user.id);if(!error)await loadRoom();}
    });
    $('#communityMessages').addEventListener('click',async event=>{const button=event.target.closest('[data-delete-message]');if(!button||!user)return;const {error}=await supabase.from('room_messages').delete().eq('id',button.dataset.deleteMessage).eq('sender_id',user.id);if(!error)await loadRoom();});
    $('#communityPosts').addEventListener('click',event=>{const button=event.target.closest('[data-report-kind]');if(!button||!user)return;reportTarget={kind:button.dataset.reportKind,id:button.dataset.reportId};$('#communityReportStatus').textContent='';$('#communityReportDialog').showModal();});
    $('#communityMessages').addEventListener('click',event=>{const button=event.target.closest('[data-report-kind]');if(!button||!user)return;reportTarget={kind:button.dataset.reportKind,id:button.dataset.reportId};$('#communityReportStatus').textContent='';$('#communityReportDialog').showModal();});
    $('#communityReportClose').addEventListener('click',()=>$('#communityReportDialog').close());
    $('#communityReportCancel').addEventListener('click',()=>$('#communityReportDialog').close());
    $('#communityReportDialog').addEventListener('click',event=>{if(event.target===$('#communityReportDialog'))$('#communityReportDialog').close();});
    $('#communityReportForm').addEventListener('submit',async event=>{
      event.preventDefault(); if(!user||!reportTarget)return;
      const report=reportCopy[lang]||reportCopy.en,button=$('#communityReportSubmit');button.disabled=true;
      try {
        const {error}=await supabase.from('community_reports').insert({reporter_id:user.id,target_kind:reportTarget.kind,target_id:reportTarget.id,reason:$('#communityReportReason').value,details:$('#communityReportDetails').value.trim()});
        if(error)throw error;
        $('#communityReportStatus').textContent=report.sent;$('#communityReportForm').reset();
        setTimeout(()=>{if($('#communityReportDialog').open)$('#communityReportDialog').close();reportTarget=null;},1100);
      } catch(error) {
        $('#communityReportStatus').textContent=error?.code==='23505'?report.duplicate:report.error;
        console.warn('Community report failed',error?.message||error);
      } finally { button.disabled=false; }
    });
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadRoom();});
    renderStatic(); restoreDrafts();
  } catch(error) {
    $('#communityConnection').textContent=text().offline;
    $('#communityPosts').innerHTML=`<p class="community-empty">${esc(text().loadError)}</p>`;
    console.error('Community could not initialize',error);
  }
}
window.addEventListener('nippon:language',event=>{lang=event.detail;if(!copy[lang])lang='en';renderStatic();if(supabase)loadRoom();});
const host=$('#community');
if ('IntersectionObserver' in window) { const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();startCommunity();}},{rootMargin:'500px'});observer.observe(host); }
else startCommunity();

