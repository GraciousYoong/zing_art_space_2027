let lang = 0;               // 0 中文, 1 English
const S = { age: '', level: -1, where: -1, what: -1, name: '' };
const $ = (s, r = document) => r.querySelector(s);
const t = (zh, en) => (Array.isArray(zh) ? zh[lang] : lang ? en : zh);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const todo = (zh, en) => `<span class="todo">${t(zh, en)}</span>`;
const btn = (page, zh, en, cls = '', part = '') => `<a class="btn ${cls}" href="#${page}" data-part="${part}">${t(zh, en)}</a>`;
const ext = 'target="_blank" rel="noopener"';

const tile = (n, up) => `<img class="tile ${up ? 'up' : 'dn'}" src="img/${n}.jpg" alt="">`;
const screenArt = () => `<div class="fold" role="img" aria-label="${t('Zing 的绘画作品', 'Artwork from Zing')}">
  <div>${tile('h-sparrow')}${tile('h-leopard')}</div>
  <div>${tile('h-house', 1)}${tile('h-fox', 1)}</div>
  <div class="rose l"></div><div class="rose r"></div>
  <div>${tile('h-night')}${tile('h-boy')}</div>
  <div>${tile('h-swing', 1)}${tile('h-still', 1)}</div>
</div>`;

const chips = c => `<ul class="chips">${LEVELS.map((l, i) => c[i] ? `<li class="lv${i}">${t(l)}</li>` : '').join('')}</ul>`;
const head = (h, p) => `<div class="head wrap"><h1>${h}</h1><p>${p}</p></div>`;
const jump = l => `<nav class="jump wrap" aria-label="${t('本页内容', 'On this page')}">${l.map(x => `<button type="button" data-to="${x[0]}">${t(x[1])}</button>`).join('')}</nav>`;
const waBtn = (zh, en, cls = '') => `<a class="btn ${cls}" ${ext} href="https://wa.me/${PHONES[0][1]}?text=${encodeURIComponent(t(zh, en))}">${t('WhatsApp 私信我们', 'Message us on WhatsApp')}</a>`;
const partHead = id => { const p = PARTS.find(x => x[0] === id); return `<div class="parthead"><div class="wrap"><h2>${t(p[1])}</h2><p>${t(p[2])}</p></div></div>`; };
const poster = p => `<button type="button" class="poster" data-big="${p[0]}" aria-label="${t('放大：', 'Enlarge: ')}${t(p[1], p[2])}"><img src="img/${p[0]}.jpg" alt="${t(p[1], p[2])}"></button>`;
// claude.ai 的预览不能播放 Facebook 视频，其他网址和本地文件可以 / the claude.ai preview blocks Facebook videos
const CAN_EMBED = !/claude/.test(location.hostname);
// 没有海报时，照片放在文字旁边 / without posters, the photos sit beside the text
const happening = e => {
  const shots = e.photos.map(p => `<img src="img/${p[0]}.jpg" alt="${t(p[1], p[2])}" loading="lazy">`).join('');
  return `<article class="show"><div><h3 class="mid">${t(e.n)}</h3><p><b>${t(e.when)}</b> <span class="over">${t('已结束', 'Ended')}</span><br>${t(e.where)}</p><p>${t(e.d)}</p>${e.link ? `<p><a ${ext} href="${e.link}">${t('在 Facebook 看更多', 'See more on Facebook')}</a></p>${CAN_EMBED && e.video ? `<div class="video"><button type="button" class="btn line" data-video="${e.video}">${t('在这里播放视频', 'Play the video here')}</button></div>` : ''}` : ''}</div>
  ${e.posters.length ? `<div class="pair">${e.posters.map(poster).join('')}</div><div class="shots">${shots}</div>` : `<div class="pair">${shots}</div>`}</article>`;
};
const reel = v => {
  const pic = `<span class="cover">${v.img ? `<img src="img/${v.img}.jpg" alt="" loading="lazy">` : ''}<i aria-hidden="true"></i>${v.video ? (v.img ? '' : todo('封面待补充', 'Cover to add')) : todo('视频待补充', 'Video to add')}</span><b>${t(v.n)}</b>${v.by ? `<small>${t(v.by)}</small>` : ''}`;
  return `<li>${v.video ? `<a ${ext} href="${v.video}" data-reel="${v.wide ? 'wide' : ''}">${pic}</a>` : `<div>${pic}</div>`}</li>`;
};
const player = (url, w, h = Math.round(w * 16 / 9)) => `<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=${w}" width="${w}" height="${h}" title="${t('Facebook 视频', 'Facebook video')}" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`;
const fee = s => SHOW_FEES ? s : '';
const cta = () => `<section class="cta"><div class="wrap"><div><h2>${t('先来试一堂', 'Try a class first')}</h2>
  <p>${t('我们有试课优惠（需收费），已包括美术用具。每人一次。', 'We have a trial class offer (a fee applies), with art supplies included. One per person.')}</p></div>${btn('contact', '预约试课', 'Book a trial', 'light')}</div></section>`;

