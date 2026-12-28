// 网站内容都在这个文件。文字写成 [中文, English]。
// All site content lives here. Text is [Chinese, English].

const SHOW_FEES = true;   // 改成 false 就不显示任何学费 / set to false to hide every fee

const FB = 'https://www.facebook.com/zing.artspace';
const PHONES = [['012-431 6108', '60124316108'], ['016-212 7698', '60162127698']];

const PAGES = [
  ['home', '首页', 'Home'], ['courses', '课程', 'Courses'], ['branches', '分行', 'Branches'],
  ['events', '活动', 'Events'], ['videos', '视频', 'Videos'], ['teachers', '老师简介', 'Teachers'], ['contact', '联络', 'Contact'],
];

const LEVELS = [['儿童班', 'Kids'], ['中级班', 'Intermediate'], ['成人班', 'Adults']];
const D = { 1: ['星期一', 'Mon'], 3: ['星期三', 'Wed'], 4: ['星期四', 'Thu'], 5: ['星期五', 'Fri'], 6: ['星期六', 'Sat'], 7: ['星期日', 'Sun'] };

const REG130 = ['报名费 RM130，只付一次，包括课堂图画纸、作品 file、A3 手提包和基础课本。', 'Registration RM130, paid once. Includes drawing paper for class, a file, an A3 bag and a basic textbook.'];
const PACK = ['配套须在3个月内用完，可补课。学费不包括美术用具。', 'Use each package within 3 months. Replacement classes are allowed. Art materials are not included.'];

