// Zgłoszenie treści po wdrożeniu: kontrola strony na produkcji, IndexNow i adresy do GSC.
//
// Użycie (procedura w tresci/system.md, sekcja 6):
//   npm run tresci:zglos -- --nowa /blog/naklejki-walentynkowe     nowy wpis: dokłada /blog
//   npm run tresci:zglos -- /fotonaklejki                           istotna aktualizacja
//   npm run tresci:zglos -- --czekaj --nowa /blog/x                 najpierw czeka na wdrożenie Vercela
//   npm run tresci:zglos -- --sprawdz /blog/x                       tylko kontrola, bez IndexNow i zapisu
//   ... --gsc                                                       wypisuje adresy do „Sprawdź dowolny URL” w GSC
//
//   ... --commit <sha>                                              czeka na ten commit zamiast HEAD
//
// Najpierw wdrożenie: status commita HEAD (albo nowszego na origin/main) z publicznego API
// GitHuba, do którego Vercel wpisuje wynik buildu. Sam kod 200 nie wystarcza, bo po nieudanym
// buildzie produkcja dalej podaje poprzednią wersję (tak było 22.12.2026). Bez udanego
// wdrożenia nie ma IndexNow. Z `--czekaj` pyta co 30 s, najwyżej 10 min.
// Potem kontrola strony: 200, brak `noindex`, canonical na siebie, <title>, adres w sitemapie,
// a przy wpisie także tytuł i data zmiany z pliku. Po zgłoszeniu zapisuje datę
// w `zgloszenia.indexnow` pozycji rejestru. Kody wyjścia: 1 - złe wywołanie albo IndexNow, 2 - nie zgłoszono.
// Klucz IndexNow to plik public/ping-sitemap.txt (jawny z założenia).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../..", import.meta.url).pathname;
const ADRES = "https://www.malenaklejki.pl";
const REPO = "JDalaszynski/malenaklejki";
const REJESTR = join(root, "tresci/rejestr.json");
const KLUCZ = readFileSync(join(root, "public/ping-sitemap.txt"), "utf8").trim();

const arg = process.argv.slice(2);
const czekaj = arg.includes("--czekaj");
const nowa = arg.includes("--nowa");
const tylkoSprawdz = arg.includes("--sprawdz");
const gsc = arg.includes("--gsc");
const commitArg = arg.includes("--commit") ? arg[arg.indexOf("--commit") + 1] : "HEAD";
const podane = arg.filter((a) => a.startsWith("/"));
if (!podane.length) {
  console.error("Podaj ścieżki, np. npm run tresci:zglos -- --nowa /blog/naklejki-walentynkowe");
  process.exit(1);
}
// Nowy wpis zmienia też listę na /blog, więc /blog idzie razem z nim.
const sciezki = [...new Set([...podane, ...(nowa && podane.some((s) => s.startsWith("/blog/")) ? ["/blog"] : [])])];

const pauza = (s) => new Promise((r) => setTimeout(r, s * 1000));
const dzis = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Warsaw" });

// ---------------------------------------------------------------------------
// Wdrożenie commita
// ---------------------------------------------------------------------------

