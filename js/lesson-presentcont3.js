// Урок 18 на сайті (запис заняття 04.12.2026): Present Continuous — розмовна практика.
// Одна ситуація двома часами (правки на дошці), don't usually, два часи в одному реченні, getting / becoming + вищий ступінь,
// факт про програму проти дії зараз, розмова про навчання й портфоліо, помилки з уроку.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.presentcont3).
const PRESENTCONT3_V1 = /*V1_START*/[
  M("We ___ New Year's Eve at home.", ["don't spend usually", "don't usually spend", "don't usually spending", "usually not spend"], 1,
    "У запереченні usually стоїть між don't і дієсловом: We don't usually spend… Так ми виправили речення з домашнього.",
    "Usually не ставимо після дієслова чи в кінець речення — так стояло в домашньому (We don't spend New Year's Eve at home usually). Правильно: don't usually spend.",
    "Після don't дієслово без -ing: don't usually spend. Форма з -ing буває тільки з am / is / are.",
    "Заперечення в Present Simple будуємо через don't: «usually not spend» англійською не кажуть."),
  F("But this year we ___ (spend) New Year's Eve at home.", ["are spending", "'re spending"],
    "This year — цього року незвично, тимчасово, тому Present Continuous: we are spending. На уроці прозвучало «we don't spending» — don't і -ing не поєднуються.",
    "Тут потрібне are spending: this year — тимчасова ситуація, а для -ing обов'язково потрібне are (не don't)."),
  SG("🕗 🏪 🚪 🔑", "It's 8:58 and the shop ___ soon.", ["is opening", "open", "are opening"], 0,
    "Soon — ось-ось: магазин завжди відчиняється о 9:00, тож це близьке майбутнє, яке точно станеться → is opening. Shop — це it, тому is.",
    "Open без is і без -s не підходить ні для «зараз», ні для розкладу. Розклад звучав би так: The shop opens at 9.",
    "Are — для множини, а shop один → is opening."),
  M("Every Friday, we ___ dinner with my parents.", ["are having", "has", "have", "having"], 2,
    "Every Friday — повторюється щотижня, тому Present Simple. З we — have.",
    "Are having — для одного конкретного вечора, плану: We're having dinner with my parents on Friday evening. З every Friday — have.",
    "Has — тільки для he / she / it. На уроці прозвучало «we has», а з we потрібне have.",
    "Having без are — неповна форма, а every Friday і так вимагає Simple: we have."),
  F("My brother ___ (not / sleep) well at night.", ["doesn't sleep", "does not sleep"],
    "At night, як і in the morning чи in the evening, означає «зазвичай уночі» — це загальний факт, тому Present Simple. He → doesn't + sleep без -s.",
    "Тут потрібне doesn't sleep: at night — загальний факт (Simple), а заперечення з he будуємо через doesn't, і дієслово після нього без -s."),
  SO("Simple чи Continuous? Подивіться на маркер.", ["Present Simple", "Present Continuous"],
    [["My wife ___ all the gifts every year. (wrap)", 0],
     ["She ___ all the gifts at the moment. (wrap)", 1],
     ["The big shop ___ on Sundays. (not open)", 0],
     ["It's 8:58 and the shop ___ now. (open)", 1],
     ["We ___ dinner with my parents every Friday. (have)", 0],
     ["My brother ___ well these days. (not sleep)", 1]],
    "Every year, on Sundays (= щонеділі), every Friday — дія повторюється → Present Simple: wraps, doesn't open, have. At the moment, now, these days — зараз або тимчасово → Present Continuous: is wrapping, is opening, isn't sleeping. Одна ситуація, інший маркер — інший час."),
  MA("З'єднайте речення з поясненням:",
    [["🧑‍💻", "Right now, I'm developing an iOS app.", "дія в цей період → Continuous"],
     ["📱", "The app shows the latest renders.", "призначення програми, факт → Simple"],
     ["📈", "The prices are getting higher and higher.", "ситуація змінюється → Continuous"],
     ["🛒", "People buy what they need.", "загальний факт → Simple"]],
    "Що я роблю в цей період і що змінюється — Present Continuous (I'm developing, are getting). Для чого програма і що люди роблять узагалі — Present Simple (shows, buy)."),
  M("Right now, I ___ an iOS app for our supervisors.", ["developing", "am developing", "develop", "am develop"], 1,
    "Right now — дія в цей період → Present Continuous: I am developing.",
    "На уроці прозвучало «I developing» — але -ing без am не буває: I am developing.",
    "Develop — Present Simple, для звичок і фактів. З right now — am developing.",
    "Після am потрібне -ing: am developing."),
  M("Для чого ця програма? The app ___ supervisors what each artist is working on.", ["is showing", "shows", "show", "showing"], 1,
    "Що програма робить узагалі — це її призначення, факт (як Doctors treat people) → Present Simple. App — це it, тому shows.",
    "На уроці ви сказали «maybe both», але Continuous тут лише в реченні «I am developing an app». Що програма робить завжди — Simple: shows.",
    "App — це it, тому в Present Simple потрібне -s: shows.",
    "Showing без is — неповна форма, а для факту про програму -ing узагалі не потрібне."),
  G("Вставте слово (одне зайве):",
    ["buy", "are buying", "are getting", "get", "gets"],
    ["The prices are getting higher and higher, but people ___ what they need.",
     "The prices are getting higher and higher, so people ___ less these days.",
     "Look, it's December: the days ___ shorter.",
     "In winter, the days ___ shorter — it's a fact about the season."],
    ["buy", "are buying", "are getting", "get"],
    "Люди однаково купують те, що потрібно, — загальний факт → buy. So … less these days — теж зміна → are buying. It's December — зміна просто зараз → are getting. In winter … a fact about the season → get. Gets зайве: days — множина, без -s."),
  O("We don't usually have projects in December",
    "Ваше речення з уроку, яке ви самі виправили: підмет (We) + don't + usually + дієслово (have) + що (projects) + коли (in December)."),
  L("We don't usually spend New Year's Eve at home.", ["We don't usually spend New Year's Eve at home.", "We usually spend New Year's Eve at home.", "We don't usually spend New Year's Day at home."], 0,
    "У реченні звучить don't usually spend — «зазвичай не проводимо».",
    "Тут немає don't — це протилежний зміст: «зазвичай проводимо вдома». У почутому реченні є заперечення.",
    "New Year's Day — 1 січня, а в почутому реченні New Year's Eve — 31 грудня."),
  R("Do you usually have more work in December?", ["No, I'm not.", "No, I don't.", "No, I doesn't."], 1,
    "Питання починається з Do, тому коротка відповідь — No, I don't. За змістом це ваша відповідь на уроці: I don't usually have many tasks in December.",
    "I'm not — відповідь на питання з Are you…? А тут питання з Do → No, I don't.",
    "Doesn't — для he / she / it. З I — don't."),
  D("It's not related to modern technology.", ["It's not related to modern technology.", "It is not related to modern technology.", "It isn't related to modern technology."],
    "Related to — пов'язаний з (з прийменником to, не with: на уроці прозвучало «related with»). Цю фразу викладачка надіслала в чат."),
  VS("🧔 🛌 😴 🌙",
    ["My brother is sleep well every night.", "My brother sleeps well every night.", "My brother sleep well every night."], 1,
    "Every night — звичайний стан, повторюється → Present Simple. Brother — he, тому sleeps з -s.",
    "«Is sleep» прозвучало на уроці: is + дієслово без -ing не буває. А every night і так вимагає Simple: sleeps.",
    "З he у Present Simple потрібне -s: sleeps.")
]/*V1_END*/;

