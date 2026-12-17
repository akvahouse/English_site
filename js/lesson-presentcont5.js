// Урок 21 на сайті (запис заняття 16.12.2026): заперечення в Present Continuous — текст про Джона й пастка isn't happy, Usually… but this year I'm not… (кольори з дошки),
// стан і дія (have a party, throw a party, attend), ваші приклади, Spot the mistakes, розмова про переїзд і замкнуте коло, помилки з уроку.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.presentcont5).
const PRESENTCONT5_V1 = /*V1_START*/[
  M("Яке речення з тексту про Джона — НЕ Present Continuous?", ["He isn't decorating the flat.", "His wife isn't happy.", "We aren't spending any time together.", "I'm not ignoring you."], 1,
    "Happy — прикметник, а не дія, і -ing тут немає. Isn't happy — це просто be із запереченням: дружина незадоволена. Ви на уроці так і пояснили: «We don't have ING».",
    "Isn't + decorating (-ing) — це Present Continuous: дія, якої він зараз не робить.",
    "Aren't + spending (-ing) — Present Continuous.",
    "I'm not + ignoring (-ing) — теж Present Continuous. Not тут пишемо окремим словом, бо amn't не буває, але це все одно Continuous."),
  SO("Usually чи this year? Куди це речення?", ["Usually → Present Simple", "This year → Present Continuous"], [
      ["Usually John's wife ___ all the presents. (buy)", 0],
      ["This year she ___ them. (not / buy)", 1],
      ["Usually the kids ___ the tree. (decorate)", 0],
      ["This year they ___ it — the tree is still in the box. (not / decorate)", 1],
      ["Usually my mom ___ ten dishes. (cook)", 0],
      ["This year she ___ so much. (not / cook)", 1]],
    "Usually — звичка, щороку однаково → Present Simple без змін: buys, decorate, cooks. This year — лише цього року, тимчасово → Present Continuous: isn't buying, aren't decorating, isn't cooking."),
  F("Usually I send cards to everyone. This year I ___ (not / send) any cards.", ["'m not sending", "am not sending"],
    "This year — тимчасово → Present Continuous. З I заперечення — I'm not + V-ing: I'm not sending.",
    "Тут потрібне 'm not sending (am not sending). Форми amn't немає, I not — помилка, а don't send — це звичка, а не «цього року»."),
  M("Usually our office has a big party. This year we ___ a party.", ["don't have", "aren't having", "aren't have", "not having"], 1,
    "This year — тимчасово → Present Continuous. Have a party — це дія (влаштовувати вечірку), а не «мати», тому -ing можливе: we aren't having a party.",
    "Don't have — Present Simple, для звички чи факту. Але тут this year — лише цього року → aren't having.",
    "Після aren't потрібне -ing: aren't having.",
    "Not сам не стоїть — потрібне aren't: we aren't having."),
  G("Вставте слово (одне зайве):", ["aren't coming", "decorates", "celebrates", "is celebrating", "isn't decorating"],
    ["Usually my friends come to my place. This year they ___ — they're going abroad.", "My wife normally ___ the Christmas tree.", "She usually ___ New Year with her partner.", "But this year she ___ New Year with friends too."],
    ["aren't coming", "decorates", "celebrates", "is celebrating"],
    "Usually, normally — звичка → Present Simple з -s для she: decorates, celebrates. This year — тимчасово → Continuous: aren't coming (friends = they), is celebrating. Isn't decorating зайве: з normally потрібне decorates — на уроці ви саме тут сказали «normally decorating»."),
  M("На дошці: «My sister don't coming to the party.» Як правильно?", ["My sister doesn't coming to the party.", "My sister isn't coming to the party.", "My sister not coming to the party.", "My sister don't come to the party."], 1,
    "Вечірка — у майбутньому, це план сестри → Present Continuous. Sister = she → isn't coming.",
    "Так ви спершу виправили на уроці. Викладачка: doesn't — із Simple, а coming — із Continuous; змішувати їх не можна.",
    "Not сам не стоїть — потрібне isn't.",
    "Don't — не для she (потрібне doesn't), а про план на конкретну вечірку кажемо в Continuous: isn't coming."),
  M("Do you usually work on 31st December? — Sometimes I ___ on 31st December.", ["am work", "work", "am working", "working"], 1,
    "Sometimes — рутина, повторювана дія (іноді працюєте, іноді ні) → Present Simple: I work, без am. Ще природніше: I sometimes work on 31st December.",
    "На уроці прозвучало «sometimes I'm work». Am не ставимо перед дієсловом без -ing, а для рутини am узагалі не потрібне.",
    "Am working — про цей рік чи зараз (I'm working on 31st December this year). Sometimes — рутина → Simple.",
    "-ing без am не буває, а тут і не потрібне: sometimes → I work."),
  F("We aren't ___ (buy) a big tree this year.", ["buying"],
    "Після aren't — дієслово з -ing: we aren't buying. This year — тимчасово.",
    "Тут потрібне buying. На дошці було «We aren't buy» — після am / is / are + not дієслово завжди з -ing."),
  O("I'm not buying a big Christmas tree this year either",
    "Ваше речення з уроку. Порядок той самий, що в ствердженні, — лише + not: I'm not buying… Either — «теж» у запереченні, стоїть у кінці."),
  MA("Фрази з чату: з'єднайте з перекладом", [
      ["🏋️", "Heavy stuff weighs more.", "важкі речі важать більше"],
      ["🌙", "It's normal to work at night.", "нормально працювати вночі"],
      ["🔄", "It's a vicious circle.", "це замкнуте коло"],
      ["⚡", "It depends on how much energy you have.", "залежить від того, скільки є сил"]],
    "Фрази, які викладачка написала в чаті: weighs (gh не вимовляємо), it's normal to + дієслово, at night, a vicious circle — замкнуте, порочне коло, depend on — завжди з on."),
  L("His colleagues aren't celebrating either.", ["His colleagues aren't celebrating either.", "His colleagues are celebrating too.", "His colleague isn't celebrating either."], 0,
    "Речення з тексту про Джона: колеги теж не святкують. У запереченні «теж» — either, а не too.",
    "У реченні є aren't — це заперечення, тому в кінці either, а не too.",
    "У реченні colleagues — множина, тому aren't, а не isn't."),
  D("He isn't telling anyone about the big surprise.", ["He isn't telling anyone about the big surprise.", "He is not telling anyone about the big surprise."],
    "Останнє речення тексту про Джона: isn't + telling — Present Continuous. Сюрприз: 30 грудня вся родина їде в гори."),
  SG("👨‍💻 🛍️ 🌙 📦", "He isn't buying presents in shops — he ___ everything online at night.", ["is ordering", "orders", "ordering"], 0,
    "У тексті це лише цього грудня, тимчасово → Present Continuous: he's ordering everything online at night.",
    "Orders — для звички. Ви на уроці переказали «he buys some presents in online», але в тексті цей грудень особливий → is ordering. І online — без in.",
    "-ing без is не буває: he is ordering."),
  VS("👩 🎄 📦 🚚", ["She isn't decorating the tree — we're moving.", "She doesn't decorating the tree — we're moving.", "She isn't decorating the tree — we moving."], 0,
    "Ваше речення з уроку: цього року дружина не прикрашає ялинку, бо ви переїжджаєте. Обидві частини — Continuous: isn't decorating, we're moving.",
    "Doesn't + -ing не буває: або doesn't decorate (звичка), або isn't decorating (цього року).",
    "-ing без are не буває: we're moving. На уроці прозвучало «she moving» — без be."),
  HP("Usually, I have an office party, but this year I'm not attending it.", [["🏢 🎉 🙅", "цього року людина не йде на офісну вечірку"], ["🏢 🎉 🥳", "людина веселиться на офісній вечірці"], ["🏠 🎂 👨‍👩‍👧", "людина святкує день народження вдома"]], 0,
    "I'm not attending it — цього року не йду на офісну вечірку. Attend — бути присутнім і брати участь у події.",
    "У реченні I'm not attending — заперечення: цього року людина не йде.",
    "У реченні office party, а не день народження вдома."),
]/*V1_END*/;

