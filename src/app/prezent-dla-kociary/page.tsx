import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyCTAButton } from "@/components/blog/StickyCTAButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { Metadata } from "next";
import Link from "next/link";
import {
  Cat,
  Laptop,
  Layers,
  Sparkles,
  Package,
  Gift,
  BookOpen,
  ShieldCheck,
  Clock,
  ArrowRight,
  Check,
} from "lucide-react";

const PAGE_PATH = "/prezent-dla-kociary";
const PAGE_URL = `https://www.malenaklejki.pl${PAGE_PATH}`;
const IMG_DIR = "/landing/prezent-dla-kociary";
const OG_IMAGE = `${IMG_DIR}/naklejka-ze-zdjeciem-kota-na-laptopie.jpg`;
const OG_IMAGE_ALT =
  "Naklejka ze zdjęciem rudego kota wycięta po obrysie na pokrywie laptopa - prezent dla kociary.";

const TITLE = "Prezent dla kociary - naklejki ze zdjęciem jej kota, 59 zł";
const DESCRIPTION =
  "Prezent dla kociary z jej własnym kotem: kilkanaście naklejek ze zdjęć kota wyciętych po obrysie na wodoodpornej folii. 59,00 zł brutto za arkusz A4.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [{ url: OG_IMAGE, width: 1024, height: 1177, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/**
 * Pytania i odpowiedzi trzymamy w jednej tablicy, żeby widoczny FAQ i schemat
 * FAQPage (JSON-LD) były ZAWSZE identyczne. Pierwsze trzy to pytania, które
 * ludzie zadają asystentom AI (pytania_ai w tresci/rejestr.json).
 */
const FAQS: { q: string; a: string }[] = [
  {
    q: "Jaki prezent dla kociary, która ma już wszystko?",
    a: "Taki, którego nie ma w żadnym sklepie: naklejki ze zdjęciami jej własnego kota. Gadżetów z obcymi kotami kociara ma pewnie sporo, a arkusza kilkunastu naklejek z jej kotem wyciętym po sylwetce - nie. W MałeNaklejki arkusz A4 kosztuje 59,00 zł brutto i mieści różne zdjęcia, także kilku kotów naraz.",
  },
  {
    q: "Jaki personalizowany prezent dla kociary ze zdjęciem jej kota można zamówić online?",
    a: "Naklejki ze zdjęciem kota zamówisz online w MałeNaklejki: wgrywasz zdjęcia do kreatora arkusza, klikasz „Usuń tło”, a my drukujemy naklejki wycięte po sylwetce kota na wodoodpornej folii winylowej. Arkusz A4 kosztuje 59,00 zł brutto, bez minimalnego nakładu. Produkcja trwa 4-5 dni robocze, a dostawa do paczkomatu 19,99 zł.",
  },
  {
    q: "Co kupić kociarze na urodziny do 100 zł?",
    a: "Arkusz naklejek ze zdjęciami jej kota mieści się w 100 zł z zapasem: 59,00 zł brutto za arkusz A4 i 19,99 zł za dostawę do paczkomatu, razem 78,99 zł. Na jednym arkuszu zmieścisz kilkanaście naklejek z różnymi ujęciami kota - na laptop, etui telefonu, bidon i do planera.",
  },
  {
    q: "Jaki prezent dla kociarza?",
    a: "Dla kociarza sprawdzą się naklejki ze zdjęciem jego kota na laptop, bidon, kask rowerowy albo skrzynkę z narzędziami - wszędzie tam, gdzie i tak ma naklejki. Kot wycięty po sylwetce wygląda jak wlepka, a nie jak przyklejone zdjęcie. Arkusz A4 kosztuje 59,00 zł brutto.",
  },
  {
    q: "Jaki prezent dla miłośniczki kotów będzie oryginalny?",
    a: "Oryginalny prezent dla miłośniczki kotów to rzecz z jej własnym kotem, a nie z kotem z obrazka. Arkusz naklejek ze zdjęciami jej pupila, także w wersji rysunkowej z generatora AI, to kilkanaście drobnych prezentów w jednym: na laptop, etui, planer i kartki. Cały arkusz A4 kosztuje 59,00 zł brutto.",
  },
  {
    q: "Czy na jednym arkuszu zmieszczę zdjęcia kilku kotów?",
    a: "Tak. Każde zdjęcie wgrane do kreatora trafia na ten sam arkusz A4 z własną linią cięcia, więc zmieścisz na nim wszystkie koty kociary i po kilka ujęć każdego. Płacisz 59,00 zł brutto za arkusz, a nie za liczbę zdjęć czy kotów.",
  },
  {
    q: "Czy naklejki ze zdjęciem kota są wodoodporne?",
    a: "Tak, drukujemy je na folii winylowej odpornej na wodę i promieniowanie UV, więc zniosą zachlapanie na bidonie czy ręczne mycie kubka. Nie nadają się do zmywarki. Folia ma mocny klej i nie zostawia śladów przy odklejaniu.",
  },
  {
    q: "Czy mogę dodać imię kota na naklejce?",
    a: "Tak, ale napis przygotuj przed wgraniem, bo kreator nie ma edytora tekstu. Najprościej poproś zewnętrzny generator AI, np. ChatGPT albo Gemini, o ilustrację kota z jego imieniem, albo dodaj imię do zdjęcia w Canvie. Gotowy plik PNG lub JPG wgrywasz do kreatora jak zwykłe zdjęcie.",
  },
  {
    q: "Ile trwa realizacja naklejek z kotem na prezent?",
    a: "Produkcja trwa 4-5 dni robocze od opłacenia zamówienia, potem wysyłamy paczkę z odbiorem w paczkomacie (dostawa 19,99 zł). Jeśli prezent ma być gotowy na konkretny dzień, zamów z zapasem.",
  },
  {
    q: "Jaki prezent dla kociary dziewczynki?",
    a: "Dla dziewczynki, która kocha swojego kota, dobrym prezentem są naklejki z nim na zeszyty, piórnik i bidon do szkoły. Zdjęcia zrobisz telefonem, a kreator usunie tło przyciskiem „Usuń tło”. Na jednym arkuszu A4 za 59,00 zł brutto zmieścisz kilkanaście naklejek z różnymi ujęciami.",
  },
  {
    q: "Czy naklejka ze zdjęciem kota nada się na pamiątkę po kocie?",
    a: "Tak. Naklejkę ze zdjęciem kota, który odszedł, można nakleić na pudełko na pamiątki, ramkę albo znicz solarny, LED lub na baterie z płaską, gładką ścianką klosza. Na znicz z otwartym płomieniem jej nie naklejaj - folia się stopi.",
  },
];

