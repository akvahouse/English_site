// Урок 14 на сайті (запис заняття 20.11.2026, «15 lesson»): relative clauses у кінці й у середині речення,
// who / whom, the day when, прийменники в кінці relative clause, визначаємо робочі слова (producer, client, brief…), помилки з уроку.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.workroles).
const WORKROLES_V1 = /*V1_START*/[
  M("Max, ___ created our new logo, is our lead artist.", ["who", "whom", "which", "whose"], 0,
    "Max сам створив лого — він підмет у вставці, тому тільки who. Who працює завжди, whom — лише інколи.",
    "Whom — лише для додатка (кого? кому?): the manager whom I ask. Max тут сам виконує дію, тому whom неможливе.",
    "Which — для речей, а Max — людина.",
    "Whose — належність (чий?), і після нього йде іменник: whose logo. Тут потрібне who."),
  M("Friday is the day ___ we show new ads.", ["that", "when", "where", "whose"], 1,
    "Для дня, часу, дати — when: Friday is the day when we show new ads. Можна й коротше: Friday is when we show new ads.",
    "That тут можливе лише з прийменником у кінці: the day that we show new ads on. Без on речення неповне — саме так ви сказали на уроці.",
    "Where — для місця, а п'ятниця — це час.",
    "Whose — належність (чий?), а тут ідеться про час."),
  M("Яке речення правильне?", ["The program that we use it for video editing is easy to learn.", "The program is easy to learn that we use for video editing.", "The program that we use for video editing is easy to learn."], 2,
    "That вже замінює the program, тому it не потрібне. Вставка стоїть одразу після the program, а потім — головна думка: is easy to learn.",
    "It зайве: that уже означає «цю програму». Це помилка з уроку: that we use it for…",
    "Вставка відірвалася від слова the program, і речення стало незрозумілим. Relative clause ставимо одразу після іменника."),
  F("The guy who I live ___ loves computer games.", "with",
    "Live with someone — жити з кимось. Без with зміст ламається («хлопець, якого я живу»), тому прийменник у кінці обов'язковий.",
    "Тут потрібен прийменник live with: the guy who I live with."),
  M("The manager ___ is on holiday.", ["who wrote to her yesterday", "who I wrote to yesterday", "to whom I wrote to yesterday", "which I wrote to yesterday"], 1,
    "Це я написала менеджерці, тому who I wrote to yesterday: who = her, тож her уже не потрібне. To в кінці можна залишити.",
    "Так виходить, що менеджерка сама комусь написала. Плюс her зайве — саме ця помилка була на уроці.",
    "Якщо прийменник стоїть перед whom (to whom), у кінці його не повторюємо: to whom I wrote yesterday.",
    "Which — для речей, а менеджерка — людина."),
  O("The day when we launch a new game is my favourite",
    "Спочатку іменник the day, одразу за ним вставка when we launch a new game, а в кінці головна думка — is my favourite."),
  G("Вставте слово (одне зайве):",
    ["who", "which", "where", "whose", "when"],
    ["Anna is a manager ___ I ask about the schedule.",
     "This is the café ___ we have lunch every Friday.",
     "I know a person ___ brother works at a game studio.",
     "I bought a laptop ___ has a very fast processor."],
    ["who", "where", "whose", "which"],
    "Who — людина (whom тут теж можливе, але в розмові кажуть who), where — місце (без there в кінці), whose — належність (чий брат?), which — річ. When зайве: у цих реченнях немає часу."),
  MA("З'єднайте робоче слово з визначенням:",
    [["🎬", "a producer", "a person who plans the project and talks to the client"], ["💰", "a client", "a person who pays the team to do a project"], ["📝", "a brief", "a document that the team gets before a project starts"], ["🎨", "an art director", "an employee who decides how the ad looks"], ["🐞", "a QA tester", "a worker whose job is to find bugs in the product"], ["⏳", "a tight deadline", "a situation when there isn't enough time to finish a project"]],
    "Визначення будуємо через relative clause: a person / an employee / a worker + who…, a document + that…, a situation + when…"),
  SO("Прийменник у кінці потрібен чи ні?", ["потрібен", "не потрібен або за бажанням"],
    [["the guy who I live ___", 0],
     ["the colleague who I work ___", 0],
     ["the client who I talked ___ yesterday", 0],
     ["my mom who I texted ___", 1],
     ["the friend who I invited ___", 1],
     ["the manager who I called ___", 1]],
    "Live with, work with, talk to — прийменник тримає зміст, тому лишається в кінці. Після text, call, invite кажемо без to (text me, call my mom, invite a friend), тож у relative clause він не потрібен."),
  M("A client is a person who ___ the team to do a project.", ["pay", "pays", "paying", "is pay"], 1,
    "Who = a person (він / вона), тому дієслово з -s: who pays, who plans, who helps.",
    "Who замінює одну людину (he / she), тому потрібне -s: pays. Ця помилка з уроку: a person who pay.",
    "Після who потрібне дієслово в Present Simple, а не форма з -ing.",
    "Is і pay разом не вживаються: або who pays, або who is paying (зараз)."),
  F("Before I use Claude, I ___ my colleague some questions.", ["ask"],
    "Питання ставлять дієсловом ask: ask somebody a question. «Put questions» — калька з української «поставити питання».",
    "Тут потрібне ask: ask my colleague some questions."),
  M("To give tasks is ___ you do when you don't want to do all the work yourself.", ["when", "who", "what", "where"], 2,
    "Дати завдання — це дія, тому is what you do when… (= те, що ти робиш, коли…).",
    "When — про час, а «давати завдання» — не час, а дія. На уроці так і було: «to give tasks is when…» → is what you do when…",
    "Who — про людину, а тут ідеться про дію.",
    "Where — про місце, а тут ідеться про дію."),
  HP("She launches ads and studies the results.",
    [["👩‍💼 📢 📊", "UA manager"], ["👩‍🎨 🖌️ 🖼️", "art director"], ["🧑‍💻 🐞 🔍", "QA tester"]], 0,
    "Запускає рекламу й аналізує результат — це UA manager (user acquisition, залучення нових користувачів).",
    "Art director вирішує, як виглядає реклама, але не запускає її й не рахує результати.",
    "QA tester шукає баги в продукті, а не запускає рекламні кампанії."),
  SG("⏰ 🔥 🧑‍💻 😰", "We have a ___ deadline this week.", ["narrow", "tight", "thin"], 1,
    "Стислий термін — a tight deadline (коли часу на проєкт обмаль).",
    "Narrow — вузький (про дорогу, кімнату); з deadline не вживається.",
    "Thin — тонкий; про дедлайн так не кажуть.")
]/*V1_END*/;

