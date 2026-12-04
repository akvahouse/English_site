// Урок 15 на сайті (запис заняття 27.11.2026, «16 lesson»): Present Continuous — Present Simple чи Continuous, 4 випадки,
// маркери часу, S + am/is/are + V-ing; повторення relative clauses з домашнього (whose / who's, where / that, which не для людей), помилки з уроку.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.presentcont).
const PRESENTCONT_V1 = /*V1_START*/[
  M("The Earth ___ around the Sun.", ["goes", "is going", "go", "going"], 0,
    "Це факт про світ, який не змінюється, тому Present Simple: the Earth (= it) goes.",
    "Present Continuous — для тимчасового, а факт не закінчиться ніколи. Вас зрозуміють, але прозвучить дивно — саме про це питали на уроці.",
    "The Earth — це it (одна річ), тому в Present Simple потрібне -s: goes.",
    "Форма з -ing без is не працює як дієслово, а для факту -ing узагалі не потрібне."),
  M("Як правильно сказати про звичку?", ["I'm doing sports twice a week.", "I do sports twice a week.", "I am do sports twice a week.", "I does sports twice a week."], 1,
    "Twice a week — повторювана дія, звичка. Для звичок і розпорядку — Present Simple: I do sports twice a week.",
    "Continuous — для тимчасового або того, що відбувається зараз. Twice a week — звичка, тому I do. Це речення з дошки, яке треба було виправити.",
    "Am і do разом не вживаються: або I do (звичка), або I am doing (зараз).",
    "З I дієслово без -s: I do. Does — лише для he / she / it."),
  F("I ___ (work) on the final report now.", ["am working", "'m working"],
    "Now — маркер «прямо зараз», тому Present Continuous: I am working. Якщо є -ing, обов'язково є am / is / are.",
    "Тут потрібне am working: now показує дію прямо зараз, а з I вживаємо am."),
  M("My neighbours ___ making a lot of noise right now.", ["am", "is", "are", "be"], 2,
    "Neighbours — множина (they), тому are: my neighbours are making…",
    "Am — тільки з I.",
    "Is — для однієї людини чи речі (my neighbour is…). Neighbours — їх багато, тому are. На уроці було «neighbours is».",
    "Be — початкова форма; у реченні потрібна форма am / is / are."),
  SO("Маркер часу: Present Simple чи Present Continuous?", ["Present Simple (звичка, правило)", "Present Continuous (зараз, тимчасово)"],
    [["twice a week", 0],
     ["every Monday", 0],
     ["usually", 0],
     ["often", 0],
     ["right now", 1],
     ["at the moment", 1],
     ["these days", 1],
     ["this month", 1]],
    "Usually, often, every Monday, twice a week — повторювані дії, звички й правила, тому Present Simple. Right now, at the moment — прямо зараз, these days, this month — обмежений період, тому Present Continuous."),
  MA("З'єднайте речення з випадком Present Continuous:",
    [["⏱️", "Look! It is snowing outside.", "дія прямо зараз"], ["📅", "We are finishing three projects this month.", "цей період життя («час навколо зараз»)"], ["📈", "The prices are getting higher and higher.", "ситуація, що змінюється"], ["🎟️", "On Friday evening we are having our end-of-year party.", "точний план на майбутнє (усе вже домовлено)"]],
    "Look! — зараз; this month — обмежений період; higher and higher — зміна; on Friday evening + усе організовано — домовлений план на майбутнє."),
  M("I met a tourist ___ passport was lost.", ["who's", "whose", "which", "where"], 1,
    "Чий паспорт? — whose. Після whose іменник: whose passport.",
    "Who's = who is: «a tourist who is passport was lost» — нісенітниця. Саме ця помилка була в домашньому.",
    "Which — для речей, а турист — людина.",
    "Where — для місця, а тут ідеться про належність (чий паспорт)."),
  M("Barcelona is a city ___ is on my travel list.", ["where", "that", "who", "whose"], 1,
    "Місто тут — сам об'єкт (це місто є в моєму списку), тому that (або which).",
    "Where — для місця, де щось відбувається, і після нього йде новий підмет + дія: a city where people have carnivals. Тут після пропуску одразу is, тобто саме місто «є в списку».",
    "Who — для людей, а Барселона — місто.",
    "Whose — належність, і після нього потрібен іменник: whose streets…"),
  O("This is the last hotel where my parents stayed last summer",
    "Формула: This is + іменник (the last hotel) + where + підмет і дія (my parents stayed) + час у кінці (last summer)."),
  G("Вставте слово (одне зайве):",
    ["who", "whose", "where", "which", "when"],
    ["Anna is the colleague ___ usually works late.",
     "The client ___ brief was very short called again.",
     "This is the office ___ I work every day.",
     "It's an apartment ___ I bought last year."],
    ["who", "whose", "where", "which"],
    "Who — людина, яка сама щось робить (which для людей ніколи не вживаємо); whose + іменник — чий бриф; where — місце, де відбувається дія (I work); which — сам об'єкт, який я купив. When зайве: у цих реченнях немає часу."),
  M("Оберіть правильне речення:", ["I am a man whose dog always barking.", "I am a man whose dog always barks.", "I am a man whose dog barks always.", "I am a man who's dog always barks."], 1,
    "Always — маркер звички, тому Present Simple без -ing; always стоїть перед дієсловом: always barks.",
    "Після always не потрібне -ing: always — це Present Simple (dog = it → barks). Це питання з уроку: «always barking?».",
    "Always ставимо перед основним дієсловом: always barks, а не barks always.",
    "Who's = who is. Для належності (чий собака?) — whose."),
  M("Де правильно стоять коми?", ["Oleg who is our producer works late.", "Oleg, who is our producer, works late.", "Oleg, who is our producer works late."], 1,
    "Who is our producer — додаткова інформація: речення «Oleg works late» працює й без неї. Таку вставку беремо в коми з обох боків.",
    "Без ком не можна: ми вже знаємо, хто такий Олег, тому вставка — додаткова інформація.",
    "Вставку закриваємо комою з обох боків: Oleg, who is our producer, works late."),
  HP("The days are getting shorter and shorter.",
    [["🌇 ⏳ 🌃", "дні коротшають"], ["☀️ 🏖️ 😎", "довгий літній день"], ["🌙 😴 🛏️", "ніч, усі сплять"]], 0,
    "Shorter and shorter — дні стають дедалі коротшими. Це ситуація, що змінюється, тому Present Continuous.",
    "Літній день — довгий, а в реченні дні коротшають (getting shorter).",
    "У реченні нічого немає про сон: мова про те, що дні стають коротшими."),
  SG("☕ 👨‍💻 ⏰", "I ___ tea right now.", ["drink", "drinks", "am drinking"], 2,
    "Right now — дія прямо зараз, тому Present Continuous: I am drinking tea right now.",
    "I drink — Present Simple, для звички: I usually drink tea before I go to bed. А right now — тільки Continuous.",
    "З I дієслово ніколи не має -s. На уроці було «I drinks tea right now» → I am drinking."),
  VS("🎄 🎁 🛍️ 👥",
    ["My colleagues usually buy gifts in December.", "My colleagues are usually buying gifts in December.", "My colleagues usually buys gifts in December."], 0,
    "Usually — маркер звички, тому Present Simple; colleagues — множина (they), тому buy без -s.",
    "Usually показує звичку, тому -ing і are не потрібні. Це речення з дошки, яке треба було виправити.",
    "Colleagues — множина (they), тому без -s: buy.")
]/*V1_END*/;

