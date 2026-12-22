// Урок 22 на сайті (запис заняття 18.12.2026): два питання для вибору часу (чи є дія? правило чи процес?), at this time ≠ at the moment, What's the difference,
// isn't closing / doesn't close, you — один чи багато, Usually vs now, man / men і bad / bed, розмова про читання, Choose the first word, помилки з уроку.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.presentcont6).
const PRESENTCONT6_V1 = /*V1_START*/[
  M("It's 15:25 now. He ___ at this time every weekday.", ["is working", "works", "work", "is work"], 1,
    "Every weekday — правило, щодня те саме → Present Simple: he works. At this time тут означає «о цій годині» (о 15:25), а не «зараз».",
    "Саме так ви спершу сказали на уроці: at this time схоже на «в цей момент». Але тут є every weekday — це правило, а не процес → works.",
    "He → дієслово з -s: he works.",
    "Після is дієслово має бути з -ing, а для правила is узагалі не потрібне: he works."),
  SO("Два питання з дошки: чи є дія? Якщо є — це правило чи процес?", ["дії немає → am / is / are", "правило → Present Simple", "процес, план → Present Continuous"], [
      ["She is at work.", 0],
      ["They are busy.", 0],
      ["As a rule, I wake up early.", 1],
      ["We meet on Mondays.", 1],
      ["I'm working from home this week.", 2],
      ["We're meeting on Monday.", 2]],
    "At work, busy — місце і прикметник, дії немає → просто am / is / are. As a rule, on Mondays — правило, повторюється → Simple. This week — тимчасово, on Monday — одна домовлена зустріч → Continuous."),
  M("Ви щойно познайомилися з людиною, і вона питає про вашу роботу. Що вона скаже?", ["What are you doing?", "What you do?", "What do you do?", "What do you doing?"], 2,
    "What do you do? — «Ким ви працюєте? Чим займаєтеся?» Це питання про роботу взагалі, тому Present Simple.",
    "What are you doing? — про те, що ви робите просто зараз. На уроці ці питання здалися вам схожими, але відповіді на них різні.",
    "У питанні потрібне допоміжне слово do: What do you do? Перше do — допоміжне, друге — «робити».",
    "Do + -ing не поєднуються: або What do you do?, або What are you doing?"),
  F("As a rule, I wake up early, but this week I ___ (try) to sleep more.", ["am trying", "'m trying"],
    "As a rule — правило (wake up), а this week — тимчасово, лише цього тижня → Present Continuous: I'm trying.",
    "Тут потрібне am trying ('m trying). На уроці спершу прозвучало «this week I try»: після this week ситуація інша, ніж зазвичай, тому Continuous."),
  M("Our shop is open 24/7. It's our rule: we ___ for the holidays.", ["aren't closing", "don't closing", "not close", "don't close"], 3,
    "It's our rule — постійне правило → Present Simple: we don't close. Так на уроці пояснили речення Our office doesn't close for the holidays.",
    "We aren't closing — про цей рік: зазвичай зачиняємося, а цього разу ні. Тут сказано, що це правило.",
    "Don't + -ing не буває: або don't close, або aren't closing.",
    "Not сам не стоїть — потрібне don't."),
  F("Usually the office closes for the holidays, but this year it ___ (not / close).", ["isn't closing", "is not closing", "'s not closing"],
    "Usually — правило (closes), а this year — виняток, лише цього року → Present Continuous: it isn't closing.",
    "Тут потрібне isn't closing. Doesn't close означало б «ніколи не зачиняється», а в реченні сказано, що зазвичай зачиняється."),
  M("Вас двоє: ви й ваш друг. Викладачка питає обох: «Do you usually exchange gifts?» Яка відповідь — за двох?", ["Yes, we do.", "Yes, I do.", "Yes, we are.", "Yes, you do."], 0,
    "You — це і «ти», і «ви». Якщо питають кількох, відповідаємо we. Питання з Do → відповідь із do: Yes, we do.",
    "Yes, I do — правильна відповідь, але лише за себе. За двох — we.",
    "Питання починається з Do, тому у відповіді do, а не are.",
    "Про себе не кажемо you: за двох — we."),
  MA("З'єднайте питання з відповіддю:", [
      ["📞", "Do you usually answer work calls after 7 p.m.?", "Yes, I do. I usually answer all calls."],
      ["🤖", "Are you learning anything new at work these days?", "Yes, I am. I'm learning how to use AI."],
      ["👩‍🏫", "What do you do?", "I teach English."],
      ["💻", "What are you doing?", "I'm having an online lesson."],
      ["👥", "Is your team working on any big projects?", "Yes, it is. We're working on one right now."]],
    "Коротка відповідь повторює перше слово питання: Do → I do, Are → I am, Is → it is. Потім — ще одне речення з деталлю в тому самому часі. What do you do? — про роботу, What are you doing? — про заняття зараз."),
  G("Вставте слово (одне зайве):", ["child", "children", "man", "men", "women"],
    ["They have only one ___, a little girl.", "Our neighbours have three ___: two boys and a girl.", "That ___ is my dad.", "Those three ___ are my brothers."],
    ["child", "children", "man", "men"],
    "Один — child, man; багато — children, men. Підказки: one, that — однина; three, those — множина. Women зайве: my brothers — це чоловіки."),
  O("Our office doesn't close for the holidays",
    "Рядок 4 з дошки: заперечення в Present Simple — doesn't + close без -s і без -ing. Це правило офісу: він не зачиняється на свята ніколи."),
  L("We're meeting on Monday at ten.", ["We meet on Mondays at ten.", "We're meeting on Monday at ten.", "We met on Monday at ten."], 1,
    "We're meeting + on Monday — одна зустріч, про яку вже домовилися → Present Continuous.",
    "У реченні we're meeting і Monday без -s. We meet on Mondays — це щопонеділка.",
    "У реченні we're meeting — план. We met — уже в минулому."),
  R("Do you and your friends play football?", ["Yes, I am.", "Yes, they do.", "Yes, we do."], 2,
    "You and your friends — це «ви», кілька людей разом із вами → we. Питання з Do → Yes, we do.",
    "Am — на питання з Are. Тут питання з Do, і питають про кількох.",
    "They — це про інших людей без вас. А питають про вас із друзями → we."),
  SG("⚽ 🔁 📅 🙅", "Usually I play football twice a week, but this month I ___ any sport.", ["don't do", "am not doing", "not doing"], 1,
    "This month — тимчасово, не як зазвичай → Present Continuous: I'm not doing any sport. Це ваш приклад з уроку.",
    "Don't do — для звички. А тут звичка інша (play twice a week), і лише цього місяця все змінилося → am not doing.",
    "Not сам не стоїть — потрібне am: I am not doing."),
  VS("👨 🥱 😩 🛋️", ["He tired today.", "He does tired today.", "He's tired today."], 2,
    "Tired — прикметник, дії немає → просто be: he's tired. На уроці ви так і пояснили: це стан, дієслова тут немає.",
    "Прикметник без be не стоїть: he is tired.",
    "Does — для дієслів (he works → does he work?). Перед прикметником — is."),
  HP("The cat is asleep on the bed.", [["🐈 😴 🛏️", "кіт спить на ліжку"], ["🐈 😾 💥", "неслухняний кіт щось розбив"], ["🐈 🍳 😋", "кіт сидить біля пательні"]], 0,
    "Bed — ліжко, з короткою літерою e, наче хтось скрутився калачиком. Asleep — спить.",
    "Неслухняний кіт — a bad cat, з літерою a. А в реченні on the bed — на ліжку.",
    "Пательня — a pan. У реченні on the bed — на ліжку."),
]/*V1_END*/;

