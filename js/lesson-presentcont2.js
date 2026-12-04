// Урок 16 на сайті (дошка заняття «17 lesson», грудень 2026; запису ще немає): Present Continuous — практика.
// Present Simple чи Continuous за маркерами часу, have чи am having, заперечення й питання, текст «A busy December»,
// відео про подарунки в панчохах, обговорення й виправлення помилок у часах.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.presentcont2).
const PRESENTCONT2_V1 = /*V1_START*/[
  M("Look! The kids ___ the tree right now.", ["decorate", "are decorating", "is decorating", "decorating"], 1,
    "Look! і right now — дія відбувається просто зараз, тому Present Continuous. Kids — множина (they), тому are decorating.",
    "Decorate — Present Simple, для звичок і фактів (They decorate the tree every year). Right now вимагає are decorating.",
    "Is — для однієї людини чи речі, а kids — множина → are decorating.",
    "Без are форма неповна: якщо є -ing, обов'язково є am / is / are."),
  M("Оберіть маркер: My sister isn't coming to our party ___.", ["this Saturday", "on Saturdays", "every weekend"], 0,
    "Isn't coming — Present Continuous, тут це домовлений план на одну конкретну суботу: this Saturday.",
    "On Saturdays (множина) = щосуботи, це повторювана дія → Present Simple: My sister doesn't come on Saturdays.",
    "Every weekend — звичка, маркер Present Simple. З isn't coming він не поєднується."),
  F("It ___ (not / snow) right now.", ["isn't snowing", "is not snowing", "'s not snowing"],
    "Right now — прямо зараз, тому Present Continuous. Заперечення: it + isn't + V-ing → It isn't snowing.",
    "Тут потрібне isn't snowing: right now вимагає Continuous, а заперечення будуємо через is + not."),
  M("I ___ a dog and two cats.", ["am having", "has", "have", "having"], 2,
    "Have тут означає «мати, володіти». Таке have не буває з -ing: I have a dog.",
    "Am having можна сказати лише тоді, коли have — це дія чи переживання (I'm having a shower / fun). Володіння → I have.",
    "Has — для he / she / it. З I — have.",
    "Having без am — неповна форма, а для володіння -ing узагалі не потрібне."),
  SO("Маркер часу: Present Simple чи Present Continuous?", ["Present Simple (повторюється)", "Present Continuous (зараз, цей період, план)"],
    [["every year", 0],
     ["on weekends", 0],
     ["on Saturdays", 0],
     ["usually", 0],
     ["right now", 1],
     ["this year", 1],
     ["these days", 1],
     ["this Saturday", 1]],
    "Every year, on weekends, on Saturdays (= щосуботи), usually — дія повторюється, тому Present Simple. Right now — зараз; this year, these days — обмежений період; this Saturday — одна конкретна субота, план. Це все Present Continuous."),
  MA("З'єднайте речення з поясненням:",
    [["🚗", "I have a car.", "have = мати, володіти → без -ing"],
     ["🚿", "I'm having a shower, I can't answer.", "have = дія прямо зараз"],
     ["✈️", "I'm having a flight next weekend.", "have = домовлений план"],
     ["🦷", "I'm seeing my dentist next month.", "see = зустрітися за записом, а не «бачити очима»"]],
    "Have у значенні «мати» — тільки Simple. Але have як дія чи переживання (a shower, dinner, fun, a flight) може бути Continuous. Так само see: «бачити очима» — без -ing, а «зустрітися з лікарем за записом» — I'm seeing my dentist."),
  M("___ you working this weekend?", ["Do", "Are", "Is", "Does"], 1,
    "Питання в Present Continuous: Am / Is / Are + підмет + V-ing. З you — are: Are you working this weekend?",
    "Do — для питань у Present Simple (Do you work on weekends?). Тут є working, тому потрібне are.",
    "Is — для he / she / it. З you — are.",
    "Does — питання в Present Simple для he / she / it. Тут you і -ing → Are."),
  M("Are you buying gifts online this year? — Yes, ___.", ["I do", "I'm", "I is", "I am"], 3,
    "Коротка відповідь повторює допоміжне слово з питання: Are you…? — Yes, I am. / No, I'm not.",
    "Do — допоміжне слово Present Simple. Питання почалося з are, тому відповідь — I am.",
    "У короткій ствердній відповіді не скорочуємо: Yes, I am. Скорочення I'm можна лише в запереченні: No, I'm not.",
    "Is — для he / she / it. З I — am."),
  M("Normally, we ___ at six, but this month we are staying until eight.", ["finish", "are finishing", "finishes", "finishing"], 0,
    "Normally — звичайний розклад, правило → Present Simple: we finish. А this month — тимчасово, тому are staying.",
    "Normally показує звичний порядок, а не тимчасову ситуацію. Тимчасове тут — this month we are staying.",
    "-es додаємо тільки для he / she / it, а з we — finish.",
    "Без are і з -ing — неповна форма; для звичного розкладу — просто we finish."),
  O("What are you doing after New Year?",
    "Питання в Present Continuous: питальне слово (What) + are + підмет (you) + V-ing (doing) + час (after New Year). Тут ідеться про домовлений план."),
  G("Вставте слово (одне зайве):",
    ["organises", "are having", "are getting", "complains", "complain"],
    ["Every year, our manager ___ an end-of-year party.",
     "This year, we ___ it on Friday evening.",
     "The days ___ shorter.",
     "Nobody ___ about the long hours."],
    ["organises", "are having", "are getting", "complains"],
    "Every year — звичка → organises (manager = he, тому -s). This year + on Friday evening — домовлений план → are having. Shorter — ситуація змінюється → are getting. Nobody — однина, тому complains з -s. Complain зайве: з nobody потрібне -s."),
  M("Яке речення правильне?", ["I'm always buying presents at the very last moment.", "I always buying presents at the very last moment.", "I always buy presents at the very last moment.", "I always buys presents at the very last moment."], 2,
    "Always — маркер звички, тому Present Simple: I always buy. Always стоїть перед дієсловом.",
    "Це речення з дошки, яке треба було виправити. Носії іноді кажуть «I'm always…», коли скаржаться на дратівливу звичку, але для звичайної звички беремо Simple: I always buy.",
    "Без am і з -ing — неповна форма. Для звички — I always buy.",
    "З I дієслово без -s: I buy. -s — лише для he / she / it."),
  HP("I am having a shower right now.",
    [["🍽️ 🍝 👨‍👩‍👧", "вечеря з родиною"], ["🚿 🧼 🫧", "людина приймає душ"], ["🐕 🦮 🌳", "прогулянка із собакою"]], 1,
    "Having a shower — приймати душ. Тут have — це дія, тому може бути Continuous: I am having a shower right now.",
    "Вечеря — це having dinner, а в реченні having a shower.",
    "Прогулянка із собакою — walking the dog, а в реченні — душ."),
  SG("👩 🎁 ✂️ 🎀", "Look! Mom ___ the gifts.", ["is wrapping", "wraps", "are wrapping"], 0,
    "Look! — дія відбувається зараз, тому Present Continuous. Mom — одна людина, тому is wrapping.",
    "Wraps — Present Simple, для звички: My mom wraps all the gifts every year. Після Look! — is wrapping.",
    "Are — для множини, а mom одна → is wrapping."),
  VS("🛍️ 🗓️ 🙅‍♀️ 💼",
    ["I'm not going shopping on weekdays.", "I doesn't go shopping on weekdays.", "I don't go shopping on weekdays."], 2,
    "On weekdays (= у будні, щоразу) — повторювана ситуація → Present Simple. Заперечення: I don't go. Те саме: I never go shopping on weekdays.",
    "Continuous — для тимчасового або плану (I'm not going shopping this week). On weekdays — звичка, тому I don't go.",
    "Doesn't — для he / she / it. З I — don't.")
]/*V1_END*/;