LESSONS.push({
  id: "presentcont5",
  title: "Present Continuous: заперечення й this year",
  short: "Present Continuous: заперечення",
  subtitle: "Урок 21 · Заняття 16 грудня · заперечення в Present Continuous, isn't happy — не Continuous, Usually… but this year I'm not…, have a party і attend, spot the mistakes, розмова про переїзд",
  summary: "Текст про Джона: шукаємо заперечення й пастку «isn't happy», заперечення будуємо як ствердження + not, usually — Simple, this year — Continuous (з кольорами з дошки), have a party, throw a party і attend, ваші приклади, Spot the mistakes і чотири типові пастки, either, розмова про переїзд і замкнуте коло та ваші помилки з уроку.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li><b>Usually — Simple, this year — Continuous:</b> <i>Usually John's wife <mark>buys</mark> all the presents. This year she <mark>isn't buying</mark> them.</i></li>
        <li><b>Заперечення будуємо так само, як ствердження</b>, — лише додаємо not після am / is / are: <i>He is buying… → He <mark>isn't buying</mark>…</i> Порядок той самий: хто → дія → усе про цю дію. Питання будуються інакше.</li>
        <li><b>isn't happy — це не Continuous.</b> Дивіться на слово після not: є -ing — Continuous (<i>He <mark>isn't decorating</mark> the flat</i>); прикметник чи місце — просто be (<i>His wife <mark>isn't happy</mark></i>).</li>
        <li><b>I'm not — єдине заперечення, де not пишемо окремо</b> (amn't немає, див. урок 19). Але й тут not тримається за am: <i>I<mark>'m not ignoring</mark> you.</i></li>
        <li><b>Не змішуйте два часи:</b> <s>doesn't coming</s> → <i>isn't coming</i> (план, цього року) або <i>doesn't come</i> (звичка).</li>
        <li><b>sometimes, never — рутина → Simple:</b> <i>I <mark>sometimes work</mark> on 31st December. I <mark>never send</mark> cards.</i></li>
        <li><b>«Теж» у запереченні — either:</b> <i>I'm not buying a big tree this year <mark>either</mark>.</i> (у ствердженні — too)</li>
        <li><b>know — стан, тільки Simple</b> (<i>I know chemistry</i>, а не <s>I'm knowing</s>); <b>have a party — дія</b>, тож можна Continuous: <i>We <mark>aren't having</mark> a party this year.</i></li></ul>` },
    { title: "Guided discovery: грудень Джона", html: `
      <p>Викладачка дала короткий текст про Джона, у якого цей грудень зовсім не схожий на звичайний. Завдання — знайти всі речення з not / n't і перевірити, чи всі вони в Present Continuous.</p>
      <p class="hint"><b>На дошці:</b><br>
        • What's John's surprise?<br>
        • Find all the sentences with not / n't. How many are there?<br>
        • Are they all in Pr. Continuous? Look at the words before not. What are they every time?</p>
      <p class="hint">This December is very different for John. Usually he loves the holidays, but this year he's extremely busy. His team is launching a new app in January, so he <mark>isn't taking</mark> any days off. His colleagues <mark>aren't celebrating</mark> either. They're all working on the launch.<br><br>
        He <mark>isn't decorating</mark> the flat, and his wife <b>isn't happy</b> <small>(не Continuous)</small>.<br>
        – "We <mark>aren't spending</mark> any time together!" she says.<br>
        – "C'mon. I<mark>'m not ignoring</mark> you," John answers. – "I'm just working a lot these days."<br><br>
        But John has a secret plan. He <mark>isn't buying</mark> presents in shops – he's ordering everything online at night. And he <mark>isn't telling</mark> anyone about the big surprise: on 30th December, the whole family is going to the mountains!</p>
      <p><b>Що знайшли</b></p>
      <table class="mtable"><tr><th>№</th><th>Речення</th><th>Перед not</th><th>Після not</th><th>Continuous?</th></tr>
        <tr><td>1</td><td><i>He isn't buying presents in shops.</i></td><td>is</td><td>buying</td><td>✓</td></tr>
        <tr><td>2</td><td><i>His colleagues aren't celebrating either.</i></td><td>are</td><td>celebrating</td><td>✓</td></tr>
        <tr><td>3</td><td><i>He isn't decorating the flat.</i></td><td>is</td><td>decorating</td><td>✓</td></tr>
        <tr><td>4</td><td><i>We aren't spending any time together!</i></td><td>are</td><td>spending</td><td>✓</td></tr>
        <tr><td>5</td><td><i>He isn't taking any days off.</i></td><td>is</td><td>taking</td><td>✓</td></tr>
        <tr><td>6</td><td><i>He isn't telling anyone about the big surprise.</i></td><td>is</td><td>telling</td><td>✓</td></tr>
        <tr><td>7</td><td><i>I'm not ignoring you.</i></td><td>am</td><td>ignoring</td><td>✓ <small>(not — окремим словом)</small></td></tr>
        <tr><td>8</td><td><i>His wife isn't happy.</i></td><td>is</td><td>happy — прикметник</td><td><b>✗ просто be</b></td></tr></table>
      <p>Усього 8 заперечень, 7 із них — Present Continuous. Перед not щоразу стоїть is, are або am — «помічник» (helper word), за який not і тримається (not is clingy — урок 19). Сюрприз Джона: 30 грудня вся родина їде в гори, а подарунки він замовляє онлайн уночі.</p>
      <div class="pair"><div><div class="tag">Питання викладачки</div>His wife isn't happy — це Continuous?</div>
      <div><div class="tag">Ваша відповідь</div>"No… We don't have ING." — Саме так. Викладачка: тут узагалі немає дії — це просто факт: дружина незадоволена. На дошці це речення виділили іншим кольором.</div></div>
      <div class="pair"><div><div class="tag">Питання викладачки</div>Чому I'm not, а не одне слово, як isn't чи aren't?</div>
      <div><div class="tag">Ваша відповідь</div>"We don't have like one word I am not." — Так: форми amn't немає, тому I'm not — єдиний випадок, коли not пишемо окремим словом. Але він і тут «прилипає» до am: I'm not + -ing (<i>I'm not ignoring you</i>) або I'm not + прикметник (<i>I'm not tired</i>).</div></div>
      <p class="hint"><b>Структура.</b> Заперечення в будь-якому часі будуємо так само, як ствердження: хто → дія → усе про цю дію, — лише додаємо not. <i>He is buying presents online. → He isn't buying presents in shops.</i> У Present Simple not тримався за don't / doesn't, у Continuous — за is / are / am. А от питання завжди будуються інакше — до них дійдемо на наступних уроках.</p>
      <p class="hint">Викладачка спитала, чи знайома вам ситуація Джона: багато роботи й мало часу на родину. Ви відповіли: <i>It's a common problem for me.</i></p>` },
    { title: "isn't happy — це не Continuous", html: `
      <div class="pair"><div><div class="tag">Present Continuous: not + V-ing — дія</div><i>He <mark>isn't decorating</mark> the flat. · They <mark>aren't celebrating</mark>. · I<mark>'m not ignoring</mark> you.</i></div>
      <div><div class="tag">be + not + прикметник / місце — стан</div><i>His wife <mark>isn't happy</mark>. · I<mark>'m not tired</mark>. · The kids <mark>aren't at home</mark>.</i></div></div>
      <p>Подивіться на слово одразу після not. Є -ing — це Present Continuous, дія, яка зараз (або в цей період) не відбувається. Немає -ing — прикметник (happy, tired, ready), місце (at home) чи іменник — це просто дієслово be із запереченням, тобто стан чи факт. Як сказала викладачка: «we don't have an action at all, it's just a fact».</p>
      <p class="hint">Не додавайте -ing до прикметників: <i>The kids aren't hungry</i>, а не <s>aren't being hungry</s>. І не губіть -ing у дієсловах: <i>She isn't cooking</i>, а не <s>She isn't cook</s>.</p>
      <p><b>Continuous чи просто be?</b></p>
      <ol>
        <li>The shops aren't open today.</li>
        <li>The shops aren't opening today.</li>
        <li>My son isn't sleeping.</li>
        <li>My son isn't sleepy.</li>
        <li>We aren't ready for New Year.</li>
        <li>We aren't preparing for New Year this year.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>be</mark> <small>(open — прикметник: магазини зачинені)</small></li>
          <li><mark>Continuous</mark> <small>(сьогодні не відчиняються)</small></li>
          <li><mark>Continuous</mark> <small>(не спить)</small></li>
          <li><mark>be</mark> <small>(sleepy — сонний)</small></li>
          <li><mark>be</mark> <small>(ready — прикметник)</small></li>
          <li><mark>Continuous</mark></li></ol></details>` },
    { title: "Usually — Simple, this year — Continuous", html: `
      <p>Controlled practice: у кожному реченні спершу звичка (usually), а потім — що цього року інакше. Другу частину треба було поставити в заперечення.</p>
      <p><b>Complete the sentences with negatives:</b></p>
      <table class="mtable"><tr><th>№</th><th>Речення</th><th>Відповідь</th><th>Чому</th></tr>
        <tr><td>1</td><td><i>Usually John's wife buys all the presents. This year she ___ (buy) them.</i></td><td><b>isn't buying</b></td><td>this year — лише цього року; wife = she → isn't</td></tr>
        <tr><td>2</td><td><i>Usually the kids decorate the tree. This year they ___ (decorate) it — the tree is still in the box.</i></td><td><b>aren't decorating</b></td><td>kids = they → aren't</td></tr>
        <tr><td>3</td><td><i>Usually I send cards to everyone. This year I ___ (send) any cards.</i></td><td><b>'m not sending</b></td><td>I → am not (I'm not), не amn't</td></tr>
        <tr><td>4</td><td><i>Usually our office has a big party. This year we ___ (have) a party.</i></td><td><b>aren't having</b></td><td>have a party — дія, тому -ing можливе (див. наступний розділ)</td></tr>
        <tr><td>5</td><td><i>Usually my mom cooks ten dishes. This year she ___ (cook) so much.</i></td><td><b>isn't cooking</b></td><td>so much — так багато</td></tr>
        <tr><td>6</td><td><i>Usually my friends come to my place. This year they ___ (come) — they're going abroad.</i></td><td><b>aren't coming</b></td><td>they're going abroad — інший план, теж Continuous</td></tr></table>
      <p class="hint"><b>Кольори на дошці.</b> Викладачка розфарбувала речення 1–2: <b>блакитним</b> — звичка (<i>Usually … buys / decorate</i>), <b>помаранчевим</b> — <i>this year</i>, <b>зеленим</b> — заперечення в Continuous (<i>isn't buying / aren't decorating</i>). Розфарбовуйте так і свої речення: якщо біля usually / normally опинилося -ing — це сигнал помилки.</p>
      <div class="pair"><div><div class="tag">Ваші слова</div>"I lose connection with this." (тобто: загубив зв'язок, не бачу логіки)</div>
      <div><div class="tag">Пояснення викладачки</div>Usually she <b>buys</b> — це звично, тому нічого не змінюємо: просто Present Simple. Але this year, тільки цього року, через якусь причину — це тимчасово, тому they <b>aren't decorating</b>. Якщо normally чи usually — Present Simple. Якщо this year, only these days — Continuous.</div></div>
      <div class="pair"><div><div class="tag">Ви сказали</div>"Sometimes I'm work… I think it's changing situation, so I need to use not simple."</div>
      <div><div class="tag">Відповідь</div>Ні: sometimes — це рутина, повторювана дія. Іноді працюєте 31-го, іноді ні — і так щороку. Тому <i>I <mark>sometimes work</mark> on 31st December</i> — без am, і sometimes стоїть перед дієсловом (урок 18). Про цей рік — Continuous: <i>Are you working on 31st December this year?</i> Ваша відповідь «<i>I don't know my future. Maybe I will, maybe not</i>» — викладачка: "you said it very nicely and very correctly".</div></div>
      <div class="pair"><div><div class="tag">Ви сказали</div>"I don't completely understand the rules… For me, it's very blurry."</div>
      <div><div class="tag">Відповідь</div>Викладачка: "the lines between them are blurred" — і пообіцяла приділити цьому більше часу на наступному уроці та в домашньому. Поки — коротка шпаргалка нижче.</div></div>
      <p><b>Шпаргалка</b></p>
      <table class="mtable"><tr><th>Present Simple</th><th>Present Continuous</th></tr>
        <tr><td><i>usually, normally, every year, sometimes, never, always</i> — звичка, рутина</td><td><i>this year, this December, today, these days, right now</i> — лише зараз / цього разу, тимчасово</td></tr>
        <tr><td>факти й стан: <i>I know… I have a car. I like…</i></td><td>план на конкретну подію: <i>My sister isn't coming to the party. On 30th December, the whole family is going to the mountains.</i></td></tr>
        <tr><td>заперечення: <i>don't / doesn't + V</i></td><td>заперечення: <i>I'm not / isn't / aren't + V-ing</i></td></tr></table>
      <p class="hint">Детальніше — урок 16 (чотири випадки Continuous) і урок 17 (маркери).</p>
      <p><b>Usually чи this year?</b></p>
      <ol>
        <li>Usually my brother ___ (drive) to our parents' for New Year, but this year he ___ (not / drive) — he's working.</li>
        <li>We normally ___ (eat) at home on the 31st, but this year we ___ (go) to a restaurant.</li>
        <li>I sometimes ___ (work) at weekends.</li>
        <li>My parents ___ (not / visit) us this December.</li>
        <li>My wife never ___ (forget) anybody's birthday.</li>
        <li>Today, the shops ___ (not / close) early.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>drives</mark> / <mark>isn't driving</mark></li>
          <li><mark>eat</mark> / <mark>are going</mark></li>
          <li><mark>work</mark></li>
          <li><mark>aren't visiting</mark></li>
          <li><mark>forgets</mark></li>
          <li><mark>aren't closing</mark></li></ol></details>` },
    { title: "have a party чи have a car: стан і дія", html: `
      <p>have і am having ви вже розбирали в уроці 17. На цьому уроці викладачка пояснила те саме через state і dynamic verbs і додала нові вирази.</p>
      <div class="pair"><div><div class="tag">State verbs — стан, завжди те саме → без -ing</div><i>I <mark>know</mark> chemistry well.</i> — це факт. Не <s>I'm knowing chemistry</s>: "it doesn't make sense". <i>I <mark>have</mark> a car</i> — або маєте, або ні.</div>
      <div><div class="tag">Dynamic verbs — дія, процес → можна -ing</div><i>I swim every day. — I<mark>'m swimming</mark> right now.</i> · <i>I drive a car once a week. — I<mark>'m driving</mark> somewhere tonight.</i> · <i>We <mark>aren't having</mark> a party this year.</i></div></div>
      <p>Have буває і тим, і тим — ви так і відповіли: "can be both". <i>I have a car / I have a dog</i> — have = мати, стан, без -ing (ви самі сказали, що "I having a car" — "not correct"). А <i>we aren't having a party</i> — have = влаштовувати, дія, тому Continuous можливий. Викладачка запропонувала й заміни: <i>they aren't organising a party</i> або <i>they aren't throwing a party</i>.</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th><th>Приклад</th></tr>
        <tr><td><b>to throw a party</b></td><td>влаштувати вечірку (= organise a party)</td><td><i>They aren't throwing a party this year.</i></td></tr>
        <tr><td><b>to attend</b></td><td>бути присутнім на події й брати в ній участь</td><td><i>Usually, I have an office party, but this year I'm not attending it.</i></td></tr>
        <tr><td><b>to attend a lecture</b></td><td>бути на лекції: уважно слухати, брати участь</td><td><i>If you attend a lecture, you listen carefully and maybe take part.</i></td></tr>
        <tr><td><b>to go to the cinema</b></td><td>піти в кіно</td><td><i>This year we aren't going to the cinema.</i> (на уроці прозвучало «visit cinema»)</td></tr></table>
      <p class="hint"><b>attend</b> — про подію: <i>a lecture, a meeting, a party, a concert, a wedding</i>. Для місць кажемо <i>go to</i>: <i>go to the cinema, go to a museum</i> (або <i>visit a museum</i>). Ви запитали, що таке attend, — викладачка пояснила: це вищий рівень участі, ніж просто прийти (visit).</p>` },
    { title: "Ваші приклади: Usually I…, but this year I'm not…", html: `
      <p class="hint"><b>На дошці: Make your own examples:</b><br>
        Usually I…, but this year I'm not…. ; have a party – not attend it;<br>
        My wife normally …, but this year she isn't…. decorate the tree – moving</p>
      <table class="mtable"><tr><th>Речення</th><th>Звичка → Simple</th><th>Цього року → Continuous</th></tr>
        <tr><td><i>Usually, I have an office party, but this year I'm not attending it.</i></td><td>Usually, I <b>have</b></td><td>this year I<b>'m not attending</b></td></tr>
        <tr><td><i>My wife normally decorates the Christmas tree, but this year she isn't decorating it because we're moving.</i></td><td>normally <b>decorates</b></td><td><b>isn't decorating</b>; <b>we're moving</b></td></tr>
        <tr><td><small>(приклад про викладачку)</small> <i>She usually celebrates with her partner, but this year she isn't celebrating just with him — she's celebrating with friends too.</i></td><td>usually <b>celebrates</b></td><td><b>isn't celebrating</b>; <b>is celebrating</b></td></tr>
        <tr><td><small>(з розмови)</small> <i>Usually, we go to the cinema, but this year we aren't going.</i></td><td><b>go</b></td><td><b>aren't going</b></td></tr>
        <tr><td><small>(викладачка про себе)</small> <i>I don't like loud celebrations, but this year I'm doing it differently — I'm celebrating with a lot of people.</i></td><td><b>don't like</b></td><td><b>I'm doing</b>, <b>I'm celebrating</b></td></tr></table>
      <p class="hint">Ви спершу сказали <s>my wife normally decorating</s>. Викладачка: "If you say my wife normally does something, should you have -ing? No." Normally — звичка → <i>decorates</i> (wife = she → -s). І друга частина: <s>she moving</s> → <i>we're moving</i> — -ing лише з am / is / are.</p>
      <p class="hint">have a party – not attend it: ви почали "this year I'm not have a party". Після I'm not — дієслово з -ing: <i>this year I'm not attending it</i>.</p>
      <p class="hint">Про кіно: ви сказали "this year I'm afraid that we don't watch this movie". Викладачка: "because it's this year… it should be continuous" — і ви виправились: <i>this year we are not visiting the cinema</i>. Природніше: <i>we aren't going to the cinema</i>.</p>
      <p class="hint">Речення про викладачку ви склали самі й правильно поставили -s: <i>usually celebrates</i>. На дошці друга частина — "…she isn't celebrating with her bf, she is celebrating with friends" (bf = boyfriend); викладачка пояснила, що святкуватиме у великій компанії — і з партнером, і з друзями.</p>
      <p class="hint">Xmas — коротке неформальне написання Christmas (на дошці — "the Xmas tree").</p>` },
    { title: "Spot the mistakes", html: `
      <p>Знайдіть помилку й виправте. На уроці встигли речення 1–4 і до кожного склали правдиве речення про себе. Речення 5–8 не встигли — зробіть їх тут.</p>
      <table class="mtable"><tr><th>№</th><th>З помилкою</th><th>Правильно</th><th>Що не так</th><th>Ваше речення</th></tr>
        <tr><td>1</td><td><s>I not working on 31st December.</s></td><td>I<b>'m not</b> working on 31st December.</td><td>not сам не стоїть — потрібне am</td><td><i>I <mark>sometimes work</mark> on 31st December.</i> — sometimes, рутина → Simple, без am</td></tr>
        <tr><td>2</td><td><s>My sister don't coming to the party.</s></td><td>My sister <b>isn't coming</b> to the party.</td><td>don't — із Simple, -ing — із Continuous; sister = she; вечірка — її план → Continuous</td><td>—</td></tr>
        <tr><td>3</td><td><s>We aren't buy a big tree this year.</s></td><td>We aren't <b>buying</b> a big tree this year.</td><td>після aren't — V-ing</td><td><i>I'm not buying a big Christmas tree this year <mark>either</mark>.</i></td></tr>
        <tr><td>4</td><td><s>I amn't sending cards this year.</s></td><td>I<b>'m not</b> sending cards this year.</td><td>amn't не буває (урок 19)</td><td><i>I <mark>never send</mark> cards for the holidays.</i></td></tr></table>
      <p class="hint">Речення 2 ви спершу виправили на <s>doesn't coming</s>. Викладачка: "you have connected simple and continuous. Doesn't is from simple, but coming is from continuous." Потім ви самі сказали правильно: <i>My sister isn't coming to the party.</i> Майбутня вечірка — це її план, тож Continuous.</p>
      <p class="hint"><b>either</b> — «теж» у запереченні, у кінці речення. Викладачка спершу сказала "this year, too", а потім виправилась: "I don't do it either". Так і на дошці: <i>…this year either</i>. У тексті про Джона те саме: <i>His colleagues aren't celebrating either.</i> І приклад з дошки New Year's plans: <i>I'm not visiting my parents, and I'm not staying at home either.</i></p>
      <p class="hint"><b>never</b> стоїть перед дієсловом, а дієслово — у базовій формі: <i>I never send</i>. Викладачка: "the right position of never and just the base form of a verb. Good." (На дошці — "card"; правильно — <i>cards</i>.)</p>
      <p class="hint">Про ялинку: штучної у вас немає, а останні роки ви купуєте маленьку, на стіл. Це звичка → Simple: <i>We usually buy a tiny tree for the table.</i> А <i>we're buying</i> — це про цей рік чи зараз.</p>
      <p><b>Речення 5–8 — на уроці не встигли</b></p>
      <ol start="5">
        <li>My kids isn't sleeping — they're waiting for presents.</li>
        <li>He doesn't wearing his Christmas sweater today.</li>
        <li>Our office not closing for the holidays.</li>
        <li>I'm not cook this year — we're ordering food.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol start="5">
          <li>My kids <mark>aren't</mark> sleeping — they're waiting for presents. <small>kids = they → aren't</small></li>
          <li>He <mark>isn't wearing</mark> his Christmas sweater today. <small>today → Continuous; doesn't + -ing не буває</small></li>
          <li>Our office <mark>isn't closing</mark> for the holidays. <small>not сам не стоїть; office = it → isn't</small></li>
          <li>I'm not <mark>cooking</mark> this year — we're ordering food. <small>після I'm not — V-ing</small></li></ol></details>
      <p><b>Чотири пастки</b></p>
      <table class="mtable"><tr><th>Пастка</th><th>Приклад</th><th>Як правильно</th></tr>
        <tr><td>not без помічника</td><td><s>I not working</s> · <s>Our office not closing</s></td><td>I'm not working · Our office isn't closing</td></tr>
        <tr><td>don't / doesn't + -ing: змішали два часи</td><td><s>My sister don't coming</s> · <s>He doesn't wearing</s></td><td>isn't coming · isn't wearing <small>(або doesn't come / doesn't wear — для звички)</small></td></tr>
        <tr><td>помічник є, а -ing немає</td><td><s>We aren't buy</s> · <s>I'm not cook</s></td><td>aren't buying · I'm not cooking</td></tr>
        <tr><td>помічник не той</td><td><s>My kids isn't</s> · <s>I amn't</s></td><td>My kids aren't · I'm not</td></tr></table>` },
    { title: "Розмова: переїзд, важкі речі й замкнуте коло", html: `
      <p><b>Питання викладачки:</b></p>
      <ul>
        <li><i>Have you finished your move?</i></li>
        <li><i>Who takes a more active part, you or your wife?</i></li>
        <li><i>How relevant is John's situation in your life?</i></li>
        <li><i>Do you sometimes hear exclamations like "We aren't spending any time together!"?</i></li>
        <li><i>Do you sometimes compensate for your overworked hours with some nice time together?</i></li>
        <li><i>Do you have a habit of sending cards for Christmas or New Year?</i></li>
        <li><i>Who usually buys presents in your family, and who's doing it this year?</i></li></ul>
      <p><b>Корисні фрази</b> — виправлені версії того, що прозвучало:</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th></tr>
        <tr><td><i>It's a very hard move: we have a lot of boxes.</i></td><td>Переїзд дуже важкий: у нас купа коробок.</td></tr>
        <tr><td><i>During the first four days, we unpacked only about half of the boxes.</i></td><td>За перші чотири дні ми розпакували лише половину коробок. <small>unpack — розпаковувати речі після переїзду; unbox — розпакувати нову покупку</small></td></tr>
        <tr><td><i>Unpacking always takes much more time than packing and moving.</i></td><td>Розпаковуватися завжди довше, ніж пакуватися й перевозити речі. <small>(думка викладачки)</small></td></tr>
        <tr><td><i>What a <mark>pain in the neck</mark>!</i></td><td>Яка морока! <small>(викладачка: "I can understand what a pain in the neck it is")</small></td></tr>
        <tr><td><i>My wife has more clothes, but I have more <mark>heavy stuff</mark>: monitors, a TV, a computer and a big 3D printer.</i></td><td>У дружини більше одягу, а в мене більше важких речей.</td></tr>
        <tr><td><i>Heavy stuff <mark>weighs</mark> more than other things.</i></td><td>Важкі речі важать більше. <small>(з чату)</small></td></tr>
        <tr><td><i>In weight, I have more than her, but <mark>overall</mark> it's <mark>fifty-fifty</mark>.</i></td><td>За вагою в мене більше, але загалом — навпіл.</td></tr>
        <tr><td><i>It's <mark>a common problem</mark> for me.</i></td><td>Для мене це звична проблема.</td></tr>
        <tr><td><i>For me, <mark>it's normal to work at night</mark>.</i></td><td>Для мене нормально працювати вночі. <small>(з чату)</small></td></tr>
        <tr><td><i>It's <mark>a vicious circle</mark>.</i></td><td>Це замкнуте (порочне) коло. <small>(з чату)</small></td></tr>
        <tr><td><i>It <mark>depends on</mark> how much energy you have.</i></td><td>Залежить від того, скільки в тебе сил. <small>(з чату)</small></td></tr>
        <tr><td><i>You can look for some <mark>low-prep</mark> options: board games or a movie at home.</i></td><td>Можна знайти щось, що не потребує підготовки: настільні ігри чи фільм удома. <small>(порада викладачки)</small></td></tr>
        <tr><td><i>Being <mark>burnt out</mark> is also common.</i></td><td>Вигорання — теж звична річ.</td></tr>
        <tr><td><i>I <mark>never noticed</mark>.</i></td><td>Я ніколи не помічав. <small>(з чату — коли викладачка спитала, що дружина цього року робить інакше)</small></td></tr>
        <tr><td><i>The lines between them are <mark>blurred</mark>. / For me, it's <mark>blurry</mark>.</i></td><td>Межа між ними розмита.</td></tr></table>
      <p class="hint"><b>weighs.</b> Викладачка: у weigh / weighs / weighing звуку t немає — пишемо W-E-I-G-H-S. Згадайте бокс: "…weighing in at 120 kilograms". А <b>weight</b> — іменник «вага» — з t. Не плутайте: це дуже поширена помилка.</p>
      <p class="hint"><b>heavy, не heavily.</b> Heavy — прикметник (heavy stuff, heavy boxes); heavily — прислівник, тут не підходить. Ви виправились самі: "heavy stuff".</p>
      <p class="hint"><b>a vicious circle.</b> Ви описали ситуацію словами "like circle without end": щось заважає вийти з дому, від цього немає сил — і так щодня. Викладачка дала англійський вираз: <i>It's a vicious circle</i> — замкнуте, порочне коло.</p>` },
    { title: "Ваші помилки з уроку", html: `
      <h3 style="margin-top:4px">Виправили на уроці</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>I have more heavily stuff… that's weight more than other stuff</s></td><td>I have more <mark>heavy</mark> stuff. Heavy stuff <mark>weighs</mark> more than other things.</td><td>heavy — прикметник; weighs — дієслово «важить», без звуку t; weight — іменник «вага»</td></tr>
        <tr><td><s>for me it's normally work like on the night</s></td><td>For me, it's <mark>normal to work at night</mark>.</td><td>it's + прикметник normal + to + дієслово; вночі — at night</td></tr>
        <tr><td><s>it's like circle without end</s></td><td>It's <mark>a vicious circle</mark>.</td><td>готовий вираз — замкнуте, порочне коло</td></tr>
        <tr><td><s>it depends of your…</s></td><td>It <mark>depends on</mark> how much energy you have.</td><td>depend — тільки з on</td></tr>
        <tr><td><s>Usually John's wife buy all the presents. This year she is buying them.</s></td><td>Usually John's wife <mark>buys</mark> all the presents. This year she <mark>isn't buying</mark> them.</td><td>wife = she → buys; завдання було на заперечення: isn't buying</td></tr>
        <tr><td><s>this year I'm afraid that we don't watch this movie</s></td><td>This year, I'm afraid we <mark>aren't going</mark> to the cinema.</td><td>this year → Continuous (викладачка: "it should be continuous"); у кіно — go to the cinema, не visit cinema</td></tr>
        <tr><td><s>they need for for least two years for produce new part</s></td><td>They need <mark>at least</mark> two years <mark>to produce a new</mark> part.</td><td>мета → to + дієслово (не for); at least — щонайменше; a new part</td></tr>
        <tr><td><s>my wife normally decorating the tree, but this year she isn't because she moving</s></td><td>My wife normally <mark>decorates</mark> the Christmas tree, but this year she <mark>isn't decorating</mark> it because <mark>we're moving</mark>.</td><td>normally → Simple з -s; -ing лише з am / is / are</td></tr>
        <tr><td><s>usually I have a party in my work, but this year I'm not have a party</s></td><td>Usually, I have <mark>an office party</mark>, but this year <mark>I'm not attending</mark> it.</td><td>at work / an office party; після I'm not — V-ing</td></tr>
        <tr><td><s>but this year isn't celebrate</s></td><td>but this year <mark>she isn't celebrating</mark></td><td>потрібні підмет she і -ing</td></tr>
        <tr><td><s>sometimes I'm work</s></td><td>I <mark>sometimes work</mark> on 31st December.</td><td>sometimes — рутина → Simple, без am; sometimes — перед дієсловом</td></tr>
        <tr><td><s>my sister doesn't coming to the party</s></td><td>My sister <mark>isn't coming</mark> to the party.</td><td>doesn't — із Simple, coming — із Continuous; план → isn't coming (ви самі виправились)</td></tr></table>
      <h3 style="margin-top:18px">З розмови — виправляємо тут</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>it's very hard move</s></td><td>It's <mark>a</mark> very hard move. / Moving is really hard.</td><td>move (переїзд) — злічуване: a move</td></tr>
        <tr><td><s>we after four days in your apartment we only unbox maybe half of these boxes</s></td><td>During the first four days in <mark>our</mark> new flat, we <mark>unpacked</mark> only about half of the boxes.</td><td>your → our; після переїзду — unpack (unbox — про нову покупку); минуле → unpacked</td></tr>
        <tr><td><s>i have also 3d printer very big</s></td><td>I <mark>also have a very big</mark> 3D printer.</td><td>also — перед дієсловом; a; прикметник — перед іменником</td></tr>
        <tr><td><s>maybe in weight i have more than she… in overall it's maybe 50 50</s></td><td>In weight, I have more than <mark>her</mark> (than she <mark>does</mark>), but <mark>overall</mark> it's fifty-fifty.</td><td>після than — her або she does; overall — без in</td></tr>
        <tr><td><s>Common problem for me.</s></td><td><mark>It's a</mark> common problem for me.</td><td>в англійському реченні потрібні підмет і дієслово: It's…</td></tr>
        <tr><td><s>previously when I don't have a wife I have time for this but now I don't have this time</s></td><td>Before, when I <mark>didn't have</mark> a wife, I <mark>had</mark> time for this, but now I <mark>don't</mark>.</td><td>про минуле — Past Simple; у кінці не повторюємо: but now I don't</td></tr>
        <tr><td><s>I have some proposition, like maybe on holidays or weekends, I try to go outside of our apartment</s></td><td>I have some <mark>ideas</mark>: on holidays or <mark>at</mark> weekends, I try to <mark>go out</mark>.</td><td>proposition — офіційна (ділова) пропозиція; тут ideas / suggestions; go out — вийти кудись</td></tr>
        <tr><td><s>if you live in these conditions for so long time… you don't have energy to make something, you want only to sleep</s></td><td>if you live in these conditions <mark>for so long</mark>… you don't have <mark>the</mark> energy <mark>to do anything</mark> — you <mark>only want</mark> to sleep</td><td>for so long / for such a long time; do anything (make — створювати); only — перед дієсловом</td></tr>
        <tr><td><s>he wants to go to the mountains with whole family</s></td><td>He wants to go to the mountains with <mark>his</mark> whole family.</td><td>whole — з his / the: the whole family</td></tr>
        <tr><td><s>not only he buys some presents in online… because he doesn't have time at the day so he has only opportunity to choose some presents in online shops</s></td><td>He<mark>'s</mark> also <mark>ordering</mark> presents <mark>online</mark>, because he doesn't have time <mark>during the day</mark> — online shops are his <mark>only option</mark>.</td><td>online — без in; during the day; his only option; у тексті це лише цей грудень → he's ordering</td></tr>
        <tr><td><s>I don't separate these.</s></td><td>I <mark>can't tell them apart</mark>.</td><td>розрізняти — tell apart</td></tr>
        <tr><td><s>She also don't like decorating</s></td><td>She <mark>doesn't</mark> like decorating <mark>either</mark>.</td><td>she → doesn't; «теж не» — either у кінці</td></tr>
        <tr><td><s>even before the war i don't like parties</s></td><td>Even before the war, I <mark>didn't like</mark> parties.</td><td>про минуле — didn't</td></tr>
        <tr><td><s>this party was in last Friday… so I don't go to this party because we afraid…</s></td><td>The party was <mark>last Friday</mark>… so I <mark>didn't go</mark> because we <mark>were afraid</mark>…</td><td>last Friday — без in; минуле → didn't go; afraid — прикметник → were afraid</td></tr>
        <tr><td><s>i guess we have one part every two years</s></td><td>I guess a new part <mark>comes out</mark> every two years.</td><td>come out — виходити (про фільм, книжку)</td></tr>
        <tr><td><s>we have two days for go to the movie</s></td><td>we have two days <mark>to go</mark> to the cinema</td><td>мета → to + дієслово, не for + дієслово</td></tr>
        <tr><td><s>we don't know we need to go to watch movie or we need to stay at home… more safely that cinema</s></td><td>we don't know <mark>whether to go</mark> to the cinema <mark>or stay</mark> at home… <mark>safer than</mark> the cinema</td><td>whether to… or… — чи…, чи…; safe — прикметник → safer; порівняння — than (не that)</td></tr>
        <tr><td><s>I don't like a party</s></td><td>I don't like <mark>parties</mark>.</td><td>про вечірки взагалі — множина без a</td></tr>
        <tr><td><s>I lose connection with this</s></td><td><mark>I'm lost.</mark> / I don't <mark>see the connection</mark>.</td><td>загубили нитку — I'm lost</td></tr>
        <tr><td><s>I don't have artificial but maybe last five years we have small, like we're buying some small trees</s></td><td>I don't have an artificial <mark>one</mark>. We <mark>usually buy</mark> a tiny tree for the table.</td><td>an artificial one; звичка → Simple (we're buying — про цей рік)</td></tr>
        <tr><td><s>when I need to choose continuous and when I need to choose present</s></td><td>when to choose <mark>Present Continuous</mark> and when to choose <mark>Present Simple</mark></td><td>present — це обидва часи; уточнюйте Simple</td></tr></table>
      <p><b>Що вже виходить:</b></p>
      <ul>
        <li><i>Heavy stuff</i> ✓ <small>виправили heavily самі</small></li>
        <li><i>If his family likes mountains, why not?</i> ✓ <small>likes з -s</small></li>
        <li>Усі заперечення в тексті знайшли самі: <i>He isn't buying presents in shops. His colleagues aren't celebrating either. He isn't decorating the flat. We aren't spending any time together. He isn't taking any days off. He isn't telling anyone about the big surprise. I'm not ignoring you.</i> ✓</li>
        <li>«isn't happy» — <i>We don't have ING</i> ✓ <small>точно</small></li>
        <li><i>They aren't decorating it. I am not sending any cards. We aren't having a party. She isn't cooking so much. They aren't coming — they are going abroad.</i> ✓</li>
        <li><i>I have a car</i> ✓ <small>have = мати, без -ing</small></li>
        <li><i>I don't like decorating the tree.</i> ✓ <small>викладачка: "I love how you said it"</small></li>
        <li><i>She doesn't have so much time for this.</i> ✓ <small>doesn't have</small></li>
        <li><i>It's not changing.</i> ✓</li>
        <li><i>…usually celebrates with her partner</i> ✓ <small>usually + -s</small></li>
        <li><i>Maybe I will, maybe not.</i> ✓ <small>викладачка: "you said it very nicely and very correctly"</small></li>
        <li><i>My sister isn't coming to the party.</i> ✓ <small>виправились самі</small></li>
        <li><i>We aren't buying a big tree this year. I am not buying a big tree this year. I am not sending cards this year.</i> ✓</li>
        <li><i>I never send cards.</i> ✓ <small>never на своєму місці</small></li></ul>` },
    { title: "Speak out", html: `
      <p>Відповідайте вголос, 30–60 секунд на питання. Слідкуйте: usually / sometimes / never — Simple; this year / this December / tonight — Continuous; у запереченні not завжди з помічником, а в кінці — either.</p>
      <table class="mtable"><tr><th>Питання</th><th>Приклад відповіді</th></tr>
        <tr><td>1. Have you finished your move? Who takes a more active part, you or your wife?</td><td><i>Not yet. It's a very hard move: during the first four days, we unpacked only half of the boxes. My wife has more clothes, but I have more heavy stuff — and heavy stuff weighs more. Overall, it's fifty-fifty.</i></td></tr>
        <tr><td>2. How relevant is John's situation in your life?</td><td><i>It's a common problem for me. Before, it was normal for me to work at night, but now I don't have this time.</i></td></tr>
        <tr><td>3. Do you usually work on 31st December? Are you working on 31st December this year?</td><td><i>I sometimes work on 31st December. This year I don't know yet — maybe I will, maybe I won't.</i></td></tr>
        <tr><td>4. Who usually decorates the tree in your family? Who's doing it this year?</td><td><i>Usually, my wife decorates the Christmas tree, but this year she isn't decorating it because we're moving.</i></td></tr>
        <tr><td>5. Do you buy a real Christmas tree, or do you have an artificial one?</td><td><i>I don't have an artificial one. We usually buy a tiny tree for the table, so I'm not buying a big tree this year either.</i></td></tr>
        <tr><td>6. Do you send cards for Christmas or New Year?</td><td><i>No, I never send cards for the holidays. I'm not sending any this year either.</i></td></tr>
        <tr><td>7. Do you usually have an office party? Are you going this year?</td><td><i>Usually, I have an office party, but this year I'm not attending it. I don't like parties.</i></td></tr>
        <tr><td>8. Do you have the energy for fun at the weekend?</td><td><i>It depends on how much energy I have. Sometimes it's a vicious circle: no energy, no rest, no energy again.</i></td></tr>
        <tr><td>9. <b>New Year's plans</b> (з дошки, на уроці не встигли). Хтось вгадує ваші плани — заперечуйте повним реченням: Are you visiting your parents? · Are you staying at home? · Is your family coming to your place? · Are your friends celebrating with you? · Are you cooking ten dishes?</td><td><i>No, I'm not visiting my parents, and I'm not staying at home either. · No, my family isn't coming. · No, my friends aren't celebrating with us. · No, I'm not cooking ten dishes — we're ordering food.</i></td></tr>
        <tr><td>10. Is the line between Present Simple and Present Continuous blurry for you? What helps you?</td><td><i>Yes, sometimes it's blurry. But I remember: usually — Simple, this year — Continuous. And I look at the word after not: if there's no -ing, it's just be.</i></td></tr></table>
      <p class="hint">Питання з Do / Does — відповідаємо в Simple (<i>Yes, I do / No, I don't</i>); з Are / Is + -ing — у Continuous (<i>No, I'm not / No, we aren't / No, she isn't</i>). Коротка ствердна відповідь — без скорочення: <i>Yes, I am</i> (урок 17).</p>` },
    { title: "Домашнє завдання", html: `
      <ul>
        <li>Пройдіть тест, який викладачка надіслала минулого разу (на початку уроку ви сказали, що ще не встигли). У ньому є діагностичні завдання на заперечення в Present Continuous — саме те, що було на цьому уроці.</li>
        <li>Викладачка трохи змінить наступне домашнє, щоб ще раз потренувати, коли Simple, а коли Continuous: ви сказали, що межа між ними для вас розмита.</li></ul>
      <p>Наступне заняття — у п'ятницю.</p>
      <p><b>Ще для практики:</b></p>
      <ul>
        <li>Виправте письмово речення <b>5–8 зі Spot the mistakes</b> (розділ вище) і звірте з відповідями.</li>
        <li><b>New Year's plans</b> (з дошки, на уроці не встигли): подумайте про свої справжні плани — <i>where? who with? what food? what are you doing at midnight?</i> Напишіть 5 заперечень, ніби відповідаєте на неправильні здогадки: <i>No, I'm not… / No, we aren't… / No, my wife isn't…</i> — і використайте різних людей: I, we, he / she, they. Зразок з дошки: <i>I'm not visiting my parents, and I'm not staying at home either.</i></li>
        <li>Напишіть <b>4 пари «Usually…, but this year… not…»</b> про себе й родину і розфарбуйте, як на дошці: звичку — блакитним, this year — помаранчевим.</li>
        <li>Знайдіть у будь-якому англійському тексті <b>3 заперечення з -ing і 3 — з прикметником</b> (як <i>isn't happy</i>) і поясніть собі різницю.</li>
        <li>Дайте вголос відповіді на питання з розділу <b>Speak out</b>.</li></ul>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Запис заняття 16 грудня: дошка викладачки — Guided discovery (текст про Джона з виділеними запереченнями), Controlled practice з кольорами, ваші приклади «Usually… but this year I'm not…» і Spot the mistakes (1–4 виправлено на уроці).</p><details><summary>Показати слайди уроку</summary><div class="source-images">${[[43, "Guided discovery: текст про Джона, заперечення знайдено"], [44, "Controlled practice: заперечення, кольори в 1–2"], [45, "Make your own examples: ваші речення й приклад про викладачку"], [46, "Spot the mistakes: 1–4 виправлено на уроці, 5–8 — для практики"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Дошка заняття 16 грудня: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: PRESENTCONT5_V1
});