/** Obawy rozbrajane przy każdym przycisku do kreatora (facts.md). */
const CTA_REASSURANCE = [
  "Tło usuwa kreator - przycisk „Usuń tło”",
  "Kilka kotów i ujęć na jednym arkuszu",
  "59,00 zł brutto za cały arkusz A4",
];

function KreatorCta({ label }: { label: string }) {
  return (
    <div className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-3">
      <Link
        href="/"
        className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#02af7a] hover:bg-[#029668] text-white text-sm sm:text-base font-black tracking-wide uppercase rounded-2xl shadow-[0_4px_14px_0_rgba(2,175,122,0.4)] hover:shadow-[0_6px_20px_0_rgba(2,175,122,0.6)] transform hover:-translate-y-0.5 transition-all duration-300"
      >
        {label}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
      <ul className="grid gap-1.5 sm:grid-cols-3 sm:gap-3">
        {CTA_REASSURANCE.map((item) => (
          <li
            key={item}
            className="flex items-start gap-1.5 text-xs font-bold text-foreground/80"
          >
            <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Porównanie jakościowe: bez cen i terminów innych sprzedawców (facts.md). */
const COMPARISON: { gift: string; photos: string; where: string; watch: string }[] = [
  {
    gift: "Naklejki ze zdjęciem kota (MałeNaklejki)",
    photos: "Kilkanaście ujęć, kilka kotów na jednym arkuszu A4",
    where: "Laptop, etui telefonu, bidon, planer, lodówka",
    watch: "Nie do zmywarki; 59,00 zł brutto za arkusz",
  },
  {
    gift: "Kubek ze zdjęciem kota",
    photos: "Zwykle jedno albo dwa",
    where: "Kuchnia, biuro",
    watch: "Sprawdź, czy nadruk zniesie zmywarkę",
  },
  {
    gift: "Poduszka lub koc ze zdjęciem",
    photos: "Zwykle jedno",
    where: "Kanapa, sypialnia",
    watch: "Pranie według zaleceń sprzedawcy",
  },
  {
    gift: "Pluszak szyty według zdjęcia kota",
    photos: "Jeden kot",
    where: "Półka, łóżko",
    watch: "Szyty ręcznie, więc zwykle czeka się dłużej",
  },
  {
    gift: "Portret kota (obraz lub rysunek)",
    photos: "Jedno ujęcie",
    where: "Ściana",
    watch: "Termin zależy od artysty",
  },
];

const BIRTHDAY_IDEAS: {
  icon: React.ElementType;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}[] = [
  {
    icon: Laptop,
    title: "Jej kot na laptopie i etui telefonu",
    text: "Większa naklejka z kotem wyciętym po sylwetce na pokrywę laptopa i mniejsza na etui. Folia ma mocny klej, a przy zmianie laptopa naklejka nie zostawi śladów.",
    href: "/blog/male-naklejki-na-laptopa-jak-wyrazic-siebie-i-stworzyc-wlasny-styl",
    linkLabel: "Naklejki na laptopa",
  },
  {
    icon: Layers,
    title: "Wszystkie koty z domu na jednym arkuszu",
    text: "Kociara ma trzy koty? Wgraj zdjęcie każdego z nich - każde dostaje własną linię cięcia, a płacisz za arkusz A4, nie za liczbę kotów.",
  },
  {
    icon: Sparkles,
    title: "Kot w wersji rysunkowej",
    text: "Zamień zdjęcie kota w ilustrację w zewnętrznym generatorze AI, np. ChatGPT albo Gemini (opis w stylu „mój kot jako akwarela na białym tle”), albo w Canvie. Gotowy obraz wgrywasz do kreatora tak samo jak zdjęcie.",
  },
  {
    icon: Package,
    title: "Naklejki na rzeczy kota",
    text: "Słoik albo pudełko na przysmaki, pojemnik na karmę, plastikowy transporter - gładkie, twarde powierzchnie to dobre miejsce na naklejkę z kotem.",
  },
  {
    icon: Gift,
    title: "Naklejka zamiast bileciku",
    text: "Naklejka z kotem na pudełku z prezentem i kilka luzem w kartce urodzinowej. Kociara przyklei je tam, gdzie zechce.",
  },
  {
    icon: BookOpen,
    title: "Prezent dla kociary dziewczynki: zeszyty i piórnik",
    text: "Dziewczynka, która kocha swojego kota, ucieszy się z naklejek z nim na zeszyty, piórnik i bidon do szkoły.",
    href: "/blog/personalizowane-naklejki-na-zeszyty-i-do-przedszkola",
    linkLabel: "Naklejki na zeszyty",
  },
];

const PHOTO_TIPS = [
  "Ostre oczy i wąsy - rozmyta sierść w ruchu daje postrzępioną linię cięcia.",
  "Kontrast z tłem - czarny kot na czarnej kanapie zleje się z tłem, a ten sam kot na jasnej podłodze wytnie się czysto.",
  "Cały kot w kadrze - ucięte na zdjęciu uszy albo ogon będą ucięte także na naklejce.",
  "Pełna rozdzielczość - zalecamy 300 DPI w docelowym rozmiarze, więc wgraj oryginał z galerii, a nie miniaturę z komunikatora.",
  "Kilka pozycji - kot śpiący, w kartonie, na parapecie: różne ujęcia dają ciekawszy arkusz niż kopie jednego zdjęcia.",
];

/** Cena za sztukę = 59,00 zł podzielone przez liczbę naklejek (facts.md). */
const PRICE_PER_PIECE: { size: string; price: string }[] = [
  { size: "Jedna duża naklejka, do 19 cm", price: "59,00 zł" },
  { size: "Ok. 6 naklejek, np. na laptop i bidon", price: "ok. 9,83 zł" },
  { size: "Ok. 12 naklejek, np. na etui i kartki", price: "ok. 4,92 zł" },
  { size: "Ok. 20 małych naklejek do planera", price: "ok. 2,95 zł" },
];

const SPECS: { label: string; value: string }[] = [
  { label: "Materiał", value: "Folia winylowa z mocnym klejem, nie zostawia śladów" },
  { label: "Powierzchnia", value: "Subtelny połysk" },
  { label: "Odporność", value: "Woda i UV; nie do zmywarki" },
  { label: "Cięcie", value: "Po obrysie kota (Kontur), koło lub prostokąt" },
  { label: "Pliki", value: "JPG, PNG, WEBP, PDF" },
  { label: "Wykończenie", value: "Cały arkusz A4 albo pojedyncze docięte sztuki" },
  { label: "Produkcja", value: "4-5 dni robocze" },
  { label: "Dostawa", value: "Paczkomat, 19,99 zł raz za zamówienie" },
  { label: "Płatność", value: "BLIK, Przelewy24" },
];

const STEPS = [
  {
    title: "Wybierz kilka zdjęć kota",
    text: "Ostre, z całą sylwetką i tłem, od którego kot się odcina. Przy kilku kotach wybierz po jednym albo dwa ujęcia każdego.",
  },
  {
    title: "Wgraj zdjęcie i kliknij „Usuń tło”",
    text: "Kreator odetnie kota od tła. Wybierz cięcie po obrysie (Kontur), koło albo prostokąt i ustaw rozmiar naklejki.",
  },
  {
    title: "Dołóż kolejne zdjęcia",
    text: "Każde trafia na ten sam arkusz A4 z własną linią cięcia. Przycisk „Wypełnij arkusz” uzupełni wolne miejsce kopiami wybranej naklejki.",
  },
  {
    title: "Zamów i zapłać",
    text: "BLIK albo Przelewy24. Naklejki produkujemy w 4-5 dni robocze i wysyłamy do paczkomatu - jako cały arkusz albo pojedyncze docięte sztuki.",
  },
];

/**
 * Zdjęcia w parach (maks. 2 w rzędzie, `landing-agent/rules.md` §11). Pliki mają
 * wypalony pasek z logo (1024x1177) - `clip-path` chowa dolne 12%, a kwadratowy
 * kontener pokazuje czysty kadr.
 */
const PHOTOS = {
  laptop: {
    src: OG_IMAGE,
    alt: OG_IMAGE_ALT,
  },
  etui: {
    src: `${IMG_DIR}/naklejka-z-kotem-na-etui-telefonu.jpg`,
    alt: "Naklejka z sylwetką czarnego kota wycięta po obrysie na etui telefonu, obok filiżanka herbaty.",
  },
  rudy: {
    src: `${IMG_DIR}/naklejki-ze-zdjec-rudego-kota-prezent-dla-kociary.jpg`,
    alt: "Naklejki ze zdjęć jednego rudego kota z różnymi minami - ziewnięcie, zdziwienie, kot w pudełku - wycięte po obrysie i rozłożone na stole.",
  },
  pozy: {
    src: `${IMG_DIR}/naklejki-ze-zdjeciem-kota-rozne-pozy.jpg`,
    alt: "Kilkadziesiąt naklejek ze zdjęciem pręgowanego kota w różnych pozach, wyciętych po sylwetce, na ciemnym drewnianym stole.",
  },
  swieta: {
    src: `${IMG_DIR}/prezent-dla-kociary-na-swieta-naklejka-z-kotem.jpg`,
    alt: "Prezent dla kociary na święta - pudełko pod choinką z naklejką ze zdjęciem rudego kota zamiast bileciku.",
  },
  sloik: {
    src: `${IMG_DIR}/naklejka-na-sloik-z-przysmakami-dla-kota.jpg`,
    alt: "Słoik z przysmakami dla kota z prostokątną naklejką ze zdjęciem rudego kota z wystawionym językiem i napisem „Smaczki dla głuptasa”.",
  },
};

function PhotoPair({ photos }: { photos: { src: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
      {photos.map((photo) => (
        <div
          key={photo.src}
          className="relative w-full aspect-square rounded-2xl shadow-sm border border-border/40 overflow-hidden flex items-start justify-center bg-black/5 dark:bg-[#003a3b]/40"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="w-full h-auto [clip-path:inset(0_0_12%_0)]"
          />
        </div>
      ))}
    </div>
  );
}

const linkClass =
  "text-primary font-bold underline underline-offset-4 hover:text-primary/80 transition-colors";

export default function PrezentDlaKociaryPage() {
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
              name: "Prezent dla kociary",
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Naklejki ze zdjęciem kota - prezent dla kociary",
          description:
            "Naklejki ze zdjęć kota wycięte po obrysie na wodoodpornej folii winylowej: usuwanie tła w kreatorze, kilka kotów i ujęć na jednym arkuszu. Stała cena 59,00 zł brutto za arkusz A4, bez minimalnego nakładu, z odbiorem w paczkomacie.",
          image: [PHOTOS.laptop, PHOTOS.rudy, PHOTOS.pozy].map(
            (photo) => `https://www.malenaklejki.pl${photo.src}`,
          ),
          brand: { "@type": "Brand", name: "MałeNaklejki" },
          category: "Naklejki ze zdjęcia kota",
          material: "Folia winylowa",
          offers: {
            "@type": "Offer",
            validFrom: "2024-01-01T00:00:00Z",
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "PL",
              returnPolicyCategory:
                "https://schema.org/MerchantReturnNotPermitted",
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
          name: "Prezent dla kociary - naklejki ze zdjęciem jej kota",
          url: PAGE_URL,
          isPartOf: { "@id": "https://www.malenaklejki.pl/#website" },
          datePublished: "2026-11-28T00:00:00+01:00",
          dateModified: "2026-11-29T00:00:00+01:00",
        }}
      />

      <Header />

      <main className="flex-1 pt-6 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="text-xs sm:text-sm font-bold text-muted-foreground/80 mb-4"
        >
          <ol className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2">
            <li className="inline-flex items-center">
              <Link href="/" className="hover:text-primary transition-colors">
                Kreator Zestawu Naklejek
              </Link>
            </li>
            <li
              className="flex items-center gap-1.5 sm:gap-2"
              aria-current="page"
            >
              <span className="text-muted-foreground/50">/</span>
              <span className="text-foreground font-extrabold">
                Prezent dla kociary
              </span>
            </li>
          </ol>
        </nav>

        {/* Hero: odpowiedź, przykład zdjęcie → naklejka i przycisk do kreatora
            mieszczą się w pierwszym ekranie przy 375 px. */}
        <section className="bg-white dark:bg-[#003a3b] rounded-3xl border border-border/40 p-5 sm:p-10 md:p-12 shadow-sm space-y-4 sm:space-y-5">
          <h1 className="text-[28px] sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-foreground font-heading">
            Prezent dla kociary: naklejki ze zdjęciem jej kota
          </h1>

          <p className="text-sm sm:text-lg text-foreground/90 font-semibold leading-relaxed">
            <strong>Prezent dla kociary</strong>, który trafia w punkt, to jej
            własny kot - na naklejkach. Wgrywasz do kreatora arkusza kilka
            zdjęć jej kota albo wszystkich kotów z domu, klikasz „Usuń tło”, a
            my drukujemy naklejki wycięte po sylwetce na wodoodpornej folii
            winylowej - <strong>59,00 zł brutto za cały arkusz A4</strong>.
          </p>

          {/* Przykład zdjęcie → naklejka: schemat w HTML/CSS, bez grafik AI */}
          <div
            className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 max-w-md"
            aria-label="Przykład: zdjęcie kota z galerii zamienione w naklejkę wyciętą po sylwetce"
          >
            <figure className="flex flex-col items-center gap-1.5">
              <div className="w-full h-16 sm:h-24 rounded-lg bg-gradient-to-br from-[#d9c3a5] via-[#b9a98f] to-[#8a9a8c] flex items-center justify-center shadow-inner">
                <Cat className="w-10 h-10 sm:w-14 sm:h-14 text-[#3d2f22]" strokeWidth={2.5} />
              </div>
              <figcaption className="text-[11px] sm:text-xs font-bold text-muted-foreground text-center leading-tight">
                Zdjęcie jej kota
              </figcaption>
            </figure>
            <ArrowRight className="w-5 h-5 text-primary" aria-hidden />
            <figure className="flex flex-col items-center gap-1.5">
              {/* Biały kontur wokół motywu = linia cięcia po sylwetce */}
              <div className="w-full h-16 sm:h-24 rounded-lg bg-[#edf6f2] dark:bg-[#002c2e] flex items-center justify-center">
                <Cat
                  strokeWidth={2.5}
                  className="w-10 h-10 sm:w-14 sm:h-14 text-[#3d2f22] [filter:drop-shadow(3px_0_0_#fff)_drop-shadow(-3px_0_0_#fff)_drop-shadow(0_3px_0_#fff)_drop-shadow(0_-3px_0_#fff)_drop-shadow(0_2px_3px_rgba(0,0,0,0.25))]"
                />
              </div>
              <figcaption className="text-[11px] sm:text-xs font-bold text-muted-foreground text-center leading-tight">
                Naklejka po sylwetce
              </figcaption>
            </figure>
          </div>

          <div id="first-article-banner" className="space-y-3 pt-1">
            <Link
              href="/"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#02af7a] hover:bg-[#029668] text-white text-sm sm:text-base font-black tracking-wide uppercase rounded-2xl shadow-[0_4px_14px_0_rgba(2,175,122,0.4)] hover:shadow-[0_6px_20px_0_rgba(2,175,122,0.6)] transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Wgraj zdjęcie kota
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <ul className="grid gap-1.5 sm:grid-cols-3 sm:gap-3">
              {CTA_REASSURANCE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-xs font-bold text-foreground/80"
                >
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
              <Clock className="w-3.5 h-3.5" /> Ostatnia aktualizacja: 28
              listopada 2026
            </span>
          </div>
        </section>

        {/* Trust stats */}
        <section className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { value: "59 zł", label: "Brutto za arkusz A4" },
            { value: "od 1 szt.", label: "Bez min. nakładu" },
            { value: "4-5 dni", label: "Produkcja (dni robocze)" },
            { value: "Woda·UV", label: "Odporność folii" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center gap-1 bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 py-5 px-2 shadow-sm"
            >
              <span className="text-lg sm:text-2xl font-black text-primary">
                {stat.value}
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </section>

        {/* Osobisty prezent */}
        <section className="mt-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Jaki prezent dla kociary będzie naprawdę osobisty?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Osobisty prezent dla kociary to taki, którego nie kupi sama w
            sklepie: rzecz z jej własnym kotem. Kubek czy poduszka ze zdjęciem
            mieszczą jedno ujęcie, a arkusz naklejek ze zdjęciami kota -
            kilkanaście, z kilkoma kotami naraz. Kociara nakleja je na laptop,
            etui telefonu, bidon i planer, czyli tam, gdzie patrzy codziennie.
          </p>
          <PhotoPair photos={[PHOTOS.laptop, PHOTOS.etui]} />
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Kociary mają w telefonie mnóstwo zdjęć swoich kotów, ale oglądają
            je tylko w galerii. Naklejki przenoszą te zdjęcia na rzeczy, których
            używają na co dzień. MałeNaklejki drukuje je z Twoich plików jako{" "}
            <Link href="/fotonaklejki" className={linkClass}>
              fotonaklejki ze zdjęcia
            </Link>
            : każde zdjęcie wycinamy po obrysie kota, a cały arkusz A4 kosztuje
            59,00 zł brutto bez względu na liczbę zdjęć.
          </p>
        </section>

        {/* Porównanie */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Prezent ze zdjęciem kota - porównanie pomysłów
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Prezent ze zdjęciem kota może być kubkiem, poduszką, pluszakiem
            szytym według zdjęcia, portretem albo arkuszem naklejek. Różnią się
            liczbą zdjęć, które zmieszczą, miejscem, w którym kociara będzie je
            oglądać, i pielęgnacją. Naklejki jako jedyne mieszczą kilka kotów i
            kilkanaście ujęć w jednym prezencie.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border/60 shadow-sm">
            <table className="w-full min-w-[560px] border-collapse bg-white dark:bg-[#003a3b]/40 text-sm">
              <thead>
                <tr className="bg-[#edf6f2] dark:bg-[#002c2e]/60 text-left">
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">
                    Prezent
                  </th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">
                    Ile zdjęć kota
                  </th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">
                    Gdzie kociara go używa
                  </th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">
                    Na co uważać
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr
                    key={row.gift}
                    className={
                      i === 0
                        ? "bg-primary/5"
                        : i % 2 === 0
                          ? "bg-[#edf6f2]/30 dark:bg-[#002c2e]/20"
                          : ""
                    }
                  >
                    <th
                      scope="row"
                      className="p-3 sm:p-4 border-b border-border/60 text-left font-black text-foreground align-top"
                    >
                      {row.gift}
                    </th>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">
                      {row.photos}
                    </td>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">
                      {row.where}
                    </td>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">
                      {row.watch}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground/80 font-semibold leading-relaxed">
            Warunki innych prezentów zależą od sprzedawcy - sprawdź je przed
            zamówieniem. Te pomysły się nie wykluczają: naklejki z kotem dobrze
            pasują jako dodatek do większego upominku albo na jego opakowanie.
          </p>
          <KreatorCta label="Ułóż arkusz ze zdjęciami kota" />
        </section>

        {/* Urodziny */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Prezent dla kociary na urodziny - pomysły z jej kotem
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Na urodziny kociary najlepiej sprawdza się arkusz z kilkoma ujęciami
            jej kota w różnych rozmiarach: większa naklejka na laptop, kilka
            średnich na bidon i etui telefonu, małe do planera. Wszystkie
            zmieszczą się na jednym arkuszu A4 za 59,00 zł brutto, a zamiast
            całego arkusza możesz zamówić pojedyncze docięte sztuki.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BIRTHDAY_IDEAS.map((idea) => {
              const Icon = idea.icon;
              return (
                <div
                  key={idea.title}
                  className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-black text-foreground leading-snug">
                      {idea.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    {idea.text}
                  </p>
                  {idea.href && (
                    <Link
                      href={idea.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary/80 transition-colors"
                    >
                      {idea.linkLabel}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Na kubek naklejka też pasuje, ale tylko na taki, który kociara myje
            ręcznie - folia winylowa nie nadaje się do zmywarki. Gdy kot
            kociary odszedł, naklejka z jego zdjęciem może trafić na pudełko na
            pamiątki albo na{" "}
            <Link href="/naklejki-na-znicze" className={linkClass}>
              znicz solarny lub LED z naklejką ze zdjęciem
            </Link>{" "}
            - tylko taki z płaską ścianką klosza i bez otwartego płomienia.
          </p>
        </section>

        {/* Święta i Dzień Kota */}
        <section className="mt-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Prezent dla kociary na święta i Dzień Kota
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Na święta arkusz naklejek z kotem kociary sprawdzi się jako osobny
            drobny prezent albo dodatek do większego, np. na pudełko i kartkę.
            Produkcja trwa 4-5 dni robocze od opłacenia, potem paczka jedzie do
            paczkomatu, więc zamów z zapasem. Drugą dobrą okazją jest Dzień
            Kota, obchodzony w Polsce 17 lutego.
          </p>
          <PhotoPair photos={[PHOTOS.swieta, PHOTOS.sloik]} />
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Na Dzień Kota pasuje naklejka na słoik z przysmakami: zdjęcie kota z
            zabawnym podpisem, np. „Smaczki dla głuptasa”. Podpis dodaj do
            zdjęcia przed wgraniem, np. w ChatGPT albo Canvie, bo kreator nie ma
            edytora tekstu. Przy naklejce z napisem wybierz cięcie „Prostokąt”,
            żeby napis został razem ze zdjęciem.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Robisz prezenty dla kilku osób, np. dla siostry kociary i dla mamy?
            Kilka arkuszy zamówisz razem, z jedną dostawą za 19,99 zł. Inne
            pomysły na świąteczne naklejki z własnym nadrukiem znajdziesz we
            wpisie{" "}
            <Link
              href="/blog/naklejki-swiateczne-i-etykiety-na-prezenty"
              className={linkClass}
            >
              etykiety na prezenty
            </Link>
            .
          </p>
        </section>

        {/* Zdjęcie */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Naklejki ze zdjęciem kota - jakie zdjęcie wybrać?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Na naklejki ze zdjęciem kota najlepiej nadaje się ostre zdjęcie z
            widocznymi oczami i całą sylwetką, na którym sierść wyraźnie odcina
            się od tła - np. rudy kot na szarym kocu. Wgraj oryginał z galerii
            telefonu, a nie zrzut ekranu. Tło usuniesz w kreatorze przyciskiem
            „Usuń tło”.
          </p>
          <PhotoPair photos={[PHOTOS.rudy, PHOTOS.pozy]} />
          <ul className="space-y-2.5">
            {PHOTO_TIPS.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2.5 text-sm text-foreground/80 font-semibold leading-relaxed"
              >
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                {tip}
              </li>
            ))}
          </ul>
          <h3 className="text-lg sm:text-xl font-black text-foreground font-heading pt-2">
            Skąd wziąć zdjęcia kota, żeby prezent był niespodzianką?
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Poproś domownika kociary o kilka zdjęć z galerii albo wybierz je ze
            wspólnego albumu, który Ci udostępniła. Zdjęcia pobrane z mediów
            społecznościowych bywają zmniejszone, więc na dużą naklejkę mogą nie
            wystarczyć - zostaw je na małe naklejki do planera. Więcej o
            przygotowaniu zdjęcia przeczytasz w poradniku{" "}
            <Link
              href="/blog/naklejka-ze-zdjecia-jak-przeniesc-wspomnienia-na-naklejke"
              className={linkClass}
            >
              naklejki ze zdjęciem na prezent
            </Link>
            .
          </p>
        </section>

        {/* Cena */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Ile kosztuje prezent dla kociary z naklejkami?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Arkusz A4 z naklejkami ze zdjęciami kota kosztuje 59,00 zł brutto
            bez względu na liczbę zdjęć, a dostawa do paczkomatu 19,99 zł raz za
            zamówienie - razem 78,99 zł. Cena jednej naklejki zależy od
            rozmiaru: im mniejsze naklejki, tym więcej zmieścisz na arkuszu i
            tym taniej wychodzi sztuka.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border/60 shadow-sm">
            <table className="w-full border-collapse bg-white dark:bg-[#003a3b]/40 text-sm">
              <thead>
                <tr className="bg-[#edf6f2] dark:bg-[#002c2e]/60 text-left">
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">
                    Naklejki z kotem na arkuszu A4 (orientacyjnie)
                  </th>
                  <th scope="col" className="p-3 sm:p-4 border-b border-border/60 font-black text-foreground">
                    Cena za sztukę
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICE_PER_PIECE.map((row, i) => (
                  <tr
                    key={row.size}
                    className={
                      i % 2 === 1 ? "bg-[#edf6f2]/30 dark:bg-[#002c2e]/20" : ""
                    }
                  >
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground font-semibold align-top">
                      {row.size}
                    </td>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-black align-top whitespace-nowrap">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground/80 font-semibold leading-relaxed">
            Liczba naklejek zależy od kształtu kota i odstępów - na podglądzie
            arkusza w kreatorze zobaczysz, ile się zmieści.
          </p>

          <h3 className="text-lg sm:text-xl font-black text-foreground font-heading pt-2">
            Parametry naklejek z kotem
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-border/60 shadow-sm">
            <table className="w-full border-collapse bg-white dark:bg-[#003a3b]/40 text-sm">
              <tbody>
                {SPECS.map((row, i) => (
                  <tr
                    key={row.label}
                    className={
                      i % 2 === 1 ? "bg-[#edf6f2]/30 dark:bg-[#002c2e]/20" : ""
                    }
                  >
                    <th
                      scope="row"
                      className="p-3 sm:p-4 border-b border-border/60 text-left font-black text-foreground align-top w-2/5"
                    >
                      {row.label}
                    </th>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <KreatorCta label="Wgraj zdjęcia kota do kreatora" />
        </section>

        {/* Jak zamówić */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Jak zamówić naklejki z kotem na prezent - krok po kroku
          </h2>
          <ol className="space-y-4">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="flex gap-4 bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm"
              >
                <span className="shrink-0 w-9 h-9 rounded-full bg-[#02af7a] text-white flex items-center justify-center font-black">
                  {i + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-black text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground font-medium leading-relaxed">
            Chcesz, żeby naklejka miała kształt kota, a nie prostokąta? Wybierz{" "}
            <Link
              href="/blog/co-to-jest-die-cut-i-kiss-cut-roznice-w-wyleciach-naklejek-reklamowych"
              className={linkClass}
            >
              cięcie die-cut po obrysie
            </Link>
            . Naklejki z kotem drukujemy na tej samej{" "}
            <Link href="/naklejki-foliowe" className={linkClass}>
              wodoodpornej folii winylowej
            </Link>
            , co pozostałe nasze naklejki.
          </p>
        </section>

        {/* Kiedy to zły prezent */}
        <section className="mt-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Kiedy naklejki z kotem nie będą dobrym prezentem?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Naklejki to prezent dla kociary, nie dla kota - jeśli chcesz
            ucieszyć samego kota, lepiej sprawdzi się zabawka albo drapak.
            Naklejka nie pasuje też na miskę mytą w zmywarce ani na tkaninę:
            legowisko, torbę materiałową czy obrożę. Folia winylowa trzyma się
            gładkich, twardych powierzchni. Masz tylko jedno rozmazane zdjęcie
            kota? Najpierw zdobądź oryginał - naklejka nie będzie ostrzejsza niż
            zdjęcie.
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Prezent dla kociary - najczęstsze pytania
          </h2>
          <div className="flex flex-col gap-3.5">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-border/70 dark:border-white/10 bg-white dark:bg-[#003a3b] open:bg-muted/40 dark:open:bg-white/[0.04] shadow-sm open:shadow-md transition-all duration-300"
              >
                <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4.5 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden rounded-2xl">
                  <h3 className="text-sm sm:text-[15px] font-black text-foreground leading-snug">
                    {faq.q}
                  </h3>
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
            Zrób prezent dla kociary z jej własnym kotem
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto">
            Wgraj zdjęcia kota, kliknij „Usuń tło” i ułóż arkusz. Naklejki
            wyprodukujemy w 4-5 dni robocze na wodoodpornej folii winylowej, za
            59,00 zł brutto od arkusza A4, bez minimalnego nakładu.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs font-bold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Tło usuwa
              kreator
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cat className="w-3.5 h-3.5 text-primary" /> Kilka kotów na
              arkuszu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary" /> Produkcja 4-5 dni
            </span>
          </div>
          <div className="pt-2">
            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#02af7a] hover:bg-[#029668] text-white text-sm sm:text-lg font-black tracking-wide uppercase rounded-2xl shadow-[0_4px_14px_0_rgba(2,175,122,0.4)] hover:shadow-[0_6px_20px_0_rgba(2,175,122,0.6)] transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Wgraj zdjęcie kota
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <StickyCTAButton />
    </div>
  );
}
