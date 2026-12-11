// Урок 19 на сайті (запис заняття 09.12.2026): Present Simple чи Continuous — розбір домашнього, not не буває сам і одне -s у реченні,
// think чи thinking, always + -ing, як почути -ing у відео про подарунки, розмова про подарунки, помилки з уроку.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.presentcont4).
const PRESENTCONT4_V1 = /*V1_START*/[
  M("It is December, and this month everybody in our office ___ harder than usual.", ["working", "is working", "are working", "is work"], 1,
    "Цього місяця, не як зазвичай — тимчасова ситуація → Present Continuous. Everybody граматично однина (як he), тому is working.",
    "На уроці прозвучало «everybody working». Викладачка: -ing не буває без «когось» перед ним — потрібне is.",
    "Everybody — однина, хоч і означає «усі»: everybody is, а не are.",
    "Після is потрібне дієслово з -ing: is working."),
  F("Normally, I ___ (leave) the office at five, but this month I'm staying until eight.", ["leave"],
    "Normally — розклад, звичка → Present Simple. З I дієслово без -s: I leave. -s — лише для he / she / it: he leaves.",
    "Тут потрібне leave: з I -s не додаємо. На уроці ви запитали «I like, I likes — why not?» — ні: I like, you like, але your wife likes."),
  M("My manager usually ___ for reports.", ["not asks", "doesn't asks", "doesn't ask", "isn't ask"], 2,
    "Usually — звичка → Present Simple. Manager = he → doesn't, а після doesn't дієслово без -s: doesn't ask.",
    "Not — «прилипала», сам ніколи не стоїть: потрібне doesn't. На уроці прозвучало саме «My manager not asks».",
    "-s уже є в doesn't, тому ask без -s. На уроці прозвучало «doesn't asks» — у реченні одне -s або жодного.",
    "Isn't — для Continuous (isn't asking). Із дієсловом без -ing заперечення в Simple — doesn't ask."),
  SG("👨‍💼 📧 🌙 📝", "My manager usually doesn't ask for reports, but these days he ___ for a short update every evening.", ["is asking", "ask", "are asking"], 0,
    "These days — тимчасово, не як зазвичай (usually doesn't ask) → Present Continuous: he is asking.",
    "Ask без -s і без is: для he потрібне або asks (звичка), або is asking (тимчасово). Тут these days → is asking.",
    "Are — для множини (we, they). З he — is asking."),
  F("On 26 December, I ___ (have) my annual performance review.", ["am having", "'m having"],
    "Точний план із датою, про який знає й інша людина (менеджер), — домовленість (arrangement) → Present Continuous: I am having.",
    "Тут потрібне am having: у домашньому була саме ця помилка — без am. У Continuous не забувайте am / is / are."),
  M("Honestly, I ___ about the holidays at all these days.", ["not think", "don't thinks", "am not thinking", "amn't thinking"], 2,
    "These days — тимчасово: зараз думки зайняті іншим → I am not thinking. Так само правильно I don't think about the holidays — просто факт. Обидва варіанти — теперішній час.",
    "Not сам не стоїть: I not — помилка. Потрібне I don't think або I'm not thinking.",
    "Після don't дієслово без -s: I don't think. З I -s не буває взагалі.",
    "Форми amn't в англійській немає — кажемо I'm not: I'm not thinking."),
  SO("Simple чи Continuous? Подивіться на маркер.", ["Present Simple", "Present Continuous"], [
      ["Normally, I ___ the office at five. (leave)", 0],
      ["This month, I ___ until eight. (stay)", 1],
      ["My manager usually ___ for reports. (not ask)", 0],
      ["On 26 December, I ___ my annual performance review. (have)", 1],
      ["My manager always ___ detailed feedback. (give)", 0],
      ["I ___ a list of my results right now. (prepare)", 1]],
    "Normally, usually, always — звичка → Simple (leave, doesn't ask, gives). This month, right now — тимчасово або зараз → Continuous (am staying, am preparing). On 26 December — домовлений план → am having."),
  MA("think чи thinking? З'єднайте речення з поясненням:", [
      ["🌴", "I think Bali is overrated.", "думка → I think"],
      ["🎁", "I'm thinking about the presents for my family.", "порівнюю ціни, обираю → процес"],
      ["😍", "I think you look great today.", "комплімент — теж думка"],
      ["📊", "I'm thinking about my latest project.", "як встигнути до дедлайну → мозок працює"]],
    "I think = I believe, in my opinion — це думка, вона стабільна → Simple. I'm thinking about… — процес: ви зараз витрачаєте на це час і енергію → Continuous."),
  M("Комплімент: «___ you look great today.»", ["I'm thinking", "I think", "I thinking", "I'm think"], 1,
    "Комплімент — це ваша думка (= I believe, in my opinion) → I think. Можна й I think that you look great today.",
    "На уроці ви обрали «I'm thinking», бо «це мій процес думання». Але комплімент — просто думка. I'm thinking about this person — коли ви мрієте про людину.",
    "-ing без am не буває. А тут -ing і не потрібне: думка → I think.",
    "Після am потрібне -ing. Але тут ідеться про думку, тож просто I think."),
  G("Вставте слово (одне зайве):", ["think", "am thinking", "love", "loving", "thinks"],
    ["I ___ Bali is overrated.", "I ___ about my latest project: how do I meet the deadline?", "I ___ this song — it's my favourite.", "He ___ the yearly report is difficult to write."],
    ["think", "am thinking", "love", "thinks"],
    "Думка → think (з he → thinks). Процес, мозок працює → am thinking. Love — дієслово стану: I love this song. Loving зайве: «I'm loving it» ми чуємо лише в рекламі McDonald's, у звичайному мовленні так не кажемо."),
  O("I am thinking about the presents for my family",
    "Речення з дошки: ви порівнюєте ціни, обираєте найкращі варіанти — це процес → am thinking about."),
  L("I'm doing my mom's, my dad's and my stepmom's.", ["I'm doing my mom's, my dad's and my stepmom's.", "I do my mom's, my dad's and my stepmom's.", "I'm doing my mom's and my dad's."], 0,
    "Речення 2 з відео. Якщо чуєте 'm перед дієсловом — шукайте -ing, навіть коли його «ковтають»: I'm doin'.",
    "На уроці ви почули «I am do». Але після am дієслово завжди з -ing: I'm doing.",
    "У реченні три панчохи: mom's, dad's і stepmom's."),
  D("Here's what I'm putting in my mom's stocking.", ["Here's what I'm putting in my mom's stocking.", "Here is what I'm putting in my mom's stocking.", "Here's what I am putting in my mom's stocking.", "Here is what I am putting in my mom's stocking."],
    "Речення 3 з відео. На уроці ви почули «here is what I put» — у швидкому мовленні -ing звучить як носове «-н», а in зливається з putting: puttin' in."),
  VS("👩 ✈️ 🧳 🌍", ["She is always travelling.", "She always travelling.", "She's always travel."], 0,
    "Так блогерка сказала про маму: She's always travelling. Always + -ing неформально підкреслює, що це відбувається постійно й незвично часто.",
    "-ing без is не буває: she is always travelling.",
    "На уроці прозвучало «she's always travel». Якщо чуєте 's (= is) перед дієсловом, потрібне -ing: travelling."),
  M("When I was a child, I liked ___ presents.", ["to getting", "to get", "get", "to got"], 1,
    "Після to — базова форма дієслова, без закінчень: want to get, need to get, like to get. When I was a child, I liked to get presents.",
    "Так було в реченні з чату. Після to -ing не ставимо: to get.",
    "Після like тут потрібне to: liked to get (можна й liked getting — але тоді без to).",
    "Після to дієслово не змінюється: to get, а не to got."),
]/*V1_END*/;