const fold = (zh, en, body) => body ? `<details class="more"><summary>${t(zh, en)}</summary><div>${body}</div></details>` : '';
const times = b => b.times.map(([n, max, days]) => `<div class="tt"><h3>${t(n)}${max ? `<small>${t(`最多${max}人`, `up to ${max} students`)}</small>` : ''}</h3><dl>${days.map(([d, l]) =>
  `<dt>${t(D[d])}</dt><dd>${l.map(x => `<span class="slot">${x}</span>`).join('')}</dd>`).join('')}</dl></div>`).join('');
const fees = b => {
  let h = '';
  if (b.fees) h += `<table class="fee"><tbody>${b.fees.map(([n, l]) => `<tr><th scope="row">${t(n)}</th><td>${l ? l.map(([k, rm]) => `<span><b>RM${rm}</b> ${t(k + '堂', k + ' lessons')}</span>`).join('') : todo(b.feeTodo)}</td></tr>`).join('')}</tbody></table>`;
  if (b.monthly) h += `<table class="fee"><tbody>${b.monthly.map(([n, rm]) => `<tr><th scope="row">${t(n)}</th><td><span><b>RM${rm}</b> ${t('每月', 'a month')}</span></td></tr>`).join('')}</tbody></table>`;
  return `${h}${b.notes.map(x => `<p class="note">${t(x)}</p>`).join('')}${b.todo ? `<p>${todo(b.todo)}</p>` : ''}<p><b>${t('试课', 'Trial class')} RM${b.trial}</b>${t('，包括美术用具', ', art supplies included')}</p>`;
};