// 分行。times: [班别, 人数上限, [[星期, [时间…]]]]
// Branches
const BRANCHES = [
  { id: 'ss2', n: ['SS2', 'SS2'], full: ['Petaling Jaya, SS2', 'Petaling Jaya, SS2'], img: ['b-ss2', 'b-ss2b'], c: [1, 1, 1],
    a: 'No. 30-2, Jalan SS2/61, 47300 Petaling Jaya, Selangor', near: ['Ambank 楼上', 'Above Ambank'],
    map: 'https://maps.app.goo.gl/n5ajJqUcTZSRF8Gy7', video: 'https://drive.google.com/file/d/1KIvvmpIF-sKf7y-NYriYNCc4Eam-_oeR/view', trial: 50,
    times: [
      [['儿童班', 'Kids'], 7, [[3, ['7:30–9:30pm']], [6, ['10am–12pm']], [7, ['10am–12pm', '1–3pm', '3:30–5:30pm']]]],
      [['中级与成人班', 'Intermediate and adults'], 10, [[3, ['7:30–10pm']], [6, ['10am–12:30pm']], [7, ['10am–12:30pm', '12:30–3pm', '3:30–6pm']]]],
    ],
    fees: [[['儿童班', 'Kids'], [[4, 230], [12, 600], [15, 720]]], [['中级班', 'Intermediate'], [[4, 260], [12, 700], [15, 800]]], [['成人班', 'Adults'], [[4, 270], [8, 500]]]],
    notes: [REG130, PACK] },
  { id: 'puchong', n: ['Puchong', 'Puchong'], full: ['Puchong', 'Puchong'], img: ['b-puchong', 'b-puchongb'], c: [1, 1, 1],
    a: '95-2, Tanming Boulevard, Jalan Meranti Jaya 3/1, Taman Meranti Jaya, 47120 Puchong, Selangor', near: ['MR.DIY 附近', 'Near MR.DIY'],
    map: 'https://goo.gl/maps/hykt5XtSe9c5fAuV6', trial: 50,
    times: [
      [['儿童班', 'Kids'], 9, [[4, ['6:30–8:30pm', '7–9pm']], [5, ['7:30–9:30pm']], [6, ['10am–12pm', '1–3pm', '3:30–5:30pm']], [7, ['10am–12pm', '1:30–3:30pm']]]],
      [['中级与成人班', 'Intermediate and adults'], 15, [[4, ['6:30–9pm', '7–9:30pm']], [5, ['7–9:30pm']], [6, ['10am–12:30pm', '1–3:30pm', '4–6:30pm']], [7, ['10am–12:30pm', '1:30–4pm']]]],
      [['水墨画与书法', 'Ink painting and calligraphy'], 0, [[3, ['7–9pm']]]],
    ],
    fees: [[['儿童班', 'Kids'], [[4, 230], [12, 600], [15, 720]]], [['中级班', 'Intermediate'], [[4, 260], [12, 650], [15, 800]]], [['成人班', 'Adults'], [[4, 270], [8, 500]]],
      [['水墨画与书法，7–12岁', 'Ink and calligraphy, 7⁠–⁠12'], [[4, 220], [12, 600]]], [['水墨画与书法，13岁以上', 'Ink and calligraphy, 13+'], [[4, 250], [12, 700]]]],
    notes: [REG130, PACK, ['水墨画与书法班的报名费也是 RM130，Zing 绘画班的学生免收。', 'Ink and calligraphy also has a RM130 registration fee, waived for students in our painting classes.']] },
  { id: 'cheras', n: ['Cheras（康乐）', 'Cheras (Taman Connaught)'], full: ['Cheras（康乐）', 'Cheras (Taman Connaught)'], img: ['b-cheras', 'b-cherasb'], c: [1, 1, 1],
    a: 'No. 4, Jalan Bee Eng 4, Taman Taynton View, 56000 Kuala Lumpur', near: ['青涩学堂', 'At 青涩学堂 (Pusat Jagaan Epal Hijau)'],
    map: 'https://g.co/kgs/T8bHmhZ', trial: 50,
    times: [[['儿童、中级与成人班', 'Kids, intermediate and adults'], 10, [[1, ['5–7pm', '7–9pm']]]]],
    fees: [[['儿童班', 'Kids'], [[4, 220]]], [['中级与成人班', 'Intermediate and adults'], [[4, 250]]]],
    notes: [['每堂课2小时。报名费只付一次：儿童班 RM120，中级与成人班 RM130。学费不包括美术用具。', 'Each lesson is 2 hours. Registration is paid once: RM120 for kids, RM130 for intermediate and adults. Art materials are not included.']] },
  { id: 'indah', n: ['Pandan Indah', 'Pandan Indah'], full: ['Pandan Indah', 'Pandan Indah'], img: ['b-indah'], c: [1, 1, 0],
    a: '10-2, Jalan Perubatan 3, Pandan Indah, 55100 Kuala Lumpur', near: ['Philomusic And Art Centre', 'Philomusic And Art Centre'], trial: 55,
    times: [[['儿童绘画班', 'Kids'], 8, [[6, ['9–11am', '11am–1pm']], [7, ['9–11am']]]]],
    monthly: [[['5–12岁', 'Ages 5–12'], 240], [['13–17岁', 'Ages 13–17'], 270]],
    notes: [['月费已包括8% SST。新生另付1个月押金（抵最后一个月学费）、注册费 RM80 和美术材料额度 RM50（用完再充值）。', 'Monthly fees include 8% SST. New students also pay a 1-month deposit (used for the final month), RM80 registration and a RM50 materials quota, topped up when it runs out.'],
      ['缺席请自行安排补课。收费详情以分行确认为准。', 'Please arrange a replacement if you miss a class. The branch will confirm the final fees.']] },
  { id: 'ampang', n: ['安邦', 'Ampang'], full: ['安邦', 'Ampang'], img: ['b-prima'], c: [1, 1, 1],
    a: '42-1, Jalan Pandan Prima 2, Dataran Prima, 55100 Kuala Lumpur', near: ['My Play School', 'My Play School'], trial: 50,
    times: [
      [['小年龄组', 'Younger children'], 0, [[6, ['11:30am–1pm', '1:30–3pm']]]],
      [['中级与成人组', 'Intermediate and adults'], 0, [[6, ['11am–1pm', '1:30–3:30pm']]]],
    ],
    fees: [[['小年龄组', 'Younger children'], [[4, 200]]], [['中级组', 'Intermediate'], [[4, 250], [12, 700]]], [['成人组', 'Adults'], [[4, 270]]]],
    todo: ['待确认：报名费', 'To confirm: registration fee'], notes: [] },
  // 有学费后，照上面的分行填 fees、notes、trial，再删掉 todo / once fees are known, add fees, notes and trial, then remove todo
  { id: 'kepong', n: ['Kepong', 'Kepong'], full: ['Kepong', 'Kepong'], img: ['b-kepong'], c: [1, 1, 1],
    a: '22-1, Block E, Vista Magna, Jalan Prima 1, Metro Prima, 52100 Kepong, Kuala Lumpur',
    map: 'https://share.google/Or8vzIuLe0MepCUh5',
    times: [
      [['儿童班，5–12岁', 'Kids, 5–12'], 0, [[3, ['7–9pm']], [6, ['3–5pm']]]],
      [['中级与成人班', 'Intermediate and adults'], 0, [[3, ['7–9:30pm']], [6, ['3–5:30pm']]]],
    ],
    todo: ['待补充：学费', 'To add: fees'] },
];