LESSONS.push({
  id: "workroles",
  title: "Work Roles & Relative Clauses",
  short: "Work roles",
  subtitle: "Заняття 20 листопада · relative clauses у середині речення, who/whom, хто є хто на роботі",
  summary: "Relative clause у кінці й у середині речення, who чи whom, the day when, прийменники в кінці (who I live with), визначаємо робочі слова: producer, client, brief, UA manager.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li>Relative clause можна поставити <b>в кінці</b> (<i>I have a colleague <mark>who designs all our banners</mark>.</i>) або <b>в середині</b> — одразу після іменника, який пояснюємо (<i>The studio <mark>where I work</mark> is in the city centre.</i>).</li>
        <li><b>Who</b> працює завжди. <b>Whom</b> — лише для додатка (кого? кому?), і в розмовній мові його майже завжди замінює who. Для підмета — тільки who: <i>Max, <mark>who</mark> created the logo, …</i> <s>whom created</s></li>
        <li>Для дня й часу — <b>when</b>: <i>Friday is the day <mark>when</mark> we show new ads.</i> / <i>Friday is <mark>when</mark> we show new ads.</i> That — лише з прийменником: <i>the day that we show the ads <mark>on</mark></i>.</li>
        <li>Прийменник може стояти <b>в кінці</b>: <i>the guy who I live <mark>with</mark></i> (обов'язково), але <i>my mom who I texted</i> (to не потрібне).</li>
        <li>Не повторюємо <s>it</s>, <s>her</s>, <s>there</s>: relative word уже їх замінює — <i>the program that we use</i> <s>it</s>, <i>the manager who I wrote to</i> <s>her</s>.</li>
        <li>Робочі слова пояснюємо так: <i>a person / an employee / a worker <mark>who</mark>…</i>; дію — <i>is <mark>what you do</mark> when…</i>, а не <s>is when</s>. Після who про одну людину — дієслово з <b>-s</b>: <i>who pays, who plans</i>.</li></ul>` },
    { title: "Relative clause в кінці й у середині речення", html: `
      <p><b>Домашнє завдання (relative clause в кінці речення)</b> — усе правильно:</p>
      <ol>
        <li>I have a colleague <mark>who</mark> designs all our banners. ✓</li>
        <li>This is the program <mark>which / that</mark> I use every day. ✓ <small>або просто: the program I use every day</small></li>
        <li>This is the café <mark>where</mark> we have lunch every Friday. ✓ <small>без there</small></li>
        <li>Anna is a manager <mark>who</mark> I ask about the schedule. ✓ <small>у відповідях було whom — теж правильно, але в розмові кажуть who</small></li>
        <li>I know a person <mark>whose</mark> brother works at a game studio. ✓</li>
        <li>I bought a laptop <mark>that / which</mark> has a very fast processor. ✓</li>
        <li>The report <mark>that</mark> Elena prepared is on your desk. ✓</li>
        <li>Max<mark>, who created a new logo,</mark> is our lead artist. ✓ <small>whom тут неможливе: Max сам створив лого</small></li></ol>
      <p><b>Exercise B: relative clause у середині.</b> Схема: перше речення (головна думка) + друге (деталь). Починаємо з іменника, одразу описуємо його другим фактом, а потім закінчуємо першим реченням.</p>
      <div class="pair"><div><div class="tag">Два речення</div>The restaurant is the best in our district. I eat my lunch there every day.</div>
      <div><div class="tag">Одне речення</div>The restaurant <mark>where I eat my lunch every day</mark> is the best in our district.</div></div>
      <ol>
        <li>The new colleague <mark>who joined us last week</mark> is very friendly. ✓</li>
        <li>The program <mark>that we use for video editing</mark> is easy to learn. ✓ <s>that we use it for video editing</s> <small>it зайве: that уже означає «цю програму»</small></li>
        <li>The studio <mark>where I work</mark> is in the city centre. ✓</li>
        <li>The designer <mark>whose effects always look amazing</mark> is our best artist. ✓</li>
        <li>The day <mark>when we launch a new game</mark> is my favourite. ✓ <small>без вставки — «The day is my favourite» — звучить безглуздо</small></li>
        <li>The manager <mark>who I wrote to yesterday</mark> is on holiday. ✓ <s>who wrote to her yesterday</s> <small>це я написала менеджерці, а не вона комусь; who = her</small></li></ol>
      <p class="hint"><b>Навіщо ставити вставку в середину?</b> Це не лише «красиво», а й зрозуміло та емоційно. <i>My colleague <mark>who I invited to work in our company</mark> got a salary check, but I didn't.</i> Якщо сказати просто <i>The colleague got a salary check</i>, ніхто не зрозуміє, чому ви засмучені.</p>
      <p class="hint"><b>Relative word можна пропустити</b>, якщо після нього йде новий підмет: <i>the program (that) we use</i>, <i>the report (that) Elena prepared</i>, <i>people (who are) higher than you</i>. Якщо who — сам підмет, його не пропускаємо: <i>a person <mark>who</mark> plans the project</i>.</p>` },
    { title: "Who чи whom? Friday is the day when…", html: `
      <table class="mtable"><tr><th></th><th>Коли</th><th>Приклади з уроку</th></tr>
        <tr><td><b>who</b></td><td>завжди: і для підмета, і для додатка</td><td><i>Max, who created the logo, is our lead artist. Anna is a manager who I ask about the schedule.</i></td></tr>
        <tr><td><b>whom</b></td><td>лише для додатка (кого? кому? — непрямий відмінок); офіційніше</td><td><i>Anna is a manager whom I ask about the schedule. The manager to whom I wrote…</i> <s>Max, whom created the logo</s></td></tr></table>
      <p class="hint"><b>Кухар і офіціант:</b> кожен кухар може попрацювати офіціантом, але не кожен офіціант — кухарем. Так і тут: <b>who</b> підходить завжди, <b>whom</b> — лише в деяких випадках. Тому носії в розмові майже завжди кажуть who.</p>
      <table class="mtable"><tr><th>Про день / час</th><th>Як сказати</th></tr>
        <tr><td><b>when</b> — універсально, помилитися неможливо</td><td><i>Friday is the day <mark>when</mark> we show new ads.</i> / <i>Friday is <mark>when</mark> we show new ads.</i></td></tr>
        <tr><td><b>that</b> — тільки з прийменником у кінці</td><td><i>Friday is the day that we show new ads <mark>on</mark>.</i> <s>Friday is a day that we show new ads.</s></td></tr>
        <tr><td><b>on which</b> — офіційно</td><td><i>Friday is the day <mark>on which</mark> we show new ads.</i></td></tr></table>
      <p><b>In which</b> природно звучить переважно про місця, зокрема локації в грі: <i>Kaer Morhen in The Witcher is <mark>where</mark> the witchers meet.</i> Про саму гру кажемо простіше: <i>Candy Crush is a game <mark>that / which</mark>…</i> Носії не ускладнюють: якщо можна сказати одним словом, кажуть одним.</p>` },
    { title: "Прийменники в кінці relative clause (who I live with / who I texted)", html: `
      <p>Якщо дієслово «тримає» прийменник (<i>live <b>with</b> someone</i>), у relative clause цей прийменник переїжджає <b>в кінець</b>.</p>
      <table class="mtable"><tr><th>Прийменник у кінці</th><th>Приклади</th></tr>
        <tr><td><b>обов'язковий</b> — без нього зміст ламається</td><td><i>The guy who I live <mark>with</mark> loves computer games.</i> (I live with him) · <i>the colleague who I work <mark>with</mark></i></td></tr>
        <tr><td><b>за бажанням</b> — можна сказати, але часто пропускають</td><td><i>The manager who I wrote (<mark>to</mark>) yesterday is on holiday.</i> · <i>Santa, who I wrote a letter (<mark>to</mark>), lives beyond the Arctic Circle.</i></td></tr>
        <tr><td><b>не потрібен</b> — бо й у звичайному реченні його немає</td><td><i>My mom, who I texted yesterday, was tired.</i> (text me, call my mom, invite a friend, love someone) <s>who I texted to</s></td></tr></table>
      <p class="hint"><b>Invite:</b> <i>invite your friend</i> — без to, але <i>invite your friend <mark>to</mark> a party</i> — to потрібне, бо вечірка — це місце, напрямок, а не людина.</p>
      <p><b>З whom</b> прийменник стоїть <b>перед</b> ним і в кінці не повторюється: <i>the manager <mark>to whom</mark> I wrote yesterday</i> <s>to whom I wrote to</s>.</p>
      <div class="pair"><div><div class="tag">Як прозвучало</div><s>The manager who wrote to her yesterday is on holiday.</s></div>
      <div><div class="tag">Як правильно</div>The manager <mark>who I wrote to</mark> yesterday is on holiday. <small>(Я написала менеджерці; who = her, тому her не потрібне.)</small></div></div>` },
    { title: "Як визначати робочі слова (producer, client, brief…)", html: `
      <p>Пояснюємо слово найпростішими словами + relative clause. Замість <i>a person</i> можна сказати <i>an employee</i> (працівник компанії), <i>a worker</i>, <i>a colleague</i>. <i>An employer</i> — роботодавець.</p>
      <table class="mtable"><tr><th>Chunk</th><th>Definition</th><th>Нотатка</th></tr>
        <tr><td><b>a producer</b></td><td>a person <mark>who plans</mark> the project and talks to the client</td><td>продюсер</td></tr>
        <tr><td><b>a client</b></td><td>a person <mark>who pays</mark> the team to do a project</td><td><s>who pay</s> → who pays</td></tr>
        <tr><td><b>a brief</b></td><td>a text / a document <mark>that</mark> the team gets before the start of a project</td><td>також план (agenda) зустрічі</td></tr>
        <tr><td><b>an art director</b></td><td>an employee <mark>who decides</mark> how the ad looks</td><td>жартома: <i>who spoils everyone's day</i></td></tr>
        <tr><td><b>a team lead</b></td><td>a worker <mark>who helps</mark> every member of the team to do their job on time</td><td><s>in time</s> → on time (вчасно)</td></tr>
        <tr><td><b>a VFX artist</b></td><td>an employee <mark>who makes</mark> magic on our screens</td><td>художник візуальних ефектів</td></tr>
        <tr><td><b>a QA tester / QA engineer</b></td><td>a worker <mark>whose job is</mark> to help other team members find bugs and bottlenecks in the product</td><td><s>whose job help</s> → whose job helps / is to help</td></tr>
        <tr><td><b>a UA manager</b> (user acquisition)</td><td>a person <mark>who is responsible for</mark> starting advertising campaigns: he launches ads and studies the results</td><td>залучення нових користувачів</td></tr>
        <tr><td><b>a tight deadline</b></td><td>a situation <mark>when</mark> we don't have enough time to finish a project</td><td><s>for the finished project</s> → for finishing / to finish</td></tr>
        <tr><td><b>feedback</b></td><td>information <mark>that</mark> shows how successful your work was</td><td>оцінка результату, а не будь-яке повідомлення</td></tr>
        <tr><td><b>to give tasks / to delegate</b></td><td>something you do / <mark>what you do</mark> when you don't want to do all the work yourself</td><td>дія → what you do, не <s>is when</s></td></tr>
        <tr><td><b>to be responsible for</b></td><td>= <mark>to be in charge of</mark> processes, projects or other people's results</td><td>пояснюємо синонімом</td></tr></table>
      <p class="hint"><b>Вузькі місця</b> в продукті (те, що гальмує або працює повільно) англійською — <b>a bottleneck</b> («шийка пляшки»; слово додано до уроку). <b>Faulty</b> — з помилками, що працює некоректно.</p>
      <p class="hint">Пояснюючи слово, не використовуйте те саме слово: <s>to be responsible is when you have responsibility</s>. Краще синонім: <i>to be in charge of…</i></p>` },
    { title: "Speak out: моє робоче середовище", html: `
      <div class="pair"><div><div class="tag">Питання</div>What are visual effects? Can you give me an example?</div>
      <div><div class="tag">Як сказати</div>Visual effects are things <mark>that</mark> you see on the screen when you watch a movie, but <mark>which</mark> aren't real or standard: for example, explosions, magic or fire.</div></div>
      <div class="pair"><div><div class="tag">Питання</div>Who is the person you ask when you have a problem?</div>
      <div><div class="tag">Як сказати</div>It's not really a person — it's Claude, the AI assistant <mark>that I use</mark> for work. Three or four months ago I only asked him questions, but now I <mark>put some responsibility on him</mark>: he doesn't only answer, he works for me. Before I ask Claude, I <mark>ask my colleague some questions</mark> or try to find the answer on the internet and <mark>solve it by myself</mark>.</div></div>
      <div class="pair"><div><div class="tag">Як прозвучало</div><small>I put him some responsibility for work… I try to put some questions to my colleague… to solve on myself.</small></div>
      <div><div class="tag">Як правильно</div>I <mark>put responsibility on him</mark>… I <mark>ask my colleague</mark> some questions… to solve it <mark>by myself</mark>.</div></div>
      <p><b>Ще питання з дошки</b> (потренуйтеся відповідати вголос): <i>Who decides how the ad looks? What is a brief? What is a deadline? What is Unity? What is After Effects?</i></p>
      <p><b>Домашнє завдання — mind map «My workplace».</b> Ви в центрі. Навколо — 4–5 блоків: 2–3 колеги (ім'я і роль), 2 інструменти, одне місце, найзавантаженіший час. Опишіть кожен блок реченням із <b>who / which / that / when / where / whose</b>. Наприклад:</p>
      <ul>
        <li><b>People:</b> <i>Vova is our team lead <mark>who</mark> gives tasks to six people. Max is a VFX artist <mark>whose</mark> effects always look amazing.</i></li>
        <li><b>Tools:</b> <i>After Effects is a program <mark>which</mark> I use every day. Claude is the assistant <mark>that</mark> helps me with code.</i></li>
        <li><b>Time:</b> <i>Friday is the day <mark>when</mark> we have a weekly review.</i></li>
        <li><b>Place:</b> <i>My corner is the place <mark>where</mark> I work with two monitors.</i></li></ul>` },
    { title: "Слова з уроку", html: `
      <table class="mtable"><tr><th>Вираз</th><th>Значення</th><th>Приклад</th></tr>
        <tr><td><b>a client</b></td><td>клієнт, замовник</td><td><i>The client pays the team to do a project.</i></td></tr>
        <tr><td><b>a producer</b></td><td>продюсер</td><td><i>The producer plans the schedule.</i></td></tr>
        <tr><td><b>a brief</b></td><td>бриф, завдання перед проєктом; план зустрічі</td><td><i>The client sends a brief.</i></td></tr>
        <tr><td><b>an art director</b></td><td>арт-директор</td><td><i>The art director decides the visual style.</i></td></tr>
        <tr><td><b>a team lead</b></td><td>тімлід, керівник команди</td><td><i>Our team lead helps everyone finish on time.</i></td></tr>
        <tr><td><b>a VFX artist</b></td><td>художник візуальних ефектів</td><td><i>A VFX artist makes magic on our screens.</i></td></tr>
        <tr><td><b>a QA tester / QA engineer</b></td><td>тестувальник (quality assurance)</td><td><i>A QA tester checks every ad on different phones.</i></td></tr>
        <tr><td><b>a UA manager</b></td><td>менеджер із залучення користувачів (user acquisition)</td><td><i>The UA manager launches ads and studies the results.</i></td></tr>
        <tr><td><b>a tight deadline</b></td><td>стислий термін</td><td><i>Every project has a tight deadline.</i></td></tr>
        <tr><td><b>feedback</b></td><td>відгук, оцінка роботи</td><td><i>My team lead gives me feedback on my shots.</i></td></tr>
        <tr><td><b>to give tasks / to delegate</b></td><td>роздавати завдання, делегувати</td><td><i>Anna gives tasks to the team.</i></td></tr>
        <tr><td><b>to be responsible for / to be in charge of</b></td><td>відповідати за, керувати</td><td><i>She is in charge of the whole project.</i></td></tr>
        <tr><td><b>a campaign</b> (an ad campaign)</td><td>кампанія (рекламна); спелінг: camp<mark>aign</mark></td><td><i>He starts advertising campaigns.</i> <s>advertisement company</s></td></tr>
        <tr><td><b>to spoil · spoiled / spoilt · a spoiler</b></td><td>псувати · зіпсований · спойлер</td><td><i>He spoils everyone's day. The milk is spoiled.</i></td></tr>
        <tr><td><b>an outage</b></td><td>відключення (electricity / water outage)</td><td><i>We have water outages every Tuesday.</i></td></tr>
        <tr><td><b>a bottleneck</b></td><td>вузьке місце (слово додано до уроку)</td><td><i>QA testers help us find bottlenecks.</i></td></tr>
        <tr><td><b>an employee · a worker · a colleague · an employer</b></td><td>працівник · робітник · колега · роботодавець</td><td><i>He's an employee who makes magic on our screens.</i></td></tr>
        <tr><td><b>faulty</b></td><td>з помилками, що працює некоректно</td><td><i>a faulty button</i></td></tr>
        <tr><td><b>colour</b> (BrE) / <b>color</b> (AmE)</td><td>колір: британський / американський спелінг</td><td><i>favourite / favorite, colour / color</i></td></tr></table>` },
    { title: "Ваші помилки з уроку", html: `
      <table class="mtable"><tr><th>Як прозвучало</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>I have electricity outage</s></td><td>I have <mark>an</mark> electricity outage. / The electricity is off.</td><td>outage — злічуване, потрібен an</td></tr>
        <tr><td><s>Friday is a day that we show new ads</s></td><td>Friday is <mark>the</mark> day <mark>when</mark> we show new ads.</td><td>для дня — when; that лише з on у кінці</td></tr>
        <tr><td><s>the program that we use it for video editing</s></td><td>the program that we use for video editing</td><td>that уже = the program; it / there / then зайві</td></tr>
        <tr><td><s>the manager who wrote to her yesterday</s></td><td>the manager <mark>who I wrote to</mark> yesterday</td><td>це я написала; who = her</td></tr>
        <tr><td><s>a person who pay money</s> · <s>who plan</s></td><td>a person who <mark>pays</mark> · who <mark>plans</mark></td><td>who про одну людину → дієслово з -s</td></tr>
        <tr><td><s>a person who makes a bad day for all team</s></td><td>a person who <mark>spoils everyone's day</mark></td><td>spoil — псувати</td></tr>
        <tr><td><s>a worker whose job help other team members</s></td><td>a worker whose job <mark>helps</mark> other team members</td><td>job = it → helps</td></tr>
        <tr><td><s>responsible for start advertisement company</s></td><td>responsible for <mark>starting advertising campaigns</mark></td><td>після for → -ing; campaign, не company</td></tr>
        <tr><td><s>we don't has enough time</s></td><td>we <mark>don't have</mark> enough time</td><td>we — дві й більше людей, тому have</td></tr>
        <tr><td><s>when we don't have enough time for the finished project</s></td><td>…enough time <mark>to finish</mark> a project / <mark>for finishing</mark> a project</td><td>після прийменника for → -ing</td></tr>
        <tr><td><s>people maybe that higher than you</s></td><td>people <mark>(who are) higher</mark> than you</td><td>або повна вставка з are, або без who</td></tr>
        <tr><td><s>to give tasks is when you don't want to do your work</s></td><td>to give tasks is <mark>what you do</mark> when you don't want to do your work</td><td>дія → what you do; when — лише про час</td></tr>
        <tr><td><s>I put him some responsibility</s></td><td>I put responsibility <mark>on him</mark></td><td>put responsibility on somebody</td></tr>
        <tr><td><s>I try to put some questions to my colleague</s></td><td>I try to <mark>ask my colleague</mark> some questions</td><td>питання — ask, не put</td></tr>
        <tr><td><s>to solve on myself</s></td><td>to solve it <mark>by myself</mark></td><td>самостійно — by myself</td></tr></table>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Слайди з дошки на занятті 20 листопада: Exercise B (relative clause у середині), таблиця «Chunk | Definition», питання «Explain» і mind map «Speak out» для домашнього завдання.</p><details><summary>Показати слайди уроку</summary><div class="source-images">${[[26, "Exercise B — relative clause у середині"], [27, "таблиця Chunk | Definition"], [28, "питання Explain"], [29, "mind map Speak out"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Слайд уроку 20 листопада: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: WORKROLES_V1
});
