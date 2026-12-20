# Portfolio s prijavom

Web aplikacija u HTML-u, CSS-u i JavaScriptu. Portfolio (o meni, projekti, vještine, kontakt) vide samo korisnici prijavljeni putem Google računa. Prijavu obavlja Firebase Authentication.

3. seminarski rad iz predmeta Softversko inženjerstvo.

**Stranica uživo:** `https://TVOJEIME.github.io/NAZIV-REPOA/login.html`

## Funkcije

- Prijava putem Googlea (`signInWithPopup`)
- Prikaz imena, emaila i fotografije prijavljenog korisnika
- Odjava
- Zaštićen sadržaj: `portfolio.html` otvara se samo prijavljenom korisniku, ostale vraća na `login.html`
- Responzivan raspored za mobilne uređaje

## Struktura projekta

| Fajl | Namjena |
|---|---|
| `login.html`, `login.js` | Početna stranica s dugmetom za Google prijavu |
| `portfolio.html`, `portfolio.js` | Zaštićeni portfolio, podaci korisnika i odjava |
| `firebase-config.js` | Firebase podešavanja i `auth` objekat |
| `style.css` | Stilovi za obje stranice |

## Pokretanje lokalno

1. Preuzmi projekat i otvori folder u VS Codeu.
2. U [Firebase konzoli](https://console.firebase.google.com/) napravi projekat, klikni **Add app**, odaberi **Web** (`</>`) i kopiraj `firebaseConfig` u `firebase-config.js`.
3. Otvori **Security → Authentication → Sign-in method → Add new provider → Google**, uključi ga, odaberi email za podršku i klikni **Save**.
4. U **Authentication → Settings → Authorized domains** dodaj `localhost` (i `TVOJEIME.github.io` za objavljenu verziju).
5. U terminalu u folderu projekta pokreni server: `python -m http.server 5500` (ili `py -m http.server 5500`).
6. Otvori `http://localhost:5500/login.html`.

Stranica se ne otvara dvoklikom na fajl, jer preglednik preko `file://` blokira JavaScript module.

## Objavljivanje na GitHub Pages

U repozitoriju otvori **Settings → Pages**, odaberi **Deploy from a branch**, granu `main` i folder `/ (root)`, pa **Save**.

## Napomene

- `apiKey` u `firebaseConfig` nije tajni podatak za web aplikacije.
- Zaštita portfolija radi u pregledniku. Za pravu zaštitu podataka potreban je Firestore s pravilima pristupa.

## Autor

[Ime i prezime], [razred i škola]
