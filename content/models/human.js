// How people think: biases and instincts of the human mind. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: 'trust',
    category: 'human',
    emoji: '🤝',
    level: 1,
    name: { en: 'Trust', pl: 'Zaufanie' },
    hook: { en: `Trust grows slowly and breaks fast.`, pl: `Zaufanie rośnie powoli, a pęka szybko.` },
    explain: {
      en: `Trust means believing someone will do what they promise. It grows each time they keep their word. One big lie can break it in a second.`,
      pl: `Zaufanie to wiara, że ktoś zrobi to, co obiecał. Rośnie za każdym razem, gdy dotrzymuje słowa. Jedno wielkie kłamstwo może je zniszczyć w sekundę.`,
    },
    example: {
      en: `Antek always gives back Kuba's cards on time. So Kuba lends him the rare one without worrying. If Antek lost it and hid it, Kuba would say no next time.`,
      pl: `Antek zawsze oddaje Kubie karty na czas. Więc Kuba pożycza mu tę rzadką bez obaw. Gdyby Antek ją zgubił i ukrył, Kuba następnym razem by odmówił.`,
    },
    ask: {
      en: `Has this person kept their word before, and do I keep mine?`,
      pl: `Czy ta osoba dotrzymywała słowa i czy ja dotrzymuję swojego?`,
    },
    scenarios: [
      {
        text: {
          en: `Ola's friend has returned every borrowed thing on time for a whole year. Today Ola lends her favourite book and does not even ask for a promise.`,
          pl: `Koleżanka Oli przez cały rok oddawała wszystko na czas. Dziś Ola pożycza jej ulubioną książkę i nawet nie prosi o obietnicę.`,
        },
        why: {
          en: `A long list of kept promises builds the feeling that you can count on someone.`,
          pl: `Długa lista dotrzymanych obietnic buduje przekonanie, że można na kimś polegać.`,
        },
      },
      {
        text: {
          en: `Staś promised to come to Zosia's match and forgot. He said sorry, but Zosia still doubts his next promise. What can he do?`,
          pl: `Staś obiecał przyjść na mecz Zosi i zapomniał. Przeprosił, ale Zosia nadal wątpi w jego następną obietnicę. Co może zrobić?`,
        },
        why: {
          en: `It broke in one moment and comes back slowly. Staś must keep many small promises in a row.`,
          pl: `Zepsuło się w jednej chwili, a wraca powoli. Staś musi dotrzymać wielu małych obietnic z rzędu.`,
        },
      },
    ],
    mission: {
      en: `This week each person makes one small promise, like "I will lay the table on Wednesday", and keeps it. On Sunday, check who kept theirs.`,
      pl: `W tym tygodniu każdy składa jedną małą obietnicę, na przykład „W środę nakryję do stołu", i jej dotrzymuje. W niedzielę sprawdźcie, kto dotrzymał.`,
    },
    confusableWith: ['reciprocity', 'cooperation', 'liking-disliking'],
  },
  {
    id: 'bias-from-incentives',
    category: 'human',
    emoji: '🛍️',
    level: 1,
    name: { en: 'Bias from incentives', pl: 'Zniekształcenie przez korzyść' },
    hook: { en: `What people gain changes what they say.`, pl: `To, co ktoś zyska, zmienia to, co mówi.` },
    explain: {
      en: `When someone gains from your choice, they start to see things in their favour. Often they do not lie on purpose. So ask who gets something from your answer.`,
      pl: `Gdy ktoś zyskuje na twoim wyborze, zaczyna widzieć rzeczy po swojej myśli. Często nie kłamie celowo. Dlatego pytaj, kto coś zyska na twojej decyzji.`,
    },
    example: {
      en: `Zosia asks the shop assistant which scooter is best. He points to the most expensive one. Zosia asks herself: does he earn more if I buy that one?`,
      pl: `Zosia pyta sprzedawcę, która hulajnoga jest najlepsza. Pokazuje najdroższą. Zosia zastanawia się: czy on zarobi więcej, jeśli kupię tę?`,
    },
    ask: {
      en: `What does this person gain if I say yes?`,
      pl: `Co ta osoba zyska, jeśli się zgodzę?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba sells chocolate bars for the class trip and gets a sticker for every bar sold. He tells everyone "These are the best bars in the world".`,
          pl: `Kuba sprzedaje batoniki na klasową wycieczkę i dostaje naklejkę za każdy sprzedany. Mówi wszystkim: „To najlepsze batoniki na świecie".`,
        },
        why: {
          en: `Kuba gains from every sale, so his opinion bends. Ask who gets a sticker before you believe him.`,
          pl: `Kuba zyskuje na każdej sprzedaży, więc jego opinia się wygina. Zapytaj, kto dostaje naklejkę, zanim mu uwierzysz.`,
        },
      },
      {
        text: {
          en: `An advert says "Nine out of ten kids love this cereal". The company that makes the cereal paid for the advert.`,
          pl: `W reklamie słychać: „Dziewięcioro na dziesięcioro dzieci kocha te płatki". Reklamę zapłaciła firma, która robi płatki.`,
        },
        why: {
          en: `The advert is made by the one who gains if you buy. That makes the message lean in its favour.`,
          pl: `Reklamę robi ten, kto zyska, jeśli kupisz. Dlatego przekaz jest po jego stronie.`,
        },
      },
    ],
    mission: {
      en: `This week, each time you see an advert or a shop sign, say aloud who earns money if you say yes. Find 3 and write them down.`,
      pl: `W tym tygodniu, gdy zobaczycie reklamę lub szyld sklepu, powiedzcie na głos, kto zarobi, jeśli się zgodzicie. Znajdźcie 3 takie osoby i zapiszcie je.`,
    },
    confusableWith: ['incentives', 'trust', 'liking-disliking'],
  },
  {
    id: 'pavlovian-association',
    category: 'human',
    emoji: '🔔',
    level: 1,
    name: { en: 'Pavlovian association', pl: 'Odruch warunkowy' },
    hook: { en: `A sign that comes first starts a feeling.`, pl: `Znak, który przychodzi pierwszy, wywołuje uczucie.` },
    explain: {
      en: `The brain links two things that happen together. Later, one of them alone brings the feeling of the other. The link can be old and not true any more.`,
      pl: `Mózg łączy dwie rzeczy, które zdarzają się razem. Potem jedna z nich sama wywołuje uczucie tej drugiej. Takie połączenie może być stare i już nieprawdziwe.`,
    },
    example: {
      en: `Ola once felt sick after strawberry yoghurt, because she had the flu. Now the smell of it makes her tummy turn. The yoghurt did nothing wrong.`,
      pl: `Ola raz źle się poczuła po jogurcie truskawkowym, bo miała grypę. Teraz sam jego zapach przewraca jej żołądek. Jogurt nic nie zrobił.`,
    },
    ask: {
      en: `What did my brain link to this feeling, and is the link still true?`,
      pl: `Z czym mój mózg połączył to uczucie i czy to połączenie nadal jest prawdziwe?`,
    },
    scenarios: [
      {
        text: {
          en: `The oven timer rings and the family dog runs to the kitchen. Nothing is baking today, but he still wags his tail by the oven.`,
          pl: `Dzwoni minutnik od piekarnika i rodzinny pies biegnie do kuchni. Dziś nic się nie piecze, a on i tak merda ogonem przy piekarniku.`,
        },
        why: {
          en: `The dog linked the sound with tasty food. The sound alone now starts the excitement.`,
          pl: `Pies połączył dźwięk ze smacznym jedzeniem. Sam dźwięk wywołuje teraz podekscytowanie.`,
        },
      },
      {
        text: {
          en: `Antek feels his tummy tighten whenever he walks past the dentist's building. Today he is only going to buy bread.`,
          pl: `Antkowi ściska się brzuch, ilekroć mija budynek dentysty. Dziś idzie tylko po chleb.`,
        },
        why: {
          en: `The building became a sign of a scary thing. His body reacts to the sign, not to what is happening now.`,
          pl: `Budynek stał się znakiem czegoś strasznego. Ciało reaguje na znak, a nie na to, co dzieje się teraz.`,
        },
      },
    ],
    mission: {
      en: `Find 3 sounds or smells at home that give you a feeling, like the kettle or a theme tune. Say what feeling and where it came from.`,
      pl: `Znajdźcie w domu 3 dźwięki lub zapachy, które wywołują uczucie, na przykład czajnik albo piosenka z bajki. Powiedzcie, jakie uczucie i skąd się wzięło.`,
    },
    confusableWith: ['liking-disliking', 'availability-heuristic', 'social-proof'],
  },
  {
    id: 'envy-jealousy',
    category: 'human',
    emoji: '💚',
    level: 2,
    name: { en: 'Envy and jealousy', pl: 'Zazdrość i zawiść' },
    hook: { en: `Wanting what someone else has.`, pl: `Chcenie tego, co ma ktoś inny.` },
    explain: {
      en: `Envy is wanting something another person has. Jealousy is fear of losing someone's attention to another person. Everybody feels them, and they show what you care about.`,
      pl: `Zawiść to chcenie tego, co ma ktoś inny. Zazdrość to strach, że ktoś bliski odda uwagę komuś innemu. Czują je wszyscy i pokazują, na czym ci zależy.`,
    },
    example: {
      en: `Kuba sees Zosia's new scooter and feels hot inside. He asks: do I want a scooter, or do I want to ride with friends? He wants friends, so he asks her to ride together.`,
      pl: `Kuba widzi nową hulajnogę Zosi i robi mu się gorąco. Pyta siebie: czy chcę hulajnogę, czy jeździć z przyjaciółmi? Chce przyjaciół, więc proponuje wspólną jazdę.`,
    },
    ask: {
      en: `What exactly do I want, and what small step can I take towards it?`,
      pl: `Czego dokładnie chcę i jaki mały krok mogę zrobić w tę stronę?`,
    },
    scenarios: [
      {
        text: {
          en: `Ola sees a friend's drawing on the classroom wall and her tummy twists. She feels like saying it is ugly. Then she thinks: I wish I could draw like that.`,
          pl: `Ola widzi rysunek koleżanki na ścianie w klasie i skręca ją w brzuchu. Ma ochotę powiedzieć, że jest brzydki. Potem myśli: chciałabym tak rysować.`,
        },
        why: {
          en: `The feeling points to what Ola wants: to draw well. She can now practise, or ask her friend for tips.`,
          pl: `To uczucie wskazuje, czego Ola chce: dobrze rysować. Teraz może ćwiczyć albo poprosić koleżankę o wskazówki.`,
        },
      },
      {
        text: {
          en: `Since the baby cousin arrived, everybody gathers round her. Zosia feels a sting and sits alone. She does not know why she feels so cross.`,
          pl: `Od kiedy urodziła się mała kuzynka, wszyscy zbierają się wokół niej. Zosia czuje ukłucie i siada sama. Nie wie, czemu jest taka zła.`,
        },
        why: {
          en: `Zosia fears losing attention. If she names it and asks for a hug or some time, the feeling gets smaller.`,
          pl: `Zosia boi się, że straci uwagę bliskich. Gdy nazwie to uczucie i poprosi o przytulenie lub czas, ono maleje.`,
        },
      },
    ],
    mission: {
      en: `Each person names one thing they envy and one tiny step towards it. Nobody laughs. Then do the step this week.`,
      pl: `Każdy mówi, czego zazdrości, i wymyśla jeden malutki krok w tę stronę. Nikt się nie śmieje. Potem zróbcie ten krok w tym tygodniu.`,
    },
    confusableWith: ['relative-satisfaction', 'fairness', 'liking-disliking'],
  },
  {
    id: 'liking-disliking',
    category: 'human',
    emoji: '😍',
    level: 2,
    name: { en: 'Liking and disliking', pl: 'Lubienie i nielubienie' },
    hook: { en: `We see friends too kindly and others too harshly.`, pl: `Przyjaciół widzimy łaskawie, a innych surowo.` },
    explain: {
      en: `When we like someone, we excuse their mistakes and believe them easily. When we dislike someone, we notice every fault. So feelings decide, not facts.`,
      pl: `Gdy kogoś lubimy, usprawiedliwiamy jego błędy i łatwo mu wierzymy. Gdy kogoś nie lubimy, widzimy każdą wadę. Wtedy decydują uczucia, nie fakty.`,
    },
    example: {
      en: `Antek, Kuba's best friend, jumps the queue. Kuba says: he was in a hurry. When a boy Kuba dislikes does the same, Kuba says: how rude!`,
      pl: `Antek, najlepszy przyjaciel Kuby, wpycha się w kolejkę. Kuba mówi: spieszył się. Gdy to samo zrobi chłopak, którego Kuba nie lubi, mówi: co za gbur!`,
    },
    ask: {
      en: `Would I think the same if someone I like, or dislike, did this?`,
      pl: `Czy pomyślałbym tak samo, gdyby zrobiła to osoba, którą lubię albo której nie lubię?`,
    },
    scenarios: [
      {
        text: {
          en: `Dad says a goal for his favourite team was fair. When the other team does the very same thing, he shouts that it is a scandal.`,
          pl: `Tata mówi, że gol jego ulubionej drużyny był prawidłowy. Gdy przeciwnicy zrobią to samo, krzyczy, że to skandal.`,
        },
        why: {
          en: `Dad judges the same act in two ways, only because of which side he likes.`,
          pl: `Tata ocenia ten sam czyn na dwa sposoby, tylko dlatego, którą stronę lubi.`,
        },
      },
      {
        text: {
          en: `Zosia thinks her cousin's idea for a game is brilliant. When a classmate she does not like suggests the same idea, Zosia says it is silly.`,
          pl: `Zosia uważa, że pomysł kuzyna na grę jest genialny. Gdy ta sama propozycja pada od koleżanki, której nie lubi, Zosia mówi, że to głupie.`,
        },
        why: {
          en: `The idea is the same. Only her feeling about the person changed how good it looks.`,
          pl: `Pomysł jest ten sam. Tylko uczucie do osoby zmieniło to, jak dobrze wygląda.`,
        },
      },
    ],
    mission: {
      en: `When someone tells a story of an argument this week, swap the names and ask: would we judge it the same way? Try it with 2 stories.`,
      pl: `Gdy ktoś w tym tygodniu opowie o kłótni, zamieńcie imiona i zapytajcie: czy ocenilibyśmy to tak samo? Spróbujcie z 2 historiami.`,
    },
    confusableWith: ['fundamental-attribution-error', 'confirmation-bias', 'bias-from-incentives'],
  },
  {
    id: 'denial',
    category: 'human',
    emoji: '🙈',
    level: 2,
    name: { en: 'Denial', pl: 'Wypieranie' },
    hook: { en: `Looking away from what is hard to see.`, pl: `Odwracanie wzroku od tego, co trudno zobaczyć.` },
    explain: {
      en: `When the truth is scary or sad, the brain looks away and says: it is not happening. That feels better for a moment. But the problem keeps growing, so it helps to look together.`,
      pl: `Gdy prawda jest straszna lub smutna, mózg odwraca wzrok i mówi: to się nie dzieje. Na chwilę jest lżej. Ale problem rośnie, więc warto spojrzeć na niego razem.`,
    },
    example: {
      en: `Zosia got a bad mark and hid the paper under her bed. She told herself: no test happened. Then she showed Mum, and they made a plan to practise together. She felt lighter.`,
      pl: `Zosia dostała złą ocenę i schowała kartkę pod łóżko. Mówiła sobie, że żadnego sprawdzianu nie było. Potem pokazała ją mamie i ułożyły plan wspólnej nauki. Zrobiło jej się lżej.`,
    },
    ask: {
      en: `Is there something I am avoiding, and who could help me look at it?`,
      pl: `Czy jest coś, czego unikam, i kto mógłby mi pomóc na to spojrzeć?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba's tooth has hurt for three days. He says "It does not hurt" and refuses to go to the dentist, because he is scared.`,
          pl: `Kubie boli ząb od trzech dni. Mówi: „Nie boli" i nie chce iść do dentysty, bo się boi.`,
        },
        why: {
          en: `The truth is scary, so Kuba pretends it is not there. Saying "I am scared" is the first step to getting help.`,
          pl: `Prawda jest straszna, więc Kuba udaje, że jej nie ma. Powiedzenie „boję się" to pierwszy krok do pomocy.`,
        },
      },
      {
        text: {
          en: `The smoke alarm has chirped for a week because its battery is low. Everyone says "It is nothing, it will stop" and nobody gets a ladder.`,
          pl: `Czujnik dymu piszczy od tygodnia, bo ma słabą baterię. Wszyscy mówią: „To nic, przestanie" i nikt nie przynosi drabiny.`,
        },
        why: {
          en: `Fixing it is a bother, so the family looks away. Looking at it and doing one small step solves it.`,
          pl: `Naprawa to kłopot, więc rodzina odwraca wzrok. Spojrzenie na problem i jeden mały krok go rozwiązuje.`,
        },
      },
    ],
    mission: {
      en: `Each person writes on paper one small thing they have been avoiding. Nobody has to read it out. Pick one and do the first step this week.`,
      pl: `Każdy zapisuje na kartce jedną małą rzecz, której unika. Nikt nie musi jej czytać na głos. Wybierzcie jedną i zróbcie pierwszy krok w tym tygodniu.`,
    },
    confusableWith: ['commitment-consistency', 'confirmation-bias', 'first-conclusion-bias'],
  },
  {
    id: 'availability-heuristic',
    category: 'human',
    emoji: '📺',
    level: 2,
    name: { en: 'Availability heuristic', pl: 'Heurystyka dostępności' },
    hook: { en: `What comes to mind fast seems common.`, pl: `Co szybko przychodzi do głowy, wydaje się częste.` },
    explain: {
      en: `The brain guesses how often something happens by how easily it remembers an example. Loud, scary or new things stick in memory, so they feel common.`,
      pl: `Mózg zgaduje, jak często coś się zdarza, po tym, jak łatwo przypomina sobie przykład. Głośne, straszne lub nowe rzeczy zostają w pamięci, więc wydają się częste.`,
    },
    example: {
      en: `Antek's friend got bitten by a dog. Now Antek says all dogs bite. When he thinks hard, he can name ten friendly dogs, but their stories were quiet.`,
      pl: `Kolegę Antka ugryzł pies. Teraz Antek mówi, że wszystkie psy gryzą. Gdy dobrze pomyśli, wymieni dziesięć miłych psów, ale ich historie były ciche.`,
    },
    ask: {
      en: `Do I remember this because it happens a lot, or because it was loud?`,
      pl: `Czy pamiętam to, bo zdarza się często, czy dlatego, że było głośne?`,
    },
    scenarios: [
      {
        text: {
          en: `Everybody in the car says this summer is the rainiest ever, because last week's storm was huge. The weather diary shows only 6 rainy days.`,
          pl: `Wszyscy w samochodzie mówią, że to najbardziej deszczowe lato w historii, bo zeszłotygodniowa burza była ogromna. W dzienniczku pogody są tylko 6 deszczowych dni.`,
        },
        why: {
          en: `The storm is easy to remember, so it makes rain feel common. The diary shows how often it really rained.`,
          pl: `Burzę łatwo zapamiętać, więc deszcz wydaje się częsty. Dzienniczek pokazuje, jak często naprawdę padało.`,
        },
      },
      {
        text: {
          en: `After watching a scary video of a bumpy plane landing, Ola says flying is the most dangerous way to travel. She forgets the millions of calm flights.`,
          pl: `Po obejrzeniu strasznego filmiku o twardym lądowaniu samolotu Ola mówi, że latanie jest najniebezpieczniejsze. Zapomina o milionach spokojnych lotów.`,
        },
        why: {
          en: `One vivid picture is easy to remember. Calm flights leave no picture, so they feel rare.`,
          pl: `Jeden żywy obraz łatwo zapamiętać. Spokojne loty nie zostawiają obrazu, więc wydają się rzadkie.`,
        },
      },
    ],
    mission: {
      en: `Put a tally on the fridge for 5 days: one mark for every laugh and one for every quarrel. Before you start, guess which will win. Then count.`,
      pl: `Przez 5 dni rysujcie kreski na lodówce: jedna za każdy śmiech i jedna za każdą kłótnię. Najpierw zgadnijcie, co wygra. Potem policzcie.`,
    },
    confusableWith: ['small-samples', 'survivorship-bias', 'narrative-instinct'],
  },
  {
    id: 'representativeness-heuristic',
    category: 'human',
    emoji: '🎭',
    level: 2,
    name: { en: 'Representativeness heuristic', pl: 'Heurystyka reprezentatywności' },
    hook: { en: `Judging by looks, not by how often.`, pl: `Ocenianie po wyglądzie, a nie po częstości.` },
    explain: {
      en: `We guess what someone is by how much they look like a type. We forget the base rate: how many of each kind really exist. Stereotypes grow from this.`,
      pl: `Zgadujemy, kim ktoś jest, po tym, jak bardzo przypomina jakiś typ. Zapominamy o tym, ilu jest ludzi każdego rodzaju. Stąd biorą się stereotypy.`,
    },
    example: {
      en: `Zosia meets a quiet girl with glasses and guesses she is a bookworm. But in the class, 20 kids love sport and only 2 are bookworms. Many sporty kids wear glasses too.`,
      pl: `Zosia poznaje cichą dziewczynkę w okularach i zgaduje, że to mól książkowy. Ale w klasie 20 dzieci kocha sport, a tylko 2 to mole książkowe. Wielu sportowców też nosi okulary.`,
    },
    ask: {
      en: `How many of this kind are there really, and does this person only look like one?`,
      pl: `Ilu jest naprawdę takich ludzi i czy ta osoba tylko wygląda jak jeden z nich?`,
    },
    scenarios: [
      {
        text: {
          en: `A new boy is big and strong, so Antek is sure he is a bully. But in a school of 300 children, only a handful are bullies.`,
          pl: `Nowy chłopak jest duży i silny, więc Antek jest pewien, że to łobuz. Ale w szkole z 300 dziećmi łobuzów jest tylko garstka.`,
        },
        why: {
          en: `He looks like a bully, but bullies are rare. Looking like a type is weak proof when the type is rare.`,
          pl: `Wygląda jak łobuz, ale łobuzów jest mało. Podobieństwo do typu to słaby dowód, gdy typ jest rzadki.`,
        },
      },
      {
        text: {
          en: `Kuba says a boy in the cooking club cannot be good at football, because "cooks do not play sport". The boy is the best striker in his team.`,
          pl: `Kuba mówi, że chłopak z kółka kulinarnego nie może być dobry w piłce, bo „kucharze nie grają w sport". Ten chłopak jest najlepszym napastnikiem w drużynie.`,
        },
        why: {
          en: `Kuba judged by a picture in his head of what a cook is like. One person can be many things at once.`,
          pl: `Kuba ocenił po obrazku w głowie, jacy są kucharze. Jedna osoba może być wieloma rzeczami naraz.`,
        },
      },
    ],
    mission: {
      en: `This week, catch one thought like "he looks like a ..." and find one fact that does not fit it. Share it at dinner.`,
      pl: `W tym tygodniu złapcie jedną myśl typu „on wygląda jak ..." i znajdźcie jeden fakt, który do niej nie pasuje. Opowiedzcie o tym przy kolacji.`,
    },
    confusableWith: ['small-samples', 'availability-heuristic', 'fundamental-attribution-error'],
  },
  {
    id: 'social-proof',
    category: 'human',
    emoji: '🐑',
    level: 1,
    name: { en: 'Social proof', pl: 'Społeczny dowód słuszności' },
    hook: { en: `If everyone does it, it must be right.`, pl: `Skoro wszyscy to robią, to musi być dobre.` },
    explain: {
      en: `We copy what many people do, because we think they know something. Sometimes they do. Sometimes everyone is just copying everyone else.`,
      pl: `Naśladujemy to, co robi wielu ludzi, bo myślimy, że coś wiedzą. Czasem tak jest. Czasem wszyscy po prostu kopiują się nawzajem.`,
    },
    example: {
      en: `Zosia sees a long queue at a stall and joins it, wondering what is for sale. Others join behind her. It turns out to be plain buns.`,
      pl: `Zosia widzi długą kolejkę przy straganie i staje w niej, ciekawa, co sprzedają. Za nią ustawiają się kolejni. Okazuje się, że to zwykłe bułki.`,
    },
    ask: {
      en: `Do they know something I do not, or are they just copying each other?`,
      pl: `Czy oni wiedzą coś, czego ja nie wiem, czy po prostu się kopiują?`,
    },
    scenarios: [
      {
        text: {
          en: `Two pizzerias stand side by side. One is empty and the other is full of families. Kuba's dad picks the full one.`,
          pl: `Obok siebie stoją dwie pizzerie. Jedna jest pusta, a druga pełna rodzin. Tata Kuby wybiera tę pełną.`,
        },
        why: {
          en: `The crowd is a clue that the food is good. Many people choosing it is a kind of proof.`,
          pl: `Tłum to wskazówka, że jedzenie jest dobre. Wybór wielu ludzi jest rodzajem dowodu.`,
        },
      },
      {
        text: {
          en: `Suddenly everyone in Ola's class wears the same bracelet. Ola did not like it before, but now she begs her mum for one.`,
          pl: `Nagle wszyscy w klasie Oli noszą taką samą bransoletkę. Ola wcześniej jej nie lubiła, ale teraz prosi mamę o taką samą.`,
        },
        why: {
          en: `Ola's taste changed only because everyone else has it. Many copies do not mean it is good.`,
          pl: `Gust Oli zmienił się tylko dlatego, że wszyscy to mają. Wiele kopii nie znaczy, że to dobre.`,
        },
      },
    ],
    mission: {
      en: `Each person says one thing they like only because friends like it, and one thing they like all by themselves.`,
      pl: `Każdy mówi jedną rzecz, którą lubi tylko dlatego, że lubią ją koledzy, i jedną, którą lubi całkiem sam.`,
    },
    confusableWith: ['liking-disliking', 'bubbles', 'critical-mass'],
  },
  {
    id: 'narrative-instinct',
    category: 'human',
    emoji: '📖',
    level: 2,
    name: { en: 'Narrative instinct', pl: 'Instynkt opowieści' },
    hook: { en: `The brain loves a story, even a made-up one.`, pl: `Mózg kocha opowieści, nawet zmyślone.` },
    explain: {
      en: `We turn facts into stories with a cause and an ending. This helps us remember. But we may invent reasons that are not there, just to make the story fit.`,
      pl: `Fakty zamieniamy w opowieści z przyczyną i zakończeniem. To pomaga zapamiętać. Ale możemy wymyślić powody, których nie ma, byle opowieść się zgadzała.`,
    },
    example: {
      en: `Zosia's team lost. She says: we lost because Ola wore red socks. A story about socks feels better than "we were just unlucky".`,
      pl: `Drużyna Zosi przegrała. Zosia mówi: przegrałyśmy, bo Ola miała czerwone skarpetki. Opowieść o skarpetkach jest przyjemniejsza niż „miałyśmy pecha".`,
    },
    ask: {
      en: `Is this really the reason, or just a good story I told myself?`,
      pl: `Czy to naprawdę powód, czy tylko dobra opowieść, którą sobie wymyśliłem?`,
    },
    scenarios: [
      {
        text: {
          en: `Antek's goldfish died the day after he quarrelled with his sister. He is sure the quarrel caused it, though the fish was very old.`,
          pl: `Złota rybka Antka zdechła dzień po jego kłótni z siostrą. Antek jest pewien, że kłótnia była przyczyną, choć rybka była bardzo stara.`,
        },
        why: {
          en: `Two things happened one after another, so his brain made a story that links them. The link may not be real.`,
          pl: `Dwie rzeczy zdarzyły się jedna po drugiej, więc mózg stworzył opowieść, która je łączy. To połączenie może nie być prawdziwe.`,
        },
      },
      {
        text: {
          en: `Ola's class lost the quiz. Each child tells a different tale of why: a loud room, a mean question, a sneeze. Nobody checked.`,
          pl: `Klasa Oli przegrała quiz. Każde dziecko opowiada inną historię, dlaczego: hałas, podchwytliwe pytanie, kichnięcie. Nikt tego nie sprawdził.`,
        },
        why: {
          en: `Everybody wants a neat story with a cause. Without checking, a good story is only a guess.`,
          pl: `Każdy chce zgrabnej opowieści z przyczyną. Bez sprawdzenia dobra opowieść to tylko przypuszczenie.`,
        },
      },
    ],
    mission: {
      en: `Each person tells why something happened today as a short story. Then the others give 2 other possible reasons.`,
      pl: `Każdy opowiada krótko, dlaczego coś stało się dziś. Potem inni podają 2 inne możliwe powody.`,
    },
    confusableWith: ['first-conclusion-bias', 'hindsight-bias', 'plot'],
  },
  {
    id: 'curiosity-instinct',
    category: 'human',
    emoji: '🔍',
    level: 1,
    name: { en: 'Curiosity instinct', pl: 'Instynkt ciekawości' },
    hook: { en: `We itch to find out what is hidden or new.`, pl: `Świerzbi nas, żeby poznać to, co ukryte lub nowe.` },
    explain: {
      en: `People feel a pull to learn what is new or hidden. It is how we learn. But it can also pull us away from what matters now, so we choose when to follow it.`,
      pl: `Ludzi ciągnie do tego, co nowe lub ukryte. Dzięki temu się uczymy. Ale może też odciągać od tego, co ważne teraz, więc wybieramy, kiedy za nią iść.`,
    },
    example: {
      en: `Zosia does her homework when a box on the shelf rattles. Now she can only think: what is inside? She decides to finish the page first, then look.`,
      pl: `Zosia odrabia lekcje, gdy na półce zagrzechotało pudełko. Teraz myśli tylko: co jest w środku? Postanawia skończyć stronę, a dopiero potem zajrzeć.`,
    },
    ask: {
      en: `What do I want to find out, and is now the right time?`,
      pl: `Czego chcę się dowiedzieć i czy to dobry moment?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba finds a closed door with a sign "Do not open". He thinks about it all day, even though he was told nothing scary is behind it.`,
          pl: `Kuba widzi zamknięte drzwi z napisem „Nie otwierać". Myśli o nich cały dzień, choć wie, że nie ma tam nic strasznego.`,
        },
        why: {
          en: `A hidden thing pulls our attention more than an open one. The wish to know is strong.`,
          pl: `Ukryta rzecz przyciąga uwagę bardziej niż otwarta. Chęć poznania jest silna.`,
        },
      },
      {
        text: {
          en: `Antek takes apart an old radio to see what is inside. He finds a tiny speaker and learns how sound comes out.`,
          pl: `Antek rozkręca stare radio, żeby zobaczyć, co jest w środku. Znajduje malutki głośnik i uczy się, jak powstaje dźwięk.`,
        },
        why: {
          en: `The urge to see inside led him to learn something new on his own.`,
          pl: `Chęć zajrzenia do środka sprawiła, że sam nauczył się czegoś nowego.`,
        },
      },
    ],
    mission: {
      en: `Start a question jar. Everyone drops in one question a day. On Sunday, pick one and find the answer together.`,
      pl: `Załóżcie słoik na pytania. Każdy wrzuca jedno pytanie dziennie. W niedzielę wylosujcie jedno i razem poszukajcie odpowiedzi.`,
    },
    confusableWith: ['do-something-tendency', 'narrative-instinct', 'first-principles'],
  },
  {
    id: 'language-instinct',
    category: 'human',
    emoji: '🗣️',
    level: 2,
    name: { en: 'Language instinct', pl: 'Instynkt językowy' },
    hook: { en: `Children learn to talk without lessons.`, pl: `Dzieci uczą się mówić bez lekcji.` },
    explain: {
      en: `Humans are born ready to learn language. Little children pick up words and rules just by listening. Words also shape how we think, so we choose them with care.`,
      pl: `Ludzie rodzą się gotowi do nauki języka. Małe dzieci łapią słowa i zasady, po prostu słuchając. Słowa kształtują też nasze myślenie, więc wybieramy je uważnie.`,
    },
    example: {
      en: `Little Zosia, aged 3, says "I goed to the park". Nobody taught her to add "ed". Her brain found the rule alone, and used it too widely.`,
      pl: `Trzyletnia Zosia mówi: „Pies poszeł do domu". Nikt jej nie uczył, że kończy się na „-ł". Jej mózg sam znalazł regułę i zastosował ją zbyt szeroko.`,
    },
    ask: {
      en: `How do the words I choose change what people, and I, think?`,
      pl: `Jak słowa, które wybieram, zmieniają to, co myślą ludzie i ja?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba's family moves abroad. Within six months he chats with new friends in their language, though he never opened a grammar book.`,
          pl: `Rodzina Kuby przeprowadza się za granicę. Po pół roku Kuba rozmawia z nowymi kolegami w ich języku, choć nigdy nie otworzył podręcznika gramatyki.`,
        },
        why: {
          en: `Kids are built to pick up speech just by hearing and using it. No lessons are needed.`,
          pl: `Dzieci są stworzone do łapania mowy przez słuchanie i używanie. Lekcje nie są potrzebne.`,
        },
      },
      {
        text: {
          en: `A toddler cousin says "two mouses". Nobody ever said that to her. She copied the rule she found for "two cats".`,
          pl: `Mała kuzynka mówi „dwa piesy". Nikt nigdy tak do niej nie mówił. Zastosowała regułę, którą sama znalazła, gdy słuchała dorosłych.`,
        },
        why: {
          en: `Her brain made a rule on its own. Mistakes like this show the instinct at work.`,
          pl: `Jej mózg sam stworzył regułę. Takie błędy pokazują, jak działa ten instynkt.`,
        },
      },
    ],
    mission: {
      en: `Invent a family word for a feeling or thing that has no word yet. Use it all week and see if it sticks.`,
      pl: `Wymyślcie rodzinne słowo na uczucie lub rzecz, która nie ma jeszcze nazwy. Używajcie go przez tydzień i zobaczcie, czy się przyjmie.`,
    },
    confusableWith: ['narrative-instinct', 'framing', 'representation'],
  },
  {
    id: 'first-conclusion-bias',
    category: 'human',
    emoji: '🏁',
    level: 1,
    name: { en: 'First-conclusion bias', pl: 'Błąd pierwszego wniosku' },
    hook: { en: `The first idea sticks, even when it is wrong.`, pl: `Pierwszy pomysł się trzyma, nawet gdy jest zły.` },
    explain: {
      en: `The brain makes up its mind fast and then stops thinking. Later facts must fight the first idea. A good habit is to find a second explanation before you decide.`,
      pl: `Mózg szybko się decyduje, a potem przestaje myśleć. Późniejsze fakty muszą walczyć z pierwszym pomysłem. Dobry zwyczaj to znaleźć drugie wyjaśnienie, zanim się zdecydujesz.`,
    },
    example: {
      en: `The cookie jar is empty. Mum says: Kuba ate them! Then she sees crumbs by the dog's bed. She had decided before she looked around.`,
      pl: `Słoik z ciastkami jest pusty. Mama mówi: Kuba je zjadł! Potem widzi okruszki przy legowisku psa. Zdecydowała, zanim się rozejrzała.`,
    },
    ask: {
      en: `What else could explain this? Can I name two other reasons?`,
      pl: `Co jeszcze mogłoby to wyjaśnić? Czy umiem podać dwa inne powody?`,
    },
    scenarios: [
      {
        text: {
          en: `Zosia's phone is missing. She is sure her sister took it, so she does not look anywhere else. It was in her school bag.`,
          pl: `Telefon Zosi zniknął. Jest pewna, że wzięła go siostra, więc nigdzie indziej nie szuka. Leżał w plecaku.`,
        },
        why: {
          en: `Zosia stopped at the first idea and never tested another one.`,
          pl: `Zosia zatrzymała się na pierwszym pomyśle i nie sprawdziła innego.`,
        },
      },
      {
        text: {
          en: `On day one, the new teacher frowns at Antek. He decides she is mean. Months later she is kind to everyone, but he still thinks of her as strict and cold.`,
          pl: `Pierwszego dnia nowa nauczycielka marszczy brwi na Antka. Postanawia, że jest niemiła. Miesiące później jest miła dla wszystkich, a on wciąż uważa ją za surową i zimną.`,
        },
        why: {
          en: `His early verdict froze. He stopped looking, so the new facts hardly changed it.`,
          pl: `Jego pierwszy wyrok się zamroził. Przestał patrzeć, więc nowe fakty prawie go nie zmieniły.`,
        },
      },
    ],
    mission: {
      en: `Three reasons rule: when something puzzling happens this week, like a missing sock, name 3 possible reasons before you blame anyone.`,
      pl: `Zasada trzech powodów: gdy w tym tygodniu zdarzy się coś zagadkowego, na przykład zginie skarpetka, podajcie 3 możliwe powody, zanim kogoś obwinicie.`,
    },
    confusableWith: ['confirmation-bias', 'narrative-instinct', 'hanlons-razor', 'occams-razor'],
  },
  {
    id: 'small-samples',
    category: 'human',
    emoji: '🪙',
    level: 2,
    name: { en: 'Small samples', pl: 'Mała liczba przypadków' },
    hook: { en: `A few cases do not show what is usual.`, pl: `Kilka przypadków nie pokazuje, co jest zwykłe.` },
    explain: {
      en: `When we look at only a few cases, a lucky or odd result can fool us. Then we say "always" or "never". More cases show what is really usual.`,
      pl: `Gdy patrzymy tylko na kilka przypadków, szczęśliwy lub dziwny wynik może nas oszukać. Wtedy mówimy „zawsze" albo „nigdy". Więcej przypadków pokazuje, co jest naprawdę zwykłe.`,
    },
    example: {
      en: `Kuba flips a coin 3 times and gets heads 3 times. He says: this coin only gives heads. After 50 flips he has 26 heads and 24 tails.`,
      pl: `Kuba rzuca monetą 3 razy i 3 razy wypada orzeł. Mówi: ta moneta daje tylko orły. Po 50 rzutach ma 26 orłów i 24 reszki.`,
    },
    ask: {
      en: `How many cases did I see, and could this just be luck?`,
      pl: `Ile przypadków widziałem i czy to może być tylko szczęście?`,
    },
    scenarios: [
      {
        text: {
          en: `Ola tried the new bakery once and her bun was dry. She tells everyone: all their buns are dry. She only ate one.`,
          pl: `Ola raz spróbowała bułki z nowej piekarni i była sucha. Mówi wszystkim: wszystkie ich bułki są suche. Zjadła tylko jedną.`,
        },
        why: {
          en: `One bun is too few to judge a whole bakery. It might have been a bad day.`,
          pl: `Jedna bułka to za mało, by ocenić całą piekarnię. Mógł być zły dzień.`,
        },
      },
      {
        text: {
          en: `Antek scores 3 goals in his first match and announces he is the best striker in town. Next week he scores none.`,
          pl: `Antek strzela 3 gole w pierwszym meczu i ogłasza, że jest najlepszym napastnikiem w mieście. W następnym tygodniu nie strzela żadnego.`,
        },
        why: {
          en: `One match is a tiny sample. Many matches would show his real skill.`,
          pl: `Jeden mecz to maleńka próbka. Wiele meczów pokazałoby jego prawdziwe umiejętności.`,
        },
      },
    ],
    mission: {
      en: `Roll a die 12 times and count each number. Then roll it 60 times and count again. Which count looks more even?`,
      pl: `Rzućcie kostką 12 razy i policzcie każdą liczbę. Potem rzućcie 60 razy i policzcie jeszcze raz. Który wynik wygląda bardziej równo?`,
    },
    confusableWith: ['sampling', 'availability-heuristic', 'regression-to-mean', 'randomness', 'representativeness-heuristic'],
  },
  {
    id: 'relative-satisfaction',
    category: 'human',
    emoji: '⚖️',
    level: 1,
    name: { en: 'Relative satisfaction', pl: 'Zadowolenie przez porównanie' },
    hook: { en: `Happy or sad depends on who you compare with.`, pl: `Radość lub smutek zależy od tego, z kim się porównujesz.` },
    explain: {
      en: `We rarely feel how good something is by itself. We compare it with other people, or with how it was before. The same thing can feel great or awful.`,
      pl: `Rzadko czujemy, jak dobra jest sama rzecz. Porównujemy ją z innymi ludźmi albo z tym, co było wcześniej. Ta sama rzecz może być wspaniała albo okropna.`,
    },
    example: {
      en: `Zosia gets a 4 in maths and is pleased. Then a friend says she got a 5, and now the 4 feels bad. The mark did not change at all.`,
      pl: `Zosia dostaje 4 z matematyki i jest zadowolona. Potem koleżanka mówi, że dostała 5, i teraz czwórka jest do niczego. Ocena wcale się nie zmieniła.`,
    },
    ask: {
      en: `Am I upset about what I have, or only about what others have?`,
      pl: `Czy martwię się tym, co mam, czy tylko tym, co mają inni?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba loved his bike until a friend came with a bike with 21 gears. Now Kuba's bike feels slow and boring, though it rides just the same.`,
          pl: `Kuba uwielbiał swój rower, aż kolega przyjechał na rowerze z 21 przerzutkami. Teraz rower Kuby wydaje się wolny i nudny, choć jeździ tak samo.`,
        },
        why: {
          en: `Nothing changed in the bike. Only the comparison changed how happy Kuba feels.`,
          pl: `W rowerze nic się nie zmieniło. Tylko porównanie zmieniło to, jak szczęśliwy jest Kuba.`,
        },
      },
      {
        text: {
          en: `After a week of cold rain, a grey 15-degree day feels warm and lovely. In July the same temperature would feel chilly.`,
          pl: `Po tygodniu zimnego deszczu szary dzień z 15 stopniami wydaje się ciepły i miły. W lipcu ta sama temperatura byłaby chłodna.`,
        },
        why: {
          en: `We feel the day compared with the days before, not as a number on its own.`,
          pl: `Czujemy ten dzień w porównaniu z poprzednimi, a nie jako samą liczbę.`,
        },
      },
    ],
    mission: {
      en: `At dinner, each person names one thing that is better now than a year ago. Compare with your own past, not with others.`,
      pl: `Przy kolacji każdy mówi jedną rzecz, która jest teraz lepsza niż rok temu. Porównujcie się ze sobą z przeszłości, a nie z innymi.`,
    },
    confusableWith: ['envy-jealousy', 'relativity', 'contrast', 'fairness'],
  },
  {
    id: 'commitment-consistency',
    category: 'human',
    emoji: '🔒',
    level: 2,
    name: { en: 'Commitment and consistency', pl: 'Zaangażowanie i konsekwencja' },
    hook: { en: `Once we say it, we want to stick to it.`, pl: `Gdy raz coś powiemy, chcemy się tego trzymać.` },
    explain: {
      en: `After we say yes or choose a side, we want to act the same way. It feels good to be consistent, even when the facts change. It takes courage to change your mind.`,
      pl: `Gdy powiemy tak albo wybierzemy stronę, chcemy działać tak samo. Spójność jest przyjemna, nawet gdy fakty się zmieniają. Zmiana zdania wymaga odwagi.`,
    },
    example: {
      en: `Zosia said loudly that she hates broccoli. Today Mum's broccoli smells delicious, but Zosia says "Yuck!" again, because she said it before.`,
      pl: `Zosia głośno oświadczyła, że nienawidzi brokułów. Dziś brokuły mamy pachną pysznie, ale Zosia znów mówi „Fuj!", bo już raz tak powiedziała.`,
    },
    ask: {
      en: `If I had not said that before, what would I choose now?`,
      pl: `Gdybym wcześniej tego nie powiedział, co wybrałbym teraz?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba wrote on a class poster: "I will never eat sushi". At a party he tastes it and likes it, but he pretends he does not.`,
          pl: `Kuba napisał na klasowym plakacie: „Nigdy nie zjem sushi". Na przyjęciu próbuje i mu smakuje, ale udaje, że nie.`,
        },
        why: {
          en: `He wants to match what he said in public, even though his own taste says otherwise.`,
          pl: `Chce pasować do tego, co powiedział publicznie, choć jego własny smak mówi coś innego.`,
        },
      },
      {
        text: {
          en: `Antek told everyone he would join the football club every week. Now he is bored, but he keeps going so he does not break his word.`,
          pl: `Antek powiedział wszystkim, że będzie chodził na treningi co tydzień. Teraz się nudzi, ale chodzi dalej, żeby nie złamać słowa.`,
        },
        why: {
          en: `Staying consistent with his promise feels more important than asking whether he still wants it.`,
          pl: `Zgodność z obietnicą wydaje się ważniejsza niż pytanie, czy nadal tego chce.`,
        },
      },
    ],
    mission: {
      en: `Start a "changed my mind" prize. This week, whoever says "I changed my mind because ..." gets a clap or a sticker.`,
      pl: `Wprowadźcie nagrodę „zmieniłem zdanie". W tym tygodniu każdy, kto powie „zmieniłem zdanie, bo ...", dostaje brawa albo naklejkę.`,
    },
    confusableWith: ['denial', 'first-conclusion-bias', 'confirmation-bias'],
  },
  {
    id: 'hindsight-bias',
    category: 'human',
    emoji: '🔮',
    level: 2,
    name: { en: 'Hindsight bias', pl: 'Mądrość po szkodzie' },
    hook: { en: `After it happened, we think we knew.`, pl: `Gdy już się stało, myślimy, że to wiedzieliśmy.` },
    explain: {
      en: `Once we know the result, it feels like it was obvious all along. But before, we did not know. That makes us judge mistakes too hard and learn the wrong lessons.`,
      pl: `Gdy znamy wynik, wydaje się, że od początku było to oczywiste. Ale wcześniej nie wiedzieliśmy. Przez to oceniamy błędy zbyt surowo i wyciągamy złe wnioski.`,
    },
    example: {
      en: `Kuba's team lost on penalties. Dad says: I knew it! But before the match he said: we will win.`,
      pl: `Drużyna Kuby przegrała w rzutach karnych. Tata mówi: wiedziałem! Ale przed meczem mówił: wygramy.`,
    },
    ask: {
      en: `What did I really know before it happened? Did I write it down?`,
      pl: `Co naprawdę wiedziałem, zanim to się stało? Czy to zapisałem?`,
    },
    scenarios: [
      {
        text: {
          en: `The picnic is rained out. Ola's uncle says: "Of course, the clouds were everywhere!" But this morning he said it would be sunny.`,
          pl: `Piknik zepsuł deszcz. Wujek Oli mówi: „Oczywiście, wszędzie były chmury!". A dziś rano mówił, że będzie słońce.`,
        },
        why: {
          en: `After the rain, it feels like he knew. Before the rain, he did not.`,
          pl: `Po deszczu wydaje się, że wiedział. Przed deszczem nie wiedział.`,
        },
      },
      {
        text: {
          en: `After the film ends, Antek says: "I knew the guide was the villain!" During the film he guessed three other people.`,
          pl: `Po końcu filmu Antek mówi: „Wiedziałem, że przewodnik jest złoczyńcą!". W czasie filmu typował trzy inne osoby.`,
        },
        why: {
          en: `Now the answer is known, so Antek's memory rewrites what he thought before.`,
          pl: `Teraz odpowiedź jest znana, więc pamięć Antka przepisuje to, co myślał wcześniej.`,
        },
      },
    ],
    mission: {
      en: `Prediction jar: everyone writes a guess for the weekend (weather, a match score) on paper. Open them on Sunday and see who really knew.`,
      pl: `Słoik przewidywań: każdy zapisuje na kartce typ na weekend (pogoda, wynik meczu). W niedzielę otwórzcie je i zobaczcie, kto naprawdę wiedział.`,
    },
    confusableWith: ['narrative-instinct', 'confirmation-bias', 'probabilistic-thinking'],
  },
  {
    id: 'fairness',
    category: 'human',
    emoji: '🍰',
    level: 1,
    name: { en: 'Fairness', pl: 'Poczucie sprawiedliwości' },
    hook: { en: `People hate it when things are not fair.`, pl: `Ludzie nie znoszą, gdy coś jest niesprawiedliwe.` },
    explain: {
      en: `Humans care a lot about fair shares and fair rules. We will even give up a prize to stop someone from cheating. Unfair deals make people angry, even good ones.`,
      pl: `Ludzie bardzo dbają o sprawiedliwy podział i uczciwe zasady. Gotowi jesteśmy stracić nagrodę, byle ktoś nie oszukiwał. Niesprawiedliwe układy złoszczą, nawet gdy coś na nich zyskujemy.`,
    },
    example: {
      en: `Ola gets 2 sweets for tidying up, but Kuba gets 1 for the same work. Kuba refuses to tidy any more, even though one sweet is nice.`,
      pl: `Ola dostaje 2 cukierki za sprzątanie, a Kuba 1 za taką samą pracę. Kuba nie chce już sprzątać, choć jeden cukierek jest miły.`,
    },
    ask: {
      en: `Would everyone see this as fair, and which rule is fair to all?`,
      pl: `Czy wszyscy uznaliby to za sprawiedliwe i jaka zasada jest uczciwa dla wszystkich?`,
    },
    scenarios: [
      {
        text: {
          en: `Antek has 10 stickers. He offers Zosia 1 and keeps 9. She says "Then nobody gets any" and gives it back.`,
          pl: `Antek ma 10 naklejek. Daje Zosi 1, a 9 zatrzymuje. Zosia mówi: „To nikt nie dostanie" i oddaje swoją.`,
        },
        why: {
          en: `One sticker is better than none, yet Zosia refuses. People will pay to stop a split that feels unfair.`,
          pl: `Jedna naklejka jest lepsza niż żadna, a Zosia odmawia. Ludzie gotowi są zapłacić, by zatrzymać podział, który wydaje się niesprawiedliwy.`,
        },
      },
      {
        text: {
          en: `Two sisters share one cake. One cuts it and the other picks her piece first. The cutter makes both pieces exactly equal.`,
          pl: `Dwie siostry dzielą jedno ciasto. Jedna kroi, a druga pierwsza wybiera kawałek. Ta, która kroi, robi oba kawałki dokładnie równe.`,
        },
        why: {
          en: `This rule is fair to both, so nobody can complain. A fair rule beats an argument.`,
          pl: `Ta zasada jest uczciwa dla obu, więc nikt nie może narzekać. Sprawiedliwa zasada jest lepsza niż kłótnia.`,
        },
      },
    ],
    mission: {
      en: `Try "cut and choose" with a cake, a pizza or a bag of crisps: one splits, the other picks first. Then talk about why it works.`,
      pl: `Wypróbujcie „kroi jeden, wybiera drugi" z ciastem, pizzą albo paczką chipsów. Potem porozmawiajcie, dlaczego to działa.`,
    },
    confusableWith: ['reciprocity', 'relative-satisfaction', 'envy-jealousy', 'cooperation'],
  },
  {
    id: 'fundamental-attribution-error',
    category: 'human',
    emoji: '🧐',
    level: 2,
    name: { en: 'Fundamental attribution error', pl: 'Podstawowy błąd atrybucji' },
    hook: { en: `We blame the person, not the situation.`, pl: `Winimy człowieka, a nie sytuację.` },
    explain: {
      en: `When others mess up, we think: that is how they are. When we mess up, we think: it was a hard day. We forget what was going on around them.`,
      pl: `Gdy inni coś zepsują, myślimy: taki już jest. Gdy my zepsujemy, myślimy: to był trudny dzień. Zapominamy, co działo się wokół nich.`,
    },
    example: {
      en: `Kuba is late. Ola says: he is lazy. Next day Ola is late because the bus got stuck, and says: it was not my fault.`,
      pl: `Kuba się spóźnia. Ola mówi: jest leniwy. Następnego dnia Ola się spóźnia, bo autobus utknął, i mówi: to nie moja wina.`,
    },
    ask: {
      en: `What in the situation could explain this, before I judge the person?`,
      pl: `Co w sytuacji mogłoby to wyjaśnić, zanim ocenię człowieka?`,
    },
    scenarios: [
      {
        text: {
          en: `A waiter is rude to Zosia's family. Zosia says: he is a mean man. Later they learn he has worked 12 hours without a break.`,
          pl: `Kelner jest niegrzeczny wobec rodziny Zosi. Zosia mówi: to złośliwy człowiek. Później dowiadują się, że pracował 12 godzin bez przerwy.`,
        },
        why: {
          en: `She blamed his character. The situation (a very long day) explained it better.`,
          pl: `Zwaliła winę na jego charakter. Sytuacja (bardzo długi dzień) lepiej to tłumaczyła.`,
        },
      },
      {
        text: {
          en: `A classmate shoves Antek in the corridor. Antek thinks: he is a bully. In fact someone had pushed the classmate from behind.`,
          pl: `Kolega z klasy popycha Antka na korytarzu. Antek myśli: to łobuz. Naprawdę ktoś popchnął tego kolegę od tyłu.`,
        },
        why: {
          en: `Antek saw the push, not the reason behind it. The cause was the crowd, not the boy.`,
          pl: `Antek zobaczył popchnięcie, ale nie jego przyczynę. Winny był tłok, a nie chłopak.`,
        },
      },
    ],
    mission: {
      en: `When someone annoys you this week, give 3 reasons from the situation first, like tired, hungry or in a rush. Then decide.`,
      pl: `Gdy ktoś w tym tygodniu cię zdenerwuje, najpierw podaj 3 powody z sytuacji, na przykład zmęczony, głodny albo w pośpiechu. Potem oceń.`,
    },
    confusableWith: ['hanlons-razor', 'liking-disliking', 'first-conclusion-bias'],
  },
  {
    id: 'stress',
    category: 'human',
    emoji: '😰',
    level: 2,
    name: { en: 'Stress', pl: 'Stres' },
    hook: { en: `Under pressure we all think worse.`, pl: `Pod presją wszyscy myślimy gorzej.` },
    explain: {
      en: `Stress readies the body to run or fight. Then it is harder to think clearly or be kind. Everyone has a breaking point, and it comes sooner when tired or hungry. Slow breaths help.`,
      pl: `Stres przygotowuje ciało do ucieczki lub walki. Wtedy trudniej jasno myśleć i być miłym. Każdy ma granicę wytrzymałości, a przy zmęczeniu lub głodzie przychodzi szybciej. Pomagają wolne oddechy.`,
    },
    example: {
      en: `Zosia is late, her shoe is lost, and she snaps at her brother. Later she says sorry. Next evening she packs her bag early, and the morning is calm.`,
      pl: `Zosia jest spóźniona, zgubiła but i warczy na brata. Potem przeprasza. Następnego wieczoru pakuje plecak wcześniej i poranek jest spokojny.`,
    },
    ask: {
      en: `Am I under pressure right now, and what small thing would calm me?`,
      pl: `Czy czuję teraz presję i co małego by mnie uspokoiło?`,
    },
    scenarios: [
      {
        text: {
          en: `Antek knew every answer at home. In the test, with the clock ticking, his mind went blank. After the test he remembered everything.`,
          pl: `Antek znał w domu wszystkie odpowiedzi. Na sprawdzianie, gdy tykał zegar, w głowie zrobiło mu się pusto. Po sprawdzianie wszystko sobie przypomniał.`,
        },
        why: {
          en: `Pressure made his brain work worse. A slow breath and a calmer start could help.`,
          pl: `Presja sprawiła, że mózg pracował gorzej. Wolny oddech i spokojniejszy początek mogą pomóc.`,
        },
      },
      {
        text: {
          en: `After a 6-hour car trip without snacks, everyone in the family snaps. A tiny thing, a dropped bag, makes Dad shout.`,
          pl: `Po 6 godzinach jazdy samochodem bez przekąsek wszyscy w rodzinie warczą. Drobiazg, upuszczona torba, sprawia, że tata krzyczy.`,
        },
        why: {
          en: `Tired and hungry people reach their breaking point fast. A snack, a rest and kind words fix more than blame.`,
          pl: `Zmęczeni i głodni ludzie szybko dochodzą do granicy. Przekąska, odpoczynek i miłe słowa pomagają bardziej niż obwinianie.`,
        },
      },
    ],
    mission: {
      en: `Make a family calm kit. Each person picks one thing that helps, like breathing, a hug or a walk, and writes it on the fridge. Use it once this week.`,
      pl: `Zróbcie rodzinny zestaw na uspokojenie. Każdy wybiera jedną rzecz, która pomaga, na przykład oddech, przytulenie albo spacer, i zapisuje ją na lodówce. Użyjcie jej raz w tym tygodniu.`,
    },
    confusableWith: ['fundamental-attribution-error', 'margin-of-safety', 'denial'],
  },
  {
    id: 'survivorship-bias',
    category: 'human',
    emoji: '🏆',
    level: 2,
    name: { en: 'Survivorship bias', pl: 'Efekt przetrwania' },
    hook: { en: `We see the winners and forget the rest.`, pl: `Widzimy zwycięzców i zapominamy o reszcie.` },
    explain: {
      en: `We hear about the ones who made it, not the many who did not. So success looks easier or more certain than it is. Always ask: who is missing from this story?`,
      pl: `Słyszymy o tych, którym się udało, a nie o wielu, którym nie. Dlatego sukces wygląda na łatwiejszy lub pewniejszy, niż jest. Zawsze pytaj: kogo brakuje w tej opowieści?`,
    },
    example: {
      en: `Kuba watches a video of a kid who got famous with his first video. Kuba thinks: I will do it too. Thousands of kids tried, but nobody shows their videos.`,
      pl: `Kuba ogląda film o dziecku, które zyskało sławę po pierwszym nagraniu. Kuba myśli: ja też tak zrobię. Tysiące dzieci próbowało, ale nikt nie pokazuje ich nagrań.`,
    },
    ask: {
      en: `Who tried this and failed, and why can I not see them?`,
      pl: `Kto próbował i mu się nie udało i dlaczego go nie widzę?`,
    },
    scenarios: [
      {
        text: {
          en: `Zosia looks at the old, beautiful houses in town and says: houses were built better long ago. The badly built ones fell down ages ago.`,
          pl: `Zosia patrzy na stare, piękne domy w mieście i mówi: dawniej budowało się lepiej. Źle zbudowane dawno się zawaliły.`,
        },
        why: {
          en: `Only the strong houses survived to be seen. The weak ones are missing from what she sees.`,
          pl: `Do dziś przetrwały tylko mocne domy. Słabych nie widać w tym, co Zosia obserwuje.`,
        },
      },
      {
        text: {
          en: `A gold-medal runner says: "I never gave up, so you can win too." Ola thinks never giving up means winning. Many who never gave up still lost.`,
          pl: `Złota medalistka mówi: „Nigdy się nie poddawałam, więc ty też możesz wygrać". Ola myśli, że brak poddawania się daje zwycięstwo. Wielu, którzy się nie poddawali, i tak przegrało.`,
        },
        why: {
          en: `We only hear from the winner. The ones who also never quit and lost have no microphone.`,
          pl: `Słyszymy tylko zwyciężczynię. Ci, którzy też się nie poddali i przegrali, nie mają mikrofonu.`,
        },
      },
    ],
    mission: {
      en: `Ask a grandparent why their old things still work. Then ask: where are the ones that broke? Discuss what we never see.`,
      pl: `Zapytajcie babcię lub dziadka, dlaczego ich stare rzeczy nadal działają. Potem zapytajcie: gdzie są te, które się zepsuły? Porozmawiajcie o tym, czego nigdy nie widzimy.`,
    },
    confusableWith: ['sampling', 'small-samples', 'availability-heuristic'],
  },
  {
    id: 'do-something-tendency',
    category: 'human',
    emoji: '🏃',
    level: 1,
    name: { en: 'Do-something tendency', pl: 'Skłonność do działania' },
    hook: { en: `Sometimes the best move is to wait.`, pl: `Czasem najlepszym ruchem jest poczekać.` },
    explain: {
      en: `When there is a problem, we feel we must act, even if acting makes it worse. Doing nothing can feel wrong. But sometimes waiting is the best choice.`,
      pl: `Gdy pojawia się problem, czujemy, że musimy działać, nawet jeśli działanie pogorszy sprawę. Nic nie robić wydaje się źle. Ale czasem czekanie jest najlepszym wyborem.`,
    },
    example: {
      en: `Ola's slime is too runny. She adds glue, then water, then glue again. Now it is a mess. Mum said: wait 10 minutes. It would have set by itself.`,
      pl: `Slime Oli jest za rzadki. Dodaje klej, potem wodę, potem znów klej. Teraz to jedna wielka breja. Mama mówiła: poczekaj 10 minut. Sam by stężał.`,
    },
    ask: {
      en: `What if I do nothing for a while? Would it be better or worse?`,
      pl: `Co by było, gdybym przez chwilę nic nie robił? Lepiej czy gorzej?`,
    },
    scenarios: [
      {
        text: {
          en: `At a penalty, Kuba the goalkeeper always dives left or right. This time the ball flies to the middle, right where he stood before.`,
          pl: `Przy rzucie karnym bramkarz Kuba zawsze rzuca się w lewo albo w prawo. Tym razem piłka leci środkiem, dokładnie tam, gdzie wcześniej stał.`,
        },
        why: {
          en: `Staying still felt wrong, so he moved. Doing nothing would have saved the goal.`,
          pl: `Stanie w miejscu wydawało się złe, więc się ruszył. Brak działania obroniłby bramkę.`,
        },
      },
      {
        text: {
          en: `Ola's tomato plant looks droopy, so she waters it five times a day. It dies. Grandma says it only needed one drink a day.`,
          pl: `Pomidor Oli wygląda na oklapnięty, więc podlewa go pięć razy dziennie. Usycha. Babcia mówi, że wystarczał jeden raz dziennie.`,
        },
        why: {
          en: `Ola felt she had to do something, and all that doing hurt the plant. Waiting would have helped.`,
          pl: `Ola czuła, że musi coś robić, a całe to robienie zaszkodziło roślinie. Czekanie by pomogło.`,
        },
      },
    ],
    mission: {
      en: `Try the 10-minute wait on a small problem, like a tangled string or a sibling spat. Note if it fixed itself. Never for emergencies.`,
      pl: `Wypróbujcie 10 minut czekania przy małym problemie, na przykład splątanym sznurku albo sprzeczce rodzeństwa. Zapiszcie, czy sam się rozwiązał. Nigdy przy nagłych wypadkach.`,
    },
    confusableWith: ['inertia', 'second-order-thinking', 'minimize-energy'],
  },
  {
    id: 'confirmation-bias',
    category: 'human',
    emoji: '🧲',
    level: 2,
    name: { en: 'Confirmation bias', pl: 'Efekt potwierdzenia' },
    hook: { en: `Look for what could prove you wrong.`, pl: `Szukaj tego, co mogłoby cię obalić.` },
    explain: {
      en: `We like to find facts that agree with us and skip those that do not. A better test is to try hard to prove yourself wrong. If your idea survives, trust it more.`,
      pl: `Lubimy znajdować fakty zgodne z nami i pomijać pozostałe. Lepiej spróbować mocno udowodnić, że się mylimy. Jeśli pomysł przetrwa, można mu bardziej ufać.`,
    },
    example: {
      en: `Zosia thinks the cat loves her best. She counts every time it sits on her lap and forgets the times it sits with Ola. Then she counts for a whole week.`,
      pl: `Zosia uważa, że kot kocha ją najbardziej. Liczy każdy raz, gdy siada jej na kolanach, i zapomina o razach, gdy siada przy Oli. Potem liczy przez cały tydzień.`,
    },
    ask: {
      en: `What would I see if I were wrong, and have I looked for it?`,
      pl: `Co zobaczyłbym, gdybym się mylił, i czy tego szukałem?`,
    },
    scenarios: [
      {
        text: {
          en: `Antek believes his lucky socks help him win. He remembers every win in them and forgets every loss in them.`,
          pl: `Antek wierzy, że szczęśliwe skarpetki pomagają mu wygrywać. Pamięta każdą wygraną w nich, a każdą porażkę w nich zapomina.`,
        },
        why: {
          en: `He only keeps the facts that fit his idea. A fair test would count the losses too.`,
          pl: `Zachowuje tylko fakty pasujące do jego pomysłu. Uczciwy test liczyłby też porażki.`,
        },
      },
      {
        text: {
          en: `Ola thinks her new classmate is boring. She notices every quiet moment and does not notice that he made the class laugh twice.`,
          pl: `Ola uważa, że nowy kolega jest nudny. Zauważa każdą jego cichą chwilę, a nie zauważa, że dwa razy rozśmieszył całą klasę.`,
        },
        why: {
          en: `She only watches for signs that she is right. To test her idea, she should look for signs it is wrong.`,
          pl: `Wypatruje tylko znaków, że ma rację. Żeby sprawdzić pomysł, powinna szukać znaków, że się myli.`,
        },
      },
    ],
    mission: {
      en: `Play "try to be wrong". Someone states a belief, like "red cars are the fastest". On your next walk, everyone looks for proof against it.`,
      pl: `Zagrajcie w „spróbuj się pomylić". Ktoś podaje przekonanie, na przykład „czerwone samochody są najszybsze". Na następnym spacerze wszyscy szukają dowodów przeciw.`,
    },
    confusableWith: ['first-conclusion-bias', 'commitment-consistency', 'denial', 'thought-experiment'],
  },
];