// 课程页的四大块 / the four parts of the courses page
const PARTS = [
  ['studio', ['实体课', 'Classes at a branch'], ['到分行和老师面对面学', 'Learn face to face at one of our branches']],
  ['workshop', ['长期 Workshop', 'Ongoing workshops'], ['Art Jamming 公开报名，不用是学生', 'Art Jamming is open to the public, no need to be a student']],
  ['online', ['线上课', 'Online classes'], ['在家用网络上课', 'Learn from home over the internet']],
  ['athome', ['上门教学', 'Lessons at your home'], ['老师到您家里教', 'A teacher comes to you']],
];

// 儿童课程 / kids' curriculum, from the course posters
const KIDS = [
  { age: '4–6', n: ['涂鸦期', 'Doodle stage'], img: 'k-4', d: ['开始用线条、形状和颜色表达想法，尝试不同的绘画材料。', 'Children start to express ideas with line, shape and colour, and try different materials.'] },
  { age: '7–9', n: ['想象期', 'Imagination stage'], img: 'k-7', d: ['创作最多的时期。加强观察力、动手能力和色彩运用。', 'The age when children create most. We build observation, hand skills and use of colour.'] },
  { age: '10–12', n: ['写实期', 'Realism stage'], img: 'k-10', d: ['追求画得像。学习起稿、构图、配色，接触不同艺术风格。', 'Children want their work to look real. We teach drafting, composition, colour matching and different styles.'] },
];
const KIDS_POSTERS = [
  ['p-4', '4–6岁课程海报：12堂课，从点与线、形状、颜色到人物、动物与植物', 'Ages 4–6 course poster: 12 lessons, from line and dot, shapes and colours to people, animals and plants'],
  ['p-7', '7–12岁课程海报：12堂课，前六堂提升想象力，后六堂加强技巧', 'Ages 7–12 course poster: 12 lessons, six on imagination and six on technique'],
];
const LESSON = [
  ['m1', '起稿', 'Draft', '老师分享参考资料，示范怎样起稿和构图。', 'The teacher shares references and shows how to draft and compose.'],
  ['m2', '上色', 'Colour', '学配色、混色，掌握笔刷和水分。其他部分让孩子自己决定。', 'Children learn to mix colour and control brush and water, and choose the rest themselves.'],
  ['m3', '完成', 'Finish', '同一个主题，每个孩子都加入自己的想法。', 'One topic, with each child’s own ideas added.'],
];

// 中级与成人课程 / subjects for 13+
const POSTERS = [
  ['p-sketch', '素描', 'Sketching'], ['p-water', '水彩', 'Watercolour'], ['p-anime', '动漫', 'Anime'], ['p-persp', '透视', 'Perspective'], ['p-ink', '水墨画与书法（Puchong，星期三晚上）', 'Ink painting and calligraphy (Puchong, Wednesday evenings)'],
];
const MORE = ['也教广告颜料、丙烯和彩色铅笔。电绘可以上线上一对一，或实体短期课程。', 'We also teach poster colour, acrylic and colour pencil. Digital art is taught one-to-one online or as a short course at a branch.'];