const V = {
  home: () => `
  <section class="hero"><div class="wrap">
    <h1>${t('<span>用艺术看见</span><span>更广阔的世界</span>', '<span>Art for a</span> <span>brighter tomorrow</span>')}</h1>
    <div><p>${t('儿童、中级与成人美术课。可以到分行上课，也可以在线上或家里学。', 'Art classes for children, intermediate students and adults. Learn at a branch, online or at home.')}</p>
    <p class="row">${btn('contact', '预约试课', 'Book a trial')}${btn('courses', '看课程', 'See courses', 'line')}</p></div>
  </div>${screenArt()}</section>
  <section class="wrap idea"><div><h2>${t(IDEA.n)}</h2><p>${t(IDEA.d)}</p></div>
    <ul>${IDEA.list.map(x => `<li><a href="#${x.page}"><img src="img/${x.img}.jpg" alt=""><span><strong>${t(x.n)}</strong>${t(x.d)}</span></a></li>`).join('')}</ul></section>
  <section class="ages">
    <a class="kid" href="#courses"><b>4–12</b><span><strong>${t('儿童绘画班', 'Kids’ art classes')}</strong>${t('不用模板，教技巧，也让孩子画自己的想法。', 'No templates. We teach technique and let children draw their own ideas.')}</span></a>
    <a class="adult" href="#courses"><b>13+</b><span><strong>${t('中级与成人绘画班', 'Intermediate and adult classes')}</strong>${t('素描、水彩、动漫、透视和水墨画。', 'Sketching, watercolour, anime, perspective and ink painting.')}</span></a>
  </section>
  <section class="wrap ways"><h2>${t('三种上课方式', 'Three ways to learn')}</h2><div class="three">
    <a href="#branches"><img src="img/b-ss2.jpg" alt=""><h3>${t('到分行上课', 'At a branch')}</h3><p>${t('SS2、Puchong、Cheras（康乐）、Pandan Indah、安邦和 Kepong。', 'SS2, Puchong, Cheras (Taman Connaught), Pandan Indah, Ampang and Kepong.')}</p></a>
    <a href="#courses"><img src="img/o-magpie.jpg" alt=""><h3>${t('线上课程', 'Online')}</h3><p>${t('儿童、素描、水彩，或一对一。', 'Kids, sketching, watercolour, or one-to-one.')}</p></a>
    <a href="#courses"><img src="img/o-roses.jpg" alt=""><h3>${t('上门教学', 'At your home')}</h3><p>${t('一对一，只限雪隆区，不限年龄。', 'One-to-one, any age, in KL and Selangor only.')}</p></a>
  </div></section>
  <section class="band mint"><div class="wrap homews"><div><h2>${t('长期 Workshop，公开报名', 'Ongoing workshops, open to all')}</h2>
    <p>${t('丙烯绘画体验班，成人、儿童和亲子都可以参加。画布、颜料和工具都包括。', 'Acrylic painting sessions for adults, kids and families. Canvas, paints and tools are included.')}</p>${btn('courses', '看 workshop', 'See workshops', '', 'workshop')}</div>
    <div class="pair">${WORKSHOPS.map(w => poster(w.p)).join('')}</div></div></section>
  <section class="wrap demo"><img src="img/e-show1.jpg" alt="${t('老师向访客介绍墙上的作品', 'A teacher talking a visitor through the artwork')}"><div><h2>${t('画展回顾', 'Our past exhibition')}</h2>
    <p>${t('老师和学生的作品一起展出。2026年12月，Puchong 分行。', 'Teachers and students showed their work side by side in Puchong, December 2026.')}</p>${btn('events', '看往期活动', 'See past events', 'line')}</div></section>
  ${cta()}`,

  courses: () => head(t('课程', 'Courses'), t('课程会按每位学生的兴趣、程度和需要调整。课后可以随时和老师谈学习进展。', 'We adjust lessons to each student’s interests, level and needs. You are welcome to talk to the teacher after class.')) +
  `<nav class="parts wrap" aria-label="${t('课程的四个部分', 'Four parts of this page')}">${PARTS.map(p => `<button type="button" class="${p[0]}" data-to="${p[0]}"><b>${t(p[1])}</b><span>${t(p[2])}</span></button>`).join('')}</nav>
  <section class="part" id="studio">${partHead('studio')}
  ${jump([['kids', ['儿童班', 'Kids']], ['teen', ['中级与成人班', 'Intermediate and adults']], ['where', ['各分行的班别', 'Classes by branch']]])}
  <section class="wrap" id="kids"><h3 class="mid">${t('儿童班，4至12岁', 'Kids, ages 4 to 12')}</h3>
  <ul class="stage">${KIDS.map(k => `<li><img src="img/${k.img}.jpg" alt="${t(k.age + '岁学生作品', 'Artwork by students aged ' + k.age)}"><h3><b>${k.age}</b> ${t(k.n)}</h3><p>${t(k.d)}</p></li>`).join('')}</ul>
  <div class="duo">${KIDS_POSTERS.map(poster).join('')}</div></section>
  <section class="wrap" id="teen"><div class="bar"><h3 class="mid">${t('中级与成人班，13岁以上', 'Intermediate and adults, 13 and above')}</h3><p><button type="button" class="go" data-d="-1" aria-label="${t('上一张', 'Previous')}">‹</button><button type="button" class="go" data-d="1" aria-label="${t('下一张', 'Next')}">›</button></p></div>
  <ul class="steps posters" tabindex="0">${POSTERS.map(p => `<li>${poster(p)}<span>${t(p[1], p[2])}</span></li>`).join('')}</ul><p>${t(MORE)}</p></section>
  <section class="wrap" id="where"><h3 class="mid">${t('各分行的班别', 'Classes by branch')}</h3>
  <table class="grid"><thead><tr><th>${t('地点', 'Place')}</th>${LEVELS.map(l => `<th>${t(l)}</th>`).join('')}</tr></thead><tbody>
  ${BRANCHES.map(p => `<tr><th scope="row">${t(p.n)}</th>${p.c.map((x, i) => `<td class="${x ? 'lv' + i : ''}">${x ? t('有', 'Yes') : `<span class="no">${t('没有', 'No')}</span>`}</td>`).join('')}</tr>`).join('')}
  </tbody></table>${btn('branches', SHOW_FEES ? '看时间和学费' : '看上课时间', SHOW_FEES ? 'See times and fees' : 'See class times', 'line')}</section></section>
  <section class="part" id="workshop">${partHead('workshop')}
  <div class="wrap"><div class="wsx">${WORKSHOPS.map(w => `<article>${poster(w.p)}<div><h3 class="mid">${t(w.n)}</h3><p>${t(w.d)}</p>
  ${fold(SHOW_FEES ? '时长和价钱' : '时长', SHOW_FEES ? 'Duration and price' : 'Duration', `<table class="fee"><tbody>${w.f.map(f => `<tr><th scope="row">${t(f[0])}</th><td>${fee(`<span><b>RM${f[1]}</b></span>`)}<span>${t(f[2] + '小时', f[2] + ' hours')}</span></td></tr>`).join('')}</tbody></table>`)}</div></article>`).join('')}</div>
  <p class="wsend"><span>${t('地点和时间，欢迎私信我们谈。', 'Message us to arrange the place and time.')}</span>${waBtn('您好 Zing Art Space，我想询问 Art Jamming workshop。', 'Hi Zing Art Space, I’d like to ask about the Art Jamming workshop.')}</p>
  <div class="centre"><div><h3 class="mid">${t('Centre 学生的 workshop', 'Workshops for centre students')}</h3><p>${t('这些 workshop 是专门给 centre 学生的。公众如果有兴趣，请发信息和我们洽谈。', 'These workshops are just for students of our centres. If you’re not one and would like to join, message us to discuss.')}</p></div>${waBtn('您好 Zing Art Space，我对 centre 学生的 workshop 有兴趣，想了解详情。', 'Hi Zing Art Space, I’m interested in the workshops for centre students and would like to know more.', 'line')}</div>
  <div class="crafts">${CENTRE.map(w => `<article>${poster(w.p)}<h4>${t(w.n)}</h4><p>${t(w.d)}</p>${fee(fold('价钱', 'Price', `<table class="fee"><tbody>${w.f.map(f => `<tr><th scope="row">${t(f[0])}</th><td><span><b>${f[1]}</b></span></td></tr>`).join('')}</tbody></table>`))}</article>`).join('')}</div></div></section>
  <section class="part dark" id="online">${partHead('online')}<div class="wrap">
  <ul class="on">${ONLINE.map(o => `<li><h3>${t(o.n)}</h3><p>${t(o.d)}</p>${fold(SHOW_FEES ? '时间和学费' : '时间', SHOW_FEES ? 'Time and fee' : 'Time', `<p>${t(o.t)}</p>${fee(`<p><b>${t(o.f)}</b></p>`)}`)}</li>`).join('')}</ul>
  <h3 class="sub">${t('一堂儿童网课怎么上', 'How a kids’ online lesson goes')}</h3>
  <ol class="three lesson">${LESSON.map(l => `<li><img src="img/${l[0]}.jpg" alt=""><h3>${t(l[1], l[2])}</h3><p>${t(l[3], l[4])}</p></li>`).join('')}</ol>
  <h3 class="sub">${t('中学生和成人上网课', 'Online for secondary students and adults')}</h3>
  <p class="wide">${t('网课适合中学生和成人，步骤清楚，可以重看。老师不能直接在您的画上修改，所以请多发问。加入时可能要等一两个星期，从新课题开始。', 'Online lessons suit secondary students and adults: the steps are clear and you can watch them again. The teacher can’t draw on your work, so please ask questions. You may wait a week or two to join at the start of a new topic.')}</p>
  <div class="bar"><h3>${t('往期素描与水彩课题', 'Past sketching and watercolour topics')}</h3><p><button type="button" class="go" data-d="-1" aria-label="${t('上一张', 'Previous')}">‹</button><button type="button" class="go" data-d="1" aria-label="${t('下一张', 'Next')}">›</button></p></div>
  <ul class="steps works" tabindex="0">${WORKS.map(w => `<li><img src="img/${w}.jpg" alt="" loading="lazy"></li>`).join('')}</ul></div></section>
  <section class="part" id="athome">${partHead('athome')}
  <div class="killer" role="img" aria-label="${t('四幅画：抬头的女子、老虎、鱼群中的女孩、围着围巾的孩子', 'Four paintings: a woman looking up, a tiger, a girl among fish, a child in a scarf')}">${[['woman', 'tiger'], ['koi', 'child']].map(r => `<div>${r.map(n => `<img class="a-${n}" src="img/a-${n}.jpg" alt="" loading="lazy">`).join('')}</div>`).join('')}</div>
  <div class="wrap home2"><div><h3 class="mid">${t('想画什么，就从那里开始', 'Start with what you want to paint')}</h3><p>${t(HOME.d)}</p><p class="note">${t('图片是 Zing 的绘画课题。', 'Pictured: painting topics from Zing.')}</p></div>
  ${fee(fold('学费', 'Fees', `<table class="fee"><tbody>${HOME.f.map(f => `<tr><th scope="row">${t(f[0], f[1])}</th><td><span><b>${f[2]}</b></span></td></tr>`).join('')}</tbody></table><p class="note">${t(HOME.n)}</p>`))}</div></section>${cta()}`,

  branches: () => head(t('分行', 'Branches'), t('每班人数有限，名额会变，请先 WhatsApp 我们预约。', 'Classes are small and places change, so please WhatsApp us to book first.')) +
  BRANCHES.map(b => `
  <section class="wrap branch" id="${b.id}"><div class="pic">${b.img.map(i => `<img src="img/${i}.jpg" alt="${t(b.n) + t(' 画室', ' studio')}">`).join('')}</div>
  <div class="info"><h2>${t(b.full)}</h2>${chips(b.c)}<address>${b.a}${b.near ? '<br>' + t(b.near) : ''}</address>
  <p class="links"><a ${ext} href="${b.map || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(b.a)}">${t('在 Google 地图打开', 'Open in Google Maps')}</a>${b.video ? `<a ${ext} href="${b.video}">${t('看路线视频', 'Watch the route video')}</a>` : ''}</p>
  <div>${fold('上课时间', 'Class times', times(b))}${fee(b.fees || b.monthly ? fold('学费', 'Fees', fees(b)) : `<p class="wait">${todo(b.todo)}</p>`)}</div></div></section>`).join('') + cta(),

  events: () => head(t('活动', 'Events'), t('往期回顾：我们办过的画展和一日游。', 'A look back at our past exhibitions and day trips.')) + `
  <section class="wrap" id="shows"><h2>${t('往期画展', 'Past exhibitions')}</h2>${SHOWS.map(happening).join('')}</section>
  <section class="band" id="trips"><div class="wrap"><h2>${t('往期一日游', 'Past day trips')}</h2>${TRIPS.map(happening).join('')}</div></section>
  <section class="wrap"><h2>${t('更多活动照片和视频', 'More photos and videos')}</h2><p>${t('都放在我们的 Facebook。', 'You’ll find them on our Facebook page.')} <a ${ext} href="${FB}">${t('打开 Facebook 专页', 'Open our Facebook page')}</a></p></section>${cta()}`,

  videos: () => head(t('视频', 'Videos'), t('看老师示范，也看看学生怎样上课。', 'See our teachers at work and our students in class.')) +
  jump(VIDEOS.map(g => [g.id, g.n])) + VIDEOS.map(g => `<section class="${g.id === 'class' ? 'band' : ''}" id="${g.id}"><div class="wrap"><h2>${t(g.n)}</h2><p>${t(g.d)}</p>
  <ul class="reels">${g.list.map(reel).join('')}</ul></div></section>`).join('') + `
  <section class="wrap"><h2>${t('还想看更多？', 'Want to see more?')}</h2><p>${t('老师常常在 Facebook 放新视频。', 'Our teachers often post new videos on Facebook.')} <a ${ext} href="${FB}">${t('打开 Facebook 专页', 'Open our Facebook page')}</a></p></section>${cta()}`,

  teachers: () => head(t('老师简介', 'Our teachers'), t('认识每一位老师，和他们擅长的画种。', 'Meet each teacher and the media they teach best.')) + `
  <section class="wrap"><ul class="tc">${TEACHERS.map(x => `<li><div class="who"><img src="img/t-${x.id}.jpg" alt="${t(x.n)}"><div><h2>${t(x.n)}</h2>${x.r ? `<p>${t(x.r)}</p>` : ''}</div></div>
  <img class="work" src="img/w-${x.id}.jpg" alt="${t('老师作品', 'Artwork by the teacher')}">
  <dl>${x.f.map(f => `<dt>${t(f[0])}</dt><dd>${t(f[1])}</dd>`).join('')}</dl></li>`).join('')}</ul></section>${cta()}`,

  contact: () => {
    const radios = (k, q, o) => `<fieldset><legend>${q}</legend><div class="opts">${o.map((x, i) => `<label><input type="radio" name="${k}" id="${k}${i}" value="${i}" ${S[k] === i ? 'checked' : ''}><span>${t(x)}</span></label>`).join('')}</div></fieldset>`;
    return head(t('联络我们', 'Contact us'), t('填好以下资料，网站会帮您写好 WhatsApp 信息。', 'Fill this in and we’ll write the WhatsApp message for you.')) + `
  <section class="wrap form"><form id="f">
    <div class="two"><label>${t('学生姓名（必填）', 'Student name (required)')}<input id="name" type="text" autocomplete="off" maxlength="60" required aria-describedby="nameErr" value="${esc(S.name)}"><span id="nameErr" role="alert"></span></label>
    <label>${t('学生年龄', 'Student’s age')}<input id="age" type="number" inputmode="numeric" min="1" max="99" value="${esc(S.age)}"></label></div>
    ${radios('level', t('程度', 'Level'), F_LEVEL)}${radios('where', t('想在哪里上课？', 'Where would you like to learn?'), F_WHERE)}${radios('what', t('想学什么？', 'What would you like to learn?'), F_WHAT)}
    <p>${t('如果孩子平常有画画，可以在 WhatsApp 附上作品，我们会给建议并推荐合适的课程。', 'If your child already draws, attach some artwork on WhatsApp. We’ll give advice and suggest a suitable class.')}</p>
  </form><aside><h2>${t('您的信息', 'Your message')}</h2><p id="msg"></p><p id="hint" role="status"></p>
    ${PHONES.map(p => `<a class="btn wa" ${ext} data-p="${p[1]}">WhatsApp ${p[0]}</a>`).join('')}
    <button type="button" class="btn line" id="copy">${t('复制信息', 'Copy message')}</button>
    <p>${t('请把我们的号码存入联络人，才能收到 WhatsApp 公告。', 'Save our numbers in your contacts to receive our WhatsApp announcements.')}</p>
    <p class="soc">Facebook <a ${ext} href="${FB}">zing.artspace</a><br>Instagram Zing Art Space</p></aside></section>`;
  },
};

