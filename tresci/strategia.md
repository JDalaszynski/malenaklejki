# Strategia treści MałeNaklejki: listopad 2026 - luty 2027

Stan na 18.11.2026. Prowadzi agent `redaktor-tresci`, aktualizuje przy `/przeglad-tresci`. Zasady i procedury: `tresci/system.md`. Historia decyzji i analiz Faz 1-4: `blog-agent/strategy.md`, `blog-agent/plan.md`, `landing-agent/plan.md` - ten plik ich nie powtarza, tylko bierze z nich to, co dalej obowiązuje.

**Kierunek całej pracy: treść ma prowadzić ludzi do kreatora arkusza.** Każde zadanie w kolejce uzasadniam tym, co zmienia w drodze klienta od wyniku w Google albo odpowiedzi modelu AI do arkusza w koszyku. Jeśli niczego nie zmienia, nie trafia do kolejki.

## 1. Stan z danych

Search Console, 90 dni 18.08-15.11.2026, usługa `sc-domain:malenaklejki.pl`, odczyt API 18.11.2026:

| Grupa stron | Kliknięcia | Wyświetlenia | CTR | 28 dni: kliknięcia / wyświetlenia (poprzednie 28) |
| :--- | ---: | ---: | ---: | :--- |
| 34 wpisy | 287 | 29 412 | 1,0% | 70 / 9 658 (75 / 8 074) |
| Strona główna | 247 | 5 087 | 4,9% | 87 / 1 721 (80 / 1 602) |
| 11 landingów | 127 | 7 278 | 1,7% | 56 / 2 627 (44 / 2 101) |
| Pozostałe | 16 | 1 193 | 1,3% | 5 / 618 (8 / 430) |
| **Razem** | **677** | **42 970** | **1,6%** | **218 / 14 624 (207 / 12 207)** |

Ruch sprzedażowy (GA4 według strony wejścia i zamówienia według `landingPage`) jest w `tresci/frazy.json`, poza gitem. Wniosek z niego, bez liczb: zamówienia zaczynają się głównie na stronie głównej, a z treści - pojedynczo z landingów. Wpisy przynoszą wyświetlenia, prawie nie przynoszą arkuszy w koszyku.

## 2. Diagnoza w czterech punktach

**1. Wpisy są widoczne, ale nikt w nie nie klika.** Blog ma 68% wyświetleń serwisu i CTR 1%. Trzy przyczyny, w kolejności wagi:

- *Intencja.* Wpis o naklejkach w telefonie ma 7 764 wyświetlenia przy pozycji 7,3 i CTR 0,4%. Największe zapytanie to „jak zrobić naklejkę ze zdjęcia” (ok. 935 wyświetleń z wariantami): ludzie chcą naklejki cyfrowej w telefonie, a nasz wynik obiecuje wydruk. Ten sam mechanizm stoi za częścią ruchu na „naklejki na zdjęcia w telefonie”.
- *Długość tytułów.* Szablon wpisu dokleja „ - Blog MałeNaklejki”, więc 34 z 34 wpisów mają `title` od 69 do 98 znaków. Google ucina go albo przepisuje, a fraza ląduje w ucięciu (decyzja D1).
- *Brak odpowiedzi w pierwszym zdaniu.* 13 stron z rejestru i strona główna nie mają frazy głównej w pierwszym akapicie albo w opisie meta (skan `npm run tresci:frazy`).

**2. Google wybiera inne strony, niż zaplanowaliśmy.** Skan porównuje właściciela frazy z tym, co pokazuje Google:

| Fraza | Właściciel w bazie | Google pokazuje (wyświetlenia / pozycja) |
| :--- | :--- | :--- |
| wlepki na zamówienie | `/wlepki-na-zamowienie` (74 / 31,5) | wpis o wlepkach dla artystów (1 040 / 8,4) |
| jak zrobić naklejkę ze zdjęcia | wpis „naklejka ze zdjęcia” (53 / 9,0) | wpis o telefonie (633 / 9,0) |
| naklejki na słoiki z własnym nadrukiem | `/etykiety-na-sloiki` (41 / 18,1) | wpis o logo na słoikach (49 / 9,4) |
| naklejki z logo | `/naklejki-dla-firm` | wpis o logo na słoikach (44 / 3,5) |
| naklejki na zamówienie | strona główna (35 / 36,0) | filar „jak zamówić” (379 / 27,8) |

Wlepki to jedyny przypadek, który rozwiązuje się sam: w ostatnich 28 dniach landing wlepek urósł z 373 do 686 wyświetleń, a wpis spadł z 2 611 do 1 003 (część to sezon kibicowski). Zostawiam go bez zmian i sprawdzam w styczniu. Pozostałe mają zadania w kolejce.

