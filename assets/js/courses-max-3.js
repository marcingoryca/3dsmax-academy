(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "animacja",
    title: "Animacja i ruch",
    subtitle: "Keyframe, krzywe i kamera — ruch, który ma sens.",
    level: "Średni",
    hours: 3.5,
    accent: "#a78bfa",
    palette: ["#a78bfa", "#38bdf8"],
    motif: "motion",
    icon: "play",
    description: "Naucz się animować w 3ds Maxie: od keyframe'ów, przez Curve Editor, po ruch kamery i constrainty.",
    outcomes: ["Ustawiasz keyframe'y i kontrolujesz timing.", "Edytujesz krzywe w Curve Editor.", "Animujesz kamerę i obiekty po ścieżce."],
    modules: [
      { title: "Podstawy ruchu", lessons: [
        l("m-14","Keyframe i timeline",14,50,"Ruch zaczyna się od decyzji: co, kiedy i gdzie.",[
          lead("Keyframe zapisuje wartość parametru w konkretnej klatce. Dwa keyframe'y tworzą zmianę, a timing nadaje jej sens."),
          list("Set Key zapisuje klucz ręcznie, Auto Key robi to automatycznie.","Key Filters decydują, które parametry są zapisywane.","Time Configuration ustawia długość i FPS animacji.","Track bar pokazuje klucze wybranego obiektu."),
          steps("Ustaw FPS i długość animacji w Time Configuration.","Włącz Set Key i ustaw obiekt w pozycji startowej.","Przejdź do innej klatki i przesuń obiekt.","Odtwórz animację i oceń tempo."),
          keys([["N","Auto Key"],["K","Set Key"],["Space","Odtwórz"],["/","Pokaż całą animację"]]),
          tip("Najpierw blocking", "Ustaw najważniejsze pozy w kluczowych klatkach, potem dopracuj pomiędzy. Odwrotna kolejność marnuje czas."),
          exercise("Odbicie piłki", "Zanimuj piłkę odbijającą się trzy razy.", "Widoczna zmiana tempa", "Kontakt z podłogą", "Spokojniejszy koniec")
        ]),
        l("m-15","Curve Editor i timing",16,60,"Timeline mówi kiedy. Curve Editor mówi jak.",[
          lead("Krzywe animacji pokazują przyspieszenia i zwolnienia. To tam ruch przestaje być mechaniczny."),
          list("Track View → Curve Editor edytuje wartości w czasie.","Tangenty odpowiadają za charakter ruchu.","Ease-in/out daje naturalne przyspieszenie.","Out-of-Range pomaga zapętlić ruch."),
          steps("Otwórz Curve Editor dla animowanego obiektu.","Zaznacz klucz i zmień tangent.","Porównaj ruch liniowy z łagodnym.","Dodaj lekkie wyprzedzenie przed kontaktem."),
          warn("Nie poprawiaj każdego klucza osobno", "Najpierw ustaw rytm całości, potem detale. Inaczej zgubisz charakter ruchu."),
          exercise("Ciężar piłki", "Popraw animację w Curve Editor, żeby piłka miała masę.", "Widoczne ease-in/out", "Kontakt jest sprężysty", "Ruch nie jest liniowy")
        ]),
        l("m-16","Kamera i ruch",14,55,"Kamera też jest aktorem.",[
          lead("Dobra animacja kamery prowadzi wzrok, a nie walczy z widzem. Każdy ruch powinien mieć powód."),
          demo("camera"),
          list("Target Camera pozwala celować w punkt.","Dolly to przesunięcie kamery, zoom to zmiana ogniskowej.","Dłuższa ogniskowa uspokaja, krótsza dramatyzuje.","Unikaj jednoczesnego pan/zoom/orbit."),
          steps("Utwórz Target Camera i ustaw kadr.","Zanimuj pozycję kamery w 3 sekundach.","Dodaj łagodny start i zatrzymanie.","Sprawdź ruch w realtime."),
          keys([["C","Widok kamery"],["Shift+F","Bezpieczna ramka"],["Alt+W","Maksymalizacja viewportu"]]),
          exercise("Prosty dolly", "Zrób 3-sekundowy najazd kamery na obiekt.", "Płynny start i stop", "Kadr czytelny przez cały ruch", "Bez zbędnych ruchów")
        ]),
        l("m-17","Constrainty i ścieżki",16,60,"Zamiast kluczować wszystko, pozwól scenie liczyć ruch.",[
          lead("Constraint to reguła: obiekt podąża za celem, patrzy na punkt albo jedzie po ścieżce. Dzięki temu animacja jest lżejsza w edycji."),
          list("Path Constraint prowadzi obiekt po spline.","LookAt Constraint kieruje oś w stronę celu.","Link Constraint pozwala zmieniać rodzica w czasie.","Position/Rotation Constraint przydają się do kamer i świateł."),
          steps("Narysuj spline i dodaj Path Constraint.","Ustaw oś i procent ścieżki.","Dodaj LookAt Constraint dla kamery lub światła.","Zanimuj tylko to, czego constraint nie liczy."),
          tip("Constraint to nie lenistwo", "Dobrze użyty constraint daje bardziej stabilny ruch niż dziesiątki ręcznych kluczy."),
          exercise("Lot po ścieżce", "Poprowadź obiekt po łuku i skieruj kamerę na cel.", "Obiekt nie ślizga się po ścieżce", "Kamera patrzy na cel", "Ruch da się łatwo zmienić")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: animacja",
      questions: [
        { q:"Co zapisuje keyframe?", options:["Kolor materiału", "Wartość parametru w danej klatce", "Rozdzielczość renderu", "Nazwę pliku"], answer:1, explain:"Keyframe przechowuje wartość parametru dla konkretnej klatki." },
        { q:"Do czego służy Curve Editor?", options:["Do modelowania", "Do edycji krzywych i timingu", "Do UV", "Do renderu"], answer:1, explain:"Curve Editor pokazuje przebieg wartości w czasie." },
        { q:"Co robi Path Constraint?", options:["Kopiuje obiekt", "Prowadzi obiekt po ścieżce", "Zmienia materiał", "Włącza denoise"], answer:1, explain:"Obiekt podąża po wybranej spline." },
        { q:"Dlaczego ruch liniowy wygląda sztucznie?", options:["Jest za wolny", "Brakuje mu przyspieszenia i zwolnienia", "Wymaga GPU", "Działa tylko w Eevee"], answer:1, explain:"Naturalny ruch ma ease-in i ease-out." }
      ]
    }
  });

  c({
    id: "rigging",
    title: "Rigging i postacie",
    subtitle: "Kości, Skin i IK — od prostego szkieletu do ruchomej postaci.",
    level: "Średni",
    hours: 4,
    accent: "#f472b6",
    palette: ["#f472b6", "#818cf8"],
    motif: "rig",
    icon: "user",
    description: "Zbuduj szkielet w 3ds Maxie, przypisz siatkę przez Skin, dodaj IK i przygotuj postać do animacji.",
    outcomes: ["Budujesz hierarchię kości i dummy.", "Ważysz siatkę modyfikatorem Skin.", "Używasz solvera IK i gotowego Biped."],
    modules: [
      { title: "Szkielet i deformacja", lessons: [
        l("m-18","Kości, dummy i hierarchia",16,60,"Rig to hierarchia, która porusza siatką za Ciebie.",[
          lead("W 3ds Maxie rig buduje się z kości, dummy i powiązań. Hierarchia decyduje, co podąża za czym."),
          list("Bones tworzysz z panelu Create → Systems → Bones.","Dummy to niewidzialny punkt kontrolny.","Linkowanie (Select and Link) ustawia rodzica.","Pivot każdej kości ma znaczenie dla obrotu."),
          steps("Utwórz łańcuch 3–4 kości wzdłuż obiektu.","Dodaj Dummy jako root.","Powiąż kości z dummy przez Select and Link.","Przetestuj obrót i sprawdź, czy hierarchia działa."),
          keys([["Q","Select"],["W","Move"],["Alt+A","Align"],["Shift+Click","Dodaj do zaznaczenia"]]),
          tip("Nazywaj kości funkcją", "root, spine_01, arm_L — nie Bone001. Wracasz do riga po tygodniu i musisz go rozumieć."),
          exercise("Pierwszy szkielet", "Zbuduj prosty rig z 4 kości i dummy.", "Czytelne nazwy", "Poprawna hierarchia", "Ruch całego riga działa")
        ]),
        l("m-19","Skin i wagi",18,65,"Automatyczne wagi to start, nie koniec.",[
          lead("Modyfikator Skin przypisuje siatkę do kości. Wagi decydują, jak mocno każda kość deformuje wierzchołki."),
          demo("topology"),
          list("Envelopes to szybki start, Weight Tool daje precyzję.","Weight Tool pozwala malować wpływ kości.","Normalize sprawia, że suma wag jest poprawna.","Testuj skrajne zgięcia, nie tylko delikatne pozy."),
          steps("Dodaj Skin do siatki i dodaj wszystkie kości.","Ustaw envelopes dla głównych stref.","Wejdź w Weight Tool i popraw problematyczne miejsca.","Zegnij staw o 90° i sprawdź deformację."),
          warn("Efekt candy wrapper", "Skręcanie wokół osi potrafi ścisnąć siatkę. Pomagają dodatkowe pętle i lepsze wagi, nie większa liczba modyfikatorów."),
          exercise("Wagi pod kontrolą", "Przypisz siatkę i doprowadź zgięcie łokcia do porządku.", "Wagi znormalizowane", "Brak zapadniętego stawu", "Test skrajnej pozy")
        ]),
        l("m-20","IK i solvery",18,70,"IK liczy kąty tak, żeby koniec łańcucha trafił w cel.",[
          lead("W 3ds Maxie IK dodajesz przez Hierarchy → IK lub Animation → IK Solver. Solver HI jest domyślnym wyborem dla prostych kończyn."),
          list("IK Goal to cel, do którego dąży łańcuch.","Swivel Angle kontroluje kierunek zgięcia kolana lub łokcia.","Chain Length ogranicza liczbę kości w rozwiązaniu.","FK i IK mogą współistnieć w jednym rigu."),
          steps("Zbuduj łańcuch dwóch kości.","Dodaj IK Solver → HI Solver.","Wskaż kość końcową jako goal.","Ustaw swivel angle i przetestuj ruch."),
          tip("Kontroler nie deformuje", "Kość-kontroler ustaw jako niedeformującą. Deformacja ma zostać na właściwych kościach."),
          exercise("Ramię z IK", "Zbuduj ramię z 3 kości i steruj nim przez goal.", "Łokieć zgina się w jedną stronę", "Swivel angle działa", "Rig da się animować")
        ]),
        l("m-21","Biped, CAT i rig postaci",20,75,"Gotowy rig to szybszy start, ale trzeba go zrozumieć.",[
          lead("Biped i CAT dają gotowe szkielety postaci. Ty decydujesz o proporcjach, siatce i sposobie przypięcia."),
          list("Biped tworzy hierarchię ciała z kontrolkami.","CAT oferuje elastyczne rigi i presety.","Skin lub Physique przypina siatkę do szkieletu.","Testuj 3 pozy: neutralną, skrajną i dynamiczną."),
          steps("Utwórz Biped i ustaw proporcje.","Dopasuj kości do siatki.","Dodaj Skin i przypisz kości.","Popraw wagi w newralgicznych miejscach.","Przetestuj pozy i zapisz wersję riga."),
          note("Nie zaczynaj od twarzy", "Najpierw ciało i czytelny ruch. Mimika to osobny etap — morphery lub osobny rig twarzy."),
          quote("Rig jest dobry wtedy, gdy animator zapomina, że go używa.", "Zasada warsztatu"),
          exercise("Postać gotowa do ruchu", "Przygotuj prostą postać z Biped lub CAT.", "Minimum 3 testowe pozy", "Skin poprawnie przypisany", "Czytelne nazwy i warstwy")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: rigging",
      questions: [
        { q:"Co robi modyfikator Skin?", options:["Tworzy materiał", "Przypisuje siatkę do kości", "Renderuje scenę", "Ustawia kamerę"], answer:1, explain:"Skin wiąże wierzchołki siatki z kośćmi i ich wagami." },
        { q:"Do czego służy IK Goal?", options:["Do UV", "Jako cel, do którego dąży łańcuch IK", "Do zapisu pliku", "Do zmiany renderera"], answer:1, explain:"Solver liczy kąty, żeby koniec łańcucha trafił w goal." },
        { q:"Co kontroluje Swivel Angle?", options:["Kolor światła", "Kierunek zgięcia stawu", "Liczbę klatek", "Rozdzielczość"], answer:1, explain:"Swivel Angle obraca płaszczyznę zgięcia kolana lub łokcia." },
        { q:"Co warto zrobić przed przypisaniem siatki do Biped?", options:["Dopasować kości do siatki", "Usunąć wszystkie materiały", "Wyłączyć viewport", "Dodać 10 kamer"], answer:0, explain:"Dopasowanie szkieletu do geometrii jest kluczowe dla deformacji." }
      ]
    }
  });
})();
