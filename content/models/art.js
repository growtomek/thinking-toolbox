// Art and stories. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: 'audience',
    category: 'art',
    emoji: '🎤',
    level: 1,
    name: { en: 'Audience', pl: 'Odbiorca' },
    hook: { en: 'Ask first: who is this for?', pl: 'Zapytaj najpierw: dla kogo to jest?' },
    explain: {
      en: 'Every song, speech or drawing is made for someone. What works for one group can bore or confuse another. Know who will listen, then choose your words for them.',
      pl: 'Każda piosenka, przemowa czy rysunek jest dla kogoś. Co się podoba jednym, nudzi albo myli innych. Wiedz, kto będzie słuchał, i dobierz słowa dla niego.',
    },
    example: {
      en: 'Ola gives a birthday speech for Grandma. She tells stories about Grandma’s garden, not jokes from school. Grandma laughs and cries happy tears.',
      pl: 'Ola wygłasza przemowę na urodziny babci. Opowiada o babcinym ogrodzie, a nie o żartach ze szkoły. Babcia śmieje się i płacze ze szczęścia.',
    },
    ask: {
      en: 'Who is listening, and what do they care about?',
      pl: 'Kto tego słucha i co jest dla niego ważne?',
    },
    scenarios: [
      {
        text: {
          en: 'Kuba tells a joke about football. His team laughs. His grandpa, who never watches football, stares at him in silence.',
          pl: 'Kuba opowiada dowcip o piłce nożnej. Jego drużyna się śmieje. Dziadek, który nigdy nie ogląda meczów, patrzy na niego w milczeniu.',
        },
        why: {
          en: 'The same joke worked for one group and failed for another. What matters is who is listening.',
          pl: 'Ten sam dowcip rozbawił jedną grupę, a drugiej nie. Liczy się to, kto słucha.',
        },
      },
      {
        text: {
          en: 'Zosia makes a poster about recycling. For the little kids she draws big, simple pictures. For the teachers she adds numbers.',
          pl: 'Zosia robi plakat o segregacji śmieci. Dla maluchów rysuje duże, proste obrazki. Dla nauczycieli dodaje liczby.',
        },
        why: {
          en: 'She changes the same message to fit the people who will see it.',
          pl: 'Zmienia ten sam przekaz, żeby pasował do ludzi, którzy go zobaczą.',
        },
      },
    ],
    mission: {
      en: 'Explain the rules of one game three times: to a 4-year-old, to a friend and to a grandparent. Notice what you change.',
      pl: 'Wytłumaczcie zasady jednej gry trzy razy: czterolatkowi, koledze i dziadkowi. Zauważcie, co zmieniacie.',
    },
    confusableWith: ['framing'],
  },
  {
    id: 'genre',
    category: 'art',
    emoji: '🎭',
    level: 1,
    name: { en: 'Genre', pl: 'Gatunek' },
    hook: { en: 'The kind of story tells you what to expect.', pl: 'Rodzaj historii mówi, czego się spodziewać.' },
    explain: {
      en: 'A genre is a kind of story, like a fairy tale, a mystery or a comedy. Each kind has its own rules. When you know the kind, you know what is coming.',
      pl: 'Gatunek to rodzaj opowieści, jak bajka, kryminał czy komedia. Każdy rodzaj ma swoje zasady. Gdy znasz gatunek, wiesz, czego się spodziewać.',
    },
    example: {
      en: 'Kuba starts: "Once upon a time." Everyone expects a dragon, a brave child and a happy end. If a robot with a laser showed up, it would feel odd.',
      pl: 'Kuba zaczyna: „Dawno, dawno temu”. Wszyscy spodziewają się smoka, dzielnego dziecka i szczęśliwego końca. Robot z laserem wyglądałby dziwnie.',
    },
    ask: {
      en: 'What kind of thing is this, and what usually happens in that kind?',
      pl: 'Co to za rodzaj rzeczy i co zwykle dzieje się w takim rodzaju?',
    },
    scenarios: [
      {
        text: {
          en: 'The back of a book says "A detective, a missing cat and three suspects." Antek already guesses there will be clues and a surprise ending.',
          pl: 'Na okładce książki jest napisane: „Detektyw, zaginiony kot i trzech podejrzanych”. Antek już zgaduje, że będą wskazówki i zaskakujące zakończenie.',
        },
        why: {
          en: 'Knowing the kind of story lets him predict what will happen and what to look for.',
          pl: 'Znając rodzaj historii, może przewidzieć, co się wydarzy i na co zwracać uwagę.',
        },
      },
      {
        text: {
          en: 'Ola wants a film for Friday night. She says: "Something funny with a happy ending, not a scary one."',
          pl: 'Ola chce film na piątkowy wieczór. Mówi: „Coś śmiesznego ze szczęśliwym końcem, nie straszne”.',
        },
        why: {
          en: 'Choosing a kind of story tells her what mood she will get before she presses play.',
          pl: 'Wybierając rodzaj historii, wie, jaki nastrój dostanie, zanim włączy film.',
        },
      },
    ],
    mission: {
      en: 'Tonight, name the genre of the film or book you pick. Then say what usually happens in that genre, and check if you were right.',
      pl: 'Dziś wieczorem nazwijcie gatunek filmu lub książki, którą wybierzecie. Powiedzcie, co zwykle dzieje się w tym gatunku, i sprawdźcie, czy mieliście rację.',
    },
    confusableWith: ['framing', 'narrative-instinct'],
  },
  {
    id: 'contrast',
    category: 'art',
    emoji: '⚫',
    level: 1,
    name: { en: 'Contrast', pl: 'Kontrast' },
    hook: { en: 'Things stand out next to their opposite.', pl: 'Rzeczy wyróżniają się obok swoich przeciwieństw.' },
    explain: {
      en: 'Light looks brighter next to dark. A whisper sounds louder after shouting. Putting opposites side by side makes each one easier to see and feel.',
      pl: 'Jasne wydaje się jaśniejsze obok ciemnego. Szept brzmi głośniej po krzyku. Gdy postawisz przeciwieństwa obok siebie, każde z nich łatwiej zauważyć i poczuć.',
    },
    example: {
      en: 'Zosia paints a yellow sun on a dark blue sky and it glows. On a yellow sky the same sun disappears.',
      pl: 'Zosia maluje żółte słońce na ciemnoniebieskim niebie i ono świeci. Na żółtym niebie to samo słońce znika.',
    },
    ask: {
      en: 'What can I put next to this to make it stand out?',
      pl: 'Co mogę postawić obok tego, żeby się wyróżniło?',
    },
    scenarios: [
      {
        text: {
          en: 'In the school play, the loud crowd goes silent. Then one actor whispers a single line. The whole hall leans in to hear it.',
          pl: 'W szkolnym przedstawieniu głośny tłum nagle milknie. Potem jeden aktor szepcze jedną kwestię. Cała sala nachyla się, żeby ją usłyszeć.',
        },
        why: {
          en: 'The whisper is powerful because it comes right after the noise.',
          pl: 'Szept działa mocno, bo przychodzi zaraz po hałasie.',
        },
      },
      {
        text: {
          en: 'Kuba draws a page of black and white comic panels. In one panel he colours only a red balloon, and it is all you see.',
          pl: 'Kuba rysuje stronę czarno-białego komiksu. W jednym kadrze koloruje tylko czerwony balon i to jedyne, co widać.',
        },
        why: {
          en: 'One bright spot against grey makes the balloon pop out.',
          pl: 'Jedna jasna plama na szarym tle sprawia, że balon od razu rzuca się w oczy.',
        },
      },
    ],
    mission: {
      en: 'Draw the same house twice. Once with two similar colours, once with two opposite ones. Show the family and ask which pops.',
      pl: 'Narysujcie ten sam domek dwa razy. Raz w dwóch podobnych kolorach, raz w dwóch przeciwnych. Pokażcie rodzinie i zapytajcie, który bardziej się wyróżnia.',
    },
    confusableWith: ['relative-satisfaction'],
  },
  {
    id: 'framing',
    category: 'art',
    emoji: '🖼️',
    level: 1,
    name: { en: 'Framing', pl: 'Kadrowanie' },
    hook: { en: 'How you show it changes how people see it.', pl: 'To, jak coś pokażesz, zmienia, jak to zobaczą.' },
    explain: {
      en: 'The same thing can look very different depending on how you present it. A picture in a frame looks like art. Words around a fact change how it feels.',
      pl: 'Ta sama rzecz może wyglądać zupełnie inaczej, zależnie od tego, jak ją pokażesz. Obraz w ramie wygląda jak sztuka. Słowa wokół faktu zmieniają to, jak go odbieramy.',
    },
    example: {
      en: 'Kuba hangs his drawing in a frame in the hall. Guests say, "Wow, nice art!" The same drawing lying on the floor looked like rubbish.',
      pl: 'Kuba wiesza swój rysunek w ramce w przedpokoju. Goście mówią: „Ale ładna praca!”. Ten sam rysunek na podłodze wyglądał jak śmieć.',
    },
    ask: {
      en: 'How am I presenting this, and how else could I show it?',
      pl: 'Jak to teraz pokazuję i jak jeszcze mógłbym to pokazać?',
    },
    scenarios: [
      {
        text: {
          en: 'Dad says: "No vegetables, no dessert." Mum says: "Eat your vegetables and you get dessert." Both mean the same, but one feels like a threat.',
          pl: 'Tata mówi: „Bez warzyw nie ma deseru”. Mama mówi: „Zjedz warzywa, a dostaniesz deser”. Oba zdania znaczą to samo, ale jedno brzmi jak groźba.',
        },
        why: {
          en: 'The facts are the same. Only the way they are put changes how they feel.',
          pl: 'Fakty są te same. Zmienia się tylko sposób powiedzenia, a z nim odczucie.',
        },
      },
      {
        text: {
          en: 'A shop sign says "90% fat free". Another says "10% fat". The yoghurts are the same, but more people buy the first one.',
          pl: 'Na szyldzie sklepu jest napisane „90% bez tłuszczu”. Na innym „10% tłuszczu”. Jogurty są te same, ale pierwszy kupuje więcej osób.',
        },
        why: {
          en: 'The same fact looks better or worse depending on how it is put.',
          pl: 'Ten sam fakt wygląda lepiej lub gorzej w zależności od tego, jak go przedstawiono.',
        },
      },
    ],
    mission: {
      en: 'Tell the story of your worst moment this week twice: once as a sad story, once as a funny one. Notice how the feeling changes.',
      pl: 'Opowiedzcie historię najgorszej chwili tego tygodnia dwa razy: raz smutno, raz śmiesznie. Zauważcie, jak zmienia się nastrój.',
    },
    confusableWith: ['audience', 'narrative-instinct'],
  },
  {
    id: 'rhythm',
    category: 'art',
    emoji: '🥁',
    level: 1,
    name: { en: 'Rhythm', pl: 'Rytm' },
    hook: { en: 'A steady beat makes things easier.', pl: 'Stały rytm ułatwia życie.' },
    explain: {
      en: 'Rhythm is a pattern of beats that repeats in time. Our bodies love it. A steady beat helps us keep together, remember things and feel calm.',
      pl: 'Rytm to wzór uderzeń, który powtarza się w czasie. Nasze ciało go lubi. Stały rytm pomaga być razem, zapamiętywać i się uspokajać.',
    },
    example: {
      en: 'Antek goes to bed at 8 every night. After a week, he falls asleep fast. When bedtime jumps around, he feels grumpy.',
      pl: 'Antek kładzie się spać codziennie o 20. Po tygodniu szybko zasypia. Gdy pora snu się zmienia, jest marudny.',
    },
    ask: {
      en: 'What is the beat here, and are we keeping to it?',
      pl: 'Jaki jest tu rytm i czy go trzymamy?',
    },
    scenarios: [
      {
        text: {
          en: 'A rowing crew pulls the oars all at the same moment. The boat flies. When one rower is off the beat, the boat wobbles.',
          pl: 'Załoga wioślarska ciągnie wiosła w tym samym momencie. Łódź mknie. Gdy jeden wioślarz wypada z rytmu, łódź się chwieje.',
        },
        why: {
          en: 'Keeping to one shared beat makes a group move well together.',
          pl: 'Wspólny, stały rytm sprawia, że grupa porusza się razem sprawnie.',
        },
      },
      {
        text: {
          en: 'Zosia learns long words by clapping each syllable. "Cro-co-dile" gets three claps, and she remembers the word.',
          pl: 'Zosia uczy się długich słów, klaszcząc każdą sylabę. „Kro-ko-dyl” dostaje trzy klaśnięcia i Zosia zapamiętuje słowo.',
        },
        why: {
          en: 'A repeating beat gives the brain something to hold on to.',
          pl: 'Powtarzający się rytm daje mózgowi coś, czego może się przytrzymać.',
        },
      },
    ],
    mission: {
      en: 'Make up a clapping beat for your morning routine. Wake, wash, dress, eat. Try it for three days and see if mornings get easier.',
      pl: 'Wymyślcie rytm klaskania do porannych obowiązków. Pobudka, mycie, ubieranie, śniadanie. Przez trzy dni go stosujcie i sprawdźcie, czy poranki są łatwiejsze.',
    },
    confusableWith: ['melody'],
  },
  {
    id: 'melody',
    category: 'art',
    emoji: '🎵',
    level: 1,
    name: { en: 'Melody', pl: 'Melodia' },
    hook: { en: 'The shape matters more than the single notes.', pl: 'Kształt ważniejszy niż pojedyncze dźwięki.' },
    explain: {
      en: 'A melody is a tune, the way notes go up and down. You can sing it high or low and it is still the same song. The pattern of change is what you remember.',
      pl: 'Melodia to ta sama linia dźwięków, które idą w górę i w dół. Możesz ją zaśpiewać wysoko lub nisko i to wciąż ta sama piosenka. Zapamiętujesz wzór zmian.',
    },
    example: {
      en: 'Kuba hums "Happy Birthday" in a deep voice. Zosia sings it high. Both are the same song, because the up and down shape stays the same.',
      pl: 'Kuba nuci „Sto lat” niskim głosem. Zosia śpiewa ją wysoko. To ta sama piosenka, bo kształt w górę i w dół się nie zmienia.',
    },
    ask: {
      en: 'What is the shape of this, and does it stay the same when the details change?',
      pl: 'Jaki jest kształt tego i czy zostaje taki sam, gdy zmieniają się szczegóły?',
    },
    scenarios: [
      {
        text: {
          en: 'Ola hears a song played on a flute, then on a piano, then hummed by Dad. The sounds are different, but she knows it is the same tune.',
          pl: 'Ola słyszy piosenkę zagraną na flecie, potem na pianinie, a potem nuconą przez tatę. Dźwięki są inne, ale wie, że to ta sama piosenka.',
        },
        why: {
          en: 'What she recognises is the up and down pattern, not the exact sounds.',
          pl: 'Rozpoznaje wzór w górę i w dół, a nie dokładne brzmienie.',
        },
      },
      {
        text: {
          en: 'A teacher says: "Do not read flat like a robot. Let your voice go up at a question and down at the end of a sentence."',
          pl: 'Nauczycielka mówi: „Nie czytaj płasko jak robot. Niech głos idzie w górę przy pytaniu i w dół na końcu zdania”.',
        },
        why: {
          en: 'The rise and fall of the voice gives meaning, not only the words.',
          pl: 'Wznoszenie się i opadanie głosu nadaje znaczenie, nie tylko same słowa.',
        },
      },
    ],
    mission: {
      en: 'Pick a song everyone knows. One person shows only its ups and downs with a hand, no sound. Others guess the song.',
      pl: 'Wybierzcie piosenkę, którą wszyscy znają. Jedna osoba pokazuje ręką tylko jej wzloty i spadki, bez dźwięku. Pozostali zgadują piosenkę.',
    },
    confusableWith: ['rhythm'],
  },
  {
    id: 'representation',
    category: 'art',
    emoji: '✏️',
    level: 2,
    name: { en: 'Representation', pl: 'Przedstawianie' },
    hook: { en: 'A picture keeps some things and leaves out others.', pl: 'Obrazek coś zachowuje, a coś pomija.' },
    explain: {
      en: 'A drawing, a word or an emoji stands for something real. It can never show everything. The maker chooses what to keep and what to leave out.',
      pl: 'Rysunek, słowo czy emotikon przedstawia coś prawdziwego. Nigdy nie pokaże wszystkiego. Twórca wybiera, co zachować, a co pominąć.',
    },
    example: {
      en: 'Kuba draws Dad with five lines: big nose, glasses, moustache. It is not a photo. But everyone knows it is Dad.',
      pl: 'Kuba rysuje tatę pięcioma kreskami: duży nos, okulary, wąsy. To nie zdjęcie. Ale każdy wie, że to tata.',
    },
    ask: {
      en: 'What does this stand for, and what did the maker leave out?',
      pl: 'Co to przedstawia i co twórca pominął?',
    },
    scenarios: [
      {
        text: {
          en: 'A comic shows speed with a few lines behind a running boy. The boy is not really moving, but we feel that he is.',
          pl: 'Komiks pokazuje szybkość kilkoma kreskami za biegnącym chłopcem. Chłopiec się nie rusza, ale czujemy, że biegnie.',
        },
        why: {
          en: 'A few simple marks stand for a big idea, and the rest is left out.',
          pl: 'Kilka prostych znaków oznacza wielką ideę, a resztę pominięto.',
        },
      },
      {
        text: {
          en: 'A sad face emoji can show Ola’s mood in a message. But it cannot tell you why she is sad or how much.',
          pl: 'Smutny emotikon pokazuje nastrój Oli w wiadomości. Ale nie powie, dlaczego jest smutna ani jak bardzo.',
        },
        why: {
          en: 'The symbol keeps one feeling and drops all the details.',
          pl: 'Symbol zachowuje jedno uczucie i gubi wszystkie szczegóły.',
        },
      },
    ],
    mission: {
      en: 'Draw your pet or home in only five lines. Let others guess it. Then talk about what you kept and what you left out.',
      pl: 'Narysujcie swojego zwierzaka albo dom tylko pięcioma kreskami. Niech inni zgadują. Potem porozmawiajcie, co zachowaliście, a co pominęliście.',
    },
    confusableWith: ['map-territory'],
  },
  {
    id: 'plot',
    category: 'art',
    emoji: '📖',
    level: 1,
    name: { en: 'Plot', pl: 'Fabuła' },
    hook: { en: 'What happens, in what order, and why.', pl: 'Co się dzieje, w jakiej kolejności i dlaczego.' },
    explain: {
      en: 'Plot is the chain of events in a story. It starts with a problem, grows to a big moment and ends. Each event causes the next one.',
      pl: 'Fabuła to ciąg wydarzeń w opowieści. Zaczyna się od kłopotu, rośnie aż do wielkiej chwili i się kończy. Każde wydarzenie powoduje następne.',
    },
    example: {
      en: 'Ola loses her kitten. She searches the garden, feels scared, hears a meow in the shed and finds it. Every step leads to the next.',
      pl: 'Ola gubi kociaka. Szuka w ogrodzie, boi się, słyszy miauczenie w szopie i znajduje go. Każdy krok prowadzi do następnego.',
    },
    ask: {
      en: 'What happened first, what happened next, and what caused what?',
      pl: 'Co stało się najpierw, co potem i co było przyczyną czego?',
    },
    scenarios: [
      {
        text: {
          en: 'Kuba starts a joke with the funny ending. Everyone shrugs. When he tells it in the right order, they all laugh.',
          pl: 'Kuba zaczyna dowcip od śmiesznego zakończenia. Wszyscy wzruszają ramionami. Gdy opowiada go w dobrej kolejności, wszyscy się śmieją.',
        },
        why: {
          en: 'The order of events decides whether the story works.',
          pl: 'Kolejność wydarzeń decyduje o tym, czy opowieść działa.',
        },
      },
      {
        text: {
          en: 'Two kids argue about who started a fight. The teacher says: "Tell me from the beginning. What happened first, then what?"',
          pl: 'Dwoje dzieci kłóci się, kto zaczął bójkę. Nauczyciel mówi: „Opowiedzcie od początku. Co stało się najpierw, a co potem?”.',
        },
        why: {
          en: 'Laying out events in order shows what led to what.',
          pl: 'Ułożenie wydarzeń po kolei pokazuje, co do czego doprowadziło.',
        },
      },
    ],
    mission: {
      en: 'Each person tells the plot of their day in 5 steps: start, problem, tries, big moment, end.',
      pl: 'Każdy opowiada fabułę swojego dnia w 5 krokach: początek, kłopot, próby, wielka chwila, koniec.',
    },
    confusableWith: ['character', 'narrative-instinct'],
  },
  {
    id: 'character',
    category: 'art',
    emoji: '🧑‍🎤',
    level: 1,
    name: { en: 'Character', pl: 'Postać' },
    hook: { en: 'Who someone is shows in what they choose.', pl: 'Kim ktoś jest, widać po tym, co wybiera.' },
    explain: {
      en: 'A character is a person with wishes, fears and habits. When we know them, we can guess what they will do. What they do under pressure shows who they are.',
      pl: 'Postać to ktoś z pragnieniami, lękami i nawykami. Gdy je znamy, możemy zgadnąć, co zrobi. To, co robi pod presją, pokazuje, kim jest.',
    },
    example: {
      en: 'In Zosia’s story, Mimi is brave but forgetful. When the bridge breaks, we know she will jump first and forget the rope.',
      pl: 'W opowieści Zosi Mimi jest odważna, ale roztrzepana. Gdy most się łamie, wiemy, że skoczy pierwsza i zapomni o linie.',
    },
    ask: {
      en: 'What does this person want, fear and usually do?',
      pl: 'Czego ta osoba chce, czego się boi i co zwykle robi?',
    },
    scenarios: [
      {
        text: {
          en: 'Zosia needs help with her bag. She asks Kuba, because she knows he always shares and never complains.',
          pl: 'Zosia potrzebuje pomocy z plecakiem. Prosi Kubę, bo wie, że on zawsze się dzieli i nigdy nie narzeka.',
        },
        why: {
          en: 'She knows what kind of person Kuba is, so she can guess what he will do.',
          pl: 'Wie, jakim człowiekiem jest Kuba, więc może zgadnąć, co zrobi.',
        },
      },
      {
        text: {
          en: 'A writer asks: "What would a grumpy grandpa who loves his garden do when kids kick a ball into his roses?"',
          pl: 'Autor pyta: „Co zrobiłby zrzędliwy dziadek, który kocha swój ogród, gdy dzieci wkopią piłkę w jego róże?”.',
        },
        why: {
          en: 'Knowing the person’s wishes and habits tells you how he would act.',
          pl: 'Znajomość pragnień i nawyków tej osoby podpowiada, jak by postąpiła.',
        },
      },
    ],
    mission: {
      en: 'For each family member, write three words: what they want, what they fear and what they always do. Read them out and laugh.',
      pl: 'Dla każdego członka rodziny zapiszcie trzy słowa: czego chce, czego się boi i co zawsze robi. Przeczytajcie je na głos i pośmiejcie się.',
    },
    confusableWith: ['plot', 'fundamental-attribution-error'],
  },
  {
    id: 'setting',
    category: 'art',
    emoji: '🏰',
    level: 1,
    name: { en: 'Setting', pl: 'Miejsce i czas akcji' },
    hook: { en: 'Where and when changes how things feel.', pl: 'Gdzie i kiedy zmienia to, jak coś odbieramy.' },
    explain: {
      en: 'Setting is the place and time where something happens. The same event feels different in a dark forest than in a bright kitchen. Place shapes mood.',
      pl: 'Miejsce i czas akcji to to, gdzie i kiedy coś się dzieje. To samo wydarzenie czuje się inaczej w ciemnym lesie niż w jasnej kuchni. Miejsce kształtuje nastrój.',
    },
    example: {
      en: 'A ghost story told in a bright kitchen is silly. Told in a dark tent with a torch, it is truly scary. Same story, different place.',
      pl: 'Opowieść o duchach w jasnej kuchni jest śmieszna. W ciemnym namiocie z latarką jest naprawdę straszna. Ta sama historia, inne miejsce.',
    },
    ask: {
      en: 'Where and when is this happening, and how does that change it?',
      pl: 'Gdzie i kiedy to się dzieje i jak to na to wpływa?',
    },
    scenarios: [
      {
        text: {
          en: 'Ola wants to ask Mum a hard question. She waits until they sit together on the sofa with tea, not while Mum rushes out the door.',
          pl: 'Ola chce zadać mamie trudne pytanie. Czeka, aż usiądą razem na kanapie z herbatą, a nie wtedy, gdy mama biegnie do drzwi.',
        },
        why: {
          en: 'The place and time shape how well the talk goes.',
          pl: 'Miejsce i czas wpływają na to, jak dobrze pójdzie rozmowa.',
        },
      },
      {
        text: {
          en: 'The same birthday party feels cramped in a small flat but feels fun in a garden with space to run.',
          pl: 'To samo przyjęcie urodzinowe jest ciasne w małym mieszkaniu, a w ogrodzie z miejscem do biegania jest wesołe.',
        },
        why: {
          en: 'Nothing about the party changed except where it happened, and the mood changed with it.',
          pl: 'W przyjęciu zmieniło się tylko miejsce, a razem z nim nastrój.',
        },
      },
    ],
    mission: {
      en: 'Pick one talk the family needs to have. Choose the best place and time for it, and try it there.',
      pl: 'Wybierzcie jedną rozmowę, którą rodzina musi odbyć. Dobierzcie dla niej najlepsze miejsce i czas i spróbujcie tam.',
    },
    confusableWith: ['framing'],
  },
  {
    id: 'performance',
    category: 'art',
    emoji: '🎬',
    level: 1,
    name: { en: 'Performance', pl: 'Występ' },
    hook: { en: 'Knowing it is not the same as showing it.', pl: 'Wiedzieć to nie to samo co pokazać.' },
    explain: {
      en: 'Showing something to others is its own skill. You can know every line and still mumble. Practice in front of someone is how you learn to deliver it well.',
      pl: 'Pokazywanie czegoś innym to osobna umiejętność. Możesz znać każdą kwestię i mamrotać. Ćwiczenie przed kimś uczy, jak to dobrze wypowiedzieć.',
    },
    example: {
      en: 'Kuba knows his lines for the school play, but he mumbles at the floor. After practising loudly in front of the family, he speaks clearly on stage.',
      pl: 'Kuba zna swoje kwestie do szkolnego przedstawienia, ale mamrocze do podłogi. Po głośnych próbach przed rodziną mówi na scenie wyraźnie.',
    },
    ask: {
      en: 'How will I show this so others feel it, and have I practised out loud?',
      pl: 'Jak to pokażę, żeby inni to poczuli, i czy ćwiczyłem na głos?',
    },
    scenarios: [
      {
        text: {
          en: 'Zosia knows her poem by heart. At home she says it perfectly. In front of the class she freezes and speaks too fast.',
          pl: 'Zosia zna wiersz na pamięć. W domu mówi go bezbłędnie. Przed klasą sztywnieje i mówi za szybko.',
        },
        why: {
          en: 'Knowing the poem is one skill, and delivering it to people is another that needs practice.',
          pl: 'Znajomość wiersza to jedna umiejętność, a wygłoszenie go przed ludźmi to druga, która wymaga ćwiczeń.',
        },
      },
      {
        text: {
          en: 'Antek says his birthday speech to the mirror three times, then to his brother. On the day, he stands tall and slows down.',
          pl: 'Antek mówi swoją urodzinową przemowę trzy razy do lustra, potem do brata. W dniu urodzin stoi prosto i mówi wolniej.',
        },
        why: {
          en: 'Practising the delivery out loud makes the real moment easier.',
          pl: 'Ćwiczenie wygłaszania na głos ułatwia prawdziwą chwilę.',
        },
      },
    ],
    mission: {
      en: 'Each person rehearses a one-minute poem or joke and performs it. Give one kind tip each, then perform it again.',
      pl: 'Każdy ćwiczy minutowy wiersz lub dowcip i go wygłasza. Dajcie sobie po jednej życzliwej wskazówce i wystąpcie jeszcze raz.',
    },
    confusableWith: ['audience'],
  },
];
