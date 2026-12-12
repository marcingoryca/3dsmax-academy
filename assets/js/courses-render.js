(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "materialy",
    title: "Materiały i tekstury PBR",
    subtitle: "Slate Material Editor, Physical Material i mapy, które reagują na światło.",
    level: "Podstawy+",
    hours: 4,
    accent: "#22d3ee",
    palette: ["#22d3ee", "#6366f1"],
    motif: "color",
    icon: "palette",
    description: "Naucz się budować materiały PBR w 3ds Maxie: od Physical Material, przez mapy, po spójny lookdev arch-viz.",
    outcomes: ["Budujesz materiały w Slate Material Editor.", "Rozumiesz mapy PBR i przestrzeń kolorów.", "Tworzysz wiarygodne szkło, metal i tkaninę."],
    modules: [
      { title: "PBR w 3ds Maxie", lessons: [
        l("r-01","Slate Material Editor i Physical Material",16,60,"Jeden dobry materiał zaczyna się od zrozumienia wejść.",[
          lead("Physical Material to nowoczesny standard PBR w 3ds Maxie. Większość realistycznych powierzchni zbudujesz właśnie na nim."),
          demo("material"),
          list("Slate Material Editor (M) pokazuje materiał jako graf.","Base Color to kolor/albedo, nie kolor odbić.","Roughness kontroluje rozmycie odbić.","Metalness rozdziela dielektryki i metale.","IOR i Normal map dopracowują realizm."),
          steps("Otwórz Slate Material Editor.","Utwórz Physical Material i przypisz do obiektu.","Ustaw Base Color, Roughness i Metalness.","Dodaj Normal Bump i sprawdź efekt w viewporcie."),
          keys([["M","Material Editor"],["Shift+M","Compact/Slate"],["F3","Wireframe/Shaded"]]),
          warn("Plastik zbyt gładki", "Roughness 0 i metalness 0 to nie „czysty plastik”, a dziwnie idealna powierzchnia. Realne materiały mają zmienność."),
          exercise("Trzy materiały", "Zrób plastik, metal i matową powierzchnię.", "Roughness dobrany świadomie", "Metalness nie jest losowy", "Materiały różnią się od siebie")
        ]),
        l("r-02","Mapy PBR i UVW",18,65,"Tekstura bez poprawnego UV to loteria.",[
          lead("Mapy PBR opisują kolor, mikrodetal i odbicia. Żeby działały, geometria musi mieć sensowne UVW."),
          list("Bitmapa to najczęstsze źródło map.","Base Color, Roughness i Normal to podstawowy zestaw.","Color space ma znaczenie: kolor i normalne nie są danymi liniowymi.","UVW Map i Unwrap UVW kontrolują mapowanie."),
          steps("Dodaj UVW Map do obiektu.","Dopasuj rozmiar i orientację gizma.","Wczytaj mapy przez Bitmap w Slate.","Sprawdź, czy Normal map nie jest przepalona."),
          warn("Zła przestrzeń kolorów", "Mapa normalna wczytana jako sRGB wygląda źle. Dane techniczne ustaw na Linear/Non-Color."),
          exercise("Materiał z mapami", "Zbuduj materiał z Base Color, Roughness i Normal.", "UVW poprawne", "Przestrzeń kolorów ustawiona", "Brak widocznego rozciągania tekstury")
        ]),
        l("r-03","Materiały arch-viz",18,65,"Szkło, metal, drewno i tkanina rządzą się różnymi zasadami.",[
          lead("W arch-vizie realizm bierze się z detalu: mikrofazy, zabrudzeń i subtelnej zmienności roughness."),
          list("Szkło: transmisja, IOR, brak metalness.","Metal: metalness 1 i kolor w Base Color.","Drewno: mapa koloru + normalna + zmienność roughness.","Tkanina: wysoki roughness i delikatna normalna."),
          steps("Zbuduj prosty materiał szklany.","Dodaj mikrofazę do krawędzi.","Zrób metal z zabrudzeniem w roughness.","Porównaj drewno matowe i lakierowane."),
          tip("Brud to realizm", "Idealnie czyste materiały wyglądają sztucznie. Delikatne zabrudzenia i nierówności robią ogromną różnicę."),
          exercise("Próbki materiałów", "Przygotuj 4 próbki: szkło, metal, drewno, tkanina.", "Szkło ma poprawne IOR", "Metal reaguje na otoczenie", "Drewno ma zmienność roughness")
        ]),
        l("r-04","Biblioteki i spójność",14,55,"Materiał raz zrobiony powinien działać w kolejnym projekcie.",[
          lead("Dobra biblioteka materiałów oszczędza dni. Nazwy, kategorie i spójne parametry to inwestycja."),
          list("Zapisuj materiały do biblioteki .mat.","Używaj nazw typu wood_oak_matte, nie Material #23.","Trzymaj wspólne mapy w jednym folderze.","Spójność koloru między kadrami buduje profesjonalny look."),
          steps("Uporządkuj materiały w scenie.","Zapisz najważniejsze do biblioteki.","Ustaw wspólne mapy i ścieżki.","Zrób testowy render próbek."),
          note("Spójność wygrywa", "Seria zdjęć w jednym świetle i materiale wygląda lepiej niż pojedynczy efektowny kadr bez kontekstu."),
          exercise("Własna biblioteka", "Zapisz 5 materiałów do biblioteki z czytelnymi nazwami.", "Nazwy opisują materiał", "Mapy są w jednym folderze", "Biblioteka otwiera się w nowej scenie")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: materiały",
      questions: [
        { q:"Co kontroluje Roughness?", options:["Kolor bazowy", "Rozmycie odbić", "Liczbę wielokątów", "Ekspozycję"], answer:1, explain:"Roughness decyduje, jak ostre czy rozmyte są odbicia." },
        { q:"Dlaczego Normal map powinna być w Linear/Non-Color?", options:["Bo to dane, nie kolor", "Bo jest ciężka", "Bo renderer tego wymaga zawsze", "Nie ma to znaczenia"], answer:0, explain:"Mapy normalne przechowują wektory, nie kolor sRGB." },
        { q:"Jak zrobić wiarygodny metal?", options:["Metalness 0 i wysoki roughness", "Metalness 1 i kolor w Base Color", "Tylko biały kolor", "Bez odbić"], answer:1, explain:"Metale odbijają zabarwione światło; metalness 1 to podstawa." },
        { q:"Po co zapisywać materiały do biblioteki?", options:["Żeby zwiększyć plik", "Żeby używać ich ponownie w innych projektach", "Żeby wyłączyć render", "Żeby usunąć UV"], answer:1, explain:"Biblioteka pozwala zachować spójność i oszczędzać czas." }
      ]
    }
  });
})();
