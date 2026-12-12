(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "swiatlo",
    title: "Światło i render",
    subtitle: "Fizyczne światło, HDRI i renderery — od setupu do wiarygodnego kadru.",
    level: "Średni",
    hours: 4,
    accent: "#fbbf24",
    palette: ["#fbbf24", "#f97316"],
    motif: "light",
    icon: "sun",
    description: "Naucz się świadomie oświetlać scenę w 3ds Maxie: od setupu trójpunktowego, przez HDRI, po wybór renderera i ustawienia jakości.",
    outcomes: ["Budujesz czytelny setup świateł.", "Używasz HDRI i światła otoczenia.", "Dobierasz renderer i ustawienia jakości."],
    modules: [
      { title: "Światło", lessons: [
        l("r-05","Światło trójpunktowe",16,60,"Key, fill i rim to alfabet oświetlenia.",[
          lead("Dobre światło nie polega na dodaniu wielu lamp. Polega na decyzji, co ma być najjaśniejsze, a co ma zniknąć w cieniu."),
          demo("light"),
          list("Key rysuje formę i rzuca główny cień.","Fill odsłania cienie po stronie przeciwnej.","Rim oddziela obiekt od tła.","Softbox daje miękkie cienie, small source — ostre."),
          steps("Ustaw key pod kątem 30–45° do kamery.","Dodaj fill o mocy ok. 1/3 key.","Dodaj rim z tyłu obiektu.","Wyłącz każdą lampę po kolei i obserwuj, co znika."),
          tip("Najpierw jeden cień", "Zanim dodasz kolejne światła, sprawdź, czy sam key daje czytelną formę. Reszta ma tylko pomagać."),
          exercise("Setup studyjny", "Zbuduj klasyczne światło trójpunktowe do prostego obiektu.", "Key rysuje formę", "Fill nie zabija cienia", "Rim oddziela obiekt od tła")
        ]),
        l("r-06","HDRI i światło otoczenia",16,60,"HDRI to całe otoczenie w jednym pliku.",[
          lead("Mapa HDRI daje realistyczne odbicia i miękkie światło otoczenia. To najszybszy sposób, żeby scena przestała wyglądać „pustkowo”."),
          list("Dome Light lub Environment Map wczytuje HDRI.","Obrót HDRI zmienia kierunek światła i odbić.","Exposure i GI odpowiadają za jasność pośrednią.","Nie każda scena potrzebuje HDRI — czasem wystarczy gradient."),
          steps("Wczytaj HDRI jako środowisko.","Obróć mapę tak, żeby światło padało z sensownej strony.","Dostrój intensywność i exposure.","Dodaj własne światło, jeśli HDRI daje za mało kontrastu."),
          warn("HDRI to nie magia", "Samo wczytanie mapy nie gwarantuje dobrego obrazu. Liczy się kierunek światła i to, co odbija się w materiale."),
          exercise("Scena w HDRI", "Oświetl obiekt wyłącznie HDRI, a potem dodaj jedno światło konturowe.", "Odbicia są czytelne", "Kierunek światła ma sens", "Obiekt nie zlewa się z tłem")
        ]),
        l("r-07","V-Ray, Corona, Arnold — który renderer?",16,60,"Renderer to narzędzie, nie religia.",[
          lead("V-Ray, Corona i Arnold mają inne mocne strony, ale zasady świata są te same. Wybór zależy od projektu, zespołu i sprzętu."),
          list("V-Ray: elastyczność i duży ekosystem.","Corona: prostota i szybki lookdev arch-viz.","Arnold: spójność z pipeline'em filmowym.","Wszystkie obsługują PBR, GI i denoise."),
          steps("Ustaw renderer w Render Setup.","Sprawdź jednostki i skalę sceny.","Zrób test na małej rozdzielczości.","Porównaj czas i charakter światła, nie tylko liczbę sampli."),
          tip("Nie zmieniaj renderera w połowie projektu", "Każdy ma inne materiały i ustawienia. Zmiana na końcu oznacza przepisanie połowy sceny."),
          exercise("Test renderera", "Wyrenderuj ten sam kadr w dwóch rendererach i porównaj czas oraz look.", "Ten sam kadr i światło", "Zapisane ustawienia", "Wnioski: czas, szum, charakter")
        ]),
        l("r-08","Ustawienia renderu i denoise",16,60,"Więcej sampli nie zawsze znaczy lepiej.",[
          lead("Jakość renderu to kompromis: czas, szum i detal. Denoise potrafi uratować kadr, ale potrafi też zjeść drobne tekstury."),
          list("Samples kontrolują szum, nie ostrość.","Denoise najlepiej działa na umiarkowanym szumie.","Clamp i exposure pomagają opanować przepalenia.","Zapisuj ustawienia testowe osobno od finalnych."),
          steps("Ustaw rozdzielczość testową 50%.","Zrób render z niskimi samplami i denoise.","Zwiększ samples tylko tam, gdzie widać szum.","Porównaj detal przed i po denoise."),
          warn("Denoise na siłę", "Zbyt agresywny denoise wygładza fakturę i tworzy plastikowe plamy. Lepiej dodać trochę szumu niż stracić detal."),
          exercise("Render testowy", "Znajdź minimalne ustawienia, które dają czysty obraz bez utraty detalu.", "Test w 50% rozdzielczości", "Denoise pod kontrolą", "Zapisane ustawienia finalne")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: światło i render",
      questions: [
        { q:"Do czego służy światło fill?", options:["Do rzucania głównego cienia", "Do odsłonięcia cieni po przeciwnej stronie", "Do renderu", "Do modelowania"], answer:1, explain:"Fill uzupełnia światło key i odsłania cienie." },
        { q:"Co daje HDRI?", options:["Tylko kolor tła", "Światło otoczenia i odbicia", "Nową siatkę", "Skrypt"], answer:1, explain:"HDRI dostarcza zarówno oświetlenie, jak i odbicia otoczenia." },
        { q:"Co kontrolują samples w renderze?", options:["Ostrość tekstury", "Poziom szumu", "Liczbę obiektów", "Kolor światła"], answer:1, explain:"Więcej sampli zmniejsza szum, ale wydłuża render." },
        { q:"Kiedy denoise jest ryzykowny?", options:["Gdy szum jest umiarkowany", "Gdy jest zbyt agresywny i zjada detal", "Gdy render jest mały", "Nigdy"], answer:1, explain:"Zbyt mocny denoise wygładza faktury i tworzy plamy." }
      ]
    }
  });

  c({
    id: "rendering",
    title: "Render produkcyjny",
    subtitle: "Kamera, lookdev, passes i finalny output — render gotowy do publikacji.",
    level: "Zaawansowany",
    hours: 4,
    accent: "#22d3ee",
    palette: ["#22d3ee", "#6366f1"],
    motif: "render",
    icon: "camera",
    description: "Domknij obraz w 3ds Maxie: świadoma kamera, materiały produkcyjne, render passes i publikacja bez kompromisów.",
    outcomes: ["Ustawiasz kamerę i kadr pod finalny render.", "Budujesz materiały odporne na zbliżenia.", "Pracujesz z passes i outputem."],
    modules: [
      { title: "Produkcja", lessons: [
        l("r-09","Kamera produktowa",16,60,"Kamera decyduje, co widz i w jakiej skali.",[
          lead("Ogniskowa, odległość i wysokość kamery zmieniają proporcje obiektu. To decyzja kompozycyjna, nie techniczna."),
          demo("camera"),
          list("Długa ogniskowa spłaszcza perspektywę i porządkuje produkt.","Krótka ogniskowa dramatyzuje, ale zniekształca.","Wysokość kamery zmienia, czy obiekt dominuje, czy jest neutralny.","DOF prowadzi wzrok, ale nie może rozmyć kluczowego detalu."),
          steps("Ustaw kamerę na wysokości środka obiektu.","Wybierz ogniskową pod charakter kadru.","Włącz bezpieczną ramkę.","Sprawdź kadr w proporcji docelowej, nie tylko w viewporcie."),
          keys([["C","Widok kamery"],["Shift+F","Bezpieczna ramka"],["Ctrl+C","Dopasuj kamerę do widoku"]]),
          tip("Najpierw kadr, potem światło", "Światło ustawiaj pod konkretny kadr. Inaczej będziesz poprawiać setup po każdej zmianie kamery."),
          exercise("Kadr produktowy", "Ustaw kamerę do zdjęcia produktowego z czytelną hierarchią.", "Kadr w proporcji docelowej", "Perspektywa bez zniekształceń", "Obiekt ma oddech w ramce")
        ]),
        l("r-10","Lookdev i materiały produkcyjne",18,70,"Materiał ma wyglądać dobrze także z 20 cm.",[
          lead("Lookdev to nie jednorazowy shader. To sprawdzenie, jak materiał reaguje na światło, kąt i zbliżenie."),
          demo("material"),
          list("Mikrofaza łapie światło na krawędzi.","Roughness map łamie idealną gładkość.","Normal map dodaje detal bez geometrii.","Sprawdź materiał w trzech odległościach kamery."),
          steps("Zbuduj bazowy materiał PBR.","Dodaj mikrofazę do krawędzi.","Wstaw roughness map z delikatną zmiennością.","Sprawdź zbliżenie i szeroki kadr.","Porównaj z referencją w tym samym świetle."),
          warn("Materiał tylko z jednego kąta", "Materiał, który wygląda dobrze z jednej strony, może świecić jak plastik z innej. Oglądaj go w ruchu i pod różnymi kątami."),
          exercise("Materiał pod zbliżenie", "Dopracuj materiał, który wytrzymuje kadr z bliska.", "Mikrofaza na krawędzi", "Roughness ma zmienność", "Brak widocznego powtarzania tekstury")
        ]),
        l("r-11","Render passes i AOV",18,65,"Jeden render to nie wszystkie dane.",[
          lead("Render passes rozdzielają obraz na składowe: kolor, cień, odbicia, AO. Dzięki temu poprawiasz obraz bez ponownego renderowania sceny."),
          list("Beauty to gotowy obraz.","AO i Shadow pomagają dopracować kontakt i ciężar.","Reflection i Refraction przydają się w szkle i metalu.","Zapisz passes w formacie, który nie traci zakresu — np. EXR."),
          steps("Włącz Render Elements w Render Setup.","Dodaj AO, Shadow i Reflection.","Wyrenderuj scenę i sprawdź każdy element.","Złóż je w postprodukcji lub w Compositorze."),
          warn("Passy „na zapas”", "Każdy element zwiększa pamięć i czas. Włączaj tylko te, których naprawdę użyjesz."),
          exercise("Trzy passes", "Wyrenderuj scenę z Beauty, AO i Shadow i porównaj, co wnosi każdy z nich.", "Passy widoczne w outputcie", "Zapis bez przepaleń", "Wnioski do korekty")
        ]),
        l("r-12","Finalny render i publikacja",16,60,"Ostatnie 10% pracy decyduje, jak obraz jest odbierany.",[
          lead("Final to nie tylko wyższa rozdzielczość. To spójny kadr, sensowny format i wersja, którą można pokazać."),
          list("PNG 8/16-bit do prezentacji, EXR gdy potrzebujesz danych.","Ustal proporcje kadru przed finalnym renderem.","Delikatny grain i vignette pomagają, ale nie ratują złego światła.","Zapisz wersję roboczą i finalną — porównanie uczy najwięcej."),
          steps("Ustaw rozdzielczość i proporcję docelową.","Włącz denoise i sprawdź, czy nie zjada detalu.","Wyrenderuj final i obejrzyj go w skali 100%.","Zapisz plik z czytelną nazwą wersji."),
          note("Konsekwencja wygrywa", "Seria trzech kadrów w spójnym świetle i kolorze wygląda lepiej niż jeden efektowny render bez kontekstu."),
          exercise("Gotowy render", "Oddaj finalny render z podpisem: cel, format i decyzje świetlne.", "Jeden finalny plik", "Kadr w proporcji docelowej", "Krótki opis decyzji")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: render produkcyjny",
      questions: [
        { q:"Co daje długa ogniskowa w zdjęciu produktowym?", options:["Silne zniekształcenie", "Spłaszczenie perspektywy i porządek", "Brak ostrości", "Szum"], answer:1, explain:"Długa ogniskowa zmniejsza zniekształcenia i porządkuje proporcje." },
        { q:"Po co używać roughness map?", options:["Żeby zmienić siatkę", "Żeby wprowadzić zmienność odbić", "Żeby dodać kamerę", "Żeby wyłączyć cień"], answer:1, explain:"Mapa roughness łamie idealną gładkość powierzchni." },
        { q:"Do czego służą render passes?", options:["Do modelowania", "Do osobnej korekty składowych obrazu", "Do zmiany renderera", "Do UV"], answer:1, explain:"Passy rozdzielają obraz na elementy, które można korygować osobno." },
        { q:"Kiedy EXR ma przewagę nad PNG?", options:["Gdy potrzebujesz większego zakresu tonalnego", "Zawsze, bo jest mniejszy", "Tylko do modelowania", "Nigdy"], answer:0, explain:"EXR przechowuje więcej danych, co przydaje się w postprodukcji." }
      ]
    }
  });

  c({
    id: "skryptowanie",
    title: "MAXScript i automatyzacja",
    subtitle: "Napisz pierwszy skrypt, który robi za Ciebie powtarzalną robotę.",
    level: "Zaawansowany",
    hours: 3.5,
    accent: "#a78bfa",
    palette: ["#a78bfa", "#f472b6"],
    motif: "script",
    icon: "type",
    description: "Poznaj MAXScript od pierwszego polecenia do własnego narzędzia: zmienne, pętle, funkcje i makra, które przyspieszają pracę.",
    outcomes: ["Piszesz i uruchamiasz proste skrypty.", "Manipulujesz sceną z poziomu kodu.", "Pakujesz skrypt w makro lub własne narzędzie."],
    modules: [
      { title: "MAXScript", lessons: [
        l("r-13","Pierwszy skrypt w MAXScript",14,55,"Jedna linia kodu też jest automatyzacją.",[
          lead("MAXScript to wbudowany język 3ds Maxa. Nie musisz być programistą, żeby napisać skrypt, który oszczędza dziesięć kliknięć dziennie."),
          list("Listener (F11) pokazuje wynik i przyjmuje polecenia.","MAXScript Editor otwierasz z Utilities lub przez New Script.","Znak $ odnosi się do zaznaczonego obiektu.","Każde polecenie można wykonać ręcznie i zapisać jako kod."),
          steps("Otwórz MAXScript Listener (F11).","Wpisz box() i naciśnij Enter.","Sprawdź, jaki obiekt pojawił się w scenie.","Zapisz polecenie w nowym skrypcie i uruchom."),
          keys([["F11","MAXScript Listener"],["Ctrl+E","Uruchom skrypt"],["Ctrl+S","Zapisz skrypt"]]),
          tip("Nagrywaj, nie zgaduj", "Włącz Macro Recorder i wykonaj operację ręcznie. Otrzymasz gotowy kod, który możesz uprościć."),
          exercise("Pierwszy obiekt z kodu", "Utwórz skrypt, który dodaje pudełko o zadanych wymiarach.", "Skrypt uruchamia się bez błędu", "Obiekt ma nazwę", "Wymiary są parametrami")
        ]),
        l("r-14","Zmienne, pętle i funkcje",16,60,"Kod zaczyna być użyteczny, gdy przestaje być jednorazowy.",[
          lead("Zmienna przechowuje wartość, pętla powtarza operację, a funkcja nadaje jej nazwę. To trzy rzeczy, które zmieniają skrypt w narzędzie."),
          list("Zmienne deklarujesz przez znak równości: x = 10.","for obj in selection do — pętla po zaznaczonych obiektach.","fn nazwa argumenty = (...) definiuje funkcję.","print i format pokazują wynik w Listenerze."),
          steps("Zapisz listę obiektów w zmiennej.","Przejdź pętlą po kolekcji i zmień wysokość każdego obiektu.","Opakuj operację w funkcję z parametrem.","Wywołaj funkcję dla różnych wartości."),
          warn("Nazwy bez znaczenia", "a, b, c działają, ale po tygodniu nic nie mówią. Nazywaj zmienne funkcją, np. wallHeight, offsetX."),
          exercise("Pętla po zaznaczeniu", "Napisz skrypt, który przesuwa każde zaznaczone pudełko o 10 jednostek w górę.", "Działa dla wielu obiektów", "Nie modyfikuje innych obiektów", "Wynik widać w Listenerze")
        ]),
        l("r-15","Skrypt, który zmienia scenę",16,65,"Automatyzacja ma sens, gdy dotyka prawdziwej pracy.",[
          lead("Najlepsze skrypty rozwiązują konkretny problem: ustawiają pivot, zmieniają nazwy, rozstawiają obiekty albo przygotowują scenę do eksportu."),
          list("$.pos, $.rotation i $.scale to transformacje obiektu.","$.name zmienia nazwę.","collect i filter pozwalają wybrać obiekty według reguły.","Undo zapisuje operację jako jeden krok."),
          steps("Wybierz obiekty do przetworzenia.","Zbuduj listę przez filter lub collect.","W pętli zmień nazwę i pivot każdego obiektu.","Sprawdź efekt i cofnij, żeby przetestować ponownie."),
          tip("Zawsze testuj na kopii", "Skrypt, który zmienia całą scenę, uruchamiaj najpierw na trzech obiektach. Dopiero potem na całym pliku."),
          exercise("Porządki w scenie", "Napisz skrypt, który zmienia nazwy zaznaczonych obiektów i ustawia ich pivot na podstawie.", "Nazwy według wzorca", "Pivot na dole bryły", "Operacja jest cofalna")
        ]),
        l("r-16","Własne narzędzie i makro",18,70,"Skrypt, który ma przycisk, staje się narzędziem.",[
          lead("Makro pozwala uruchomić skrypt jednym kliknięciem lub skrótem. To różnica między kodem w szufladzie a narzędziem, którego naprawdę używasz."),
          list("macroScript tworzy polecenie dostępne w 3ds Maxie.","Możesz przypisać skrót lub dodać przycisk do toolbara.","Rollout buduje prosty interfejs z polami i przyciskami.","Dobry skrypt ma opis, wersję i zabezpieczenie przed błędem."),
          steps("Opakuj działający skrypt w macroScript.","Nadaj nazwę, kategorię i opis.","Dodaj skrót klawiszowy lub przycisk.","Przetestuj w nowej scenie."),
          note("Narzędzie ma być nudne", "Najlepsze narzędzia są przewidywalne. Zamiast efektownego interfejsu zrób trzy pola, które robią dokładnie to, co trzeba."),
          exercise("Własne makro", "Zamień skrypt porządkujący scenę w makro z przyciskiem.", "Makro widoczne w 3ds Maxie", "Ma czytelną nazwę i opis", "Działa w nowej scenie")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: MAXScript",
      questions: [
        { q:"Do czego służy MAXScript Listener?", options:["Do renderu", "Do wpisywania poleceń i podglądu wyniku", "Do modelowania", "Do UV"], answer:1, explain:"Listener przyjmuje polecenia i pokazuje ich wynik." },
        { q:"Co robi pętla for obj in selection do?", options:["Tworzy kamerę", "Powtarza operację dla zaznaczonych obiektów", "Zmienia renderer", "Zapisuje plik"], answer:1, explain:"Pętla przechodzi przez kolekcję zaznaczonych obiektów." },
        { q:"Po co używać funkcji?", options:["Żeby kod był dłuższy", "Żeby nazwać i wielokrotnie użyć operacji", "Żeby usunąć scenę", "Żeby zmienić kolor"], answer:1, explain:"Funkcja pakuje logikę w wielokrotnie używalny blok." },
        { q:"Co robi macroScript?", options:["Tworzy polecenie uruchamiane jednym kliknięciem", "Renderuje animację", "Zmienia siatkę", "Usuwa materiały"], answer:0, explain:"macroScript zapisuje skrypt jako polecenie dostępne w interfejsie." }
      ]
    }
  });
})();
