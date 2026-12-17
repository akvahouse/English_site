// Урок 20 на сайті (запис заняття 11.12.2026): розмовний урок без дошки — переїзд і оренда (landlord, tenant, lower your expectations), святковий настрій
// і expect чи wait, розмова про подарунки, hit the nail on the head, blanket чи duvet, tear – tore – torn, plot чи scenery, interested чи interesting, помилки з уроку.
// Тест (версія 1) вставляється між маркерами; версії 2–5 лежать у variants.js (EXTRA.holidaytalk).
const HOLIDAYTALK_V1 = /*V1_START*/[
  M("Many landlords lowered their ___ for new tenants.", ["rules", "requirements", "conditions", "requires"], 1,
    "Вимоги до орендарів — requirements: lower your requirements — знизити вимоги. Так викладачка виправила ваше «lower their rules for apartment».",
    "Rules — правила (гри, будинку). На уроці прозвучало саме «lower their rules», але вимоги, які ставлять орендарям, — requirements.",
    "Conditions — умови оренди: The conditions for renting are much better now. А знижують вимоги — requirements.",
    "Requires — дієслово (it requires). Після their потрібен іменник: requirements."),
  F("The ___ for renting are much better now.", ["conditions"],
    "Фраза з чату: The conditions for renting are much better now — умови оренди тепер набагато кращі. Саме слово conditions ви шукали на уроці, і викладачка його підказала.",
    "Тут потрібне conditions — умови (оренди, роботи). Слово в множині, тому are."),
  M("I don't feel the holiday ___ this year.", ["feelings", "spirit", "spirits", "tree"], 1,
    "Feel the holiday spirit — відчувати святковий настрій, «дух свята». Цю фразу викладачка надіслала в чат.",
    "На уроці прозвучало «holiday feelings». Так не кажуть: стала фраза — the holiday spirit.",
    "Spirits у множині — міцні напої або привиди. Святковий настрій — the holiday spirit, в однині.",
    "«Відчувати ялинку» не кажуть. Ялинка — a Christmas tree, а святковий настрій — the holiday spirit."),
  M("I don't ___ any presents this year.", ["wait", "expect", "expects", "wait that"], 1,
    "Expect — очікувати, розраховувати на щось. Так викладачка виправила ваше «I don't wait that someone gave me some presents». У запереченні — any.",
    "Wait (for) — чекати, поки щось станеться: wait for the bus. «Не розраховую на подарунки» — I don't expect any presents.",
    "Після don't дієслово без -s: don't expect.",
    "Wait that — калька з «чекаю, що…». Англійською так не кажуть: I don't expect any presents."),
  M("— Can self-care things be a good present? — Maybe for ___, yes.", ["womans", "woman's", "women", "woman"], 2,
    "Woman — жінка, women — жінки: множина без -s. Так викладачка виправила ваше «maybe for woman's».",
    "Форми womans немає: множина від woman — women.",
    "Woman's — «жінчин» (присвійна форма). Тут потрібна множина: for women.",
    "Woman — одна жінка, а тут ідеться про жінок загалом → women."),
  G("Вставте слово (одне зайве):", ["common", "obsessed", "useful", "silly", "broke"],
    ["We both love perfume — it's something we have in ___.", "These days, I'm ___ with one video game — I play it every evening.", "A watch is expensive, but it isn't very ___ for me.", "Mouthwash is a ___ present — not a very smart one."],
    ["common", "obsessed", "useful", "silly"],
    "Have in common — мати спільне. Be obsessed with — думати про щось увесь час (приклад викладачки). Useful — корисний (не usable). Silly — дурнуватий, «не дуже розумний» подарунок. Broke зайве: I'm broke — у мене немає грошей."),
  SG("🎁 🌸 🎯 😍", "The perfume wasn't on my friend's list, but she loves it — I hit the nail on the ___!", ["head", "middle", "hand"], 0,
    "Hit the nail on the head — дослівно «вдарити цвях по шляпці», як українське «влучити в яблучко». Цю ідіому викладачка надіслала в чат.",
    "На уроці прозвучало «like hit on the middle». В ідіомі — on the head: по шляпці цвяха.",
    "Hand — рука. В ідіомі — on the head."),
  F("He accidentally ___ (tear) my favourite blanket.", ["tore"],
    "Tear — tore — torn (рвати — порвав — порваний). Минулий час — tore. Tear тут звучить [teə], як bear, а не [tɪə], як «сльоза».",
    "Тут потрібне tore: tear — неправильне дієслово, форми teared немає."),
  MA("З'єднайте слова з чату з перекладом:", [
      ["🔑", "a landlord / a landlady", "власник / власниця, що здає житло"],
      ["🧳", "a tenant", "орендар, квартирант"],
      ["🛏️", "a duvet", "ковдра на ліжку"],
      ["🧺", "a blanket", "плед — на диван чи на пікнік"],
      ["📖", "a plot", "сюжет"],
      ["🏔️", "scenery", "краєвид"]],
    "Слова, які викладачка надіслала в чат: landlord / landlady здає житло, tenant його орендує; duvet — ковдра, blanket — плед; plot — сюжет, а scenery — не сценарій, а краєвид (= view)."),
  VS("🎮 ⏳ 🗓️ 🤩", ["I'm also waiting for the second part.", "I also waiting for the second part.", "I'm also waiting the second part."], 0,
    "Ви чекаєте на продовження гри в цей період — Present Continuous. Викладачка похвалила, що ви обрали саме цей час. Не забувайте am і for: wait for.",
    "На уроці прозвучало «So I also waiting». -ing без am не буває: I'm also waiting.",
    "Wait потребує for перед тим, на що чекаємо: waiting for the second part."),
  D("Why do they need two years for this?", ["Why do they need two years for this?", "Why do they need 2 years for this?"],
    "Питання з need будуємо з do: Why do they need…? На уроці прозвучало «why they need two years for this» — без do."),
  M("It's a story that ___ to play.", ["interested", "is interesting", "is interested", "interesting"], 1,
    "Interesting — прикметник, і перед ним потрібне is. -ing описує саму річ: історія цікава не лише вам, а більшості гравців. Це друге виправлення з чату: A story that is interesting to play.",
    "Interested — про людину, яка цікавиться, і без be не буває. Історія — interesting.",
    "Is interested кажуть про людину (you are interested). Історія сама нічим не цікавиться — вона interesting.",
    "Прикметник без be не буває — як не кажемо I tired чи I interested. Потрібне is interesting."),
  SO("-ed чи -ing?", ["як почувається людина (-ed)", "яка річ чи подія (-ing)"], [
      ["I'm interested in this game.", 0],
      ["The story is interesting to watch and play.", 1],
      ["I'd be disappointed to get mouthwash.", 0],
      ["Mouthwash is a disappointing present.", 1],
      ["I was a bit shocked to see the trailer.", 0],
      ["It was the most heartbreaking part of the game.", 1]],
    "-ed — що відчуває людина: interested, disappointed, shocked. -ing — яка сама річ чи подія: interesting, disappointing, heartbreaking. Усі ці слова — прикметники, тож перед ними завжди be."),
  O("What does silly mean",
    "У питанні з mean потрібне does: What does … mean? На уроці прозвучало «What means silly?» і «What means blanket?». А ваше What do you mean when you say «tore»? — правильне."),
  L("He or she has twelve months to save money.", ["He or she has twelve months to save money.", "He or she have twelve months to save money.", "He and she have twelve months to save money."], 0,
    "Ваша ідея з уроку: дайте wish list на початку року, і в людини буде 12 місяців, щоб зібрати гроші. He or she — одна людина → has. Так викладачка виправила ваше «she or he have».",
    "He or she — одна людина (він або вона), тому has, а не have.",
    "У реченні or (або), а не and. Одна людина → has."),
]/*V1_END*/;

