import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyCTAButton } from "@/components/blog/StickyCTAButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { Metadata } from "next";
import Link from "next/link";
import {
  Scissors,
  Shapes,
  Sparkles,
  Droplets,
  Receipt,
  Layers,
  Truck,
  ShieldCheck,
  Clock,
  ArrowRight,
  Check,
  Sticker,
  Laptop,
  Car,
  Bike,
  Camera,
  Building2,
} from "lucide-react";

const PAGE_PATH = "/naklejki-die-cut";
const PAGE_URL = `https://www.malenaklejki.pl${PAGE_PATH}`;

export const metadata: Metadata = {
  title: "Naklejki die-cut - cięte po obrysie, dowolny kształt",
  description:
    "Zamów naklejki die-cut cięte dokładnie po obrysie grafiki: dowolny kształt zamiast prostokąta, folia winylowa, druk 300 DPI. 59 zł brutto/arkusz A4, od 1 sztuki.",
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: "Naklejki die-cut - cięte po obrysie, dowolny kształt",
    description:
      "Naklejki die-cut wycięte po konturze grafiki na trwałej folii winylowej: dowolny kształt, druk 300 DPI, woda i UV. 59 zł brutto za arkusz A4, od 1 sztuki.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/landing/naklejki-die-cut/arkusz-naklejek-die-cut-rozne-ksztalty.jpg",
        width: 1024,
        height: 1177,
        alt: "Arkusz z kilkunastoma naklejkami die-cut o różnych kształtach wyciętych po obrysie - kot, książki, kubek, aparat i rower, MałeNaklejki",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naklejki die-cut - cięte po obrysie, dowolny kształt",
    description:
      "Naklejki die-cut wycięte dokładnie po konturze grafiki: dowolny kształt, folia winylowa, druk 300 DPI. 59 zł brutto za arkusz A4, od 1 sztuki.",
    images: [
      "/landing/naklejki-die-cut/arkusz-naklejek-die-cut-rozne-ksztalty.jpg",
    ],
  },
};

/**
 * Pytania i odpowiedzi trzymamy w jednej tablicy, żeby widoczny FAQ i schemat
 * FAQPage (JSON-LD) były ZAWSZE identyczne. Odpowiedzi to czysty tekst - ten
 * sam string zasila render i schemat, więc nie da się ich rozjechać.
 *
 * Różnicę die-cut a kiss-cut tłumaczy wpis co-to-jest-die-cut-i-kiss-cut -
 * tutaj tylko odsyłamy do niego linkiem.
 */
