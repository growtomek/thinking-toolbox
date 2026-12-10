// Science and nature tools. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: "relativity",
    category: "science",
    emoji: "🚂",
    level: 2,
    name: { en: "Relativity", pl: "Względność" },
    hook: { en: "What you see depends on where you stand.", pl: "To, co widzisz, zależy od tego, gdzie stoisz." },
    explain: {
      en: "How something looks depends on where you are and how you are moving. Two people can see the same thing differently and both be right. One view never shows everything.",
      pl: "To, jak coś wygląda, zależy od tego, gdzie jesteś i jak się poruszasz. Dwie osoby mogą widzieć to samo inaczej i obie mają rację. Jeden punkt widzenia nie pokazuje wszystkiego.",
    },
    example: {
      en: "Ola throws a ball straight up inside a moving train. She sees it go up and down. Kuba, standing on the platform, sees it fly forward very fast. Both are right.",
      pl: "Ola rzuca piłkę prosto w górę w jadącym pociągu. Widzi, jak leci w górę i w dół. Kuba stoi na peronie i widzi, jak piłka pędzi do przodu. Oboje mają rację.",
    },
    ask: {
      en: "How does this look from where the other person stands?",
      pl: "Jak to wygląda z miejsca, w którym stoi ta druga osoba?",
    },
    scenarios: [
      {
        text: {
          en: "Antek sits in a train. The train next to his starts to move. For a moment he feels as if his own train is rolling backwards.",
          pl: "Antek siedzi w pociągu. Pociąg obok rusza. Przez chwilę Antkowi wydaje się, że jego pociąg jedzie do tyłu.",
        },
        why: {
          en: "Whether you move depends on what you compare yourself with. The view changes with your position.",
          pl: "To, czy się poruszasz, zależy od tego, z czym się porównujesz. Widok zmienia się razem z twoim miejscem.",
        },
      },
      {
        text: {
          en: "A tall dad says the shelf is low. His small daughter says it is very high. They both measured it honestly.",
          pl: "Wysoki tata mówi, że półka jest nisko. Jego mała córka mówi, że jest bardzo wysoko. Oboje ocenili ją uczciwie.",
        },
        why: {
          en: "Each one judged from their own spot. Neither is wrong, so ask how it looks from the other spot.",
          pl: "Każde oceniło ze swojego miejsca. Żadne się nie myli, więc zapytaj, jak to wygląda z tamtego miejsca.",
        },
      },
    ],
    mission: {
      en: "Put one cup on the table. Everyone sits on a different side and draws it. Then compare. Why do the drawings differ?",
      pl: "Postawcie kubek na stole. Każdy siada z innej strony i go rysuje. Potem porównajcie rysunki. Dlaczego się różnią?",
    },
    confusableWith: ["map-territory", "relative-satisfaction"],
  },
  {
    id: "reciprocity",
    category: "science",
    emoji: "🛶",
    level: 1,
    name: { en: "Reciprocity (Newton's third law)", pl: "Akcja i reakcja" },
    hook: { en: "Every push gets an equal push back.", pl: "Każde pchnięcie wywołuje równe pchnięcie z powrotem." },
    explain: {
      en: "When you push something, it pushes back just as hard, the other way. A rocket works like this. People are the same: kindness and meanness tend to come back to you.",
      pl: "Kiedy coś pchasz, to pcha cię z powrotem tak samo mocno, w drugą stronę. Tak działa rakieta. Z ludźmi jest podobnie: życzliwość i złośliwość zwykle do nas wracają.",
    },
    example: {
      en: "Kuba pushes the pool wall with his feet and glides away. The wall pushes him just as hard. At school he shares his pencil. A week later a friend shares a snack with him.",
      pl: "Kuba odpycha się nogami od ściany basenu i sunie do przodu. Ściana pcha go tak samo mocno. W szkole pożyczył ołówek. Tydzień później kolega podzielił się z nim przekąską.",
    },
    ask: {
      en: "What will push back if I do this?",
      pl: "Co odepchnie mnie z powrotem, jeśli to zrobię?",
    },
    scenarios: [
      {
        text: {
          en: "Zosia rows a boat. She pushes the water backwards with the oar. The boat moves forwards.",
          pl: "Zosia wiosłuje łódką. Odpycha wodę wiosłem do tyłu. Łódka płynie do przodu.",
        },
        why: {
          en: "Her push on the water gets an equal push back on the boat, in the opposite direction.",
          pl: "Jej pchnięcie wody dostaje równe pchnięcie z powrotem na łódkę, w przeciwną stronę.",
        },
      },
      {
        text: {
          en: "Ola teases a classmate every day. After a few weeks the classmate stops being nice to her and teases back.",
          pl: "Ola codziennie dokucza koledze z klasy. Po kilku tygodniach kolega przestaje być dla niej miły i dokucza jej w odpowiedzi.",
        },
        why: {
          en: "What you push out into the world tends to come back at you with similar force.",
          pl: "To, co wysyłasz w świat, zwykle wraca do ciebie z podobną siłą.",
        },
      },
    ],
    mission: {
      en: "Make a balloon rocket. Tape a straw to a balloon, thread a string through it, blow up the balloon and let go. Then be extra kind to one person all week and watch what comes back.",
      pl: "Zróbcie balonową rakietę. Przyklejcie do balona słomkę, przewleczcie przez nią sznurek, nadmuchajcie balon i puśćcie. Potem przez cały tydzień bądźcie szczególnie mili dla jednej osoby i patrzcie, co wraca.",
    },
    confusableWith: ["feedback-loops", "fairness", "trust"],
  },
  {
    id: "thermodynamics",
    category: "science",
    emoji: "🔥",
    level: 2,
    name: { en: "Thermodynamics", pl: "Termodynamika" },
    hook: { en: "Order falls apart unless you add effort.", pl: "Porządek się rozpada, jeśli nie dodasz wysiłku." },
    explain: {
      en: "Heat always flows from hot to cold. Energy spreads out and tidy things get messy by themselves. To keep things in order, you must keep putting in work.",
      pl: "Ciepło zawsze płynie od gorącego do zimnego. Energia się rozprasza, a poukładane rzeczy same się rozsypują. Żeby zachować porządek, trzeba ciągle wkładać pracę.",
    },
    example: {
      en: "Ola's hot cocoa cools down on its own. A cold cocoa never gets hot on its own. Her room gets messy in a week without any help. Tidying takes effort every time.",
      pl: "Gorące kakao Oli samo stygnie. Zimne kakao nigdy samo się nie nagrzeje. Jej pokój robi się bałaganem w tydzień, bez niczyjej pomocy. Sprzątanie za każdym razem wymaga wysiłku.",
    },
    ask: {
      en: "What will slide into a mess here if nobody puts in effort?",
      pl: "Co tu zamieni się w bałagan, jeśli nikt nie włoży wysiłku?",
    },
    scenarios: [
      {
        text: {
          en: "A garden looks perfect in May. Nobody pulls weeds all summer. By September it is a jungle.",
          pl: "W maju ogród wygląda idealnie. Przez całe lato nikt nie pieli chwastów. We wrześniu to dżungla.",
        },
        why: {
          en: "Order does not last by itself. It needs a steady input of work, or it falls apart.",
          pl: "Porządek sam nie trwa. Potrzebuje stałej pracy, inaczej się rozpada.",
        },
      },
      {
        text: {
          en: "Kuba leaves a hot bowl of soup on the table and goes to play. When he comes back, the soup is lukewarm.",
          pl: "Kuba zostawia na stole gorącą zupę i idzie się bawić. Kiedy wraca, zupa jest letnia.",
        },
        why: {
          en: "Heat spreads out into the cooler room. To keep it hot, you would have to add energy.",
          pl: "Ciepło rozchodzi się do chłodniejszego pokoju. Żeby zupa została gorąca, trzeba by dodać energii.",
        },
      },
    ],
    mission: {
      en: "Fill one cup with warm tap water and one with cold. Check both every 15 minutes. Where do they end up? Then pick one thing at home that gets messy and decide who keeps it tidy.",
      pl: "Nalejcie do jednego kubka ciepłej wody z kranu, a do drugiego zimnej. Sprawdzajcie oba co 15 minut. Jaką temperaturę mają na końcu? Potem wybierzcie jedną rzecz w domu, która się rozsypuje, i ustalcie, kto ją porządkuje.",
    },
    confusableWith: ["equilibrium", "minimize-energy", "friction"],
  },
  {
    id: "inertia",
    category: "science",
    emoji: "🛴",
    level: 1,
    name: { en: "Inertia", pl: "Bezwładność" },
    hook: { en: "Things keep doing what they are already doing.", pl: "Rzeczy robią dalej to, co już robią." },
    explain: {
      en: "A thing that is still stays still. A thing that moves keeps moving. Only a push can change that. Habits work the same way: hard to start, hard to stop.",
      pl: "Coś, co stoi, stoi dalej. Coś, co się porusza, porusza się dalej. Zmienia to dopiero pchnięcie. Z nawykami jest tak samo: trudno zacząć i trudno przestać.",
    },
    example: {
      en: "Antek is riding his scooter. He stops suddenly, but his body keeps going forward. At home he sits on the sofa and it is hard to get up. Once he is running around, he does not want to stop.",
      pl: "Antek jedzie na hulajnodze. Zatrzymuje się nagle, a jego ciało leci dalej do przodu. W domu siedzi na kanapie i trudno mu wstać. Kiedy już biega, nie chce przestać.",
    },
    ask: {
      en: "What is hard to start or stop here, and what push would change it?",
      pl: "Co jest tu trudno zacząć lub zatrzymać i jakie pchnięcie by to zmieniło?",
    },
    scenarios: [
      {
        text: {
          en: "A bus brakes hard. The kids who are standing lurch forward, even though nobody pushed them.",
          pl: "Autobus gwałtownie hamuje. Stojące dzieci lecą do przodu, choć nikt ich nie popchnął.",
        },
        why: {
          en: "Their bodies were moving and wanted to keep moving. Only a force can stop them.",
          pl: "Ich ciała się poruszały i chciały poruszać się dalej. Zatrzymać je może tylko siła.",
        },
      },
      {
        text: {
          en: "Every evening a family watches TV. Nobody wants to start evening walks. After a month of walking, nobody wants to stop.",
          pl: "Co wieczór pewna rodzina ogląda telewizję. Nikomu nie chce się zacząć wieczornych spacerów. Po miesiącu spacerów nikt nie chce przestać.",
        },
        why: {
          en: "What is going on tends to keep going on. It takes a deliberate push to change the direction.",
          pl: "To, co trwa, zwykle trwa dalej. Żeby zmienić kierunek, trzeba celowo popchnąć.",
        },
      },
    ],
    mission: {
      en: "Put a card on a glass and a coin on the card. Flick the card away fast. The coin drops into the glass. Why? Then name one family habit that has too much inertia and give it a push.",
      pl: "Połóżcie kartkę na szklance, a na kartce monetę. Szybko prztyknijcie kartkę w bok. Moneta wpadnie do szklanki. Dlaczego? Potem nazwijcie jeden rodzinny nawyk, który ma za dużą bezwładność, i go popchnijcie.",
    },
    confusableWith: ["commitment-consistency", "friction", "activation-energy"],
  },
  {
    id: "friction",
    category: "science",
    emoji: "🧦",
    level: 2,
    name: { en: "Friction and Viscosity", pl: "Tarcie i lepkość" },
    hook: { en: "Whatever rubs makes things harder.", pl: "To, co się ociera, utrudnia ruch." },
    explain: {
      en: "Friction is the rub between two things. It slows them down. Thick liquids like honey are slow too, because they are sticky. In life, friction is anything that makes a task harder to do.",
      pl: "Tarcie to ocieranie się dwóch rzeczy o siebie. Spowalnia je. Gęste płyny, jak miód, też są powolne, bo są lepkie. W życiu tarciem jest wszystko, co utrudnia zrobienie zadania.",
    },
    example: {
      en: "Zosia slides far across the floor in her socks. On the grass she stops at once. Her piano is in a cupboard, so she rarely plays. She moves it out, and plays every day.",
      pl: "Zosia w skarpetkach daleko ślizga się po podłodze. Na trawie od razu staje. Jej keyboard leży w szafie, więc rzadko gra. Wyjmuje go i gra codziennie.",
    },
    ask: {
      en: "What makes this hard, and can I remove that rub or add some?",
      pl: "Co to utrudnia i czy mogę to tarcie usunąć albo dodać?",
    },
    scenarios: [
      {
        text: {
          en: "Kuba keeps forgetting his homework. His mum puts his bag right next to the front door, with the folder on top.",
          pl: "Kuba ciągle zapomina zadania domowego. Mama stawia jego plecak tuż przy drzwiach, a teczkę kładzie na wierzchu.",
        },
        why: {
          en: "She took away the little steps that made remembering hard. Less friction makes the good thing easier.",
          pl: "Usunęła drobne przeszkody, które utrudniały pamiętanie. Mniejsze tarcie ułatwia dobrą rzecz.",
        },
      },
      {
        text: {
          en: "A family wants to use the tablet less. They put it on a high shelf in a locked box. Now getting it takes effort.",
          pl: "Rodzina chce rzadziej używać tabletu. Chowa go w zamkniętym pudełku na wysokiej półce. Teraz sięgnięcie po niego wymaga wysiłku.",
        },
        why: {
          en: "They added friction on purpose, to slow down something they want to do less.",
          pl: "Dodali tarcie celowo, żeby spowolnić coś, co chcą robić rzadziej.",
        },
      },
    ],
    mission: {
      en: "Roll a toy car down a board covered with a towel, then paper, then foil. Measure how far it goes each time. Then add friction to one bad habit at home.",
      pl: "Puśćcie samochodzik po desce pokrytej ręcznikiem, potem papierem, potem folią. Za każdym razem zmierzcie, jak daleko dojedzie. Potem dodajcie tarcie do jednego złego nawyku w domu.",
    },
    confusableWith: ["inertia", "bottlenecks", "minimize-energy"],
  },
  {
    id: "velocity",
    category: "science",
    emoji: "🧭",
    level: 2,
    name: { en: "Velocity", pl: "Prędkość" },
    hook: { en: "Speed with a direction.", pl: "Szybkość razem z kierunkiem." },
    explain: {
      en: "Speed says how fast you go. Velocity also says which way. If you run fast in circles, your speed is high but you get nowhere. Going fast is not enough.",
      pl: "Szybkość mówi, jak prędko się poruszasz. Prędkość mówi też, w którą stronę. Jeśli biegniesz szybko w kółko, szybkość jest duża, ale nigdzie nie docierasz. Samo szybkie tempo nie wystarczy.",
    },
    example: {
      en: "Ola and Kuba both run for ten minutes at the same speed. Ola runs circles around the park. Kuba runs straight to school. Only Kuba ends up where he wanted.",
      pl: "Ola i Kuba biegną przez dziesięć minut z taką samą szybkością. Ola biega kółka po parku. Kuba biegnie prosto do szkoły. Tylko Kuba dociera tam, gdzie chciał.",
    },
    ask: {
      en: "Am I going fast, and am I going the right way?",
      pl: "Czy idę szybko i czy idę w dobrą stronę?",
    },
    scenarios: [
      {
        text: {
          en: "Zosia draws for two hours every day, but each day a new picture, and none is finished. Her brother draws a little every day on one big comic. After a month he has a whole comic.",
          pl: "Zosia rysuje po dwie godziny dziennie, ale codziennie coś nowego i nic nie kończy. Jej brat rysuje trochę każdego dnia jeden duży komiks. Po miesiącu ma cały komiks.",
        },
        why: {
          en: "Effort that points one way adds up. Effort pointing everywhere cancels out.",
          pl: "Wysiłek skierowany w jedną stronę się sumuje. Wysiłek skierowany we wszystkie strony się znosi.",
        },
      },
      {
        text: {
          en: "Two teams race to the flag in a game. One team runs straight at it. The other runs just as fast but zigzags all over the field.",
          pl: "Dwie drużyny ścigają się w grze do chorągiewki. Jedna biegnie prosto do niej. Druga biegnie równie szybko, ale zygzakiem po całym boisku.",
        },
        why: {
          en: "Same speed, different direction. The team with a clear direction wins.",
          pl: "Ta sama szybkość, inny kierunek. Wygrywa drużyna, która ma jasny kierunek.",
        },
      },
    ],
    mission: {
      en: "Pick a target, like a tree in the park. One person walks straight to it, one zigzags. Who gets there first? Then each person says which direction their week is pointing.",
      pl: "Wybierzcie cel, na przykład drzewo w parku. Jedna osoba idzie do niego prosto, druga zygzakiem. Kto dotrze pierwszy? Potem każdy mówi, w którą stronę zmierza jego tydzień.",
    },
    confusableWith: ["optimization", "do-something-tendency", "local-global-maxima"],
  },
  {
    id: "leverage",
    category: "science",
    emoji: "⚖️",
    level: 1,
    name: { en: "Leverage", pl: "Dźwignia" },
    hook: { en: "A small push can move a big thing.", pl: "Małe pchnięcie może poruszyć coś dużego." },
    explain: {
      en: "A lever lets a small push lift something heavy. The longer the lever, the less you need to push. In life, look for the spot where a little effort changes a lot.",
      pl: "Dźwignia sprawia, że małe pchnięcie podnosi coś ciężkiego. Im dłuższa dźwignia, tym mniej trzeba pchać. W życiu szukaj miejsca, gdzie mały wysiłek zmienia wiele.",
    },
    example: {
      en: "Antek cannot move a heavy rock. He slides a long stick under it, rests it on a smaller stone and pushes the far end. The rock rolls over.",
      pl: "Antek nie może ruszyć ciężkiego kamienia. Wsuwa pod niego długi kij, opiera go na mniejszym kamieniu i naciska drugi koniec. Kamień się przewraca.",
    },
    ask: {
      en: "Where would a small effort make the biggest change?",
      pl: "Gdzie mały wysiłek da największą zmianę?",
    },
    scenarios: [
      {
        text: {
          en: "Kuba cannot open a tight paint tin with his fingers. He pushes the handle of a spoon under the lid and presses down. The lid pops off.",
          pl: "Kuba nie potrafi otworzyć ciasnej puszki z farbą palcami. Wsuwa pod wieczko rączkę łyżki i naciska. Wieczko wyskakuje.",
        },
        why: {
          en: "The spoon is a lever. A small push at one end gives a big push at the other.",
          pl: "Łyżka jest dźwignią. Małe naciśnięcie z jednej strony daje duże pchnięcie z drugiej.",
        },
      },
      {
        text: {
          en: "Ola wants her whole class to recycle. Instead of talking to 25 kids, she asks the teacher to put one recycling bin by the door.",
          pl: "Ola chce, żeby cała klasa segregowała śmieci. Zamiast rozmawiać z 25 dziećmi, prosi nauczycielkę o jeden kosz na surowce przy drzwiach.",
        },
        why: {
          en: "One small action in the right spot changes what all 25 kids do.",
          pl: "Jedno małe działanie w dobrym miejscu zmienia to, co robi wszystkie 25 dzieci.",
        },
      },
    ],
    mission: {
      en: "Balance a ruler on a pencil. Put a heavy book on one end and press the other end. Slide the pencil nearer to the book. Does it get easier? Then find one lever for a family chore.",
      pl: "Połóżcie linijkę na ołówku jak huśtawkę. Na jednym końcu połóżcie ciężką książkę, a drugi koniec naciskajcie. Przesuńcie ołówek bliżej książki. Czy jest łatwiej? Potem znajdźcie dźwignię dla jednego domowego obowiązku.",
    },
    confusableWith: ["scale", "catalysts"],
  },
  {
    id: "activation-energy",
    category: "science",
    emoji: "🪵",
    level: 1,
    name: { en: "Activation Energy", pl: "Energia aktywacji" },
    hook: { en: "Getting started takes the biggest push.", pl: "Na początku trzeba włożyć najwięcej siły." },
    explain: {
      en: "Many changes need a big push to begin. A match must be rubbed hard before it lights. After it starts, it keeps going by itself. The start is the hardest part.",
      pl: "Wiele zmian potrzebuje dużego pchnięcia na początku. Zapałką trzeba mocno potrzeć, zanim się zapali. Gdy już się zapali, płonie sama. Początek jest najtrudniejszy.",
    },
    example: {
      en: "Ola hates starting her homework. Ten minutes in, she does not want to stop. So she says: just five minutes. The start gets small, and the rest follows.",
      pl: "Ola nie cierpi zaczynać zadania domowego. Po dziesięciu minutach nie chce przestać. Mówi więc sobie: tylko pięć minut. Początek robi się mały, a reszta idzie sama.",
    },
    ask: {
      en: "What is the first small push, and how can I make it even smaller?",
      pl: "Jakie jest pierwsze małe pchnięcie i jak zrobić je jeszcze mniejszym?",
    },
    scenarios: [
      {
        text: {
          en: "Kuba hates getting out of bed on cold mornings. Once he is up and dressed, he is happy. So he lays his clothes out the night before.",
          pl: "Kuba nie lubi wstawać z łóżka w zimne poranki. Kiedy już wstanie i się ubierze, jest zadowolony. Więc wieczorem szykuje ubrania.",
        },
        why: {
          en: "The hard part is the start. He makes the first step so small that it barely needs any push.",
          pl: "Trudny jest początek. Kuba robi pierwszy krok tak mały, że prawie nie wymaga wysiłku.",
        },
      },
      {
        text: {
          en: "Everyone in the family likes bike rides, but nobody ever goes. The hard bit is getting everyone out of the door. Once they are riding, it is fun.",
          pl: "Cała rodzina lubi jeździć na rowerach, ale nikt nigdy nie jedzie. Najtrudniej jest wyjść z domu. Kiedy już jadą, jest fajnie.",
        },
        why: {
          en: "The big push is needed only at the start. After that the ride keeps itself going.",
          pl: "Duże pchnięcie jest potrzebne tylko na początku. Potem przejażdżka toczy się sama.",
        },
      },
    ],
    mission: {
      en: "Pick one job everybody puts off. Set a timer for five minutes and start together. After five minutes, each person chooses whether to stop. Count how many keep going.",
      pl: "Wybierzcie jedną rzecz, której wszyscy unikają. Nastawcie minutnik na pięć minut i zacznijcie razem. Po pięciu minutach każdy sam decyduje, czy kończy. Policzcie, ilu zostało.",
    },
    confusableWith: ["catalysts", "inertia", "do-something-tendency"],
  },
  {
    id: "catalysts",
    category: "science",
    emoji: "🧪",
    level: 2,
    name: { en: "Catalysts", pl: "Katalizatory" },
    hook: { en: "A helper that speeds up change.", pl: "Pomocnik, który przyspiesza zmianę." },
    explain: {
      en: "A catalyst makes a change happen faster or easier, and it is not used up. Your spit has some that help break down food. A person can be a catalyst too, by getting others going.",
      pl: "Katalizator sprawia, że zmiana zachodzi szybciej lub łatwiej, a sam się nie zużywa. Takie są na przykład enzymy w ślinie, które pomagają rozkładać jedzenie. Katalizatorem może być też człowiek, który zachęca innych do działania.",
    },
    example: {
      en: "Kuba is new at school and nobody plays together. Antek says hi and invites everyone to play football. Soon the whole class plays. Antek is the same Antek as before.",
      pl: "Kuba jest nowy w szkole i nikt się razem nie bawi. Antek mówi cześć i zaprasza wszystkich do gry w piłkę. Wkrótce gra cała klasa. Antek jest tym samym Antkiem co wcześniej.",
    },
    ask: {
      en: "Who or what could make this change easier, without being used up?",
      pl: "Kto lub co mogłoby ułatwić tę zmianę, sam się przy tym nie zużywając?",
    },
    scenarios: [
      {
        text: {
          en: "Two shy girls sit in the same class but never talk. A teacher introduces them and says they both love horses. Then she steps away, and they chat for an hour.",
          pl: "Dwie nieśmiałe dziewczynki siedzą w jednej klasie, ale nigdy nie rozmawiają. Nauczycielka przedstawia je sobie i mówi, że obie uwielbiają konie. Potem odchodzi, a one gadają godzinę.",
        },
        why: {
          en: "The teacher helped the change happen faster and was not changed herself.",
          pl: "Nauczycielka sprawiła, że zmiana zaszła szybciej, a sama się nie zmieniła.",
        },
      },
      {
        text: {
          en: "The playground is empty. One boy brings a ball and starts kicking it. Within minutes, twenty kids join in.",
          pl: "Plac zabaw jest pusty. Jeden chłopiec przynosi piłkę i zaczyna ją kopać. Po kilku minutach dołącza dwadzieścioro dzieci.",
        },
        why: {
          en: "One small thing set off a big change and is still there afterwards.",
          pl: "Jedna drobna rzecz uruchomiła dużą zmianę i nadal jest na miejscu.",
        },
      },
    ],
    mission: {
      en: "This week, be a catalyst. Invite two people who do not know each other to play a game together, then step back and see what happens.",
      pl: "W tym tygodniu bądźcie katalizatorem. Zaproście do wspólnej gry dwie osoby, które się nie znają, a potem odsuńcie się i zobaczcie, co się stanie.",
    },
    confusableWith: ["activation-energy", "leverage"],
  },
  {
    id: "alloying",
    category: "science",
    emoji: "🔩",
    level: 2,
    name: { en: "Alloying", pl: "Stopy" },
    hook: { en: "Mixing parts can make something stronger.", pl: "Połączenie części może dać coś mocniejszego." },
    explain: {
      en: "Steel is iron mixed with a bit of carbon. It is much stronger than iron alone. When you combine the right things, the mix can be better than any part. Teams and recipes work this way.",
      pl: "Stal to żelazo z odrobiną węgla. Jest dużo mocniejsza niż samo żelazo. Kiedy połączysz właściwe rzeczy, mieszanka bywa lepsza niż każda część. Tak działają zespoły i przepisy.",
    },
    example: {
      en: "Zosia draws well and Kuba writes well. Alone, each makes an okay poster. Together they make a comic that wins the school prize.",
      pl: "Zosia ładnie rysuje, a Kuba ładnie pisze. Osobno każde robi zwykły plakat. Razem robią komiks, który wygrywa szkolny konkurs.",
    },
    ask: {
      en: "What could I mix with this to get something stronger than either alone?",
      pl: "Z czym mogę to połączyć, żeby wyszło coś mocniejszego niż każda część osobno?",
    },
    scenarios: [
      {
        text: {
          en: "A sheet of paper tears easily. Glue alone is just goo. Layers of paper dipped in glue turn into a hard bowl.",
          pl: "Kartka papieru łatwo się rwie. Sam klej to tylko maź. Warstwy papieru zanurzone w kleju zamieniają się w twardą miskę.",
        },
        why: {
          en: "Two weak things combined into one strong thing. The mix is better than the parts.",
          pl: "Dwie słabe rzeczy połączyły się w jedną mocną. Mieszanka jest lepsza niż części.",
        },
      },
      {
        text: {
          en: "Ola is brave but careless. Antek is careful but scared. In their school project they team up, and the result beats every other group.",
          pl: "Ola jest odważna, ale nieostrożna. Antek jest ostrożny, ale bojaźliwy. W szkolnym projekcie łączą siły i wychodzi im lepiej niż wszystkim innym grupom.",
        },
        why: {
          en: "Each covers the other's weakness. Together they are stronger than either one alone.",
          pl: "Każde pokrywa słabość drugiego. Razem są mocniejsi niż każde z osobna.",
        },
      },
    ],
    mission: {
      en: "Mix cornflour and water in a bowl, about two parts flour to one part water. Squeeze it, then let it drip. Two plain things made something new. Then each person says one strength to mix with someone else's.",
      pl: "Wymieszajcie w misce mąkę ziemniaczaną z wodą, mniej więcej dwie części mąki na jedną wody. Ściśnijcie masę, potem pozwólcie jej spłynąć. Dwie zwykłe rzeczy dały coś nowego. Potem każdy mówi o jednej swojej mocnej stronie, którą połączy z cudzą.",
    },
    confusableWith: ["emergence", "cooperation", "specialization"],
  },
  {
    id: "natural-selection",
    category: "science",
    emoji: "🦋",
    level: 2,
    name: { en: "Natural Selection and Extinction", pl: "Dobór naturalny i wymieranie" },
    hook: { en: "What fits best survives and spreads.", pl: "To, co pasuje najlepiej, przeżywa i się rozprzestrzenia." },
    explain: {
      en: "Animals in a group are all a little different. Those that fit their home best live longer and have more babies. Over many years the whole group changes. Those that do not fit may die out.",
      pl: "Zwierzęta w grupie są trochę różne. Te, które najlepiej pasują do swojego miejsca, żyją dłużej i mają więcej młodych. Po wielu latach zmienia się cała grupa. Te, które nie pasują, mogą wyginąć.",
    },
    example: {
      en: "Some moths are pale and some are dark. They rest on a dark tree. Birds spot the pale ones and eat them. The dark ones live and have dark babies. Soon most moths are dark.",
      pl: "Niektóre ćmy są jasne, a niektóre ciemne. Siedzą na ciemnym drzewie. Ptaki widzą jasne i je zjadają. Ciemne żyją i mają ciemne młode. Wkrótce większość ciem jest ciemna.",
    },
    ask: {
      en: "What does this place quietly reward, and who fits it best?",
      pl: "Co to miejsce po cichu nagradza i kto pasuje do niego najlepiej?",
    },
    scenarios: [
      {
        text: {
          en: "A dry summer comes. Some of Zosia's garden plants droop and die. The ones with deep roots survive. Next year, most of the plants that grow come from those seeds.",
          pl: "Przychodzi suche lato. Część roślin w ogródku Zosi więdnie i usycha. Przeżywają te z głębokimi korzeniami. W przyszłym roku większość nowych roślin pochodzi z ich nasion.",
        },
        why: {
          en: "The ones that fit the dry weather lived and passed on their seeds, so the whole group changed.",
          pl: "Rośliny, które pasowały do suszy, przeżyły i zostawiły nasiona, więc zmieniła się cała grupa.",
        },
      },
      {
        text: {
          en: "A family has twenty board games. Only five are fun, so those five are played every week. The other fifteen gather dust, and one day they go to charity.",
          pl: "W domu jest dwadzieścia gier planszowych. Tylko pięć jest fajnych, więc tylko w te się gra co tydzień. Pozostałe piętnaście zbiera kurz i któregoś dnia trafia do oddania.",
        },
        why: {
          en: "The ones that fit the family best stay. The others fade out of the picture, like a species that dies out.",
          pl: "Zostają te, które najlepiej pasują do rodziny. Pozostałe znikają, jak gatunek, który wymiera.",
        },
      },
    ],
    mission: {
      en: "Play the bird game. Scatter 10 green and 10 red paper dots on a green cloth. Each player is a bird with 10 seconds to pick up dots. Which colour survives? Repeat with the leftovers doubled.",
      pl: "Zagrajcie w grę ptaków. Rozrzućcie na zielonej tkaninie 10 zielonych i 10 czerwonych papierowych kropek. Każdy gracz jest ptakiem i ma 10 sekund na zbieranie kropek. Który kolor przetrwa? Powtórzcie, podwajając to, co zostało.",
    },
    confusableWith: ["red-queen", "niches"],
  },
  {
    id: "red-queen",
    category: "science",
    emoji: "👑",
    level: 2,
    name: { en: "Adaptation and the Red Queen Effect", pl: "Adaptacja i efekt Czerwonej Królowej" },
    hook: { en: "Run fast just to stay in the same place.", pl: "Biegnij szybko, żeby zostać w tym samym miejscu." },
    explain: {
      en: "In a story, the Red Queen runs and runs but stays in the same place. In nature, rabbits get faster and so do foxes. Each side must keep improving just to keep up with the other.",
      pl: "W pewnej bajce Czerwona Królowa biegnie i biegnie, a ciągle stoi w tym samym miejscu. W przyrodzie króliki robią się szybsze i lisy też. Każda strona musi się stale doskonalić, żeby nie zostać w tyle.",
    },
    example: {
      en: "Every year the school football teams practise more. If Antek's team stops, it falls behind, even though it did not get worse. Everyone else just got better.",
      pl: "Co roku szkolne drużyny piłkarskie trenują więcej. Jeśli drużyna Antka przestanie, zostanie w tyle, chociaż wcale nie zagrała gorzej. Po prostu wszyscy inni się poprawili.",
    },
    ask: {
      en: "Who else is improving, and what must I do just to keep my place?",
      pl: "Kto jeszcze się doskonali i co muszę robić, żeby utrzymać swoje miejsce?",
    },
    scenarios: [
      {
        text: {
          en: "Two ice cream stalls stand side by side. One adds sprinkles, so the other adds sauce. Then the first adds a free cone. Neither stall ever gets ahead.",
          pl: "Dwie budki z lodami stoją obok siebie. Jedna dodaje posypkę, więc druga dodaje polewę. Potem pierwsza daje gratis rożek. Żadna nigdy nie zyskuje przewagi.",
        },
        why: {
          en: "Each must keep improving only to stay level with the other. The race has no finish line.",
          pl: "Każda musi stale się poprawiać tylko po to, żeby dorównać drugiej. Ten wyścig nie ma mety.",
        },
      },
      {
        text: {
          en: "In a game, monsters get stronger every time you level up. Kuba must keep getting better gear just to win as often as before.",
          pl: "W grze potwory robią się silniejsze z każdym twoim poziomem. Kuba musi ciągle zdobywać lepszy sprzęt, żeby wygrywać tak często jak wcześniej.",
        },
        why: {
          en: "The other side improves too, so standing still means falling behind.",
          pl: "Druga strona też się poprawia, więc stanie w miejscu oznacza cofanie się.",
        },
      },
    ],
    mission: {
      en: "Play chase over 10 metres. After each round, both players get one new power, like hopping or spinning once. After 5 rounds, who catches more? Did the chase get easier for anyone?",
      pl: "Pobawcie się w berka na 10 metrach. Po każdej rundzie obie osoby dostają jedną nową moc, na przykład skakanie na jednej nodze albo obrót. Po 5 rundach sprawdźcie, kto łapie częściej. Czy komuś zrobiło się łatwiej?",
    },
    confusableWith: ["natural-selection", "creative-destruction", "monopoly-competition"],
  },
  {
    id: "ecosystems",
    category: "science",
    emoji: "🕸️",
    level: 2,
    name: { en: "Ecosystems", pl: "Ekosystemy" },
    hook: { en: "Everything is tied to everything else.", pl: "Wszystko jest powiązane ze wszystkim." },
    explain: {
      en: "An ecosystem is plants, animals, soil, water and weather living together. They depend on each other. Change one part and many others change too, often in surprising ways.",
      pl: "Ekosystem to rośliny, zwierzęta, gleba, woda i pogoda, które żyją razem. Zależą od siebie nawzajem. Zmień jedną część, a zmieni się wiele innych, często w zaskakujący sposób.",
    },
    example: {
      en: "Ola's school has a pond. Someone adds lots of big fish. They eat all the water bugs. Frogs have nothing to eat and leave. The birds that ate the frogs go too.",
      pl: "W szkole Oli jest staw. Ktoś wpuszcza do niego dużo dużych ryb. Zjadają wszystkie wodne owady. Żaby nie mają co jeść i odchodzą. Odchodzą też ptaki, które jadły żaby.",
    },
    ask: {
      en: "What else is connected to this, and what changes if I change one part?",
      pl: "Co jeszcze jest z tym powiązane i co się zmieni, jeśli ruszę jedną część?",
    },
    scenarios: [
      {
        text: {
          en: "A gardener sprays all the bugs in the garden. A week later the apple tree has no apples, because the bees that carry pollen are gone too.",
          pl: "Ogrodnik opryskuje wszystkie owady w ogrodzie. Tydzień później jabłoń nie ma jabłek, bo zniknęły też pszczoły, które roznoszą pyłek.",
        },
        why: {
          en: "Everything in the garden is connected. Removing one part hurt another.",
          pl: "W ogrodzie wszystko jest ze sobą powiązane. Usunięcie jednej części zaszkodziło innej.",
        },
      },
      {
        text: {
          en: "A school bans the most popular playground game. Kids start playing in the corridor instead. The corridor gets crowded, and the teachers get cross.",
          pl: "Szkoła zakazuje najpopularniejszej zabawy na boisku. Dzieci zaczynają bawić się na korytarzu. Na korytarzu robi się tłok, a nauczyciele się denerwują.",
        },
        why: {
          en: "One change moved the problem to another part of the same connected world.",
          pl: "Jedna zmiana przeniosła kłopot do innej części tego samego powiązanego świata.",
        },
      },
    ],
    mission: {
      en: "Sit in a garden or park for 10 minutes. Draw 5 living things you see. Draw lines between the ones that need each other. What would happen if one disappeared?",
      pl: "Posiedźcie 10 minut w ogrodzie albo w parku. Narysujcie 5 żywych istot, które zobaczycie. Połączcie liniami te, które się potrzebują. Co by się stało, gdyby jedna zniknęła?",
    },
    confusableWith: ["interdependence", "second-order-thinking", "feedback-loops"],
  },
  {
    id: "niches",
    category: "science",
    emoji: "🦉",
    level: 1,
    name: { en: "Niches", pl: "Nisze" },
    hook: { en: "Find the spot that is yours.", pl: "Znajdź miejsce, które jest twoje." },
    explain: {
      en: "A niche is the special job and place an animal has in nature. Owls hunt at night and hawks hunt by day. So they share a forest without fighting. Find a spot that fits you and few others.",
      pl: "Nisza to szczególne miejsce i zadanie zwierzęcia w przyrodzie. Sowy polują w nocy, a jastrzębie w dzień. Dzięki temu dzielą las i nie walczą. Znajdź miejsce, które pasuje do ciebie i niewielu innym.",
    },
    example: {
      en: "In Ola's class, everybody draws animals. Zosia draws maps instead. Everyone remembers her, because she has a spot of her own.",
      pl: "W klasie Oli wszyscy rysują zwierzęta. Zosia rysuje mapy. Wszyscy ją pamiętają, bo ma swoje własne miejsce.",
    },
    ask: {
      en: "Where is a spot that fits me and that few others fill?",
      pl: "Gdzie jest miejsce, które do mnie pasuje i które niewielu innych zajmuje?",
    },
    scenarios: [
      {
        text: {
          en: "Many birds live in one tree. One eats seeds on the ground. One catches insects on the trunk. One feeds on fruit at the top. They never fight over food.",
          pl: "W jednym drzewie mieszka wiele ptaków. Jeden zjada nasiona na ziemi. Drugi łapie owady na pniu. Trzeci żywi się owocami na czubku. Nigdy nie kłócą się o jedzenie.",
        },
        why: {
          en: "Each bird has its own spot, so they all fit in the same tree.",
          pl: "Każdy ptak ma własne miejsce, więc wszystkie mieszczą się na jednym drzewie.",
        },
      },
      {
        text: {
          en: "Three siblings all want to be the best at everything, and they fight. Then each picks their own thing: one is the joker, one the reader, one the sporty one. The fights stop.",
          pl: "Troje rodzeństwa chce być najlepsze we wszystkim i się kłócą. Potem każde wybiera swoją rolę: jedno jest dowcipnisiem, drugie czytelnikiem, trzecie sportowcem. Kłótnie ustają.",
        },
        why: {
          en: "When each has a spot of their own, there is less to compete over.",
          pl: "Kiedy każdy ma swoje miejsce, jest mniej powodów do rywalizacji.",
        },
      },
    ],
    mission: {
      en: "Each person writes down one job in the family that only they do best. Share them. Then watch birds at a window or park for 10 minutes. Who eats where?",
      pl: "Każdy zapisuje jedno zadanie w rodzinie, które robi najlepiej tylko on. Przeczytajcie je na głos. Potem przez 10 minut obserwujcie ptaki z okna albo w parku. Kto je gdzie?",
    },
    confusableWith: ["specialization", "circle-of-competence", "monopoly-competition"],
  },
  {
    id: "self-preservation",
    category: "science",
    emoji: "🦔",
    level: 2,
    name: { en: "Self-Preservation", pl: "Instynkt samozachowawczy" },
    hook: { en: "Staying alive comes first.", pl: "Przeżycie jest najważniejsze." },
    explain: {
      en: "Living things first do what keeps them alive. They hide, run, eat and defend themselves. This drive is stronger than being kind or clever. Groups behave this way too, and fight to keep going.",
      pl: "Istoty żywe najpierw robią to, co pozwala im przetrwać. Chowają się, uciekają, jedzą i się bronią. Ten pęd jest silniejszy niż dobroć czy mądrość. Grupy zachowują się podobnie i walczą o to, żeby istnieć dalej.",
    },
    example: {
      en: "A hedgehog curls into a ball when it is scared. Kuba's chess club has only two members left. The leaders still say it must stay open, and they keep finding new reasons.",
      pl: "Jeż zwija się w kulkę, gdy się boi. W szachowym kółku Kuby zostało tylko dwoje dzieci. Prowadzący nadal mówią, że kółko musi działać, i ciągle znajdują nowe powody.",
    },
    ask: {
      en: "What is this person or group trying to protect, so that it survives?",
      pl: "Co ta osoba lub grupa próbuje chronić, żeby przetrwać?",
    },
    scenarios: [
      {
        text: {
          en: "A very friendly cat is cornered in a shed by a big dog. It hisses and scratches, even though it normally never does.",
          pl: "Bardzo łagodny kot zostaje przyparty do ściany w szopie przez dużego psa. Syczy i drapie, choć normalnie nigdy tego nie robi.",
        },
        why: {
          en: "Staying alive beats good manners. Fear brings out the survival instinct.",
          pl: "Przeżycie jest ważniejsze niż dobre maniery. Strach uruchamia instynkt samozachowawczy.",
        },
      },
      {
        text: {
          en: "A tiny school choir has three singers. The choir teacher says the choir is vital and asks for more money to keep it going.",
          pl: "Malutki szkolny chór ma trzech śpiewaków. Dyrygentka mówi, że chór jest niezbędny, i prosi o więcej pieniędzy, żeby go utrzymać.",
        },
        why: {
          en: "Groups fight to keep existing, even when they are small. That is their own self-preservation.",
          pl: "Grupy walczą o to, żeby istnieć, nawet gdy są małe. To ich własna samozachowawczość.",
        },
      },
    ],
    mission: {
      en: "Find a woodlouse under a stone or flowerpot. Touch it very gently with a leaf. What does it do? Put it back where it lived. Then ask: what do we do when we feel scared?",
      pl: "Znajdźcie stonogę pod kamieniem albo doniczką. Dotknijcie ją bardzo delikatnie listkiem. Co robi? Odłóżcie ją tam, gdzie mieszkała. Potem zapytajcie: co robimy my, kiedy się boimy?",
    },
    confusableWith: ["incentives", "stress"],
  },
  {
    id: "replication",
    category: "science",
    emoji: "👯",
    level: 2,
    name: { en: "Replication", pl: "Powielanie" },
    hook: { en: "Copies of copies spread fast.", pl: "Kopie kopii rozchodzą się szybko." },
    explain: {
      en: "Living things make copies of themselves. One copy can become millions if each copy makes more. Ideas, jokes, songs and rumours spread in the same way.",
      pl: "Istoty żywe tworzą swoje kopie. Jedna kopia może zamienić się w miliony, jeśli każda robi kolejne. Pomysły, żarty, piosenki i plotki rozchodzą się tak samo.",
    },
    example: {
      en: "On Monday one kid starts a new clapping game at break. Each kid teaches two others. By Friday the whole school plays it.",
      pl: "W poniedziałek jedno dziecko wymyśla na przerwie nową zabawę z klaskaniem. Każde uczy dwoje innych. W piątek bawi się nią cała szkoła.",
    },
    ask: {
      en: "What is making copies of itself here, and how fast?",
      pl: "Co tu robi swoje kopie i jak szybko?",
    },
    scenarios: [
      {
        text: {
          en: "A bowl of food is left out on a warm day. Germs split in two every twenty minutes. By the evening there are millions.",
          pl: "Miska z jedzeniem stoi na ciepłym stole. Zarazki dzielą się na dwa co dwadzieścia minut. Wieczorem jest ich miliony.",
        },
        why: {
          en: "Each germ makes copies, and the copies make copies, so the number grows very fast.",
          pl: "Każdy zarazek robi kopie, a kopie robią kolejne, więc liczba rośnie bardzo szybko.",
        },
      },
      {
        text: {
          en: "Zosia tells a funny joke to three friends at lunch. By afternoon the whole school knows it.",
          pl: "Zosia opowiada śmieszny dowcip trzem koleżankom na obiedzie. Po południu zna go cała szkoła.",
        },
        why: {
          en: "Each person who hears it passes it on, so one joke becomes hundreds of copies.",
          pl: "Każdy, kto go usłyszy, opowiada go dalej, więc jeden dowcip zamienia się w setki kopii.",
        },
      },
    ],
    mission: {
      en: "Play whisper telephone with 6 people. Pass one sentence around the circle. How much did the last copy change? Why do copies change?",
      pl: "Zagrajcie w głuchy telefon w 6 osób. Przekazujcie jedno zdanie w kółko. Jak bardzo zmieniła się ostatnia kopia? Dlaczego kopie się zmieniają?",
    },
    confusableWith: ["scale", "critical-mass", "social-proof"],
  },
  {
    id: "cooperation",
    category: "science",
    emoji: "🐧",
    level: 1,
    name: { en: "Cooperation", pl: "Współpraca" },
    hook: { en: "Together we can do what one cannot.", pl: "Razem zrobimy to, czego jeden nie zrobi." },
    explain: {
      en: "Ants, bees and wolves work in groups. A group can do things no single one could. It works when everyone does their part and can be trusted.",
      pl: "Mrówki, pszczoły i wilki działają w grupach. Grupa potrafi to, czego nie zrobi żaden pojedynczy członek. To działa, kiedy każdy robi swoją część i można mu ufać.",
    },
    example: {
      en: "Ola and Kuba must carry a heavy box up the stairs. Alone, neither can lift it. Together they do it in a minute.",
      pl: "Ola i Kuba muszą wnieść ciężkie pudło po schodach. Osobno żadne nie da rady go podnieść. Razem robią to w minutę.",
    },
    ask: {
      en: "What could we do together that none of us can do alone?",
      pl: "Co moglibyśmy zrobić razem, czego żadne z nas nie zrobi samo?",
    },
    scenarios: [
      {
        text: {
          en: "Penguins stand in a tight huddle in the freezing wind. They take turns standing on the cold outside edge, so all of them stay warm.",
          pl: "Pingwiny stoją ściśnięte w lodowatym wietrze. Na zmianę stają na zimnym brzegu, więc wszystkim jest ciepło.",
        },
        why: {
          en: "The group survives because they all share the hard part.",
          pl: "Grupa przeżywa, bo wszyscy dzielą się tym, co trudne.",
        },
      },
      {
        text: {
          en: "A class has 25 kids. They pick up litter in the schoolyard together. It takes ten minutes. One kid would need hours.",
          pl: "W klasie jest 25 dzieci. Razem zbierają śmieci na szkolnym dziedzińcu. Zajmuje im to dziesięć minut. Jedno dziecko potrzebowałoby godzin.",
        },
        why: {
          en: "Many people sharing one job finish it far faster than one person.",
          pl: "Wiele osób dzielących jedno zadanie kończy je dużo szybciej niż jedna osoba.",
        },
      },
    ],
    mission: {
      en: "Two people stand back to back with arms linked. Sit down together, then stand up together, without letting go. Which trick helps most? Talk and push at the same time.",
      pl: "Dwie osoby stają plecami do siebie i łączą ramiona. Razem siadają, potem razem wstają, nie puszczając się. Co najbardziej pomaga? Mówcie i pchajcie w tej samej chwili.",
    },
    confusableWith: ["trust", "interdependence", "specialization", "alloying"],
  },
  {
    id: "hierarchy",
    category: "science",
    emoji: "🪜",
    level: 2,
    name: { en: "Hierarchical Organization", pl: "Hierarchia" },
    hook: { en: "Big groups work in levels.", pl: "Duże grupy działają na poziomach." },
    explain: {
      en: "Big groups organise themselves in levels. Small parts form bigger parts, and each level has someone in charge. This makes decisions quick. But leaders must hear from the people below them.",
      pl: "Duże grupy układają się w poziomy. Małe części tworzą większe, a na każdym poziomie ktoś odpowiada. Dzięki temu decyzje zapadają szybko. Ale przywódcy muszą słuchać tych, którzy są niżej.",
    },
    example: {
      en: "Antek's football team argues about who plays where. The captain decides. At school there is a class, a teacher and a headteacher. Each one knows who decides what.",
      pl: "Drużyna piłkarska Antka kłóci się, kto gdzie gra. Decyduje kapitan. W szkole jest klasa, nauczyciel i dyrektor. Każdy wie, kto o czym decyduje.",
    },
    ask: {
      en: "Who decides here, and how does the news reach them?",
      pl: "Kto tu decyduje i jak dociera do niego wiadomość?",
    },
    scenarios: [
      {
        text: {
          en: "A teacher takes 30 kids on a trip. She picks 5 group leaders. Each leader looks after 6 kids. She only has to count 5 people.",
          pl: "Nauczycielka jedzie na wycieczkę z 30 dziećmi. Wybiera 5 opiekunów grup. Każdy opiekun odpowiada za 6 dzieci. Ona musi liczyć tylko 5 osób.",
        },
        why: {
          en: "Splitting a big group into levels makes it possible to manage.",
          pl: "Podział dużej grupy na poziomy sprawia, że da się nią kierować.",
        },
      },
      {
        text: {
          en: "In your body, cells make tissues, tissues make organs, and organs make you. Your brain sits on top and sends orders down.",
          pl: "W twoim ciele komórki tworzą tkanki, tkanki tworzą narządy, a narządy tworzą ciebie. Mózg jest na górze i wysyła rozkazy w dół.",
        },
        why: {
          en: "Small parts sit inside bigger parts, each with its own job. That is a layered organisation.",
          pl: "Małe części mieszczą się w większych, każda ma swoje zadanie. To organizacja warstwowa.",
        },
      },
    ],
    mission: {
      en: "Plan a Saturday meal in two ways. First with no boss. Then with one chef who gives out the jobs. Time both. Which was calmer? Which was faster?",
      pl: "Zaplanujcie sobotni obiad na dwa sposoby. Najpierw bez szefa. Potem z jednym szefem kuchni, który rozdaje zadania. Zmierzcie czas obu. Który był spokojniejszy? Który szybszy?",
    },
    confusableWith: ["emergence", "specialization"],
  },
  {
    id: "incentives",
    category: "science",
    emoji: "🍬",
    level: 1,
    name: { en: "Incentives", pl: "Zachęty" },
    hook: { en: "People do what gets rewarded.", pl: "Ludzie robią to, za co dostają nagrodę." },
    explain: {
      en: "An incentive is a reward or a penalty that makes someone act. If you want to know why someone does something, look at what they get for it. To change behaviour, change what is rewarded.",
      pl: "Zachęta to nagroda albo kara, która sprawia, że ktoś działa. Jeśli chcesz wiedzieć, dlaczego ktoś coś robi, sprawdź, co za to dostaje. Żeby zmienić zachowanie, zmień to, co jest nagradzane.",
    },
    example: {
      en: "Dad gives 1 zł for each bag of leaves raked. Kuba and Ola rake the whole garden in an hour. When Dad stops paying, the rake stays in the shed.",
      pl: "Tata daje 1 zł za każdy worek zgrabionych liści. Kuba i Ola grabią cały ogród w godzinę. Kiedy tata przestaje płacić, grabie leżą w szopie.",
    },
    ask: {
      en: "What is rewarded here, and what will people really do because of it?",
      pl: "Co tu jest nagradzane i co ludzie naprawdę zrobią z tego powodu?",
    },
    scenarios: [
      {
        text: {
          en: "A teacher gives a sticker for every book a child finishes. Soon the whole class is reading, and some pick the thinnest books.",
          pl: "Nauczycielka daje naklejkę za każdą przeczytaną książkę. Wkrótce cała klasa czyta, a niektórzy wybierają najcieńsze książki.",
        },
        why: {
          en: "People respond to what gets rewarded, so the reward changes what they do, in good ways and surprising ways.",
          pl: "Ludzie reagują na to, co jest nagradzane, więc nagroda zmienia ich zachowanie, na dobre i na zaskakujące sposoby.",
        },
      },
      {
        text: {
          en: "A bakery gives a free bun after ten purchases. Customers who used to shop at three bakeries now come back to the same one.",
          pl: "Piekarnia daje gratisową bułkę po dziesięciu zakupach. Klienci, którzy kupowali w trzech piekarniach, wracają do tej jednej.",
        },
        why: {
          en: "The reward gives a reason to act in a certain way. That is what moves people.",
          pl: "Nagroda daje powód, by zachować się w określony sposób. To właśnie porusza ludzi.",
        },
      },
    ],
    mission: {
      en: "Pick a chore nobody likes. On Monday, do it with no reward. On Tuesday, add a small prize, like choosing a family game. Compare how fast it got done, and how cheerfully.",
      pl: "Wybierzcie obowiązek, którego nikt nie lubi. W poniedziałek zróbcie go bez nagrody. We wtorek dodajcie małą nagrodę, na przykład wybór rodzinnej gry. Porównajcie, jak szybko poszło i jak wesoło.",
    },
    confusableWith: ["bias-from-incentives", "pavlovian-association"],
  },
  {
    id: "minimize-energy",
    category: "science",
    emoji: "🐾",
    level: 1,
    name: { en: "Tendency to Minimize Energy Output", pl: "Skłonność do oszczędzania energii" },
    hook: { en: "Living things take the easiest path.", pl: "Istoty żywe wybierają najłatwiejszą drogę." },
    explain: {
      en: "Animals and people save energy when they can. We take shortcuts and pick what is easy. This kept our ancestors alive. Make the good choice the easy choice, and it gets done.",
      pl: "Zwierzęta i ludzie oszczędzają energię, kiedy mogą. Idziemy na skróty i wybieramy to, co łatwe. To pomagało przetrwać naszym przodkom. Zrób z dobrego wyboru ten łatwy, a samo się zrobi.",
    },
    example: {
      en: "A paved path bends around a lawn. Everyone cuts straight across the grass. Soon there is a brown track. People did not want to walk further than they had to.",
      pl: "Wybrukowana ścieżka zakręca wokół trawnika. Wszyscy idą na skróty przez trawę. Wkrótce powstaje brązowa ścieżka. Ludzie nie chcieli iść dalej, niż trzeba.",
    },
    ask: {
      en: "What is the easiest path here, and is it the one I want people to take?",
      pl: "Jaka jest tu najłatwiejsza droga i czy to ta, którą chcę, żeby wybierali?",
    },
    scenarios: [
      {
        text: {
          en: "Biscuits sit on the low shelf and apples on the high one. All week the biscuits vanish and the apples stay. Mum moves the apples to the table.",
          pl: "Ciasteczka stoją na niskiej półce, a jabłka na wysokiej. Cały tydzień ciasteczka znikają, a jabłka zostają. Mama przenosi jabłka na stół.",
        },
        why: {
          en: "People grab whatever takes the least effort. Mum made the good choice the easy one.",
          pl: "Ludzie sięgają po to, co wymaga najmniej wysiłku. Mama zrobiła z dobrego wyboru ten łatwy.",
        },
      },
      {
        text: {
          en: "Every day Kuba drops his shoes in the middle of the hallway, because that is where he stops. Dad puts a hook and a shoe rack right there. Now the shoes go on the rack.",
          pl: "Codziennie Kuba zrzuca buty na środku korytarza, bo tam się zatrzymuje. Tata stawia tam wieszak i półkę na buty. Teraz buty lądują na półce.",
        },
        why: {
          en: "Kuba did not change. The easiest place for the shoes changed.",
          pl: "Kuba się nie zmienił. Zmieniło się najłatwiejsze miejsce na buty.",
        },
      },
    ],
    mission: {
      en: "For one week, put the fruit bowl where everyone walks past and the biscuits on a high shelf. Count how many apples vanish. What else at home could be made easier or harder?",
      pl: "Przez tydzień postawcie miskę z owocami tam, gdzie wszyscy przechodzą, a ciasteczka na wysokiej półce. Policzcie, ile jabłek zniknęło. Co jeszcze w domu można ułatwić albo utrudnić?",
    },
    confusableWith: ["friction", "inertia", "thermodynamics", "efficiency"],
  },
];
