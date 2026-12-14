import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { LabelInquiryForm } from "@/components/contact/LabelInquiryForm";
import { SITE_OPEN_GRAPH, SITE_TWITTER } from "@/lib/siteMetadata";
import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Beer,
  Cake,
  Check,
  Clock,
  Gift,
  Heart,
  Mail,
  ShieldCheck,
  Sparkles,
  Upload,
  Wine,
} from "lucide-react";

const PAGE_PATH = "/etykiety-na-butelki";
const PAGE_URL = `https://www.malenaklejki.pl${PAGE_PATH}`;
const GUIDE_PATH = "/blog/jak-zrobic-etykiete-na-butelke";

/**
 * Zdjęcia z wpisów o nalewkach i o alkoholu na wesele (1024x1177, z paskiem logo):
 * kwadratowy kontener z `clip-path` chowa dolne 12% (landing-agent/rules.md §8, §11).
 */
const PHOTOS = {
  wino: {
    src: "/blog/naklejki-na-nalewki-domowe-jak-ozdobic-butelki-na-nalewki/naklejka-na-butelke-domowego-wina-w-piwniczce.jpeg",
    alt: "Butelka domowego wina z prostokątną etykietą z ilustracją winobrania w stylu obrazu, napisem i rocznikiem, na drewnianym stole obok winogron.",
  },
  wodka: {
    src: "/blog/personalizowane-naklejki-na-alkohol-wyjatkowy-dodatek-na-wesela-i-imprezy/personalizowane-naklejki-na-wodke-weselna.jpeg",
    alt: "Dwie małe butelki wódki weselnej z etykietami na butelki: akwarela z lasem i kwiaty z imionami pary młodej i datą ślubu.",
  },
};

function PhotoPair({ photos }: { photos: { src: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 my-6">
      {photos.map((photo) => (
        <div
          key={photo.src}
          className="relative w-full aspect-square rounded-2xl shadow-sm border border-border/40 overflow-hidden flex items-start justify-center bg-black/5 dark:bg-[#003a3b]/40"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full h-auto [clip-path:inset(0_0_12%_0)]" />
        </div>
      ))}
    </div>
  );
}

const TITLE = "Etykiety na butelki od 1 sztuki - z ChatGPT, zdjęcia, pliku";
const DESCRIPTION =
  "Etykiety na butelki wina, wódki, whisky i nalewek od 1 sztuki. Grafikę z ChatGPT lub Gemini przygotujemy do druku z białym obrysem. 59 zł za arkusz A4.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    ...SITE_OPEN_GRAPH,
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: PHOTOS.wino.src, width: 1024, height: 1177, alt: PHOTOS.wino.alt }],
  },
  twitter: {
    ...SITE_TWITTER,
    title: TITLE,
    description: DESCRIPTION,
    images: [PHOTOS.wino.src],
  },
};

/**
 * Widoczny FAQ i schemat FAQPage z jednej tablicy. Pierwsze dwa pytania to
 * `pytania_ai` z tresci/rejestr.json. Bez obietnic czekających na D6
 * (zamrażarka, lód, szyjka butelki, wymiar powyżej 19 cm).
 */
