# ZinkZharp.dk, statisk Eleventy-side

## Trin 1: Udpak og kopier billeder
Kopier de seks originale billedfiler fra det gamle projekts `wwwroot/images` til `src/images`. Se `src/images/README.txt`.

## Trin 2: Installer Node.js
Installer en aktuel LTS-udgave af Node.js (Node 22 eller nyere). Åbn terminal i denne projektmappe.

## Trin 3: Installer afhængigheder
`npm install`

## Trin 4: Start lokal udvikling
`npm run dev`
Åbn adressen vist i terminalen (normalt http://localhost:8080/). Test alle fire sider, billeder, menu og tema.

## Trin 5: Byg produktionsversion
`npm run build`
De færdige filer ligger i `_site/`.

## Trin 6: GitHub
Opret et nyt repository eller en separat branch til migreringen. Commit gerne også `package-lock.json`, som oprettes af `npm install`. Workflowen i `.github/workflows/deploy.yml` forventer branch `main`.
I GitHub: Settings > Pages > Build and deployment > Source: GitHub Actions. Push til main og kontrollér Actions og Pages.

## Trin 7: Eget domæne
Sæt Custom domain i GitHub Settings > Pages til `zinkzharp.dk` FØR DNS-ændring. Konfigurer A-records hos domænets DNS-udbyder efter GitHubs aktuelle vejledning, og CNAME for `www` hvis ønsket. Aktiver Enforce HTTPS, når certifikatet er klar. Bevar MX/TXT-records for e-mail og sørg for, at domænet fortsat er registreret.

## Vigtigt om test
Alle links og assets bruger stier fra roden (`/`). De fungerer på det endelige eget domæne, men ikke nødvendigvis på GitHubs midlertidige projektadresse `brugernavn.github.io/repository/`. Til test på GitHub før DNS-flytning kan du anvende et separat testdomæne eller tilpasse base-stierne midlertidigt. Undgå at ændre DNS før siden er testet.

Trustpilot-widgetten kræver ekstern adgang til Trustpilots script og kan være påvirket af cookies/consent og tredjepartsblokering. Tjek widgetten i browseren.

GitHub Pages har restriktioner for visse kommercielle hjemmesider. Kontrollér vilkårene før du vælger tjenesten til firmaets side.