const ONLINE = [
  { n: ['儿童网课', 'Kids online'], t: ['星期六 4–5pm', 'Sat 4–5pm'], f: ['RM90（4堂）', 'RM90 for 4 lessons'], d: ['最多15人。内容较有难度，请先给我们看孩子的作品。', 'Up to 15 children. The content is challenging, so please send us your child’s artwork first.'] },
  { n: ['素描网课', 'Sketching online'], t: ['星期六 5:30–7pm', 'Sat 5:30–7pm'], f: ['RM180（4堂）', 'RM180 for 4 lessons'], d: ['中级到成人。课后有录影，缺课可以重看。', 'Intermediate to adult. You get the recording after class.'] },
  { n: ['水彩网课', 'Watercolour online'], t: ['星期日 7:30–9pm', 'Sun 7:30–9pm'], f: ['RM180（4堂）', 'RM180 for 4 lessons'], d: ['中级到成人，以风景为主。课后有录影。', 'Intermediate to adult, mostly landscapes. You get the recording after class.'] },
  { n: ['一对一网课', 'One-to-one online'], t: ['每堂1.5小时，时间另约', '1.5 hours each, by appointment'], f: ['RM520（4堂）', 'RM520 for 4 lessons'], d: ['根据您的程度安排，也可以学电绘。', 'Planned around your level. Digital art is also possible.'] },
  { n: ['基础网课', 'Basics online'], t: ['一堂2小时', 'One 2-hour lesson'], f: ['素描或水彩，各 RM80', 'Sketching or watercolour, RM80 each'], d: ['基础较弱的话，先上这一堂会更轻松。', 'A good first step if you are new to it.'] },
];
const WORKS = ['o-house', 'o-planes', 'o-fox', 'o-hand', 'o-roses', 'o-crane', 'o-leopard', 'o-vase', 'o-still', 'o-woman'];

const HOME = { d: ['老师到府上一对一教学，只限雪隆区，不限年龄。约七成课题可以照学生的喜好设计。', 'A teacher comes to your home for one-to-one lessons, in KL and Selangor only. Any age. About 70% of topics can follow what the student likes.'],
  f: [['12堂，每堂2小时', '12 lessons of 2 hours', 'RM1,800'], ['试课，2小时', 'Trial, 2 hours', 'RM150']], n: ['12堂的费用可以分两次付。', 'The 12-lesson fee can be paid in two parts.'] };

const TEACHERS = [
  { id: 'zing', n: ['李梓敬 Zing', 'Zing 李梓敬'], r: ['Zing Art Space 创办人', 'Founder of Zing Art Space'], f: [[['教学经验', 'Teaching'], ['9年', '9 years']], [['擅长', 'Specialises in'], ['素描、水彩、水粉、丙烯、水墨画、写生', 'Sketching, watercolour, gouache, acrylic, ink painting, drawing from life']], [['学生年龄', 'Teaches'], ['中学生到成人', 'Secondary to adult']], [['毕业学院', 'Education'], ['广州美术学院版画系学士', 'Bachelor’s in Printmaking, Guangzhou Academy of Fine Arts']]] },
  { id: 'jessical', n: ['Jessical Low', 'Jessical Low'], f: [[['教学经验', 'Teaching'], ['10年', '10 years']], [['擅长', 'Specialises in'], ['素描、水彩、儿童美术、人像', 'Sketching, watercolour, children’s art, portrait']], [['教学风格', 'Style'], ['清楚有条理，按学生调整，重视兴趣和美感', 'Clear and structured, adapted to each student, with a focus on interest and aesthetic sense']]] },
  { id: 'sanie', n: ['苏静玄 Sanie', 'Sanie 苏静玄'], r: ['插画师与老师', 'Illustrator and teacher'], f: [[['教学经验', 'Teaching'], ['7年，实体课与网课', '7 years, in person and online']], [['擅长', 'Specialises in'], ['广告颜料、水彩、丙烯、插画、儿童绘画、字体与涂鸦设计、混合媒材', 'Poster colour, watercolour, acrylic, illustration, children’s art, lettering, graffiti design, mixed media']], [['学生年龄', 'Teaches'], ['4–15岁', 'Ages 4–15']]] },
  { id: 'coffee', n: ['Ho Chia Jun（Coffee 老师）', 'Ho Chia Jun (Teacher Coffee)'], f: [[['教学经验', 'Teaching'], ['约5至6年', 'About 5–6 years']], [['擅长', 'Specialises in'], ['黑白素描', 'Black-and-white sketching']], [['学生年龄', 'Teaches'], ['儿童与成人', 'Children and adults']], [['毕业学院', 'Education'], ['Malaysian Institute of Art，纺织与服装设计', 'Textile and Fashion Design, Malaysian Institute of Art']]] },
  { id: 'xiaohui', n: ['小慧老师', 'Teacher Xiao Hui (小慧)'], f: [[['教学经验', 'Teaching'], ['5年', '5 years']], [['擅长', 'Specialises in'], ['儿童绘本插画、儿童绘画、蜡笔、木彩、水彩和素描', 'Picture-book illustration, children’s art, crayon, colour pencil, watercolour and sketching']], [['学生年龄', 'Teaches'], ['6–18岁', 'Ages 6–18']], [['毕业学院', 'Education'], ['广州美术学院', 'Guangzhou Academy of Fine Arts']]] },
  { id: 'sobealee', n: ['李国伟 Sobealee', 'Sobealee 李国伟'], f: [[['教学经验', 'Teaching'], ['4年', '4 years']], [['擅长', 'Specialises in'], ['纯美彩绘', 'Fine art painting']], [['学生年龄', 'Teaches'], ['5岁到成人', 'Age 5 to adult']], [['毕业学院', 'Education'], ['南方大学视觉艺术系', 'Visual Arts, Southern University (南方大学)']]] },
  { id: 'jianle', n: ['Chin Jianle', 'Chin Jianle'], f: [[['教学经验', 'Teaching'], ['3年以上', 'Over 3 years']], [['学生年龄', 'Teaches'], ['儿童与成人', 'Children and adults']], [['毕业学院', 'Education'], ['Dasein Academy of Art，插画文凭', 'Diploma in Illustration, Dasein Academy of Art']]] },
  { id: 'alfred', n: ['古国夫 Alfred Koh', 'Alfred Koh 古国夫'], r: ['水墨画与书法老师', 'Ink painting and calligraphy teacher'], f: [[['擅长', 'Specialises in'], ['书法、花鸟画、写意画、山水画、人物画', 'Calligraphy, flowers and birds, freehand brushwork, landscape, figures']]] },
];

