# FoodWars V7 – Style Collection

## Installation (nur GitHub)
1. In FoodWars Einstellungen > Daten exportieren (Sicherung privat behalten).
2. index.html im Repository-Hauptverzeichnis ersetzen. Für künftige Änderungen auch die Dateien in src/ ersetzen; vorhandene andere Dateien behalten.
3. GitHub Pages veröffentlichen lassen, auf allen Geräten Strg+F5 drücken.
4. Neuen Look speichern und auf zweitem Gerät über den bestehenden Team-Link prüfen.

Keine Änderungen an Cloudflare, D1, TEAM_KEY, PAGE_ORIGIN oder worker.mjs. Dieses Update enthält absichtlich keinen Worker. Der Browser speichert erweiterte Avatar-Optionen im Feld look7; die bestehenden numerischen Felder bleiben mit dem V3-Worker kompatibel. Die bestehende Verbindungsadresse und Browser-Speicherpfade bleiben erhalten. Andere, ältere Clients sollten nicht mehr gleichzeitig editieren.

21 Frisuren (16 Männerstyles, fünf Frauenstyles); 10 Bartoptionen einschließlich glatt rasiert; 12 Brillenoptionen einschließlich keine; 21 Oberteile, 9 Hosen, 7 Schuhe, 8 Komplett-Looks; 9 kombinierbare Accessoires. Die ursprünglichen Haar-IDs bleiben intern erhalten, nicht mehr angebotene Altfrisuren werden nicht automatisch ersetzt. V6 hat Haar-IDs umnummeriert; unmarkierte V6-Daten können nicht eindeutig von V3-Daten unterschieden werden. Wenn V6 bereits genutzt wurde und Frisuren anders dargestellt werden, bitte diese einmal neu auswählen. Keine automatische destruktive Migration.

Lokale Prüfungen: node test.mjs (vorhanden); node test-v7.mjs (504 Geometrie-Builds; 252 Speicher-/Ladezyklen gegen alten V3-Vertrag). Chromium-DOM-Test mit simuliertem localStorage: Auswahl, Scrollen, Speichern und Wiederherstellen. Keine Live-Cloudflare-Prüfung.

Für Änderungen am Quellcode: python src/build.py erzeugt nur index.html. --worker nur bei bewusster Backend-Entwicklung verwenden.