const git = (...a) => execFileSync("git", ["-C", root, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

function odmowa(powod) {
  console.error(`✗ ${powod}\n\nNie zgłaszam: IndexNow i GSC dopiero, gdy nowa wersja jest na produkcji.`);
  process.exit(2);
}

/** Commit, który ma być na produkcji, i nowszy czubek origin/main, jeśli go zawiera. */
function commityDoSprawdzenia() {
  let sha;
  try {
    sha = git("rev-parse", "--verify", `${commitArg}^{commit}`);
  } catch {
    console.error(`Nie ma commita „${commitArg}”.`);
    process.exit(1);
  }
  try {
    git("fetch", "--quiet", "origin", "main");
  } catch {
    console.log("Nie udało się pobrać origin/main - korzystam z ostatniego znanego stanu.");
  }
  try {
    git("merge-base", "--is-ancestor", sha, "origin/main");
  } catch {
    odmowa(`commit ${sha.slice(0, 7)} nie jest na origin/main - najpierw push`);
  }
  return [...new Set([git("rev-parse", "origin/main"), sha])];
}

/** `success`, `pending`, `failure` albo `error` z Vercela; `nieznany`, gdy API nie odpowiada. */
async function stanWdrozenia(sha) {
  try {
    const odp = await fetch(`https://api.github.com/repos/${REPO}/commits/${sha}/status`, { headers: { Accept: "application/vnd.github+json", "User-Agent": "malenaklejki-zglos/1.0" } });
    if (!odp.ok) return { stan: "nieznany", opis: `API GitHuba: ${odp.status}` };
    const vercel = (await odp.json()).statuses.find((x) => x.context.startsWith("Vercel"));
    return vercel ? { stan: vercel.state, opis: vercel.description ?? "" } : { stan: "pending", opis: "Vercel jeszcze nie zaczął" };
  } catch (e) {
    return { stan: "nieznany", opis: e.message };
  }
}

async function czekajNaWdrozenie() {
  const niezapisane = git("status", "--porcelain", "--", ...pliki());
  if (niezapisane) odmowa(`strona ma zmiany bez commita:\n${niezapisane}`);
  const commity = commityDoSprawdzenia();
  const proby = czekaj ? 21 : 1;
  let stany = [];
  for (let i = 0; i < proby; i++) {
    if (i) await pauza(30);
    stany = [];
    for (const sha of commity) stany.push({ sha: sha.slice(0, 7), ...(await stanWdrozenia(sha)) });
    const udany = stany.find((x) => x.stan === "success");
    if (udany) return console.log(`✓ wdrożenie ${udany.sha}`);
    if (stany.every((x) => x.stan === "failure" || x.stan === "error")) {
      odmowa(`wdrożenie ${stany[0].sha} nie powiodło się, na produkcji jest poprzednia wersja: ${stany[0].opis}\n  Przy błędzie next/font/google ponów push, przy innym popraw build.`);
    }
    if (czekaj && i % 4 === 0) console.log(`Czekam na wdrożenie ${stany[0].sha}: ${stany[0].stan} (${stany[0].opis})…`);
  }
  odmowa(`wdrożenie ${stany[0].sha} niepotwierdzone: ${stany[0].stan} (${stany[0].opis}). ${czekaj ? "Sprawdź Vercel." : "Dodaj --czekaj albo ponów później."}`);
}

// ---------------------------------------------------------------------------
// Strona na produkcji
// ---------------------------------------------------------------------------

const plikStrony = (s) => (s.startsWith("/blog/") ? `src/content/blog/${s.slice(6)}.md` : `src/app${s === "/" ? "" : s}/page.tsx`);
function pliki() {
  const istniejace = sciezki.map(plikStrony).filter((p) => existsSync(join(root, p)));
  return istniejace.length ? istniejace : ["src"];
}

const bezEncji = (t) => t.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** Czy produkcja podaje tytuł i datę zmiany wpisu z pliku. */
function staraWersja(sciezka, html) {
  const plik = join(root, plikStrony(sciezka));
  if (!sciezka.startsWith("/blog/") || !existsSync(plik)) return [];
  const fm = readFileSync(plik, "utf8").match(/^---([\s\S]*?)---/)?.[1] ?? "";
  const pole = (n) => fm.match(new RegExp(`^${n}:\\s*(["']?)(.*?)\\1\\s*$`, "m"))?.[2].replace(/\\"/g, '"');
  const tytul = pole("title");
  const data = pole("updated") || pole("date");
  const bledy = [];
  const naStronie = bezEncji(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  if (tytul && !naStronie.startsWith(tytul)) bledy.push(`stara wersja: title „${naStronie}” zamiast „${tytul}”`);
  if (data && !html.includes(`"dateModified":"${data}`)) bledy.push(`stara wersja: brak dateModified ${data}`);
  return bledy;
}

async function kontrola(sciezka, mapa) {
  const url = `${ADRES}${sciezka}`;
  const odp = await fetch(url, { redirect: "manual", headers: { "User-Agent": "malenaklejki-zglos/1.0" } });
  const html = odp.status === 200 ? await odp.text() : "";
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const bledy = [];
  if (odp.status === 403 && odp.headers.get("x-vercel-mitigated")) bledy.push("403 z kontrolą Vercela - nie ponawiaj teraz, sprawdź stronę w przeglądarce");
  else if (odp.status !== 200) bledy.push(`status ${odp.status}`);
  if (/noindex/i.test(odp.headers.get("x-robots-tag") ?? "")) bledy.push("nagłówek X-Robots-Tag: noindex");
  if (html && /<meta name="robots" content="[^"]*noindex/i.test(html)) bledy.push("meta robots noindex");
  if (html && (!canonical || new URL(canonical, ADRES).href.replace(/\/$/, "") !== url.replace(/\/$/, ""))) bledy.push(`canonical ${canonical ?? "brak"} zamiast ${url}`);
  if (html && !/<title>[^<]+<\/title>/.test(html)) bledy.push("brak <title>");
  if (html) bledy.push(...staraWersja(sciezka, html));
  const bezUkosnika = url.replace(/\/$/, "");
  if (!mapa.includes(`<loc>${bezUkosnika}</loc>`) && !mapa.includes(`<loc>${bezUkosnika}/</loc>`)) bledy.push("brak w sitemap.xml");
  return bledy;
}

async function sprawdzWszystkie() {
  const mapa = await fetch(`${ADRES}/sitemap.xml`).then((r) => (r.ok ? r.text() : ""));
  const wynik = {};
  for (const s of sciezki) wynik[s] = await kontrola(s, mapa);
  return wynik;
}

await czekajNaWdrozenie();

// Po udanym buildzie domena przełącza się w kilka sekund, stąd najwyżej 3 wejścia co 20 s.
let wynik;
const proby = czekaj ? 3 : 1;
for (let i = 0; i < proby; i++) {
  if (i) await pauza(20);
  wynik = await sprawdzWszystkie();
  if (Object.values(wynik).every((b) => !b.length)) break;
  if (Object.values(wynik).some((b) => b.some((x) => x.startsWith("403")))) break;
}

let ok = true;
for (const [s, bledy] of Object.entries(wynik)) {
  console.log(`${bledy.length ? "✗" : "✓"} ${ADRES}${s}${bledy.length ? `: ${bledy.join("; ")}` : ""}`);
  if (bledy.length) ok = false;
}
if (!ok) {
  console.error("\nNie zgłaszam: najpierw wdrożenie i poprawna strona. Ponów za kilka minut, bez pętli.");
  process.exit(2);
}
if (tylkoSprawdz) process.exit(0);

const odp = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(ADRES).host, key: KLUCZ, keyLocation: `${ADRES}/ping-sitemap.txt`, urlList: sciezki.map((s) => `${ADRES}${s}`) }),
});
console.log(`\nIndexNow: ${odp.status} ${odp.statusText} (${sciezki.length} adresów)`);
if (!odp.ok) process.exit(1);

// Data zgłoszenia w rejestrze: panel pokazuje ją przy treści.
const rejestr = JSON.parse(readFileSync(REJESTR, "utf8"));
const zapisane = [];
for (const t of rejestr.tresci) {
  if (sciezki.includes(t.sciezka)) {
    t.zgloszenia = { ...(t.zgloszenia ?? {}), indexnow: dzis };
    zapisane.push(t.id);
  }
}
if (zapisane.length) {
  writeFileSync(REJESTR, `${JSON.stringify(rejestr, null, 2)}\n`);
  console.log(`Zapisano zgloszenia.indexnow = ${dzis} w tresci/rejestr.json: ${zapisane.join(", ")}.`);
}

if (gsc) {
  console.log("\nGSC (usługa sc-domain:malenaklejki.pl): wpisz adres w pole „Sprawdź dowolny URL”, potem „Poproś o zindeksowanie”.");
  console.log("Najwyżej ok. 10 próśb dziennie i raz na adres w ciągu 7 dni. Bezpośredni link /inspect?id= daje 404.");
  for (const s of podane) console.log(`  ${ADRES}${s}`);
  console.log("Po prośbie wpisz datę w zgloszenia.gsc tej pozycji w tresci/rejestr.json.");
}