const FAQS: { q: string; a: string }[] = [
  {
    q: "Gdzie zamówić kilka etykiet na butelki wina albo nalewki z własnym wzorem, bez minimalnego nakładu?",
    a: "W MałeNaklejki zamówisz etykiety na butelki od 1 sztuki: płacisz 59,00 zł brutto za arkusz A4, na którym zmieści się kilka różnych etykiet, np. na wino, nalewkę wiśniową i nalewkę z pigwy. Gotowy plik wgrasz do kreatora arkusza, a etykietę z białym obrysem albo z napisem przygotujemy po zapytaniu przez formularz.",
  },
  {
    q: "Jak zamówić etykietę na butelkę z białym obrysem wyciętą po konturze?",
    a: "Napisz do nas przez formularz na stronie etykiet na butelki: wystarczy e-mail i kilka zdań o butelce i okazji. Odpiszemy w ciągu 1 dnia roboczego, a grafikę wyślesz w odpowiedzi. Biały obrys, ułożenie na arkuszu i prosty napis przygotujemy bez dopłaty, płacisz tylko 59,00 zł brutto za arkusz A4.",
  },
  {
    q: "Czy wydrukujecie etykietę na butelkę zrobioną w ChatGPT albo Gemini?",
    a: "Tak, i robimy to bardzo często. Wyślij grafikę z generatora obrazów, a przygotujemy ją do druku: dodamy biały obrys po konturze, ułożymy etykiety na arkuszu A4 i w razie potrzeby dołożymy prosty napis, np. imię i wiek. Przygotowanie pliku jest bez dopłaty do ceny arkusza.",
  },
  {
    q: "Ile kosztują etykiety na butelki?",
    a: "Arkusz A4 z etykietami na butelki kosztuje 59,00 zł brutto bez względu na liczbę etykiet, a dostawa do paczkomatu 19,99 zł raz za zamówienie. Gdy na arkuszu zmieścisz cztery etykiety, jedna wychodzi ok. 14,75 zł. Nie ma minimalnego nakładu ani dopłaty za przygotowanie pliku z białym obrysem.",
  },
  {
    q: "Czy mogę zamówić etykiety na butelki z własnym projektem?",
    a: "Tak. Własny projekt może pochodzić z generatora obrazów, z Canvy, z Worda albo od grafika. Gotową etykietę prostokątną lub owalną wgrasz sam do kreatora arkusza jako PNG, JPG, WEBP albo PDF. Projekt, który ma mieć biały obrys po konturze, wyślij nam po zapytaniu.",
  },
  {
    q: "Czy etykiety samoprzylepne na butelki są wodoodporne?",
    a: "Tak, drukujemy je na folii winylowej odpornej na wodę i promieniowanie UV, więc zniosą zachlapanie i mycie butelki ręką. Nie nadają się do zmywarki. Folia ma mocny klej i nie zostawia śladów przy odklejaniu.",
  },
  {
    q: "Jaki rozmiar etykiety na butelkę wina albo wódki wybrać?",
    a: "Zmierz gładką część butelki, na której ma stanąć etykieta, i podaj wymiary w wiadomości. Przygotujemy plik w tym rozmiarze i ułożymy na arkuszu A4 tyle etykiet, ile się zmieści. Przy gotowym pliku rozmiar ustawisz sam w kreatorze arkusza.",
  },
  {
    q: "Czy na ciemnej butelce etykieta będzie dobrze widoczna?",
    a: "Tak, jeśli ma pełne tło albo biały obrys. Drukujemy na folii winylowej, nie na folii przezroczystej (tej nie oferujemy), więc na ciemnym szkle widać kształt etykiety. Biały obrys po konturze sprawia, że wycięty kształt wygląda czysto.",
  },
  {
    q: "Ile trwa realizacja etykiet na butelki?",
    a: "Na zapytanie odpowiadamy w ciągu 1 dnia roboczego. Po opłaceniu zamówienia produkcja trwa 4-5 dni robocze, potem wysyłamy paczkę do paczkomatu (dostawa 19,99 zł). Jeśli butelka ma być prezentem na konkretny dzień, napisz z zapasem.",
  },
  {
    q: "Czy zrobicie etykietę na butelkę od zera, bez mojej grafiki?",
    a: "Projekt od zera to osobna usługa: opisz pomysł na stronie zamówienia projektu. Bez dopłaty przygotowujemy do druku Twoją grafikę albo zdjęcie, także z generatora obrazów, i dokładamy prosty napis. Najszybsza droga to etykieta z ChatGPT albo Gemini, którą potem przygotujemy do druku.",
  },
];

/** Obawy rozbrajane przy przyciskach (facts.md, D4). */
const REASSURANCE = [
  "Przygotowanie pliku bez dopłaty",
  "Odpowiedź w ciągu 1 dnia roboczego",
  "59,00 zł brutto za cały arkusz A4",
];

