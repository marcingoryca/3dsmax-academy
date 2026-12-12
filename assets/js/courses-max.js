(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "fundamenty",
    title: "Fundamenty 3ds Maxa",
    subtitle: "Interfejs, nawigacja i pierwszy model — bez zgadywania.",
    level: "Podstawy",
    hours: 4,
    accent: "#00b8a3",
    palette: ["#00b8a3", "#38bdf8"],
    motif: "origin",
    icon: "compass",
    description: "Poznaj logikę 3ds Maxa: viewporty, Command Panel, transformacje i Editable Poly. To fundament pod całą dalszą pracę.",
    outcomes: ["Swobodnie poruszasz się po interfejsie.", "Ustawiasz jednostki i organizujesz scenę.", "Modelujesz proste formy w Editable Poly."],
    modules: [
      { title: "Start w 3ds Maxie", lessons: [
        l("m-01","Interfejs, który ma sens",14,50,"3ds Max wygląda gęsto, ale ma jasną logikę.",[
          lead("Większość pracy dzieje się w trzech miejscach: viewporty, Command Panel i pasek narzędzi. Reszta to skróty i konsekwencja."),
          list("Command Panel to Create, Modify, Hierarchy, Motion, Display i Utilities.","Viewporty pokazują scenę z różnych stron.","Quad menu (prawy przycisk) daje najczęstsze polecenia pod kursorem.","Time slider i track bar dotyczą animacji, nie modelowania."),
          steps("Ustaw jednostki: Customize → Units Setup → Metric → Meters.","Włącz autosave i sprawdź folder backupu.","Ustaw workspace pod swój monitor.","Zapisz startowy plik jako scene_start.max."),
          keys([["Q","Select"],["W","Move"],["E","Rotate"],["R","Scale"],["Alt+W","Maksymalizuj viewport"],["Ctrl+S","Zapisz"]]),
          tip("Prawy przycisk to skrót", "Quad menu jest szybsze niż szukanie polecenia w menu. Po tygodniu pracy używasz go odruchowo."),
          warn("Nie modeluj w losowych jednostkach. Wizualizacja bez skali to kłopoty ze światłem, kamerą i proporcjami."),
          exercise("Konfiguracja startowa", "Przygotuj 3ds Maxa do pracy i zapisz scene_start.max.", "Jednostki ustawione na metry", "Autosave włączony", "Czytelny workspace")
        ]),
        l("m-02","Nawigacja i viewporty",14,50,"Kamera to Twoje oczy. Nawigacja musi być odruchem.",[
          lead("Orbit, pan i zoom to trzy ruchy, które wykonujesz setki razy dziennie. Bez nich każda edycja jest walką."),
          list("Alt + środkowy przycisk myszy obraca widok.","Środkowy przycisk przesuwa widok.","Kółko myszy zoomuje.","Z kadruje zaznaczone obiekty, Alt+W maksymalizuje viewport.","Klawisze F, T, L, P przełączają widoki."),
          steps("Utwórz kilka pudeł w różnych miejscach.","Obejdź scenę dookoła bez utraty orientacji.","Przybliż detal i wróć do szerokiego kadru.","Zapisz ulubiony widok perspektywiczny."),
          keys([["Alt+MMB","Orbit"],["MMB","Pan"],["Z","Zoom Extents"],["Alt+W","Maksymalizacja"],["F / T / L / P","Widoki"]]),
          tip("Pracuj w perspektywie", "Widoki ortograficzne są dobre do wyrównywania, ale formę oceniaj w perspektywie. To tam zobaczy user."),
          exercise("Objazd sceny", "Zbuduj pięć pudeł i obejdź je dookoła, nie tracąc kadru.", "Płynny orbit", "Szybkie kadrowanie klawiszem Z", "Powrót do zapisanego widoku")
        ]),
        l("m-03","Obiekty, transformacje i pivot",16,55,"Każdy obiekt ma transformację i punkt odniesienia.",[
          lead("Move, rotate i scale zmieniają obiekt względem pivota. Źle ustawiony pivot potrafi zepsuć najprostszą operację."),
          list("Pivot to punkt, wokół którego obracasz i skalujesz.","Układ współrzędnych World, Local i View zmienia zachowanie osi.","Snap (S) pomaga ustawiać obiekty co do centymetra.","Reset XForm czyści historię transformacji."),
          steps("Utwórz Box i ustaw jego pivot na narożnik.","Obróć obiekt wokół nowego pivota.","Włącz snap i ustaw dwa obiekty idealnie obok siebie.","Zastosuj Reset XForm i sprawdź, czy nic się nie przesunęło."),
          warn("Skalowanie niejednorodne przed modyfikatorami", "Może rozjechać grubość ścian i chamfer. Zastosuj Reset XForm, zanim dodasz modyfikatory."),
          exercise("Zestaw klocków", "Zbuduj prosty zestaw brył wyrównanych do siatki.", "Pivot ustawiony świadomie", "Snap działa", "Brak przypadkowych obrotów")
        ]),
        l("m-04","Editable Poly od środka",18,65,"Prawdziwe modelowanie zaczyna się po Convert to Editable Poly.",[
          lead("Editable Poly daje dostęp do wierzchołków, krawędzi, granic, wielokątów i elementów. To pięć poziomów edycji jednej siatki."),
          list("Poziom 1: Vertex, 2: Edge, 3: Border, 4: Polygon, 5: Element.","Extrude wysuwa zaznaczenie, Inset zmniejsza je do środka.","Bevel łączy wysunięcie z fazowaniem.","Bridge łączy dwie granice nową geometrią."),
          steps("Utwórz Box i Convert to Editable Poly.","Wejdź w poziom Polygon (4).","Zaznacz górną ścianę i zrób Inset.","Wysuń ją Extrude i dodaj Bevel.","Przełącz na Vertex i popraw proporcje."),
          keys([["1–5","Poziomy podobiektów"],["Q","Select"],["Shift+Move","Klonuj"],["Ctrl+Z","Cofnij"]]),
          tip("Mniej klikania, więcej patrzenia", "Po każdym Extrude obróć widok i sprawdź sylwetkę. Modelowanie „na płasko” ukrywa błędy."),
          exercise("Pudełko z otworem", "Zrób bryłę z wgłębieniem i fazowaną krawędzią.", "Poprawny Inset", "Kontrolowany Extrude", "Bevel bez samoprzecięć")
        ]),
        l("m-05","Organizacja sceny i zapis",14,50,"Plik, w którym się nie gubisz, to połowa sukcesu.",[
          lead("Scena rośnie szybciej niż myślisz. Nazwy, warstwy i grupy oszczędzają godziny przy poprawkach."),
          list("Scene Explorer pokazuje hierarchię i pozwala filtrować.","Layers grupują obiekty logicznie, np. walls, furniture, lights.","Grupy są wygodne, ale utrudniają dostęp do wnętrza.","File → Archive pakuje scenę z teksturami."),
          steps("Nazwij wszystkie obiekty po funkcji.","Utwórz warstwy: architektura, meble, światło, kamery.","Zgrupuj powtarzalne elementy.","Zrób Archive i sprawdź, czy tekstury są w paczce."),
          note("Nazwy mają znaczenie", "Obiekt „Box023” nic nie mówi. „wall_kitchen_north” mówi wszystko — także współpracownikowi."),
          exercise("Porządek w pliku", "Uporządkuj scenę z poprzednich lekcji.", "Warstwy nazwane logicznie", "Brak obiektów bez nazwy", "Archive zawiera tekstury")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: fundamenty 3ds Maxa",
      questions: [
        { q:"Co robi Alt + środkowy przycisk myszy?", options:["Klonuje obiekt", "Obraca widok (orbit)", "Otwiera Material Editor", "Renderuje scenę"], answer:1, explain:"To domyślny skrót orbitu w viewporcie." },
        { q:"Do czego służy pivot?", options:["Do renderu", "Jako punkt odniesienia transformacji", "Do zapisu pliku", "Do UV"], answer:1, explain:"Pivot określa, wokół czego obraca się i skaluje obiekt." },
        { q:"Który poziom Editable Poly odpowiada wielokątom?", options:["1", "2", "4", "5"], answer:2, explain:"Poziom 4 to Polygon; 5 to Element." },
        { q:"Co robi File → Archive?", options:["Usuwa scenę", "Pakuje scenę wraz z assetami", "Zmienia renderer", "Konwertuje siatkę"], answer:1, explain:"Archive zbiera plik i zależności, np. tekstury." }
      ]
    }
  });
})();