function message() {
  const age = String(S.age).trim(), L = [];
  L.push(t('您好 Zing Art Space，我想询问课程和试课。', 'Hi Zing Art Space, I’d like to ask about classes and a trial.'));
  if (S.name.trim()) L.push(t('学生姓名：', 'Student name: ') + S.name.trim());
  if (age) L.push(t('年龄：', 'Age: ') + age);
  if (S.level >= 0) L.push(t('程度：', 'Level: ') + t(F_LEVEL[S.level]));
  if (S.where >= 0) L.push(t('地点：', 'Place: ') + t(F_WHERE[S.where]));
  if (S.what >= 0) L.push(t('想学：', 'Interested in: ') + t(F_WHAT[S.what]));
  return L.join('\n');
}
function sync() {
  if (!$('#msg')) return;
  const m = message(), miss = [];
  if (!String(S.age).trim()) miss.push(t('年龄', 'age'));
  if (S.where < 0) miss.push(t('地点', 'place'));
  if (S.what < 0) miss.push(t('想学的内容', 'what to learn'));
  $('#msg').textContent = m;
  $('#hint').textContent = miss.length ? t('加上' + miss.join('、') + '，我们可以更快推荐课程。', 'Add ' + miss.join(', ') + ' so we can suggest a class faster.') : '';
  document.querySelectorAll('.wa').forEach(a => a.href = `https://wa.me/${a.dataset.p}?text=${encodeURIComponent(m)}`);
}