**3. Landingi sprzedażowe stoją poza pierwszą stroną.** `/naklejki-foliowe` (poz. 18,3), `/naklejki-dla-firm` (21,8, 0 kliknięć na 531 wyświetleń), `/etykiety-na-sloiki` (23,7). To strony z ofertą i CTA nad linią zgięcia - każda pozycja w górę przekłada się na wejścia do kreatora bez pośrednika. Brakuje im linków z wpisów z kotwicą frazy i sekcji odpowiadających na pytania, które dziś obsługują wpisy.

**4. Treść kończy się na wpisie, nie w kreatorze.** Wpisy linkują głównie do dwóch filarów bloga, a nie do stron, które sprzedają. Od 18.11.2026 każdy wpis ma w rejestrze `filar` = strona, która odpowiada na pytanie zakupowe po lekturze (w większości landing), i link do niej w pierwszych akapitach wchodzi przy najbliższym zadaniu na wpisie.

## 3. Kierunki na trzy miesiące

Rytm Fazy 4 zostaje: **1-2 nowe strony i 3-4 realne aktualizacje miesięcznie**. Kolejność w `tresci/rejestr.json`, w panelu (MałeNaklejki → Treści) z promptem do każdej pozycji.

| # | Kierunek | Pozycje w kolejce | Dlaczego teraz |
| :--- | :--- | :--- | :--- |
| K1 | **Przechwycić kliknięcia** z wyświetleń, które już mamy: title, opis i pierwszy akapit pod prawdziwą intencję | 1, 3, 4, 5, 11, 12, 13 (+ D1) | Najtańszy zysk: zero nowych stron, efekt po 14-28 dniach |
| K2 | **Uporządkować właścicieli fraz** tam, gdzie Google wybiera inną stronę | 1, 5, 8, 10 | Dwie strony na jedną frazę dzielą siłę; decyzje zapisane w dzienniku |
| K3 | **Wyprowadzić landingi na pierwszą stronę**: sekcje pod pytania, tabele, linki z wpisów z kotwicą | 6, 7, 8 | Landing to najkrótsza droga do kreatora |
| K4 | **Konwersja do kreatora**: pierwszy ekran, tekst CTA, rozbrojone obawy | 2 (+ przy każdym zadaniu) | Strony z wejściami i bez koszyka |
| K5 | **Sezon**: święta do 5.12, Dzień Babci i Dziadka do 21.01, Walentynki od 5.01 | 2, 9, 10, 14 | Okna są stałe co roku |
| K6 | **GEO/AEO**: akapit-odpowiedź pod każdym H2, `pytania_ai` na landingach, `llms.txt` po publikacji | przy każdym zadaniu | Asystenci AI cytują fragmenty, nie strony |
| K7 | **Segment etykiet na butelki alkoholu** (od 11.12.2026, zlecenie Jakuba): hub `/etykiety-na-butelki`, wpis o prośbie do świadka, `/etykieta-na-whisky`; główne CTA to zapytanie, nie kreator; od 14.12 wątek wiodący to etykieta z generatora obrazów (ChatGPT, Gemini), którą przygotowujemy do druku, a formularz ma tylko e-mail i wiadomość. Pełna strategia: `tresci/strategia-etykiety-na-alkohol.md` | 12, 13, 16, 17, 18, 19 (+ D4-D6) | „etykiety na butelki” i „naklejki na butelki” po 1-10 tys. wyszukiwań, a dziś stoimy na nie z pozycji 24-41 bez kliknięć |

Nowe strony do lutego: `/prezent-dla-kociary` (opublikowany 28.11 na polecenie Jakuba, mimo harmonogramu bez nowych stron 29.11-24.12), `prezent-z-psem-lub-kotem` jako landing `/prezent-dla-psiary` (od 28.12) i `naklejki-walentynkowe` (okno 5-20.01.2027), a z segmentu K7 hub `/etykiety-na-butelki` i poradnik `/blog/jak-zrobic-etykiete-na-butelke` (opublikowane 14.12.2026 na polecenie Jakuba „przejdź do realizacji”, bez obietnic czekających na D6), wpis o świadku (od 1.02) i `/etykieta-na-whisky` (od 15.02) - rytm 1-2 nowe strony miesięcznie zostaje: styczeń walentynki i hub, luty świadek i whisky. Etykiety na kosmetyki i świece (B6) czekają, aż `/etykiety-na-sloiki` wyjdzie z pozycji 20+, żeby nie rozpraszać klastra. Pomysły bez danych (landing na laptopa, Z3 dla zniczy, gotowy zestaw dla graczy) wracają przy przeglądzie, gdy GSC pokaże popyt.