LESSONS.push({
  id: "presentcont4",
  title: "Present Continuous: think чи thinking",
  short: "Present Continuous: think / thinking",
  subtitle: "Урок 19 · Заняття 9 грудня · домашнє Simple or Continuous, not не буває сам, think чи thinking, always + -ing, як почути -ing у відео",
  summary: "Розбір домашнього Simple or Continuous, правило «not не буває сам» (don't, doesn't, isn't, I'm not) й одне -s у реченні, think — думка чи thinking — процес, always + -ing для незвичного й дратівливого, як почути -ing у швидкому мовленні, розмова про подарунки та ваші помилки з уроку.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li><b>Тимчасово — Continuous, як зазвичай — Simple:</b> <i>Normally, I <mark>leave</mark> the office at five, but this month I<mark>'m staying</mark> until eight.</i></li>
        <li><b>not не буває сам</b> — він завжди «чіпляється» до don't / doesn't / didn't / isn't / aren't, а з I — до am: <i>My manager <mark>doesn't ask</mark> for reports. I<mark>'m not</mark> thinking about it.</i> Форм <s>I not</s> і <s>amn't</s> немає.</li>
        <li><b>Одне -s у реченні або жодного:</b> <i>he leaves · he <mark>doesn't</mark> leave · I leave · I <mark>don't</mark> leave.</i> -s лише для he / she / it.</li>
        <li><b>I think — думка, I'm thinking about — процес:</b> <i>I <mark>think</mark> Bali is overrated.</i> · <i>I<mark>'m thinking about</mark> the presents for my family.</i> Love теж без -ing: <i>I love it</i>. «I'm loving it» — лише реклама McDonald's.</li>
        <li><b>Точний план із датою — Continuous:</b> <i>On 26 December, I<mark>'m having</mark> my annual performance review.</i></li>
        <li><b>always + -ing</b> — неформально, коли щось відбувається постійно й незвично часто або дратує: <i>She<mark>'s always travelling</mark>.</i> · <i>My cat <mark>is always jumping</mark> on my table!</i> Звичайна звичка — Simple: <i>she <mark>uses</mark> it every day.</i></li>
        <li><b>Почули 'm — шукайте -ing:</b> у швидкому мовленні його «ковтають»: <i>I'm doin' my mom's… Here's what I'm puttin' in…</i></li></ul>` },
    { title: "Домашнє: Simple or Continuous", html: `
      <p>Домашнє завдання 2 — два абзаци, у яких треба було обрати Simple чи Continuous. На уроці ви ще раз проговорили кожне речення, а викладачка пояснила, чому саме така форма.</p>
      <table class="mtable"><tr><th>№</th><th>Речення</th><th>Відповідь</th><th>Чому</th></tr>
        <tr><td>1</td><td><i>It is December, the last month of the year, and everybody in our office ___ (work) harder than usual.</i></td><td><b>is working</b></td><td>лише цього місяця, не як зазвичай — тимчасово; everybody → is</td></tr>
        <tr><td>2</td><td><i>We ___ (try) to finish all the projects before the deadlines.</i></td><td><b>are trying</b></td><td>ці дні, кінець грудня — дія в процесі</td></tr>
        <tr><td>3</td><td><i>Normally, I ___ (leave) the office at five,</i></td><td><b>leave</b></td><td>normally → Simple; з I без -s</td></tr>
        <tr><td>4</td><td><i>but this month I ___ (stay) until eight.</i></td><td><b>am staying</b></td><td>this month — тимчасово</td></tr>
        <tr><td>5</td><td><i>My manager usually ___ (not ask) for reports,</i></td><td><b>doesn't ask</b></td><td>usually → Simple; not не стоїть сам; -s тільки в doesn't</td></tr>
        <tr><td>6</td><td><i>but these days he ___ (ask) for a short update every evening.</i></td><td><b>is asking</b></td><td>these days — тимчасово (щовечора, але лише в ці дні)</td></tr>
        <tr><td>7</td><td><i>On 26 December, I ___ (have) my annual performance review.</i></td><td><b>am having</b></td><td>точний план із датою — домовленість (arrangement)</td></tr>
        <tr><td>8</td><td><i>My manager always ___ (give) detailed feedback,</i></td><td><b>gives</b></td><td>always — звичка; manager = he → -s</td></tr>
        <tr><td>9</td><td><i>so I ___ (prepare) a list of my results right now.</i></td><td><b>am preparing</b></td><td>right now — зараз</td></tr>
        <tr><td>10</td><td><i>Honestly, I ___ (not think) about the holidays at all these days.</i></td><td><b>don't think</b> або <b>am not thinking</b></td><td>обидва правильні — див. підказку</td></tr></table>
      <p class="hint"><b>Домовленість (arrangement).</b> Чому в реченні 7 Continuous, якщо це майбутнє? Ви самі сказали: "it's like on the future". Це точний план: дата відома, і інша людина (менеджер) теж має його у своєму розкладі. Так само: <i>I am having a vacation at the end of January. I am celebrating New Year with my friends.</i></p>
      <p class="hint"><b>Речення 10 — обидва варіанти.</b> <i>I don't think about the holidays at all these days</i> — просто факт. <i>I'm not thinking about them at all these days</i> — показує, що це тимчасово: свята наблизяться, і ви почнете про них думати. Обидва — теперішній час: don't think — Present Simple, am not thinking — Present Continuous. У самому завданні як правильний було вказано лише другий варіант, але, як сказала викладачка, підходять обидва.</p>
      <p class="hint"><b>Підсумок викладачки.</b> Дія тимчасова, обмежена в часі, відбувається тільки в цей період → Continuous. Normally, every year → Simple, і без закінчень: -s лише для he / she / it. Заперечення — don't і doesn't; not ніколи не буває сам. І в Continuous ніколи не забувайте be: <i>he is working, we are trying, I am staying</i> → <i>he isn't working, we aren't trying, I'm not staying</i>.</p>
      <p><b>Simple чи Continuous?</b> Нові речення — вставте правильну форму.</p>
      <ol>
        <li>My sister usually ___ (work) from the office, but this week she ___ (work) from home.</li>
        <li>Our director ___ (not / send) emails at night.</li>
        <li>I ___ (fly) to Lviv on Saturday — I've already got the tickets.</li>
        <li>These days, my colleagues ___ (not / take) days off.</li>
        <li>I ___ (not / like) long meetings.</li>
        <li>Shh! My son ___ (do) his homework right now.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>works</mark> / <mark>is working</mark></li>
          <li><mark>doesn't send</mark></li>
          <li><mark>am flying</mark> <small>(домовленість)</small></li>
          <li><mark>aren't taking</mark></li>
          <li><mark>don't like</mark></li>
          <li><mark>is doing</mark></li></ol></details>` },
    { title: "not не буває сам — і одне -s у реченні", html: `
      <p>У реченні 5 ви сказали <s>My manager not asks for reports</s>. Викладачка пояснила: <i>not is a very clingy word</i>. Clingy — це людина-«прилипала», яка не любить бути сама й завжди тримається за когось. Ось і not ніколи не стоїть у реченні сам.</p>
      <p class="hint"><b>На дошці:</b> NOT - hates being alone · don't · doesn't · didn't · isn't · aren't · I'm not + ing</p>
      <table class="mtable"><tr><th>Present Simple</th><th>Present Continuous</th><th>Так не буває</th></tr>
        <tr><td>I / you / we / they <b>don't</b> + V — <i>I don't think about it.</i></td><td>I<b>'m not</b> + V-ing — <i>I'm not staying late.</i></td><td><s>I not stay</s></td></tr>
        <tr><td>he / she / it <b>doesn't</b> + V — <i>My manager doesn't ask for reports.</i></td><td>he / she / it <b>isn't</b> + V-ing — <i>He isn't working.</i></td><td><s>My manager not asks</s></td></tr>
        <tr><td>(минуле: <b>didn't</b> + V)</td><td>we / you / they <b>aren't</b> + V-ing — <i>We aren't trying.</i></td><td><s>amn't</s> — такого слова немає</td></tr></table>
      <p><b>Одне -s у реченні або жодного</b></p>
      <ul>
        <li><i>My manager <mark>doesn't ask</mark></i> — -s уже в doesn't, тому ask без -s. (не <s>doesn't asks</s>)</li>
        <li><i>I <mark>don't think</mark></i> — з don't -s не буває ніколи.</li>
        <li><i>I <mark>leave</mark> · he <mark>leaves</mark>.</i> -s — лише для he / she / it.</li></ul>
      <div class="pair"><div><div class="tag">he / she / it → -s</div>Your wife <mark>likes</mark> jewellery,</div>
      <div><div class="tag">I / you / we / they → без -s</div>but you <mark>like</mark> modern gadgets.</div></div>
      <p class="hint">Приклад викладачки: I like, you like, we like, they like — he / she / it likes.</p>
      <div class="pair"><div><div class="tag">Ваше питання</div>З doesn't -s не потрібне, а з don't?</div>
      <div><div class="tag">Відповідь</div>З don't -s не буває ніколи. У реченні або одне -s (у doesn't чи в дієслові), або жодного.</div></div>
      <div class="pair"><div><div class="tag">Ваше питання</div>Раніше ви казали замінювати not на don't чи doesn't, а тут написали I am not. Що змінилося?</div>
      <div><div class="tag">Відповідь</div>Нічого: not просто не може стояти сам. З дієсловом він тримається за don't / doesn't, а в Continuous — за am / is / are. Скоротити am not до amn't не можна — кажемо I'm not + -ing. А <s>I not</s> — помилка: am має бути.</div></div>` },
    { title: "think чи thinking", html: `
      <p class="hint"><b>На дошці: think vs thinking</b><br>
        I love / I don't love – <s>I'm loving</s><br>
        I think / he thinks – <b>I believe, in my opinion</b><br>
        <i>I think (that) you look great today.</i><br>
        <i>I think Bali is overrated.</i><br>
        <i>I think the yearly report is difficult to write.</i><br><br>
        I <b>am</b> think<b>ing</b> (about) – <b>the process of thinking</b><br>
        <i>I am thinking about the presents for my family.</i><br>
        <i>I am thinking about my latest project.</i></p>
      <div class="pair"><div><div class="tag">I think / he thinks = I believe, in my opinion</div>Думка. Вона стабільна; якщо зміниться — скажете <i>I don't think…</i> Приклади з уроку: <i>I think summer is the best season. I think all people should have three days off, not two.</i> Не <s>I'm thinking summer is the best</s>.</div>
      <div><div class="tag">I'm thinking (about…) — процес</div>Мозок зараз працює: ви витрачаєте на це час і енергію — обмірковуєте, обговорюєте, обираєте. <i>Right now, you are thinking about Present Continuous and Present Simple.</i></div></div>
      <p class="hint"><b>love</b> — дієслово стану: <i>I love / I don't love</i>, а не <s>I'm loving</s>. Єдине, що ви могли чути, — слоган McDonald's <i>I'm loving it</i> (= мені дуже смакує, I'm enjoying it), але це реклама, а не правило.</p>
      <p class="hint"><b>Асоціація від викладачки:</b> <i>I believe in God. I think God is real.</i> — це переконання, ви не обдумуєте його щохвилини → I think. Якщо ж ви думаєте про щось просто зараз і ваш мозок цим зайнятий → I'm thinking.</p>
      <div class="pair"><div><div class="tag">Ваше питання</div>I don't think — це теж теперішній час?</div>
      <div><div class="tag">Відповідь</div>Так: <i>I don't think</i> — Present Simple, <i>I'm not thinking</i> — Present Continuous. Обидва теперішні, різниця невелика.</div></div>
      <p><b>Як ви відповіли на уроці</b></p>
      <table class="mtable"><tr><th>Речення</th><th>Ваша відповідь</th><th>Правильно</th><th>Чому</th></tr>
        <tr><td>…you look great today.</td><td>✗ I'm thinking <small>(«бо це мій процес думання»)</small></td><td><b>I think (that) you look great today.</b></td><td>комплімент — це просто ваша думка. <i>I'm thinking about this person</i> — коли мрієте про людину.</td></tr>
        <tr><td>…Bali is overrated.</td><td>✓ I think</td><td><b>I think Bali is overrated.</b></td><td>думка</td></tr>
        <tr><td>…the presents for my family.</td><td>✓ thinking</td><td><b>I'm thinking about the presents for my family.</b></td><td>процес: порівнюєте ціни, обираєте найкраще</td></tr>
        <tr><td>…the yearly report is difficult to write.</td><td>✓ I think</td><td><b>I think the yearly report is difficult to write.</b></td><td>думка</td></tr>
        <tr><td>…my latest project.</td><td>✓ I'm thinking</td><td><b>I'm thinking about my latest project.</b></td><td>обговорюєте із собою: що зробити краще, як встигнути до дедлайну</td></tr></table>
      <p><b>think чи thinking?</b> Нові речення.</p>
      <ol>
        <li>___ this café is the best in the city.</li>
        <li>___ about changing my phone — I'm reading reviews.</li>
        <li>My wife ___ I work too much.</li>
        <li>Shh, I ___ about the answer!</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>I think</mark></li>
          <li><mark>I'm thinking</mark></li>
          <li><mark>thinks</mark></li>
          <li><mark>am thinking</mark></li></ol></details>` },
    { title: "Відео: як почути -ing", html: `
      <p>Те саме відео, що й на сторінці уроку 17: Lola Winters наповнює різдвяні панчохи для мами, тата й мачухи. На уроці слухали першу частину (до 1:25 — "Mom's stocking stuffers"). Таблиця подарунків і відповіді до речень 1–4 є на сторінці уроку 17. Тут — п'яте речення і головне: як почути -ing, коли говорять швидко.</p>
      <p><b>Речення 5:</b> <i>She <mark>is always travelling</mark> (travel).</i> Відповідь — <b>is always travelling</b>.</p>
      <p><b>Що ви почули — що вона сказала</b></p>
      <table class="mtable"><tr><th>Ви почули</th><th>Вона сказала</th><th>Чому так звучить</th></tr>
        <tr><td><s>I am do my mom's</s></td><td><i>So, I<mark>'m doing</mark> my mom's, my dad's and my stepmom's.</i></td><td>-ing «ковтають»: <i>doin'</i></td></tr>
        <tr><td><s>Here is what I put in my mom's stocking</s></td><td><i>Here's what I<mark>'m putting</mark> in my mom's stocking.</i></td><td><i>puttin' in</i> зливається в одне слово</td></tr>
        <tr><td><s>she's always travel</s></td><td><i>She<mark>'s always travelling</mark>.</i></td><td>'s = is, тож далі -ing</td></tr></table>
      <p class="hint"><b>Почули 'm — шукайте -ing.</b> Після I'm іде або не дієслово (<i>I'm tired, I'm excited</i>), або дієслово з -ing (<i>I'm doing</i>). <i>I am do</i> не буває.</p>
      <p class="hint"><b>-ing без g.</b> Носії майже ніколи не вимовляють g у кінці: -ing звучить як носове «-н». Згадайте Джоуі з «Друзів»: <i>How you doin'?</i></p>
      <p class="hint"><b>Злите мовлення (connected speech)</b> є і в британській, і в американській англійській: слова не вимовляють окремо, прийменники «прилипають» до сусідніх слів. Ви сказали, що в українській такого немає, — але є: це <b>проклітики</b>. Тому діти іноді пишуть прийменник разом зі словом.</p>
      <p class="hint">Якщо занадто швидко, сповільніть відео: у YouTube — ⚙ → швидкість 0.75. На уроці слухали на 0.8.</p>
      <p class="hint">Вам здалося, що блогерка з Англії, але вимова в неї американська — просто говорить дуже швидко й трохи нерозбірливо (mumbling).</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th><th>Приклад</th></tr>
        <tr><td><b>a stocking</b></td><td>різдвяна панчоха для подарунків</td><td>не плутайте зі <b>stocks</b> — акції (ви знали тільки це слово)</td></tr>
        <tr><td><b>to stuff</b></td><td>наповнювати, напихати</td><td><i>to stuff a stocking</i> · <b>stuffed animals</b> — опудала (у музеї) · <i>to stuff a turkey</i> — фарширувати індичку</td></tr>
        <tr><td><b>a stepmom / a stepdad</b></td><td>мачуха / вітчим</td><td><i>If your parents are divorced and your dad has a new wife, she is your stepmom.</i></td></tr>
        <tr><td><b>step-siblings, stepbrother, stepsister, step-parents</b></td><td>зведені брати й сестри / нерідні батьки</td><td></td></tr>
        <tr><td><b>at the bottom</b></td><td>на дні</td><td><i>The watch is at the bottom of the stocking.</i></td></tr></table>
      <p><b>Хто що робить зараз?</b> Подивіться на п'ять речень з відео: які дії відбуваються в цей період, перед камерою, а які — факти й звички родини?</p>
      <details><summary>Показати відповіді</summary>
        <ul>
          <li>1–3 <i>I'm stuffing… I'm doing… I'm putting…</i> — вона робить це просто в кадрі, зараз, і скоро закінчить → тимчасова дія.</li>
          <li>4 <i>This is the mascara that she <mark>uses every day</mark></i> — звичка мами, рутина → Simple.</li>
          <li>5 <i>She's always travelling</i> — «посередині»: це відбувається активно в цей період маминого життя і водночас є її звичкою. Ваша відповідь «Yes, she loves traveling» — love тут правильно в Simple.</li></ul></details>` },
    { title: "always + -ing", html: `
      <div class="pair"><div><div class="tag">Звичка, рутина → Simple</div>This is the mascara that she <mark>uses every day</mark>.</div>
      <div><div class="tag">always + -ing — постійно, з емоцією</div>She<mark>'s always travelling</mark>.</div></div>
      <ul>
        <li>Continuous з <b>always</b> (лише з always, не з usually чи often) кажуть, коли щось <b>дуже дратує</b>. Приклад викладачки: <i>My cat <mark>is always jumping</mark> on my table.</i> — "I hated it".</li>
        <li>У відео — не роздратування, а <b>незвична ситуація</b>: мама подорожує весь час, частіше за більшість людей. <i>All the time</i> теж може бути маркером Continuous: це, мабуть, відбувається навіть зараз.</li>
        <li>Це <b>не помилка, а неформальний спосіб</b> сказати: так говорять у живій англійській, хоча не в усіх підручниках це записано як норму.</li>
        <li>Для звичайної звички — Simple: <i>I always buy presents at the last moment.</i> (Див. урок 17.)</li></ul>
      <div class="pair"><div><div class="tag">Ваше питання</div>"always — це ж як every day, тож має бути Present Simple. То виходить, на маркери можна не дивитися й уживати що хочемо?"</div>
      <div><div class="tag">Відповідь</div>Не зовсім. Якщо це звичайна звичка (<i>she uses this mascara every day</i>), причин для Continuous немає. always + -ing — особливий випадок: щоб показати роздратування або те, наскільки часто й незвично це відбувається.</div></div>
      <p><b>Просто звичка чи емоція?</b></p>
      <ol>
        <li><i>My dad reads the news every morning.</i></li>
        <li><i>My neighbour is always playing loud music!</i></li>
        <li><i>She travels to Spain every summer.</i></li>
        <li><i>My colleague is always losing his keys!</i></li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li>звичка</li>
          <li>дратує</li>
          <li>звичка</li>
          <li>дратує</li></ol></details>` },
    { title: "Розмова про подарунки", html: `
      <p><b>Питання викладачки:</b></p>
      <ul>
        <li><i>How did you celebrate her birthday?</i></li>
        <li><i>Do you usually exchange presents for birthdays?</i></li>
        <li><i>What did you give her this year?</i></li>
        <li><i>What do you enjoy more, giving presents or getting presents?</i></li>
        <li><i>How does it make you feel?</i></li>
        <li><i>Did you see anything in the video you would love to have too?</i></li>
        <li><i>Do you think a watch is a nice present?</i></li>
        <li><i>How would you rate this present out of ten?</i></li></ul>
      <p><b>Корисні фрази</b> — виправлені версії того, що прозвучало:</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th></tr>
        <tr><td><i>We went to a restaurant with our friends.</i></td><td>Ходили з друзями в ресторан.</td></tr>
        <tr><td><i>I gave her <mark>earrings</mark>. — <mark>Jewellery</mark> is always a good present.</i> <small>(викладачка: "jewelry is always a good shot")</small></td><td>Я подарував їй сережки. — Прикраси — завжди вдалий подарунок.</td></tr>
        <tr><td><i>I don't know <mark>what it's called</mark>.</i></td><td>Не знаю, як це називається.</td></tr>
        <tr><td><i>I don't ask anybody for presents. I don't need anything — I have <mark>everything I need</mark>.</i> <small>(викладачка: "such a typical male thing")</small></td><td>Я ні в кого не прошу подарунків. Мені нічого не треба — у мене є все, що потрібно.</td></tr>
        <tr><td><i>When I was a child, I <mark>liked to get</mark> presents more, but now I like <mark>giving</mark> them more.</i></td><td>У дитинстві я більше любив отримувати подарунки, а тепер — дарувати.</td></tr>
        <tr><td><i>It gives me <mark>satisfaction</mark> when people like my presents.</i></td><td>Мені приємно (задоволення), коли подарунок подобається.</td></tr>
        <tr><td><i>Getting presents is always nice, especially when you have <mark>a wish list</mark> and people <mark>follow</mark> it.</i></td><td>Отримувати подарунки завжди приємно, особливо коли є список бажань і люди його дотримуються.</td></tr>
        <tr><td><i>December is <mark>a festive season</mark>: people are used to <mark>exchanging presents</mark>.</i></td><td>Грудень — святковий сезон: люди звикли обмінюватися подарунками.</td></tr>
        <tr><td><i>If it's not the right model, she can <mark>exchange</mark> it.</i></td><td>Якщо модель не та, вона може обміняти його в магазині.</td></tr>
        <tr><td><i>A watch? Yes, why not — if your mother <mark>is always late for</mark> family meetings.</i> <small>(викладачка: then they might think you're not very <b>punctual</b>)</small></td><td>Годинник? Чому б і ні — якщо мама завжди спізнюється на сімейні зустрічі. <small>punctual — пунктуальний</small></td></tr>
        <tr><td><i>In Ukraine, there's <mark>a superstition</mark>: you shouldn't give a watch as a present — people say it <mark>steals the time</mark> of your life, so you give back <mark>a coin</mark>.</i></td><td>В Україні є забобон: годинник не дарують — кажуть, він краде час життя, тож натомість дають монетку.</td></tr>
        <tr><td><i>I'd <mark>rate</mark> it nine <mark>out of ten</mark>: she followed her mom's wish list.</i></td><td>Я б оцінив на дев'ять із десяти: вона дотрималася маминого списку бажань.</td></tr>
        <tr><td><i>I think she loves her mom, dad and stepmom <mark>equally</mark>.</i></td><td>Думаю, вона однаково любить маму, тата й мачуху.</td></tr></table>
      <p class="hint">Ваш жарт про годинник: <i>So I need to give somebody a watch to steal their life? I'll try this theory!</i> — викладачка: тоді доведеться купити забагато годинників.</p>` },
    { title: "Ваші помилки з уроку", html: `
      <h3 style="margin-top:4px">Виправили на уроці</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>When I was a child, I liked to getting presents.</s></td><td>When I was a child, I liked <mark>to get</mark> presents more.</td><td>після to — базова форма, як want to, need to, like to; -ing тут зайве</td></tr>
        <tr><td><s>everybody working harder than usual</s></td><td>everybody <mark>is working</mark> harder than usual</td><td>-ing не буває без am / is / are; everybody → is (ви самі додали is)</td></tr>
        <tr><td><s>We try to finish…</s></td><td>We <mark>are trying</mark> to finish all the projects before the deadlines.</td><td>ці дні, кінець грудня → Continuous (ви самі виправились)</td></tr>
        <tr><td><small>(у домашньому)</small> <s>Normally, I leaves the office at five.</s> · на уроці: «I like, I likes — why not?»</td><td>Normally, I <mark>leave</mark> the office at five.</td><td>normally → Simple (це ви пояснили правильно), але -s лише для he / she / it: I like, you like — your wife likes</td></tr>
        <tr><td><s>My manager not asks for reports.</s> → <s>doesn't asks</s></td><td>My manager usually <mark>doesn't ask</mark> for reports.</td><td>not ніколи не стоїть сам; -s уже в doesn't, тож ask без -s</td></tr>
        <tr><td><small>(у домашньому — без am)</small></td><td>On 26 December, I <mark>am having</mark> my annual performance review.</td><td>у Continuous не забувайте am / is / are; точний план із датою — домовленість</td></tr>
        <tr><td><s>I'm thinking you look great today.</s> <small>(«бо це мій процес думання»)</small></td><td>I <mark>think</mark> (that) you look great today.</td><td>комплімент — ваша думка (= I believe) → I think</td></tr>
        <tr><td><s>I am do my mom's.</s></td><td>So, I<mark>'m doing</mark> my mom's, my dad's and my stepmom's.</td><td>після am — дієслово з -ing; у швидкому мовленні -ing «ковтають»: doin'</td></tr>
        <tr><td><s>Here is what I put in my mom's stocking.</s></td><td>Here's what I<mark>'m putting</mark> in my mom's stocking.</td><td>-ing звучить як носове «-н», in зливається з putting</td></tr>
        <tr><td><s>She's always travel.</s></td><td>She<mark>'s always travelling</mark>.</td><td>'s = is → далі -ing (ви самі виправились: traveling)</td></tr></table>
      <h3 style="margin-top:18px">З розмови — виправляємо тут</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>We go to restaurant with our friends.</s></td><td>We <mark>went to a</mark> restaurant with our friends.</td><td>це вже було → Past Simple; restaurant — з a</td></tr>
        <tr><td><s>I don't know how it's named</s></td><td>I don't know <mark>what it's called</mark>.</td><td>«як це називається» — what it's called</td></tr>
        <tr><td><s>I don't ask anybody to give me some present… so I have all that I need</s></td><td>I don't ask anybody <mark>for presents</mark>. I have <mark>everything</mark> I need.</td><td>ask somebody for something; some present ✗ → presents / a present; природніше everything I need</td></tr>
        <tr><td><s>when I was child I like to getting presents but now maybe I like more give presents</s></td><td>When I was <mark>a</mark> child, I <mark>liked to get</mark> presents, but now I like <mark>giving</mark> presents <mark>more</mark>.</td><td>a child; про дитинство — liked; like + giving; more — у кінці</td></tr>
        <tr><td><s>Maybe I have some satisfying.</s></td><td>It gives me <mark>satisfaction</mark>. / I feel <mark>satisfied</mark>.</td><td>satisfying — «приємний» (прикметник); іменник — satisfaction (викладачка: "so you feel some satisfaction")</td></tr>
        <tr><td><s>Maybe I also need wish list</s></td><td>Maybe I also need <mark>a</mark> wish list.</td><td>a wish list — злічуване, з a</td></tr>
        <tr><td><s>It's hard rules for me. I sure I don't remember this.</s></td><td><mark>These rules are</mark> hard for me. <mark>I'm sure</mark> I <mark>won't</mark> remember them.</td><td>rules — множина → these rules are; sure — прикметник, потрібне am: I'm sure</td></tr>
        <tr><td><s>I need to like 0.5 speed to understand what she said. It's very quickly.</s></td><td>I need 0.5 speed to understand her. <mark>She speaks very fast.</mark></td><td>quickly — прислівник, після it's він не стоїть; природно — she speaks (too) fast</td></tr>
        <tr><td><s>What that means?</s> · <s>I only know what means stocks</s></td><td><mark>What does that mean?</mark> · I only know what "stocks" <mark>means</mark>.</td><td>у питанні потрібне does; у непрямому питанні — звичайний порядок: what X means</td></tr>
        <tr><td><s>in Ukrainian we don't have merge words in one</s></td><td>In Ukrainian, we don't <mark>merge</mark> words.</td><td>merge — дієслово: we don't merge</td></tr>
        <tr><td><s>because it's about what she doing now</s></td><td>because it's about what she <mark>is doing</mark> right now</td><td>-ing тільки з is (викладачка так і повторила)</td></tr>
        <tr><td><s>I have a problem to understand what she said</s></td><td>I <mark>have a problem understanding</mark> her. / It's hard for me <mark>to understand</mark> her.</td><td>have a problem + -ing</td></tr>
        <tr><td><s>usually I understand very correct American people</s></td><td>Usually, I understand American people <mark>very well</mark>.</td><td>well — прислівник; спочатку кого, потім як</td></tr>
        <tr><td><s>it's also need to be present simple</s></td><td><mark>it also needs</mark> to be Present Simple</td><td>need — дієслово: it needs (it's ✗); also — перед дієсловом</td></tr>
        <tr><td><s>What means step-moms?</s></td><td>What does "<mark>stepmom</mark>" mean?</td><td>does у питанні (як «What means dish?» у Лабораторії помилок, група 6)</td></tr>
        <tr><td><s>if your mother always late on meetings with family</s></td><td>if your mother <mark>is always late for</mark> family meetings</td><td>late — прикметник, потрібне is; late <b>for</b></td></tr>
        <tr><td><s>if she's parents like this… maybe they have also like wish list and she watch for this</s></td><td>If <mark>her</mark> parents like this… Maybe they <mark>also have a</mark> wish list, and she <mark>followed</mark> it.</td><td>her — «її» (she's = she is); also — перед дієсловом; a wish list; follow a wish list</td></tr>
        <tr><td><s>she loves more moms</s></td><td>She loves <mark>her mom more</mark>.</td><td>more — після того, кого любить; mom — одна</td></tr>
        <tr><td><s>I need to write from this video two sentences</s></td><td>I need to write <mark>two sentences from this video</mark>.</td><td>спершу що (two sentences), потім звідки</td></tr></table>
      <p><b>Що вже виходить:</b></p>
      <ul>
        <li><i>Normally I leave the office at five.</i> ✓ <small>на уроці вже без -s</small></li>
        <li><i>This month I am staying until eight.</i> ✓</li>
        <li><i>He is asking for a short update every evening.</i> ✓</li>
        <li><i>December 26 I am having my annual performance review</i> ✓ <small>з am!</small></li>
        <li><i>My manager always gives detailed feedback.</i> ✓</li>
        <li><i>So I am preparing a list of my results right now.</i> ✓ <small>викладачка: "now you haven't forgotten about am"</small></li>
        <li><i>I don't think about the holidays.</i> ✓</li>
        <li><i>I think</i> — про Балі й про звіт; <i>I'm thinking</i> — про подарунки й проєкт ✓</li>
        <li><i>She packed some gifts in.</i> ✓</li>
        <li><i>She is very difficult for me to understand.</i> ✓</li>
        <li><i>No, it's a habit.</i> · <i>Yes, she loves traveling.</i> ✓ <small>love у Simple</small></li>
        <li>Самі виправились: <i>everybody… is working</i>, <i>we are trying</i>, <i>she's always… traveling</i> ✓</li></ul>` },
    { title: "Speak out", html: `
      <p>Відповідайте вголос, 30–60 секунд на питання. Слідкуйте за трьома речами: am / is / are перед -ing, одне -s у реченні, think — думка чи thinking — процес.</p>
      <table class="mtable"><tr><th>Питання</th><th>Приклад відповіді</th></tr>
        <tr><td>1. What do you enjoy more, giving or getting presents? Why?</td><td><i>When I was a child, I liked to get presents more, but now I like giving them more. It gives me satisfaction when people like my presents.</i></td></tr>
        <tr><td>2. What did you give your wife for her birthday? How did you celebrate?</td><td><i>I gave her earrings — jewellery is always a good present. We went to a restaurant with our friends.</i></td></tr>
        <tr><td>3. Do you usually ask for presents on your birthday?</td><td><i>No, I don't. I don't need anything — I have everything I need. But maybe I need a wish list.</i></td></tr>
        <tr><td>4. What are you thinking about these days?</td><td><i>These days, I'm thinking about the presents for my family. I'm comparing prices and choosing the best options.</i></td></tr>
        <tr><td>5. What do you think is the best season? Do you think Bali is overrated?</td><td><i>I think summer is the best season. I don't think Bali is overrated, but it's too far for me.</i></td></tr>
        <tr><td>6. How is this month at work different from a usual one?</td><td><i>Normally, I leave the office at five, but this month I'm staying longer. My manager doesn't usually ask for reports, but these days he's asking for short updates.</i></td></tr>
        <tr><td>7. Do you have any plans with a date for the end of December?</td><td><i>Yes, I'm having a meeting with my team on 26 December, and we're celebrating New Year with our friends.</i></td></tr>
        <tr><td>8. Is somebody you know always doing something annoying?</td><td><i>My neighbour is always drilling the wall on Saturday mornings — it's so annoying!</i></td></tr>
        <tr><td>9. Is a watch a nice present? Do you know any superstitions about presents?</td><td><i>Yes, why not — especially if somebody is always late. But in Ukraine there's a superstition: you shouldn't give a watch as a present, so people give back a coin.</i></td></tr>
        <tr><td>10. Which present from the video would you like to get? How would you rate her presents out of ten?</td><td><i>I'd like to get the headphones. I'd rate her presents nine out of ten — she followed her mom's wish list.</i></td></tr></table>
      <p class="hint">Питання з do / does — відповідаємо в Simple; з are / is + -ing — у Continuous. Питання <i>What do you think…?</i> — це про думку: відповідайте <i>I think…</i></p>` },
    { title: "Домашнє завдання", html: `
      <p>Подивіться відео ще раз — тепер частину про тата й мачуху (після 1:25):</p>
      <ul>
        <li>позначте в таблиці подарунків, кому що дісталося (Mom / Dad / Stepmom); таблиця є на сторінці уроку 17;</li>
        <li>випишіть із цієї частини <b>4 речення: 2 у Present Continuous і 2 у Present Simple</b>. Зверніть увагу, як часто вона вживає обидва часи, особливо Simple з -s. Дії можуть повторюватися (<i>I'm stuffing my dad's stocking with… / I'm putting this in my stepmom's…</i>), це нормально.</li></ul>
      <p>Наступне заняття — у п'ятницю.</p>
      <p><b>Ще для практики:</b></p>
      <ul>
        <li>Напишіть <b>5 правдивих заперечень</b> про себе й колег — 2 у Simple (<i>don't / doesn't + V</i>) і 3 у Continuous (<i>I'm not / isn't / aren't + V-ing</i>).</li>
        <li><b>4 пари think / thinking</b>: одна думка і один процес на ту саму тему (<i>I think this laptop is too expensive. · I'm thinking about a new laptop.</i>).</li>
        <li><b>2 речення з always + -ing</b> про те, що вас дратує, і 2 — про звичайні звички з always + Simple.</li>
        <li>Повторіть уголос за відео 3 речення з -ing і спробуйте сказати їх так само злито: <i>I'm doin' my mom's… Here's what I'm puttin' in…</i></li>
        <li>Дайте вголос відповіді на питання з розділу <b>Speak out</b>.</li></ul>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Запис заняття 9 грудня: домашнє "Simple or Continuous" після перевірки, дошка викладачки — "think vs thinking" і "NOT — hates being alone", та відео "Stuff my parents' stockings" з п'ятьма реченнями й питаннями.</p><details><summary>Показати слайди уроку</summary><div class="source-images">${[[37, "Домашнє: Simple or Continuous (після перевірки)"], [38, "Дошка: think vs thinking"], [39, "Дошка: NOT — hates being alone"], [40, "Відео: п'ять речень і два питання"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Дошка заняття 9 грудня: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: PRESENTCONT4_V1
});
