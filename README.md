# Vizi in viaggio (in sicurezza)

App per turisti sulle leggi su **cannabis, alcol e prostituzione** nel mondo: dove puoi, dove no, senza guai.

> Il repository GitHub e l'URL del sito restano `Fogliolina` per non rompere i link già condivisi.

## Cosa fa

- **Mappamondo 3D** girevole con zoom (pizzico, pulsanti +/-, doppio tocco) e ricerca del paese di destinazione.
- Scheda per paese con la mascotte **fogliolina** in cinque versioni:
  1. verde, occhi rossi, su una panchina: THC anche in pubblico, con limiti;
  2. verde, occhi rossi, su uno sgabello da pub: THC solo in locali o in casa;
  3. verde, occhi normali, che cammina: solo CBD, anche in giro;
  4. gialla su una sedia di casa: CBD solo in casa o in locali;
  5. rossa triste: assolutamente vietato.
- Regole in breve su **possesso, consumo e trasporto**, età minima e accesso per turisti.
- **Stati Uniti**: toccando gli USA si apre la mappa dei 50 stati (+ DC), ognuno con le sue regole.
- **Mappa dei locali** dove la vendita è legale o tollerata: pin, orari con badge "aperto ora", GPS, elenco dei locali più vicini con distanza in metri e indicazioni in Google Maps.
- Sezione **"Attenzione in viaggio"**: quartieri a rischio, truffe ai turisti e consigli pratici.

## Stato del progetto

Prototipo in sviluppo. **I dati legali sono indicativi e da verificare** prima di qualsiasi uso reale o pubblicazione: le leggi cambiano spesso e variano anche dentro lo stesso paese. L'app non vende nulla e non facilita acquisti: è solo informativa.

## Struttura

- `web/index.html` — web app (singolo file, dati inline; mappa locali Leaflet + OpenStreetMap).
- `app/` — modulo Android (Kotlin): WebView a schermo intero che carica la web app dagli asset, con permesso di posizione per il GPS.
- `.github/workflows/build.yml` — a ogni push su `main` compila l'APK debug e lo pubblica come release.

## Compilare

Con Android Studio, oppure da riga di comando con Gradle 8.11.1 e JDK 17:

```bash
gradle assembleDebug
```

L'APK si trova in `app/build/outputs/apk/debug/app-debug.apk`. In alternativa, scarica l'APK dall'ultima release di questo repository.

## Roadmap

- Verifica e aggiornamento sistematico dei dati legali, con fonti e date.
- Pulsanti Uber / taxi verso il locale più vicino.
- Locali dove mangiare vicino alla posizione (in futuro integrazione TheFork in Europa).
- Locali sponsorizzati dichiarati sulla mappa.

## Feedback

Il pulsante «Dicci la tua» in homepage apre un form (stelle, chiarezza delle leggi, cosa manca, testo libero, contatto opzionale) che scrive nella collection `feedback` di **Firestore** (progetto Firebase `vizi-in-viaggio`, utenti anonimi senza login; regole: solo creazione validata, nessuna lettura pubblica). **Firebase Analytics** web registra eventi anonimi (apertura, piattaforma web/PWA/APK, scheda paese/stato, tab leggi, Sorprendimi, invio feedback) senza dati personali. Per ora tutto via Web SDK, anche dentro la WebView Android: `google-services.json` servirà solo per Analytics nativo Android/Crashlytics.
