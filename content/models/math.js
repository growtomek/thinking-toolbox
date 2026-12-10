// Maths thinking tools. Format: see CONTENT-GUIDE.md.
export default [
  {
    id: 'sampling',
    category: 'math',
    emoji: '🥣',
    level: 2,
    name: { en: `Sampling`, pl: `Próbkowanie` },
    hook: { en: `Taste a spoonful to know the whole pot.`, pl: `Spróbuj łyżkę, by poznać cały garnek.` },
    explain: {
      en: `You often cannot check everything. So you check a small part and guess about the whole. The part must be fair and mixed, or the guess is wrong.`,
      pl: `Często nie da się sprawdzić wszystkiego. Sprawdzasz więc mały kawałek i zgadujesz, jaka jest całość. Kawałek musi być uczciwy i wymieszany, inaczej zgadniesz źle.`,
    },
    example: {
      en: `Dad stirs the soup, then tastes one spoon. It is salty, so the whole pot is salty. If he tasted only the top without stirring, he could be wrong.`,
      pl: `Tata miesza zupę i próbuje jedną łyżkę. Jest słona, więc cały garnek jest słony. Gdyby spróbował tylko z wierzchu bez mieszania, mógłby się pomylić.`,
    },
    ask: {
      en: `Is this small piece a fair picture of the whole?`,
      pl: `Czy ten mały kawałek uczciwie pokazuje całość?`,
    },
    scenarios: [
      {
        text: {
          en: `A teacher wants to know if the 200 pupils like the new school lunch. She asks 20 pupils, chosen by pulling names from a hat.`,
          pl: `Nauczycielka chce wiedzieć, czy 200 uczniów lubi nowe szkolne obiady. Pyta 20 uczniów, wybranych przez losowanie imion z kapelusza.`,
        },
        why: {
          en: `Asking a few, chosen fairly, tells her about all of them without asking every pupil.`,
          pl: `Zapytanie kilku, wybranych uczciwie, mówi jej o wszystkich bez pytania każdego ucznia.`,
        },
      },
      {
        text: {
          en: `Ola wants to know if a big bag has mostly red sweets. She shakes the bag, takes out ten without looking and counts the red ones.`,
          pl: `Ola chce wiedzieć, czy w dużej torbie jest najwięcej czerwonych cukierków. Potrząsa torbą, wyjmuje dziesięć bez patrzenia i liczy czerwone.`,
        },
        why: {
          en: `A small, mixed handful stands in for the whole bag, so she does not have to count every sweet.`,
          pl: `Mała, wymieszana garść zastępuje całą torbę, więc nie musi liczyć każdego cukierka.`,
        },
      },
    ],
    mission: {
      en: `Guess how many red cars pass on your street. Count 20 cars on three different days and times. Compare the three guesses.`,
      pl: `Zgadnijcie, ile czerwonych aut przejeżdża waszą ulicą. Policzcie 20 aut w trzy różne dni i o różnych porach. Porównajcie trzy wyniki.`,
    },
    confusableWith: ['small-samples', 'survivorship-bias'],
  },
  {
    id: 'randomness',
    category: 'math',
    emoji: '🔀',
    level: 2,
    name: { en: `Randomness`, pl: `Przypadek` },
    hook: { en: `Some things just happen by chance.`, pl: `Niektóre rzeczy dzieją się przez przypadek.` },
    explain: {
      en: `Random means there is no pattern and no reason you can find. A coin can land heads three times in a row by luck. Do not invent a cause for every streak.`,
      pl: `Przypadek znaczy, że nie ma wzoru ani przyczyny, którą da się znaleźć. Moneta może trzy razy z rzędu wypaść orłem przez szczęście. Nie wymyślaj przyczyny dla każdej passy.`,
    },
    example: {
      en: `Antek rolls a die and gets three sixes in a row. He says the die loves him. But a die has no memory. It was luck, and the next roll starts fresh.`,
      pl: `Antek rzuca kostką i trzy razy z rzędu wypada szóstka. Mówi, że kostka go lubi. Ale kostka nie ma pamięci. To był łut szczęścia, a następny rzut zaczyna wszystko od nowa.`,
    },
    ask: {
      en: `Could this just be luck, with no reason behind it?`,
      pl: `Czy to może być zwykły łut szczęścia, bez żadnej przyczyny?`,
    },
    scenarios: [
      {
        text: {
          en: `Zosia wore her red socks and won three games. Now she is sure the socks bring luck and wants to wear them to the final.`,
          pl: `Zosia miała czerwone skarpetki i wygrała trzy gry. Teraz jest pewna, że skarpetki przynoszą szczęście, i chce je włożyć na finał.`,
        },
        why: {
          en: `Three wins can happen by chance. The socks have no power, and Zosia should not look for a cause that is not there.`,
          pl: `Trzy wygrane mogą się zdarzyć przez przypadek. Skarpetki nie mają mocy, a Zosia nie powinna szukać przyczyny, której nie ma.`,
        },
      },
      {
        text: {
          en: `It rained on all three of Kuba's birthdays. He says the sky has it in for him and will rain on the fourth too.`,
          pl: `Na wszystkich trzech urodzinach Kuby padał deszcz. Mówi, że niebo się na niego uwzięło i na czwartych też będzie padać.`,
        },
        why: {
          en: `Weather on one day does not decide the next birthday. A streak like this can happen by pure chance.`,
          pl: `Pogoda jednego dnia nie rozstrzyga o następnych urodzinach. Taka passa może się zdarzyć czystym przypadkiem.`,
        },
      },
    ],
    mission: {
      en: `Flip a coin 20 times and write down heads and tails. Look for the longest streak. Was it longer than you expected?`,
      pl: `Rzućcie monetą 20 razy i zapisujcie orła i reszkę. Znajdźcie najdłuższą serię. Czy była dłuższa, niż się spodziewaliście?`,
    },
    confusableWith: ['probabilistic-thinking', 'regression-to-mean', 'confirmation-bias'],
  },
  {
    id: 'regression-to-mean',
    category: 'math',
    emoji: '🎢',
    level: 2,
    name: { en: `Regression to the Mean`, pl: `Powrót do średniej` },
    hook: { en: `After a great or awful day, expect a normal one.`, pl: `Po super lub okropnym dniu czekaj na zwykły.` },
    explain: {
      en: `Very high or very low results are rare. So the next result is usually closer to normal. It is not magic. It is how everyday results behave.`,
      pl: `Bardzo wysokie albo bardzo niskie wyniki zdarzają się rzadko. Dlatego następny wynik jest zwykle bliższy normalnemu. To nie magia. Tak zachowują się zwykłe wyniki.`,
    },
    example: {
      en: `Maja scored 9 baskets in one game, her best ever. Next game she scored 4 and felt sad. But 4 is her usual. The 9 was a lucky peak.`,
      pl: `Maja rzuciła 9 koszy w jednym meczu, najwięcej w życiu. W następnym rzuciła 4 i było jej smutno. Ale 4 to jej zwykły wynik. Dziewiątka była szczęśliwym szczytem.`,
    },
    ask: {
      en: `Is this result unusually high or low, so the next one will be more normal?`,
      pl: `Czy ten wynik jest wyjątkowo wysoki albo niski, więc następny będzie bardziej zwyczajny?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba's worst ever spelling mark came on a day he had a headache. Mum says: "Do not panic. Most days you are in the middle, so next time will probably be better."`,
          pl: `Najgorszą w życiu ocenę z dyktanda Kuba dostał w dzień, gdy bolała go głowa. Mama mówi: „Spokojnie. Zwykle jesteś gdzieś pośrodku, więc następnym razem pewnie będzie lepiej".`,
        },
        why: {
          en: `An extreme result is rare, so the next one tends to move back toward Kuba's usual level.`,
          pl: `Skrajny wynik zdarza się rzadko, więc następny zwykle wraca w stronę zwykłego poziomu Kuby.`,
        },
      },
      {
        text: {
          en: `Zosia's dad is very tall, taller than almost everyone. People say Zosia will be tall too, but probably not quite as tall as him.`,
          pl: `Tata Zosi jest bardzo wysoki, wyższy niż prawie wszyscy. Ludzie mówią, że Zosia też będzie wysoka, ale pewnie nie aż tak jak on.`,
        },
        why: {
          en: `Very extreme heights are followed by more ordinary ones in the next generation.`,
          pl: `Po bardzo skrajnym wzroście w następnym pokoleniu zwykle przychodzi bardziej przeciętny.`,
        },
      },
    ],
    mission: {
      en: `Each person throws a ball into a bucket 10 times, on two days. Write the scores. Does the best day get followed by a worse one?`,
      pl: `Każdy rzuca piłkę do wiadra 10 razy, w dwa różne dni. Zapiszcie wyniki. Czy po najlepszym dniu przychodzi gorszy?`,
    },
    confusableWith: ['randomness', 'small-samples'],
  },
  {
    id: 'multiply-by-zero',
    category: 'math',
    emoji: '✖️',
    level: 1,
    name: { en: `Multiply by Zero`, pl: `Mnożenie przez zero` },
    hook: { en: `One zero makes everything zero.`, pl: `Jedno zero zeruje wszystko.` },
    explain: {
      en: `When you multiply, one zero wipes out the rest. A plan can have ten great parts, but if one part is zero, the whole plan is zero. Fix the zero first.`,
      pl: `Gdy mnożysz, jedno zero niszczy resztę. Plan może mieć dziesięć świetnych części, ale jeśli jedna jest zerem, cały plan jest zerem. Najpierw popraw zero.`,
    },
    example: {
      en: `Kuba plans a great picnic. He has food, a blanket, sun and friends. But he forgets to tell the friends where to meet. Nobody comes. One zero spoiled it all.`,
      pl: `Kuba planuje świetny piknik. Ma jedzenie, koc, słońce i kolegów. Ale zapomina powiedzieć kolegom, gdzie się spotkać. Nikt nie przychodzi. Jedno zero zepsuło wszystko.`,
    },
    ask: {
      en: `Is any one part zero, so that it ruins all the rest?`,
      pl: `Czy któraś jedna część to zero, które psuje całą resztę?`,
    },
    scenarios: [
      {
        text: {
          en: `A bike has great wheels, strong brakes, a soft seat and bright lights. But it has no chain, so it cannot go anywhere.`,
          pl: `Rower ma świetne koła, mocne hamulce, miękkie siodełko i jasne światła. Ale nie ma łańcucha, więc nigdzie nie pojedzie.`,
        },
        why: {
          en: `The missing chain is a zero. All the good parts together are worth nothing until it is fixed.`,
          pl: `Brakujący łańcuch to zero. Wszystkie dobre części razem są nic niewarte, dopóki go nie naprawisz.`,
        },
      },
      {
        text: {
          en: `Antek's band has a great song, drums and guitar. But the singer is ill and nobody else knows the words. There is no concert.`,
          pl: `Zespół Antka ma świetną piosenkę, perkusję i gitarę. Ale wokalista zachorował i nikt inny nie zna słów. Koncertu nie będzie.`,
        },
        why: {
          en: `One missing part cancels everything else. The band must fix that zero before polishing anything else.`,
          pl: `Jedna brakująca część unieważnia całą resztę. Zespół musi naprawić to zero, zanim zacznie cokolwiek szlifować.`,
        },
      },
    ],
    mission: {
      en: `Plan a family outing together. Write all the parts it needs, then ask for each one: what if this part were zero? Fix the weakest.`,
      pl: `Zaplanujcie razem rodzinną wycieczkę. Wypiszcie wszystko, czego potrzebuje, i o każdą rzecz zapytajcie: co, jeśli tego zabraknie? Napraw najsłabszą.`,
    },
    confusableWith: ['bottlenecks'],
  },
  {
    id: 'equivalence',
    category: 'math',
    emoji: '🟰',
    level: 2,
    name: { en: `Equivalence`, pl: `Równoważność` },
    hook: { en: `Different looking things can be worth the same.`, pl: `Różne rzeczy mogą być tyle samo warte.` },
    explain: {
      en: `Two things can look different but be equal in what matters. Then you can swap one for the other. Ask what really counts, and whether both give it.`,
      pl: `Dwie rzeczy mogą wyglądać inaczej, a być równe w tym, co ważne. Wtedy możesz zamienić jedną na drugą. Zapytaj, co naprawdę się liczy i czy obie to dają.`,
    },
    example: {
      en: `Ola has one 5 zloty coin. Kuba has five 1 zloty coins. They look different, but both buy the same ice cream. They swap and nobody loses.`,
      pl: `Ola ma jedną monetę 5 złotych. Kuba ma pięć monet po 1 złotym. Wyglądają inaczej, ale kupią te same lody. Zamieniają się i nikt nic nie traci.`,
    },
    ask: {
      en: `Are these two things equal in what matters, so I can swap them?`,
      pl: `Czy te dwie rzeczy są równe w tym, co ważne, więc mogę je zamienić?`,
    },
    scenarios: [
      {
        text: {
          en: `The teacher says 1/2, 2/4 and 0.5 all name the same amount of pizza. Antek asks for 2/4 and gets exactly the same slice as Maja.`,
          pl: `Nauczycielka mówi, że 1/2, 2/4 i 0,5 oznaczają tyle samo pizzy. Antek prosi o 2/4 i dostaje dokładnie taki sam kawałek jak Maja.`,
        },
        why: {
          en: `The names look different, but the amount is equal. So any of them can stand in for the others.`,
          pl: `Nazwy wyglądają inaczej, ale ilość jest równa. Więc każda może zastąpić pozostałe.`,
        },
      },
      {
        text: {
          en: `Maja offers Zosia 3 plain stickers for her 1 shiny sticker. Both girls think the two sides are worth the same to them, so they swap.`,
          pl: `Maja proponuje Zosi 3 zwykłe naklejki za jej 1 błyszczącą. Obie uważają, że obie strony są dla nich tyle samo warte, więc się wymieniają.`,
        },
        why: {
          en: `Three plain stickers and one shiny sticker look different, but they are equal in value for both girls.`,
          pl: `Trzy zwykłe naklejki i jedna błyszcząca wyglądają inaczej, ale dla obu dziewczynek są równe w wartości.`,
        },
      },
    ],
    mission: {
      en: `Make a family price list. Find three different things that are worth the same to you, like one cinema trip and two ice creams. Swap them.`,
      pl: `Zróbcie rodzinny cennik. Znajdźcie trzy różne rzeczy, które są dla was tyle samo warte, na przykład jedno kino i dwa lody. Zamieńcie je.`,
    },
    confusableWith: ['trade-offs'],
  },
  {
    id: 'surface-area',
    category: 'math',
    emoji: '🧊',
    level: 2,
    name: { en: `Surface Area`, pl: `Powierzchnia styku` },
    hook: { en: `More surface means more contact.`, pl: `Więcej powierzchni, więcej kontaktu.` },
    explain: {
      en: `The more of a thing touches the world, the faster things happen to it. Crushed ice melts faster than a whole cube. People who meet many others get more chances.`,
      pl: `Im więcej czegoś styka się ze światem, tym szybciej coś się z tym dzieje. Pokruszony lód topi się szybciej niż cała kostka. Kto spotyka wielu ludzi, ma więcej szans.`,
    },
    example: {
      en: `Zosia drops a whole sugar cube into one cup of tea and crushed sugar into another. The crushed sugar vanishes first. More of it touches the tea.`,
      pl: `Zosia wrzuca do jednej herbaty całą kostkę cukru, a do drugiej pokruszony cukier. Pokruszony znika pierwszy. Więcej jego styka się z herbatą.`,
    },
    ask: {
      en: `How can more of this touch the world, so that more can happen?`,
      pl: `Jak sprawić, żeby więcej tego stykało się ze światem i więcej się działo?`,
    },
    scenarios: [
      {
        text: {
          en: `Kuba wants his hot soup to cool fast. He pours it from the deep pot onto a wide, flat plate.`,
          pl: `Kuba chce, żeby jego gorąca zupa szybko ostygła. Przelewa ją z głębokiego garnka na szeroki, płaski talerz.`,
        },
        why: {
          en: `On a wide plate more soup touches the air, so it cools faster.`,
          pl: `Na szerokim talerzu więcej zupy styka się z powietrzem, więc stygnie szybciej.`,
        },
      },
      {
        text: {
          en: `Dad splits a big log into thin sticks so the fire lights faster. The big log alone would barely catch.`,
          pl: `Tata rozłupuje duże polano na cienkie szczapki, żeby ogień szybciej się rozpalił. Samo duże polano ledwo by się zajęło.`,
        },
        why: {
          en: `Thin sticks have far more surface touching the air and the flame, so they burn much faster.`,
          pl: `Cienkie szczapki mają dużo większą powierzchnię stykającą się z powietrzem i płomieniem, więc palą się znacznie szybciej.`,
        },
      },
      {
        text: {
          en: `Ola takes up drawing. She shows her pictures to friends, joins the art club and puts them on the school wall. Soon people ask her to draw posters.`,
          pl: `Ola zaczyna rysować. Pokazuje obrazki koleżankom, zapisuje się do kółka plastycznego i wiesza prace na szkolnej ścianie. Wkrótce ludzie proszą ją o plakaty.`,
        },
        why: {
          en: `Her work touches more people and places, so more good chances find her.`,
          pl: `Jej prace trafiają do większej liczby ludzi i miejsc, więc znajduje ją więcej szans.`,
        },
      },
    ],
    mission: {
      en: `Melt two ice cubes, one whole and one crushed, in equal cups. Time both. Then name one way to meet more people this month.`,
      pl: `Rozpuśćcie dwie porcje lodu, jedną w kostce i jedną pokruszoną, w takich samych kubkach. Zmierzcie czas. Potem wymyślcie, jak poznać więcej ludzi w tym miesiącu.`,
    },
    confusableWith: ['catalysts', 'activation-energy'],
  },
  {
    id: 'local-global-maxima',
    category: 'math',
    emoji: '⛰️',
    level: 2,
    name: { en: `Global and Local Maxima`, pl: `Szczyt lokalny i najwyższy` },
    hook: { en: `The hill you are on may not be the highest.`, pl: `Wzgórze pod stopami może nie być najwyższe.` },
    explain: {
      en: `A small hill can feel like the top, because every step from it goes down. But a bigger mountain may be far away. To reach it, you must go down first.`,
      pl: `Małe wzgórze może wyglądać jak szczyt, bo każdy krok z niego prowadzi w dół. Ale wyższa góra może być daleko. Żeby tam dojść, trzeba najpierw zejść.`,
    },
    example: {
      en: `Antek is the best in class at one card game. He feels he cannot improve. A harder game would teach him more, but he must lose for a while first.`,
      pl: `Antek jest najlepszy w klasie w jednej grze karcianej. Czuje, że lepszy już nie będzie. Trudniejsza gra nauczyłaby go więcej, ale musi najpierw przez jakiś czas przegrywać.`,
    },
    ask: {
      en: `Is this really the best I can do, or only the best nearby?`,
      pl: `Czy to naprawdę najlepsze, co mogę zrobić, czy tylko najlepsze w pobliżu?`,
    },
    scenarios: [
      {
        text: {
          en: `Each small change to Maja's pancake recipe makes it a bit worse, so she stops. But a very different recipe with banana could be much better, even if the first try tastes odd.`,
          pl: `Każda mała zmiana w przepisie Mai na naleśniki robi je trochę gorszymi, więc przestaje. Ale zupełnie inny przepis z bananem mógłby być znacznie lepszy, nawet jeśli pierwsza próba będzie dziwna.`,
        },
        why: {
          en: `Small steps only find the best recipe nearby. A big, risky jump may reach a much higher peak.`,
          pl: `Małe kroki znajdą tylko najlepszy przepis w pobliżu. Duży, ryzykowny skok może doprowadzić na dużo wyższy szczyt.`,
        },
      },
      {
        text: {
          en: `Kuba stands on a small hill in thick fog. Every direction goes downhill, so he thinks he is at the highest point. A guide says a much taller peak hides behind the clouds.`,
          pl: `Kuba stoi na małym wzgórzu we mgle. Każdy kierunek prowadzi w dół, więc myśli, że jest na najwyższym punkcie. Przewodnik mówi, że za chmurami kryje się dużo wyższy szczyt.`,
        },
        why: {
          en: `Being at the top of your own hill is not being at the top of the world. You must walk down to climb higher.`,
          pl: `Stać na szczycie własnego wzgórza to nie to samo co stać na szczycie świata. Żeby wejść wyżej, trzeba zejść.`,
        },
      },
    ],
    mission: {
      en: `Pick one thing the family does well, like a game or a recipe. Each person suggests one big, odd change. Try the best one this week.`,
      pl: `Wybierzcie coś, co rodzina robi dobrze, na przykład grę albo przepis. Każdy proponuje jedną dużą, dziwną zmianę. Wypróbujcie najlepszą w tym tygodniu.`,
    },
    confusableWith: ['optimization', 'diminishing-returns'],
  },
];