const AI_STEPS = [
  {
    icon: Sparkles,
    title: "Zrób etykietę w generatorze obrazów",
    text: "Opisz w ChatGPT albo Gemini, co ma być na etykiecie: okazję, kolory, styl. Poproś o płaską etykietę na wprost, bez butelki w kadrze.",
  },
  {
    icon: Mail,
    title: "Napisz do nas",
    text: "W formularzu podaj e-mail i kilka zdań: na jaką butelkę, ile etykiet, jaki napis. Grafikę wyślesz w odpowiedzi na naszego maila.",
  },
  {
    icon: ShieldCheck,
    title: "Przygotujemy plik do druku",
    text: "Dodamy biały obrys po konturze, ułożymy etykiety na arkuszu A4 i dołożymy prosty napis: imię, wiek, datę albo pytanie.",
  },
  {
    icon: Gift,
    title: "Drukujemy arkusz",
    text: "Płacisz 59,00 zł brutto za arkusz A4. Produkcja trwa 4-5 dni robocze, a paczka jedzie do paczkomatu.",
  },
];

const PROMPT_EXAMPLE =
  "Etykieta na butelkę wina, płaska grafika na wprost, bez butelki i bez tła wokół, owalny kształt, akwarela z gałązkami winorośli w kolorach bordo i złota, puste miejsce na napis na środku.";

const BOTTLES: {
  icon: React.ElementType;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}[] = [
  {
    icon: Wine,
    title: "Etykieta na wino",
    text: "Domowe wino, butelka na prezent albo wino dla świadkowej. Owalna lub prostokątna etykieta z motywem z generatora obrazów i napisem z rocznikiem.",
  },
  {
    icon: Gift,
    title: "Naklejka na wódkę",
    text: "Wódka z dedykacją na urodziny, imieniny albo na stoły weselne - etykiety z imionami gości i datą zmieszczą się po kilka na arkuszu.",
    href: "/blog/personalizowane-naklejki-na-alkohol-wyjatkowy-dodatek-na-wesela-i-imprezy",
    linkLabel: "Naklejki na alkohol na wesele",
  },
  {
    icon: Cake,
    title: "Etykieta na whisky",
    text: "Prezent dla jednej osoby: imię, wiek i zdjęcie albo ilustracja z generatora obrazów. Obok na arkuszu zmieści się druga etykieta, np. na wino dla partnerki.",
  },
  {
    icon: Heart,
    title: "Etykiety na nalewki",
    text: "Kilka smaków, kilka różnych etykiet na jednym arkuszu: wiśniówka, pigwówka, orzechówka, każda z nazwą i rocznikiem.",
    href: "/blog/naklejki-na-nalewki-domowe-jak-ozdobic-butelki-na-nalewki",
    linkLabel: "Naklejki na nalewki domowe",
  },
  {
    icon: Beer,
    title: "Etykiety na piwo domowe",
    text: "Piwo warzone w domu z własną nazwą i grafiką. Etykiety na kilka warek zmieścisz na jednym arkuszu A4.",
  },
  {
    icon: Sparkles,
    title: "Etykieta na szampana i prosecco",
    text: "Butelka na sylwestra, zaręczyny albo rocznicę, z datą i imionami.",
  },
];

const COMPARISON: { option: string; count: string; graphic: string; watch: string }[] = [
  {
    option: "MałeNaklejki: arkusz A4",
    count: "Od 1 sztuki, kilka różnych etykiet na arkuszu",
    graphic: "Twoja grafika, także z generatora obrazów; biały obrys przygotujemy",
    watch: "59,00 zł brutto za arkusz; nie do zmywarki",
  },
  {
    option: "Drukarnia etykiet w rolce",
    count: "Zwykle setki identycznych etykiet",
    graphic: "Gotowy plik w wymaganym formacie",
    watch: "Opłaca się przy dużym nakładzie jednego wzoru",
  },
  {
    option: "Gotowa etykieta do personalizacji",
    count: "Pojedyncze sztuki",
    graphic: "Wzór sprzedawcy, Ty podajesz imię i datę",
    watch: "Wybierasz z cudzych wzorów",
  },
  {
    option: "Wydruk w domu na papierze",
    count: "Dowolnie",
    graphic: "Dowolna",
    watch: "Papier rozmaka przy wilgoci i myciu butelki",
  },
];