// 没有学生姓名就不能发送 / the student name is required before sending
function nameOk() {
  const ok = !!S.name.trim(), el = $('#name');
  el.setAttribute('aria-invalid', !ok);
  $('#nameErr').textContent = ok ? '' : t('请先填写学生姓名', 'Enter the student’s name first');
  if (!ok) el.focus();
  return ok;
}

// 手机上的菜单 / the menu on phones and tablets
function setMenu(open) {
  $('header').classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', open);
  $('#menu').textContent = open ? t('关闭', 'Close') : t('菜单', 'Menu');
}
$('#menu').addEventListener('click', () => setMenu(!$('header').classList.contains('open')));
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('header')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('header').classList.contains('open')) { setMenu(false); $('#menu').focus(); } });

const page = () => { const h = location.hash.slice(1); return V[h] ? h : 'home'; };
function render(moved) {
  const p = page(), open = moved ? [] : [...document.querySelectorAll('details')].map(d => d.open);
  document.documentElement.lang = lang ? 'en' : 'zh-Hans';
  $('#nav').innerHTML = PAGES.map(x => `<a href="#${x[0]}" ${x[0] === p ? 'aria-current="page"' : ''}>${t(x[1], x[2])}</a>`).join('');
  $('#lang').textContent = lang ? '中文' : 'English';
  $('#main').innerHTML = V[p]();
  $('#main').className = 'v-' + p;
  document.querySelectorAll('details').forEach((d, i) => { d.open = !!open[i]; });
  $('#foot').innerHTML = `<div class="wrap"><img src="img/logo.png" alt="Zing Art Space" width="275" height="254"><p>${t('艺术不只是技巧，更是一种生活方式', 'More than skills, it’s a way of life')}</p>
    <p>${PHONES.map(x => `<a ${ext} href="https://wa.me/${x[1]}">WhatsApp ${x[0]}</a>`).join('<br>')}<br><a ${ext} href="${FB}">Facebook zing.artspace</a></p></div>`;
  sync();
  setMenu(false);
  if (moved) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
}