### Seria wiosenna 2027 (plan z 23.12.2026, zlecenie Jakuba)

Dwa nowe wpisy, oba w marcu. Styczeń (`/prezent-dla-psiary`, walentynki) i luty (świadek, whisky) mają już po dwie nowe strony, a rytm to 1-2 miesięcznie (decyzja 7). Jeśli luty się przesunie, pierwszeństwo ma wpis komunijny, bo ma sztywny sezon, a whisky może przejść na kwiecień.

| Miejsce | Wpis | Fraza główna | Filar | Okno | Popyt (Planer 23.12.2026, PL, gru 2025 - lis 2026) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 20 | `/blog/naklejki-komunijne` | naklejki komunijne | `/fotonaklejki` | 1-20.03.2027 | „naklejki komunijne” i „naklejki na ciasto komunia” po 100-1 tys., „podziękowania dla gości komunia” 1-10 tys. |
| 21 | `/blog/etykiety-na-miod` | etykiety na miód | `/etykiety-na-sloiki` | 15.03-30.04.2027 | „etykiety na miód”, „…personalizowane” i „naklejki na miód” po 100-1 tys., „etykieta na miód wymagania” 10-100 |

Dlaczego te dwa: komunia i chrzest nie mają strony, sezon to maj, a wpis daje landingowi `/fotonaklejki` (poz. 6,3) nową okazję. Miód ma wyraźną intencję zakupową i pytanie „co musi być na etykiecie”, na które odpowiadamy z urzędowego źródła, a jego filar `/etykiety-na-sloiki` wyszedł z poz. 23,7 na 14,7 i potrzebuje wsparcia, żeby wejść na pierwszą stronę. Oba tematy pokazują to samo, w czym arkusz jest mocny: kilka różnych wzorów w krótkiej serii. Wpisy linkują do siebie przez słoiczek z miodem jako podziękowanie dla gości.

Trzy tematy załatwia poprawa istniejącej strony, bo nowy wpis podzieliłby intencję: „naklejki na ciasto weselne” i „naklejki na koperty” na wpisie ślubnym (miejsce 16, od 1.02), „naklejki na wymiar” na `/naklejki-die-cut` (13, od 27.01), „naklejki na laptopa” na istniejącym wpisie (12).

Odrzucone 23.12.2026:

- **Naklejki na kask** (1-10 tys.): `facts.md` nie mówi nic o wypukłej skorupie ani o kleju i kasku, a producenci kasków ostrzegają przed naklejaniem. Czeka na D7.
- **Kubek, bidon, termos** (po 100-1 tys.): powierzchnia walcowa i mycie bez faktów w `facts.md`; bidon dziecięcy zostaje pomysłem na lipiec 2027.
- **Wieczór panieński** (10-100): wyniki i podpowiedzi to głównie etykiety na butelki, a segment K7 ma już świadka i whisky.
- **Urodziny dziecka** (100-1 tys., wersje personalizowane brak danych): tanie gotowe paczki, na Allegro 23.12 zero kupujących naklejki z imieniem. Roczek jest częścią wpisu komunijnego.
- **Walizka** (1-10 tys.): gotowe paczki wzorów i ścieranie, którego nie obiecujemy.
- **Naklejki patriotyczne** (100-1 tys.): gotowe wzory i symbole chronione.
- **Naklejki na sprzedaż**: brak danych w Planerze, 16 wyświetleń w GSC.
- **Drugi wpis o kodach QR i wpis do `/prezent-dla-kociary`**: powieliłyby intencję landingów.

Kwiecień ma jedno wolne miejsce. Kandydaci: kask (jeśli D7 = tak) albo etykiety na kosmetyki i świece (B6). Warunek B6 jest spełniony (`/etykiety-na-sloiki` poz. 14,7, a miało wyjść z 20+), popyt też: „etykiety na świece” i „etykiety na kosmetyki” po 100-1 tys. Decyzja o wznowieniu przy najbliższym `/przeglad-tresci`.

## 4. Decyzje Jakuba