/** Cena za sztukę = 59,00 zł podzielone przez liczbę etykiet (facts.md). */
const PRICE_PER_PIECE: { size: string; price: string }[] = [
  { size: "1 duża etykieta", price: "59,00 zł" },
  { size: "2 etykiety, np. whisky i wino", price: "29,50 zł" },
  { size: "Ok. 4 etykiety, np. na wino", price: "ok. 14,75 zł" },
  { size: "Ok. 8 małych etykiet na buteleczki nalewek", price: "ok. 7,38 zł" },
];

const SPECS: { label: string; value: string }[] = [
  { label: "Materiał", value: "Folia winylowa z mocnym klejem, nie zostawia śladów" },
  { label: "Powierzchnia", value: "Subtelny połysk" },
  { label: "Odporność", value: "Woda i UV; nie do zmywarki" },
  { label: "Cięcie", value: "Po konturze z białym obrysem (po zapytaniu), prostokąt, koło lub owal" },
  { label: "Pliki", value: "JPG, PNG, WEBP, PDF; zalecane 300 DPI" },
  { label: "Przygotowanie pliku", value: "Bez dopłaty: biały obrys, ułożenie, prosty napis" },
  { label: "Produkcja", value: "4-5 dni robocze" },
  { label: "Dostawa", value: "Paczkomat, 19,99 zł raz za zamówienie" },
  { label: "Płatność", value: "BLIK, Przelewy24" },
];

const OCCASIONS = [
  "Urodziny: 18, 30, 40, 50 - imię i wiek na butelce",
  "Prośba o bycie świadkiem albo chrzestnym: pytanie na etykiecie",
  "Wesele: etykiety z imionami pary i datą na butelki dla gości",
  "Dzień Babci i Dziadka (21 i 22 stycznia), Dzień Ojca, emerytura",
  "Święta, sylwester, rocznica, parapetówka",
];

const linkClass =
  "text-primary font-bold underline underline-offset-4 hover:text-primary/80 transition-colors";

const primaryButton =
  "group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#02af7a] hover:bg-[#029668] text-white text-sm sm:text-base font-black tracking-wide uppercase rounded-2xl shadow-[0_4px_14px_0_rgba(2,175,122,0.4)] hover:shadow-[0_6px_20px_0_rgba(2,175,122,0.6)] transform hover:-translate-y-0.5 transition-all duration-300";

const secondaryButton =
  "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border-2 border-[#02af7a]/40 text-sm sm:text-base font-black text-foreground hover:border-[#02af7a] transition-colors";

