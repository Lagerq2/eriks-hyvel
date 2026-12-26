# Eriks Hyvelentreprenad

Öppna `forhandsvisning.html` i webbläsaren för att se den lokala kopian utan server. Skapa om filen med `npm run offline` när innehållet ändras.

## Lokal utveckling

Använd Node.js 24 och npm. Kör `npm install` följt av `npm run dev`. Projektet är statiskt och använder Astro med TypeScript.

Tailwind CSS 4 och Vite-pluginet ligger som valfria beroenden eftersom de saknades i npm-cachen i den nätverksbegränsade utvecklingsmiljön. Med nätåtkomst kan du installera dem explicit med `npm install -D tailwindcss@4 @tailwindcss/vite@4`. Kontrollera med `npm ls tailwindcss @tailwindcss/vite`. Astro aktiverar pluginet automatiskt när det finns. Utan pluginet laddas en liten lokal CSS-fil för de klasser som används i den här versionen.

## Innehåll

Redigera `src/data/company.ts`. Telefonnumret finns i läsbart och internationellt format. När `email` fylls i visas länken till e-post. Ange `area` som ett ortsnamn eller område utan inledande preposition. Kontrollera även sidtiteln, beskrivningen och bildtexterna efter ändringar.

Logotypen och fotot av Mattsson 261 S är sparade i original i `src/assets`. Facebookskärmdumparna har endast använts som källa för företagsnamnet, tjänsterna och kontaktuppgifterna. Lägg godkända arbetsfoton i `src/assets/foton/`. Följande filnamn är förberedda.

| Fil | Motiv |
| --- | --- |
| vaghyvling.jpg | Hyveln i arbete på grusväg |
| hyveljustering.jpg | Finjustering av underlag |
| kantskarning.jpg | Vägkant eller återföring av grus |

Även jpeg, png, webp och avif fungerar. Använd gemener och en fil per motiv. Uppdatera alt-texterna så att de beskriver de faktiska bilderna. Foton visas automatiskt vid respektive tjänst och i galleriet efter ombygge. Med endast ett foto är bildvisaren integrerad i maskinparken. För en annan huvudbild kan du ändra `hero` till exempelvis `photo("hyvel-i-arbete", "Beskrivning av motivet")` när filen finns.

## Test och bygge

- `npm run check` kontrollerar Astro och TypeScript.
- `npm run verify` bygger sidan och kontrollerar interna länkar, filer, bilddata och metadata.
- `npx playwright install chromium` installerar testwebbläsaren.
- `npm test` startar webbserver och testar tre skärmstorlekar samt sparar skärmbilder i test-results.

## Vercel

Efter godkännande kan projektet byggas med Astro-förinställningen, `npm install`, `npm run build` och utdatakatalogen `dist`. Ange `PUBLIC_SITE_URL` som den fullständiga slutliga adressen med https. Vercels produktionsadress används i andra hand. Kontrollera sitemap.xml, robots.txt, kanonisk adress och Open Graph efter domänvalet. Utan angiven domän spärrar robots.txt indexering och bygget använder lokala adresser. Inget publiceringskommando ingår.