| # | Decyzja | Rekomendacja | Co da |
| :--- | :--- | :--- | :--- |
| D1 | Szablon `title` wpisów (`src/app/blog/[slug]/page.tsx`) | Pole `seoTitle` we frontmatterze (opcjonalne) i dopisek „ - Blog MałeNaklejki” tylko wtedy, gdy całość mieści się w 60 znakach. H1 i `headline` zostają z `title`. Zmiana 3 linii, bez zmiany wyglądu stron | 34 tytuły wpisów mieszczą się w wyniku; zadania CTR na wpisach działają w pełni |
| D2 | Właściciel frazy „naklejki na zamówienie” (P4.2.16, krok 2) | Strona główna: fraza w H1 albo leadzie i w opisie meta, filar zostaje poradnikiem „jak zamówić”. Filar stoi na 27,8 od 6 tygodni po kroku 1 (19.10) - warunek kroku 2 jest spełniony | Najważniejsza fraza handlowa trafia na stronę z kreatorem |
| D3 | Data graniczna zamówień przed świętami (P4.3.0) | Bez zmian w tej rekomendacji - `blog-agent/strategia-swieta-2026.md` §12 | Pozycja 9 (hub świąteczny) zamknięta 10.12.2026 bez daty: dostał tylko link do `/naklejki-swiateczne`. Na sezon 2026 za późno; decyzja wraca przed świętami 2027 |
| D4 | Warunki zapytania o etykietę na butelkę (segment K7) | **Przyjęte 11.12.2026.** Biały obrys, ułożenie na arkuszu i prosty napis (imię, wiek, data, pytanie) na grafice albo zdjęciu klienta bez dopłaty do arkusza 59 zł; projekt od zera dalej przez `/zamow-projekt`. Odpowiedź w ciągu 1 dnia roboczego. Po 10 pierwszych zapytaniach policzyć czas pracy i wrócić do decyzji | Hub i `/etykieta-na-whisky` mogą obiecać przygotowanie pliku; pojedyncza etykieta nie przegrywa ceną z Allegro przez dopłatę |
| D5 | Formularz zapytania na stronach segmentu K7 (nowy komponent i rodzaj wiadomości w `src/app/actions/contact.ts`) | **Przyjęte i zbudowane 11.12.2026:** komponent `LabelInquiryForm` (`src/components/contact/`), akcja `sendLabelInquiry`, rodzaj „Etykieta na butelkę” w `/admin/formularz`. Pola: e-mail, okazja, butelka i pojemność, tekst na etykiecie, czy jest grafika albo zdjęcie, uwagi; zapis w `formMessages` jako „etykieta” z adresem strony, widoczny w `/admin/formularz`; kotwica `#zapytanie` | Główne CTA segmentu i pomiar zapytań według strony. Bez niego zostaje `/zamow-projekt` (projekt od 100 zł - inna oferta) |
| D6 | Fakty o etykietach na butelki (`facts.md`) | Potwierdzić: (a) walcowa część butelki tak, szyjka i bark nie; (b) zamrażarka, kubełek z lodem, skroplona woda; (c) maksymalny wymiar naklejki 19 cm | FAQ i sekcja „jak zmierzyć butelkę” w hubie bez zgadywania |
| D7 | Naklejki na kask: czy i jak o nich pisać (`facts.md`), zadane 23.12.2026 | Najpierw próba na własnym kasku: mała naklejka i większa na wypukłej skorupie, po tygodniu sprawdzić brzegi. Jeśli trzyma: piszemy tylko o małych naklejkach, z zastrzeżeniem „sprawdź instrukcję kasku, producent może zabronić naklejania”, bez słowa o bezpieczeństwie. Jeśli nie: tematu nie ma, a zdanie o kasku znika z wpisu o motocyklach | „naklejki na kask” i „naklejki na kask motocyklowy” po 1-10 tys. (Planer 23.12.2026): wpis `/blog/naklejki-na-kask` w kwietniu. Do poprawy niezależnie od decyzji: FAQ wpisu o motocyklach obiecuje, że naklejki na kasku „pozostaną całkowicie bezpieczne” |

Zmiany na stronie głównej i w szablonach agent robi tylko po wyraźnym „tak” (`tresci/system.md`, sekcja 7).

## 5. Mierniki

Mierniki Fazy 4 (`blog-agent/strategy.md` §7) mają termin 30.11.2026 i zostają. Dochodzą trzy, liczone przy każdym `/przeglad-tresci` z `tresci/frazy.json`:

| Miernik | 18.11.2026 (90 dni) | Kierunek |
| :--- | ---: | :--- |
| CTR wpisów | 1,0% | w górę po K1 i D1 |
| Udział landingów w kliknięciach (bez strony głównej) | 30% (127 z 430) | w górę po K3 |
| Strony z sygnałem „Google pokazuje inną stronę” | 5 | w dół po K2 |
| Opłacone zamówienia, których wizyta zaczęła się na treści z rejestru | liczone od 3.11 (poza gitem) | w górę po K4 |

Nie mierzę liczby opublikowanych stron (zasada Fazy 4). Efekty oceniam według horyzontów z `tresci/system.md`, sekcja 9.