const FAQS: { q: string; a: string }[] = [
  {
    q: "Co to są naklejki die-cut?",
    a: "Naklejki die-cut to naklejki wycięte po obrysie grafiki, bez prostokątnego tła wokół motywu. Linia cięcia biegnie wzdłuż konturu logo, ilustracji, napisu albo sylwetki ze zdjęcia, a każda naklejka jest osobną sztuką. W MałeNaklejki drukujemy je na folii winylowej, za 59,00 zł brutto za arkusz A4.",
  },
  {
    q: "Gdzie zamówić naklejki die-cut cięte po obrysie od jednej sztuki?",
    a: "W MałeNaklejki, bez minimalnego nakładu. Wgrywasz grafikę do kreatora arkusza na stronie głównej, wybierasz linię cięcia „Kontur” i formę „Pojedyncze sztuki”, a płacisz 59,00 zł brutto za arkusz A4 - także wtedy, gdy jest na nim jedna naklejka. Na tym samym arkuszu zmieścisz kilka różnych wzorów, każdy z własną linią cięcia.",
  },
  {
    q: "Czy cięcie po obrysie kosztuje więcej niż koło albo prostokąt?",
    a: "Nie. Arkusz A4 kosztuje 59,00 zł brutto bez względu na linię cięcia („Kontur”, „Koło” czy „Prostokąt”) i liczbę wzorów - płacisz za arkusz, a nie za kształt. Rabatu hurtowego nie ma: każdy kolejny arkusz kosztuje tyle samo, a dostawę do paczkomatu (19,99 zł) liczymy raz za całe zamówienie.",
  },
  {
    q: "Jak zamówić naklejki die-cut jako pojedyncze sztuki?",
    a: "W kreatorze, w karcie „Forma zestawu naklejek”, wybierz „Pojedyncze sztuki”. Każdą naklejkę docinamy wtedy osobno do jej kształtu i wysyłamy luzem. Domyślnie zaznaczona jest forma „Pozostawione na arkuszu”, więc zmień ją przed dodaniem do koszyka. Cena się nie zmienia: 59,00 zł brutto za arkusz A4.",
  },
  {
    q: "Czy mogę zamówić naklejki w dowolnym kształcie?",
    a: "Tak. Linia cięcia „Kontur” biegnie wzdłuż obrysu grafiki, więc naklejka może mieć kształt logo, zwierzaka, postaci albo napisu. Jeśli wolisz klasyczny format, w kreatorze wybierzesz „Koło” albo „Prostokąt”. Każdy wzór na arkuszu może mieć inną linię cięcia.",
  },
  {
    q: "Czy kreator wytnie po obrysie zdjęcie z tłem?",
    a: "Tak. Po wgraniu zdjęcia kliknij „Usuń tło” - kreator zostawi główny motyw, a linia cięcia „Kontur” pójdzie wzdłuż jego sylwetki. Najczystszy obrys daje zdjęcie, na którym motyw wyraźnie odcina się od tła. Grafika w PNG z przezroczystym tłem nie wymaga usuwania tła.",
  },
  {
    q: "Czy naklejki die-cut są wodoodporne?",
    a: "Tak. Naklejki die-cut drukujemy na folii winylowej odpornej na wodę i promieniowanie UV, a nie na papierze, więc nie rozmiękną od zachlapania na laptopie, bidonie czy ramie roweru. Nie nadają się do zmywarki - przedmioty z naklejką myj ręcznie.",
  },
  {
    q: "Ile naklejek die-cut zmieszczę na arkuszu A4?",
    a: "Jedną dużą naklejkę do 19 cm w najdłuższym wymiarze albo orientacyjnie kilkadziesiąt małych. Dokładna liczba zależy od rozmiaru, kształtu i odstępów - widzisz ją od razu na podglądzie arkusza w kreatorze. Cały arkusz kosztuje 59,00 zł brutto, więc im mniejsze naklejki, tym niższy koszt sztuki.",
  },
  {
    q: "Ile trwa realizacja naklejek die-cut?",
    a: "Produkcja trwa 4-5 dni robocze od zaksięgowania wpłaty. Potem wysyłamy paczkę do paczkomatu, za 19,99 zł raz za całe zamówienie. Płacisz BLIK-iem albo przez Przelewy24, a całe zamówienie - od wgrania pliku po płatność - załatwiasz online.",
  },
  {
    q: "Czy do naklejek die-cut dostanę fakturę VAT?",
    a: "Tak, wystawiamy fakturę VAT na NIP. Naklejki z logo na paczki i produkty zamówisz na firmę od 1 arkusza A4, za te same 59,00 zł brutto co klient indywidualny, a kilka różnych arkuszy wyślemy w jednej paczce.",
  },
];

