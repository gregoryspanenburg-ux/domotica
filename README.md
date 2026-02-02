# Domotica Applicatie
## Uitdagingen & Prestaties
Beschrijf:
- In het begin was het even zoeken naar een goede manier om het vloerplan correct te laten verschijnen en interactief te maken. Het kostte wat experimenteren om de juiste opbouw van componenten en posities te vinden.
- Shadcn/ui en TailwindCSS waren volledig nieuw voor mij. In het begin was het wat zoeken naar de juiste klassen en werkwijze, maar uiteindelijk ben ik fan geworden van de snelheid en consistentie die dit opleverde.
- Ik heb mijn formulieren zo opgezet dat ze zowel nieuwe items kunnen toevoegen als bestaande kunnen bewerken. Dat vereiste doordachte logica en dynamische defaultvalues — iets wat in het begin niet vanzelf ging.
- De verschillende soorten controls (met elk hun eigen waarden en instellingen) zorgden voor meer complexiteit dan verwacht. Vooral het correct opslaan en laden van deze waarden vroeg extra aandacht.
- Het programmeren van tijdsloten bleek moeilijker dan gedacht. Mijn eerste idee was om met cron-jobs te werken, maar dat bleek niet haalbaar binnen deze setup. Uiteindelijk heb ik een oplossing gemaakt waarbij de applicatie elke minuut de actieve tijdsloten nakijkt.
- Ik ben nog niet helemaal zeker of de huidige oplossing echt “polling” is, maar er zit wél een functie in die periodiek controleert of een tijdslot actief moet worden.
- Zelf ben ik heel trots op mijn voice-assistant, leuk om eens iets helemaal nieuws te programmeren!

---

## Afgewerkte Functionaliteiten ✅
Lijst van alle functies die met succes zijn geïmplementeerd en getest:

- [x] [US1] Verdiepingen beheren (CRUD) om een gebouw met meerdere verdiepingen te
  structureren.
- [x] [US2] Kamers beheren (CRUD) om een grondplan (bovRenaanzicht) per verdieping
  aan te maken.
- [x] [US3] Domotica controls beheren (CRUD) zodat deze beschikbaar zijn voor gebruikers.
- [x] [US4] Globale scenes beheren (CRUD) zodat deze toegankelijk zijn voor alle gebruikers
- [x] [US5] Tijdsloten koppelen aan scènes (CRUD) zodat deze periodiek actief worden
- [x] [US6] Domotica controls zoeken, filteren, bekijken en aanpassen
- [x] [US7] Scenes (CRUD) beheren om eenvoudig eigen voorkeuren in te stellen
- [x] [US8] Scenes activeren en deactiveren om onmiddellijk een bepaalde situatie of sfeer te bekomen
- [x] [US9] De interface in dark/light/system modus zetten (system volgt het dark/light schema van het systeem van de gebruiker)
- [x] [US12] Ondersteuning van voice commando’s om de waarde van controls aan te passen of om scenes te activeren

---
## Onvoltooide / Geplande Functionaliteiten ❌
Zaken die gepland zijn, in ontwikkeling zijn of nog niet zijn geïmplementeerd.

Zoals vermeld bij `Uitdagingen & Prestaties` ben ik niet zeker of mijn oplossing echt gezien kan worden als polling, vooral bij de tijdsloten.