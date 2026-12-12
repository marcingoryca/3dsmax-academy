(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "modelowanie",
    title: "Modelowanie hard-surface",
    subtitle: "Czysta siatka i świadome bryły — od bloku do detalu.",
    level: "Podstawy+",
    hours: 4,
    accent: "#38bdf8",
    palette: ["#38bdf8", "#34d399"],
    motif: "mask",
    icon: "penTool",
    description: "Naucz się budować twarde powierzchnie w 3ds Maxie: od blokoutu, przez Editable Poly, po TurboSmooth i booleany.",
    outcomes: ["Budujesz formy z prostych brył.", "Kontrolujesz topologię pod TurboSmooth.", "Używasz modyfikatorów i booleanów świadomie."],
    modules: [
      { title: "Blok i detal", lessons: [
        l("m-06","Blokout i proporcje",14,50,"Dobry model zaczyna się od dużych brył, nie od śrubek.",[
          lead("Blokout to decyzja o proporcjach. Jeśli bryła jest zła, detal jej nie uratuje."),
          list("Zacznij od pudeł i walców.","Sprawdzaj sylwetkę z kilku widoków.","Ustaw realną skalę od pierwszego obiektu.","Detale dodawaj dopiero po akceptacji bryły."),
          steps("Zbierz referencję i ustal wymiary.","Zbuduj główne bryły bez fazowania.","Ustaw kamerę na wysokości oczu.","Porównaj sylwetkę z referencją."),
          tip("Najpierw proporcja, potem gładkość", "TurboSmooth nie naprawi złej formy. Wygładzaj dopiero wtedy, gdy bryła jest poprawna."),
          exercise("Blokout przedmiotu", "Zbuduj blokout wybranego obiektu w 5–10 bryłach.", "Realna skala", "Czytelna sylwetka", "Brak detali na tym etapie")
        ]),
        l("m-07","Editable Poly: extrude, bevel, inset",18,65,"Te trzy operacje zbudują 80% Twoich modeli.",[
          lead("Extrude, Bevel i Inset to podstawowe narzędzia Editable Poly. Różnica między nimi decyduje o tym, czy krawędź będzie ostra, czy miękka."),
          list("Extrude wysuwa geometrię wzdłuż normalnej.","Inset tworzy mniejszą kopię zaznaczenia w tej samej płaszczyźnie.","Bevel łączy wysunięcie z fazowaniem krawędzi.","Chamfer zaokrągla krawędź bez dodawania nowych wielokątów w całości."),
          steps("Wejdź w poziom Polygon.","Zaznacz ścianę i zrób Inset.","Wysuń ją Extrude.","Dodaj Bevel, żeby złapać światło na krawędzi.","Sprawdź gęstość siatki w widoku Wireframe."),
          keys([["4","Poziom Polygon"],["Shift+Move","Klonuj"],["Alt+Click","Pętla krawędzi"],["Ctrl+Z","Cofnij"]]),
          warn("Bevel z za dużą wartością", "Potrafi natychmiast stworzyć samoprzecięcia i brzydkie cienie. Zaczynaj od małych wartości i patrz na sylwetkę."),
          exercise("Panel z wnęką", "Zbuduj prostokątny panel z wgłębieniem i fazą.", "Równe odstępy", "Brak samoprzecięć", "Krawędź łapie światło")
        ]),
        l("m-08","Modyfikatory: TurboSmooth i Chamfer",16,60,"Stos modyfikatorów to historia Twojego modelu.",[
          lead("Kolejność modyfikatorów ma znaczenie. TurboSmooth wygładza, Chamfer zaokrągla krawędzie, a Symmetry odbija połowę modelu."),
          demo("topology"),
          list("TurboSmooth: iterations w viewporcie i renderze osobno.","Chamfer modifier: kontrolujesz fazę bez przepisywania siatki.","OpenSubdiv daje alternatywne wygładzanie.","Supporting edges utrzymują ostrość formy."),
          steps("Dodaj TurboSmooth do prostego pudełka.","Ustaw iterations 1 w viewporcie i 2 w renderze.","Dodaj pętle podporowe przy krawędziach.","Porównaj wynik z Chamfer modifier."),
          tip("Viewport ma być szybki", "Renderuj z wyższą jakością, ale w viewporcie trzymaj niższe iteracje. Płynna praca jest ważniejsza niż podglądowy ideał."),
          exercise("Wygładzony sześcian", "Zrób formę, która pozostaje ostra mimo TurboSmooth.", "Pętle podporowe w dobrych miejscach", "Iteracje ustawione osobno", "Brak „mydlanego” efektu")
        ]),
        l("m-09","Booleany i sprzątanie siatki",16,55,"Booleany są szybkie, ale nie wybaczają bałaganu.",[
          lead("ProBoolean potrafi w kilka sekund wyciąć otwór. Problem zaczyna się, gdy siatka jest nierówna albo obiekty się przenikają."),
          list("ProBoolean działa najlepiej na zamkniętych, czystych bryłach.","Po booleanie sprawdź topologię w miejscu cięcia.","Weld i Target Weld naprawiają rozjechane wierzchołki.","STL Check wykrywa dziury i problemy z geometrią."),
          steps("Przygotuj dwie zamknięte bryły.","Wykonaj ProBoolean → Subtraction.","Wejdź w Editable Poly i sprawdź krawędzie cięcia.","Posprzątaj wierzchołki i dodaj Chamfer."),
          warn("Nie booleanuj wszystkiego", "Jeśli da się zrobić otwór w Editable Poly przez Inset i Extrude, często będzie to czystsze niż boolean."),
          exercise("Okno w ścianie", "Wytnij otwór w bryle i doprowadź krawędź do porządku.", "Bryły były zamknięte", "Krawędź cięcia jest czysta", "Brak zdublowanych wierzchołków")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: modelowanie hard-surface",
      questions: [
        { q:"Od czego zaczyna się dobry model?", options:["Od detali i śrubek", "Od blokoutu i proporcji", "Od materiału", "Od renderu"], answer:1, explain:"Najpierw duże bryły i sylwetka, detale dopiero później." },
        { q:"Co robi Bevel w Editable Poly?", options:["Usuwa ścianę", "Łączy wysunięcie z fazowaniem krawędzi", "Zmienia renderer", "Dodaje kamerę"], answer:1, explain:"Bevel wysuwa zaznaczenie i jednocześnie fazuje krawędź." },
        { q:"Który modyfikator wygładza siatkę?", options:["Chamfer", "TurboSmooth", "Shell", "Symmetry"], answer:1, explain:"TurboSmooth (lub OpenSubdiv) wygładza powierzchnię." },
        { q:"Kiedy boolean jest najbardziej ryzykowny?", options:["Na czystych, zamkniętych bryłach", "Na brudnej lub niedomkniętej siatce", "Na prostym pudełku", "Gdy używasz Chamfer"], answer:1, explain:"Boolean nie wybacza dziur i przenikających się ścian." }
      ]
    }
  });

  c({
    id: "archviz",
    title: "Arch-viz i wnętrza",
    subtitle: "Ściany, okna, meble i optymalizacja — scena, która wygląda jak projekt.",
    level: "Średni",
    hours: 4,
    accent: "#34d399",
    palette: ["#34d399", "#38bdf8"],
    motif: "frame",
    icon: "frame",
    description: "Zbuduj wiarygodne wnętrze w 3ds Maxie: od rzutu i ścian, przez detale okien, po lekką scenę gotową do renderu.",
    outcomes: ["Modelujesz architekturę w realnej skali.", "Budujesz detale, które sprzedają skalę.", "Optymalizujesz scenę przez instancje i proxy."],
    modules: [
      { title: "Arch-viz", lessons: [
        l("m-10","Modelowanie architektoniczne",20,70,"Ściany, otwory i rzuty — praca w realnej skali.",[
          lead("W arch-vizie liczy się skala i logika. Ściana ma grubość, okno ma ramę, a rzut ma wymiary z projektu."),
          list("Splines + Extrude to szybki sposób na ściany.","Editable Poly pozwala dorobić otwory i wnęki.","Snap do siatki i jednostki to Twój przyjaciel.","Modeluj grubość ścian, nie pojedyncze płaszczyzny."),
          steps("Wczytaj lub narysuj rzut pomieszczenia.","Zbuduj ściany jako spline i wyciągnij Extrude.","Wytnij otwory na okna i drzwi.","Dodaj podłogę i sufit jako osobne elementy."),
          tip("Trzymaj grubość ścian", "Pojedyncza płaszczyzna wygląda dobrze tylko z jednej strony. Wnętrze potrzebuje grubości, żeby światło i cień działały."),
          exercise("Pokój z rzutu", "Zbuduj pomieszczenie na podstawie prostego rzutu.", "Realne wymiary", "Ściany mają grubość", "Otwory na okno i drzwi")
        ]),
        l("m-11","Okna, drzwi i detale",18,65,"Detale sprzedają skalę.",[
          lead("Okno to nie dziura. Rama, szyba, parapet i ościeżnica budują wiarygodność całego wnętrza."),
          list("Rama z profili i szyba jako osobny materiał.","Powtarzalne elementy rób jako instancje.","Fazuj krawędzie profili — złapią światło.","Nie modeluj detali niewidocznych z kamery."),
          steps("Zbuduj prostą ramę okna z pudeł.","Dodaj szybę jako cienką bryłę.","Zrób fazowanie profili Chamferem.","Sklonuj okno jako instancję do innych otworów."),
          warn("Szyba bez grubości", "Cienka płaszczyzna może dawać dziwne odbicia i cienie. W arch-viz lepiej użyć bryły o realnej grubości."),
          exercise("Okno modułowe", "Zbuduj okno z ramą, szybą i parapetem.", "Rama ma fazowane krawędzie", "Szyba jest osobnym materiałem", "Element da się sklonować jako instancja")
        ]),
        l("m-12","Meble i asety",16,60,"Dobry asset to czytelna bryła i sensowna topologia.",[
          lead("Krzesło, lampa czy sofa nie wymagają milionów wielokątów. Wystarczy dobrze dobrana forma i kilka faz."),
          demo("topology"),
          list("Zacznij od bloków, potem zaokrąglaj.","Chamfer i TurboSmooth stosuj miejscowo.","Instancje oszczędzają pamięć przy powtarzalnych meblach.","Pivot ustaw na podstawie, żeby łatwo ustawiać asset."),
          steps("Zbuduj bryłę mebla z pudeł.","Dodaj siedzisko, oparcie i nogi.","Zaokrąglij krawędzie Chamferem.","Ustaw pivot na poziomie podłogi.","Zapisz asset do własnej biblioteki."),
          exercise("Krzesło w 30 minut", "Zbuduj proste krzesło z czytelną sylwetką.", "Pivot na podłodze", "Krawędzie fazowane", "Mniej niż 20 tys. wielokątów")
        ]),
        l("m-13","Optymalizacja sceny",14,55,"Scena arch-viz to nie jeden model, a setki obiektów.",[
          lead("Optymalizacja to nie tylko liczba wielokątów. To instancje, proxy, warstwy i świadome wyłączanie tego, czego nie widać."),
          list("Instancje zamiast kopii dla powtarzalnych mebli.","Proxy (V-Ray/Corona/Arnold) dla ciężkich assetów.","Warstwy pozwalają ukryć niepotrzebne elementy.","Usuń geometrię poza kadrem, jeśli nie wpływa na odbicia."),
          steps("Policz obiekty i sprawdź najcięższe assety.","Zamień powtarzalne meble na instancje.","Podmień ciężkie rośliny na proxy.","Uporządkuj warstwy i ukryj to, co zbędne."),
          warn("Optymalizacja przed renderem", "Nie czekaj, aż scena przestanie się otwierać. Porządek wprowadzaj na bieżąco, nie na końcu."),
          exercise("Lżejsza scena", "Zoptymalizuj scenę z poprzednich lekcji.", "Powtarzalne obiekty jako instancje", "Ciężkie assety jako proxy", "Warstwy uporządkowane")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: arch-viz i wnętrza",
      questions: [
        { q:"Dlaczego ściany w arch-viz powinny mieć grubość?", options:["Żeby były cięższe", "Dla poprawnego światła, cienia i widoku wnętrza", "Żeby działał boolean", "Nie powinny"], answer:1, explain:"Grubość wpływa na cień, ościeżnice i realizm wnętrza." },
        { q:"Po co fazować profile okna?", options:["Żeby ukryć szybę", "Żeby krawędź łapała światło", "Żeby zwiększyć plik", "Żeby wyłączyć render"], answer:1, explain:"Faza daje cienką linię odbicia, która sprzedaje detal." },
        { q:"Gdzie najlepiej ustawić pivot mebla?", options:["W środku siatki", "Na poziomie podłogi / podstawy", "Daleko poza obiektem", "Nie ma to znaczenia"], answer:1, explain:"Pivot przy podstawie ułatwia ustawianie assetu na posadzce." },
        { q:"Po co stosować proxy dla ciężkich assetów?", options:["Żeby zwiększyć liczbę plików", "Żeby odciążyć scenę i viewport", "Żeby usunąć materiały", "Żeby wyłączyć światło"], answer:1, explain:"Proxy podmienia ciężką geometrię na lekką reprezentację." }
      ]
    }
  });
})();
