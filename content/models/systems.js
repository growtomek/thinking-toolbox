// Systems: how parts work together over time. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: 'feedback-loops',
    category: 'systems',
    emoji: '🔄',
    level: 2,
    name: { en: 'Feedback loops', pl: 'Pętle sprzężenia zwrotnego' },
    hook: { en: 'What you do comes back and changes what happens next.', pl: 'To, co robisz, wraca i zmienia to, co będzie dalej.' },
    explain: {
      en: 'A result can circle back and change its own cause. Sometimes it makes more of the same, so it snowballs. Sometimes it pushes back, so things settle down.',
      pl: 'Wynik może wrócić i zmienić swoją własną przyczynę. Czasem robi się więcej tego samego i wszystko rośnie jak kula śnieżna. Czasem coś się cofa i wszystko się uspokaja.',
    },
    example: {
      en: 'Zosia practises the piano and plays better. Playing better feels good, so she practises more. That makes her even better. The loop keeps feeding itself.',
      pl: 'Zosia ćwiczy na pianinie i gra coraz lepiej. Granie lepiej jest fajne, więc ćwiczy więcej. Przez to gra jeszcze lepiej. Pętla sama się napędza.',
    },
    ask: {
      en: 'Does the result of this circle back and make more of itself, or less?',
      pl: 'Czy wynik tego wraca i robi więcej tego samego, czy mniej?',
    },
    scenarios: [
      {
        text: {
          en: 'Antek is tired, so he skips breakfast. Without breakfast he is even more tired at school. So he skips breakfast again the next day.',
          pl: 'Antek jest zmęczony, więc nie je śniadania. Bez śniadania w szkole jest jeszcze bardziej zmęczony. Więc następnego dnia znów nie je śniadania.',
        },
        why: {
          en: 'The result (more tiredness) feeds back into its cause (skipping breakfast). The loop spins faster each day until someone breaks it.',
          pl: 'Wynik (większe zmęczenie) wraca do swojej przyczyny (brak śniadania). Pętla kręci się szybciej każdego dnia, aż ktoś ją przerwie.',
        },
      },
      {
        text: {
          en: 'A video gets a few likes. The app shows it to more kids. More kids see it, so it gets even more likes, and it is shown to even more kids.',
          pl: 'Filmik dostaje kilka serduszek. Aplikacja pokazuje go większej liczbie dzieci. Więcej dzieci go widzi, więc dostaje jeszcze więcej serduszek i jest pokazywany jeszcze większej liczbie dzieci.',
        },
        why: {
          en: 'Each result makes the next round bigger. Look for the circle where output becomes input.',
          pl: 'Każdy wynik powiększa następną rundę. Szukaj koła, w którym to, co wyszło, wraca na wejście.',
        },
      },
      {
        text: {
          en: 'A thermostat turns the heating off when the room gets warm. When the room cools, it turns the heating on again.',
          pl: 'Termostat wyłącza ogrzewanie, gdy w pokoju jest ciepło. Gdy pokój stygnie, włącza ogrzewanie z powrotem.',
        },
        why: {
          en: 'The room temperature is sent back to the controller, and the controller changes the temperature. That is a loop that pushes back.',
          pl: 'Temperatura w pokoju wraca do sterownika, a sterownik ją zmienia. To pętla, która przeciwdziała zmianie.',
        },
      },
    ],
    mission: {
      en: 'Find one loop at home this week. Draw it as a circle of arrows on paper. Then decide where you could break it or push it.',
      pl: 'Znajdźcie w tym tygodniu jedną pętlę w domu. Narysujcie ją na kartce jako koło ze strzałek. Potem zdecydujcie, gdzie można ją przerwać albo popchnąć.',
    },
    confusableWith: ['equilibrium', 'catalysts'],
  },
  {
    id: 'equilibrium',
    category: 'systems',
    emoji: '⚖️',
    level: 2,
    name: { en: 'Equilibrium', pl: 'Równowaga' },
    hook: { en: 'Things push back until they settle in a steady place.', pl: 'Rzeczy się cofają, aż ustalą się w stałym miejscu.' },
    explain: {
      en: 'Many systems have a steady state. If you push them away, forces pull them back. To really change a system, you must change what holds it there.',
      pl: 'Wiele układów ma stan stały. Gdy je odepchniesz, siły ściągają je z powrotem. Żeby naprawdę coś zmienić, trzeba zmienić to, co je tam trzyma.',
    },
    example: {
      en: 'Kuba tidies his room. After one week it is messy again, just like before. Nothing changed the habits that made the mess, so the room went back to its usual state.',
      pl: 'Kuba sprząta pokój. Po tygodniu znów jest bałagan, taki jak dawniej. Nic nie zmieniło nawyków, które robią bałagan, więc pokój wrócił do swojego zwykłego stanu.',
    },
    ask: {
      en: 'What keeps this in its usual state, and what would I have to change to move it?',
      pl: 'Co trzyma to w zwykłym stanie i co musiałbym zmienić, żeby to ruszyć?',
    },
    scenarios: [
      {
        text: {
          en: 'A class gets a new strict rule about talking. For two days it is quiet. Then the noise slowly climbs back to where it always was.',
          pl: 'Klasa dostaje nową surową zasadę o rozmawianiu. Przez dwa dni jest cicho. Potem hałas powoli wraca do poziomu, jaki był zawsze.',
        },
        why: {
          en: 'The class has a steady level of noise. A small push moves it for a while, but forces pull it back. Only changing the cause would change the level.',
          pl: 'Klasa ma swój stały poziom hałasu. Mały nacisk przesuwa go na chwilę, ale siły ściągają go z powrotem. Poziom zmieni się tylko wtedy, gdy zmieni się przyczyna.',
        },
      },
      {
        text: {
          en: 'Ola goes on a strict diet and loses two kilos. Her body feels hungry all the time. Soon she is back at her old weight.',
          pl: 'Ola przechodzi na surową dietę i chudnie dwa kilogramy. Jej ciało jest ciągle głodne. Wkrótce wraca do dawnej wagi.',
        },
        why: {
          en: 'The body pulls back toward its usual state when pushed away. A short push does not change where it settles.',
          pl: 'Ciało wraca do swojego zwykłego stanu, gdy się je odepchnie. Krótki nacisk nie zmienia miejsca, w którym się ustala.',
        },
      },
    ],
    mission: {
      en: 'Pick one thing at home that always returns to the same state, like the shoe pile. Find out what keeps it there. Change that one cause and watch for a week.',
      pl: 'Wybierzcie coś w domu, co zawsze wraca do tego samego stanu, na przykład stos butów. Znajdźcie, co to tam trzyma. Zmieńcie tę jedną przyczynę i obserwujcie przez tydzień.',
    },
    confusableWith: ['feedback-loops', 'inertia'],
  },
  {
    id: 'bottlenecks',
    category: 'systems',
    emoji: '🍼',
    level: 1,
    name: { en: 'Bottlenecks', pl: 'Wąskie gardło' },
    hook: { en: 'The slowest step decides how fast everything goes.', pl: 'Najwolniejszy krok decyduje, jak szybko idzie całość.' },
    explain: {
      en: 'A bottle pours slowly because its neck is narrow, however big the bottle is. In any job, one step is the slowest. Fix that step first. Speeding up the others changes nothing.',
      pl: 'Butelka leje się wolno, bo ma wąską szyjkę, choćby była bardzo duża. W każdym zadaniu jeden krok jest najwolniejszy. Popraw go najpierw. Przyspieszanie innych nic nie da.',
    },
    example: {
      en: 'Three kids make pancakes. Antek mixes fast and Zosia flips fast, but there is one small pan. Pancakes come out slowly. A second pan helps more than faster mixing.',
      pl: 'Troje dzieci robi naleśniki. Antek szybko miesza, Zosia szybko przewraca, ale jest tylko jedna mała patelnia. Naleśniki wychodzą wolno. Druga patelnia pomoże bardziej niż szybsze mieszanie.',
    },
    ask: {
      en: 'Which one step is the slowest, and how can I help just that step?',
      pl: 'Który jeden krok jest najwolniejszy i jak mogę pomóc właśnie jemu?',
    },
    scenarios: [
      {
        text: {
          en: 'Before school, everyone is ready in ten minutes, but the family waits twenty minutes. The reason: there is only one bathroom.',
          pl: 'Przed szkołą wszyscy są gotowi w dziesięć minut, ale rodzina czeka dwadzieścia. Powód: jest tylko jedna łazienka.',
        },
        why: {
          en: 'The single bathroom is the slow step that holds everyone up. Getting dressed faster would not help. Fix the narrow point.',
          pl: 'Jedna łazienka to wolny krok, który wszystkich zatrzymuje. Szybsze ubieranie się nie pomoże. Trzeba poprawić to wąskie miejsce.',
        },
      },
      {
        text: {
          en: 'A school fair has five stalls. Four have no queue. The cake stall has a queue out of the door, because only one parent sells.',
          pl: 'Na szkolnym festynie jest pięć stoisk. Przy czterech nie ma kolejki. Przy stoisku z ciastem kolejka wychodzi za drzwi, bo sprzedaje tylko jeden rodzic.',
        },
        why: {
          en: 'The whole fair is only as quick as its slowest point. Add a helper at the cake stall, not at the empty ones.',
          pl: 'Cały festyn jest tak szybki jak jego najwolniejsze miejsce. Dodaj pomocnika przy cieście, a nie przy pustych stoiskach.',
        },
      },
      {
        text: {
          en: 'Kuba has a big homework list. Maths takes five minutes, but the poster takes three hours. He keeps polishing his maths to finish sooner.',
          pl: 'Kuba ma długą listę zadań. Matematyka zajmuje pięć minut, ale plakat trzy godziny. On wciąż szlifuje matematykę, żeby skończyć szybciej.',
        },
        why: {
          en: 'He works on the wrong step. Only a faster poster makes the total time shorter.',
          pl: 'Pracuje nad złym krokiem. Tylko szybszy plakat skróci cały czas.',
        },
      },
    ],
    mission: {
      en: 'Time how long each step of getting out of the door takes. Find the slowest one. Change only that step and time it again.',
      pl: 'Zmierzcie, ile trwa każdy krok wychodzenia z domu. Znajdźcie najwolniejszy. Zmieńcie tylko ten krok i zmierzcie jeszcze raz.',
    },
    confusableWith: ['trade-offs', 'efficiency'],
  },
  {
    id: 'scale',
    category: 'systems',
    emoji: '📏',
    level: 2,
    name: { en: 'Scale', pl: 'Skala' },
    hook: { en: 'What works when small can break when big.', pl: 'Co działa, gdy jest małe, może się zepsuć, gdy jest duże.' },
    explain: {
      en: 'When something gets much bigger, the rules change. A way that works for 5 can fail for 500. Sometimes it also gets better, because size brings new chances.',
      pl: 'Gdy coś staje się dużo większe, zasady się zmieniają. Sposób, który działa dla 5, może nie działać dla 500. Czasem robi się też lepiej, bo wielkość daje nowe możliwości.',
    },
    example: {
      en: 'Ola picks a film for her three friends by asking each one. It takes a minute. For the whole school of 300 kids, asking each one would take all week. She needs a vote.',
      pl: 'Ola wybiera film dla trzech koleżanek, pytając każdą. Zajmuje to minutę. Dla całej szkoły, 300 dzieci, pytanie każdego trwałoby cały tydzień. Potrzebne jest głosowanie.',
    },
    ask: {
      en: 'If this became 10 times bigger, would the same way still work?',
      pl: 'Gdyby to było 10 razy większe, czy ten sam sposób nadal by działał?',
    },
    scenarios: [
      {
        text: {
          en: 'A tiny lemonade stand run by two friends is a hit. Now they want to sell in every shop in town. Making each glass by hand will not work any more.',
          pl: 'Mały kramik z lemoniadą dwójki przyjaciół robi furorę. Teraz chcą sprzedawać w każdym sklepie w mieście. Robienie każdej szklanki ręcznie już nie wystarczy.',
        },
        why: {
          en: 'A method that fits a small size breaks at a big size. They need a new way for the bigger job.',
          pl: 'Metoda, która pasuje do małej skali, zawodzi przy dużej. Potrzebują nowego sposobu na większe zadanie.',
        },
      },
      {
        text: {
          en: 'Zosia can remember the birthdays of her 6 cousins. Her uncle has 400 customers and needs a calendar app to do the same.',
          pl: 'Zosia pamięta urodziny swoich 6 kuzynów. Jej wuj ma 400 klientów i potrzebuje do tego aplikacji z kalendarzem.',
        },
        why: {
          en: 'The same task needs a different tool once the number grows a lot. Size changes what works.',
          pl: 'To samo zadanie wymaga innego narzędzia, gdy liczba bardzo rośnie. Wielkość zmienia to, co działa.',
        },
      },
    ],
    mission: {
      en: 'Pick a family habit, like the dinner chore list. Imagine 20 people at the table instead of 4. What would break? What new way would you need?',
      pl: 'Wybierzcie rodzinny zwyczaj, na przykład listę obowiązków przy kolacji. Wyobraźcie sobie 20 osób przy stole zamiast 4. Co by się zepsuło? Jakiego nowego sposobu byście potrzebowali?',
    },
    confusableWith: ['surface-area', 'critical-mass'],
  },
  {
    id: 'margin-of-safety',
    category: 'systems',
    emoji: '🛟',
    level: 1,
    name: { en: 'Margin of safety', pl: 'Margines bezpieczeństwa' },
    hook: { en: 'Leave extra room, because things go wrong.', pl: 'Zostaw zapas, bo rzeczy czasem idą źle.' },
    explain: {
      en: 'Do not plan for exactly what you expect. Plan for more. A bridge made to carry 10 trucks is built to carry 30. The extra room protects you when something surprises you.',
      pl: 'Nie planuj dokładnie na to, czego się spodziewasz. Zaplanuj więcej. Most na 10 ciężarówek buduje się na 30. Zapas chroni cię, gdy coś cię zaskoczy.',
    },
    example: {
      en: 'The bus to school takes 15 minutes. Kuba leaves 30 minutes early. One day the bus is stuck in traffic for 10 minutes. He is still on time.',
      pl: 'Autobus do szkoły jedzie 15 minut. Kuba wychodzi 30 minut wcześniej. Pewnego dnia autobus stoi w korku 10 minut. Kuba i tak jest na czas.',
    },
    ask: {
      en: 'How much extra room should I leave in case I am wrong?',
      pl: 'Ile zapasu powinienem zostawić na wypadek, gdybym się mylił?',
    },
    scenarios: [
      {
        text: {
          en: 'Ola has a train at 8:00. The walk takes exactly 20 minutes if nothing goes wrong. Her dad says: "Leave at 7:20, not 7:40."',
          pl: 'Ola ma pociąg o 8:00. Spacer trwa równo 20 minut, jeśli nic nie pójdzie źle. Tata mówi: „Wyjdź o 7:20, a nie o 7:40".',
        },
        why: {
          en: 'The extra 20 minutes protect her if she meets a red light, a lost shoe or a slow queue.',
          pl: 'Dodatkowe 20 minut chroni ją przed czerwonym światłem, zgubionym butem albo wolną kolejką.',
        },
      },
      {
        text: {
          en: 'Antek wants to spend all his pocket money on a toy. His sister says: "Keep some in case you need a bus ticket or a gift."',
          pl: 'Antek chce wydać całe kieszonkowe na zabawkę. Siostra mówi: „Zostaw trochę na wypadek, gdybyś potrzebował biletu albo prezentu".',
        },
        why: {
          en: 'A cushion of money protects him from surprises. Spending exactly everything leaves no room for a mistake.',
          pl: 'Poduszka z pieniędzy chroni go przed niespodziankami. Wydanie dokładnie wszystkiego nie zostawia miejsca na błąd.',
        },
      },
    ],
    mission: {
      en: 'Before your next trip, add a safety margin to the plan. Leave 15 minutes early or pack one extra snack. See what it saves you from.',
      pl: 'Przed następną wycieczką dodajcie do planu margines bezpieczeństwa. Wyjdźcie 15 minut wcześniej albo spakujcie jedną przekąskę więcej. Zobaczcie, przed czym was uratuje.',
    },
    confusableWith: ['probabilistic-thinking', 'inversion'],
  },
  {
    id: 'churn',
    category: 'systems',
    emoji: '🪣',
    level: 2,
    name: { en: 'Churn', pl: 'Odpływ' },
    hook: { en: 'Things leave as fast as they join, so growth is hard.', pl: 'Ile wpada, tyle wypada, więc nic nie rośnie.' },
    explain: {
      en: 'Imagine a bucket with a hole. You pour water in, but some always leaks out. If you lose as many as you gain, you stay the same. Often it is easier to plug the hole than to pour faster.',
      pl: 'Wyobraź sobie wiadro z dziurą. Nalewasz wodę, ale część zawsze wycieka. Jeśli tracisz tyle, ile zyskujesz, zostajesz w miejscu. Często łatwiej zatkać dziurę, niż nalewać szybciej.',
    },
    example: {
      en: 'Zosia starts a club and gets 4 new members every month. But 4 members quit every month, too. After a year, the club is still the same size.',
      pl: 'Zosia zakłada klub i co miesiąc zyskuje 4 nowych członków. Ale co miesiąc 4 członków odchodzi. Po roku klub ma wciąż tyle samo osób.',
    },
    ask: {
      en: 'How many are leaving, and why? Can I stop the leak instead of only adding more?',
      pl: 'Ilu odchodzi i dlaczego? Czy mogę zatkać dziurę, zamiast tylko dolewać?',
    },
    scenarios: [
      {
        text: {
          en: 'Kuba invites new kids to his football team every week. But kids keep quitting after two weeks, so the team never gets bigger.',
          pl: 'Kuba co tydzień zaprasza nowe dzieci do swojej drużyny piłkarskiej. Ale dzieci odchodzą po dwóch tygodniach, więc drużyna nigdy nie rośnie.',
        },
        why: {
          en: 'People leave as fast as they join. Asking why they quit will help more than inviting even more kids.',
          pl: 'Ludzie odchodzą tak szybko, jak przychodzą. Pytanie, dlaczego odchodzą, pomoże bardziej niż zapraszanie jeszcze większej liczby dzieci.',
        },
      },
      {
        text: {
          en: 'A school library buys 20 new books each year. But 20 books also get lost or torn each year, so the shelf is never fuller.',
          pl: 'Szkolna biblioteka kupuje co roku 20 nowych książek. Ale co roku 20 książek ginie albo się niszczy, więc półka nigdy nie robi się pełniejsza.',
        },
        why: {
          en: 'What goes out cancels what comes in. Taking better care of books fixes the leak.',
          pl: 'To, co wychodzi, znosi to, co przychodzi. Lepsze dbanie o książki zatyka dziurę.',
        },
      },
    ],
    mission: {
      en: 'Find a leaky bucket at home, like socks that vanish or a game that loses pieces. Count what leaves each month. Plan one way to plug the hole.',
      pl: 'Znajdźcie w domu dziurawe wiadro, na przykład skarpetki, które znikają, albo grę, która gubi elementy. Policzcie, ile ubywa co miesiąc. Zaplanujcie jeden sposób na zatkanie dziury.',
    },
    confusableWith: ['scarcity', 'feedback-loops'],
  },
  {
    id: 'algorithms',
    category: 'systems',
    emoji: '📋',
    level: 1,
    name: { en: 'Algorithms', pl: 'Algorytmy' },
    hook: { en: 'Write the steps down, and anyone can follow them.', pl: 'Zapisz kroki, a każdy będzie mógł je wykonać.' },
    explain: {
      en: 'An algorithm is a list of clear steps that gives the same result each time. A recipe is one. Good steps let you do hard things without thinking hard each time.',
      pl: 'Algorytm to lista jasnych kroków, która za każdym razem daje ten sam wynik. Przepis jest algorytmem. Dobre kroki pozwalają robić trudne rzeczy bez wysilania się za każdym razem.',
    },
    example: {
      en: 'Ola always forgets something for school. So she makes a checklist and sticks it on the door. Each morning she follows it step by step. Now she forgets nothing.',
      pl: 'Ola zawsze o czymś zapomina do szkoły. Więc robi listę kontrolną i przykleja ją na drzwiach. Co rano idzie po niej krok po kroku. Teraz o niczym nie zapomina.',
    },
    ask: {
      en: 'Can I write this as clear steps that work every time?',
      pl: 'Czy mogę zapisać to jako jasne kroki, które zawsze działają?',
    },
    scenarios: [
      {
        text: {
          en: 'Dad makes pancakes differently every time and sometimes they fail. Mum writes: "1. Mix. 2. Rest 10 minutes. 3. Pan hot. 4. Flip when bubbles appear." Now they are always good.',
          pl: 'Tata za każdym razem robi naleśniki inaczej i czasem się nie udają. Mama zapisuje: „1. Wymieszaj. 2. Odstaw na 10 minut. 3. Rozgrzej patelnię. 4. Przewróć, gdy pojawią się bąbelki". Teraz zawsze wychodzą dobre.',
        },
        why: {
          en: 'A fixed list of steps gives the same good result each time, and anyone can follow it.',
          pl: 'Stała lista kroków daje za każdym razem ten sam dobry wynik i każdy może ją wykonać.',
        },
      },
      {
        text: {
          en: 'Two kids always argue over who picks the game. They agree on a rule: take turns, and the youngest goes first. Now no one needs to argue.',
          pl: 'Dwoje dzieci kłóci się, kto wybiera grę. Ustalają zasadę: wybierają na zmianę, a pierwsze jest to młodsze. Teraz nie trzeba się kłócić.',
        },
        why: {
          en: 'A clear rule decides the answer the same way every time. No new thinking is needed.',
          pl: 'Jasna zasada za każdym razem rozstrzyga w ten sam sposób. Nie trzeba za każdym razem myśleć od nowa.',
        },
      },
    ],
    mission: {
      en: 'Pick a family job, like packing for a trip or feeding the cat. Write it as 5 clear steps. Let someone else do it using only your list.',
      pl: 'Wybierzcie rodzinne zadanie, na przykład pakowanie na wyjazd albo karmienie kota. Zapiszcie je w 5 jasnych krokach. Niech ktoś inny je wykona, mając tylko waszą listę.',
    },
    confusableWith: ['first-principles', 'replication'],
  },
  {
    id: 'critical-mass',
    category: 'systems',
    emoji: '🚀',
    level: 2,
    name: { en: 'Critical mass', pl: 'Masa krytyczna' },
    hook: { en: 'Past a certain size, a thing grows by itself.', pl: 'Po przekroczeniu pewnej wielkości coś rośnie samo.' },
    explain: {
      en: 'Some things stay small and slow until they reach a tipping point. After that they grow fast without extra pushing. Getting to that point is the hard part.',
      pl: 'Niektóre rzeczy długo są małe i wolne, aż dojdą do punktu zwrotnego. Potem rosną szybko bez dodatkowego pchania. Najtrudniej jest do tego punktu dojść.',
    },
    example: {
      en: 'At first only Ola plays a new card game at school. Then 5 kids play it. After that, everyone wants to join, and nobody has to be asked.',
      pl: 'Na początku w nową grę karcianą gra w szkole tylko Ola. Potem gra 5 dzieci. Później wszyscy chcą dołączyć i nikogo nie trzeba prosić.',
    },
    ask: {
      en: 'How many do we need before this keeps going by itself?',
      pl: 'Ilu nas musi być, żeby to dalej działo się samo?',
    },
    scenarios: [
      {
        text: {
          en: 'A new messaging app is useless when only 3 kids use it. When 30 kids in the class use it, everyone else wants it too.',
          pl: 'Nowy komunikator jest bezużyteczny, gdy używa go tylko 3 dzieci. Gdy używa go 30 dzieci z klasy, chcą go wszyscy pozostali.',
        },
        why: {
          en: 'After enough people join, more people join without anyone pushing. The first part is the hard part.',
          pl: 'Gdy dołączy wystarczająco dużo osób, dołączają kolejne, bez niczyjego pchania. Najtrudniejsza jest pierwsza część.',
        },
      },
      {
        text: {
          en: 'A school dance feels awkward when 5 people are on the floor. Once 20 are dancing, the floor fills up in minutes and nobody wants to leave.',
          pl: 'Szkolna dyskoteka jest niezręczna, gdy na parkiecie jest 5 osób. Gdy tańczy 20, parkiet zapełnia się w kilka minut i nikt nie chce wychodzić.',
        },
        why: {
          en: 'There is a number of people after which the party keeps itself going.',
          pl: 'Jest taka liczba osób, po której zabawa podtrzymuje się sama.',
        },
      },
    ],
    mission: {
      en: 'Start a small family club, like a weekly game night. Work out how many people it needs so it keeps going. Invite just enough to reach that number.',
      pl: 'Załóżcie mały rodzinny klub, na przykład cotygodniowy wieczór gier. Ustalcie, ilu osób potrzeba, żeby się utrzymał. Zaproście akurat tyle, żeby dojść do tej liczby.',
    },
    confusableWith: ['activation-energy', 'social-proof'],
  },
  {
    id: 'emergence',
    category: 'systems',
    emoji: '🐦',
    level: 2,
    name: { en: 'Emergence', pl: 'Zjawiska wyłaniające się' },
    hook: { en: 'Simple parts together do something none of them planned.', pl: 'Proste części razem robią coś, czego żadna nie planowała.' },
    explain: {
      en: 'Sometimes many small parts, each following a simple rule, create a big pattern. No one is in charge of the pattern. You cannot find it by looking at one part alone.',
      pl: 'Czasem wiele małych części, z których każda stosuje prostą zasadę, tworzy duży wzór. Nikt nim nie kieruje. Nie znajdziesz go, patrząc na jedną część.',
    },
    example: {
      en: 'Each starling copies the birds next to it. No bird leads. Yet thousands together swirl in the sky like one big shape. The shape belongs to the group, not to any bird.',
      pl: 'Każdy szpak naśladuje ptaki obok siebie. Żaden nie jest przywódcą. A jednak tysiące razem wirują na niebie jak jeden wielki kształt. Ten kształt należy do grupy, a nie do żadnego ptaka.',
    },
    ask: {
      en: 'What big pattern comes from lots of small parts, and which simple rule makes it?',
      pl: 'Jaki duży wzór powstaje z wielu małych części i jaka prosta zasada go tworzy?',
    },
    scenarios: [
      {
        text: {
          en: 'Nobody plans the lines of grey paths across a park lawn. Each person just takes the shortest way. After a year, a neat network of paths appears.',
          pl: 'Nikt nie planuje szarych ścieżek na trawniku w parku. Każdy po prostu idzie najkrótszą drogą. Po roku powstaje zgrabna sieć ścieżek.',
        },
        why: {
          en: 'A pattern no one designed appears from many simple choices. It cannot be found in any single walker.',
          pl: 'Wzór, którego nikt nie zaprojektował, powstaje z wielu prostych wyborów. Nie znajdziesz go w żadnym pojedynczym przechodniu.',
        },
      },
      {
        text: {
          en: 'Every ant follows a few simple rules. Yet together the ants build a huge hill with tunnels, rooms and food stores. No ant has a plan of the whole.',
          pl: 'Każda mrówka stosuje kilka prostych zasad. A jednak razem budują wielki kopiec z tunelami, komorami i spiżarniami. Żadna mrówka nie ma planu całości.',
        },
        why: {
          en: 'The clever whole comes from simple parts working together, not from a boss with a plan.',
          pl: 'Mądra całość wynika ze współpracy prostych części, a nie z szefa z planem.',
        },
      },
    ],
    mission: {
      en: 'Play the copy game. Each person copies only the person on their left, while all dance. Notice the pattern that appears. Nobody planned it.',
      pl: 'Zagrajcie w grę w naśladowanie. Każdy naśladuje tylko osobę po lewej, a wszyscy tańczą. Zauważcie wzór, który się pojawi. Nikt go nie zaplanował.',
    },
    confusableWith: ['irreducibility', 'ecosystems'],
  },
  {
    id: 'irreducibility',
    category: 'systems',
    emoji: '🧩',
    level: 2,
    name: { en: 'Irreducibility', pl: 'Nieredukowalność' },
    hook: { en: 'Take away a part and the whole stops working.', pl: 'Zabierz jedną część, a całość przestaje działać.' },
    explain: {
      en: 'Some things can only be made smaller up to a point. Past that point they stop being what they are. A bike has a minimum set of parts. A bike without wheels is not a bike.',
      pl: 'Niektóre rzeczy można uprościć tylko do pewnego punktu. Za tym punktem przestają być tym, czym są. Rower ma minimalny zestaw części. Rower bez kół nie jest rowerem.',
    },
    example: {
      en: 'Kuba wants his sandcastle to be lighter on work. He skips the walls, then the tower. Now it is a heap of sand. It cannot be simpler and still be a castle.',
      pl: 'Kuba chce mieć mniej pracy przy zamku z piasku. Pomija mury, potem wieżę. Teraz to kopiec piasku. Nie da się go jeszcze bardziej uprościć i nadal mieć zamek.',
    },
    ask: {
      en: 'What is the smallest set of parts that still works, and what can I never remove?',
      pl: 'Jaki jest najmniejszy zestaw części, który nadal działa, i czego nigdy nie mogę usunąć?',
    },
    scenarios: [
      {
        text: {
          en: 'A team wants a faster game of football. They cut the goalkeeper, then the ball, then the goals. Now they are just running around and it is not football any more.',
          pl: 'Drużyna chce szybszej gry w piłkę. Usuwa bramkarza, potem piłkę, potem bramki. Teraz tylko biegają i to już nie jest piłka nożna.',
        },
        why: {
          en: 'Past a point, taking parts away destroys the thing itself. Some parts are the minimum the idea needs.',
          pl: 'Za pewnym punktem usuwanie części niszczy samą rzecz. Niektóre części są minimum, którego potrzebuje pomysł.',
        },
      },
      {
        text: {
          en: 'Zosia wants a shorter recipe for bread. She leaves out the flour to save time. Without flour there is no bread, whatever she does.',
          pl: 'Zosia chce krótszego przepisu na chleb. Pomija mąkę, żeby oszczędzić czas. Bez mąki nie ma chleba, cokolwiek zrobi.',
        },
        why: {
          en: 'Some pieces cannot be dropped. Find them and keep them, and simplify everything else.',
          pl: 'Niektórych elementów nie można pominąć. Znajdź je i zachowaj, a upraszczaj wszystko inne.',
        },
      },
    ],
    mission: {
      en: 'Take a family game or recipe. Remove one part at a time until it breaks. The last part you removed before it broke is one it cannot lose.',
      pl: 'Weźcie rodzinną grę albo przepis. Usuwajcie po jednej części, aż się zepsuje. Ostatnia część, którą usunęliście przed zepsuciem, jest taką, bez której się nie obejdzie.',
    },
    confusableWith: ['first-principles', 'emergence', 'occams-razor'],
  },
  {
    id: 'diminishing-returns',
    category: 'systems',
    emoji: '🍰',
    level: 1,
    name: { en: 'Law of Diminishing Returns', pl: 'Prawo malejących korzyści' },
    hook: { en: 'The more you add, the less each extra bit gives.', pl: 'Im więcej dodajesz, tym mniej daje każda kolejna porcja.' },
    explain: {
      en: 'At first, adding more helps a lot. Later, each extra bit helps less and less. At some point it helps almost nothing. That is a good time to stop and try something else.',
      pl: 'Na początku dodawanie czegoś bardzo pomaga. Potem każda kolejna porcja pomaga coraz mniej. W końcu nie pomaga prawie wcale. To dobry moment, żeby przestać i spróbować czegoś innego.',
    },
    example: {
      en: 'The first slice of cake is amazing. The second is nice. The fifth makes Antek feel sick. Each slice gave him less joy than the one before.',
      pl: 'Pierwszy kawałek ciasta jest wspaniały. Drugi jest dobry. Piąty sprawia, że Antkowi jest niedobrze. Każdy kawałek dawał mu mniej radości niż poprzedni.',
    },
    ask: {
      en: 'Is the next bit still worth as much as the last one, or am I past the point?',
      pl: 'Czy następna porcja jest jeszcze tyle warta co poprzednia, czy już minąłem ten punkt?',
    },
    scenarios: [
      {
        text: {
          en: 'Ola studies for her test for 30 minutes and learns a lot. At 2 hours she still learns a little. At 5 hours her head is just tired.',
          pl: 'Ola uczy się do sprawdzianu 30 minut i dużo umie. Po 2 godzinach uczy się jeszcze trochę. Po 5 godzinach głowa jest po prostu zmęczona.',
        },
        why: {
          en: 'Each extra hour gives less than the one before. After a point, rest or another subject helps more.',
          pl: 'Każda kolejna godzina daje mniej niż poprzednia. Po pewnym punkcie więcej pomoże odpoczynek albo inny przedmiot.',
        },
      },
      {
        text: {
          en: 'One watering can makes the plant much greener. Two cans a day make it only a bit greener. Ten cans a day drown it.',
          pl: 'Jedna konewka sprawia, że roślina jest dużo bardziej zielona. Dwie konewki dziennie tylko trochę bardziej. Dziesięć konewek dziennie ją topi.',
        },
        why: {
          en: 'More input gives smaller and smaller gains, and in the end it can do harm.',
          pl: 'Więcej wkładu daje coraz mniejsze zyski, a w końcu może zaszkodzić.',
        },
      },
    ],
    mission: {
      en: 'Eat or play something you love, round after round. After each round, rate your joy from 1 to 10. See when the number starts to fall.',
      pl: 'Zjedzcie albo zagrajcie w coś, co lubicie, runda po rundzie. Po każdej rundzie oceńcie radość od 1 do 10. Zobaczcie, kiedy liczba zaczyna spadać.',
    },
    confusableWith: ['relative-satisfaction', 'optimization', 'efficiency'],
  },
];