// 图片载入后位置会变，所以载入完再对准一次 / images shift the page as they load, so line up again afterwards
function goTo(el) {
  if (!el) return;
  let moved = false;
  for (const x of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(x, () => { moved = true; }, { once: true, passive: true });
  el.scrollIntoView();
  for (const im of document.querySelectorAll('#main img')) if (!im.complete && im.loading !== 'lazy') im.addEventListener('load', () => { if (!moved && el.isConnected) el.scrollIntoView(); }, { once: true });
}
let part = '';   // 换页后要跳到的部分 / the part to scroll to after changing page
$('#main').addEventListener('click', e => { part = e.target.closest('[data-part]')?.dataset.part || ''; });
addEventListener('hashchange', () => { render(true); if (part) goTo(document.getElementById(part)); part = ''; });
// video 要用完整网址（facebook.com/reel/数字），share/r 短链接播不了；影片要设为公开，点了才载入播放器 / the Facebook player loads only after a click, and the video must be public
$('#main').addEventListener('click', e => {
  const v = e.target.closest('[data-video]');
  if (v) v.parentElement.innerHTML = player(v.dataset.video, 267);
  // 视频页：在弹出窗口播放；不能内嵌时就照常打开 Facebook / videos page: play in a dialog, or follow the link where embedding is blocked
  const r = e.target.closest('[data-reel]');
  if (r && CAN_EMBED && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    e.preventDefault();
    const wide = r.dataset.reel === 'wide', shape = wide ? 16 / 9 : 9 / 16;   // 横向或直向 / landscape or portrait
    const w = Math.round(Math.max(220, Math.min(wide ? 960 : 400, innerWidth - 40, (innerHeight - 130) * shape)));
    $('#play').innerHTML = `<p><button type="button" class="btn light">${t('关闭', 'Close')}</button><a ${ext} href="${r.href}">${t('去 Facebook 看', 'Watch on Facebook')}</a></p>${player(r.href, w, Math.round(w / shape))}`;
    $('#play').showModal();
  }
});
$('#big').addEventListener('click', () => $('#big').close());
$('#play').addEventListener('click', e => { if (e.target.closest('button') || e.target === $('#play')) $('#play').close(); });
$('#play').addEventListener('close', () => { $('#play').innerHTML = ''; });   // 关了就停止播放 / closing stops the video
$('#lang').addEventListener('click', () => { lang = 1 - lang; try { localStorage.setItem('zing-lang', lang); } catch {} render(); });
$('#main').addEventListener('input', e => {
  const el = e.target;
  if (el.type === 'radio') S[el.name] = +el.value; else if (el.id in S) S[el.id] = el.value;
  if (el.id === 'name' && S.name.trim()) { el.removeAttribute('aria-invalid'); $('#nameErr').textContent = ''; }
  sync(); window.claude?.hot?.snapshot(() => ({ S, lang }));
});
$('#main').addEventListener('submit', e => e.preventDefault());
const slide = (d, el) => { const s = $('.steps', el.closest('section')); s?.scrollBy({ left: d * s.firstElementChild.offsetWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
$('#main').addEventListener('click', async e => {
  const g = e.target.closest('.go'); if (g) slide(+g.dataset.d, g);
  const big = e.target.closest('[data-big]'); if (big) { $('#big img').src = `img/${big.dataset.big}.jpg`; $('#big img').alt = big.firstElementChild.alt; $('#big button').textContent = t('关闭', 'Close'); $('#big').showModal(); $('#big').scrollTop = 0; }
  const to = e.target.closest('[data-to]'); if (to) document.getElementById(to.dataset.to).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  if (e.target.closest('.wa') && !nameOk()) e.preventDefault();
  if (e.target.id === 'copy' && nameOk()) {
    try { await navigator.clipboard.writeText(message()); e.target.textContent = t('已复制', 'Copied'); }
    catch { e.target.textContent = t('无法复制，请长按上面的文字', 'Couldn’t copy. Select the text above'); }
  }
});
$('#main').addEventListener('keydown', e => { if (e.target.matches('.steps') && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); slide(e.key === 'ArrowLeft' ? -1 : 1, e.target); } });

function start(d) {
  try { lang = +localStorage.getItem('zing-lang') ? 1 : 0; } catch {}
  if (d?.S) { Object.assign(S, d.S); lang = d.lang; }
  render();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