// 长期 workshop / ongoing workshops. f: [人群, 价钱 RM, 小时]
const WORKSHOPS = [
  { p: ['ws-jam', 'Art Jamming 海报', 'Art Jamming poster'], n: ['Art Jamming 丙烯绘画体验班', 'Art Jamming: acrylic painting experience'],
    f: [[['每人', 'Per person'], 88, 3]],
    d: ['包括一张 XS 画布、丙烯颜料、基本绘画工具和导师指导。', 'Includes an XS canvas, acrylic paints, basic painting tools and an instructor’s guidance.'] },
  { p: ['ws-family', '儿童及亲子 Art Jamming 海报', 'Kids and Family Art Jamming poster'], n: ['儿童及亲子丙烯绘画体验班', 'Kids and Family Art Jamming'],
    f: [[['6–12岁，每人', 'Ages 6–12, per person'], 68, 2], [['12岁以上，每人', 'Ages 12 and above, per person'], 88, 3]],
    d: ['包括一张 XS 画布、丙烯彩绘笔、基本绘画工具和导师指导。', 'Includes an XS canvas, acrylic pens, basic painting tools and an instructor’s guidance.'] },
];
// 给 centre 学生的 workshop / workshops for our own students. f: [款式, 价钱]
const CENTRE = [
  { p: ['wc-cny', '新年手工 DIY 海报', 'Chinese New Year craft poster'], n: ['新年手工 DIY：招财聚宝小树', 'Chinese New Year craft: lucky tree'],
    d: ['用毛根做一棵挂满吉祥饰品的小树，有两款可以选。', 'Make a little tree hung with lucky charms. Two styles to choose from.'],
    f: [[['聚宝盆款', 'Treasure pot'], 'RM25'], [['木座款', 'Wooden base'], 'RM11']] },
  { p: ['wc-shaky', '摇摇乐手工课海报', 'Shaky Standee workshop poster'], n: ['摇摇乐手工课', 'Shaky Standee craft'],
    d: ['自己设计角色，做成会摇摆的立牌。在上课时间做。', 'Design a character and turn it into a wobbly standee, during your class time.'], f: [[['材料费，每件', 'Materials, per piece'], 'RM5']] },
  { p: ['wc-stall', '迷你美食档口设计海报', 'Mini Food Stall Design poster'], n: ['迷你美食档口设计', 'Mini food stall design'],
    d: ['设计和制作自己的迷你美食档口，约3–4堂课，从学生现有的课时扣除。材料已包括。', 'Design and build a miniature food stall in about 3–4 lessons, taken from the student’s existing package. Materials included.'], f: [[['每位学生', 'Per student'], 'RM38']] },
  { p: ['wc-tattoo', 'DIY 纹身贴海报', 'DIY tattoo sticker poster'], n: ['DIY 纹身贴，万圣节特别活动', 'DIY tattoo stickers, Halloween special'],
    d: ['画自己的图案，做成纹身贴纸。', 'Draw your own design and turn it into a tattoo sticker.'], f: [[['1张', '1 sticker'], 'RM5'], [['3张', '3 stickers'], 'RM12']] },
];
// 画展，最新的放最前面 / exhibitions, newest first
const SHOWS = [
  { n: ['师生联展', 'Teacher and student group exhibition'],
    when: ['2026年12月5日至6日，10am–6:30pm', '5–6 December 2026, 10am–6:30pm'], where: ['Puchong 分行', 'Puchong branch'],
    d: ['老师和学生的作品一起展出，家长和朋友也来看画、聊画。', 'Teachers and students showed their work side by side, and families and friends came to see it.'],
    link: 'https://www.facebook.com/share/r/1QZ7Mp7yCY/', video: 'https://www.facebook.com/reel/1633192234802494',
    posters: [['e-poster', '师生联展海报', 'Group exhibition poster'], ['e-poster2', '联展活动海报', 'Exhibition activities poster']],
    photos: [['e-show1', '老师向访客介绍墙上的作品', 'A teacher talking a visitor through the artwork'], ['e-show2', '访客在展厅里看画', 'Visitors in the exhibition room'],
      ['e-show3', '老师和小朋友聊画', 'A teacher chatting with a young visitor'], ['e-show4', '访客在看墙上的画', 'Visitors looking at the framed artwork']] },
  { n: ['安邦画展', 'Ampang art exhibition'], when: ['2026年11月21日', '21 November 2026'], where: ['The Campus, Ampang', 'The Campus, Ampang'],
    d: ['现场有动物、风景、人像和动漫作品。', 'Animals, landscapes, portraits and anime were all on show.'],
    link: 'https://www.facebook.com/share/r/1A9TFr5gMN/', video: 'https://www.facebook.com/reel/1144711001772184', posters: [],
    photos: [['e-amp1', '访客在看墙上和画架上的作品', 'A visitor looking at framed paintings'], ['e-amp2', '桌上展出的动漫与人像作品', 'Anime and portrait work on display']] },
];
// 一日游，最新的放最前面 / day trips, newest first
const TRIPS = [
  { n: ['怡保一日游', 'Ipoh day trip'], when: ['2026年5月26日', '26 May 2026'], where: ['怡保', 'Ipoh'],
    d: ['那次的行程有椰壳洞、二奶巷、蝴蝶博物馆、何人可博物馆，还有陶艺制作。', 'The trip took in Gua Tempurung cave, Concubine Lane, a butterfly museum, the Ho Yan Hor museum and a pottery session.'],
    link: 'https://www.facebook.com/share/r/1DYgRtY9U9/', video: 'https://www.facebook.com/reel/3401328140074610',
    posters: [['e-ipoh', '怡保一日游海报', 'Ipoh day trip poster'], ['e-ipoh2', '怡保一日游行程海报', 'Ipoh day trip stops']],
    photos: [['e-ipoh6', '围着桌子听讲解', 'Gathered around the table to listen'], ['e-ipoh3', '走进椰壳洞', 'Inside the cave'], ['e-ipoh4', '一起动手做陶艺', 'Making pottery together'], ['e-ipoh5', '听当地师傅讲解', 'Listening to a local guide']] },
];