LESSONS.push({
  id: "holidaytalk",
  title: "Розмова про свята й подарунки",
  short: "Розмова: свята й подарунки",
  subtitle: "Урок 20 · Заняття 11 грудня · оренда житла, holiday spirit, expect чи wait, hit the nail on the head, blanket чи duvet, plot чи scenery, interested чи interesting",
  summary: "Розмовний урок без дошки: слова про оренду житла (landlord, tenant, lower your expectations), святковий настрій і expect чи wait, розмова про подарунки за питаннями з уроку 17, hit the nail on the head і have in common, blanket чи duvet, tear – tore – torn, plot чи scenery, прикметник завжди з be — interested чи interesting, і ваші помилки з уроку.",
  sections: [
    { title: "Коротко про головне", html: `
      <ul>
        <li><b>Оренда житла:</b> <i>landlord / landlady</i> здає, <i>tenant</i> орендує. <i>Many landlords <mark>lowered their requirements</mark>. · <mark>The conditions for renting</mark> are much better now.</i></li>
        <li><b>expect ≠ wait:</b> <i>I don't <mark>expect</mark> any presents</i> — не розраховую. <i>Wait (for)</i> — чекати, поки щось станеться: <i>I'm <mark>waiting for</mark> the bus.</i></li>
        <li><b>Святковий настрій</b> — <i>the holiday spirit</i>: <i>I don't <mark>feel the holiday spirit</mark> this year.</i> Ялинка — <i>a <mark>Christmas tree</mark></i>.</li>
        <li><b>Ідеальний подарунок:</b> <i>I <mark>hit the nail on the head</mark></i> — влучив у яблучко. <i>It's something we <mark>have in common</mark></i> — у нас це спільне.</li>
        <li><b>blanket — плед, duvet — ковдра;</b> <i>tear – <mark>tore</mark> – torn</i> — рвати (не «сльоза»): <i>He <mark>tore</mark> my favourite blanket.</i></li>
        <li><b>plot — сюжет, scenery — краєвид</b> (не сценарій!): <i>The game has a strong <mark>plot</mark>.</i></li>
        <li><b>Прикметник завжди з be; -ed — я відчуваю, -ing — яка річ:</b> <i>A story that you <mark>are interested</mark> to play. · A story that <mark>is interesting</mark> to play.</i></li></ul>` },
    { title: "Переїзд і оренда: landlord, tenant, lower your expectations", html: `
      <p>Розмова почалася з переїзду й оренди житла. Викладачка запитала, чи важко зараз знайти квартиру з домашньою твариною. Ви пояснили, що власники стали менш вимогливими, бо охочих орендувати менше, ніж квартир, — і викладачка надіслала в чат слова для цієї теми.</p>
      <p class="hint"><b>У чаті:</b> Lower your requirements · Lower your expectations · Homeowners · Landlord / landlady · Tenant · The conditions for renting are much better now.</p>
      <p><b>Питання викладачки:</b></p>
      <ul>
        <li><i>Are you going to do it all by yourself, or have you asked some of your friends to help you out?</i></li>
        <li><i>Are you excited about the move, or was it something you just had to do?</i></li>
        <li><i>Was it difficult to find an apartment with a pet?</i></li>
        <li><i>And who do we call those people who own the apartments?</i></li></ul>
      <table class="mtable"><tr><th>English</th><th>Українською</th><th>Приклад</th></tr>
        <tr><td><b>to move</b> · <b>moving is always difficult</b></td><td>переїжджати · переїзд — це завжди важко</td><td><i>Relocating is always difficult.</i> (викладачка) — не <s>transfer</s>, див. помилки</td></tr>
        <tr><td><b>to do it all in one go</b> (in one step)</td><td>зробити все за один раз</td><td><i>I always try to do it in one step.</i> (викладачка)</td></tr>
        <tr><td><b>to help somebody out</b></td><td>допомогти (з конкретною справою)</td><td><i>I have some helpers.</i> ✓ (ваша відповідь)</td></tr>
        <tr><td><b>to feel like home</b></td><td>відчуватися як дім</td><td><i>I hope the next place will finally feel like home.</i> (викладачка)</td></tr>
        <tr><td><b>a homeowner</b></td><td>власник житла</td><td><i>Homeowners own the place they live in.</i></td></tr>
        <tr><td><b>a landlord / a landlady</b></td><td>власник / власниця, що здає житло</td><td><i>The landlord is the one who gives his apartment to be lived in.</i> (викладачка)</td></tr>
        <tr><td><b>a tenant</b></td><td>орендар, квартирант</td><td><i>The tenant is the one who rents it, the one who lives in it.</i> (викладачка)</td></tr>
        <tr><td><b>to rent / to rent out</b></td><td>орендувати / здавати</td><td><i>We rent an apartment. · Our landlady rents out the top floor.</i></td></tr>
        <tr><td><b>to lower your requirements</b></td><td>знизити вимоги (до інших)</td><td><i>Many landlords <mark>lowered their requirements</mark> for new tenants.</i> (викладачка)</td></tr>
        <tr><td><b>to lower your expectations</b></td><td>знизити очікування, «опустити планку»</td><td><i>If you're waiting for something, lower your expectations.</i></td></tr>
        <tr><td><b>the conditions for renting</b></td><td>умови оренди</td><td><i>The conditions for renting are much better now.</i> (чат)</td></tr>
        <tr><td><b>to be kicked out</b> · <b>to raise the price</b></td><td>бути виселеним · підняти ціну</td><td><i>People with kids or pets are kicked out because somebody wants to raise the price.</i> (викладачка)</td></tr>
        <tr><td><b>double / triple the price</b></td><td>удвічі / утричі дорожче</td><td>замість «X2, X3»</td></tr>
        <tr><td><b>stingy</b> · <b>a Scrooge</b></td><td>скупий · скнара</td><td><i>Difficult situations show who is kind and caring and who is stingy.</i> (викладачка)</td></tr>
        <tr><td><b>a lot on your plate</b></td><td>багато справ і клопоту</td><td><i>There are a lot of things on your plate these days.</i> (викладачка)</td></tr>
        <tr><td><b>not on my agenda</b></td><td>не в моїх планах</td><td><i>It's not on my agenda.</i> ✓ (ваша відповідь)</td></tr></table>
      <p class="hint"><b>landlord / landlady</b> звучать трохи офіційно, але саме ці слова вживають найчастіше: landlord — чоловік, landlady — жінка. Той, хто орендує, — <b>tenant</b> (пишеться з одним n посередині).</p>
      <p class="hint"><b>requirements чи expectations?</b> Requirements — вимоги, які ви ставите іншим (власник — орендарям). Expectations — ваші очікування: <i>lower your expectations</i>, коли на щось чекаєте.</p>
      <p class="hint"><b>a Scrooge</b> — Скрудж з «Різдвяної пісні» Діккенса: скнара, який думає лише про гроші.</p>
      <p><b>landlord, tenant чи homeowner?</b></p>
      <ol>
        <li>The ___ pays the rent every month.</li>
        <li>Our ___ lives downstairs and rents out the top floor.</li>
        <li>My parents are ___: they own their house and live in it.</li>
        <li>Many landlords ___ their requirements this year.</li>
        <li>If the landlord ___ the price, the tenants may move out.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>tenant</mark></li>
          <li><mark>landlady</mark> / <mark>landlord</mark></li>
          <li><mark>homeowners</mark></li>
          <li><mark>lowered</mark></li>
          <li><mark>raises</mark></li></ol></details>` },
    { title: "Свята: the holiday spirit і expect чи wait", html: `
      <p>Далі говорили про зимові свята: чи є на них час, чи любите ви їх і чи будете святкувати. Викладачка розповіла, що для неї кінець року — це трохи магії, яку вона намагається зберегти, і можливість почати новий розділ.</p>
      <p><b>Питання викладачки:</b></p>
      <ul>
        <li><i>Do you have any time to think about the upcoming holidays? Or is it not on your agenda?</i></li>
        <li><i>Do you like Christmas holidays in general?</i></li>
        <li><i>Don't you have any plans for this year's celebration — even a teeny tiny celebration?</i></li></ul>
      <div class="pair"><div><div class="tag">expect — розраховувати, думати, що буде</div><i>I don't <mark>expect</mark> any presents.</i> · <i>Don't expect too much from a cheap present.</i></div>
      <div><div class="tag">wait (for) — чекати, поки щось станеться</div><i>I'm <mark>waiting for</mark> the bus.</i> · <i>Wait for me — I'll be back in five minutes.</i></div></div>
      <p class="hint">Українське «чекати» має обидва значення, тому на уроці прозвучало <s>I don't wait that someone gave me some presents</s>. Викладачка переклала: <i>you don't expect any presents</i> — і надіслала фразу в чат. У запереченні — <b>any</b>, а не some.</p>
      <p><b>Корисні фрази</b></p>
      <table class="mtable"><tr><th>English</th><th>Українською</th></tr>
        <tr><td><i>I don't <mark>feel the holiday spirit</mark> this year.</i></td><td>Цього року не відчуваю святкового настрою. <small>(чат: Feel the holiday spirit; замість «holiday feelings»)</small></td></tr>
        <tr><td><i>When I was a child, I loved finding presents under <mark>the Christmas tree</mark>.</i></td><td>ялинка <small>(чат; не <s>winter tree</s>)</small></td></tr>
        <tr><td><i>I want to give some presents, but I <mark>don't expect any</mark>.</i></td><td>подарувати хочу, а сам не розраховую</td></tr>
        <tr><td><i>It's not <mark>on my agenda</mark>.</i></td><td>Це не в моїх планах. <small>(ваша відповідь ✓)</small></td></tr>
        <tr><td><i>Everything <mark>is decorated</mark>, and everybody looks happier.</i></td><td>Усе прикрашене, а люди виглядають щасливішими. <small>(викладачка)</small></td></tr>
        <tr><td><i>The year is over, and you can <mark>step into a new chapter</mark> / <mark>start over</mark>.</i></td><td>почати новий розділ / почати спочатку <small>(викладачка)</small></td></tr>
        <tr><td><i>a <mark>festive mood</mark></i></td><td>святковий настрій <small>(викладачка: to gift my loved ones with some festive mood)</small></td></tr>
        <tr><td><i>a <mark>teeny tiny</mark> celebration</i></td><td>зовсім маленьке свято <small>(жартівливо)</small></td></tr></table>
      <p class="hint">Ялинка навіть на Новий рік англійською — <b>a Christmas tree</b>.</p>
      <p><b>expect чи wait?</b></p>
      <ol>
        <li>I don't ___ any presents this year.</li>
        <li>Please ___ for me — I'll be back in five minutes.</li>
        <li>We ___ a lot of guests on Saturday.</li>
        <li>I'm ___ for the delivery — it should come today.</li>
        <li>Don't ___ too much from a cheap present.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>expect</mark></li>
          <li><mark>wait</mark></li>
          <li><mark>expect</mark> <small>(або are expecting)</small></li>
          <li><mark>waiting</mark></li>
          <li><mark>expect</mark></li></ol></details>` },
    { title: "Подарунки: розмова за питаннями з уроку 17", html: `
      <p>Спершу перевірили домашнє з уроку 19 — таблицю подарунків з відео (вона є на сторінці уроку 17). Усе правильно, ви не заповнили лише одну клітинку: <b>a reusable coffee cup</b> (багаторазова чашка для кави) — це подарунок мамі. Потім обговорили питання з розділу Discuss уроку 17: чи справедливо поділено подарунки, який найкорисніший, найкумедніший і найбезглуздіший.</p>
      <p><b>Питання викладачки:</b></p>
      <ul>
        <li><i>Do you think it is fair?</i></li>
        <li><i>What would you do if you were that girl? Would you spend the same amount of money on everyone's present?</i></li>
        <li><i>Who do you usually buy the best present for?</i></li>
        <li><i>Which present do you find the most useful?</i></li>
        <li><i>Do you think self-care things can be a good present? Is a certificate a good present?</i></li>
        <li><i>Do you think socks can become a good present?</i></li>
        <li><i>Is there anything you are obsessed with and would like to get as a present for New Year?</i></li>
        <li><i>Which of those presents do you think was the funniest one? Which was the silliest?</i></li>
        <li><i>Do you think food could be a nice present, or is it only an addition to a present?</i></li>
        <li><i>Do you think it's easier to give a present to a woman or to a man?</i></li></ul>
      <table class="mtable"><tr><th>English</th><th>Українською</th><th>Приклад</th></tr>
        <tr><td><b>the most useful · the funniest · the silliest</b></td><td>найкорисніший · найкумедніший · найбезглуздіший</td><td><i>Headphones are the most useful present.</i> · <b>silly</b> — «не дуже розумний» подарунок (викладачка: not very smart as a present)</td></tr>
        <tr><td><b>useful</b> (не usable)</td><td>корисний</td><td><i>A watch is expensive, but it isn't very useful for me.</i> ✓</td></tr>
        <tr><td><b>be obsessed with</b></td><td>бути «зацикленим» на чомусь, думати про це весь час</td><td><i>The dad is obsessed with Shrek.</i> · <i>These days, I'm obsessed with one video game — I play it every evening.</i> (викладачка)</td></tr>
        <tr><td><b>self-care things</b></td><td>засоби догляду</td><td><i>Self-care things are a good present only if they are on the wish list.</i></td></tr>
        <tr><td><b>It doesn't suit me.</b></td><td>Мені не підходить.</td><td><i>A cream may not suit your skin type.</i> (викладачка)</td></tr>
        <tr><td><b>to throw away</b> · <b>a (trash) bin</b></td><td>викинути · смітник</td><td><i>It's a present that you use once and throw away.</i> (брит. <i>a rubbish bin</i>, просто <i>a bin</i>)</td></tr>
        <tr><td><b>a gift certificate</b></td><td>подарунковий сертифікат</td><td><i>It's better to give a certificate to a beauty store.</i> (викладачка; брит. також <i>a gift voucher</i>, <i>a gift card</i>)</td></tr>
        <tr><td><b>an addition to a present</b></td><td>доповнення до подарунка</td><td><i>Food is a nice addition, but not the main present.</i></td></tr>
        <tr><td><b>to splash out on</b></td><td>«розщедритися», витратити купу грошей на…</td><td><i>He splashes out on gadgets a lot.</i> (викладачка)</td></tr>
        <tr><td><b>I'm broke.</b></td><td>У мене немає грошей.</td><td>(викладачка)</td></tr>
        <tr><td><b>to chip in</b></td><td>скинутися</td><td><i>We chip in to buy everything for the table.</i> (викладачка)</td></tr>
        <tr><td><b>mediocre</b></td><td>посередній</td><td><i>Dads often get mediocre presents: socks, deodorant, mouthwash.</i> (викладачка)</td></tr>
        <tr><td><b>disappointed</b></td><td>розчарований</td><td><i>I would be very disappointed if somebody gave me mouthwash.</i> (викладачка)</td></tr>
        <tr><td><b>a combo</b></td><td>набір «два в одному»</td><td>ваш жарт: <i>Deodorant and mouthwash — it's like a combo: "I think you stink."</i></td></tr></table>
      <p class="hint"><b>Коли забули слово — опишіть його.</b> Ви сказали, що слова «вилітають з голови». Порада викладачки: поясніть думку іншими словами, не шукаючи точного слова: <i>It's a thing that…, it's like…</i> Так ви й зробили з «go to basket, how to say» — і отримали <i>a trash bin</i>.</p>
      <p class="hint"><b>Чому self-care — ризиковано.</b> Викладачка: такі речі можуть не підійти (тип шкіри, волосся, алергія), а відкритий подарунок уже не передаруєш. Тому краще сертифікат — або подарунок зі списку бажань.</p>` },
    { title: "Ідеальний подарунок: exact wish, have in common, hit the nail on the head", html: `
      <p>Ви сказали, що любите дарувати речі, якими людина користуватиметься щодня, і що найкраще — подарунок зі списку бажань. А якщо вгадати без списку — це вже ідіома з чату.</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th><th>Приклад</th></tr>
        <tr><td><b>an exact wish</b></td><td>точне бажання</td><td><i>It was her exact wish.</i> (викладачка, замість «direct proposition»)</td></tr>
        <tr><td><b>a star projector</b></td><td>проєктор зоряного неба</td><td><i>It shows the Milky Way on your ceiling.</i> (ви шукали, як це назвати)</td></tr>
        <tr><td><b>have in common</b></td><td>мати спільне</td><td><i>We both like perfume — it's something we have in common.</i> (викладачка)</td></tr>
        <tr><td><b>hit the nail on the head</b></td><td>влучити в яблучко</td><td><i>The perfume wasn't on my friend's list, but I hit the nail on the head — now it's her favourite.</i></td></tr>
        <tr><td><b>a universal present</b></td><td>подарунок, який підходить усім</td><td><i>Many people say Lego is a universal present for men.</i> — <i>I don't like Lego. For me, it's not a good present.</i> ✓</td></tr>
        <tr><td><b>standard presents</b></td><td>стандартні подарунки</td><td><i>A year later, you don't even remember them.</i></td></tr></table>
      <p class="hint"><b>hit the nail on the head</b> — дослівно «вдарити цвях по шляпці». Викладачка порівняла з українським «влучити в яблучко». Так кажуть, коли хтось зробив або сказав саме те, що треба: <i>You've hit the nail on the head!</i> — В точку!</p>
      <div class="pair"><div><div class="tag">Ваша ідея</div>Якщо хочете дуже дорогий подарунок — дайте wish list на початку року: тоді в людини буде 12 місяців, щоб зібрати гроші.</div>
      <div><div class="tag">Відповідь викладачки</div>That is also smart! Один нюанс: <i>he or she <mark>has</mark> 12 months</i> — he or she — це одна людина.</div></div>
      <p><b>Питання викладачки:</b></p>
      <ul>
        <li><i>Do you believe jewellery is one of the best presents a woman can get?</i></li>
        <li><i>Can you think of three things which would never disappoint a man as a present? Many people say Lego is a universal present. Do you agree?</i></li>
        <li><i>What can be a good present apart from a bottle of perfume?</i></li></ul>` },
    { title: "Плед чи ковдра · tear – tore – torn · практичні подарунки", html: `
      <p>Викладачка розповіла про подарунок, який спершу здався дивним, — плед, а тепер це її улюблена річ. Ви перепитали два слова: blanket і tore.</p>
      <div class="pair"><div><div class="tag">a duvet — ковдра</div>Товста, з наповнювачем, у підковдрі на ліжку. Слово французьке. <small>(амер. також comforter)</small></div>
      <div><div class="tag">a blanket — плед</div><i>On the sofa, on a picnic</i> — щоб сидіти не на траві. Плед із рукавами — <i>a blanket with sleeves</i>.</div></div>
      <p class="hint">Англійською blanket ширше — будь-яке покривало. Але ковдру з наповнювачем, якою вкриваються в ліжку, називають <b>duvet</b> — так і написала викладачка в чаті.</p>
      <table class="mtable"><tr><th>Форма</th><th>Значення</th><th>Приклад</th></tr>
        <tr><td><b>tear</b> [teə]</td><td>рвати</td><td><i>Be careful — don't tear the paper.</i></td></tr>
        <tr><td><b>tore</b></td><td>порвав (минулий час)</td><td><i>He accidentally tore my favourite blanket.</i></td></tr>
        <tr><td><b>torn</b></td><td>порваний (третя форма)</td><td><i>My favourite blanket is torn.</i></td></tr></table>
      <p class="hint">Не плутайте: <b>tear</b> [teə] — рвати (звучить як bear), <b>tear</b> [tɪə] — сльоза (звучить як ear). Пишуться однаково — викладачка окремо наголосила, що тут не «сльоза», а «рвати». Так само змінюються <b>wear – wore – worn</b>.</p>
      <p><b>Практичний подарунок чи сюрприз?</b></p>
      <div class="pair"><div><div class="tag">practical presents</div><i>For me, practical presents are better.</i> <small>(на уроці: «practical is a more good present» — див. помилки)</small></div>
      <div><div class="tag">surprises</div><i>I don't like surprises: sometimes you get a present you don't need.</i> ✓</div></div>
      <table class="mtable"><tr><th>English</th><th>Українською</th></tr>
        <tr><td><b>a console</b></td><td>ігрова приставка <small>(слово, яке ви шукали)</small></td></tr>
        <tr><td><b>a retro console with 100 built-in games</b></td><td>ретро-приставка зі 100 вбудованими іграми</td></tr>
        <tr><td><b>a handheld console / a game pad</b> · <b>pocket size</b></td><td>портативна приставка · розміром із кишеню</td></tr>
        <tr><td><b>to connect it to the TV with an HDMI cable</b></td><td>підключити до телевізора кабелем HDMI</td></tr>
        <tr><td><b>It's very light.</b></td><td>Вона дуже легка. <small>(не «low weight»)</small></td></tr>
        <tr><td><b>a strong connection</b></td><td>сильний зв'язок: <i>So you have a strong connection with this blanket.</i> ✓ <small>(ваша фраза)</small></td></tr></table>
      <p><b>Питання викладачки:</b> <i>Do you prefer practical gifts or surprises?</i> · <i>How big is it? Is it pocket size?</i></p>` },
    { title: "Ігри й історії: plot, plot twist, scenery", html: `
      <p>Розмова перейшла на кооперативні ігри It Takes Two і Split Fiction. Ви сказали, що для гри найважливіше — сильна історія, і вжили слово scenery. Викладачка пояснила різницю й надіслала слова в чат.</p>
      <p class="hint"><b>У чаті:</b> Plot — сюжет · Plot twist · Scenery = view = краєвид.</p>
      <div class="pair"><div><div class="tag">a plot — сюжет</div>Що відбувається в історії, фільмі чи грі. <i>It Takes Two has a strong plot. · What a plot twist!</i></div>
      <div><div class="tag">scenery = a view = краєвид</div>Що ви бачите навколо — гори, ліс, море. <i>In the mountains, you see beautiful scenery.</i> Незлічуване: без a і без -s.</div></div>
      <p class="hint">Сценарій — не scenery. Сценарій фільму — <b>a script</b>, сюжетна лінія — <b>a storyline</b> або <b>a plot</b>.</p>
      <table class="mtable"><tr><th>English</th><th>Українською</th><th>Приклад</th></tr>
        <tr><td><b>a plot twist</b></td><td>несподіваний поворот сюжету</td><td><i>I didn't expect that plot twist!</i></td></tr>
        <tr><td><b>on the verge of</b></td><td>на межі</td><td><i>The parents are on the verge of divorce.</i> (не <s>on the age of</s>)</td></tr>
        <tr><td><b>to reunite</b></td><td>возз'єднати(ся)</td><td><i>You help the family reunite.</i> (слово викладачки)</td></tr>
        <tr><td><b>a goal</b></td><td>мета</td><td><i>In It Takes Two, you have a goal.</i> ✓</td></tr>
        <tr><td><b>an ending</b></td><td>кінцівка</td><td><i>It has a very interesting ending.</i> (не <s>finish</s>)</td></tr>
        <tr><td><b>the second part / a sequel</b></td><td>продовження</td><td><i>There will be the second part.</i></td></tr>
        <tr><td><b>a trailer</b></td><td>трейлер</td><td><i>I was a bit shocked to see that little elephant back in the trailer.</i> (викладачка)</td></tr>
        <tr><td><b>heartbreaking</b></td><td>такий, що розбиває серце</td><td><i>It was the most heartbreaking part of the game.</i> (викладачка)</td></tr>
        <tr><td><b>a let's play</b></td><td>відео, де хтось проходить гру</td><td><i>Maybe I should watch a let's play on YouTube.</i> (викладачка)</td></tr></table>
      <p class="hint"><b>Ваша думка.</b> Ви порівняли сюжет Split Fiction з реальністю: героїні захищають свої творчі ідеї від організації, яка хоче їх украсти, — <i>It's like now: people protect their art from AI.</i></p>
      <p><b>plot чи scenery?</b></p>
      <ol>
        <li>The ___ of this game is strong: you help a family.</li>
        <li>From the hotel, we saw beautiful ___.</li>
        <li>I didn't expect that ___ twist!</li>
        <li>Let's stop the car and enjoy the ___.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>plot</mark></li>
          <li><mark>scenery</mark></li>
          <li><mark>plot</mark></li>
          <li><mark>scenery</mark> / <mark>view</mark></li></ol></details>` },
    { title: "interested чи interesting", html: `
      <p>Останнє завдання з чату: виправити речення двома способами. Це ваше речення про гру — "you have stories that you interesting to watch and play" — і викладачка записала його так: <i>A story that you interested to play.</i> Ви сказали: "This is my version, and for me it's correct." Але в ньому бракує одного слова.</p>
      <p class="hint"><b>У чаті:</b><br>
        <s>A story that you interested to play.</s><br>
        A story that you <b>are</b> interested to play.<br>
        A story that <b>is</b> interesting to play.</p>
      <ul>
        <li><b>interested</b> і <b>interesting</b> — прикметники, а не дієслова. Прикметник сам не стоїть: перед ним потрібне <b>be</b>. Не кажемо <s>I tired</s>, <s>I excited</s>, <s>I interested</s> — кажемо <i>I'm tired, I'm excited, I'm interested</i>.</li>
        <li>Ви знайшли обидва виправлення: <i>You are…</i> і <i>…that is interesting to play</i>.</li></ul>
      <div class="pair"><div><div class="tag">-ed — що відчуває людина</div><i>You <mark>are interested</mark> in playing this game.</i> Вам цікаво.</div>
      <div><div class="tag">-ing — яка сама річ</div><i>The story <mark>is interesting</mark> to play.</i> Вона цікава не лише вам, а більшості гравців.</div></div>
      <p class="hint">Граматика різна, а зміст майже однаковий, — підсумувала викладачка.</p>
      <p class="hint"><b>interested in + -ing</b> — фраза з уроку 5: <i>a story that you are interested <mark>in playing</mark></i>. Так теж правильно, і так кажуть навіть частіше.</p>
      <p><b>-ed чи -ing: слова з уроку</b></p>
      <table class="mtable"><tr><th>-ed (людина)</th><th>-ing (річ)</th></tr>
        <tr><td><i>I'm <mark>interested</mark> in this game.</i></td><td><i>The game is <mark>interesting</mark>.</i></td></tr>
        <tr><td><i>I'd be <mark>disappointed</mark> to get mouthwash.</i></td><td><i>Mouthwash is a <mark>disappointing</mark> present.</i></td></tr>
        <tr><td><i>I'm really <mark>excited</mark> about the second part.</i></td><td><i>The trailer is <mark>exciting</mark>.</i></td></tr>
        <tr><td><i>I was a bit <mark>shocked</mark>.</i></td><td><i>The plot twist was <mark>shocking</mark>.</i></td></tr></table>
      <p class="hint"><b>Що вже виходить.</b> Ви самі виправились на уроці: <s>I happy</s> → <i>I'm happy because I have a wish list of perfumes that I need to buy.</i></p>
      <ol>
        <li>I'm really ___ (interest) in this story.</li>
        <li>The plot twist was ___ (shock).</li>
        <li>The dad was ___ (disappoint) with his presents.</li>
        <li>This game is ___ (excite)!</li>
        <li>A story that ___ interesting to watch.</li>
        <li>My son ___ bored.</li></ol>
      <details><summary>Показати відповіді</summary>
        <ol>
          <li><mark>interested</mark></li>
          <li><mark>shocking</mark></li>
          <li><mark>disappointed</mark></li>
          <li><mark>exciting</mark></li>
          <li><mark>is</mark></li>
          <li><mark>is</mark></li></ol></details>` },
    { title: "Present Continuous у живій розмові", html: `
      <p>Окремої граматики Present Continuous цього разу не було, але в розмові він з'являвся кілька разів — і викладачка це помітила.</p>
      <table class="mtable"><tr><th>Що прозвучало</th><th>Як сказати</th><th>Чому</th></tr>
        <tr><td><s>So I also waiting.</s></td><td><i>So I<mark>'m</mark> also <mark>waiting for</mark> it.</i></td><td>викладачка: "I love how you just used Present Continuous" — час обрано правильно; не забудьте am і for</td></tr>
        <tr><td><i>They're flying away from my head now.</i> ✓</td><td>—</td><td>now → Continuous, і are на місці</td></tr>
        <tr><td><s>now you thinking about…</s></td><td><i>Now you<mark>'re</mark> thinking about…</i></td><td>-ing без am / is / are не буває</td></tr>
        <tr><td><s>many people leave…</s></td><td><i>Many people <mark>are leaving</mark> the city these days.</i></td><td>тенденція в цей період → Continuous</td></tr>
        <tr><td><i>These days, I'm obsessed with one video game, so I play it every evening.</i> <small>(викладачка)</small></td><td>—</td><td>obsessed — прикметник (з be); play every evening — звичка → Simple</td></tr>
        <tr><td><i>He splashes out on gadgets a lot.</i> <small>(викладачка)</small></td><td>—</td><td>звичка → Simple; he → -es</td></tr></table>
      <p class="hint">Наступного заняття — знову Present Continuous: більше заперечень і питань.</p>` },
    { title: "Ваші помилки з уроку", html: `
      <h3 style="margin-top:4px">Виправили на уроці</h3>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>people who has apartment maybe lower their rules for apartment</s></td><td>Many landlords <mark>lowered their requirements</mark> for new tenants.</td><td>вимоги — requirements (чат: lower your requirements); хто здає житло — landlord</td></tr>
        <tr><td><s>We have very good… how to say it?… conditions to rent apartment</s></td><td><mark>The conditions for renting</mark> are much better now.</td><td>conditions — слово, яке підказала викладачка; for + -ing</td></tr>
        <tr><td><s>I don't feel any Christmas or… holiday feelings</s></td><td>I don't <mark>feel the holiday spirit</mark>.</td><td>стала фраза — the holiday spirit</td></tr>
        <tr><td><s>presents under your winter tree… I don't know… Christmas tree</s></td><td>presents under <mark>the Christmas tree</mark></td><td>ялинка — a Christmas tree (навіть на Новий рік)</td></tr>
        <tr><td><s>I don't wait that someone gave me some presents</s></td><td>I <mark>don't expect any</mark> presents.</td><td>не розраховую — expect; wait (for) — чекати, поки щось станеться; у запереченні — any</td></tr>
        <tr><td><s>maybe for woman's</s></td><td>maybe for <mark>women</mark></td><td>woman → women (множина без -s); woman's — «жінчин»</td></tr>
        <tr><td><s>you can buy that this person wants to, she or he</s></td><td>you can buy <mark>what</mark> this person <mark>wants</mark></td><td>«те, що» — what; wants без to; this person уже означає he або she</td></tr>
        <tr><td><s>a present that… go to basket, how to say</s></td><td>a present that <mark>goes in the bin</mark> / that you <mark>throw away</mark></td><td>basket — кошик; смітник — a (trash) bin (так підказала викладачка)</td></tr>
        <tr><td><s>she watched this present and remembers that I gave this present</s></td><td>She <mark>sees</mark> this present and remembers that I gave <mark>it</mark> to her.</td><td>просто бачити — see, watch — дивитися, як щось рухається (див. урок «Look, Watch, See»); вдруге — it</td></tr>
        <tr><td><s>this was a direct proposition</s> · <s>it's direct wish</s></td><td>It was her <mark>exact wish</mark>.</td><td>proposition — ділова пропозиція; точне бажання — an exact wish</td></tr>
        <tr><td><s>…that your partner have some time… she or he have 12 months to save</s></td><td>…<mark>so that</mark> your partner <mark>has</mark> time… <mark>he or she has</mark> 12 months to save</td><td>he or she — одна людина → has; «щоб» — so that</td></tr>
        <tr><td><s>…also like perfume, so we have some dots… crossroad, how it's named</s></td><td>We both like perfume — it's something we <mark>have in common</mark>.</td><td>спільне — have in common; crossroad — перехрестя; також: she / he also <mark>likes</mark></td></tr>
        <tr><td><s>I made, I don't know, like hit on the middle</s></td><td>I <mark>hit the nail on the head</mark>.</td><td>ідіома: влучити в яблучко; made тут не потрібне</td></tr>
        <tr><td><s>you have like only game station, how it's named</s></td><td>it's a <mark>console</mark></td><td>ігрова приставка — a console</td></tr>
        <tr><td><s>it's more important, I think, some scenery</s></td><td>The most important thing is <mark>a strong plot</mark>.</td><td>scenery = view = краєвид; сюжет — plot</td></tr>
        <tr><td><s>you have stories that you interesting to watch and play</s> · у чаті: <s>A story that you interested to play.</s></td><td>A story that <mark>is interesting</mark> to play. · A story that you <mark>are interested</mark> to play.</td><td>прикметник без be не буває; -ing — яка гра, -ed — що відчуваєте ви</td></tr></table>
      <h3 style="margin-top:18px">З розмови — виправляємо тут</h3>
      <p class="hint">«знову» — ця помилка вже була на сторінці одного з попередніх уроків.</p>
      <table class="mtable"><tr><th>Як було</th><th>Як правильно</th><th>Чому</th></tr>
        <tr><td><s>we transferred from one apartment to another</s></td><td>We<mark>'re moving</mark> to a new apartment.</td><td>переїжджати — move (знову, як на уроці 18); transfer — переказ, пересадка</td></tr>
        <tr><td><s>I think no</s> · <s>I think it's not fair</s></td><td><mark>I don't think so.</mark> · I <mark>don't think</mark> it's fair.</td><td>англійською заперечують think; «I think no» не кажуть</td></tr>
        <tr><td><s>we want to in one step do this</s></td><td>We want to <mark>do it in one go</mark>.</td><td>спершу дієслово й що, потім як: do it in one go (in one step)</td></tr>
        <tr><td><s>I hope also</s></td><td>I hope <mark>so too</mark>.</td><td>hope потребує so; «теж» — too в кінці</td></tr>
        <tr><td><s>people who has apartment</s></td><td>people who <mark>have</mark> apartments</td><td>who = people (множина) → have</td></tr>
        <tr><td><s>if you not accept people with dogs</s></td><td>if you <mark>don't accept</mark> people with pets</td><td>not не буває сам (знову — урок 19, «not is clingy»)</td></tr>
        <tr><td><s>amount of people that want to live… smaller than we have apartments</s></td><td><mark>the number of</mark> people who want to rent <mark>is</mark> smaller than the number of apartments</td><td>людей рахують → number (amount — для незлічуваного: amount of money); бракує is</td></tr>
        <tr><td><s>people go out from their apartments and propose other people for price like X2 or X3</s></td><td>landlords <mark>kick</mark> tenants <mark>out</mark> and <mark>offer</mark> the apartments to other people for <mark>double or triple the price</mark></td><td>propose — пропонувати ідею (або освідчитися); ціну — offer</td></tr>
        <tr><td><s>when you child</s> · <s>now you thinking about…</s></td><td>when you<mark>'re</mark> a child · now you<mark>'re</mark> thinking about…</td><td>без am / is / are ні прикметник, ні -ing не стоять; a child</td></tr>
        <tr><td><s>to make more interesting this holidays</s></td><td>to make <mark>these holidays more interesting</mark></td><td>holidays — множина → these; make + що + який</td></tr>
        <tr><td><s>because she like this red cup</s> · <s>why he need multi pen tool</s> · <s>…also like perfume</s></td><td>she <mark>likes</mark> · why he <mark>needs a</mark> multi-tool pen · she also <mark>likes</mark></td><td>he / she → -s (знову — урок 19)</td></tr>
        <tr><td><s>it's more usable… and it's most expensive</s></td><td>they're <mark>more useful</mark>… and they're <mark>the most expensive</mark></td><td>корисний — useful (usable — «придатний до використання»); найвищий ступінь — the most</td></tr>
        <tr><td><s>I have all that I need</s></td><td>I have <mark>everything</mark> I need.</td><td>знову — урок 19</td></tr>
        <tr><td><s>maybe present that I want it's… very very expensive</s></td><td><mark>The present I want is</mark> very, very expensive.</td><td>підмет уже є (the present I want), друге it зайве</td></tr>
        <tr><td><s>it's near</s></td><td><mark>You're close.</mark> / <mark>Something like that.</mark></td><td>near — про відстань</td></tr>
        <tr><td><s>you don't need spend money for stuff that you don't need</s></td><td>you don't need <mark>to spend</mark> money <mark>on</mark> stuff you don't need</td><td>need to + дієслово; spend money on</td></tr>
        <tr><td><s>What means silly?</s> · <s>What means blanket?</s></td><td><mark>What does</mark> "silly" <mark>mean</mark>?</td><td>знову — урок 19 і Лабораторія помилок, група 6. А ось <i>What do you mean when you say "tore"?</i> — правильно ✓</td></tr>
        <tr><td><s>Maybe dad likes, very likes barbecue</s></td><td>Maybe the dad <mark>really likes</mark> barbecue. / …likes barbecue <mark>very much</mark>.</td><td>very не ставимо перед дієсловом</td></tr>
        <tr><td><s>it's more easier</s> · <s>practical is a more good present</s></td><td>it's <mark>easier</mark> · practical presents are <mark>better</mark></td><td>easier, better — уже порівняння, more зайве (знову — урок 18 і Лабораторія помилок)</td></tr>
        <tr><td><s>I need to watch some wish list… information from person that I need to buy… use in every day</s></td><td>I need to <mark>look at</mark> their wish list or ask <mark>the person I'm buying for</mark>… things they can use <mark>every day</mark></td><td>список не «дивляться» (watch) — look at / check; купувати для когось — buy for; every day без in</td></tr>
        <tr><td><s>I want that this item will live with this person</s></td><td>I want this item <mark>to stay</mark> with the person.</td><td>want + що / кого + to + дієслово, не want that</td></tr>
        <tr><td><s>I don't know how it's named</s></td><td>I don't know <mark>what it's called</mark>.</td><td>знову — урок 19</td></tr>
        <tr><td><s>this person not in her list</s> · <s>She most likely use this perfume from other</s></td><td>This perfume <mark>wasn't on</mark> my friend's list. · She likes it <mark>the most</mark>. / It's her <mark>favourite</mark>.</td><td>на списку — on the list; most likely = «найімовірніше», не «найбільше подобається»</td></tr>
        <tr><td><s>I don't remember that I have some present except perfume or socks</s> · <s>you don't remember even what you have present</s></td><td>I don't remember <mark>any</mark> presents except perfume or socks. · A year later, you <mark>don't even remember</mark> what you <mark>got</mark>.</td><td>у запереченні any; even — перед дієсловом; отримав — got</td></tr>
        <tr><td><s>This blanket had a story.</s></td><td>This blanket <mark>has</mark> a story.</td><td>історія з пледом досі (викладачка: "Yeah, it does")</td></tr>
        <tr><td><s>I don't have enough time even play</s> · <s>it's very low weight</s></td><td>I don't <mark>even</mark> have time <mark>to play</mark>. · It's very <mark>light</mark>.</td><td>even — перед дієсловом; time to + дієслово; легкий — light</td></tr>
        <tr><td><s>We also played… by network</s></td><td>We played <mark>online</mark>.</td><td>по мережі — online</td></tr>
        <tr><td><s>I see this news. So I also waiting.</s></td><td>I <mark>saw</mark> the news. So I<mark>'m</mark> also <mark>waiting for</mark> it.</td><td>Present Continuous обрано правильно (викладачка похвалила), але без am -ing не буває; wait for</td></tr>
        <tr><td><s>you can make game in very short period of time, why they need two years for this</s></td><td>you can make <mark>a</mark> game in <mark>a</mark> very short time. <mark>Why do they need</mark> two years for this?</td><td>у питанні потрібне do; a game, a short time</td></tr>
        <tr><td><s>it's not interesting for more people</s></td><td>it's not interesting for <mark>most</mark> people</td><td>більшість — most</td></tr>
        <tr><td><s>they like on the age of divorce and you interesting to keep them together</s></td><td>they're <mark>on the verge of</mark> divorce, and you <mark>want to</mark> keep them together</td><td>на межі — on the verge of; interesting — про гру, а хочете ви — you want to</td></tr>
        <tr><td><s>you don't finish but it's very interesting finish</s></td><td>You <mark>didn't finish</mark> it, but it has a very interesting <mark>ending</mark>.</td><td>про минуле — didn't finish; кінцівка — ending (finish — дієслово)</td></tr>
        <tr><td><s>thank you for lesson</s></td><td>Thank you for <mark>the</mark> lesson.</td><td>конкретний урок — the</td></tr></table>
      <p><b>Що вже виходить:</b></p>
      <ul>
        <li><i>It's not on my agenda.</i> ✓</li>
        <li><i>Now I understand these adults.</i> ✓</li>
        <li><i>Maybe a watch is also expensive, but not so useful for me.</i> ✓ <small>useful</small></li>
        <li><i>How did she show it to us?</i> ✓ <small>питання з did</small></li>
        <li><i>It's hard to concentrate.</i> ✓</li>
        <li><i>They're flying away from my head now.</i> ✓ <small>Present Continuous з are</small></li>
        <li><i>I don't know people that can buy these things for me.</i> ✓</li>
        <li><i>I don't like Lego. For me, it's not a good present.</i> ✓</li>
        <li><i>I'm happy because I have a wish list of perfumes that I need to buy.</i> ✓ <small>самі виправились: I happy → I'm happy</small></li>
        <li><i>Last year, I bought some perfumes…</i> ✓ <small>минулий час</small></li>
        <li><i>What do you mean when you say "tore"?</i> ✓ <small>питання з do</small></li>
        <li><i>So you have a strong connection with this blanket.</i> ✓</li>
        <li><i>I don't like surprises.</i> ✓</li>
        <li><i>You play in a story of two women.</i> ✓ <small>women — після виправлення</small></li>
        <li><i>It's like now for people that protect their art from AI.</i> ✓</li>
        <li><i>That is interesting to play.</i> · <i>You are…</i> ✓ <small>обидва виправлення з чату знайшли самі</small></li></ul>` },
    { title: "Speak out", html: `
      <p>Відповідайте вголос, 30–60 секунд на питання. Слідкуйте за трьома речами: прикметник — завжди з be (I'm interested, it's interesting), expect чи wait, нові слова з чату.</p>
      <table class="mtable"><tr><th>Питання</th><th>Приклад відповіді</th></tr>
        <tr><td>1. Is it easy to rent an apartment these days? What are the conditions for renting like?</td><td><i>I think the conditions for renting are much better now. Many landlords are lowering their requirements: they accept tenants with pets and kids.</i></td></tr>
        <tr><td>2. Is moving difficult for you? How do you usually do it?</td><td><i>Moving is always difficult. I try to do it all in one go, and I ask my friends to help me out.</i></td></tr>
        <tr><td>3. Do you like the winter holidays? Do you feel the holiday spirit this year?</td><td><i>When I was a child, I loved them. This year, I don't really feel the holiday spirit, but I want to give some presents.</i></td></tr>
        <tr><td>4. Do you expect any presents this year?</td><td><i>No, I don't expect any presents. I like giving presents more than getting them.</i></td></tr>
        <tr><td>5. Which present from the video was the most useful, the funniest and the silliest?</td><td><i>I think the headphones were the most useful. The funny socks were the funniest, and the multi-tool pen was the silliest present.</i></td></tr>
        <tr><td>6. Is it easier to give a present to a woman or to a man? Why?</td><td><i>For me, it's easier to give a present to a woman. Men often say they have everything they need.</i></td></tr>
        <tr><td>7. Do you prefer practical presents or surprises?</td><td><i>I prefer practical presents. I don't like surprises: sometimes you get a present you don't need, and you never use it.</i></td></tr>
        <tr><td>8. Tell me about a present that hit the nail on the head.</td><td><i>Once, I bought a perfume that wasn't on the wish list, but I hit the nail on the head — now it's her favourite.</i></td></tr>
        <tr><td>9. What game, film or book has a strong plot? Was there a plot twist?</td><td><i>It Takes Two has a strong plot: the parents are on the verge of divorce, and you help them reunite. It's a story that is interesting to play.</i></td></tr>
        <tr><td>10. Is there anything you're obsessed with these days?</td><td><i>These days, I'm obsessed with one game — I play it every evening. I'm also waiting for the second part.</i></td></tr></table>
      <p class="hint">Питання з do / does — відповідаємо в Simple; з is / are — з be: <i>Is the plot interesting? — Yes, it is.</i></p>` },
    { title: "Домашнє завдання", html: `
      <p>Викладачка обіцяла надіслати домашнє — тест. Наступного заняття (у середу) — знову Present Continuous: більше заперечень і трохи питань.</p>
      <p><b>Ще для практики:</b></p>
      <ul>
        <li>Напишіть <b>5 речень про оренду житла</b> зі словами уроку: <i>landlord / landlady, tenant, requirements, expectations, the conditions for renting</i>.</li>
        <li><b>4 пари -ed / -ing</b>: <i>I'm interested — it's interesting; disappointed — disappointing; excited — exciting; bored — boring</i>.</li>
        <li>Опишіть <b>улюблену гру, фільм чи книжку</b> в 5 реченнях: <i>plot, plot twist, an ending</i>; одне речення — <i>It's a story that is interesting to…</i></li>
        <li><b>3 речення з expect і 3 з wait for</b> — про свята, доставку, гостей.</li>
        <li>Дайте вголос відповіді на питання з розділу <b>Speak out</b>.</li></ul>` },
    { title: "Оригінальні матеріали", html: `<p class="source-note">Заняття 11 грудня було розмовним, без дошки й демонстрації екрана: усі нові слова й виправлення викладачка надсилала в чат Zoom.</p><details><summary>Показати чат уроку</summary><div class="source-images">${[[41, "нотатки викладачки"]].map(([n, cap]) => `<a href="assets/lesson-source-${n}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/lesson-source-${n}.webp" alt="Чат заняття 11 грудня: ${cap}"></a>`).join("")}</div></details>` }
  ],
  quiz: HOLIDAYTALK_V1
});