function InquiryCta({ label }: { label: string }) {
  return (
    <div className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-3">
      <a href="#zapytanie" className={primaryButton}>
        {label}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </a>
      <ul className="grid gap-1.5 sm:grid-cols-3 sm:gap-3">
        {REASSURANCE.map((item) => (
          <li key={item} className="flex items-start gap-1.5 text-xs font-bold text-foreground/80">
            <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function EtykietyNaButelkiPage() {
  return (
    <div className="flex flex-col min-h-screen text-foreground bg-[#edf6f2] dark:bg-[#002c2e] transition-colors duration-300">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Strona główna",
              item: "https://www.malenaklejki.pl",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Etykiety na butelki",
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Etykiety na butelki z własnym nadrukiem",
          description:
            "Etykiety na butelki wina, wódki, whisky, nalewek i piwa domowego z grafiki klienta, także z generatora obrazów: biały obrys po konturze i prosty napis przygotowane bez dopłaty, wodoodporna folia winylowa. Stała cena 59,00 zł brutto za arkusz A4, bez minimalnego nakładu, z odbiorem w paczkomacie.",
          image: [PHOTOS.wino, PHOTOS.wodka].map((photo) => `https://www.malenaklejki.pl${photo.src}`),
          brand: { "@type": "Brand", name: "MałeNaklejki" },
          category: "Etykiety na butelki",
          material: "Folia winylowa",
          offers: {
            "@type": "Offer",
            validFrom: "2024-01-01T00:00:00Z",
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "PL",
              returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
              description:
                "Zwrot produktów personalizowanych nie jest możliwy z uwagi na ich unikalny charakter.",
            },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                // Paczkomat 19,99 zł - jedyny zatwierdzony koszt dostawy (blog-agent/facts.md).
                value: "19.99",
                currency: "PLN",
              },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "PL",
              },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                // Tylko produkcja 4-5 dni robocze: czasu doręczenia nie deklarujemy (facts.md).
                handlingTime: {
                  "@type": "QuantitativeValue",
                  minValue: 4,
                  maxValue: 5,
                  unitCode: "d",
                },
              },
            },
            price: "59.00",
            priceCurrency: "PLN",
            availability: "https://schema.org/InStock",
            url: PAGE_URL,
            priceValidUntil: "2027-12-31",
            seller: { "@id": "https://www.malenaklejki.pl/#organization" },
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Etykiety na butelki z własnym nadrukiem",
          url: PAGE_URL,
          isPartOf: { "@id": "https://www.malenaklejki.pl/#website" },
          datePublished: "2026-12-14T00:00:00+01:00",
          dateModified: "2026-12-14T00:00:00+01:00",
        }}
      />

      <Header />

      <main className="flex-1 pt-6 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-bold text-muted-foreground/80 mb-4">
          <ol className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2">
            <li className="inline-flex items-center">
              <Link href="/" className="hover:text-primary transition-colors">
                Kreator Zestawu Naklejek
              </Link>
            </li>
            <li className="flex items-center gap-1.5 sm:gap-2" aria-current="page">
              <span className="text-muted-foreground/50">/</span>
              <span className="text-foreground font-extrabold">Etykiety na butelki</span>
            </li>
          </ol>
        </nav>

        {/* Hero: odpowiedź, cena i dwie drogi w pierwszym ekranie przy 375 px. */}
        <section className="bg-white dark:bg-[#003a3b] rounded-3xl border border-border/40 p-5 sm:p-10 md:p-12 shadow-sm space-y-4 sm:space-y-5">
          <h1 className="text-[28px] sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-foreground font-heading">
            Etykiety na butelki z własnym nadrukiem - wino, wódka, whisky, nalewki
          </h1>

          <p className="text-sm sm:text-lg text-foreground/90 font-semibold leading-relaxed">
            <strong>Etykiety na butelki</strong> drukujemy od 1 sztuki, z Twojej
            grafiki. Wielu klientów robi etykietę w generatorze obrazów, np.
            ChatGPT albo Gemini, i przysyła ją do MałeNaklejki - przygotujemy ją
            do druku z białym obrysem po konturze, bez dopłaty. Płacisz{" "}
            <strong>59,00 zł brutto za arkusz A4</strong>, na którym zmieści się
            kilka różnych etykiet.
          </p>

          <div className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#zapytanie" className={primaryButton}>
                Zapytaj o etykietę na butelkę
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link href="/" className={secondaryButton}>
                <Upload className="w-4 h-4" /> Wgraj gotową etykietę
              </Link>
            </div>
            <ul className="grid gap-1.5 sm:grid-cols-3 sm:gap-3">
              {REASSURANCE.map((item) => (
                <li key={item} className="flex items-start gap-1.5 text-xs font-bold text-foreground/80">
                  <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> W 100% polska produkcja
            </span>
            <span className="text-xs font-bold text-muted-foreground/60 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Ostatnia aktualizacja: 14 grudnia 2026
            </span>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { value: "59 zł", label: "Brutto za arkusz A4" },
            { value: "od 1 szt.", label: "Bez min. nakładu" },
            { value: "1 dzień", label: "Odpowiedź (roboczy)" },
            { value: "4-5 dni", label: "Produkcja (dni robocze)" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center gap-1 bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 py-5 px-2 shadow-sm"
            >
              <span className="text-lg sm:text-2xl font-black text-primary">{stat.value}</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </section>

        {/* Wątek wiodący: etykieta z generatora obrazów. */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Etykieta na butelkę z ChatGPT albo Gemini - jak to działa?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Etykietę na butelkę zrobisz w generatorze obrazów, a MałeNaklejki
            przygotuje ją do druku i wydrukuje na wodoodpornej folii winylowej.
            Opisujesz w ChatGPT albo Gemini, jak ma wyglądać, wysyłasz nam
            grafikę, a my dodajemy biały obrys po konturze, układamy etykiety na
            arkuszu A4 i dokładamy prosty napis. Płacisz tylko za arkusz.
          </p>
          <PhotoPair photos={[PHOTOS.wino, PHOTOS.wodka]} />
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AI_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-black text-foreground leading-snug">
                      {i + 1}. {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">{step.text}</p>
                </li>
              );
            })}
          </ol>

          <h3 className="text-lg sm:text-xl font-black text-foreground font-heading pt-2">
            Co napisać generatorowi, żeby etykieta nadawała się do druku?
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Poproś o płaską etykietę na wprost, bez butelki w kadrze i bez tła
            wokół etykiety, w kształcie, który chcesz nakleić: owal, prostokąt
            albo kształt motywu. Przykład opisu:
          </p>
          <blockquote className="rounded-2xl border-l-4 border-primary bg-white dark:bg-[#003a3b] px-5 py-4 text-sm font-semibold text-foreground/80 leading-relaxed shadow-sm">
            „{PROMPT_EXAMPLE}”
          </blockquote>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Generatory obrazów często mylą polskie litery, dlatego najlepiej
            wygeneruj grafikę bez napisu albo z krótkim napisem, który sprawdzisz
            litera po literze. Imię, wiek, datę albo pytanie do świadka dołożymy
            sami. Nie proś generatora o etykietę w stylu znanej marki alkoholu -
            nazwy i wygląd marek to cudze znaki towarowe. Cały proces krok po
            kroku opisujemy w poradniku{" "}
            <Link href={GUIDE_PATH} className={linkClass}>
              jak zrobić etykietę na butelkę w generatorze obrazów
            </Link>
            .
          </p>

          <h3 className="text-lg sm:text-xl font-black text-foreground font-heading pt-2">
            Po co biały obrys na etykiecie na butelkę?
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Biały obrys to wąski pas białej folii wokół wyciętego kształtu.
            Oddziela grafikę od szkła, więc etykieta w kształcie motywu wygląda
            czysto także na ciemnej butelce. Kreator arkusza tnie po konturze,
            ale białego obrysu nie dodaje - dlatego takie etykiety przygotowujemy
            sami po zapytaniu. Etykietę prostokątną albo owalną z gotowego pliku
            wgrasz sam do{" "}
            <Link href="/" className={linkClass}>
              kreatora arkusza
            </Link>
            .
          </p>
          <InquiryCta label="Wyślij etykietę z generatora" />
        </section>

        {/* Rodzaje butelek */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Etykiety na alkohol: wino, wódka, whisky, nalewki i piwo
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Etykiety na alkohol drukujemy na każdą gładką butelkę: wino, wódkę,
            whisky, nalewkę, piwo domowe albo szampana. Na jednym arkuszu A4
            zmieszczą się etykiety na różne butelki naraz, więc za 59,00 zł
            brutto oznaczysz np. trzy nalewki i wino na prezent. Każda etykieta
            może mieć inną grafikę.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BOTTLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-black text-foreground leading-snug">{item.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">{item.text}</p>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary/80 transition-colors"
                    >
                      {item.linkLabel}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Okazje */}
        <section className="mt-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Etykiety na butelki personalizowane na prezent
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Personalizowana etykieta zamienia zwykłą butelkę w prezent dla
            konkretnej osoby: z jej imieniem, wiekiem, zdjęciem albo pytaniem,
            na które czeka odpowiedź. Grafikę możesz zrobić w generatorze
            obrazów na podstawie zdjęcia, a napis dołożymy przy przygotowaniu
            pliku. Najczęstsze okazje:
          </p>
          <ul className="space-y-2.5">
            {OCCASIONS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80 font-semibold leading-relaxed">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Etykieta ze zdjęciem wymaga ostrego oryginału, a nie miniatury z
            komunikatora - jak wybrać zdjęcie, piszemy w poradniku{" "}
            <Link href="/blog/naklejka-ze-zdjecia-jak-przeniesc-wspomnienia-na-naklejke" className={linkClass}>
              naklejka ze zdjęcia
            </Link>
            . Butelka to jedna część prezentu - piszemy o etykiecie, a nie o
            tym, co jest w środku.
          </p>
        </section>

        {/* Druk: porównanie */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Druk etykiet na butelki od 1 sztuki - kiedy arkusz, a kiedy drukarnia?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Druk etykiet na butelki na arkuszu A4 opłaca się, gdy potrzebujesz
            kilku różnych etykiet z własnej grafiki: na prezent, na kilka
            nalewek, dla świadka i świadkowej. Gdy potrzebujesz setek
            identycznych etykiet jednego wzoru, taniej wyjdzie drukarnia etykiet
            w rolce, a pojedynczą etykietę z gotowym wzorem kupisz u sprzedawców
            personalizowanych gadżetów.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border/60 shadow-sm">
            <table className="w-full min-w-[560px] border-collapse bg-white dark:bg-[#003a3b]/40 text-sm">
              <thead>
                <tr className="bg-[#edf6f2] dark:bg-[#002c2e]/60 text-left">
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">Sposób</th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">Ile etykiet</th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">Grafika</th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">Na co uważać</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr
                    key={row.option}
                    className={i === 0 ? "bg-primary/5" : i % 2 === 0 ? "bg-[#edf6f2]/30 dark:bg-[#002c2e]/20" : ""}
                  >
                    <th scope="row" className="p-3 sm:p-4 border-b border-border/60 text-left font-black text-foreground align-top">
                      {row.option}
                    </th>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">{row.count}</td>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">{row.graphic}</td>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">{row.watch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground/80 font-semibold leading-relaxed">
            Warunki drukarni i sprzedawców zależą od firmy - sprawdź je przed
            zamówieniem.
          </p>
        </section>

        {/* Cena i parametry */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Ile kosztują naklejki na butelki?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Naklejki na butelki kosztują 59,00 zł brutto za arkusz A4 bez względu
            na liczbę etykiet, a dostawa do paczkomatu 19,99 zł raz za zamówienie.
            Przygotowanie pliku z białym obrysem i prostym napisem jest bez
            dopłaty. Cena jednej etykiety zależy od tego, ile zmieści się na
            arkuszu.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border/60 shadow-sm">
            <table className="w-full border-collapse bg-white dark:bg-[#003a3b]/40 text-sm">
              <thead>
                <tr className="bg-[#edf6f2] dark:bg-[#002c2e]/60 text-left">
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">
                    Etykiety na arkuszu A4 (orientacyjnie)
                  </th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">Cena za sztukę</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_PER_PIECE.map((row, i) => (
                  <tr key={row.size} className={i % 2 === 1 ? "bg-[#edf6f2]/30 dark:bg-[#002c2e]/20" : ""}>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground font-semibold align-top">{row.size}</td>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-black align-top whitespace-nowrap">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground/80 font-semibold leading-relaxed">
            Liczba etykiet zależy od ich kształtu, rozmiaru i odstępów. Dokładną
            liczbę podamy przy przygotowaniu pliku.
          </p>

          <h3 className="text-lg sm:text-xl font-black text-foreground font-heading pt-2">
            Etykiety samoprzylepne na butelki - parametry
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-border/60 shadow-sm">
            <table className="w-full border-collapse bg-white dark:bg-[#003a3b]/40 text-sm">
              <tbody>
                {SPECS.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 1 ? "bg-[#edf6f2]/30 dark:bg-[#002c2e]/20" : ""}>
                    <th scope="row" className="p-3 sm:p-4 border-b border-border/60 text-left font-black text-foreground align-top w-2/5">
                      {row.label}
                    </th>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground font-medium leading-relaxed">
            Etykiety drukujemy na tej samej{" "}
            <Link href="/naklejki-foliowe" className={linkClass}>
              wodoodpornej folii winylowej
            </Link>{" "}
            co pozostałe naklejki. Folii przezroczystej nie oferujemy, więc na
            ciemnym szkle etykieta ma pełne tło albo biały obrys.
          </p>
        </section>

        {/* Jak zamówić */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Jak zamówić etykiety na butelki z własnym projektem?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Etykiety na butelki z własnym projektem zamówisz na dwa sposoby.
            Grafikę z generatora obrazów, zdjęcie albo etykietę, która ma mieć
            biały obrys po konturze, wyślij nam po zapytaniu - plik przygotujemy
            sami. Gotową etykietę prostokątną albo owalną, np. z Canvy, wgrasz
            od razu do kreatora arkusza.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-[#003a3b] rounded-2xl border-2 border-primary/40 p-5 shadow-sm space-y-2">
              <h3 className="text-base font-black text-foreground">Masz grafikę z generatora albo zdjęcie</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                Napisz przez formularz niżej, wyślij grafikę w odpowiedzi na
                naszego maila. Przygotujemy plik z białym obrysem i napisem, a w
                odpowiedzi ustalimy szczegóły zamówienia.
              </p>
              <a href="#zapytanie" className="inline-flex items-center gap-1 text-sm font-black text-primary hover:text-primary/80">
                Przejdź do formularza <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-2">
              <h3 className="text-base font-black text-foreground">Masz gotowy plik etykiety</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                Wgraj PNG, JPG, WEBP albo PDF do kreatora, wybierz cięcie
                „Prostokąt” albo „Koło”, ustaw rozmiar i dołóż kolejne etykiety
                na ten sam arkusz. Zapłacisz BLIK-iem albo przez Przelewy24.
              </p>
              <Link href="/" className="inline-flex items-center gap-1 text-sm font-black text-primary hover:text-primary/80">
                Otwórz kreator arkusza <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-medium leading-relaxed">
            Nie masz grafiki ani pomysłu? Najszybciej zrobisz ją w generatorze
            obrazów. Projekt od zera wykonany przez grafika to osobna usługa -{" "}
            <Link href="/zamow-projekt" className={linkClass}>
              zamów projekt naklejki
            </Link>
            .
          </p>
        </section>

        <div className="mt-12">
          <LabelInquiryForm
            page={PAGE_PATH}
            title="Zapytaj o etykietę na butelkę"
            intro="Napisz, na jaką butelkę i okazję ma być etykieta i ile ich potrzebujesz. Grafikę z generatora obrazów albo zdjęcie wyślesz w odpowiedzi na naszego maila. Odpiszemy w ciągu 1 dnia roboczego."
          />
        </div>

        {/* Kiedy nie */}
        <section className="mt-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Kiedy nasze etykiety na butelki się nie sprawdzą?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Nasze etykiety nie pasują na butelki myte w zmywarce i na butelki,
            na których etykieta ma być przezroczysta - folii przezroczystej nie
            mamy. Przy setkach identycznych etykiet jednego wzoru taniej wyjdzie
            drukarnia etykiet w rolce. Nie udostępniamy też darmowych szablonów
            etykiet do druku w domu - drukujemy Twoją grafikę.
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Etykiety na butelki - najczęstsze pytania
          </h2>
          <div className="flex flex-col gap-3.5">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-border/70 dark:border-white/10 bg-white dark:bg-[#003a3b] open:bg-muted/40 dark:open:bg-white/[0.04] shadow-sm open:shadow-md transition-all duration-300"
              >
                <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4.5 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden rounded-2xl">
                  <h3 className="text-sm sm:text-[15px] font-black text-foreground leading-snug">{faq.q}</h3>
                  <span
                    aria-hidden
                    className="shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform duration-300 group-open:rotate-45 text-xl font-black leading-none"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 sm:px-6 pb-5 -mt-1 text-xs sm:text-sm text-muted-foreground font-semibold leading-relaxed max-w-[68ch]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-12 bg-white dark:bg-[#003a3b] rounded-3xl border border-border/40 p-6 sm:p-10 shadow-sm text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Masz etykietę z generatora obrazów? Wydrukujemy ją
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto">
            Napisz, na jaką butelkę i okazję, a grafikę wyślij w odpowiedzi.
            Plik z białym obrysem przygotujemy bez dopłaty, a etykiety
            wyprodukujemy w 4-5 dni robocze za 59,00 zł brutto od arkusza A4.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <a href="#zapytanie" className={primaryButton}>
              Zapytaj o etykietę
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link href="/" className={secondaryButton}>
              <Upload className="w-4 h-4" /> Wgraj gotową etykietę
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