const F_LEVEL = [['初学', 'Beginner'], ['有经验', 'Some experience']];
const F_WHERE = [['SS2', 'SS2'], ['Puchong', 'Puchong'], ['Cheras（康乐）', 'Cheras'], ['Pandan Indah', 'Pandan Indah'], ['安邦', 'Ampang'], ['Kepong', 'Kepong'], ['线上', 'Online'], ['上门', 'Home lessons']];
const F_WHAT = [['儿童美术', 'Kids’ art'], ['动漫', 'Anime'], ['素描', 'Sketching'], ['水彩', 'Watercolour'], ['水墨画与书法', 'Ink and calligraphy'], ['丙烯', 'Acrylic'], ['Art Jamming 体验班', 'Art Jamming workshop'], ['其他', 'Something else']];

// 视频页。video 填影片的完整网址（facebook.com/reel/数字），没有就显示“视频待补充”。img 是封面，没有就显示色块。by 是老师的名字，可以不填。横向的影片加 wide: true。
// The videos page. video is the full reel address; without it the tile says it is still needed. img is the cover.
const VIDEOS = [
  { id: 'demo', n: ['老师示范', 'Teacher demos'], d: ['看老师怎样一步一步把画画出来。', 'Watch our teachers build a painting step by step.'], list: [
    { img: 'v-roses', n: ['水彩玫瑰', 'Watercolour roses'], video: 'https://www.facebook.com/reel/2214847455823459' },
    { img: 'v-portrait', n: ['水彩人像', 'Watercolour portrait'], video: 'https://www.facebook.com/reel/905760288688664' },
    { img: 'v-sketch', n: ['黑白素描', 'Black-and-white sketching'], by: ['Coffee 老师', 'Teacher Coffee'], video: 'https://www.facebook.com/reel/919992873856222' },
    { img: 'v-plates', n: ['翻页食物餐盘', 'Flip-page food plates'], by: ['小慧老师', 'Teacher Xiao Hui'], video: 'https://www.facebook.com/reel/4739465579622873' },
  ] },
  { id: 'class', n: ['学生上课', 'Students in class'], d: ['孩子不只是画画，也会动手用工具、用纸和纸板搭城市、做自己的角色。', 'Kids don’t just paint. They use real tools, build cities out of paper and cardboard, and sculpt their own characters.'], list: [
    { img: 'v-more', n: ['不只是画画', 'So much more than art'], video: 'https://www.facebook.com/reel/1670481804878356' },
    { img: 'v-home', n: ['上门教学：涂鸦创作', 'Home lesson: graffiti art'], by: ['Xuan 老师', 'Teacher Xuan'], video: 'https://www.facebook.com/reel/1962541331063958' },
    { img: 'v-creative', n: ['创作需要伙伴', 'Creative people need creative people'], video: 'https://www.facebook.com/reel/1478856573846750' },
    { img: 'v-all', n: ['儿童至成人绘画课', 'Classes from kids to adults'], video: 'https://www.facebook.com/reel/2008076206397496', wide: true },
  ] },
  { id: 'out', n: ['画展和一日游', 'Exhibitions and day trips'], d: ['画室以外的活动。', 'What we do outside the studio.'], list: [
    { img: 'e-show2', n: SHOWS[0].n, video: SHOWS[0].video },
    { img: 'e-amp1', n: SHOWS[1].n, video: SHOWS[1].video },
    { img: 'e-ipoh4', n: TRIPS[0].n, video: TRIPS[0].video },
  ] },
];