LESSONS.push({
  id: "presentcont2",
  title: "Present Continuous: практика",
  short: "Present Continuous: практика",
  subtitle: "Урок 17 · Present Simple чи Continuous: маркери часу, заперечення, питання, грудневі плани",
  summary: "Практика Present Continuous: маркер часу підказує час, have чи am having, заперечення й питання, текст «A busy December», подарунки в панчохах і виправлення помилок.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li><b>Маркер часу підказує час.</b> Повторюється (<i>every year, on weekends, on Saturdays, usually, every winter</i>) → <b>Present Simple</b>. Зараз, цей період або один конкретний план (<i>right now, this year, these days, this Saturday, on Friday evening</i>) → <b>Present Continuous</b>.</li>
        <li><b>Have = мати</b> → без -ing: <i>I <mark>have</mark> a dog.</i> <b>Have = дія чи переживання</b> (a shower, dinner, fun, a party, a flight) → можна Continuous: <i>I <mark>am having</mark> fun right now.</i></li>
        <li><b>Заперечення:</b> <i>I'm not / he isn't / they aren't + V-ing</i>. У Simple — <i>don't / doesn't + V</i>.</li>
        <li><b>Питання:</b> <i>Am / Is / Are + підмет + V-ing?</i> — <i>Are you working this weekend? — Yes, I am. / No, I'm not.</i></li>
        <li><b>Nobody</b> і <b>the whole team</b> — однина: <i>nobody <mark>complains</mark>, the whole team <mark>is</mark> working.</i></li></ul>` },
    { title: "Повторення: Present Simple чи Continuous", html: `
      <p>Чотири випадки Present Continuous ми розібрали минулого уроку. Тут — коротке нагадування з дошки.</p>
      <table class="mtable"><tr><th></th><th>Коли</th><th>Приклади з дошки</th></tr>
        <tr><td rowspan="3"><b>Present Simple</b></td><td>факти</td><td><i>I <mark>like</mark> hot weather.</i></td></tr>
        <tr><td>закони природи</td><td><i>The Earth <mark>spins</mark> around the Sun.</i> · <i>Ice <mark>melts</mark> if it's hot.</i> · <i>There <mark>are</mark> 24 hours in a day.</i></td></tr>
        <tr><td>розпорядок, звички, повторювані дії</td><td><i>I <mark>walk</mark> my dog every morning.</i></td></tr>
        <tr><td rowspan="4"><b>Present Continuous</b></td><td>прямо зараз</td><td><i>I <mark>am thinking</mark> about English grammar right now.</i></td></tr>
        <tr><td>цей період життя, тимчасово</td><td><i>I <mark>am waiting</mark> for my performance review this month.</i></td></tr>
        <tr><td>ситуація, що змінюється</td><td><i>The price of Bitcoin <mark>is changing</mark> every month.</i></td></tr>
        <tr><td>точний план, домовленість</td><td><i>I'm <mark>going</mark> to the dentist's next month.</i> · <i>I'm <mark>visiting</mark> / I'm <mark>seeing</mark> my dentist next month.</i> · <i>I am <mark>having</mark> / <mark>getting</mark> my wisdom tooth extracted next month.</i></td></tr></table>
      <p class="hint">Перед реченням спитайте себе: це повторюється або завжди правда (Simple) — чи відбувається зараз, у цей період, змінюється або вже домовлено (Continuous)?</p>` },
    { title: "have чи am having", html: `
      <div class="pair"><div><div class="tag">have = мати, володіти</div>I <mark>have</mark> a dog. <small>без -ing: <s>I am having a dog</s></small></div>
      <div><div class="tag">have = дія, переживання</div>I <mark>am having</mark> fun right now. <small>можна Continuous</small></div></div>
      <table class="mtable"><tr><th>Have як дія</th><th>Приклад</th><th>Випадок</th></tr>
        <tr><td><b>have a shower</b></td><td><i>I <mark>am having</mark> a shower, I can't answer your call.</i></td><td>прямо зараз</td></tr>
        <tr><td><b>have fun</b></td><td><i>I <mark>am having</mark> fun right now.</i></td><td>прямо зараз</td></tr>
        <tr><td><b>have dinner / a party</b></td><td><i>We <mark>are having</mark> dinner with my parents on Friday evening.</i></td><td>домовлений план</td></tr>
        <tr><td><b>have a flight</b></td><td><i>I <mark>am having</mark> a flight next weekend.</i></td><td>домовлений план</td></tr>
        <tr><td><b>have a meeting</b></td><td><i>My boss <mark>is having</mark> a meeting right now.</i></td><td>прямо зараз</td></tr></table>
      <p><b>Правило для себе:</b> have = <b>мати</b> (a dog, a car, two brothers, a new laptop) → тільки Simple. Have = <b>робити, переживати</b> (a shower, dinner, fun, a party, a flight, a meeting) → може бути Continuous.</p>
      <p class="hint"><b>See</b> працює так само. <i>I see the snow</i> — бачу очима, без -ing. Але <i>I'm <mark>seeing</mark> my dentist next month</i> — see = зустрітися (є запис), тому Continuous.</p>` },
    { title: "Choose the marker", html: `
      <p>Warm-up з дошки: у кожному реченні підходить лише <b>один</b> маркер. Подивіться на дієслово — Simple чи Continuous — і оберіть маркер.</p>
      <ol>
        <li>Look! The kids are decorating the tree <b>right now / every year</b>.</li>
        <li>I'm not buying many presents <b>every year / this year</b>.</li>
        <li>We aren't spending much money <b>on weekends / these days</b>.</li>
        <li>My sister isn't coming to our party <b>this Saturday / on Saturdays</b>.</li>
        <li>It isn't snowing <b>right now / every winter</b>.</li>
        <li>I don't go shopping <b>this week / on weekdays</b>.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><b>right now</b> — are decorating, дія зараз.</li>
          <li><b>this year</b> — I'm not buying, цей період.</li>
          <li><b>these days</b> — aren't spending, тимчасовий період.</li>
          <li><b>this Saturday</b> — isn't coming, план на одну конкретну суботу.</li>
          <li><b>right now</b> — isn't snowing, зараз.</li>
          <li><b>on weekdays</b> — don't go, повторюється щоразу. Те саме: <i>I <mark>never</mark> go shopping on weekdays.</i></li></ol></details>
      <p><b>Домашній набір</b> — та сама вправа:</p>
      <ol>
        <li>My wife wraps all the gifts <b>every year / at the moment</b>.</li>
        <li>We don't spend New Year's Eve at home <b>this year / usually</b>.</li>
        <li>My son writes a letter to Santa <b>every December / right now</b>.</li>
        <li>The big shop doesn't open <b>at the moment / on Sundays</b>.</li>
        <li>We're having dinner with my parents <b>every Friday / on Friday evening</b>.</li>
        <li>My brother isn't sleeping well <b>these days / every night</b>.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><b>every year</b> — wraps, звичка.</li>
          <li><b>usually</b> — don't spend, звичка. Для «this year» потрібне було б <i>we aren't spending</i>.</li>
          <li><b>every December</b> — writes, повторюється щороку.</li>
          <li><b>on Sundays</b> — doesn't open, правило, розклад.</li>
          <li><b>on Friday evening</b> — are having, один конкретний вечір, план.</li>
          <li><b>these days</b> — isn't sleeping, тимчасовий період.</li></ol></details>
      <table class="mtable"><tr><th>Повторюється → Simple</th><th>Зараз / цей період / план → Continuous</th></tr>
        <tr><td><i>every year, every December, every winter, on weekends, on weekdays, on Saturdays, on Sundays, usually, never</i></td><td><i>right now, at the moment, this year, this week, these days, this Saturday, on Friday evening</i></td></tr></table>
      <p class="hint"><b>On Saturdays</b> (множина) = щосуботи → Simple. <b>This Saturday / on Saturday</b> (одна субота) → план, Continuous.</p>` },
    { title: "Заперечення й питання", html: `
      <table class="mtable"><tr><th></th><th>Present Continuous</th><th>Present Simple</th></tr>
        <tr><td><b>Заперечення</b></td><td>I'm not / he isn't / they aren't + V-ing: <i>I'm <mark>not buying</mark> many presents this year.</i> · <i>It <mark>isn't snowing</mark>.</i></td><td>don't / doesn't + V: <i>I <mark>don't go</mark> shopping on weekdays.</i> · <i>The shop <mark>doesn't open</mark> on Sundays.</i></td></tr>
        <tr><td><b>Питання</b></td><td>Am / Is / Are + S + V-ing? <i><mark>Are</mark> you <mark>working</mark> this weekend?</i></td><td>Do / Does + S + V? <i><mark>Do</mark> you <mark>work</mark> on weekends?</i></td></tr>
        <tr><td><b>Коротка відповідь</b></td><td><i>Yes, I am. / No, I'm not.</i> · <i>Yes, she is. / No, she isn't.</i></td><td><i>Yes, I do. / No, I don't.</i></td></tr></table>
      <p><b>Питання з питальним словом:</b> питальне слово + am / is / are + підмет + V-ing.</p>
      <ul>
        <li><i>What <mark>are</mark> you <mark>doing</mark> right now?</i></li>
        <li><i>What <mark>are</mark> you <mark>finishing</mark> this month?</i></li>
        <li><i>What <mark>is getting</mark> more expensive?</i> <small>(what тут підмет, тому одразу is)</small></li>
        <li><i>What <mark>are</mark> you <mark>doing</mark> after New Year?</i></li></ul>
      <p class="hint">У короткій ствердній відповіді не скорочуємо: <i>Yes, I am</i>, а не <s>Yes, I'm</s>. У запереченні скорочення — норма: <i>No, I'm not.</i></p>` },
    { title: "A busy December", html: `
      <p><b>Use the correct form.</b> Поставте дієслово в Present Simple або Present Continuous.</p>
      <p>It is the middle of December and the whole team (1) ___ (work) hard. Normally, we (2) ___ (finish) at six, but this month we (3) ___ (stay) until eight. Right now, Olena (4) ___ (prepare) the final presentation, and I (5) ___ (wait) for the client's feedback. Every year, our manager (6) ___ (organise) an end-of-year party for the team. This year, we (7) ___ (have) it on Friday evening. The days (8) ___ (get) shorter, but nobody (9) ___ (complain).</p>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><b>is working</b> — the whole team = it; this month, тимчасово.</li>
          <li><b>finish</b> — normally, звичайний розклад.</li>
          <li><b>are staying</b> — this month, тимчасово.</li>
          <li><b>is preparing</b> — right now.</li>
          <li><b>am waiting</b> — зараз, з I — am.</li>
          <li><b>organises</b> — every year, звичка; manager = he → -s.</li>
          <li><b>are having</b> — this year, on Friday evening: домовлений план.</li>
          <li><b>are getting</b> — ситуація змінюється.</li>
          <li><b>complains</b> — nobody = однина → -s.</li></ol></details>` },
    { title: "Відповіді на питання", html: `
      <p><b>Answer the questions. Use the start of the sentence.</b> Відповідайте вголос, повним реченням, і додайте одну деталь.</p>
      <table class="mtable"><tr><th>Питання</th><th>Почніть так</th><th>Приклад відповіді</th></tr>
        <tr><td>1. What are you doing right now?</td><td>Right now, I'm…</td><td><i>Right now, I'm doing my English homework and drinking tea.</i></td></tr>
        <tr><td>2. What are you finishing this month?</td><td>This month, I'm finishing…</td><td><i>This month, I'm finishing a big project for a client.</i></td></tr>
        <tr><td>3. What is getting more expensive, shorter, longer or busier these days?</td><td>… is / are getting…</td><td><i>The days are getting shorter, and the shops are getting busier.</i></td></tr>
        <tr><td>4. What are you doing after New Year? <small>(a fixed plan)</small></td><td>After New Year, I'm…</td><td><i>After New Year, I'm visiting my parents. The tickets are booked.</i></td></tr>
        <tr><td>5. What do you usually do in December? <small>(a routine)</small></td><td>In December, I usually…</td><td><i>In December, I usually buy gifts and decorate the tree.</i></td></tr></table>
      <p class="hint">Питання 1–4 — Present Continuous (зараз, цей місяць, зміна, план). Питання 5 — Present Simple, бо usually — звичка.</p>` },
    { title: "Відео: подарунки в панчохах", html: `
      <p><b>Video input.</b> На уроці дивилися коротке відео блогерки Lola Winters «Stuff my parents' stockings»: вона наповнює різдвяні панчохи подарунками для мами, тата й мачухи. Слухайте, хто що отримує, і записуйте подарунки в таблицю (Mom / Dad / Stepmom).</p>
      <table class="mtable"><tr><th>Подарунок</th><th>Переклад</th></tr>
        <tr><td><b>headphones</b></td><td>навушники</td></tr>
        <tr><td><b>a barbecue</b></td><td>гриль, барбекю</td></tr>
        <tr><td><b>chocolates</b></td><td>шоколадні цукерки</td></tr>
        <tr><td><b>chapstick</b></td><td>гігієнічна помада для губ</td></tr>
        <tr><td><b>a watch</b></td><td>наручний годинник</td></tr>
        <tr><td><b>almond oil</b></td><td>мигдальна олія</td></tr>
        <tr><td><b>mouthwash</b></td><td>ополіскувач для рота</td></tr>
        <tr><td><b>eye serum</b></td><td>сироватка для шкіри навколо очей</td></tr>
        <tr><td><b>funny socks</b></td><td>кумедні шкарпетки</td></tr>
        <tr><td><b>hair products</b></td><td>засоби для волосся</td></tr>
        <tr><td><b>deodorant</b></td><td>дезодорант</td></tr>
        <tr><td><b>a set</b> (body wash…)</td><td>набір (гель для душу…)</td></tr>
        <tr><td><b>mascara</b></td><td>туш для вій</td></tr>
        <tr><td><b>beef jerky</b></td><td>в'ялена яловичина</td></tr>
        <tr><td><b>travel-size</b></td><td>дорожній, маленький формат</td></tr>
        <tr><td><b>a multi-pen tool</b></td><td>ручка-мультитул</td></tr>
        <tr><td><b>a reusable coffee cup</b></td><td>багаторазова кавова чашка</td></tr></table>
      <p><b>Fill in the gaps</b> (Present Simple чи Continuous):</p>
      <ol>
        <li>For my parents' Christmas gifts this year, I ___ (stuff) their stockings.</li>
        <li>So, I ___ (do) my mom's, my dad's and my stepmom's.</li>
        <li>Here's what I ___ (put) in my mom's stocking.</li>
        <li>This is the mascara that she ___ (use) every day.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><b>am stuffing</b> — this year, цей період.</li>
          <li><b>am doing</b> — те, що вона робить у цей період.</li>
          <li><b>am putting</b> — дія просто перед камерою, зараз.</li>
          <li><b>uses</b> — every day, звичка мами; she → -s.</li></ol></details>
      <p><b>Обговоріть:</b></p>
      <ul>
        <li>Which actions are happening in this period or in front of the camera? <small>(Present Continuous: I'm stuffing, I'm doing, I'm putting)</small></li>
        <li>Which are facts and habits of the family? <small>(Present Simple: she uses this mascara every day)</small></li></ul>` },
    { title: "Discuss", html: `
      <p><b>Take for discussion: mom's stocking is the coolest.</b></p>
      <ol>
        <li>Whose stocking is the most expensive? Why do you think so?</li>
        <li>Mom gets a watch and good headphones. Dad gets socks, deodorant and mouthwash. Stepmom gets mostly self-care things. Is it fair?</li>
        <li>Which gift is the most useful? Which one is the funniest?</li>
        <li>Would you like to get any of these gifts? Which one?</li>
        <li>Do you give practical gifts or surprises?</li></ol>
      <p><b>Each sentence has a mistake in the tense. Correct it.</b> Потім скажіть, чи це правда про вас, і додайте одну деталь.</p>
      <ol>
        <li>I'm always buying presents at the very last moment.</li>
        <li>Usually I am going shopping on weekends.</li>
        <li>This month, I don't spend a lot of money on gifts.</li>
        <li>Every December, I'm buying a gift for each colleague.</li>
        <li>Right now, I choose a gift for my friend.</li>
        <li>I don't buy many gifts these days, because everything is expensive.</li>
        <li>Shops are usually closing early on Sundays.</li>
        <li>This Saturday, I meet my friends to choose a gift together.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li>I <mark>always buy</mark> presents at the very last moment. <small>(always — звичка)</small></li>
          <li>Usually I <mark>go</mark> shopping on weekends. <small>(usually, on weekends — звичка)</small></li>
          <li>This month, I'm <mark>not spending</mark> a lot of money on gifts. <small>(this month — тимчасово)</small></li>
          <li>Every December, I <mark>buy</mark> a gift for each colleague. <small>(every December — повторюється)</small></li>
          <li>Right now, I'm <mark>choosing</mark> a gift for my friend. <small>(right now)</small></li>
          <li>I'm <mark>not buying</mark> many gifts these days, because everything is expensive. <small>(these days — тимчасово)</small></li>
          <li>Shops usually <mark>close</mark> early on Sundays. <small>(usually — правило)</small></li>
          <li>This Saturday, I'm <mark>meeting</mark> my friends to choose a gift together. <small>(this Saturday — план)</small></li></ol></details>
      <p><b>Give answers to the questions:</b></p>
      <ul>
        <li>How do you usually choose gifts for your family and friends? And what are you doing about gifts this December?</li>
        <li>How much time do you usually spend with your family? How much time are you spending with them at the end of this year?</li>
        <li>What do you normally do in the last week of December? What are you planning or arranging for this New Year?</li></ul>
      <p class="hint">У кожній парі питань перше — про звичку (Simple), друге — про цей рік чи план (Continuous). Відповідайте в тому ж часі, що й питання.</p>` },
    { title: "Домашнє завдання", html: `
      <ul>
        <li>Напишіть <b>5 речень про свій грудень</b>: 2 звички в Present Simple (<i>In December, I usually…</i>) і 3 речення в Present Continuous — що ви робите зараз, цього місяця і який у вас домовлений план (<i>This month, I'm… · On the 30th, I'm…</i>).</li>
        <li>Дайте вголос відповіді на <b>5 питань</b> з розділу «Відповіді на питання».</li>
        <li>Зробіть <b>домашній набір</b> з розділу «Choose the marker» і перевірте себе за відповідями.</li></ul>
      <p class="hint">Перед кожним реченням знайдіть маркер: повторюється — Simple, зараз / цей період / план — Continuous.</p>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Дошка заняття 17: warm-up «Choose the marker», текст «A busy December», питання, відео про подарунки в панчохах і Discuss; та дошка Present Continuous з новими нотатками (факти й звички проти 4 випадків, have чи am having, план до стоматолога).</p><details><summary>Показати слайди уроку</summary><div class="source-images">${[[33, "Choose the marker, A busy December, відео й Discuss"], [34, "Present Continuous: нотатки про have чи am having і плани"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Слайд уроку 17: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: PRESENTCONT2_V1
});