/** Obawy rozbrajane przy każdym przycisku do kreatora (blog-agent/facts.md). */
const CTA_REASSURANCE = [
  "Linię cięcia wyznacza kreator",
  "59,00 zł brutto za cały arkusz A4",
  "Różne kształty na jednym arkuszu",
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

/**
 * Cena za sztukę = 59,00 zł brutto za arkusz A4 podzielone przez liczbę
 * naklejek (blog-agent/facts.md). Liczba naklejek to przykład, a nie
 * gwarancja - zależy od rozmiaru, kształtu i odstępów.
 */
const PRICE_ROWS: { count: string; unit: string }[] = [
  { count: "1 duża naklejka", unit: "59,00 zł" },
  { count: "5 naklejek", unit: "11,80 zł" },
  { count: "10 naklejek", unit: "5,90 zł" },
  { count: "20 naklejek", unit: "2,95 zł" },
  { count: "30 naklejek", unit: "ok. 1,97 zł" },
];

const ORDER_STEPS: { title: string; text: string }[] = [
  {
    title: "Wgraj grafikę albo zdjęcie",
    text: "Wgraj do kreatora plik PNG, JPG, WEBP albo PDF - na przykład eksport z Canvy. Zdjęcie z tłem? Kliknij „Usuń tło”, a kreator zostawi sam motyw. Rysunek na papierze możesz sfotografować telefonem.",
  },
  {
    title: "Ustaw cięcie po obrysie i ułóż arkusz",
    text: "Kliknij naklejkę na arkuszu i wybierz linię cięcia „Kontur” - pójdzie wzdłuż obrysu grafiki. Ustaw rozmiar, dołóż kolejne wzory (każdy dostanie własną linię cięcia), a w karcie „Forma zestawu naklejek” wybierz „Pojedyncze sztuki”.",
  },
  {
    title: "Sprawdź podgląd 3D i zapłać",
    text: "Obejrzyj arkusz na podglądzie 3D, dodaj go do koszyka i zapłać BLIK-iem albo przez Przelewy24. Naklejki die-cut produkujemy w 4-5 dni robocze i wysyłamy do paczkomatu.",
  },
];

const USE_CASES: {
  icon: React.ElementType;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}[] = [
  {
    icon: Sticker,
    title: "Wlepki i merch twórców",
    text: "Autorskie wzory wycięte po obrysie wyglądają jak profesjonalny merch - idealne do rozdawania fanom albo sprzedaży w małym nakładzie.",
    href: "/blog/wklepki-i-wlepy-z-wlasnym-nadrukiem-dla-artystow-i-spolecznosci",
    linkLabel: "Wlepki dla artystów i społeczności",
  },
  {
    icon: Laptop,
    title: "Naklejki na laptop i gadżety",
    text: "Nieregularny kształt die-cut podkreśla charakter grafiki na płaskich powierzchniach - laptopie, notesie, butelce czy kasku.",
    href: "/blog/male-naklejki-na-laptopa-jak-wyrazic-siebie-i-stworzyc-wlasny-styl",
    linkLabel: "Małe naklejki na laptopa",
  },
  {
    icon: Building2,
    title: "Logo firmy w kształcie logo",
    text: "Naklejka wycięta po konturze znaku wygląda znacznie lepiej niż logo zamknięte w prostokącie - świetna do brandowania paczek i produktów.",
    href: "/blog/naklejka-z-logo-firmy-jak-skutecznie-brandowac-swoje-produkty",
    linkLabel: "Naklejka z logo firmy",
  },
  {
    icon: Car,
    title: "Naklejki motoryzacyjne i tuningowe",
    text: "Emblematy, numery startowe i grafiki tuningowe cięte po obrysie sprawdzą się na szybie, kasku czy bagażniku i znoszą wodę oraz UV.",
    href: "/blog/naklejki-motoryzacyjne-i-tuningowe-z-wlasnym-nadrukiem",
    linkLabel: "Naklejki motoryzacyjne i tuningowe",
  },
  {
    icon: Bike,
    title: "Rower i sprzęt sportowy",
    text: "Naklejki w kształcie logo lub grafiki na ramę roweru, kask czy bidon - dopasowane do konturu i odporne na deszcz oraz słońce.",
    href: "/blog/naklejki-na-rower-i-akcesoria-sportowe-dla-pasjonatow",
    linkLabel: "Naklejki na rower i sport",
  },
  {
    icon: Camera,
    title: "Zdjęcia wycięte po sylwetce",
    text: "Fotonaklejka z pupilem czy portretem wycięta dokładnie po obrysie postaci to popularny wariant cięcia die-cut ze zdjęcia.",
    href: "/fotonaklejki",
    linkLabel: "Fotonaklejki ze zdjęcia",
  },
];

const ADVANTAGES: { icon: React.ElementType; title: string; text: string }[] = [
  {
    icon: Scissors,
    title: "Cięcie dokładnie po obrysie",
    text: "Ploter tnie folię wzdłuż konturu Twojej grafiki, bez prostych, sztucznych krawędzi. Naklejka wygląda tak, jakby powstała na miarę pod projekt.",
  },
  {
    icon: Shapes,
    title: "Dowolny kształt na jednym arkuszu",
    text: "Zestaw różne wzory o odmiennych kształtach na jednym A4 - każdy zostanie wycięty osobno po swoim obrysie, w tej samej cenie.",
  },
  {
    icon: Sparkles,
    title: "Kreator sam wyznacza linię cięcia",
    text: "Po wgraniu pliku kreator wyznacza linię cięcia wzdłuż konturu grafiki, a tło ze zdjęcia usuwasz przyciskiem „Usuń tło” - bez Photoshopa.",
  },
  {
    icon: Droplets,
    title: "Wodoodporna folia winylowa",
    text: "Drukujemy na trwałej folii winylowej odpornej na wodę i UV. Naklejka die-cut wytrzyma na laptopie, bidonie czy ramie roweru.",
  },
  {
    icon: Receipt,
    title: "Od 1 arkusza, z fakturą VAT",
    text: "Bez minimalnego nakładu: zamówisz jeden arkusz z jedną naklejką albo kilka arkuszy w jednej paczce. Firmom wystawiamy fakturę VAT na NIP.",
  },
  {
    icon: Truck,
    title: "Polska produkcja, paczkomat",
    text: "Naklejki die-cut produkujemy w Polsce w 4-5 dni robocze i wysyłamy z odbiorem w paczkomacie. Wszystko po polsku, z płatnością BLIK i Przelewy24.",
  },
];

const SPECS: { label: string; value: string }[] = [
  {
    label: "Linia cięcia",
    value: "„Kontur” (po obrysie), „Koło” lub „Prostokąt”",
  },
  {
    label: "Forma zestawu",
    value: "Pojedyncze sztuki (die-cut) albo na arkuszu A4",
  },
  { label: "Kształt", value: "Dowolny, dopasowany do konturu grafiki" },
  {
    label: "Wyznaczanie konturu",
    value: "Automatycznie w kreatorze; tło ze zdjęcia usuwa przycisk „Usuń tło”",
  },
  {
    label: "Pliki",
    value: "PNG, JPG, WEBP, PDF; zalecane 300 DPI (bez SVG, AI, EPS)",
  },
  {
    label: "Materiał",
    value: "Folia winylowa z mocnym klejem, bez śladów przy odklejaniu",
  },
  { label: "Powierzchnia", value: "Subtelny połysk" },
  {
    label: "Odporność",
    value: "Woda, promieniowanie UV; nie nadaje się do zmywarki",
  },
  {
    label: "Rozmiar",
    value: "Jedna duża do 19 cm albo orientacyjnie kilkadziesiąt małych na A4",
  },
  {
    label: "Cena",
    value: "59,00 zł brutto za arkusz A4, bez minimalnego nakładu",
  },
  { label: "Produkcja", value: "4-5 dni robocze" },
  {
    label: "Dostawa i płatność",
    value: "Paczkomat 19,99 zł raz za zamówienie; BLIK, Przelewy24",
  },
  { label: "Faktura", value: "Faktura VAT na NIP" },
];

const linkClass =
  "text-primary font-bold underline underline-offset-4 hover:text-primary/80 transition-colors";

export default function NaklejkiDieCutPage() {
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
              name: "Naklejki die-cut",
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Naklejki die-cut cięte po obrysie",
          description:
            "Naklejki die-cut wycięte dokładnie po obrysie grafiki na trwałej folii winylowej odpornej na wodę i UV: dowolny kształt, linię cięcia wyznacza kreator, pojedyncze sztuki albo arkusz. Stała cena 59,00 zł brutto za arkusz A4, bez minimalnego nakładu, z odbiorem w paczkomacie.",
          image: "https://www.malenaklejki.pl/images/logo/favicon.png",
          brand: { "@type": "Brand", name: "MałeNaklejki" },
          category: "Naklejki die-cut - cięcie po obrysie",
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
                handlingTime: {
                  "@type": "QuantitativeValue",
                  // Produkcja 4-5 dni robocze (blog-agent/facts.md, decyzja z 2026-08-17).
                  minValue: 4,
                  maxValue: 5,
                  unitCode: "d",
                },
                transitTime: {
                  "@type": "QuantitativeValue",
                  minValue: 1,
                  maxValue: 2,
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
          name: "Naklejki die-cut cięte po obrysie",
          url: PAGE_URL,
          isPartOf: { "@id": "https://www.malenaklejki.pl/#website" },
          dateModified: "2026-11-28T00:00:00+01:00",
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
                Naklejki die-cut
              </span>
            </li>
          </ol>
        </nav>

        {/* Hero: akapit-odpowiedź (pytanie AI strony) i przycisk do kreatora
            mieszczą się w pierwszym ekranie przy 375 px. */}
        <section className="bg-white dark:bg-[#003a3b] rounded-3xl border border-border/40 p-5 sm:p-10 md:p-12 shadow-sm space-y-4 sm:space-y-5">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-black tracking-wide uppercase">
            <Scissors className="w-4 h-4" />
            Cięcie po obrysie
          </span>

          <h1 className="text-[28px] sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-foreground font-heading">
            Naklejki die-cut - cięte po obrysie
          </h1>

          <p className="text-sm sm:text-lg text-foreground/90 font-semibold leading-relaxed">
            <strong>Naklejki die-cut</strong> cięte po obrysie zamówisz w
            MałeNaklejki od 1 sztuki: wgrywasz grafikę do kreatora arkusza,
            który sam wyznacza linię cięcia wzdłuż konturu, i wybierasz formę
            „Pojedyncze sztuki”. Arkusz A4 kosztuje{" "}
            <strong>59,00 zł brutto</strong> bez względu na kształt i liczbę
            wzorów, a produkcja na folii winylowej trwa 4-5 dni robocze.
          </p>

          <div id="first-article-banner" className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#02af7a] hover:bg-[#029668] text-white text-sm sm:text-base font-black tracking-wide uppercase rounded-2xl shadow-[0_4px_14px_0_rgba(2,175,122,0.4)] hover:shadow-[0_6px_20px_0_rgba(2,175,122,0.6)] transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Zamów naklejki po obrysie
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/blog/co-to-jest-die-cut-i-kiss-cut-roznice-w-wyleciach-naklejek-reklamowych"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-border text-foreground text-sm sm:text-base font-bold rounded-2xl hover:border-primary hover:text-primary transition-all duration-300"
              >
                Die-cut czy kiss-cut?
              </Link>
            </div>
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
            { value: "Dowolny", label: "Kształt po obrysie" },
            { value: "od 1 szt.", label: "Bez min. nakładu" },
            { value: "4-5 dni", label: "Produkcja (dni robocze)" },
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

        {/* Cena */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Ile kosztują naklejki die-cut?
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 font-semibold leading-relaxed">
            Naklejki die-cut w MałeNaklejki kosztują 59,00 zł brutto za arkusz
            A4, bez względu na kształt, linię cięcia i liczbę wzorów. Cena za
            sztukę zależy więc od tego, ile naklejek ułożysz na arkuszu: jedna
            duża kosztuje 59,00 zł, a przy 30 małych wychodzi ok. 1,97 zł za
            sztukę. Dostawa do paczkomatu to 19,99 zł za zamówienie.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border/60 shadow-sm">
            <table className="w-full border-collapse bg-white dark:bg-[#003a3b]/40 text-sm">
              <caption className="sr-only">
                Cena naklejek die-cut za sztukę przy różnej liczbie naklejek
                na arkuszu A4
              </caption>
              <thead>
                <tr className="bg-[#edf6f2]/60 dark:bg-[#002c2e]/40">
                  <th
                    scope="col"
                    className="p-3 sm:p-4 border-b border-border/60 text-left font-black text-foreground"
                  >
                    Naklejki na arkuszu A4
                  </th>
                  <th
                    scope="col"
                    className="p-3 sm:p-4 border-b border-border/60 text-left font-black text-foreground"
                  >
                    Cena arkusza
                  </th>
                  <th
                    scope="col"
                    className="p-3 sm:p-4 border-b border-border/60 text-left font-black text-foreground"
                  >
                    Cena za sztukę
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map((row, i) => (
                  <tr
                    key={row.count}
                    className={
                      i % 2 === 1 ? "bg-[#edf6f2]/30 dark:bg-[#002c2e]/20" : ""
                    }
                  >
                    <th
                      scope="row"
                      className="p-3 sm:p-4 border-b border-border/60 text-left font-bold text-foreground align-top"
                    >
                      {row.count}
                    </th>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground/80 dark:text-[#a0d4c8] font-semibold align-top whitespace-nowrap">
                      59,00 zł
                    </td>
                    <td className="p-3 sm:p-4 border-b border-border/60 text-foreground font-black align-top whitespace-nowrap">
                      {row.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
            Liczba naklejek to przykład: ile zmieścisz, zależy od rozmiaru,
            kształtu i odstępów. Ceny brutto, bez dostawy.
          </p>
          <h3 className="text-lg sm:text-xl font-black text-foreground">
            Kiedy naklejki die-cut się nie opłacają
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Jeśli potrzebujesz jednej małej naklejki, płacisz za cały arkusz -
            dołóż wtedy na wolne miejsce inne wzory albo kopie przyciskiem
            „Wypełnij arkusz”. Przy setkach identycznych naklejek nie dostaniesz
            rabatu hurtowego: każdy kolejny arkusz kosztuje 59,00 zł. A gdy
            grafika ma tło, które ma zostać (kod QR, zdjęcie w kadrze), wybierz
            „Prostokąt” zamiast cięcia po obrysie.
          </p>
          <KreatorCta label="Ułóż arkusz naklejek die-cut" />
        </section>

        {/* Jak zamówić */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Jak zamówić naklejki cięte po obrysie?
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 font-semibold leading-relaxed">
            Naklejki cięte po obrysie zamówisz w kreatorze arkusza w trzech
            krokach: wgrywasz grafikę, ustawiasz linię cięcia „Kontur” i formę
            „Pojedyncze sztuki”, a potem płacisz za arkusz A4. Nie rysujesz
            ścieżki cięcia w programie graficznym - kreator wyznacza ją sam
            wzdłuż konturu motywu, a na podglądzie 3D widzisz arkusz przed
            zamówieniem.
          </p>
          <ol className="space-y-4">
            {ORDER_STEPS.map((step, i) => (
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
            Chcesz przenieść na naklejkę własne zdjęcie wycięte po sylwetce?
            Zrób z niego{" "}
            <Link href="/fotonaklejki" className={linkClass}>
              fotonaklejkę ze zdjęcia
            </Link>
            . Naklejki die-cut drukujemy na tej samej{" "}
            <Link href="/naklejki-foliowe" className={linkClass}>
              wodoodpornej folii winylowej
            </Link>
            , co pozostałe nasze naklejki.
          </p>
        </section>

        {/* Plik */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Jaki plik przygotować na naklejki po obrysie?
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 font-semibold leading-relaxed">
            Na naklejki po obrysie najlepiej przygotować plik PNG z
            przezroczystym tłem w rozdzielczości 300 DPI - kreator poprowadzi
            wtedy linię cięcia dokładnie wzdłuż motywu. Przyjmuje też JPG, WEBP
            i PDF, a tło ze zdjęcia usuniesz przyciskiem „Usuń tło”. Plików
            SVG, AI, EPS, CDR i PSD kreator nie przyjmuje - wyeksportuj je do
            PNG albo PDF.
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
              <Check className="w-4 h-4 mt-1 shrink-0 text-primary" />
              <span>
                <strong className="text-foreground">Skąd wziąć grafikę:</strong>{" "}
                wygenerujesz ją w ChatGPT, Gemini albo Midjourney, a napis czy
                prosty układ przygotujesz w Canvie lub Wordzie. Kreator nie ma
                edytora tekstu, więc napis dodaj w pliku przed wgraniem - jak to
                zrobić, pokazujemy w poradniku o{" "}
                <Link
                  href="/blog/naklejki-z-wlasnym-napisem-jak-przygotowac-plik-i-zamowic-online"
                  className={linkClass}
                >
                  naklejkach z własnym napisem
                </Link>
                .
              </span>
            </li>
            <li className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
              <Check className="w-4 h-4 mt-1 shrink-0 text-primary" />
              <span>
                <strong className="text-foreground">PDF:</strong> każda strona
                to osobna naklejka (naraz do 10 stron, plik bez hasła, do 50
                MB). Puste marginesy strony kreator przycina.
              </span>
            </li>
            <li className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
              <Check className="w-4 h-4 mt-1 shrink-0 text-primary" />
              <span>
                <strong className="text-foreground">Małe naklejki:</strong> przy
                drobnych wzorach i cienkich liniach przyda się plik w
                rozdzielczości wyższej niż 300 DPI, żeby krawędzie były ostre.
              </span>
            </li>
          </ul>
        </section>

        {/* Czym są */}
        <section className="mt-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Czym są naklejki die-cut i jak powstają
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="relative w-full aspect-square rounded-2xl shadow-sm border border-border/40 overflow-hidden flex items-start justify-center bg-black/5 dark:bg-[#003a3b]/40">
              <img
                src="/landing/naklejki-die-cut/arkusz-naklejek-die-cut-rozne-ksztalty.jpg"
                alt="Arkusz z kilkunastoma naklejkami die-cut o różnych kształtach - kot, książki, kubek, aparat i rower wycięte po obrysie, na drewnianym biurku obok szkicownika."
                className="w-full h-auto [clip-path:inset(0_0_12%_0)]"
              />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="relative w-full aspect-square rounded-2xl shadow-sm border border-border/40 overflow-hidden flex items-start justify-center bg-black/5 dark:bg-[#003a3b]/40">
              <img
                src="/landing/naklejki-die-cut/jak-powstaje-naklejka-die-cut-ze-zdjecia.jpg"
                alt="Jak powstaje naklejka die-cut ze zdjęcia - zdjęcie z telefonu zamienione w naklejkę wyciętą dokładnie po obrysie sylwetki na białym tle."
                className="w-full h-auto [clip-path:inset(0_0_12%_0)]"
              />
            </div>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Naklejki die-cut (z ang. „cięcie matrycą”) to naklejki wycięte
            dokładnie po obrysie grafiki - bez marginesu i bez prostokątnego
            tła. Ploter prowadzi ostrze wzdłuż konturu Twojego motywu, więc
            naklejka przybiera kształt sylwetki zwierzaka, zarysu logo czy
            nieregularnego rysunku. To ten szczegół sprawia, że naklejki
            wyglądają jak profesjonalny merch dopasowany na miarę, a nie jak
            seria etykiet w kwadratach. Gdy logo albo monogram jest wpisany w
            okrąg, lepiej wypadnie cięcie w koło - kiedy wybrać ten kształt,
            piszemy w poradniku o{" "}
            <Link
              href="/blog/naklejki-okragle-z-wlasnym-nadrukiem"
              className={linkClass}
            >
              okrągłych naklejkach z własnym nadrukiem
            </Link>
            .
          </p>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Kontur przygotowuje kreator: wgrywasz plik, a linia cięcia sama
            układa się wzdłuż motywu. Nie potrzebujesz Photoshopa ani
            umiejętności graficznych. Na czym polega{" "}
            <Link
              href="/blog/co-to-jest-die-cut-i-kiss-cut-roznice-w-wyleciach-naklejek-reklamowych"
              className={linkClass}
            >
              różnica między die-cut a kiss-cut
            </Link>{" "}
            i kiedy wybrać który wykrój, wyjaśniamy w osobnym poradniku.
          </p>
        </section>

        {/* Zastosowania */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Gdzie nakleić naklejki die-cut?
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 font-semibold leading-relaxed">
            Naklejki die-cut najlepiej trzymają się gładkich, płaskich
            powierzchni: laptopa, bidonu, kasku, ramy roweru, notesu albo
            kartonu wysyłkowego. Folia winylowa jest odporna na wodę i UV, a
            klej nie zostawia śladów przy odklejaniu. Naklejka nie nadaje się
            do zmywarki - kubek czy bidon z naklejką myj ręcznie.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="relative w-full aspect-square rounded-2xl shadow-sm border border-border/40 overflow-hidden flex items-start justify-center bg-black/5 dark:bg-[#003a3b]/40">
              <img
                src="/landing/naklejki-die-cut/naklejki-die-cut-na-laptopie.jpg"
                alt="Naklejki die-cut na pokrywie laptopa - grafiki wycięte po obrysie (fala, kot z lotosem, planeta) naklejone obok siebie."
                className="w-full h-auto [clip-path:inset(0_0_12%_0)]"
              />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="relative w-full aspect-square rounded-2xl shadow-sm border border-border/40 overflow-hidden flex items-start justify-center bg-black/5 dark:bg-[#003a3b]/40">
              <img
                src="/landing/naklejki-die-cut/naklejka-die-cut-z-logo-firmy-na-paczce.jpg"
                alt="Naklejka die-cut z logo firmy wycięta po konturze znaku, naklejona na kartonowej paczce z kraftu - brandowanie opakowań."
                className="w-full h-auto [clip-path:inset(0_0_12%_0)]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {USE_CASES.map((uc) => {
              const Icon = uc.icon;
              return (
                <div
                  key={uc.title}
                  className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-black text-foreground leading-snug">
                      {uc.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    {uc.text}
                  </p>
                  {uc.href && (
                    <Link
                      href={uc.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary/80 transition-colors"
                    >
                      {uc.linkLabel}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Specyfikacja */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Specyfikacja naklejek die-cut
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            Parametry cięcia, materiału i warunki zamówienia w jednym miejscu -
            zanim wgrasz plik i zamówisz naklejki cięte po obrysie.
          </p>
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
        </section>

        {/* Zalety */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Dlaczego warto zamówić naklejki die-cut w MałeNaklejki
          </h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="relative w-full aspect-square rounded-2xl shadow-sm border border-border/40 overflow-hidden flex items-start justify-center bg-black/5 dark:bg-[#003a3b]/40 my-6 max-w-md mx-auto">
            <img
              src="/landing/naklejki-die-cut/naklejka-die-cut-z-pupilem-na-kubku.png"
              alt="Personalizowana naklejka die-cut z pupilem - portret jamnika z imieniem wycięty po obrysie sylwetki, naklejony na białym kubku termicznym."
              className="w-full h-auto [clip-path:inset(0_0_12%_0)]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="bg-white dark:bg-[#003a3b] rounded-2xl border border-border/40 p-5 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-black text-foreground leading-snug">
                      {adv.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    {adv.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">
            Naklejki die-cut - najczęstsze pytania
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
            Zamów naklejki die-cut cięte po obrysie
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto">
            Wgraj grafikę do kreatora, zostaw linię cięcia „Kontur” i wybierz
            formę „Pojedyncze sztuki”. Naklejki die-cut wyprodukujemy w 4-5 dni
            robocze za stałe 59,00 zł brutto od arkusza A4 - na folii winylowej
            odpornej na wodę i UV, w dowolnym kształcie i bez minimalnego
            nakładu.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs font-bold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Shapes className="w-3.5 h-3.5 text-primary" /> Dowolny kształt
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-primary" /> Folia winylowa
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
              Wgraj grafikę do kreatora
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