LESSONS.push({
  id: "presentcont",
  title: "Present Continuous",
  short: "Present Continuous",
  subtitle: "Заняття 27 листопада · Present Continuous + повторення relative clauses",
  summary: "Present Simple чи Present Continuous, 4 випадки Present Continuous, маркери часу, am / is / are + V-ing; повторення: whose чи who's, where чи that, which не для людей.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li><b>Present Simple</b> — факти, звички, розпорядок, обов'язки: <i>Eugen <mark>lives</mark> in Ukraine. The Earth <mark>goes</mark> around the Sun.</i> <b>Present Continuous</b> — тимчасове: зараз або «час навколо зараз»: <i>Kate <mark>is living</mark> in Albania.</i></li>
        <li>4 випадки Present Continuous: <b>прямо зараз</b>, <b>цей період життя</b>, <b>ситуація, що змінюється</b>, <b>точний план на майбутнє</b>.</li>
        <li>Структура: <b>S + am / is / are + V-ing</b>. Am — лише з I; is — he, she, it, одна людина чи річ; are — you, we, they і множина (neighbours, parents, people). Be ніколи не губимо: <i>I <mark>am</mark> working</i> <s>I working</s>.</li>
        <li>Маркери Continuous: <i>right now, now, at the moment, Look!, these days, this week / month / year</i>; для плану — <i>on Friday evening, next week, after New Year</i>. Маркери Simple: <i>usually, always, often, every Monday, twice a week</i>.</li>
        <li>Повторення: <b>whose</b> (чий) ≠ <b>who's</b> (who is); <b>where</b> — місце, де щось відбувається, <b>that / which</b> — сам об'єкт; <b>which</b> ніколи не про людей; час і місце — в кінці речення.</li></ul>` },
    { title: "Повторення з домашнього: relative clauses", html: `
      <p>Результат тесту з домашнього — <b>75%</b>. Розібрали місця, де були сумніви:</p>
      <table class="mtable"><tr><th>Тема</th><th>Правило</th><th>Приклади з уроку</th></tr>
        <tr><td><b>who's чи whose</b></td><td>who's = who is; whose = чий (належність), після нього — іменник</td><td><i>I met a tourist <mark>whose</mark> passport was lost.</i> <s>who's passport</s> · <i>Whose apartment is it? — It's mine. / It's Kate's.</i> · <i>Who's (= who is) the owner? — Mike is the owner.</i></td></tr>
        <tr><td><b>where чи that / which</b></td><td>where — місце, <b>де щось відбувається</b> (після where — підмет і дія); that / which — сам об'єкт або пункт призначення</td><td><i>an apartment <mark>where</mark> I live</i> · <i>an apartment <mark>that</mark> I bought</i> · <i>Barcelona is a city <mark>where</mark> people have carnivals.</i> · <i>Barcelona is a city <mark>that</mark> is on my travel list / <mark>that</mark> I will go to.</i></td></tr>
        <tr><td><b>which — не для людей</b></td><td>про людину кажемо who / that або whose + іменник</td><td><i>Anna is the colleague <mark>who</mark> usually works late.</i> · <i>Anna is the colleague <mark>that</mark> works perfectly.</i> · <i>Anna is the colleague <mark>whose PC</mark> is the most powerful.</i> <s>Anna is the colleague which…</s></td></tr>
        <tr><td><b>whose + іменник</b></td><td>після whose — іменник і щось саме про нього. Цей іменник належить тому, хто стоїть перед whose</td><td><i>I'm a girl <mark>whose job</mark> is to teach English.</i> · <i>The client <mark>whose brief</mark> was very short called again.</i> <s>the brief whose client…</s></td></tr>
        <tr><td><b>always, usually, sometimes</b></td><td>слово частотності стоїть перед основним дієсловом; це Present Simple, без -ing</td><td><i>I am a man whose dog <mark>always barks</mark>.</i> <s>always barking</s> · <i>I <mark>always work</mark> on weekdays.</i> <s>I work always</s></td></tr>
        <tr><td><b>коми</b></td><td>додаткова інформація (речення працює й без неї) — у комах; важлива інформація (без неї незрозуміло, про кого мова) — без ком</td><td><i>Oleg<mark>, who is our producer,</mark> works late.</i> · <i>The colleague <mark>who sits next to me</mark> works late.</i></td></tr></table>
      <p><b>Формула для «This is…»:</b> This is + <b>іменник</b> + where + <b>підмет + дія</b> + <b>час / місце в кінці</b>.</p>
      <div class="pair"><div><div class="tag">Як прозвучало</div><s>This is my the last hotel where my parents stayed summer.</s></div>
      <div><div class="tag">Як правильно</div>This is <mark>the last hotel</mark> where <mark>my parents stayed</mark> <mark>last summer</mark>.</div></div>
      <p class="hint">Перед іменником — лише <b>одне</b> слово-визначник: <i>my phone</i> або <i>the phone</i>, але не <s>my the phone</s>. <i>This is my last hotel</i> граматично можливо, але звучить дивно — краще <i>the last hotel</i>. Про сезон кажемо <i>last summer</i> або <i>in summer</i>, і час ставимо в кінець.</p>
      <p class="hint"><b>Порада з уроку:</b> у вправах, де треба скласти речення з whose, пробуйте обидва іменники: <i>the brief whose client…</i> не складається, а <i>the client whose brief was very short called again</i> — так. А щоб не забувати порядок слів, тримайте в голові одне суперпросте речення-«якір» про себе: <i>I always work on weekdays.</i></p>` },
    { title: "Present Simple чи Present Continuous", html: `
      <div class="pair"><div><div class="tag">A) Present Simple</div>Eugen <mark>lives</mark> in Ukraine. <small>факт, постійна ситуація</small></div>
      <div><div class="tag">B) Present Continuous</div>Kate <mark>is living</mark> in Albania. <small>тимчасово: зараз, «час навколо зараз»; ситуація скоро зміниться</small></div></div>
      <table class="mtable"><tr><th></th><th>Коли</th><th>Приклади</th></tr>
        <tr><td><b>Present Simple</b></td><td>факти про світ і природу; повторювані дії: розпорядок, звички, обов'язки, правила</td><td><i>The Earth <mark>goes</mark> around the Sun.</i> <s>is spinning</s> · <i>I <mark>do</mark> sports twice a week.</i> · <i>We <mark>have</mark> a team meeting every Monday.</i> · <i>I usually <mark>drink</mark> tea before I go to bed.</i></td></tr>
        <tr><td><b>Present Continuous</b></td><td>тимчасове: те, що відбувається зараз або в цей період і колись закінчиться</td><td><i>I <mark>am having</mark> a lesson right now.</i> · <i>These days I <mark>am watching</mark> a cool TV series.</i> · <i>These days I <mark>am sleeping</mark> very little.</i></td></tr></table>
      <p><b>«Time around now»</b> — це не лише ця секунда, а й цей тиждень, місяць чи сезон: період життя, який зараз триває. <i>These days I'm watching a TV series</i> — не обов'язково в цю хвилину (зараз у мене урок), а цими тижнями.</p>
      <p class="hint">Continuous для факту — не страшна помилка: вас зрозуміють, але співрозмовник може задуматися, чому ви так кажете. Для фактів просто беремо Simple. А історичні факти — навіть якщо щось тривало дуже довго — лише в <b>Past Simple</b>.</p>` },
    { title: "4 випадки Present Continuous", html: `
      <table class="mtable"><tr><th>Випадок</th><th>Приклади з дошки</th></tr>
        <tr><td><b>1. Прямо зараз</b></td><td><i>I am writing a report <mark>right now</mark>.</i> · <i><mark>Look!</mark> It is snowing outside.</i> · <i>It is snowing <mark>right now</mark>.</i></td></tr>
        <tr><td><b>2. Цей період життя</b> («час навколо зараз»)</td><td><i>We are finishing three projects <mark>this month</mark>.</i> · <i>I am preparing the final presentation <mark>this week</mark>.</i> · <i>I am buying gifts for my family <mark>this week</mark>.</i> · <i>He is learning to cook <mark>this winter</mark>.</i></td></tr>
        <tr><td><b>3. Ситуація, що змінюється</b></td><td><i>The prices are getting <mark>higher and higher</mark> every day.</i> · <i>The deadline is getting <mark>closer</mark> every day.</i> · <i>The days are getting <mark>shorter and shorter</mark>.</i></td></tr>
        <tr><td><b>4. Точний план на майбутнє</b> (arrangement)</td><td><i><mark>On Friday evening</mark> we are having our end-of-year party.</i> · <i><mark>After New Year</mark> I am starting a new course.</i> · <i>My friends are coming to my place <mark>on Saturday</mark>.</i> · <i>She is going to Ukraine <mark>next week</mark>.</i></td></tr></table>
      <p class="hint"><b>Точний план</b> — усе вже домовлено: людей запрошено, квитки куплено, місце заброньовано. <i>She is going to Ukraine next week</i> — квиток є, валізу зібрано. <i>After New Year I'm starting a new course</i> — курс оплачено, місце заброньовано.</p>
      <p class="hint"><i>The deadline gets closer every day</i> — теж не помилка (це факт), але <i>is getting closer</i> передає емоцію: часу дедалі менше.</p>` },
    { title: "Time markers", html: `
      <table class="mtable"><tr><th>Маркер</th><th>Час і випадок</th><th>Приклад</th></tr>
        <tr><td><b>right now, now, at the moment, Look! / Listen!</b></td><td>Continuous — прямо зараз</td><td><i>At the moment Alena is preparing the presentation.</i></td></tr>
        <tr><td><b>these days, this week / month / year / season / winter</b></td><td>Continuous — обмежений період</td><td><i>You are working too much these days.</i></td></tr>
        <tr><td><b>on Friday evening, on Saturday, next week, after New Year</b></td><td>Continuous — домовлений план</td><td><i>My friends are coming to my place on Saturday.</i></td></tr>
        <tr><td><b>every day</b> + зміна (higher and higher, shorter and shorter)</td><td>Continuous — ситуація змінюється</td><td><i>The prices are getting higher and higher every day.</i></td></tr>
        <tr><td><b>usually, always, often, every Monday, twice a week</b></td><td>Simple — звичка, правило, розклад</td><td><i>My team always finishes work at 6.</i> · <i>My colleagues usually buy gifts in December.</i></td></tr></table>
      <p class="hint"><b>Every day</b> зазвичай означає звичку (Simple): <i>I walk my dog every day.</i> Але якщо щось щодня <b>змінюється</b>, беремо Continuous: <i>The prices are getting higher every day.</i></p>
      <p class="hint">Маркера немає взагалі? У Present Continuous це зазвичай означає «прямо зараз»: <i>Jenna is preparing the final presentation.</i></p>` },
    { title: "Структура S + am/is/are + V-ing", html: `
      <div class="pair"><div><div class="tag">Формула</div><b>S</b> + <b>am / is / are</b> + <b>V-ing</b></div>
      <div><div class="tag">Приклад</div>I <mark>am working</mark> on the final report now.</div></div>
      <table class="mtable"><tr><th></th><th>З ким</th><th>Приклад</th></tr>
        <tr><td><b>am</b></td><td>лише з I</td><td><i>I <mark>am</mark> buying gifts for my family this week.</i></td></tr>
        <tr><td><b>is</b></td><td>he, she, it; одна людина чи річ: my dog, my sister, my manager, my neighbour</td><td><i>My manager <mark>is</mark> planning a big party for the team.</i></td></tr>
        <tr><td><b>are</b></td><td>you, we, they; множина: neighbours, parents, my friends, the prices</td><td><i>My friends <mark>are</mark> coming to my place on Saturday.</i> <s>parents is</s> <s>neighbours is</s></td></tr></table>
      <p><b>Неправильна множина:</b> <i>men, women, people, children</i> — це вже множина, тому <b>are</b>: <i>The children are playing outside.</i> <i>Sheep, fish</i> мають однакову форму в однині й множині, тому все залежить від кількості: <i>one sheep is…</i>, <i>ten sheep are…</i></p>
      <p class="hint">Be і -ing нерозлучні: якщо є -ing, обов'язково є am / is / are. <s>I working</s> → <i>I am working</i>. <s>I work now</s> → <i>I am working now</i>.</p>
      <p><b>Де ставити маркер часу:</b> зазвичай у кінці: <i>I'm working on the final report <mark>now</mark>.</i> Можна й на початку з комою, особливо коли говоримо про плани: <i><mark>After New Year,</mark> I'm starting a new course.</i> У середину маркер не ставимо. В середині стоять <i>always, usually, often</i> — перед дієсловом, і вони сигналізують Present Simple: <i>My colleagues <mark>usually buy</mark> gifts in December.</i></p>` },
    { title: "Ваші помилки з уроку", html: `
      <table class="mtable"><tr><th>Як прозвучало</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>a tourist who's passport was lost</s></td><td>a tourist <mark>whose</mark> passport was lost</td><td>who's = who is; whose = чий</td></tr>
        <tr><td><s>Barcelona is a city where I will go to</s></td><td>Barcelona is a city <mark>that / which</mark> I will go to</td><td>місто тут — пункт призначення (об'єкт), а не місце, де щось відбувається</td></tr>
        <tr><td><s>This is my the last hotel…</s> <s>…stayed summer</s></td><td>This is <mark>the last hotel</mark> where my parents stayed <mark>last summer</mark>.</td><td>перед іменником — одне слово (my або the); час — у кінці</td></tr>
        <tr><td><s>Anna is the colleague which…</s></td><td>Anna is the colleague <mark>who</mark> usually works late.</td><td>which ніколи не про людей</td></tr>
        <tr><td><small>Anna is the colleague whose… →</small> who has a powerful PC</td><td>Anna is the colleague <mark>whose PC</mark> is the most powerful.</td><td>після whose — іменник (whose PC), а «who has» — це вже who</td></tr>
        <tr><td><s>whose dog always barking</s></td><td>whose dog <mark>always barks</mark></td><td>always → Present Simple, без -ing</td></tr>
        <tr><td><s>the brief whose client…</s></td><td><mark>the client whose brief</mark> was very short called again</td><td>іменник після whose належить тому, хто перед whose</td></tr>
        <tr><td><s>The Earth is spinning around the Sun.</s> <small>(питання з уроку)</small></td><td>The Earth <mark>spins / goes</mark> around the Sun.</td><td>факт → Present Simple</td></tr>
        <tr><td><s>I'm doing sports twice a week.</s></td><td>I <mark>do</mark> sports twice a week.</td><td>звичка → Present Simple</td></tr>
        <tr><td><s>I work on the final report now.</s></td><td>I <mark>am working</mark> on the final report now.</td><td>now → Continuous; be + -ing</td></tr>
        <tr><td><s>We are having a team meeting every Monday.</s></td><td>We <mark>have</mark> a team meeting every Monday.</td><td>правило, розклад → Present Simple</td></tr>
        <tr><td><s>These days I sleep very little.</s></td><td>These days I <mark>am sleeping</mark> very little.</td><td>тимчасовий період → Continuous</td></tr>
        <tr><td><s>My colleagues are usually buying gifts in December.</s></td><td>My colleagues <mark>usually buy</mark> gifts in December.</td><td>usually → Present Simple</td></tr>
        <tr><td><s>I drinks tea right now.</s></td><td>I <mark>am drinking</mark> tea right now.</td><td>з I без -s; right now → Continuous</td></tr>
        <tr><td><s>neighbours is</s> · <s>parents is</s></td><td>neighbours <mark>are</mark> · parents <mark>are</mark></td><td>множина → are</td></tr></table>` },
    { title: "Домашнє завдання", html: `
      <p>Придумайте <b>3–5 дуже простих правдивих речень про себе</b> з <i>always, usually, often, sometimes, never</i>. Це ваші «якорі»: коли не впевнені, куди поставити слово частотності, згадайте своє речення. Наприклад:</p>
      <ul>
        <li><i>I <mark>always work</mark> on weekdays.</i></li>
        <li><i>I <mark>usually drink</mark> tea in the evening.</i></li>
        <li><i>My dog <mark>often barks</mark> at night.</i></li></ul>
      <p>Наступного уроку relative clauses додадуться до Present Continuous, тож повторіть <b>who / whose / where / that / which</b>.</p>
      <p class="hint">Щоб не плутати часи, перед реченням спитайте себе: це факт або звичка (Simple) — чи щось тимчасове, змінне або домовлений план (Continuous)?</p>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Слайди з дошки на занятті 27 листопада: «Let's analyze» (Present Simple чи Continuous), чотири випадки Present Continuous зі схемою структури і вправа «Am, is or are?».</p><details><summary>Показати слайди уроку</summary><div class="source-images">${[[30, "Let's analyze — Present Simple чи Present Continuous"], [31, "чотири випадки Present Continuous і структура"], [32, "вправа Am, is or are?"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Слайд уроку 27 листопада: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: PRESENTCONT_V1
});