// 主页的教学理念 / our teaching philosophy, on the home page
const IDEA = {
  n: ['<span>每个学生都不同，</span><span>教法也不同</span>', '<span>Every student is different,</span> <span>so we teach differently</span>'],
  d: ['我们看每位学生的性格、能力和需求，灵活安排教学。有人需要多一点鼓励，有人想挑战更难的画，课程都可以跟着调整。', 'We look at each student’s personality, ability and needs, and plan lessons flexibly around them. Some need more encouragement and some want a harder challenge. The lessons adjust to both.'],
  list: [
    { page: 'courses', img: 'v-portrait', n: ['各种画种都教', 'All kinds of art'], d: ['素描、水彩、丙烯、动漫、插画、水墨画，都可以学。', 'Sketching, watercolour, acrylic, anime, illustration and ink painting.'] },
    { page: 'branches', img: 'b-ss2b', n: ['舒服的学习环境', 'A good place to learn'], d: ['画室明亮宽敞，墙上挂着画作，可以安心画画。', 'Bright, roomy studios with art on the walls, where you can settle in and paint.'] },
    { page: 'teachers', img: 'e-show1', n: ['专业的老师', 'Professional teachers'], d: ['每位老师都有自己擅长的画种，也有教学经验。', 'Each teacher has their own specialities and teaching experience.'] },
  ],
};
