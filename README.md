FULL AI GENERATED PLATFORM at the moment!

Use with caution and at own risk

Dostępna w językach polskim i angielskim (przełącznik PL / EN w górnym pasku).

**Polski** | [English](README.en.md)

# WIZJA — akademia 3ds Maxa

Interaktywna, polskojęzyczna platforma do nauki 3ds Maxa — od pierwszej bryły po świadomy lookdev i render produkcyjny. Projekt jest w całości statyczny: działa z pliku `index.html`, bez budowania, bez npm i bez zewnętrznych obrazów.

## Języki (PL / EN)

- Przełącznik **PL | EN** w nagłówku strony głównej i w górnym pasku platformy zmienia język bez przeładowania strony.
- Wybrany język zapisuje się w `localStorage` pod kluczem `wizja-lang`; można też wymusić język parametrem `?lang=en` lub `?lang=pl`.
- Polskie i angielskie zestawy treści (10 kursów, 41 lekcji) są ładowane równolegle z plików PL i katalogu `assets/js/data/en/`; `i18n.js` podmienia aktywne zestawy danych i tłumaczy interfejs.
- Postęp, quizy i notatki (`wizja.v1`) są wspólne dla obu języków.

## Jak uruchomić

1. Otwórz `index.html` w przeglądarce (dwuklik lub `file:///.../3dsmax-academy/index.html`).
2. Kliknij **Zacznij za darmo** albo **Wejdź do platformy**.
3. Postęp, quizy i notatki zapisują się lokalnie w `localStorage` pod kluczem `wizja.v1`.

Nie jest potrzebny serwer lokalny. Wszystkie ścieżki są względne, a grafiki to SVG/CSS.

## Co zawiera platforma

- **10 kursów** i **41 lekcji** w dwóch ścieżkach:
  - **3ds Max 3D** — Fundamenty, Modelowanie hard-surface, Arch-viz i wnętrza, Animacja, Rigging i postacie.
  - **Render i produkcja** — Materiały PBR, Światło i render, Render produkcyjny, MAXScript, Projekt końcowy.
- Lekcje z blokami treści: teoria, skróty klawiszowe, ćwiczenia, ostrzeżenia i interaktywne demonstracje.
- **Quizy** (4 pytania na kurs) z wyjaśnieniami i zapisem najlepszego wyniku.
- **Piaskownica** z czterema narzędziami canvas:
  - kamera i głębia ostrości,
  - topologia i TurboSmooth,
  - setup świetlny 3-punktowy,
  - materiał PBR (roughness, metallic, kolor).
- **Panel nauki**: postęp, seria dni, XP, poziomy, rekomendacje.
- **Katalog kursów** z filtrami ścieżki, poziomu i wyszukiwaniem.
- **Odznaki** (12) i poziomy od Nowicjusza do Legendy.
- **Wyszukiwarka** (`Ctrl+K` lub `/`) po kursach i lekcjach.
- **Notatki** do każdej lekcji, zapisywane automatycznie.
- Pełna obsługa klawiatury w wyszukiwarce i nawigacja hash SPA.

## Struktura projektu

```
3dsmax-academy/
├─ index.html                  # landing
├─ platform.html               # aplikacja SPA
├─ README.md
└─ assets/
   ├─ css/
   │  └─ style.css             # design system, landing, platforma
   └─ js/
      ├─ data.js               # model danych, ścieżki, odznaki, helpery
      ├─ courses-max.js        # Fundamenty 3ds Maxa
      ├─ courses-max-2.js      # Modelowanie, Arch-viz
      ├─ courses-max-3.js      # Animacja, Rigging
      ├─ courses-render.js     # Materiały PBR
      ├─ courses-render-2.js   # Światło, Render, MAXScript
      ├─ courses-render-3.js   # Projekt końcowy
      ├─ icons.js              # zestaw ikon SVG
      ├─ tools.js              # interaktywne narzędzia canvas
      ├─ platform.js           # routing, widoki, quizy, postęp
      └─ landing.js            # renderowanie landingu
```

## Mapa kursów

| Ścieżka | Kurs | Lekcje |
| --- | --- | --- |
| 3ds Max 3D | Fundamenty 3ds Maxa | 5 |
| 3ds Max 3D | Modelowanie hard-surface | 4 |
| 3ds Max 3D | Arch-viz i wnętrza | 4 |
| 3ds Max 3D | Animacja i ruch | 4 |
| 3ds Max 3D | Rigging i postacie | 4 |
| Render i produkcja | Materiały i tekstury PBR | 4 |
| Render i produkcja | Światło i render | 4 |
| Render i produkcja | Render produkcyjny | 4 |
| Render i produkcja | MAXScript i automatyzacja | 4 |
| Render i produkcja | Projekt: wizualizacja produktu | 4 |

Łącznie: **10 kursów**, **41 lekcji**, około **39 godzin** materiału.

## Jak dodawać treść

Nowe kursy dopisuje się w plikach `courses-*.js` przez helpery z `window.WD`:

```js
c({
  id: "nowy-kurs",
  title: "Nowy kurs",
  // ...
  modules: [{ title: "Moduł", lessons: [ l("x-01", "Temat", 12, 40, "Streszczenie", [
    p("Akapit"),
    list("Punkt 1", "Punkt 2"),
    demo("camera")
  ]) ] }],
  quiz: { title: "Quiz", questions: [/* ... */] }
});
```

Dostępne bloki: `p`, `h`, `lead`, `list`, `steps`, `tip`, `warn`, `note`, `keys`, `quote`, `demo`, `exercise`.

Dostępne dema: `camera`, `topology`, `light`, `material`. Nowe demo wymaga funkcji w `tools.js` i wpisu w `DEMO_TITLES` w `platform.js`.

## Technologia

- Czysty HTML, CSS i JavaScript (klasyczne skrypty, bez modułów).
- Hash routing (`#/dashboard`, `#/course/:id`, `#/lesson/:id`, `#/quiz/:id`, `#/practice`, `#/badges`).
- `localStorage` jako jedyne źródło trwałego stanu.
- Canvas 2D do interaktywnych demonstracji.
- Brak zależności produkcyjnych i procesu budowania.

## Status

Wersja demonstracyjna. Wszystkie lekcje, quizy, odznaki i narzędzia działają lokalnie. Generowanie certyfikatów PDF nie jest częścią tego wydania.