LESSONS.push({
  id: "presentcont6",
  title: "Present Simple чи Continuous: два питання",
  short: "Simple чи Continuous: два питання",
  subtitle: "Урок 22 · Заняття 18 грудня · два питання для вибору часу, at this time чи at the moment, What do you do чи What are you doing, isn't closing чи doesn't close, you — один чи багато, man і men, bad і bed",
  summary: "Схема з двох питань: чи є дія, і це правило чи процес. At this time ≠ at the moment, What do you do? ≠ What are you doing?, isn't closing (цього року) і doesn't close (ніколи), you — один чи багато, коротка відповідь + деталь, ваші речення Usually vs now, children, women, bad чи bed, розмова про читання, Choose the first word і ваші помилки з уроку.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li><b>Два питання перед реченням.</b> 1) Чи є дія? Немає → am / is / are: <i>I<mark>'m</mark> tired.</i> 2) Якщо є — це правило чи процес? Правило → Simple: <i>I <mark>work</mark>.</i> Процес → Continuous: <i>I<mark>'m working</mark>.</i></li>
        <li><b>at this time ≠ at the moment:</b> <i>As a rule, he <mark>works</mark> at this time</i> — о цій годині, правило. <i>He <mark>is working</mark> at the moment</i> — просто зараз.</li>
        <li><b>What do you do?</b> — про роботу. <b>What are you doing?</b> — що ви робите зараз.</li>
        <li><b>on Mondays — щопонеділка, on Monday — один раз:</b> <i>We <mark>meet</mark> on Mondays. · We<mark>'re meeting</mark> on Monday.</i></li>
        <li><b>«Не зачиняється» — двома способами:</b> <i>Our office <mark>doesn't close</mark> for the holidays</i> (ніколи) · <i>Our office <mark>isn't closing</mark> for the holidays</i> (цього року).</li>
        <li><b>you — один або багато:</b> <i>Do you usually exchange gifts? — Yes, <mark>I</mark> do. / Yes, <mark>we</mark> do.</i></li>
        <li><b>Не кожне -ing — Continuous:</b> <i>I don't like <mark>reading</mark></i> — це Simple: «не люблю читання».</li>
        <li><b>Множина без -s:</b> <i>child → <mark>children</mark>, man → <mark>men</mark>, woman → <mark>women</mark>.</i> І пара на слух: <i>bad</i> (поганий) — <i>bed</i> (ліжко).</li></ul>` },
    { title: "Warm-up: Simple чи Continuous?", html: `
      <p>Минулого разу ви сказали, що межа між Simple і Continuous для вас розмита, тож урок почався з короткої вікторини.</p>
      <p><b>Вікторина з дошки</b></p>
      <table class="mtable"><tr><th>Питання</th><th>Відповідь</th><th>Чому</th></tr>
        <tr><td><i>Every day: Simple or Continuous?</i></td><td><b>Simple</b></td><td>повторюється</td></tr>
        <tr><td><i>At the moment: Simple or Continuous?</i></td><td><b>Continuous</b></td><td>відбувається зараз</td></tr>
        <tr><td><i>he / work / at this time / as a rule</i></td><td><i>As a rule, he work<b>s</b> at this time.</i> — <b>Simple</b></td><td>as a rule — правило; див. нижче</td></tr>
        <tr><td><i>he / work / right now</i></td><td><i>He <b>is</b> work<b>ing</b> right now.</i> — <b>Continuous</b></td><td>right now — процес</td></tr>
        <tr><td><i>"I work" or "I am work"?</i></td><td><b>I work</b></td><td>або <i>I work</i>, або <i>I am working</i>; <s>I am work</s> не буває</td></tr>
        <tr><td><i>"I'm tired": Simple or Continuous?</i></td><td><b>Simple</b></td><td>tired — прикметник, дії немає; це Present Simple дієслова be</td></tr>
        <tr><td><i>Do we always need am / is / are in Present Continuous?</i></td><td><b>Yes (+)</b></td><td>без них -ing не працює</td></tr>
        <tr><td><i>Do we always need do / does in Present Simple?</i> <small>(усно)</small></td><td><b>No</b></td><td>лише в питаннях, запереченнях і коротких відповідях</td></tr>
        <tr><td><i>"She works." Make it negative.</i></td><td><i>She <b>doesn't</b> work.</i></td><td></td></tr>
        <tr><td><i>"She's working." Make it negative.</i></td><td><i>She <b>isn't</b> work<b>ing</b>.</i></td><td></td></tr>
        <tr><td><i>"Does he works?" Is it correct?</i></td><td><b>No</b> → <i>Does he work?</i></td><td>-s уже є в does (одне -s — урок 19)</td></tr></table>
      <p><b>I'm tired — який це час?</b></p>
      <div class="pair"><div><div class="tag">Ви сказали</div>"It's not a simple, it's not a continuous… Because we don't have verb."</div>
      <div><div class="tag">Уточнення</div>Ви помітили головне: дієслова-дії тут немає, тому й потрібне am. За формою це Present Simple — дієслова be: <i>I am, she is, they are</i>. Continuous був би з -ing.</div></div>
      <h3 style="margin-top:18px">at this time ≠ at the moment</h3>
      <div class="pair"><div><div class="tag">Ви сказали</div>"This time it's continuous, so he is working… if we choose at this time, so at this moment."</div>
      <div><div class="tag">Відповідь</div>At this time — це не «цієї хвилини», а «о цій годині»: стрілки показують 15:25, і щодня о 15:25 він на роботі. Поруч стоїть as a rule — отже, правило → <i>As a rule, he <mark>works</mark> at this time.</i></div></div>
      <table class="mtable"><tr><th>Вираз</th><th>Що означає</th><th>Приклад</th></tr>
        <tr><td><b>at the moment / at this moment / right now</b></td><td>зараз, цієї хвилини → Continuous</td><td><i>He <mark>is working</mark> at the moment.</i></td></tr>
        <tr><td><b>at this time</b> + as a rule, usually, every day</td><td>о цій годині, о цій порі → Simple</td><td><i>He usually <mark>works</mark> at this time.</i> = <i>He usually works at about half past three.</i></td></tr>
        <tr><td><b>this time</b> (без at)</td><td>цього разу</td><td><i>This time, I'm right!</i></td></tr></table>
      <p class="hint">Вирішує не один вираз, а все речення: as a rule, usually, every day → правило. В офіційних оголошеннях at this time справді може означати «наразі» (<i>We are not hiring at this time</i>), але в розмові для «зараз» кажіть now, right now або at the moment.</p>
      <p class="hint"><b>As a rule</b> — «як правило» — найкраще ставити на початок, через кому: <i>As a rule, I start my morning with a cup of coffee.</i> Якщо в кінці вже стоїть at this time, другий маркер поруч звучить важко.</p>` },
    { title: "Два питання, які допомагають обрати час", html: `
      <p>Викладачка показала схему на випадок, якщо ви вагаєтеся. Перед реченням поставте собі два питання.</p>
      <table class="mtable"><tr><th>Is there an action? — NO</th><th>YES → Is it a rule?</th><th>YES → Is it a process?</th></tr>
        <tr><td><b>am / is / are</b></td><td><b>Present Simple</b></td><td><b>Present Continuous</b></td></tr>
        <tr><td>робота, почуття, стан, місце</td><td>habit, routine, fact — звичка, розпорядок, факт</td><td>now, temporary, arranged — зараз, тимчасово, домовлено</td></tr>
        <tr><td><i>I am tired. She is at work. They are busy.</i></td><td><i>I work. She works.</i></td><td><i>I am working. She is working.</i></td></tr>
        <tr><td>—</td><td>usually, every day, as a rule</td><td>now, at the moment, this week</td></tr></table>
      <p class="hint"><b>Перевірте закінчення.</b> Процес → дієслово з -ing, а не з -s. Правило → жодного -ing: лише база або -s для he / she / it.</p>
      <p class="hint"><b>Уточнення до схеми.</b> Дієслова стану — like, know, want, have (мати) — це не «дія», але й не ліва колонка. Дієслово в реченні є, тому Present Simple з do / does, а не am / is / are: <i>I <mark>like</mark> coffee. <mark>Do</mark> you like coffee?</i>, а не <s>Are you like coffee?</s> Зручніше питати себе так, як ви сказали самі: «чи є тут дієслово?»</p>
      <p><b>Дія? Правило чи процес?</b></p>
      <ol>
        <li>The kids ___ hungry.</li>
        <li>As a rule, our team ___ (have) lunch together.</li>
        <li>We ___ (paint) the kitchen this week.</li>
        <li>I ___ (know) this song!</li>
        <li>Shh! The baby ___ (sleep).</li>
        <li>The shop ___ closed today.</li>
        <li>The shop ___ (close) at nine every day.</li>
        <li>My colleague ___ on a business trip.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>are</mark> <small>(hungry, дії немає)</small></li>
          <li><mark>has</mark> <small>(правило)</small></li>
          <li><mark>are painting</mark> <small>(тимчасово)</small></li>
          <li><mark>know</mark> <small>(стан, але дієслово є → Simple)</small></li>
          <li><mark>is sleeping</mark> <small>(процес)</small></li>
          <li><mark>is</mark> <small>(closed тут прикметник «зачинений»)</small></li>
          <li><mark>closes</mark> <small>(правило, розклад)</small></li>
          <li><mark>is</mark> <small>(місце, дії немає)</small></li></ol></details>` },
    { title: "What's the difference?", html: `
      <p>Чотири пари речень — і лише одне питання: у чому різниця?</p>
      <table class="mtable"><tr><th>Перше речення</th><th>Друге речення</th><th>Різниця</th></tr>
        <tr><td><i>I work from home.</i> <small>(fact, routine)</small></td><td><i>I'm working from home <b>this week</b>.</i> <small>(temporary action)</small></td><td>так завжди — лише цього тижня, а наступного, мабуть, знову офіс</td></tr>
        <tr><td><i>What do you do?</i> <small>(job)</small></td><td><i>What are you doing?</i> <small>(current activity)</small></td><td>ким працюєте — що робите зараз</td></tr>
        <tr><td><i>We meet on Mondays.</i> <small>(repeated)</small></td><td><i>We're meeting on Monday.</i> <small>(a single action planned)</small></td><td>щопонеділка, і минулого теж — одна запланована зустріч (правило з on Saturdays — урок 17)</td></tr>
        <tr><td><i>He's tired.</i> <small>(state)</small></td><td><i>He's working.</i> <small>(action he's doing now)</small></td><td>стан, дієслова-дії немає — дія просто зараз</td></tr></table>
      <p><b>What do you do? і What are you doing?</b></p>
      <div class="pair"><div><div class="tag">Ви сказали</div>"What are you doing? It's about maybe what are you doing now. And what do you do?.. For me, it's like similar questions."</div>
      <div><div class="tag">Відповідь</div>Вони різні. <i>What do you do?</i> питають, коли знайомляться: це про роботу. — <i>I teach English.</i> А <i>What are you doing?</i> питає бабуся по телефону: що ти робиш зараз? — <i>I'm having a class.</i></div></div>
      <p><b>Ті самі питання з маркером</b> <small>(доповнення: на уроці були лише питання без маркера)</small></p>
      <table class="mtable"><tr><th>Питання</th><th>Про що</th><th>Відповідь</th></tr>
        <tr><td><i>What do you do?</i></td><td>робота</td><td><i>I'm an engineer. / I work for a small company.</i></td></tr>
        <tr><td><i>What do you do at weekends?</i></td><td>звичка</td><td><i>I usually play football.</i></td></tr>
        <tr><td><i>What are you doing?</i></td><td>зараз</td><td><i>I'm making coffee.</i></td></tr>
        <tr><td><i>What are you doing at the weekend?</i></td><td>план</td><td><i>We're visiting our friends.</i></td></tr></table>
      <p class="hint">У питанні <i>What do you do?</i> два do: перше — допоміжне слово, друге — дієслово «робити». Повна форма — <i>What do you do for a living?</i></p>
      <p><b>Поясніть різницю</b></p>
      <ol>
        <li>I drive to work. / I'm driving to work this week.</li>
        <li>What does she do? / What is she doing?</li>
        <li>We play tennis on Saturdays. / We're playing tennis on Saturday.</li>
        <li>She's busy. / She's talking to a client.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li>завжди їжджу машиною — лише цього тижня</li>
          <li>ким вона працює — що вона робить зараз</li>
          <li>щосуботи — одна домовлена гра</li>
          <li>стан, дії немає — дія просто зараз</li></ol></details>` },
    { title: "Correct the mistakes · isn't closing чи doesn't close", html: `
      <p>Це речення 5–8 зі Spot the mistakes, до яких не дійшли на минулому уроці (урок 21). Тепер ви виправили їх самі.</p>
      <table class="mtable"><tr><th>З помилкою</th><th>Правильно</th><th>Чому</th></tr>
        <tr><td><s>My kids isn't sleeping, they're waiting for presents.</s></td><td>My kid<b>s</b> <mark>aren't</mark> sleeping, they're waiting for presents.</td><td>kids — двоє чи більше → ніколи не isn't</td></tr>
        <tr><td><s>He doesn't wearing his Christmas sweater today.</s></td><td>He <mark>isn't</mark> wearing his Christmas sweater <b>today</b>.</td><td>today → Continuous</td></tr>
        <tr><td><s>Our office not closing for the holidays.</s></td><td>Our office <mark>isn't</mark> clos<mark>ing</mark> for the holidays.</td><td>ви пояснили: "we have closing, so I choose continuous"</td></tr>
        <tr><td>—</td><td>Our office <mark>doesn't</mark> close for the holidays.</td><td>той самий зміст у Simple — новий рядок на дошці</td></tr>
        <tr><td><s>I'm not cook this year, we're ordering food.</s></td><td>I'm not cook<mark>ing</mark> this year, we're ordering food.</td><td>після I'm not — V-ing</td></tr></table>
      <h3 style="margin-top:18px">Українською однаково, англійською — ні</h3>
      <div class="pair"><div><div class="tag">isn't closing — цього року</div><i>Our office <mark>isn't closing</mark> for the holidays.</i> Зазвичай зачиняється, але цього разу працюємо.</div>
      <div><div class="tag">doesn't close — ніколи</div><i>Our office <mark>doesn't close</mark> for the holidays.</i> Це правило: працюємо 24/7.</div></div>
      <p>Українською обидва речення — «наш офіс не зачиняється на свята». Тому переклад тут не допоможе, а питання допоможе: <b>лише цього разу чи завжди?</b></p>
      <p><b>Та сама пастка</b> <small>(нові приклади, не з уроку)</small></p>
      <table class="mtable"><tr><th>Лише зараз → Continuous</th><th>Завжди → Simple</th></tr>
        <tr><td><i>I'm not driving today.</i> — сьогодні без машини</td><td><i>I don't drive.</i> — не воджу взагалі</td></tr>
        <tr><td><i>She isn't eating meat this month.</i> — тимчасово</td><td><i>She doesn't eat meat.</i> — вегетаріанка</td></tr>
        <tr><td><i>The café isn't opening today.</i> — виняток</td><td><i>The café doesn't open on Mondays.</i> — розклад</td></tr>
        <tr><td><i>He isn't drinking coffee this week.</i></td><td><i>He doesn't drink coffee.</i></td></tr></table>
      <p class="hint">Підсумок викладачки: у Continuous не забуваємо am / is / are і -ing; заперечення — isn't, aren't, I'm not. У Simple — don't / doesn't, і -ing після них не потрібне. А як же <i>I don't like reading</i>? Тут don't стосується like, а reading — «читання» (див. розділ «Usually vs now»).</p>` },
    { title: "Домашнє: you — один чи багато, коротка відповідь + деталь", html: `
      <p>Ви попросили розібрати домашнє «Simple or Continuous». Більшість відповідей була правильною, а найцікавішими виявилися два місця.</p>
      <p><b>Exercise 2: correct or incorrect?</b></p>
      <table class="mtable"><tr><th>Речення</th><th>Правильно</th><th>Що сталося</th></tr>
        <tr><td><s>She finishing the project at the end of the month.</s></td><td>She <mark>is</mark> finishing the project at the end of the month.</td><td>ви позначили речення як правильне, а is бракувало</td></tr>
        <tr><td><s>My colleagues is working on the new release right now.</s></td><td>My colleagues <mark>are</mark> working on the new release right now.</td><td>виправили самі: colleagues = they</td></tr>
        <tr><td><s>I amn't driving to work this week.</s></td><td><mark>I'm not</mark> driving to work this week.</td><td>правильно; amn't не буває (урок 19)</td></tr></table>
      <h3 style="margin-top:18px">Exercise 3: you — це «ти» і «ви»</h3>
      <p><i>Do you usually exchange gifts with your family?</i> — правильні <b>чотири</b> відповіді.</p>
      <table class="mtable"><tr><th>Кого питають</th><th>Do you…?</th><th>Are you…?</th></tr>
        <tr><td>одну людину</td><td><i>Yes, <mark>I</mark> do. / No, <mark>I</mark> don't.</i></td><td><i>Yes, I am. / No, I'm not.</i></td></tr>
        <tr><td>пару, родину, групу</td><td><i>Yes, <mark>we</mark> do. / No, <mark>we</mark> don't.</i></td><td><i>Yes, we are. / No, we aren't.</i></td></tr></table>
      <div class="pair"><div><div class="tag">Ваше питання</div>Як зрозуміти, що питають не лише мене? <i>Do you usually exchange…</i> — це ж про мене.</div>
      <div><div class="tag">Відповідь</div>Залежить від того, кого питають. Ви самі на уроці — <i>Yes, I do</i>. А якби на урок прийшла пара, на те саме питання природніше відповісти <i>Yes, we do</i>: інакше схоже, що подарунки даруєте тільки ви. Учителька питає весь клас: <i>Children, do you…?</i> — теж you.</div></div>
      <p class="hint">Якщо важливо показати, що питаєте всіх, додайте слово: <i>Do you <mark>both</mark> play football?</i> (двох) · <i>Are you <mark>all</mark> ready?</i> (групу). <small>Цього на уроці не було — корисне доповнення.</small></p>
      <h3 style="margin-top:18px">Exercise 4: коротка відповідь + одна деталь</h3>
      <p>Коротка відповідь повторює перше слово питання, а друге речення додає деталь у тому самому часі.</p>
      <table class="mtable"><tr><th>Питання</th><th>Коротко</th><th>+ деталь</th></tr>
        <tr><td><i>Do you usually answer work calls after 7 p.m.?</i></td><td><i>Yes, I do. / No, I don't.</i></td><td><i>I usually answer all calls after 7 p.m. / I usually turn off notifications in the evening.</i></td></tr>
        <tr><td><i>Are you learning anything new at work these days?</i></td><td><i>Yes, I am.</i></td><td><i>I'm learning how to use AI at work.</i></td></tr>
        <tr><td><i>Do you enjoy giving presents more than getting them?</i></td><td><i>Yes, I do.</i></td><td><i>I feel more satisfaction when I give someone a present.</i></td></tr>
        <tr><td><i>Is your team working on any big projects right now?</i></td><td><i>Yes, it is. / Yes, we are.</i></td><td><i>We're working on a new project.</i></td></tr></table>
      <p class="hint">Про свою команду можна відповісти двома способами: <i>Yes, it is</i> (team — одна команда) або <i>Yes, we are</i> (ви — її частина). Приклад із домашнього — саме <i>Yes, we are</i>.</p>
      <p class="hint"><b>option, а не variant.</b> Ви сказали, що вправи з двома варіантами легші. Варіант, який обирають, — an option: <i>There are only two options to choose from.</i> Variant — це різновид чогось.</p>` },
    { title: "Usually vs now: ваші речення", html: `
      <p class="hint"><b>На дошці:</b> Make two sentences about yourself for each idea: what you usually do, and what is different now.<br>
        Example: I <b>usually</b> work from home, but <b>this week</b> I'm not working there.</p>
      <table class="mtable"><tr><th>Ідея</th><th>Ваше речення (з дошки)</th><th>Правило → Simple</th><th>Зараз → Continuous</th></tr>
        <tr><td>wake up early</td><td><i>As a rule, I wake up early, but this week I'm trying to sleep more.</i></td><td>I <b>wake up</b></td><td>I<b>'m trying</b></td></tr>
        <tr><td>drink coffee</td><td><i>I don't usually drink coffee, but this week I'm changing this behaviour.</i></td><td>I <b>don't</b> usually <b>drink</b></td><td>I<b>'m changing</b></td></tr>
        <tr><td>do sport</td><td><i>This month I am not doing sports, but usually I play football two times a week.</i></td><td>I <b>play</b></td><td>I <b>am not doing</b></td></tr>
        <tr><td>read</td><td><i>At this moment, I am not reading anything, but in general I like to read a book.</i></td><td>I <b>like</b></td><td>I <b>am not reading</b></td></tr>
        <tr><td>read <small>(варіант викладачки)</small></td><td><i>At this moment, I am not reading anything, and in general I don't like reading a lot.</i></td><td>I <b>don't like</b></td><td>I <b>am not reading</b></td></tr></table>
      <p class="hint"><b>Ваше питання: чи можна почати з Continuous?</b> Так: <i>This month I'm not doing any sport, but usually I play football.</i> Порядок вільний, головне — щоб кожна частина мала свій час.</p>
      <p class="hint"><b>but чи and?</b> But — контраст: зараз не читаю, <i>but</i> загалом люблю. And — те саме в обох частинах: зараз не читаю, <i>and</i> загалом теж не дуже люблю.</p>
      <p class="hint"><b>like + -ing — це не Continuous.</b> <i>I don't like reading, I enjoy giving presents, she loves cooking</i> — перед -ing немає am / is / are. Це Present Simple, а reading — «читання».</p>
      <p class="hint"><b>Звучить природніше:</b> two times a week → <i>twice a week</i>; про каву — <i>I'm changing this habit</i> (habit — звичка, behaviour — поведінка); <i>I like reading books</i>. <i>Do sport</i> — британський варіант, <i>do sports</i> — американський, правильні обидва.</p>
      <p class="hint">Порядок <i>don't usually</i> (а не <i>usually don't</i>) — з уроку 18: так речення й записано на дошці.</p>
      <p><b>Дві останні ідеї — домашнє:</b> <i>learn something new · work late</i></p>
      <p>Почніть так: <i>I don't usually…, but these days I'm…</i> / <i>As a rule, I…, but this week I'm…</i></p>
      <details><summary>Приклади відповідей</summary>
        <ul>
          <li><i>As a rule, I learn new things from videos, but this month I'm taking a course.</i></li>
          <li><i>I don't usually work late, but this week I'm working late because of a deadline.</i></li></ul></details>` },
    { title: "man чи men, bad чи bed: одна літера — інше слово", html: `
      <p>Розмова про футбол і друзів, у яких з'явилися діти, привела до неправильної множини — і до слів, які легко сплутати на слух.</p>
      <table class="mtable"><tr><th>Один</th><th>Багато</th><th>Як звучить</th></tr>
        <tr><td>a <b>man</b></td><td><b>men</b></td><td>/mæn/ → /men/: широке «а-е» → коротке «е»</td></tr>
        <tr><td>a <b>woman</b></td><td><b>women</b></td><td>/ˈwʊmən/ → /ˈwɪmɪn/: приблизно «ву́мен» → «ви́мин»</td></tr>
        <tr><td>a <b>child</b></td><td><b>children</b></td><td>/tʃaɪld/ → /ˈtʃɪldrən/: «чайлд» → «чи́лдрен»</td></tr>
        <tr><td>a <b>mouse</b></td><td><b>mice</b></td><td>/maʊs/ → /maɪs/</td></tr>
        <tr><td>a <b>person</b></td><td><b>people</b></td><td>інше слово</td></tr></table>
      <div class="pair"><div><div class="tag">Ви сказали</div>"I often choose wrong, because women and woman for me it's like the same."</div>
      <div><div class="tag">Підказка</div>На письмі змінюється друга частина (wom<b>a</b>n → wom<b>e</b>n), а чути різницю на початку: <b>wu</b>-men → <b>wi</b>-min. Лайфхак викладачки для літер: одна жінка — a, перша літера алфавіту; багато жінок — e.</div></div>
      <p class="hint">Після неправильної множини — are / were, без додаткового -s: <i>These women are…</i>, а не <s>womans</s>, <s>childs</s>, <s>childrens</s>. І несподіванка: <b>more than one child</b> — після one однина, хоча дітей кілька. Але <i>two children, many children</i>.</p>
      <p><b>Лайфхаки: a чи e</b></p>
      <table class="mtable"><tr><th>a /æ/</th><th>e /e/</th><th>Як запам'ятати</th></tr>
        <tr><td><b>bad</b> — поганий</td><td><b>bed</b> — ліжко</td><td>літера e схожа на людину (або кота), яка скрутилася калачиком і спить</td></tr>
        <tr><td><b>pan</b> — пательня</td><td><b>pen</b> — ручка</td><td>a — кругла, як пательня з млинцем (pancake); e — закарлючка, яку пишуть ручкою</td></tr>
        <tr><td><b>man</b> — чоловік</td><td><b>men</b> — чоловіки</td><td>a — один, перша літера алфавіту</td></tr></table>
      <p class="hint">Для /æ/ рот відкриваємо широко, для /e/ — вузько й коротко. Ви слушно сказали: у розмові допомагає ціле речення. <i>The kids are in bed</i> — точно не «погані».</p>
      <p><b>Прочитайте вголос:</b></p>
      <ul>
        <li><i>There's a man in the office. — There are ten men in the office.</i></li>
        <li><i>The woman is waiting. — The women are waiting.</i></li>
        <li><i>It's a very bad bed.</i></li>
        <li><i>The pen is next to the pan.</i></li></ul>` },
    { title: "Розмова: читання, увага й настрій", html: `
      <p><b>Питання викладачки:</b> <i>Are you an avid reader, or do you usually find very little time to read?</i></p>
      <p><b>Корисні фрази</b> — виправлені версії того, що прозвучало:</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th></tr>
        <tr><td><i>I'm not <mark>an avid reader</mark>.</i></td><td>Я не завзятий читач. <small>a bookworm — книжковий хробак, той, хто весь час читає</small></td></tr>
        <tr><td><i>I understand information better when I see it.</i></td><td>Я краще розумію інформацію, коли бачу її.</td></tr>
        <tr><td><i>One or two books <mark>a year</mark> is a good result for me.</i></td><td>Одна-дві книжки на рік — для мене гарний результат.</td></tr>
        <tr><td><i>I can read a book <mark>in a day</mark> if I want to.</i></td><td>Можу прочитати книжку за день, якщо захочу.</td></tr>
        <tr><td><i>I can't <mark>make myself do</mark> it.</i></td><td>Не можу себе змусити. <small>(з чату: make someone do something — змушувати)</small></td></tr>
        <tr><td><i>It <mark>feels unnatural</mark>.</i></td><td>Це здається неприродним.</td></tr>
        <tr><td><i>Social media <mark>steals our time and attention</mark>.</i></td><td>Соцмережі крадуть наш час і увагу. <small>(з чату: attention — увага)</small></td></tr>
        <tr><td><i>It depends on your <mark>mood</mark>.</i></td><td>Залежить від настрою.</td></tr>
        <tr><td><i>It also depends on the <mark>pace of life</mark>.</i></td><td>Це залежить ще й від ритму життя.</td></tr>
        <tr><td><i><mark>In general</mark>, I don't like reading, but one book a year is easy for me.</i></td><td>Загалом я не люблю читати, але одна книжка на рік — це легко.</td></tr>
        <tr><td><i>I'd rather play a game than read a book.</i></td><td>Я радше пограю, ніж почитаю. <small>(викладачка: I prefer playing new games rather than reading)</small></td></tr>
        <tr><td><i>You need a <mark>balance</mark>.</i></td><td>Потрібен баланс.</td></tr></table>
      <p class="hint"><b>make someone do something</b> — після людини дієслово <b>без to</b>: <i>make me laugh, make him wait, make myself read</i>. Українською «змусити прочитати», тому хочеться to: <s>make myself to read</s>.</p>
      <p class="hint"><b>attention:</b> <i>pay attention <b>to</b></i> — звертати увагу на…, <i>steal / grab attention</i> — привертати, «красти» увагу. Steal — теперішній час, <i>stole</i> — минулий.</p>
      <p class="hint"><b>mood:</b> <i>I'm in a good mood</i> — у доброму настрої; <i>I'm not in the mood <b>for</b> reading</i> — немає настрою читати.</p>
      <p class="hint"><b>a detective</b> — це людина. Книжка — <i>a detective story</i> або <i>a crime novel</i>.</p>` },
    { title: "Choose the first word: домашнє", html: `
      <p>Наступний крок — питання. На уроці до них не дійшли: на дошці вже були таблиця й дві вправи, а викладачка позначила <b>Choose the first word</b> як домашнє. Усну практику питань ви робитимете на наступному занятті.</p>
      <p>Повний порядок слів у питаннях — уроки 8 і 9, питання в Continuous — урок 17. А тут — коротший шлях: та сама схема з двох питань підказує перше слово. Дивіться, <b>що стоїть після підмета</b>.</p>
      <p><b>How to make questions?</b></p>
      <table class="mtable"><tr><th>Sentence</th><th>Question</th><th>Після підмета</th></tr>
        <tr><td>You <b>are</b> <i>tired</i>.</td><td><b>Are</b> you <i>tired</i>?</td><td>прикметник, місце → Am / Is / Are</td></tr>
        <tr><td>You <b>are</b> work<b>ing</b>.</td><td><b>Are</b> you work<b>ing</b>?</td><td>V-ing → Am / Is / Are</td></tr>
        <tr><td>You work.</td><td><b>Do</b> you work?</td><td>дієслово без -ing → Do</td></tr>
        <tr><td>She work<b>s</b>.</td><td>Do<b>es</b> she work?</td><td>те саме, he / she / it → Does (а -s зникає)</td></tr></table>
      <h3 style="margin-top:18px">Choose the first word</h3>
      <p><b>Complete the questions with Am, Is, Are, Do or Does.</b></p>
      <ol>
        <li>… you like your job?</li>
        <li>… your team working on a new project?</li>
        <li>… your wife work on Saturdays?</li>
        <li>… you tired today?</li>
        <li>… it raining now?</li>
        <li>… your colleagues usually answer fast?</li>
        <li>… your manager in the office today?</li>
        <li>… I speaking too fast?</li></ol>
      <details><summary>Спершу зробіть самі, потім перевірте</summary>
        <ol>
          <li><mark>Do</mark> <small>(like — дієслово)</small></li>
          <li><mark>Is</mark> <small>(working; team = it)</small></li>
          <li><mark>Does</mark> <small>(work; wife = she)</small></li>
          <li><mark>Are</mark> <small>(tired — прикметник)</small></li>
          <li><mark>Is</mark> <small>(raining)</small></li>
          <li><mark>Do</mark> <small>(answer; colleagues = they)</small></li>
          <li><mark>Is</mark> <small>(in the office — місце)</small></li>
          <li><mark>Am</mark> <small>(speaking; I)</small></li></ol></details>
      <h3 style="margin-top:18px">Fix the questions</h3>
      <p class="hint">Ця вправа теж була на дошці, але її ні робили, ні задавали. Спробуйте, якщо хочете підготуватися до наступного заняття.</p>
      <ol>
        <li>What you are doing?</li>
        <li>Does she works here?</li>
        <li>Do you working from home this week?</li>
        <li>Where your colleagues are going?</li>
        <li>Are you like coffee?</li>
        <li>Is you studying English these days?</li>
        <li>What are you seeing?</li>
        <li>When the lesson does finish?</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li>What <mark>are you</mark> doing? <small>are перед підметом</small></li>
          <li>Does she <mark>work</mark> here? <small>-s уже в does</small></li>
          <li><mark>Are</mark> you working from home this week? <small>є -ing → Are</small></li>
          <li>Where <mark>are your colleagues</mark> going? <small>are перед підметом</small></li>
          <li><mark>Do</mark> you like coffee? <small>like — дієслово</small></li>
          <li><mark>Are</mark> you studying English these days? <small>you → are</small></li>
          <li>What <mark>do you see</mark>? <small>see «бачити» — стан, без -ing (урок 17)</small></li>
          <li>When <mark>does the lesson</mark> finish? <small>does перед підметом</small></li></ol></details>` },
    { title: "Ваші помилки з уроку", html: `
      <h3 style="margin-top:4px">Виправили на уроці</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>at this time… he is working</s></td><td>As a rule, he <mark>works</mark> at this time.</td><td>at this time — «о цій годині»; as a rule → правило</td></tr>
        <tr><td><s>She finishing the project at the end of the month.</s></td><td>She <mark>is finishing</mark> the project at the end of the month.</td><td>речення здалося правильним, але -ing без is не буває</td></tr>
        <tr><td><s>лише Yes, I do / No, I don't</s></td><td>Yes, <mark>I</mark> do. / Yes, <mark>we</mark> do. No, I don't. / No, we don't.</td><td>you — один або багато</td></tr>
        <tr><td><s>I try never skip a call from work</s></td><td>I <mark>try never to skip</mark> a call from work. / I try not to miss any work calls.</td><td>try + to; пропустити дзвінок природніше — miss a call</td></tr>
        <tr><td><s>because I have more satisfying after I give some presents to someone</s></td><td>because I <mark>feel more satisfaction when</mark> I give someone a present</td><td>satisfaction — іменник; feel satisfaction; when — коли</td></tr>
        <tr><td><s>but this week I try to sleep more</s></td><td>but this week I<mark>'m trying</mark> to sleep more</td><td>this week → Continuous; виправились самі</td></tr>
        <tr><td><s>I usually don't drink coffee</s></td><td>I <mark>don't usually</mark> drink coffee.</td><td>порядок для заперечень — урок 18</td></tr>
        <tr><td><s>they have child… more than one children</s></td><td>they have <mark>children</mark> · more than one <mark>child</mark></td><td>одна дитина — child, багато — children; після more than one — однина</td></tr>
        <tr><td><s>Usually I don't like to read something</s></td><td>I <mark>don't really like reading</mark>.</td><td>like — стан: це так завжди, usually зайве; something у запереченні не потрібне</td></tr>
        <tr><td><s>it depends from your…</s></td><td>It <mark>depends on</mark> your <mark>mood</mark>.</td><td>depend — тільки з on; настрій — mood</td></tr></table>
      <h3 style="margin-top:18px">З розмови — виправляємо тут</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>15 minutes previously… before the lesson I have 15 minutes</s></td><td>I did it <mark>fifteen minutes before</mark> the lesson.</td><td>before + іменник; previously — «раніше», стоїть саме по собі; минуле → did</td></tr>
        <tr><td><s>he has now a big coach, before he has a small bed</s></td><td><mark>Now he has</mark> a big couch. Before, he <mark>had</mark> a small bed.</td><td>про минуле — had; now — на початку або в кінці</td></tr>
        <tr><td><s>a very big place for sleep</s></td><td>a very big place <mark>to sleep</mark></td><td>місце, щоб спати → to + дієслово</td></tr>
        <tr><td><s>we need to finish last exercise</s></td><td>We need to finish <mark>the</mark> last exercise.</td><td>last, first, next (у списку) — з the</td></tr>
        <tr><td><s>it's about repeated · it's like repeated action</s></td><td>It's <mark>a repeated action</mark>.</td><td>потрібні a та іменник: action — злічуване</td></tr>
        <tr><td><s>can we see results of homework</s></td><td>Can we see <mark>the</mark> results of <mark>my</mark> homework?</td><td>результати конкретної роботи → the; my homework</td></tr>
        <tr><td><s>I write this answer after I choose "is correct"</s></td><td>I <mark>wrote</mark> this answer after I <mark>chose</mark> "correct".</td><td>про минуле — wrote, chose</td></tr>
        <tr><td><s>how I need to understand this question… it's about me, not about we</s></td><td>How <mark>do I know</mark> who the question is for?.. It's about me, not about <mark>us</mark>.</td><td>у питанні — do перед I; після прийменника — us, а не we</td></tr>
        <tr><td><s>we working now about advertisement</s></td><td>We<mark>'re</mark> working <mark>on an ad</mark> now.</td><td>-ing — з are; work on — працювати над; an ad — реклама, рекламний ролик</td></tr>
        <tr><td><s>for me it's easily because I have only two choose from two variants</s></td><td>It's <mark>easy</mark> for me because I only have two <mark>options to choose from</mark>.</td><td>після be — прикметник easy; варіант на вибір — option</td></tr>
        <tr><td><s>if I have more variants, it's more hard</s></td><td>If there are more options, it's <mark>harder</mark>.</td><td>hard → harder, без more</td></tr>
        <tr><td><s>sometimes I buy latte… coffee is not a main reason to wake up</s></td><td>Sometimes I buy <mark>a</mark> latte… but coffee <mark>isn't what wakes me up</mark>.</td><td>одна порція — a latte, a coffee; reason to wake up — «причина прокидатися», а ви мали на увазі «будить»</td></tr>
        <tr><td><s>as you have more years, you have less people that can play football or doing some other stuff</s></td><td><mark>As you get older</mark>, you have <mark>fewer</mark> people who can play football or <mark>do</mark> other things.</td><td>старшати — get older; people злічуване → fewer; can play… or do</td></tr>
        <tr><td><s>I often choose wrong, because women and woman for me it's like the same</s></td><td>I often choose <mark>the wrong one</mark>: for me, "woman" and "women" <mark>sound the same</mark>.</td><td>the wrong one — «не те»; sound the same — звучать однаково</td></tr>
        <tr><td><s>it's hard question, we need to see whole sentence</s></td><td>It's <mark>a</mark> hard question. We need to see <mark>the</mark> whole sentence.</td><td>a + прикметник + іменник; the whole sentence</td></tr>
        <tr><td><s>I have a photo about this. I sent to you</s></td><td>I have a photo <mark>of</mark> this. I sent <mark>it</mark> to you.</td><td>a photo of; після sent потрібне it</td></tr>
        <tr><td><s>my brain… he works much better when I see something</s></td><td>My brain… <mark>it</mark> works much better when I see something.</td><td>речі й частини тіла — it, не he</td></tr>
        <tr><td><s>one book at the day · one book at year it's easy for me</s></td><td>one book <mark>in a day</mark> · One book <mark>a year is</mark> easy for me.</td><td>за день — in a day; на рік — a year; другий підмет it не потрібен</td></tr>
        <tr><td><s>it feels like unnatural</s></td><td>It <mark>feels unnatural</mark>.</td><td>feel + прикметник — без like</td></tr>
        <tr><td><s>previously we don't have Instagram, TikTok</s></td><td>Before, we <mark>didn't have</mark> Instagram or TikTok.</td><td>про минуле — didn't have; у запереченні — or</td></tr>
        <tr><td><s>this all social network that stole our time · games also stole your attention</s></td><td><mark>All these</mark> social networks <mark>steal</mark> our time. Games also <mark>steal</mark> your attention.</td><td>all these + множина; про «зараз і взагалі» — steal, stole — минуле</td></tr>
        <tr><td><s>smaller cities that life don't go so fast</s></td><td>smaller <mark>towns where</mark> life <mark>doesn't</mark> go so fast</td><td>місце → where; life = it → doesn't; маленьке місто — town</td></tr>
        <tr><td><s>but you write in Ukrainian</s></td><td>But you<mark>'re writing</mark> in Ukrainian!</td><td>просто зараз → Continuous — тема уроку в живій розмові</td></tr></table>
      <p><b>Що вже виходить:</b></p>
      <ul>
        <li><i>He works at this time as a rule.</i> · <i>He is working right now.</i> ✓</li>
        <li><i>She doesn't work. She isn't working.</i> ✓ · <i>Does he work?</i> ✓ <small>виправили без підказки</small></li>
        <li>"He's tired — it's about state, so we don't have verb" ✓ <small>точно</small></li>
        <li><i>My kids aren't sleeping. He isn't wearing… Our office isn't closing.</i> ✓ · <i>…doesn't close</i> ✓ <small>самі перейшли на Simple</small></li>
        <li><i>She is finishing the project. My colleagues are working on the new release right now.</i> ✓</li>
        <li><i>Yes, I am. I'm learning how to use artificial intelligence at work.</i> ✓ <small>коротка відповідь + деталь</small></li>
        <li><i>I enjoy giving presents more than getting them.</i> ✓ <small>enjoy + -ing</small></li>
        <li><i>As a rule, I wake up early.</i> ✓ <small>викладачка: "I really love how you used as a rule here"</small></li>
        <li><i>This month I am not doing sports, but usually I play football two times a week.</i> ✓ <small>викладачка: "it's perfect"</small></li>
        <li><i>It also depends on your rhythm of life.</i> ✓ <small>уже з on</small></li>
        <li><i>At this moment I am not reading.</i> ✓</li></ul>` },
    { title: "Speak out", html: `
      <p>Відповідайте вголос, 30–60 секунд на питання: спершу коротка відповідь, потім деталь у тому самому часі. Перед реченням — два питання: чи є дія? правило чи процес?</p>
      <table class="mtable"><tr><th>Питання</th><th>Приклад відповіді</th></tr>
        <tr><td>1. What do you do? And what are you doing right now?</td><td><i>I'm an engineer. I work for a small company. Right now, I'm having an English lesson.</i></td></tr>
        <tr><td>2. What do you usually do at this time on weekdays? What are you doing at the moment?</td><td><i>As a rule, I work at this time. At the moment, I'm practising my English.</i></td></tr>
        <tr><td>3. Do you usually wake up early? Is this week different?</td><td><i>Yes, I do. As a rule, I wake up early, but this week I'm trying to sleep more.</i></td></tr>
        <tr><td>4. Do you drink a lot of coffee?</td><td><i>No, I don't. I sometimes buy a latte, but coffee isn't what wakes me up.</i></td></tr>
        <tr><td>5. Do you do any sport? Are you doing any sport this month?</td><td><i>Usually I play football twice a week, but this month I'm not doing any sport.</i></td></tr>
        <tr><td>6. Do you and your friends often meet?</td><td><i>Yes, we do, but not every week. As you get older, you have fewer friends who can play football: many of them have children.</i></td></tr>
        <tr><td>7. Are you learning anything new these days?</td><td><i>Yes, I am. I'm learning how to use AI at work.</i></td></tr>
        <tr><td>8. Are you an avid reader?</td><td><i>No, I'm not. In general, I don't like reading. One or two books a year is a good result for me, and at the moment I'm not reading anything.</i></td></tr>
        <tr><td>9. What steals your attention these days? What can't you make yourself do?</td><td><i>Social media steals my time and attention. I can't make myself read before bed — I pick up my phone instead.</i></td></tr>
        <tr><td>10. Is your office closing for the holidays this year? Does it usually close?</td><td><i>It usually closes for a few days, but this year it isn't closing because we have a lot of work.</i></td></tr></table>
      <p class="hint">Do / Does → <i>Yes, I do / Yes, we do</i>; Are / Is → <i>Yes, I am / Yes, we are / Yes, it is</i>. Якщо питають вас разом із кимось — we.</p>` },
    { title: "Домашнє завдання", html: `
      <ul>
        <li>Завершіть <b>Usually vs now</b>: ще два речення з двома часами — про <i>learn something new</i> і <i>work late</i> (розділ «Usually vs now»).</li>
        <li>Почніть або хоча б спробуйте <b>Choose the first word</b> (розділ вище). На наступному занятті практикуватимете питання вголос.</li></ul>
      <p><b>Ще для практики:</b></p>
      <ul>
        <li><b>Схема напам'ять:</b> намалюйте її самі, без підказки, і додайте по 3 свої речення в кожну колонку: am / is / are, Simple, Continuous.</li>
        <li><b>«Не…» двома способами:</b> 4 пари про себе, як <i>I'm not driving today. / I don't drive.</i> — лише зараз і завжди.</li>
        <li><b>5 питань з What do you do… / What are you doing…</b> з різними маркерами (at weekends, at the weekend, right now, on Mondays, on Monday) — і відповіді.</li>
        <li><b>На слух і вголос:</b> запишіть себе на телефон: <i>man — men, woman — women, bad — bed, pan — pen</i>. Прослухайте за годину: чи чути різницю?</li>
        <li><b>Fix the questions</b> (з дошки, необов'язково) і вголос — питання з розділу <b>Speak out</b>.</li></ul>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Запис заняття 18 грудня: дошка викладачки — Warm-up, схема з двох питань, What's the difference, виправлені речення, ваші речення Usually vs now і вправи на питання, до яких на уроці не дійшли (Choose the first word — домашнє).</p><details><summary>Показати слайди уроку</summary><div class="source-images">${[[48, "Warm-up: вікторина й at this time ≠ at the moment"], [49, "Two questions help you choose the tense: чи є дія, правило чи процес"], [50, "What's the difference: чотири пари речень"], [51, "Correct the mistakes: виправлені речення"], [52, "Usually vs now: ваші речення; дві останні ідеї — домашнє"], [53, "Питання: Choose the first word — домашнє, решту на уроці не робили"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Дошка заняття 18 грудня: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: PRESENTCONT6_V1
});
