// Thinking basics. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: 'map-territory',
    category: 'general',
    emoji: '🗺️',
    level: 2,
    name: { en: `The Map Is Not the Territory`, pl: `Mapa to nie teren` },
    hook: { en: `A picture of a thing is not the thing.`, pl: `Rysunek rzeczy to nie sama rzecz.` },
    explain: {
      en: `A map shows a place, but it leaves things out. The real place has more in it. Check the real thing before you trust the picture.`,
      pl: `Mapa pokazuje miejsce, ale pomija wiele rzeczy. Prawdziwe miejsce jest bogatsze. Zanim zaufasz obrazkowi, sprawdź, jak jest naprawdę.`,
    },
    example: {
      en: `Kuba's phone map says the park is five minutes away. But the map does not show the muddy hill or the closed gate. The walk takes twenty minutes.`,
      pl: `Mapa w telefonie mówi Kubie, że park jest pięć minut stąd. Ale nie pokazuje błotnistej górki ani zamkniętej bramy. Droga trwa dwadzieścia minut.`,
    },
    ask: {
      en: `What does this picture, rule or number leave out?`,
      pl: `Czego brakuje na tym obrazku, w tej zasadzie albo liczbie?`,
    },
    scenarios: [
      {
        text: {
          en: `Zosia draws a plan of her room on paper. The new bed fits perfectly. When it arrives, the door hits the bed and will not open.`,
          pl: `Zosia rysuje plan swojego pokoju na kartce. Nowe łóżko idealnie się mieści. Gdy je przywożą, drzwi uderzają w łóżko i nie chcą się otworzyć.`,
        },
        why: {
          en: `The drawing was only a picture of the room. It left out how the door swings. Checking the real room would have shown it.`,
          pl: `Rysunek był tylko obrazkiem pokoju. Pominął to, jak otwierają się drzwi. Sprawdzenie prawdziwego pokoju by to pokazało.`,
        },
      },
      {
        text: {
          en: `Kuba got a 3 in maths. His teacher says the mark does not show that he now understands fractions very well.`,
          pl: `Kuba dostał trójkę z matematyki. Nauczycielka mówi, że ocena nie pokazuje, że on teraz bardzo dobrze rozumie ułamki.`,
        },
        why: {
          en: `A mark is a small picture of what Kuba knows. The real learning is bigger than the number.`,
          pl: `Ocena to mały obrazek tego, co Kuba umie. Prawdziwa nauka jest większa niż liczba.`,
        },
      },
      {
        text: {
          en: `A recipe says the cake bakes in 30 minutes. Ola's oven is old and very hot. After 30 minutes the top is black and the middle is raw.`,
          pl: `Przepis mówi, że ciasto piecze się 30 minut. Piekarnik Oli jest stary i bardzo gorący. Po 30 minutach wierzch jest czarny, a w środku surowe.`,
        },
        why: {
          en: `The recipe describes a typical oven, not Ola's. She should look at the real cake, not only at the page.`,
          pl: `Przepis opisuje zwykły piekarnik, a nie piekarnik Oli. Powinna patrzeć na prawdziwe ciasto, nie tylko na kartkę.`,
        },
      },
    ],
    mission: {
      en: `Draw a plan of your home from memory. Then walk around with it and write down everything the plan missed.`,
      pl: `Narysujcie z pamięci plan waszego domu. Potem obejdźcie dom z planem i zapiszcie wszystko, czego na nim brakuje.`,
    },
    confusableWith: ['representation'],
  },
  {
    id: 'circle-of-competence',
    category: 'general',
    emoji: '⭕',
    level: 2,
    name: { en: `Circle of Competence`, pl: `Krąg kompetencji` },
    hook: { en: `Know what you know. Know what you do not.`, pl: `Wiedz, co wiesz. Wiedz, czego nie wiesz.` },
    explain: {
      en: `Imagine a circle around everything you know well. Inside it, trust your own choices. Outside it, ask someone who knows, or learn first.`,
      pl: `Wyobraź sobie koło wokół wszystkiego, co dobrze znasz. W środku ufaj własnym wyborom. Na zewnątrz zapytaj kogoś, kto się zna, albo najpierw się naucz.`,
    },
    example: {
      en: `Zosia knows a lot about horses. She picks the best riding boots on her own. But when she buys a laptop, she asks her uncle, who knows computers.`,
      pl: `Zosia zna się na koniach. Sama wybiera najlepsze buty do jazdy. Ale kupując laptopa, pyta wujka, który zna się na komputerach.`,
    },
    ask: {
      en: `Do I know enough about this, or is it better to ask someone?`,
      pl: `Czy znam się na tym dość dobrze, czy lepiej kogoś zapytać?`,
    },
    scenarios: [
      {
        text: {
          en: `Antek is great at football. His friends ask him to pick the winner of a chess tournament. He says: "I do not play chess. Ask Maja."`,
          pl: `Antek świetnie gra w piłkę. Koledzy proszą, żeby wytypował zwycięzcę turnieju szachowego. Mówi: „Nie gram w szachy. Zapytajcie Maję".`,
        },
        why: {
          en: `Antek knows where his knowledge ends. He sends the question to someone who knows chess.`,
          pl: `Antek wie, gdzie kończy się jego wiedza. Odsyła pytanie do kogoś, kto zna szachy.`,
        },
      },
      {
        text: {
          en: `Ola once fixed her bike, so she wants to fix the broken washing machine too. Dad says: "This one needs a repairman."`,
          pl: `Ola kiedyś naprawiła swój rower, więc chce naprawić też zepsutą pralkę. Tata mówi: „Do tego potrzebny jest fachowiec".`,
        },
        why: {
          en: `Bikes are inside Ola's circle. Washing machines are outside it. Knowing the edge saves her from a costly mistake.`,
          pl: `Rowery są w kręgu Oli. Pralki są poza nim. Znajomość granicy chroni ją przed drogim błędem.`,
        },
      },
    ],
    mission: {
      en: `Each person draws a circle and writes five things they know really well. Then add one thing just outside the circle to learn this month.`,
      pl: `Każdy rysuje koło i wpisuje pięć rzeczy, które naprawdę dobrze zna. Potem dopisuje jedną rzecz tuż za kołem, której nauczy się w tym miesiącu.`,
    },
    confusableWith: ['specialization'],
  },
  {
    id: 'first-principles',
    category: 'general',
    emoji: '🧱',
    level: 2,
    name: { en: `First Principles Thinking`, pl: `Myślenie od podstaw` },
    hook: { en: `Break it into basic facts, then build new.`, pl: `Rozłóż na proste fakty i zbuduj od nowa.` },
    explain: {
      en: `Do not copy how everyone does it. Ask what is truly needed and what is only habit. Then build your own way from the basic parts.`,
      pl: `Nie kopiuj tego, jak robią wszyscy. Zapytaj, co jest naprawdę potrzebne, a co tylko przyzwyczajeniem. Potem zbuduj własny sposób z podstawowych części.`,
    },
    example: {
      en: `Kuba always builds a tall, thin Lego tower, and it always falls. He asks: what does a tower need to stand? A wide base. So he builds a pyramid.`,
      pl: `Kuba zawsze buduje z klocków wysoką, cienką wieżę i zawsze się przewraca. Pyta: czego potrzebuje wieża, żeby stać? Szerokiej podstawy. Buduje więc piramidę.`,
    },
    ask: {
      en: `What is truly needed here, and what is only habit?`,
      pl: `Co jest tu naprawdę potrzebne, a co to tylko przyzwyczajenie?`,
    },
    scenarios: [
      {
        text: {
          en: `Everyone says you need a fancy costume to win the school play prize. Zosia asks what the judges really look for. It is the story and the voice.`,
          pl: `Wszyscy mówią, że żeby wygrać nagrodę w szkolnym przedstawieniu, trzeba mieć kosztowny strój. Zosia pyta, na co naprawdę patrzy jury. Na historię i głos.`,
        },
        why: {
          en: `Zosia dropped the habit and looked at what truly matters. Then she built her plan from those facts.`,
          pl: `Zosia odrzuciła przyzwyczajenie i spojrzała na to, co naprawdę ważne. Potem zbudowała plan z tych faktów.`,
        },
      },
      {
        text: {
          en: `Antek's lemonade stand earns nothing. He does not copy other stands. He lists the facts: people are hot, lemons cost a lot, water is free. He sells iced water with one lemon slice.`,
          pl: `Stoisko z lemoniadą Antka nic nie zarabia. Nie kopiuje innych stoisk. Spisuje fakty: ludziom jest gorąco, cytryny są drogie, woda jest za darmo. Sprzedaje lodowatą wodę z plasterkiem cytryny.`,
        },
        why: {
          en: `He broke the problem into basic facts and built a new idea from them, instead of copying how it is usually done.`,
          pl: `Rozłożył problem na proste fakty i zbudował z nich nowy pomysł, zamiast kopiować to, co się zwykle robi.`,
        },
      },
    ],
    mission: {
      en: `Pick one family habit, like the Sunday dinner or the morning rush. Ask what it is really for, and invent a new way to get that.`,
      pl: `Wybierzcie jeden rodzinny zwyczaj, na przykład niedzielny obiad albo poranny pośpiech. Zapytajcie, do czego naprawdę służy, i wymyślcie nowy sposób, żeby to osiągnąć.`,
    },
    confusableWith: ['inversion', 'occams-razor'],
  },
  {
    id: 'thought-experiment',
    category: 'general',
    emoji: '💭',
    level: 2,
    name: { en: `Thought Experiment`, pl: `Eksperyment myślowy` },
    hook: { en: `Test an idea in your head first.`, pl: `Sprawdź pomysł najpierw w głowie.` },
    explain: {
      en: `Some things are hard or unsafe to try for real. So imagine them. Ask what if, and follow the idea step by step to see where it leads.`,
      pl: `Niektórych rzeczy nie da się albo nie wolno sprawdzić naprawdę. Więc je sobie wyobraź. Zapytaj, co by było, gdyby, i idź za pomysłem krok po kroku.`,
    },
    example: {
      en: `Ola wonders what would happen if nobody in class had to do homework. She pictures it. Week one is fun. By week four nobody understands the new lesson. She changes her mind.`,
      pl: `Ola zastanawia się, co by było, gdyby nikt w klasie nie musiał odrabiać lekcji. Wyobraża to sobie. Pierwszy tydzień jest fajny. W czwartym nikt nie rozumie nowej lekcji. Zmienia zdanie.`,
    },
    ask: {
      en: `What if this were true? Where would it lead?`,
      pl: `Co by było, gdyby to była prawda? Dokąd by to prowadziło?`,
    },
    scenarios: [
      {
        text: {
          en: `Zosia wonders what would happen if the Moon vanished tonight. She cannot try it, so she imagines the oceans, the dark nights and the confused animals.`,
          pl: `Zosia zastanawia się, co by się stało, gdyby Księżyc zniknął dziś w nocy. Nie może tego sprawdzić, więc wyobraża sobie oceany, ciemne noce i zdezorientowane zwierzęta.`,
        },
        why: {
          en: `The real thing cannot be tested, so she runs it in her head and follows each step.`,
          pl: `Prawdziwej rzeczy nie da się sprawdzić, więc Zosia odgrywa ją w głowie i idzie za każdym krokiem.`,
        },
      },
      {
        text: {
          en: `Antek's family might move to a new town. Before deciding, Dad says: "Imagine one ordinary Tuesday there, from breakfast to bedtime. What do you see?"`,
          pl: `Rodzina Antka może przeprowadzić się do innego miasta. Zanim zdecydują, tata mówi: „Wyobraź sobie jeden zwykły wtorek tam, od śniadania do snu. Co widzisz?".`,
        },
        why: {
          en: `Imagining a day is a cheap, safe rehearsal before a big and costly step.`,
          pl: `Wyobrażenie sobie jednego dnia to tania i bezpieczna próba przed dużym, kosztownym krokiem.`,
        },
      },
    ],
    mission: {
      en: `At dinner, ask one big "what if" together, like what if cars could fly. Follow it for five steps and write down what goes wrong.`,
      pl: `Przy kolacji zadajcie razem jedno duże „co by było, gdyby", na przykład gdyby samochody latały. Prześledźcie to przez pięć kroków i zapiszcie, co się psuje.`,
    },
    confusableWith: ['inversion', 'second-order-thinking'],
  },
  {
    id: 'second-order-thinking',
    category: 'general',
    emoji: '🌊',
    level: 2,
    name: { en: `Second-Order Thinking`, pl: `Myślenie o skutkach skutków` },
    hook: { en: `Ask: and then what?`, pl: `Zapytaj: a co dalej?` },
    explain: {
      en: `Every action has a first result. That result causes another result, and then another. Look past the first one before you choose.`,
      pl: `Każde działanie ma pierwszy skutek. Ten skutek powoduje następny, i jeszcze następny. Zanim wybierzesz, spójrz dalej niż pierwszy skutek.`,
    },
    example: {
      en: `Zosia eats all her St Nicholas sweets in one evening. First result: yum. Second result: a tummy ache, and nothing left for the next nine days.`,
      pl: `Zosia zjada wszystkie mikołajkowe słodycze jednego wieczoru. Pierwszy skutek: pyszne. Drugi skutek: boli brzuch i przez następne dziewięć dni nic nie zostaje.`,
    },
    ask: {
      en: `And then what happens after that?`,
      pl: `A co się stanie potem?`,
    },
    scenarios: [
      {
        text: {
          en: `Antek wants to stay up late to finish his game. His sister asks: "What will tomorrow morning look like? And the maths test after it?"`,
          pl: `Antek chce siedzieć do późna, żeby skończyć grę. Siostra pyta: „Jak będzie wyglądał jutrzejszy ranek? A po nim sprawdzian z matmy?".`,
        },
        why: {
          en: `The first result is fun. The next results are a tired morning and a bad test. She helps him look past the first step.`,
          pl: `Pierwszy skutek to zabawa. Następne skutki to zmęczony ranek i słaby sprawdzian. Siostra pomaga mu spojrzeć dalej niż pierwszy krok.`,
        },
      },
      {
        text: {
          en: `Kuba's class wants a rule that nobody may run in the corridor. Maja asks: "What will kids do instead? Maybe push and shove?"`,
          pl: `Klasa Kuby chce zakazać biegania po korytarzu. Maja pyta: „A co dzieci będą robić zamiast tego? Może się popychać?".`,
        },
        why: {
          en: `Maja follows the rule to its next result, which may be a new problem. She asks "and then what" before voting.`,
          pl: `Maja idzie za zasadą do następnego skutku, który może być nowym problemem. Pyta „a co dalej" przed głosowaniem.`,
        },
      },
    ],
    mission: {
      en: `Before the next family decision, like a new pet or a holiday plan, each person writes three results that come after the first one.`,
      pl: `Przed następną rodzinną decyzją, na przykład o zwierzaku albo planie wakacji, każdy zapisuje trzy skutki, które przychodzą po pierwszym.`,
    },
    confusableWith: ['inversion', 'feedback-loops', 'thought-experiment'],
  },
  {
    id: 'probabilistic-thinking',
    category: 'general',
    emoji: '🎲',
    level: 2,
    name: { en: `Probabilistic Thinking`, pl: `Myślenie szansami` },
    hook: { en: `Think in chances, not in sure things.`, pl: `Myśl szansami, nie pewnikami.` },
    explain: {
      en: `Few things are certain. Ask how likely each outcome is, in a number or in words like often and rarely. Then pick the best bet.`,
      pl: `Mało rzeczy jest pewnych. Zapytaj, jak bardzo prawdopodobny jest każdy wynik, liczbą albo słowami jak często i rzadko. Potem wybierz najlepszy zakład.`,
    },
    example: {
      en: `Kuba checks the weather. It says 70 percent rain. That is not sure, but rain is likely. He packs a raincoat and still hopes for sun.`,
      pl: `Kuba sprawdza prognozę. Pokazuje 70 procent deszczu. To nie pewność, ale deszcz jest bardzo możliwy. Pakuje kurtkę przeciwdeszczową i dalej liczy na słońce.`,
    },
    ask: {
      en: `How likely is each outcome, and what is my best bet?`,
      pl: `Jak bardzo prawdopodobny jest każdy wynik i na co najlepiej postawić?`,
    },
    scenarios: [
      {
        text: {
          en: `Ola's team has won 8 of its last 10 matches. Before the final she thinks: "We will probably win, but we might lose." She plans for both.`,
          pl: `Drużyna Oli wygrała 8 z ostatnich 10 meczów. Przed finałem Ola myśli: „Pewnie wygramy, ale możemy przegrać". Planuje na oba wyniki.`,
        },
        why: {
          en: `Ola does not say win or lose for sure. She weighs the chances and prepares for both outcomes.`,
          pl: `Ola nie mówi, że na pewno wygrają albo przegrają. Waży szanse i przygotowuje się na oba wyniki.`,
        },
      },
      {
        text: {
          en: `Maja has a spelling test. She knows 18 of the 20 words well. She says: "I will probably do well, so I will practise just the two hard ones."`,
          pl: `Maja ma dyktando. Dobrze zna 18 z 20 słów. Mówi: „Pewnie pójdzie mi dobrze, więc poćwiczę tylko te dwa trudne".`,
        },
        why: {
          en: `She guessed the chances and spent her time where it changes them most.`,
          pl: `Oceniła szanse i poświęciła czas temu, co zmienia je najbardziej.`,
        },
      },
    ],
    mission: {
      en: `Before a family game or match, everyone says the chance they will win, in percent. Afterwards, see who guessed closest.`,
      pl: `Przed rodzinną grą albo meczem każdy mówi, jaką ma szansę na wygraną, w procentach. Potem sprawdźcie, kto zgadł najbliżej.`,
    },
    confusableWith: ['randomness', 'sampling'],
  },
  {
    id: 'inversion',
    category: 'general',
    emoji: '🙃',
    level: 1,
    name: { en: 'Inversion', pl: 'Odwracanie' },
    hook: { en: 'Flip the problem upside down.', pl: 'Odwróć problem do góry nogami.' },
    explain: {
      en: 'Instead of asking how to win, ask how you could lose. Make a list of ways it could go wrong. Then avoid them.',
      pl: 'Zamiast pytać, jak wygrać, zapytaj, jak można przegrać. Zrób listę rzeczy, które mogą pójść źle. Potem ich unikaj.',
    },
    example: {
      en: 'Ola wants a great birthday party. She asks: what would make it awful? Rain, boring games, no snacks. So she plans a tent, three games and lots of snacks.',
      pl: 'Ola chce mieć super urodziny. Pyta: co by je zepsuło? Deszcz, nudne gry, brak przekąsek. Więc planuje namiot, trzy gry i dużo przekąsek.',
    },
    ask: {
      en: 'What would make this go really badly, and how do I avoid that?',
      pl: 'Co sprawiłoby, że pójdzie naprawdę źle, i jak tego uniknąć?',
    },
    scenarios: [
      {
        text: {
          en: 'Kuba wants to keep his new puppy happy, but he does not know where to start. His mum says: "First, list everything that would make a puppy miserable."',
          pl: 'Kuba chce, żeby jego nowy szczeniak był szczęśliwy, ale nie wie, od czego zacząć. Mama mówi: „Najpierw wypisz wszystko, co unieszczęśliwiłoby szczeniaka".',
        },
        why: {
          en: 'Thinking about the opposite (a sad puppy) gives a clear list: no walks, no water, being alone. Avoid those and the puppy is happy.',
          pl: 'Myślenie o przeciwieństwie (smutny szczeniak) daje jasną listę: brak spacerów, brak wody, samotność. Uniknij ich, a szczeniak będzie szczęśliwy.',
        },
      },
      {
        text: {
          en: 'A team wants to win the school quiz. Instead of studying everything, they ask: "Why did we lose last year?" They had no captain and kept arguing.',
          pl: 'Drużyna chce wygrać szkolny quiz. Zamiast uczyć się wszystkiego, pyta: „Dlaczego przegraliśmy w zeszłym roku?". Nie mieli kapitana i ciągle się kłócili.',
        },
        why: {
          en: 'They looked at how they could lose, then fixed those things first.',
          pl: 'Sprawdzili, jak mogą przegrać, i najpierw naprawili te rzeczy.',
        },
      },
    ],
    mission: {
      en: 'At dinner, everyone says one way to make tomorrow a terrible day. Then flip each one into a plan for a good day.',
      pl: 'Przy kolacji każdy mówi jeden sposób, żeby jutro było okropnym dniem. Potem zamieńcie każdy z nich w plan na dobry dzień.',
    },
    confusableWith: ['second-order-thinking'],
  },
  {
    id: 'occams-razor',
    category: 'general',
    emoji: '🪒',
    level: 2,
    name: { en: `Occam's Razor`, pl: `Brzytwa Ockhama` },
    hook: { en: `The simplest explanation is often right.`, pl: `Najprostsze wyjaśnienie często jest prawdziwe.` },
    explain: {
      en: `When something odd happens, you can guess many reasons. Start with the simplest one that fits all the facts. Hunt for tricky reasons only if it fails.`,
      pl: `Gdy zdarza się coś dziwnego, możesz zgadywać wiele przyczyn. Zacznij od najprostszej, która pasuje do wszystkich faktów. Skomplikowanych szukaj dopiero, gdy ta zawiedzie.`,
    },
    example: {
      en: `The cookies vanished from Antek's jar. A ghost? A thief? A mouse? Then he sees crumbs on his little brother's pyjamas. The simple answer wins.`,
      pl: `Z puszki Antka zniknęły ciastka. Duch? Złodziej? Mysz? Potem widzi okruszki na piżamie młodszego brata. Wygrywa prosta odpowiedź.`,
    },
    ask: {
      en: `What is the simplest reason that fits everything I see?`,
      pl: `Jakie jest najprostsze wyjaśnienie, które pasuje do wszystkiego, co widzę?`,
    },
    scenarios: [
      {
        text: {
          en: `The lights go out in class. Kuba shouts: "A secret ray from space!" Zosia walks over and flips the switch back on.`,
          pl: `W klasie gaśnie światło. Kuba krzyczy: „Tajny promień z kosmosu!". Zosia podchodzi i włącza przełącznik z powrotem.`,
        },
        why: {
          en: `A plain reason, the switch was off, fits the facts. Zosia checks it before any wild idea.`,
          pl: `Zwykła przyczyna, wyłączony przełącznik, pasuje do faktów. Zosia sprawdza ją przed jakimkolwiek szalonym pomysłem.`,
        },
      },
      {
        text: {
          en: `Ola's plant is drooping. Her brother lists five strange causes, from plant viruses to a bad moon. Mum asks: "When did you last water it?"`,
          pl: `Roślina Oli więdnie. Brat wymienia pięć dziwnych przyczyn, od wirusów roślin po zły księżyc. Mama pyta: „Kiedy ją ostatnio podlewałaś?".`,
        },
        why: {
          en: `Thirst is the simplest cause that fits. Mum tests it first and leaves the complicated causes for later.`,
          pl: `Brak wody to najprostsza pasująca przyczyna. Mama sprawdza ją najpierw, a skomplikowane zostawia na potem.`,
        },
      },
    ],
    mission: {
      en: `Next time something odd happens at home, like a missing sock, everyone lists reasons. Test the simplest one first and see who was right.`,
      pl: `Gdy w domu zdarzy się coś dziwnego, na przykład zginie skarpetka, każdy wymienia przyczyny. Sprawdźcie najpierw najprostszą i zobaczcie, kto miał rację.`,
    },
    confusableWith: ['hanlons-razor', 'first-principles'],
  },
  {
    id: 'hanlons-razor',
    category: 'general',
    emoji: '🤷',
    level: 2,
    name: { en: `Hanlon's Razor`, pl: `Brzytwa Hanlona` },
    hook: { en: `Do not blame meanness for a simple mistake.`, pl: `Nie wmawiaj złości tam, gdzie jest zwykły błąd.` },
    explain: {
      en: `When someone does something bad to you, it may not be on purpose. They might be careless, tired or just not know. Do not guess meanness first.`,
      pl: `Gdy ktoś zrobi ci coś złego, może to być niechcący. Mógł być nieuważny, zmęczony albo po prostu nie wiedzieć. Nie zakładaj od razu złej woli.`,
    },
    example: {
      en: `Maja's friend did not save her a seat. Maja thinks: she is being mean! Later she learns the friend never saw her come in. It was a mistake, not meanness.`,
      pl: `Koleżanka Mai nie zajęła jej miejsca. Maja myśli: robi mi na złość! Potem dowiaduje się, że koleżanka w ogóle jej nie zauważyła. To był błąd, nie złość.`,
    },
    ask: {
      en: `Could this be a mistake instead of meanness?`,
      pl: `Czy to może być zwykły błąd, a nie zła wola?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba's brother broke his model plane. Kuba is furious and thinks it was done to hurt him. Then he sees his brother crying. He only wanted to look at it.`,
          pl: `Brat Kuby zepsuł mu model samolotu. Kuba jest wściekły i myśli, że zrobił to specjalnie. Potem widzi, że brat płacze. Chciał go tylko obejrzeć.`,
        },
        why: {
          en: `Carelessness explains it better than meanness. Kuba should ask before he decides it was on purpose.`,
          pl: `Nieuwaga tłumaczy to lepiej niż złość. Kuba powinien zapytać, zanim uzna, że to było celowo.`,
        },
      },
      {
        text: {
          en: `A friend forgets to invite Zosia to a party. Zosia does not decide that her friend dislikes her. She asks if the invitation got lost.`,
          pl: `Koleżanka zapomina zaprosić Zosię na urodziny. Zosia nie uznaje, że koleżanka jej nie lubi. Pyta, czy zaproszenie nie zginęło.`,
        },
        why: {
          en: `Forgetting is far more common than meanness. Zosia gives her friend the benefit of the doubt.`,
          pl: `Zapominanie zdarza się dużo częściej niż złośliwość. Zosia daje koleżance szansę, że to nie było celowo.`,
        },
      },
    ],
    mission: {
      en: `This week, when someone annoys you, stop and say three non-mean reasons they might have done it. Share the best one at dinner.`,
      pl: `W tym tygodniu, gdy ktoś was zdenerwuje, zatrzymajcie się i wymieńcie trzy powody, dla których mógł to zrobić niechcący. Najlepszy opowiedzcie przy kolacji.`,
    },
    confusableWith: ['fundamental-attribution-error', 'occams-razor'],
  },
];
