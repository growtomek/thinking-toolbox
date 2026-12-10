// Economics. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: 'scarcity',
    category: 'economics',
    emoji: '🍪',
    level: 1,
    name: { en: 'Scarcity', pl: 'Niedobór' },
    hook: { en: 'There is never enough for everyone.', pl: 'Nigdy nie ma dość dla wszystkich.' },
    explain: {
      en: 'Scarcity means there is not enough of something for everyone to have all they want. Time, money and snacks run out. So we must choose who gets what.',
      pl: 'Niedobór to sytuacja, gdy czegoś nie starcza dla wszystkich. Czas, pieniądze i słodycze się kończą. Dlatego trzeba wybierać, kto co dostanie.',
    },
    example: {
      en: 'Zosia gets 10 zł pocket money. She wants a book, stickers and an ice cream. Each costs 10 zł. She cannot have all three, so she must pick one.',
      pl: 'Zosia dostaje 10 zł kieszonkowego. Chce książkę, naklejki i lody. Każda rzecz kosztuje 10 zł. Nie może mieć wszystkich trzech, więc wybiera jedną.',
    },
    ask: {
      en: 'What is limited here, and how should we share it?',
      pl: 'Czego tu jest za mało i jak się tym podzielić?',
    },
    scenarios: [
      {
        text: {
          en: 'The school show has only 30 seats. Fifty children want to watch it.',
          pl: 'Na szkolnym przedstawieniu jest tylko 30 miejsc. Chce je obejrzeć pięćdziesięcioro dzieci.',
        },
        why: {
          en: 'There is less than people want. Someone will miss out, so the school must decide a fair way to choose.',
          pl: 'Jest mniej, niż ludzie chcą. Ktoś nie wejdzie, więc szkoła musi wymyślić uczciwy sposób wyboru.',
        },
      },
      {
        text: {
          en: 'There is one tablet at home and three children want it this afternoon.',
          pl: 'W domu jest jeden tablet, a trójka dzieci chce go dziś po południu.',
        },
        why: {
          en: 'The tablet and the afternoon are limited. The family has to decide who gets it and for how long.',
          pl: 'Tablet i popołudnie są ograniczone. Rodzina musi zdecydować, kto go dostanie i na jak długo.',
        },
      },
    ],
    mission: {
      en: 'Put 5 sweets on the table for 3 people. Agree on a fair way to share them. Then name one more thing at home that runs out.',
      pl: 'Połóżcie na stole 5 cukierków dla 3 osób. Ustalcie uczciwy sposób podziału. Potem nazwijcie jeszcze jedną rzecz w domu, której brakuje.',
    },
    confusableWith: ['trade-offs', 'supply-demand'],
  },
  {
    id: 'supply-demand',
    category: 'economics',
    emoji: '🍋',
    level: 1,
    name: { en: 'Supply and demand', pl: 'Popyt i podaż' },
    hook: { en: 'Prices go up when many want few things.', pl: 'Cena rośnie, gdy wielu chce niewielu rzeczy.' },
    explain: {
      en: 'Supply is how much there is to sell. Demand is how many people want it. Many buyers and few things push the price up. Lots of things and few buyers push it down.',
      pl: 'Podaż to ile jest do sprzedania. Popyt to ilu ludzi tego chce. Dużo chętnych i mało towaru podnosi cenę. Dużo towaru i mało chętnych ją obniża.',
    },
    example: {
      en: 'Antek sells lemonade. On a hot day everyone is thirsty, so he charges 3 zł. When it rains nobody wants any, so he lowers the price to 1 zł.',
      pl: 'Antek sprzedaje lemoniadę. W upalny dzień wszyscy chcą pić, więc bierze 3 zł. Gdy pada, nikt jej nie chce, więc obniża cenę do 1 zł.',
    },
    ask: {
      en: 'How many want this, how much is there, and what does that do to the price?',
      pl: 'Ilu ludzi tego chce, ile tego jest i co to robi z ceną?',
    },
    scenarios: [
      {
        text: {
          en: 'A rare shiny trading card sells for 20 zł at school. A common card of the same game sells for 50 groszy.',
          pl: 'Rzadka błyszcząca karta kosztuje w szkole 20 zł. Zwykła karta z tej samej gry kosztuje 50 groszy.',
        },
        why: {
          en: 'Many children want the rare card but few exist. Everyone has the common one, so nobody pays much.',
          pl: 'Wiele dzieci chce rzadkiej karty, a jest ich mało. Zwykłą kartę ma każdy, więc nikt nie zapłaci dużo.',
        },
      },
      {
        text: {
          en: 'In winter, strawberries in the shop cost three times more than in summer.',
          pl: 'Zimą truskawki w sklepie kosztują trzy razy więcej niż latem.',
        },
        why: {
          en: 'In summer there are piles of strawberries. In winter there are few, but people still want them, so the price climbs.',
          pl: 'Latem jest mnóstwo truskawek. Zimą jest ich mało, a ludzie nadal je chcą, więc cena rośnie.',
        },
      },
    ],
    mission: {
      en: 'On the next shopping trip, find one thing that costs more now than in another season. Guess why together.',
      pl: 'Podczas następnych zakupów znajdźcie rzecz, która jest teraz droższa niż w innej porze roku. Zgadnijcie razem dlaczego.',
    },
    confusableWith: ['scarcity'],
  },
  {
    id: 'optimization',
    category: 'economics',
    emoji: '🎯',
    level: 2,
    name: { en: 'Optimization', pl: 'Optymalizacja' },
    hook: { en: 'Find the best mix within your limits.', pl: 'Znajdź najlepszy wybór w swoich granicach.' },
    explain: {
      en: 'You always have limits, like time, money or space. Optimizing means finding the mix that gives you the most of what you want inside those limits.',
      pl: 'Zawsze masz jakieś granice, jak czas, pieniądze czy miejsce. Optymalizacja to znalezienie takiego zestawu, który da ci najwięcej tego, na czym ci zależy.',
    },
    example: {
      en: 'Kuba has 20 zł and wants the most stickers. Shop A sells 5 for 10 zł. Shop B sells 12 for 20 zł. He compares and picks shop B.',
      pl: 'Kuba ma 20 zł i chce mieć jak najwięcej naklejek. W sklepie A 5 kosztuje 10 zł. W sklepie B 12 kosztuje 20 zł. Porównuje i wybiera sklep B.',
    },
    ask: {
      en: 'Given my limits, which choice gives me the most of what I want?',
      pl: 'Który wybór da mi najwięcej tego, na czym mi zależy, przy moich ograniczeniach?',
    },
    scenarios: [
      {
        text: {
          en: 'Ola can carry only 10 kilos in her camp backpack. She weighs each item and picks the ones that give the most fun for the weight.',
          pl: 'Ola może zabrać na obóz tylko 10 kilogramów w plecaku. Waży każdą rzecz i wybiera te, które dają najwięcej frajdy w stosunku do wagi.',
        },
        why: {
          en: 'There is a fixed limit, so she searches for the best combination inside it.',
          pl: 'Granica jest stała, więc szuka najlepszego zestawu, który się w niej mieści.',
        },
      },
      {
        text: {
          en: 'Antek has one hour before three tests. One test is hard, two are easy. He plans how many minutes to give each to get the best total result.',
          pl: 'Antek ma godzinę przed trzema sprawdzianami. Jeden jest trudny, dwa łatwe. Planuje, ile minut poświęcić każdemu, żeby wynik był jak najlepszy.',
        },
        why: {
          en: 'Time is limited. He splits it in the way that gives the highest score overall.',
          pl: 'Czas jest ograniczony. Dzieli go tak, żeby suma wyników była jak najwyższa.',
        },
      },
    ],
    mission: {
      en: 'Plan one family Saturday with 6 hours and 100 zł. Each person lists wishes. Find the plan that pleases the most people.',
      pl: 'Zaplanujcie sobotę dla rodziny z 6 godzinami i 100 zł. Każdy wypisuje życzenia. Znajdźcie plan, który ucieszy najwięcej osób.',
    },
    confusableWith: ['efficiency', 'trade-offs'],
  },
  {
    id: 'trade-offs',
    category: 'economics',
    emoji: '⚖️',
    level: 1,
    name: { en: 'Trade-offs', pl: 'Kompromisy' },
    hook: { en: 'Every yes is a no to something else.', pl: 'Każde „tak” to „nie” dla czegoś innego.' },
    explain: {
      en: 'When you pick one thing, you give up another. What you give up is the price of your choice. Good choosers look at what they lose too.',
      pl: 'Gdy wybierasz jedną rzecz, rezygnujesz z innej. To, z czego rezygnujesz, jest ceną twojego wyboru. Mądrzy wybierają, patrząc też na to, co tracą.',
    },
    example: {
      en: 'Ola can go to the park or watch a film. If she goes to the park, she misses the film. If she stays in, she misses the sun.',
      pl: 'Ola może iść do parku albo obejrzeć film. Jeśli pójdzie do parku, ominie ją film. Jeśli zostanie w domu, ominie ją słońce.',
    },
    ask: {
      en: 'What do I give up if I choose this?',
      pl: 'Z czego rezygnuję, jeśli wybiorę to?',
    },
    scenarios: [
      {
        text: {
          en: 'Kuba can sleep in on Saturday or go to the early swimming class. He cannot do both.',
          pl: 'Kuba może w sobotę pospać dłużej albo iść na poranny basen. Nie może zrobić obu rzeczy.',
        },
        why: {
          en: 'Choosing sleep means giving up swimming. Choosing swimming means giving up sleep. Both choices have a cost.',
          pl: 'Wybór snu oznacza rezygnację z basenu. Wybór basenu oznacza rezygnację ze snu. Każdy wybór ma swoją cenę.',
        },
      },
      {
        text: {
          en: 'A bike with big wheels goes faster. A bike with small wheels is easier to carry up the stairs.',
          pl: 'Rower z dużymi kołami jedzie szybciej. Rower z małymi kołami łatwiej wnieść po schodach.',
        },
        why: {
          en: 'Every bike gains one good thing and loses another. You must decide which matters more to you.',
          pl: 'Każdy rower zyskuje coś dobrego i traci coś innego. Musisz zdecydować, co jest dla ciebie ważniejsze.',
        },
      },
    ],
    mission: {
      en: 'Before each family choice this week, say out loud: "If we pick this, we give up that." Count how many times you do it.',
      pl: 'Przed każdym rodzinnym wyborem w tym tygodniu powiedzcie głośno: „Jeśli wybierzemy to, zrezygnujemy z tamtego”. Policzcie, ile razy to zrobicie.',
    },
    confusableWith: ['scarcity', 'optimization'],
  },
  {
    id: 'specialization',
    category: 'economics',
    emoji: '🧑‍🍳',
    level: 1,
    name: { en: 'Specialization', pl: 'Specjalizacja' },
    hook: { en: 'Everyone does the job they do best.', pl: 'Każdy robi to, co wychodzi mu najlepiej.' },
    explain: {
      en: 'When each person does the one job they are best at, the whole group gets more done. Practice makes each of them faster and better at that job.',
      pl: 'Gdy każdy robi jedną rzecz, w której jest najlepszy, cała grupa zrobi więcej. Ćwiczenie sprawia, że każdy jest w swojej pracy szybszy i lepszy.',
    },
    example: {
      en: 'Making pizza at home, Antek rolls the dough, Ola adds the toppings and Dad watches the oven. It is faster than everyone doing every step.',
      pl: 'Przy robieniu pizzy Antek wałkuje ciasto, Ola układa dodatki, a tata pilnuje piekarnika. Idzie szybciej, niż gdyby każdy robił wszystko po kolei.',
    },
    ask: {
      en: 'Who is best at which part, and can each of us stick to one?',
      pl: 'Kto jest w czym najlepszy i czy każdy może zająć się jedną częścią?',
    },
    scenarios: [
      {
        text: {
          en: 'Two friends make a comic. Zosia draws very well but writes slowly. Kuba writes funny jokes but cannot draw. They split the work that way.',
          pl: 'Dwoje przyjaciół robi komiks. Zosia świetnie rysuje, ale pisze wolno. Kuba pisze zabawne dowcipy, ale nie umie rysować. Dzielą się pracą właśnie tak.',
        },
        why: {
          en: 'Each does the part they do best, so the comic is better and finished sooner.',
          pl: 'Każde robi to, co umie najlepiej, więc komiks jest lepszy i szybciej gotowy.',
        },
      },
      {
        text: {
          en: 'For the school fair, one child only bakes, one only makes signs and one only takes the money.',
          pl: 'Na szkolnym festynie jedno dziecko tylko piecze, drugie tylko robi napisy, a trzecie tylko przyjmuje pieniądze.',
        },
        why: {
          en: 'Each stays with one job and gets quick at it, so the stall runs smoothly.',
          pl: 'Każde zostaje przy jednym zadaniu i szybko się w nim wprawia, więc stoisko działa sprawnie.',
        },
      },
    ],
    mission: {
      en: 'Cook one family meal where each person has only one job. Afterwards, ask whether it was faster than everyone doing everything.',
      pl: 'Ugotujcie rodzinny posiłek, w którym każdy ma tylko jedno zadanie. Potem zapytajcie, czy poszło szybciej, niż gdyby każdy robił wszystko.',
    },
    confusableWith: ['interdependence', 'cooperation'],
  },
  {
    id: 'interdependence',
    category: 'economics',
    emoji: '🕸️',
    level: 1,
    name: { en: 'Interdependence', pl: 'Współzależność' },
    hook: { en: 'We all need each other to get by.', pl: 'Wszyscy potrzebujemy siebie nawzajem.' },
    explain: {
      en: 'Nobody makes everything they use. We rely on many other people, and they rely on us. If one link breaks, others feel it.',
      pl: 'Nikt nie robi wszystkiego, czego używa. Polegamy na wielu ludziach, a oni polegają na nas. Gdy jedno ogniwo się zepsuje, czują to inni.',
    },
    example: {
      en: 'Zosia eats a roll with cheese. A farmer grew the wheat, a baker baked it, a driver brought it and a shop sold it. She knows none of them.',
      pl: 'Zosia je bułkę z serem. Rolnik wyhodował pszenicę, piekarz upiekł, kierowca przywiózł, a sklep sprzedał. Zosia nie zna żadnego z nich.',
    },
    ask: {
      en: 'Who else is needed for this to work, and who needs me?',
      pl: 'Kogo jeszcze trzeba, żeby to działało, i kto potrzebuje mnie?',
    },
    scenarios: [
      {
        text: {
          en: 'Heavy snow blocks the road, so the flour truck cannot reach the bakery. Soon the café across town has no cakes either.',
          pl: 'Obfity śnieg zablokował drogę, więc ciężarówka z mąką nie dojechała do piekarni. Wkrótce kawiarnia po drugiej stronie miasta też nie ma ciast.',
        },
        why: {
          en: 'The problem spread along a chain of people who depend on each other.',
          pl: 'Kłopot przeszedł wzdłuż łańcucha ludzi, którzy od siebie zależą.',
        },
      },
      {
        text: {
          en: 'Ola brings a pencil case to school. A paper maker, a factory worker, a lorry driver and a shopkeeper all had a part in it.',
          pl: 'Ola ma w szkole piórnik. Papiernik, robotnik z fabryki, kierowca ciężarówki i sprzedawca mieli w nim swój udział.',
        },
        why: {
          en: 'One simple thing needed the work of many people who never met.',
          pl: 'Jedna prosta rzecz potrzebowała pracy wielu ludzi, którzy się nie znają.',
        },
      },
    ],
    mission: {
      en: 'Pick one breakfast food. Together, name five people who helped it reach your table.',
      pl: 'Wybierzcie jedną rzecz ze śniadania. Nazwijcie razem pięć osób, które pomogły jej trafić na wasz stół.',
    },
    confusableWith: ['specialization', 'ecosystems'],
  },
  {
    id: 'efficiency',
    category: 'economics',
    emoji: '⏱️',
    level: 2,
    name: { en: 'Efficiency', pl: 'Wydajność' },
    hook: { en: 'Same result, less waste.', pl: 'Ten sam wynik, mniej marnowania.' },
    explain: {
      en: 'Being efficient means getting the job done with less time, money or effort wasted. You do not do less. You waste less.',
      pl: 'Być wydajnym to wykonać zadanie, marnując mniej czasu, pieniędzy lub wysiłku. Nie robisz mniej. Marnujesz mniej.',
    },
    example: {
      en: 'Kuba carries ten plates to the table, one at a time. Then he stacks five and takes two trips. The table is set in half the time.',
      pl: 'Kuba nosi dziesięć talerzy na stół po jednym. Potem układa pięć na stosie i idzie dwa razy. Stół jest nakryty w połowę krócej.',
    },
    ask: {
      en: 'Where am I wasting time or effort, and how can I stop?',
      pl: 'Gdzie marnuję czas albo wysiłek i jak mogę przestać?',
    },
    scenarios: [
      {
        text: {
          en: 'Mum used to go up and down the stairs six times to put away laundry. Now she sorts it into piles first and goes up once.',
          pl: 'Mama chodziła po schodach sześć razy, żeby odnieść pranie. Teraz najpierw sortuje je na stosy i idzie raz.',
        },
        why: {
          en: 'The washing ends up in the same place. She just wastes fewer steps getting it there.',
          pl: 'Pranie ląduje w tym samym miejscu. Mama po prostu marnuje mniej kroków, żeby je tam zanieść.',
        },
      },
      {
        text: {
          en: 'Zosia finds a shortcut across the yard to school. She arrives 5 minutes earlier with the same walking pace.',
          pl: 'Zosia znajduje skrót przez podwórko do szkoły. Dociera 5 minut wcześniej, idąc tak samo szybko.',
        },
        why: {
          en: 'The result is the same, but the route wastes less time.',
          pl: 'Wynik jest ten sam, ale droga marnuje mniej czasu.',
        },
      },
    ],
    mission: {
      en: 'Time one chore, like setting the table. Then find one wasteful step to cut and time it again.',
      pl: 'Zmierzcie czas jednego obowiązku, na przykład nakrywania do stołu. Potem znajdźcie jeden zbędny ruch do wycięcia i zmierzcie znowu.',
    },
    confusableWith: ['optimization', 'minimize-energy'],
  },
  {
    id: 'debt',
    category: 'economics',
    emoji: '💸',
    level: 2,
    name: { en: 'Debt', pl: 'Dług' },
    hook: { en: 'Borrowing buys now and costs later.', pl: 'Pożyczka kupuje dziś, a kosztuje potem.' },
    explain: {
      en: 'Debt means using money now that you must pay back later, often with a little extra. It lets you have things sooner. But it makes your future money smaller.',
      pl: 'Dług to użycie pieniędzy dziś, które trzeba oddać później, często z dodatkiem. Pozwala mieć coś szybciej. Ale zmniejsza twoje przyszłe pieniądze.',
    },
    example: {
      en: 'Kuba borrows 10 zł from his sister to buy a toy. He promises to give back 12 zł. For three weeks his pocket money is smaller.',
      pl: 'Kuba pożycza od siostry 10 zł na zabawkę. Obiecuje oddać 12 zł. Przez trzy tygodnie ma mniej kieszonkowego.',
    },
    ask: {
      en: 'Can I really pay this back, and is it worth the extra cost?',
      pl: 'Czy naprawdę oddam to w terminie i czy warto dopłacić?',
    },
    scenarios: [
      {
        text: {
          en: 'Antek wants a bike now. His parents lend him the money, and he pays back 5 zł every week for many months.',
          pl: 'Antek chce rower od razu. Rodzice pożyczają mu pieniądze, a on oddaje po 5 zł co tydzień przez wiele miesięcy.',
        },
        why: {
          en: 'He gets the bike today, but part of every future pocket money must go to paying it back.',
          pl: 'Rower ma dziś, ale część każdego przyszłego kieszonkowego musi oddać.',
        },
      },
      {
        text: {
          en: 'A girl borrows 20 zł from a classmate for a school trip. The classmate says: "Give me back 22 zł on Friday."',
          pl: 'Dziewczynka pożycza od koleżanki 20 zł na wycieczkę. Koleżanka mówi: „Oddaj mi w piątek 22 zł”.',
        },
        why: {
          en: 'She pays more than she got. That extra is the cost of getting money early.',
          pl: 'Oddaje więcej, niż dostała. Ta dopłata to koszt wcześniejszego dostania pieniędzy.',
        },
      },
    ],
    mission: {
      en: 'Play family bank. A child can borrow 5 zł from a parent and must give back 6 zł in two weeks. Talk about how it felt.',
      pl: 'Pobawcie się w rodzinny bank. Dziecko pożycza od rodzica 5 zł i za dwa tygodnie oddaje 6 zł. Porozmawiajcie, jak się z tym czuło.',
    },
  },
  {
    id: 'monopoly-competition',
    category: 'economics',
    emoji: '🏪',
    level: 2,
    name: { en: 'Monopoly and competition', pl: 'Monopol i konkurencja' },
    hook: { en: 'One seller sets the price. Many sellers compete.', pl: 'Jeden sprzedawca ustala cenę, wielu konkuruje.' },
    explain: {
      en: 'A monopoly is when only one seller offers something. It can raise prices. Competition is when many sellers fight for buyers. Then prices fall and quality rises.',
      pl: 'Monopol to sytuacja, gdy tylko jeden sprzedawca ma jakąś rzecz. Może podnosić ceny. Konkurencja to wielu sprzedawców walczących o klientów. Wtedy ceny spadają, a jakość rośnie.',
    },
    example: {
      en: 'Only one stand sells ice cream on the beach, for 8 zł. A second stand opens at 5 zł. The first one lowers its price and adds sprinkles.',
      pl: 'Na plaży tylko jedna budka sprzedaje lody po 8 zł. Otwiera się druga po 5 zł. Pierwsza obniża cenę i dodaje posypkę.',
    },
    ask: {
      en: 'Does the buyer have a choice, or is there only one seller?',
      pl: 'Czy kupujący ma wybór, czy jest tylko jeden sprzedawca?',
    },
    scenarios: [
      {
        text: {
          en: 'At summer camp, the only kiosk sells snacks. Each week the prices creep up, and the children have nowhere else to go.',
          pl: 'Na obozie jest tylko jeden kiosk z przekąskami. Co tydzień ceny rosną, a dzieci nie mają dokąd pójść.',
        },
        why: {
          en: 'With one seller and no choice, nothing stops the price from rising.',
          pl: 'Gdy jest jeden sprzedawca i brak wyboru, nic nie powstrzymuje wzrostu ceny.',
        },
      },
      {
        text: {
          en: 'Two children sell friendship bracelets at the school fair. One gives a free sticker. The other lowers her price.',
          pl: 'Dwie dziewczynki sprzedają na festynie bransoletki przyjaźni. Jedna dodaje gratis naklejkę. Druga obniża cenę.',
        },
        why: {
          en: 'They compete for the same buyers, so buyers get better deals.',
          pl: 'Konkurują o tych samych kupujących, więc kupujący dostają lepsze oferty.',
        },
      },
    ],
    mission: {
      en: 'At a market or mall, find something sold by many sellers and something sold by only one. Compare the prices.',
      pl: 'Na targu lub w galerii znajdźcie coś, co sprzedaje wielu sprzedawców, i coś, co sprzedaje tylko jeden. Porównajcie ceny.',
    },
    confusableWith: ['supply-demand'],
  },
  {
    id: 'creative-destruction',
    category: 'economics',
    emoji: '📼',
    level: 2,
    name: { en: 'Creative destruction', pl: 'Twórcza destrukcja' },
    hook: { en: 'New things replace old ones.', pl: 'Nowe rzeczy zastępują stare.' },
    explain: {
      en: 'When a better way arrives, the old way fades away. That hurts the people who did the old job. But it also makes room for new jobs and new ideas.',
      pl: 'Gdy pojawia się lepszy sposób, stary znika. To boli ludzi, którzy robili starą pracę. Ale robi też miejsce na nowe zajęcia i pomysły.',
    },
    example: {
      en: 'Grandma used to rent films on tapes from a shop. Then films came to the internet. The shops closed, but new jobs appeared online.',
      pl: 'Babcia wypożyczała kiedyś filmy na kasetach ze sklepu. Potem filmy trafiły do internetu. Sklepy się zamknęły, ale w sieci pojawiły się nowe prace.',
    },
    ask: {
      en: 'What is the new way, what does it replace, and who gains or loses?',
      pl: 'Co jest nowym sposobem, co zastępuje i kto na tym zyskuje lub traci?',
    },
    scenarios: [
      {
        text: {
          en: 'Long ago, people used horses and carts to travel. When cars arrived, the cart makers lost work. But car factories opened.',
          pl: 'Dawno temu ludzie jeździli końmi i wozami. Gdy pojawiły się samochody, wytwórcy wozów stracili pracę. Ale otworzyły się fabryki aut.',
        },
        why: {
          en: 'A new invention wiped out an old trade and also created a whole new one.',
          pl: 'Nowy wynalazek zniszczył stare rzemiosło, ale też stworzył zupełnie nowe.',
        },
      },
      {
        text: {
          en: 'Photo shops once printed every holiday picture. Phones took over, so the shops closed. Now people sell photo apps instead.',
          pl: 'Zakłady fotograficzne drukowały kiedyś każde wakacyjne zdjęcie. Telefony je zastąpiły, więc zakłady się zamknęły. Teraz ludzie robią aplikacje do zdjęć.',
        },
        why: {
          en: 'The old business died because something better came, and a new kind of business grew from it.',
          pl: 'Stary biznes zniknął, bo pojawiło się coś lepszego, a z tego wyrósł nowy rodzaj firm.',
        },
      },
    ],
    mission: {
      en: 'Ask a grandparent about 3 things from their childhood that no longer exist. Find out what replaced each one.',
      pl: 'Zapytajcie dziadków o 3 rzeczy z ich dzieciństwa, których już nie ma. Dowiedzcie się, co zajęło miejsce każdej z nich.',
    },
    confusableWith: ['natural-selection'],
  },
  {
    id: 'greshams-law',
    category: 'economics',
    emoji: '🪙',
    level: 2,
    name: { en: 'Gresham’s law', pl: 'Prawo Kopernika-Greshama' },
    hook: { en: 'Bad drives out good when both count the same.', pl: 'Zło wypiera dobro, gdy liczą się tak samo.' },
    explain: {
      en: 'If a good coin and a bad coin are worth the same, people keep the good one and spend the bad one. It works for behaviour too. If cheating and honest work are rewarded alike, cheating spreads.',
      pl: 'Gdy dobra i zła moneta mają tę samą wartość, ludzie chowają dobrą, a wydają złą. Tak jest też z zachowaniem. Gdy oszustwo i uczciwa praca są nagradzane tak samo, oszustwo się szerzy.',
    },
    example: {
      en: 'At school a shiny card and a torn copy trade one for one. Everyone gives away the torn ones and keeps the shiny ones. Soon only torn cards are left in trades.',
      pl: 'W szkole błyszcząca karta i podarta kopia wymieniają się jeden do jednego. Wszyscy oddają podarte, a błyszczące chowają. Wkrótce w wymianie krążą tylko podarte.',
    },
    ask: {
      en: 'Are good and bad treated the same here, and who will give up first?',
      pl: 'Czy dobre i złe jest tu traktowane tak samo i kto pierwszy się podda?',
    },
    scenarios: [
      {
        text: {
          en: 'The teacher gives the same sticker for homework done well and for homework copied. After a month, half the class copies.',
          pl: 'Nauczycielka daje tę samą naklejkę za dobrze odrobioną pracę domową i za przepisaną. Po miesiącu połowa klasy przepisuje.',
        },
        why: {
          en: 'The easy, bad way gets the same reward, so it pushes out the careful, good way.',
          pl: 'Łatwa, zła droga dostaje taką samą nagrodę, więc wypiera staranną, dobrą.',
        },
      },
      {
        text: {
          en: 'Long ago a coin of real silver and a cheap fake coin both counted as 1 zloty. People kept the silver ones at home and spent only the fake ones.',
          pl: 'Dawno temu moneta z prawdziwego srebra i tania podróbka liczyły się jako 1 złoty. Ludzie chowali srebrne w domu, a wydawali tylko podróbki.',
        },
        why: {
          en: 'Because both had the same value, the bad coin pushed the good one out of use.',
          pl: 'Ponieważ obie miały tę samą wartość, zła moneta wyparła dobrą z obiegu.',
        },
      },
    ],
    mission: {
      en: 'Look for a family rule that treats effort and laziness the same. Change it so honest effort gets a clear reward.',
      pl: 'Poszukajcie domowej zasady, która traktuje starania i lenistwo tak samo. Zmieńcie ją tak, by uczciwy wysiłek dostawał jasną nagrodę.',
    },
    confusableWith: ['incentives', 'bias-from-incentives'],
  },
  {
    id: 'bubbles',
    category: 'economics',
    emoji: '🫧',
    level: 2,
    name: { en: 'Bubbles', pl: 'Bańki' },
    hook: { en: 'Prices rise because prices are rising.', pl: 'Ceny rosną, bo ceny rosną.' },
    explain: {
      en: 'In a bubble, people buy something only because its price keeps going up. The price grows far above what it is really worth. Then it pops and falls fast.',
      pl: 'W bańce ludzie kupują coś tylko dlatego, że jego cena ciągle rośnie. Cena wzrasta znacznie ponad prawdziwą wartość. Potem bańka pęka, a cena szybko spada.',
    },
    example: {
      en: 'A new card is the craze. Its price jumps from 2 zł to 20 zł. Kids buy it only to sell it later. When the teacher bans trading, it falls to 1 zł.',
      pl: 'Nowa karta to szał. Jej cena skacze z 2 zł na 20 zł. Dzieci kupują ją tylko po to, by odsprzedać. Gdy nauczycielka zakazuje wymiany, cena spada do 1 zł.',
    },
    ask: {
      en: 'Would I still want this if its price stopped rising?',
      pl: 'Czy nadal bym tego chciał, gdyby cena przestała rosnąć?',
    },
    scenarios: [
      {
        text: {
          en: 'A toy costs 3 zł in the shop. On the playground kids sell it for 30 zł because "next week it will be worth even more".',
          pl: 'Zabawka kosztuje w sklepie 3 zł. Na boisku dzieci sprzedają ją za 30 zł, bo „za tydzień będzie jeszcze więcej warta”.',
        },
        why: {
          en: 'The price is far above the real value. People pay it only because they hope someone will pay more later.',
          pl: 'Cena jest znacznie wyższa od prawdziwej wartości. Ludzie płacą ją tylko w nadziei, że ktoś później zapłaci więcej.',
        },
      },
      {
        text: {
          en: 'Everyone in class buys a rubber duck because the price keeps climbing. One day nobody wants it, and children are stuck with ducks worth almost nothing.',
          pl: 'Cała klasa kupuje gumową kaczkę, bo jej cena ciągle rośnie. Pewnego dnia nikt jej nie chce, a dzieci zostają z kaczkami wartymi prawie nic.',
        },
        why: {
          en: 'The price rose on excitement alone. When the excitement stopped, the price crashed.',
          pl: 'Cena rosła tylko od emocji. Gdy emocje opadły, cena runęła.',
        },
      },
    ],
    mission: {
      en: 'Auction a plain pebble with play money. First agree what it is really worth. Then compare it with the final price.',
      pl: 'Zorganizujcie aukcję zwykłego kamyka za zabawkowe pieniądze. Najpierw ustalcie, ile naprawdę jest wart. Potem porównajcie to z ostateczną ceną.',
    },
    confusableWith: ['social-proof', 'supply-demand'],
  },
];
