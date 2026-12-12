(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "projekt",
    title: "Projekt: wizualizacja produktu",
    subtitle: "Od briefu do finalnego renderu — pełny projekt w 3ds Maxie.",
    level: "Zaawansowany",
    hours: 4,
    accent: "#f59e4a",
    palette: ["#f59e4a", "#22d3ee"],
    motif: "hero",
    icon: "target",
    description: "Połącz wszystkie umiejętności w jeden projekt: brief, blokout, materiały, światło, kamera i finalny render produktu.",
    outcomes: ["Prowadzisz projekt od briefu do finalu.", "Podejmujesz świadome decyzje wizualne.", "Oddajesz spójny, gotowy do publikacji render."],
    modules: [
      { title: "Projekt końcowy", lessons: [
        l("r-17","Brief, referencje i moodboard",14,55,"Dobry render zaczyna się przed 3ds Maxem.",[
          lead("Brief to nie formalność. To odpowiedź na pytania: co sprzedajemy, do kogo, w jakim nastroju i w jakim formacie."),
          list("Zbierz 5–8 referencji: światło, materiały, kadry.","Zapisz, co dokładnie podoba Ci się w każdej.","Ustal proporcje i miejsce publikacji.","Zdefiniuj bohatera kadru i to, co ma zniknąć w tle."),
          steps("Zapisz cel projektu w jednym zdaniu.","Zbierz referencje do jednego folderu.","Wypisz 3 rzeczy, które chcesz osiągnąć.","Wypisz 3 rzeczy, których chcesz uniknąć."),
          tip("Referencja to nie kopia", "Nie kopiuj cudzego kadru. Wyciągnij z niego zasadę: kierunek światła, kontrast, rodzaj tła. Zastosuj ją do własnego obiektu."),
          exercise("Brief w jednej stronie", "Przygotuj brief: cel, odbiorca, format, nastrój i 5 referencji.", "Cel w jednym zdaniu", "Format i proporcja", "5 referencji z opisem")
        ]),
        l("r-18","Blokout i materiały",18,70,"Najpierw forma i skala, potem shadery.",[
          lead("Blokout chroni Cię przed przepracowaniem złego pomysłu. Dopiero gdy bryła i kadr działają, dodajesz materiały."),
          list("Zbuduj obiekt i otoczenie z prostych brył.","Ustaw kamerę i sprawdź kadr bez materiałów.","Dodaj materiały bazowe PBR.","Dopracuj mikrofazy i roughness dopiero na końcu."),
          steps("Zbuduj blokout obiektu i tła.","Ustaw kamerę w proporcji docelowej.","Zrób testowy render z szarymi materiałami.","Dodaj materiały i sprawdź je w tym samym świetle.","Zapisz wersję roboczą."),
          warn("Materiały przed formą", "Jeśli bryła jest zła, najlepszy shader tego nie ukryje. Kadr i sylwetka muszą działać w szarości."),
          exercise("Blokout z materiałami", "Zbuduj scenę, ustaw kadr i dodaj materiały bazowe.", "Kadr działa bez materiałów", "Materiały PBR są spójne", "Zapisana wersja robocza")
        ]),
        l("r-19","Światło, kamera i iteracje",18,70,"Dobry obraz powstaje z serii porównań.",[
          lead("Nie szukaj idealnego ustawienia w jednym podejściu. Zrób trzy warianty światła i porównaj je w tym samym kadrze."),
          demo("light"),
          list("Zacznij od jednego światła key.","Dodaj fill i rim tylko tam, gdzie pomagają.","Zmień ogniskową i wysokość kamery, żeby porównać proporcje.","Zapisuj każdą iterację jako osobny plik lub wersję."),
          steps("Ustaw key i zrób render testowy.","Dodaj fill i porównaj cień.","Dodaj rim i sprawdź separację od tła.","Zrób wariant z HDRI i bez.","Wybierz najlepszy i uzasadnij decyzję."),
          tip("Porównuj, nie zgaduj", "Renderuj warianty w tej samej rozdzielczości i zestawiaj obok siebie. Różnice widać dopiero w porównaniu."),
          exercise("Trzy warianty światła", "Wyrenderuj trzy wersje oświetlenia i wybierz najlepszą.", "Ten sam kadr", "Trzy różne charaktery światła", "Uzasadniony wybór")
        ]),
        l("r-20","Finalny render i prezentacja",18,70,"Projekt kończy się obrazem, nie plikiem .max.",[
          lead("Final to decyzja o formacie, rozdzielczości i sposobie prezentacji. Render, który nie jest pokazany w dobrym kontekście, traci połowę wartości."),
          list("Ustaw finalną rozdzielczość i proporcję.","Włącz denoise i sprawdź detal w 100%.","Zapisz wersję finalną oraz plik źródłowy.","Przygotuj krótki opis: cel, światło, materiały, decyzje."),
          steps("Ustaw finalne parametry renderu.","Wyrenderuj obraz w pełnej rozdzielczości.","Obejrzyj go w skali 100% i popraw błędy.","Zapisz plik z czytelną nazwą.","Dodaj opis projektu do portfolio."),
          keys([["F9","Render"],["Shift+Q","Render Setup"],["Ctrl+S","Zapisz scenę"]]),
          note("Spójność wygrywa", "Trzy kadry w jednym świetle i materiale wyglądają lepiej niż jeden efektowny render bez kontekstu."),
          exercise("Projekt gotowy", "Oddaj finalny render i krótki opis decyzji projektowych.", "Finalny render w pełnej rozdzielczości", "Plik źródłowy zapisany", "Opis celu i decyzji")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: projekt końcowy",
      questions: [
        { q:"Co powinien zawierać dobry brief?", options:["Tylko nazwę pliku", "Cel, odbiorcę, format i nastrój", "Listę błędów", "Ustawienia renderera"], answer:1, explain:"Brief porządkuje decyzje wizualne i techniczne." },
        { q:"Dlaczego blokout robi się przed materiałami?", options:["Żeby ukryć błędy", "Żeby najpierw sprawdzić formę i kadr", "Żeby przyspieszyć render", "Żeby usunąć światło"], answer:1, explain:"Forma i kadr muszą działać w szarości, zanim dodasz shadery." },
        { q:"Co jest bohaterem sceny produktowej?", options:["Przypadkowy obiekt", "Produkt / obiekt główny", "Tylko tło", "Liczba sampli"], answer:1, explain:"Światło i kompozycja powinny wspierać główny obiekt." },
        { q:"Jak najlepiej porównywać warianty światła?", options:["Z pamięci", "W tym samym kadrze i rozdzielczości obok siebie", "Tylko w viewporcie", "Nie porównywać"], answer:1, explain:"Porównanie w tych samych warunkach pokazuje realne różnice." }
      ]
    }
  });
})();