LESSONS.push({
  id: "presentcont3",
  title: "Present Continuous: розмовна практика",
  short: "Present Continuous: розмова",
  subtitle: "Урок 18 · Заняття 4 грудня · одна ситуація — два часи, don't usually, getting + вищий ступінь, розмова про роботу й навчання",
  summary: "Живий урок на грудневій дошці: одна ситуація — два часи, don't usually у запереченнях, два часи в одному реченні, getting / becoming + вищий ступінь, «я розробляю» чи «програма показує», розмова про диплом і портфоліо та ваші помилки з уроку.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li><b>Одна ситуація — два часи.</b> Маркер вирішує: <i>My wife <mark>wraps</mark> all the gifts every year.</i> → <i>She <mark>is wrapping</mark> all the gifts at the moment.</i> Є -s — повторюється; є -ing — зараз, тимчасово або план.</li>
        <li><b>usually у запереченні</b> стоїть між don't / doesn't і дієсловом: <i>We <mark>don't usually spend</mark> New Year's Eve at home.</i> У кінець речення usually не ставимо.</li>
        <li><b>Два часи в одному реченні — це нормально:</b> <i>The prices <mark>are getting</mark> higher and higher, but people <mark>buy</mark> what they need.</i> Зміна — Continuous, загальний факт — Simple.</li>
        <li><b>getting / becoming + вищий ступінь</b> — ситуація змінюється: <i>Petrol <mark>is getting cheaper</mark>. The queues <mark>are getting longer</mark>.</i> easy → <b>easier</b>, не <s>more easy</s>.</li>
        <li><b>Що я роблю зараз — Continuous, для чого програма — Simple:</b> <i>Right now, I<mark>'m developing</mark> an iOS app. The app <mark>shows</mark> the latest renders.</i></li>
        <li><b>-ing тільки з am / is / are:</b> <i>I'm developing</i>, не <s>I developing</s>.</li></ul>` },
    { title: "Одна ситуація — два часи", html: `
      <p>На уроці викладачка брала кожне речення з домашнього і змінювала маркер — разом із маркером змінювався і час. Ось що з'явилося на дошці.</p>
      <table class="mtable"><tr><th>Повторюється → Simple</th><th>Зараз / тимчасово / план → Continuous</th><th>Що змінилося</th></tr>
        <tr><td><i>My wife <mark>wraps</mark> all the gifts <b>every year</b>.</i></td><td><i>She <mark>is wrapping</mark> all the gifts <b>at the moment</b>.</i></td><td>щороку → зараз</td></tr>
        <tr><td><i>We <mark>don't usually spend</mark> New Year's Eve at home.</i></td><td><i>But <b>this year</b> we <mark>are spending</mark> New Year's Eve at home.</i></td><td>звичка → цього року незвично, тимчасово («просто спробувати»)</td></tr>
        <tr><td><i>My son <mark>writes</mark> a letter to Santa <b>every December</b>.</i></td><td><i>My son <mark>is writing</mark> a letter to Santa <b>right now</b>.</i></td><td>щогрудня → зараз</td></tr>
        <tr><td><i>The big shop <mark>doesn't open</mark> <b>on Sundays</b>.</i> <small>(The shop always opens at 9.)</small></td><td><i>It's 8:58 and the shop <mark>is opening</mark> <b>now / soon</b>.</i></td><td>розклад → зараз або ось-ось</td></tr>
        <tr><td><i>We <mark>have</mark> dinner with my parents <b>every Friday</b>.</i></td><td><i>We<mark>'re having</mark> dinner with my parents <b>on Friday evening</b>.</i></td><td>щоп'ятниці → одна п'ятниця, план</td></tr>
        <tr><td><i>My brother <mark>sleeps</mark> well <b>every night</b>.</i> · <i>My brother <mark>doesn't sleep</mark> well <b>at night</b>.</i></td><td><i>My brother <mark>isn't sleeping</mark> well <b>these days</b>.</i> <small>(Maybe he's playing GTA 6.)</small></td><td>звичайний стан → тимчасово</td></tr></table>
      <p class="hint"><b>now чи soon.</b> <i>It's 8:58 and the shop is opening <b>now</b></i> — вже відчиняють, о дев'ятій можна заходити. <i>…is opening <b>soon</b></i> — ось-ось, бо магазин завжди відчиняється о 9:00: це близьке майбутнє, яке точно відбудеться. В обох випадках — <b>is opening</b>.</p>
      <p class="hint"><b>at night, in the morning, in the evening</b> вже означають «зазвичай уночі / зранку / ввечері» — це загальний факт, тому Simple і не обов'язково every: <i>My brother doesn't sleep well at night. People have breakfast in the morning.</i></p>
      <p class="hint"><b>Підсумок з уроку.</b> Дія тимчасова, запланована на найближчий час або відбувається просто зараз (<i>at the moment, this December, next Friday, in the evening</i> — коли вечір ще не настав) → -ing. Дія повторюється (<i>usually, always, every day</i>) → Simple, з -s для he / she / it.</p>
      <p><b>Переверніть речення.</b> Прочитайте речення в Simple, подивіться на новий маркер у дужках і скажіть речення в Continuous.</p>
      <ol>
        <li>Our team has a stand-up every morning. <small>(right now)</small></li>
        <li>My colleague drives to work every day. <small>(this week — her car is at the service)</small></li>
        <li>The office doesn't open on Sundays. <small>(it's 8:59 on Monday)</small></li>
        <li>We don't usually order pizza at work. <small>(this Friday)</small></li>
        <li>I sleep well at night. <small>(these days, before the release)</small></li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li>Our team <mark>is having</mark> a stand-up right now.</li>
          <li>This week, she<mark>'s taking</mark> the metro.</li>
          <li>It's 8:59 and the office <mark>is opening</mark> now.</li>
          <li>But this Friday, we<mark>'re ordering</mark> pizza for the whole team.</li>
          <li>These days, I<mark>'m not sleeping</mark> well because of the release.</li></ol></details>` },
    { title: "usually, always, never: де їм стояти", html: `
      <p>У домашньому ви правильно обрали usually, але воно стояло в кінці речення: <s>We don't spend New Year's Eve at home usually.</s> Ви запропонували <i>We usually don't spend…</i>, а викладачка показала порядок, який варто запам'ятати для заперечень: <i>We <mark>don't usually</mark> spend New Year's Eve at home.</i></p>
      <table class="mtable"><tr><th></th><th>Порядок слів</th><th>Приклади</th></tr>
        <tr><td><b>Ствердження</b></td><td>підмет + usually / always / often + дієслово</td><td><i>We <mark>usually spend</mark> New Year's Eve at home.</i> · <i>My boss <mark>always replies</mark> quickly.</i></td></tr>
        <tr><td><b>Заперечення</b></td><td>don't / doesn't + usually / always / often + дієслово</td><td><i>We <mark>don't usually spend</mark> New Year's Eve at home.</i> · <i>She <mark>doesn't always reply</mark> on Fridays.</i></td></tr>
        <tr><td><b>З be</b></td><td>am / is / are + usually</td><td><i>He's <mark>usually</mark> very busy in December.</i></td></tr>
        <tr><td><b>У кінці речення — ні</b></td><td></td><td><s>We don't spend New Year's Eve at home usually.</s></td></tr></table>
      <p class="hint">Це правило знадобиться і в інших часах: маркер стоїть між допоміжним словом і основним дієсловом — <i>I have <mark>already</mark> done it. I've <mark>just</mark> finished. I have <mark>recently</mark> started.</i></p>
      <p><b>Вже виходить!</b> Пізніше на уроці ви самі поставили usually правильно:</p>
      <ul>
        <li><i>In December usually we don't have projects… → Ah, we <mark>don't usually have</mark> projects.</i> ✓ <small>ви самі виправились</small></li>
        <li><i>I <mark>don't usually change</mark> my apartment.</i> ✓ <small>викладачка: «I love how you said this sentence». Про переїзд ще краще — move: <i>I don't usually move.</i></small></li></ul>
      <p><b>Запам'ятайте 2–3 речення-якорі:</b></p>
      <ul>
        <li><i>I <mark>don't usually work</mark> on weekends.</i></li>
        <li><i>We <mark>don't usually have</mark> big projects in December.</i></li>
        <li><i>My boss <mark>doesn't always answer</mark> at night.</i></li></ul>` },
    { title: "Два часи в одному реченні", html: `
      <p>На дошці під текстом «A busy December» з'явилися речення, де одна частина в Continuous, а друга — у Simple. Кожну частину перевіряємо окремо.</p>
      <table class="mtable"><tr><th>Речення</th><th>Чому так</th></tr>
        <tr><td><i>Normally, we <mark>finish</mark> at six, but this month we <mark>are staying</mark> until eight.</i></td><td>розклад + тимчасово</td></tr>
        <tr><td><i>The days <mark>are getting</mark> shorter, but nobody <mark>complains</mark>.</i></td><td>зміна + звичка людей: вони просто ніколи не скаржаться</td></tr>
        <tr><td><i>The prices <mark>are getting</mark> higher and higher, but people <mark>buy</mark> what they need.</i></td><td>зміна + загальний факт: люди однаково купують те, що потрібно</td></tr>
        <tr><td><i>The prices <mark>are getting</mark> higher and higher, so people <mark>are buying</mark> less (these days).</i></td><td>зміна + теж зміна</td></tr></table>
      <div class="pair"><div><div class="tag">Ваше питання</div>Чому не Continuous в обох частинах? Це правило — одна частина Continuous, а друга Simple?</div>
      <div><div class="tag">Відповідь з уроку</div>Ні, такого правила немає — усе залежить від ситуації. Перевіряйте кожну частину окремо: це зміна, тимчасове, зараз — чи факт, звичка?</div></div>
      <p class="hint">Друге речення з цінами показує, що та сама перша частина може мати іншу другу: <i>but people <mark>buy</mark></i> (факт) або <i>so people <mark>are buying</mark> less</i> (теж зміна).</p>` },
    { title: "getting / becoming + вищий ступінь", html: `
      <div class="pair"><div><div class="tag">Формула</div><b>am / is / are</b> + <b>getting / becoming</b> + <b>прикметник у вищому ступені</b></div>
      <div><div class="tag">Значення</div>«стає дедалі…» <small>getting і becoming — синоніми, getting розмовніше</small></div></div>
      <table class="mtable"><tr><th>Прикметник</th><th>Вищий ступінь</th><th>Примітка</th></tr>
        <tr><td>short · long · high · cheap</td><td><b>shorter · longer · higher · cheaper</b></td><td>короткі слова + -er</td></tr>
        <tr><td>busy · easy</td><td><b>busier · easier</b></td><td>y → i; не <s>more easy</s></td></tr>
        <tr><td>expensive</td><td><b>more expensive</b></td><td>довгі слова — з more</td></tr>
        <tr><td>busy</td><td><b>less busy</b></td><td>менш людно, менше роботи</td></tr>
        <tr><td colspan="2"><i>higher and higher · more and more expensive</i></td><td>подвоєння: дедалі вище / дорожче</td></tr></table>
      <p><b>Приклади з уроку:</b></p>
      <ul>
        <li><i>The days <mark>are getting shorter</mark>.</i> <small>(A busy December)</small></li>
        <li><i>Festive food <mark>is becoming less expensive</mark> — shops usually have discounts before Christmas.</i> <small>(приклад викладачки)</small></li>
        <li><i>The queues in the supermarkets <mark>are becoming longer</mark> because people want to buy everything at a discount.</i> <small>(приклад викладачки)</small></li>
        <li><i>Food <mark>is becoming more expensive</mark>.</i> <small>(ваша відповідь, виправлена на уроці)</small></li>
        <li><i>Petrol <mark>is getting cheaper</mark>: a litre was about 95 hryvnias, and now it's about 80.</i> <small>(ваша відповідь, виправлена)</small></li>
        <li><i>Shopping centres <mark>are becoming less busy</mark> these days.</i> <small>(приклад викладачки)</small></li></ul>
      <p><b>Факт чи зміна?</b> На уроці ви засумнівалися: «для мене це як факт — узимку дні короткі».</p>
      <div class="pair"><div><div class="tag">Загальний факт про сезон</div>In winter, the days <mark>get</mark> shorter.</div>
      <div><div class="tag">Зміна просто зараз</div>It's December: the days <mark>are getting</mark> shorter.</div></div>
      <p class="hint">Обидва речення правильні. У тексті «A busy December» мова не про зиму взагалі, а про цей грудень у компанії, тому <b>are getting</b>.</p>` },
    { title: "Що я роблю — і що робить програма", html: `
      <p>У розмовній частині ви розповідали про свій проєкт: веб-застосунок, який збирає рендери з рендер-ферми студії, а тепер — iOS-застосунок. Викладачка похвалила, як ви вжили Present Simple, коли пояснювали, що програма робить, а потім спитала, де з двох речень потрібен Continuous. Ви відповіли «maybe both», але Continuous — лише в першому.</p>
      <div class="pair"><div><div class="tag">дія в цей період → Continuous</div>I <mark>am developing</mark> an iOS application for supervisors.</div>
      <div><div class="tag">призначення, факт → Simple</div>This application <mark>shows</mark> the supervisor what each employee <mark>is working</mark> on. <small>всередині другого речення є is working — бо співробітники працюють над чимось саме зараз</small></div></div>
      <p class="hint">На уроці порівнювали з професіями: <i>Doctors treat people. Teachers teach people.</i> Що програма робить узагалі — це її призначення, факт → Simple.</p>
      <p><b>Ваша розповідь, трохи виправлена</b> — прочитайте вголос:</p>
      <p><i>We have a render farm: many computers render different frames of one shot. I made a web app that collects all the renders from the farm and shows them in a structured way. Before, we had a Slack bot that notified people when a render was ready, but with so many renders it was hard to track your own. Now you see only your jobs, and you can use filters to see what other people are working on. For supervisors, it's a really useful tool. Right now, I'm developing an iOS app with the same information. It has widgets with the latest renders, and it sends push notifications when someone comments on your task.</i></p>
      <p><b>Плани:</b></p>
      <ul>
        <li><i>Are you planning to finish any of your projects this month?</i></li>
        <li><i>Not really. It's an ongoing process: every day there are new bugs to fix. This month I<mark>'m developing</mark> the app; later I'll just support it.</i> <small>Підсумок з уроку: цього місяця ви його розробляєте, а в майбутньому — будете підтримувати.</small></li></ul>
      <table class="mtable"><tr><th>Слово</th><th>Переклад</th></tr>
        <tr><td><b>a render farm</b></td><td>рендер-ферма</td></tr>
        <tr><td><b>a render job</b></td><td>завдання на рендер</td></tr>
        <tr><td><b>a shot / frames</b></td><td>шот / кадри</td></tr>
        <tr><td><b>a supervisor</b></td><td>супервайзер, керівник</td></tr>
        <tr><td><b>a side project</b></td><td>сторонній, власний проєкт</td></tr>
        <tr><td><b>to track</b></td><td>відстежувати</td></tr>
        <tr><td><b>a push notification</b></td><td>пуш-сповіщення</td></tr>
        <tr><td><b>a widget</b></td><td>віджет</td></tr>
        <tr><td><b>an ongoing process</b></td><td>процес, який не закінчується</td></tr></table>` },
    { title: "Розмова: навчання, диплом чи портфоліо", html: `
      <p><b>Питання з уроку:</b></p>
      <ul>
        <li><i>Did you enjoy being a student?</i></li>
        <li><i>What is more difficult for you: to keep up with your studies or to keep up with all the projects and deadlines at work?</i></li>
        <li><i>Did you get a degree in computer science, or was it something absolutely different?</i></li></ul>
      <p><b>Корисні фрази</b> — виправлені версії того, що прозвучало:</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th></tr>
        <tr><td><i>Not really. For me, work is <mark>easier</mark> than studying.</i></td><td>Не дуже. Мені робота дається легше, ніж навчання.</td></tr>
        <tr><td><i>I studied <mark>part-time</mark> — I went to the university only a couple of times a year.</i></td><td>Я навчався заочно.</td></tr>
        <tr><td><i>My work <mark>isn't related to</mark> what I studied at university.</i></td><td>Моя робота не пов'язана з тим, що я вивчав.</td></tr>
        <tr><td><i>My degree <mark>was related to</mark> some <mark>obsolete</mark> technology.</i> · <i>It's not related to <mark>modern technology</mark>.</i> <small>(фрази викладачки; другу вона надіслала в чат)</small></td><td>Мій диплом стосувався застарілої технології. · Це не пов'язано із сучасними технологіями.</td></tr>
        <tr><td><i>We studied how to make motherboards for electronic devices, but the information was from the 1960s. It was <mark>a waste of time</mark>.</i></td><td>…інформація була з 1960-х. Це було марнування часу.</td></tr>
        <tr><td><i>In my last year of college, I studied <mark>on my own</mark>: I watched YouTube tutorials about 3D and After Effects for about a year, and that was enough to find my first job.</i></td><td>На останньому курсі я вчився сам…</td></tr>
        <tr><td><i>Back then, there weren't so many tutorials. Now there's much more information.</i></td><td>Тоді було не так багато уроків. Тепер інформації значно більше.</td></tr>
        <tr><td><i>Employers are more <mark>demanding</mark> these days: they want to see your <mark>diplomas</mark>, <mark>certificates</mark> and <mark>work experience</mark>.</i> <small>(фраза викладачки)</small></td><td>Роботодавці тепер вимогливіші…</td></tr>
        <tr><td><i>I've worked for many companies, and <mark>nobody</mark> has ever asked me about my diploma. <mark>HR managers look at</mark> your experience and your <mark>portfolio</mark>. In our industry, artists put their work on sites like ArtStation.</i></td><td>…ніхто ніколи не питав про диплом. HR-менеджери дивляться на досвід і портфоліо.</td></tr>
        <tr><td><i>If you're a QA engineer or a project manager, you can't really share a portfolio — you don't produce anything visible. Without an <mark>appropriate degree</mark> in this field, it can be hard to find a job.</i> <small>(фраза викладачки)</small></td><td>…без відповідного диплома в цій галузі може бути важко знайти роботу.</td></tr>
        <tr><td><i>QA is <mark>a different field</mark>. I have a friend <mark>who switched from</mark> being a waiter <mark>to</mark> QA — <mark>a mutual friend</mark> helped him. Six years ago, you didn't need much knowledge to work in QA; it was a kind of <mark>entry level</mark> in IT.</i></td><td>QA — інша галузь. Мій друг перейшов з офіціантів у QA — допоміг спільний друг. …це був своєрідний вхідний рівень в IT.</td></tr></table>
      <p class="hint"><b>Заочне навчання.</b> На уроці пояснили, що в англомовних країнах такої форми зазвичай немає, тож її описують так: <i>you go to the university for a couple of weeks and then send your work from home before the deadline</i> (remote / distance studies).</p>
      <p class="hint"><b>QA</b> = quality assurance (забезпечення якості). <b>a mutual friend</b> — спільний друг (це слово ви шукали на уроці).</p>` },
    { title: "Корисні фрази: світло, газ, ліфт", html: `
      <p>Фрази для small talk на початку уроку: коли немає світла, пахне газом або треба пояснити, як знайти квартиру.</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th></tr>
        <tr><td><i>There's a <mark>power outage</mark>. / The power is off. / We have no electricity right now.</i></td><td>Немає світла. <small>Не <s>we don't have light</s>: світло в розетці — electricity / power</small></td></tr>
        <tr><td><i>There's a <mark>gas leak</mark> in the building. I can <mark>smell</mark> gas.</i></td><td>Витік газу. Відчуваю запах газу. <small>запах не «чують»: smell — дієслово</small></td></tr>
        <tr><td><i>Open all the windows <mark>to avoid</mark> an explosion.</i></td><td>…щоб не було вибуху <small>(to + дієслово)</small></td></tr>
        <tr><td><i>The neighbours called <mark>the emergency gas service</mark> to fix the problem.</i></td><td>Сусіди викликали аварійну газову службу.</td></tr>
        <tr><td><i>The pipes have holes in them — maybe they're <mark>rusty</mark>.</i></td><td>…можливо, вони іржаві.</td></tr>
        <tr><td><i>The apartments that <mark>share the same gas pipe</mark> have no gas now.</i></td><td>Квартири на одному стояку зараз без газу.</td></tr>
        <tr><td><i>I'm lucky — we have a different pipe.</i></td><td>Мені пощастило — у нас інша труба.</td></tr>
        <tr><td><i>When you <mark>get out of</mark> the lift, there's one apartment in front of you.</i></td><td>Коли виходите з ліфта, перед вами одна квартира.</td></tr>
        <tr><td><i>We're <mark>used to</mark> it.</i> <small>(ваша фраза з уроку)</small></td><td>Ми звикли.</td></tr></table>
      <p class="hint"><b>lift</b> (британське) = <b>elevator</b> (американське); <b>corridor</b> (британське) = <b>hallway</b> (американське). Можна вживати будь-яке — вас завжди зрозуміють.</p>` },
    { title: "Ваші помилки з уроку", html: `
      <h3 style="margin-top:4px">Виправили на уроці</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>We don't spend New Year's Eve at home usually.</s> <small>(домашнє)</small> · <i>We usually don't spend…</i></td><td>We <mark>don't usually spend</mark> New Year's Eve at home.</td><td>у запереченні usually — між don't і дієсловом; у кінці не ставимо</td></tr>
        <tr><td><s>But this year we don't spending New Year's Eve at home.</s></td><td>But this year we <mark>are spending</mark> New Year's Eve at home.</td><td>don't і -ing не поєднуються; this year → are spending (заперечення: aren't spending)</td></tr>
        <tr><td><i>The shop is opening on Sunday(s).</i> <small>(на питання «дев'ята ранку, і магазин…»)</small></td><td>It's 8:58 and the shop <mark>is opening now / soon</mark>. · The shop <mark>doesn't open on Sundays</mark>.</td><td>on Sundays = щонеділі → Simple; is opening — про зараз або ось-ось</td></tr>
        <tr><td><s>we has (dinner)</s></td><td>We <mark>have</mark> dinner with my parents every Friday.</td><td>з we — have; has лише для he / she / it; every Friday → Simple</td></tr>
        <tr><td><s>My brother is sleep well every night.</s></td><td>My brother <mark>sleeps</mark> well every night.</td><td>is + дієслово без -ing не буває; every night → Simple, he → -s (ви самі виправились)</td></tr>
        <tr><td><s>…and the whole team works hard.</s></td><td>It is the middle of December and the whole team <mark>is working</mark> hard.</td><td>це відбувається зараз, у цьому грудні; team = it → is</td></tr>
        <tr><td><s>Normally, we are finished…</s> · «maybe -s?»</td><td>Normally, we <mark>finish</mark> at six.</td><td>normally — розклад → Simple; з we без -s; are finished = «закінчені», інше значення</td></tr>
        <tr><td><s>Every year our manager organize…</s></td><td>Every year, our manager <mark>organises</mark> an end-of-year party.</td><td>manager = he / she → -s. Ви сказали: «різні правила для одного і для двох» — так, -s лише для однієї особи</td></tr>
        <tr><td><s>The days gets shorter.</s></td><td>The days <mark>are getting</mark> shorter.</td><td>days — множина, без -s; у тексті — зміна в цьому грудні → are getting</td></tr>
        <tr><td><s>Right now I developing iOS application.</s> · <s>I watching some videos</s> · <s>if I planning to finish</s></td><td>Right now, I<mark>'m developing an</mark> iOS app.</td><td>-ing тільки разом з am / is / are; перед iOS — an</td></tr>
        <tr><td><s>This application is showing to us the same information.</s> · «maybe both»</td><td>This application <mark>shows us</mark> the same information.</td><td>призначення програми — факт → Simple; show + us без to</td></tr>
        <tr><td><s>My work is not related with what I study in university.</s> · <s>It's not related to our days.</s></td><td>My work <mark>isn't related to</mark> what I <mark>studied</mark> at university. · It's not related to <mark>modern technology</mark>.</td><td>related <b>to</b>, не with; «наші дні» — these days / modern technology; про минуле — studied</td></tr></table>
      <h3 style="margin-top:18px">З розмови — виправляємо тут</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>now we don't have light</s></td><td>We have no <mark>electricity</mark> right now. / There's a <mark>power outage</mark>.</td><td>світло в розетці — electricity / power; light — лампа, освітлення</td></tr>
        <tr><td><s>people … hear some smell of gas</s></td><td>People who walk past this apartment can <mark>smell</mark> gas.</td><td>запах не «чують»: smell — дієслово</td></tr>
        <tr><td><s>we try avoid explosions</s> · <s>they call this special service for try to resolve this problem</s></td><td>We opened all the windows <mark>to avoid</mark> an explosion. · They called the emergency gas service <mark>to fix</mark> the problem.</td><td>«щоб» = to + дієслово; for + дієслово не вживаємо</td></tr>
        <tr><td><s>Albania very interesting country.</s></td><td>Albania <mark>is a</mark> very interesting country.</td><td>без is речення не має дієслова; country — з a</td></tr>
        <tr><td><s>most of our teammates works, goes to holiday</s> · <s>most of people want to make vacation</s></td><td>Most of my teammates <mark>go on holiday</mark>. · <mark>Most people</mark> want to <mark>take a vacation</mark>.</td><td>teammates — множина, без -s; go on holiday; take a vacation; most people (без of)</td></tr>
        <tr><td><s>it's more easy for me</s> · <s>work it's more easy stuff for me</s></td><td>It was <mark>easier</mark> for me. · For me, work <mark>is easier</mark> than studying.</td><td>easy → easier; після підмета work «it's» зайве</td></tr>
        <tr><td><s>it's like wasting of time</s></td><td>It was <mark>a waste of time</mark>.</td><td>стала фраза: a waste of time</td></tr>
        <tr><td><s>In last year of college I study for myself</s></td><td>In <mark>my</mark> last year of college, I <mark>studied on my own</mark>.</td><td>про минуле — studied; самостійно — on my own</td></tr>
        <tr><td><s>we don't have so much lessons</s> · <s>you don't need so many knowledge</s></td><td>there weren't so <mark>many</mark> lessons · you didn't need so <mark>much</mark> knowledge</td><td>lessons — злічувані → many; knowledge — незлічуване → much; про минуле → минулий час</td></tr>
        <tr><td><s>not anyone in this company asked me about diplomas</s> · <s>All HRs watch for your experience</s></td><td><mark>Nobody</mark> asked me about my diploma. · HR managers <mark>look at</mark> your experience.</td><td>not anyone → nobody; оцінювати — look at, а watch — дивитися відео</td></tr>
        <tr><td><s>I have friend that changing waiters to QA</s> · «I forgot this word»</td><td>I have <mark>a friend who switched from</mark> being a waiter <mark>to</mark> QA. <mark>A mutual friend</mark> helped him.</td><td>про людину — who; switch from … to …; спільний друг — a mutual friend</td></tr>
        <tr><td><s>even now I compile some video presentation</s></td><td>Even now, I<mark>'m making</mark> a video presentation.</td><td>now → Continuous</td></tr>
        <tr><td><s>many computers that working on one shot</s> · <s>web application that collect all renders</s> · <s>my applications helps</s></td><td>many computers that <mark>work</mark> on one shot · a web app that <mark>collects</mark> all the renders · my <mark>app helps</mark></td><td>без be -ing не буває (тут факт → work); app = it → collects / helps</td></tr>
        <tr><td><s>if you about this application</s> · <s>this is like continuous story</s></td><td>If you <mark>mean</mark> the app I described before… · It's <mark>an ongoing process</mark>.</td><td>«якщо ви про» — if you mean; процес без кінця — an ongoing process</td></tr>
        <tr><td><s>I'm planning to change our apartment to another</s></td><td>We're planning to <mark>move</mark>.</td><td>переїжджати — move (на уроці перепитали: so you want to move?)</td></tr>
        <tr><td><s>I live in this apartment … years</s></td><td>I<mark>'ve lived</mark> in this apartment <mark>for</mark> many years.</td><td>про період до сьогодні — I've lived … for (Present Perfect, запам'ятайте як фразу)</td></tr>
        <tr><td><s>we have a gasoline from one liter we have maybe 95 hryvnias and now we have 80</s></td><td><mark>Petrol is getting cheaper</mark>: a litre was about 95 hryvnias, and now it's about 80.</td><td>petrol / gasoline — без a; ціна змінюється → is getting cheaper</td></tr></table>
      <p><b>Що вже виходить:</b></p>
      <ul>
        <li><i>My son is writing a letter to Santa right now.</i> ✓</li>
        <li><i>My wife is wrapping all the gifts at the moment.</i> ✓</li>
        <li><i>My brother doesn't sleep well.</i> ✓</li>
        <li><i>This month we are staying until eight.</i> ✓</li>
        <li><i>This year we are having it on Friday evening.</i> ✓</li>
        <li><i>We don't usually have projects…</i> ✓ <small>ви самі виправились</small></li>
        <li><i>I don't usually change my apartment.</i> ✓ <small>викладачка: «I love how you said this sentence»</small></li>
        <li>Present Simple у розповіді про програму ✓ <small>викладачка похвалила</small></li>
        <li><i>We're used to this.</i> ✓</li></ul>` },
    { title: "Speak out", html: `
      <p>Відповідайте вголос, 30–60 секунд на питання. У кожній відповіді — одне речення Simple (звичка, факт) і одне Continuous (зараз, цей місяць, зміна, план).</p>
      <table class="mtable"><tr><th>Питання</th><th>Приклад відповіді</th></tr>
        <tr><td>1. Do you usually have more work at the end of December? Why (not)?</td><td><i>No, I don't usually have more work in December. Most of my teammates go on holiday, and we usually prepare New Year projects before December.</i></td></tr>
        <tr><td>2. How is this December different from a usual one? What are you working on right now?</td><td><i>Usually I don't have many tasks in December, but right now I'm working on a side project: I'm developing an iOS app for our supervisors.</i></td></tr>
        <tr><td>3. What does your app do?</td><td><i>It helps artists track their render jobs. It collects all the renders from the farm and shows them in one place. Supervisors can see what each artist is working on.</i></td></tr>
        <tr><td>4. Are you planning to finish any of your projects this month?</td><td><i>Not really. It's an ongoing process — every day there are new bugs to fix. This month I'm developing the app; later I'll just support it.</i></td></tr>
        <tr><td>5. What is getting more expensive, cheaper, longer or busier these days?</td><td><i>Food is getting more expensive, but petrol is getting cheaper. The queues in the supermarkets are getting longer before the holidays.</i></td></tr>
        <tr><td>6. Is there anything personal you are doing or finishing this month? <small>(зразок з уроку: <i>This month, I'm finishing warm houses for local cats, I'm buying presents, and maybe I'm travelling somewhere for a weekend.</i>)</small></td><td><i>This month, I'm buying presents for my family and I'm finishing a video presentation about my app.</i></td></tr>
        <tr><td>7. How often do you usually move?</td><td><i>I don't usually move. I've lived in this apartment for many years.</i></td></tr>
        <tr><td>8. Did you enjoy being a student? What is harder for you — studying or working?</td><td><i>Not really. For me, work is easier than studying. My degree was related to some obsolete technology, so it was a waste of time.</i></td></tr>
        <tr><td>9. Do employers in your industry look at diplomas or at portfolios?</td><td><i>In my industry, HR managers usually look at your portfolio and experience. But for QA engineers or project managers, a degree and certificates can be more important.</i></td></tr>
        <tr><td>10. How's it going? Any problems at home today?</td><td><i>Not great — there's a power outage right now, so we have no electricity. But we're used to it.</i></td></tr></table>
      <p class="hint">Питання з do / does — відповідаємо в Simple; з are / is + -ing — у Continuous.</p>` },
    { title: "Домашнє завдання", html: `
      <p>Викладачка обіцяла надіслати домашнє в Telegram, якщо придумає. Наступного разу (у середу) — більша розмова про зимові свята; відео «Stuff my parents' stockings» є на сторінці уроку 17.</p>
      <ul>
        <li>Напишіть <b>5 пар «одна ситуація — два часи»</b> про свою роботу (зразок: <i>Our team has a stand-up every morning. → Right now, our team is having a stand-up.</i>).</li>
        <li><b>3 правдиві заперечення</b> з <i>don't usually / doesn't always / never</i> (<i>I don't usually work on weekends.</i>).</li>
        <li><b>5 речень з getting / becoming + вищий ступінь</b> про Київ, ціни чи роботу в грудні.</li>
        <li>Запишіть <b>голосове на 1 хвилину</b> «My app and my December»: що програма робить (Simple) і що ви робите з нею зараз (Continuous).</li>
        <li>Дайте вголос відповіді на питання з розділу <b>Speak out</b>.</li></ul>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Запис заняття 4 грудня: дошка з правками викладачки — warm-up «Choose the marker» (кожне речення двома часами), текст «A busy December» з реченнями про ціни, питання для розмови.</p><details><summary>Показати слайди уроку</summary><div class="source-images">${[[35, "Warm-up: одна ситуація — два часи (правки на уроці)"], [36, "A busy December: два часи в одному реченні"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Дошка заняття 4 грудня: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: PRESENTCONT3_V1
});
