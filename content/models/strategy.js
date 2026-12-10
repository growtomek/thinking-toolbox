// Strategy and conflict: thinking from military history, taught with kid-safe examples. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: 'seeing-the-front',
    category: 'strategy',
    emoji: '👀',
    level: 2,
    name: { en: 'Seeing the front', pl: 'Zobacz na własne oczy' },
    hook: { en: 'Go and look yourself. Reports are not the real thing.', pl: 'Idź i zobacz sam. Opowieści to nie to samo co prawda.' },
    explain: {
      en: 'Good leaders do not only listen to reports. They go to the place where things happen and see it themselves. Reports can be late, short or wrong. Your own eyes show what is real.',
      pl: 'Dobrzy przywódcy nie tylko słuchają relacji. Idą tam, gdzie wszystko się dzieje, i widzą to sami. Relacje bywają spóźnione, krótkie albo błędne. Własne oczy pokazują, jak jest naprawdę.',
    },
    example: {
      en: 'Kuba hears from friends that the new playground is boring. His dad says: "Let us go and see." They go. It has a great climbing wall that nobody mentioned.',
      pl: 'Kuba słyszy od kolegów, że nowy plac zabaw jest nudny. Tata mówi: „Chodźmy i zobaczmy". Idą. Jest tam świetna ścianka wspinaczkowa, o której nikt nie wspomniał.',
    },
    ask: {
      en: 'Have I seen this myself, or am I only relying on what others told me?',
      pl: 'Czy sam to widziałem, czy polegam tylko na tym, co mi powiedzieli inni?',
    },
    scenarios: [
      {
        text: {
          en: 'The coach reads the match reports every week. But the team keeps losing. Then she stands at the side of the pitch during training and sees the real problem: nobody passes.',
          pl: 'Trenerka co tydzień czyta raporty z meczów. Ale drużyna ciągle przegrywa. Potem staje przy boisku podczas treningu i widzi prawdziwy problem: nikt nie podaje.',
        },
        why: {
          en: 'Going to the place and watching shows what reports missed. Seeing it first-hand beats a second-hand story.',
          pl: 'Pójście na miejsce i obserwowanie pokazuje to, co umknęło w raportach. Zobaczenie na własne oczy bije opowieść z drugiej ręki.',
        },
      },
      {
        text: {
          en: 'Ola is told her little brother is "fine" at nursery. Mum visits unannounced at lunchtime and sees that he sits alone because no one plays with him.',
          pl: 'Ktoś zapewnia Olę, że jej braciszkowi w przedszkolu jest „dobrze". Mama odwiedza go niezapowiedziana w porze obiadu i widzi, że siedzi sam, bo nikt się z nim nie bawi.',
        },
        why: {
          en: 'The reports said "fine", but only a visit showed the truth. Go to the real place yourself.',
          pl: 'Relacje mówiły „dobrze", ale prawdę pokazała dopiero wizyta. Idź na prawdziwe miejsce sam.',
        },
      },
    ],
    mission: {
      en: 'Pick one thing you only know from other people, like a school corner or a shop. Go there this week and look. Tell the family what was different from the stories.',
      pl: 'Wybierzcie coś, co znacie tylko z opowieści innych, na przykład kącik w szkole albo sklep. Pójdźcie tam w tym tygodniu i obejrzyjcie. Opowiedzcie rodzinie, co było inne niż w opowieściach.',
    },
    confusableWith: ['map-territory', 'availability-heuristic'],
  },
  {
    id: 'asymmetric-warfare',
    category: 'strategy',
    emoji: '🐜',
    level: 2,
    name: { en: 'Asymmetric warfare', pl: 'Walka niesymetryczna' },
    hook: { en: 'The smaller side wins by not playing the big side\'s game.', pl: 'Mniejszy wygrywa, gdy nie gra w grę większego.' },
    explain: {
      en: 'When you are smaller or weaker, copying the big side only loses. Find a different way to play. Choose another place, another style or another rule where your size does not matter.',
      pl: 'Gdy jesteś mniejszy albo słabszy, naśladowanie większego tylko przegrywa. Znajdź inny sposób gry. Wybierz inne miejsce, inny styl albo inną zasadę, w której twoja wielkość nie ma znaczenia.',
    },
    example: {
      en: 'Zosia is small and cannot win a running race against tall kids. So she suggests hide and seek. She knows every hiding spot, and she wins.',
      pl: 'Zosia jest mała i nie wygra wyścigu z wysokimi dziećmi. Więc proponuje chowanego. Zna wszystkie kryjówki i wygrywa.',
    },
    ask: {
      en: 'How can I change the game so that the big side\'s strength stops helping?',
      pl: 'Jak mogę zmienić grę, żeby siła większego przestała mu pomagać?',
    },
    scenarios: [
      {
        text: {
          en: 'A small shop cannot match the giant supermarket on price. Instead it offers a friendly chat, home delivery and fresh bread baked each morning.',
          pl: 'Mały sklepik nie może dorównać wielkiemu supermarketowi ceną. Zamiast tego oferuje miłą rozmowę, dowóz do domu i świeży chleb pieczony każdego ranka.',
        },
        why: {
          en: 'The small shop does not fight on the big shop\'s ground. It plays a game where being small is an advantage.',
          pl: 'Mały sklep nie walczy na terenie dużego. Gra w grę, w której bycie małym jest zaletą.',
        },
      },
      {
        text: {
          en: 'In a chess club, young Antek cannot beat the strong champion with the usual openings. So he plays surprising, odd moves that the champion has never practised.',
          pl: 'W szachowym klubie młody Antek nie pokona silnego mistrza zwykłymi otwarciami. Więc gra zaskakujące, dziwne ruchy, których mistrz nigdy nie ćwiczył.',
        },
        why: {
          en: 'He avoids the ground where the champion is strongest, and chooses where experience matters less.',
          pl: 'Unika terenu, na którym mistrz jest najsilniejszy, i wybiera taki, na którym doświadczenie znaczy mniej.',
        },
      },
    ],
    mission: {
      en: 'Next family game night, the youngest player picks or changes one rule so the older players lose their usual edge. See if the game gets fairer.',
      pl: 'Podczas następnego rodzinnego wieczoru gier najmłodszy gracz wybiera albo zmienia jedną zasadę, żeby starsi stracili swoją zwykłą przewagę. Zobaczcie, czy gra jest bardziej sprawiedliwa.',
    },
    confusableWith: ['niches', 'circle-of-competence', 'monopoly-competition'],
  },
  {
    id: 'two-front-war',
    category: 'strategy',
    emoji: '↔️',
    level: 2,
    name: { en: 'Two-front war', pl: 'Wojna na dwa fronty' },
    hook: { en: 'Fighting two battles at once splits your strength.', pl: 'Dwie walki naraz dzielą twoje siły.' },
    explain: {
      en: 'If you must handle two big challenges at the same time, you cannot give each your full effort. You get weaker at both. Try to finish one first, or make peace with one side.',
      pl: 'Jeśli musisz zmierzyć się z dwoma wielkimi wyzwaniami naraz, nie dasz każdemu pełnych sił. Słabniesz w obu. Spróbuj najpierw skończyć jedno albo pogodzić się z jedną stroną.',
    },
    example: {
      en: 'Ola argues with her best friend and with her sister on the same day. She cannot sort out either one, because she is busy with both. She decides to make peace with her sister first.',
      pl: 'Ola kłóci się tego samego dnia z najlepszą przyjaciółką i z siostrą. Nie może załatwić żadnej sprawy, bo zajmuje się obiema. Postanawia najpierw pogodzić się z siostrą.',
    },
    ask: {
      en: 'Am I fighting on two sides at once, and can I settle one before the other?',
      pl: 'Czy walczę na dwóch frontach naraz i czy mogę załatwić jeden przed drugim?',
    },
    scenarios: [
      {
        text: {
          en: 'Kuba has a big maths test on Monday and a football final on Monday. He tries to practise both at once and gets little done in either.',
          pl: 'Kuba ma w poniedziałek duży sprawdzian z matematyki i finał w piłkę. Próbuje ćwiczyć jedno i drugie naraz i w żadnym nie robi wiele.',
        },
        why: {
          en: 'Two big demands at once split his energy. A better plan is to finish one thing first, then focus fully on the other.',
          pl: 'Dwa duże wymagania naraz dzielą jego energię. Lepszy plan to skończyć jedno, a potem skupić się w całości na drugim.',
        },
      },
      {
        text: {
          en: 'A school team plays two matches against two strong sides in the same afternoon. By the second match the players are too tired to play well.',
          pl: 'Szkolna drużyna gra tego samego popołudnia dwa mecze z dwoma mocnymi przeciwnikami. W drugim meczu zawodnicy są za bardzo zmęczeni, żeby dobrze grać.',
        },
        why: {
          en: 'Facing two big opponents drains the same limited strength. It is wiser to avoid fighting both at once.',
          pl: 'Dwóch wielkich przeciwników wyczerpuje te same ograniczone siły. Mądrzej unikać walki z obu naraz.',
        },
      },
    ],
    mission: {
      en: 'List your family\'s big jobs this week. If two are due at the same time, move one to another day. Notice how much easier each one feels.',
      pl: 'Wypiszcie wielkie zadania rodziny na ten tydzień. Jeśli dwa są na ten sam termin, przesuńcie jedno na inny dzień. Zauważcie, o ile łatwiejsze wydaje się każde z nich.',
    },
    confusableWith: ['trade-offs', 'stress'],
  },
  {
    id: 'counterinsurgency',
    category: 'strategy',
    emoji: '🤝',
    level: 3,
    name: { en: 'Winning hearts and minds', pl: 'Zdobywanie serc i umysłów' },
    hook: { en: 'You cannot win people over by force. Earn their help.', pl: 'Ludzi nie zdobędziesz siłą. Zasłuż na ich pomoc.' },
    explain: {
      en: 'When a group lives in a place and you only push them around, they will resist you. Real success comes from solving their problems so they choose to help you. You win by being useful and fair.',
      pl: 'Gdy grupa mieszka w jakimś miejscu, a ty ją tylko pouczasz i przymuszasz, będzie ci się sprzeciwiać. Prawdziwy sukces przychodzi, gdy rozwiązujesz ich problemy i sami chcą ci pomagać. Wygrywasz, gdy jesteś użyteczny i sprawiedliwy.',
    },
    example: {
      en: 'A new girl, Zosia, joins the class. The loud kids tell her what to do and she hides. Antek instead asks what she needs and shares his pencils. Soon she supports him.',
      pl: 'Do klasy dołącza nowa dziewczynka, Zosia. Głośne dzieci mówią jej, co ma robić, a ona się chowa. Antek pyta, czego potrzebuje, i dzieli się ołówkami. Wkrótce ona go wspiera.',
    },
    ask: {
      en: 'What do these people really need, and how can I help so they want to be on my side?',
      pl: 'Czego ci ludzie naprawdę potrzebują i jak mogę pomóc, żeby chcieli być po mojej stronie?',
    },
    scenarios: [
      {
        text: {
          en: 'A new teacher makes strict rules and punishes the class loudly. The class gets noisier and sneakier. Another teacher asks the kids what bothers them, fixes two things, and the class calms down.',
          pl: 'Nowy nauczyciel wprowadza surowe zasady i głośno karze klasę. Klasa jest coraz hałaśliwsza i przebieglejsza. Inna nauczycielka pyta dzieci, co im przeszkadza, naprawia dwie rzeczy i klasa się uspokaja.',
        },
        why: {
          en: 'Force makes people resist. Meeting their real needs makes them cooperate, and that wins the day.',
          pl: 'Siła wywołuje opór. Zaspokojenie prawdziwych potrzeb sprawia, że ludzie współpracują, i to wygrywa.',
        },
      },
      {
        text: {
          en: 'Kuba wants his sister to stop going into his room. Shouting does not work. He asks what she wants, and gives her a shelf of her own. She stays out.',
          pl: 'Kuba chce, żeby siostra przestała wchodzić do jego pokoju. Krzyk nie działa. Pyta, czego chce, i daje jej własną półkę. Siostra przestaje wchodzić.',
        },
        why: {
          en: 'He did not force her. He solved her problem, and so she chose to help.',
          pl: 'Nie zmusił jej. Rozwiązał jej problem, więc sama zdecydowała się mu pomóc.',
        },
      },
    ],
    mission: {
      en: 'Next time you disagree with someone at home, ask what they really need first. Try to help with that before you ask for anything. Report what happened.',
      pl: 'Gdy następnym razem pokłócisz się z kimś w domu, najpierw zapytaj, czego ta osoba naprawdę potrzebuje. Spróbuj pomóc, zanim o cokolwiek poprosisz. Opowiedz, co się stało.',
    },
    confusableWith: ['reciprocity', 'incentives', 'liking-disliking'],
  },
  {
    id: 'mutually-assured-destruction',
    category: 'strategy',
    emoji: '🏰',
    level: 3,
    name: { en: 'Mutually assured destruction', pl: 'Wzajemne odstraszanie' },
    hook: { en: 'If both can ruin it for the other, both keep the peace.', pl: 'Gdy oboje możecie sobie zaszkodzić, oboje dbacie o pokój.' },
    explain: {
      en: 'Sometimes two sides can each ruin everything for the other. Then neither starts a fight, because both would lose a lot. Peace holds because the cost of breaking it is too high for both.',
      pl: 'Czasem dwie strony mogą nawzajem wszystko sobie zepsuć. Wtedy żadna nie zaczyna kłótni, bo obie dużo by straciły. Pokój trwa, bo koszt jego zerwania jest dla obu zbyt wysoki.',
    },
    example: {
      en: 'Ola and Kuba each know where the other hides secret snacks. Each could take the other\'s stash. They both leave it alone, because they know the other would take theirs too.',
      pl: 'Ola i Kuba wiedzą, gdzie drugie chowa tajne przekąski. Każde mogłoby zabrać zapasy drugiego. Oboje zostawiają je w spokoju, bo wiedzą, że drugie zabrałoby też ich.',
    },
    ask: {
      en: 'If we both can hurt each other, does that give each of us a reason to keep the peace?',
      pl: 'Jeśli oboje możemy sobie zaszkodzić, czy to daje każdemu z nas powód, żeby dbać o pokój?',
    },
    scenarios: [
      {
        text: {
          en: 'Two neighbours each have a loud dog and a party planned. Both know that if one starts making noise all night, the other will do the same. So they both stay quiet.',
          pl: 'Dwoje sąsiadów ma głośne psy i planuje imprezy. Oboje wiedzą, że jeśli jedno zacznie hałasować całą noc, drugie zrobi to samo. Więc oboje milczą.',
        },
        why: {
          en: 'Each side can ruin the evening for the other, so neither starts. The shared risk keeps the peace.',
          pl: 'Każda strona może zepsuć wieczór drugiej, więc żadna nie zaczyna. Wspólne ryzyko podtrzymuje pokój.',
        },
      },
      {
        text: {
          en: 'Antek and Zosia each know a secret about the other. Each could tell the class about the other. They agree not to, because both would be embarrassed.',
          pl: 'Antek i Zosia znają nawzajem swoje sekrety. Każde mogłoby wygadać klasie sekret drugiego. Umawiają się, że tego nie zrobią, bo oboje by się wstydzili.',
        },
        why: {
          en: 'Both can hurt each other, so both have a reason to keep calm. Neither wins by starting a fight.',
          pl: 'Obie strony mogą sobie zaszkodzić, więc obie mają powód, żeby zachować spokój. Żadna nie zyska na wszczęciu kłótni.',
        },
      },
    ],
    mission: {
      en: 'Make a deal with a sibling: neither will touch the other\'s favourite thing for a week. Talk about why it works. What would happen if only one of you had that power?',
      pl: 'Umówcie się z rodzeństwem: przez tydzień nikt nie rusza ulubionej rzeczy drugiego. Porozmawiajcie, dlaczego to działa. Co by się stało, gdyby tylko jedno z was miało taką moc?',
    },
    confusableWith: ['trust', 'reciprocity', 'cooperation'],
  },
];
