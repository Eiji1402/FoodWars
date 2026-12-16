# FoodWars · Version 3 · Desktop

FoodWars lost zwei verschiedene aktive Personen für die Essensplanung aus. Die Seite läuft als einzelne HTML-Datei. Ein Server ist nur für den gemeinsamen Stand der Geräte erforderlich.

## 1. Sofort ausprobieren

Öffne **index.html** in einem aktuellen Browser, zum Beispiel Edge oder Chrome. Beim ersten Öffnen siehst du Alex und Lea als Beispielduo. Erst mit der ersten Auslosung beginnen Verlauf und Rotation. Unter **Team verwalten** kannst du mit **Eigenes Team** die Beispiele entfernen und danach die Namen eintragen. Auch die erste direkte Eingabe eines eigenen Namens ersetzt die unveränderte Beispielliste einschließlich ihrer Testziehungen. Wenn du stattdessen einen Beispiel-Avatar speicherst oder entfernst, wird die Liste als eigenes Team übernommen.

- Klicke in der Lobby auf ein Namensschild, um die Figur zu bearbeiten. Auf die Figur selbst zu tippen, lässt sie winken. Ziehe im Editor mit der Maus über die Figur, um sie frei zu drehen. Die Pfeile drehen jeweils um 30 Grad. Ein Doppelklick auf die Bühne bringt die Figur zurück in die Vorderansicht.
- Bei Urlaub oder Krankheit stellst du die Person mit **Aktiv** auf **Pausiert**. Mit **Pausiert** holst du sie zurück.
- Unter der Bühne wählst du die Animation, daneben die Regel. Mit **Duo auslosen** oder **Neu auslosen** startet die Ziehung. **Überspringen** beendet nur die Animation. Das Ergebnis ist schon gespeichert. Jede erneute Auslosung zählt als neuer Eintrag.
- Unter **Verlauf** siehst du die Teams mit Datum, den häufigsten Zweier und wie oft jede Person dran war. Historische Einträge behalten die damaligen Namen auch nach Änderung oder Entfernung. Das Zurücksetzen löscht den gesamten Verlauf und die laufende Rotation.
- Ton und reduzierte Bewegung gelten pro Gerät. Unter **Haare → Alle 28** stehen weitere Frisuren und Farben zur Wahl. Eine neue Frisur nimmt eine aufgesetzte Mütze ab. Unter **Extras** lässt sich die Mütze wieder aufsetzen.
- Die lokale Speicherung hängt vom Browser, Profil und der Seitenadresse ab. Datei, veröffentlichte Website und unterschiedliche Adressen können getrennte Daten haben. Bei gesperrtem Speicher oder im privaten Fenster können Änderungen verloren gehen. Verwende **Einstellungen → Daten exportieren** für eine Sicherung. Auf der neuen Seite lässt sich diese vor der Verbindung über **Daten importieren** einlesen.

### Spielregeln

| Regel | Auswahl |
| --- | --- |
| Reiner Zufall | Jede aktive Person hat in jeder Ziehung dieselben Chancen. |
| Faire Rotation | Wer schon dran war, wartet, bis alle aktuell Aktiven dran waren. Bleibt genau eine Person übrig, kommt die zweite aus der nächsten Runde. Innerhalb eines Duos ist eine Wiederholung ausgeschlossen. |
| Wiederholungsschutz | Die beiden zuletzt Gezogenen setzen nach Möglichkeit aus. Bei drei Aktiven kann eine Person erneut drankommen. |

Andere Spielregeln lassen die laufende faire Rotation unverändert. Technische Grenzen sind 100 Personen, 28 Zeichen pro Name und die letzten 2.000 Ziehungen. Die Ansicht ist für PCs ab 1.000 Pixel Fensterbreite ausgelegt. Die Animation visualisiert die Auswahl. Die Zufallszahlen kommen aus Web Crypto.

## 2. Die eigene Seite veröffentlichen

Entpacke das ZIP. **index.html** ist bereits fertig und enthält alle benötigten Dateien. Der Ordner **src** ist für die Weiterentwicklung vorgesehen.

### Update von Version 1 oder 2

1. Sichere den aktuellen Stand zuvor über **Einstellungen → Daten exportieren**. Lokal setzt der Browser je Seitenadresse einen eigenen Speicher ein. Falls du die neue HTML unter einem anderen Dateinamen öffnest, nutze **Daten importieren**.
2. Wenn ihr schon einen gemeinsamen Stand nutzt, aktualisiere zuerst den Code des vorhandenen Cloudflare-Workers mit der neuen **worker.mjs**. Die alte Prüfung akzeptiert die zusätzlichen Frisuren nicht. Bindings, Schlüssel und Datenbank bleiben erhalten. Die bestehende Datenbank braucht keine Änderung.
3. Ersetze die bisherige **index.html** an derselben Adresse. Lass alle Teammitglieder die Seite neu laden, bevor ihr neue Frisuren speichert. Alte Versionen können diese nicht lesen. Die bisherigen Codes für Haar und Kleidung bleiben erhalten. Der neue 3D-Look kann anders aussehen.
4. Bei einem Wechsel des Hosts muss auch PAGE_ORIGIN im Worker angepasst werden. Verbindung und Schlüssel sind nicht Bestandteil des Datenexports.

Verwende für ein neues Projekt genau eine der beiden Varianten. Die Beispieldaten enthalten keine echten Teamdaten. Lade weder exportierte JSON-Dateien noch Schlüssel ins Repository hoch.

### GitHub Pages

1. Erstelle ein Repository und lade **index.html** ins Stammverzeichnis des Hauptbranches hoch.
2. Öffne im Repository **Settings → Pages**. Wähle **Deploy from a branch**, deinen Hauptbranch und den Ordner **/(root)**. Speichere die Auswahl.
3. Öffne die dort angezeigte Website, sobald der Build beendet ist. Notiere dir die endgültige Adresse nach einer möglichen Weiterleitung.

### GitLab Pages

1. Lade **index.html** und die mitgelieferte **.gitlab-ci.yml** in das Stammverzeichnis eines neuen GitLab-Projekts. Die zweite Datei kann im Dateimanager ausgeblendet sein. Für bestehende Projekte den Job in die vorhandene Pipeline einfügen, ohne deren Konfiguration zu überschreiben.
2. Der Job kopiert die HTML in den Ordner **public** und veröffentlicht diesen auf dem Standardbranch. Die Vorlage ist für aktuelle GitLab-Versionen mit Pages und einem geeigneten Runner gedacht. Bei internen Installationen können eigene Runner- oder Image-Vorgaben gelten.
3. Warte auf die erfolgreiche Pipeline und öffne die Adresse unter **Deploy → Pages**.

Damit ist die Seite erreichbar. Die Anzeige **Nur lokal** bedeutet, dass jedes Gerät noch eigene Daten hat.

## 3. Gemeinsamen Teamstand verbinden

Für jede eigenständige Gruppe ist ein separater Worker mit eigener D1-Datenbank vorgesehen. Nutze für Firmen- oder Mitarbeiterdaten nur eine von eurer Organisation freigegebene Umgebung. Verwende beim Testen fiktive Namen. Die Einrichtung erfolgt in deinem Cloudflare-Konto. Prüfe Tarif, Limits und mögliche Kosten vor der Aktivierung.

1. Öffne die veröffentlichte FoodWars-Seite. Lege euer Team an oder importiere die lokale Sicherung. Öffne dann das Zahnrad und klicke **Schlüssel erzeugen**. Bewahre die 64 Zeichen sicher auf. Das Fenster kann geöffnet bleiben.
2. Öffne in einem weiteren Tab [Cloudflare](https://dash.cloudflare.com/). Erstelle unter **D1 SQL Database** eine Datenbank, etwa **foodwars**. Führe in der Datenbank-Konsole die beiden Anweisungen aus **schema.sql** nacheinander aus. Diese legen eine Tabelle mit einem leeren Datensatz an. Bei erneuter Ausführung bleiben vorhandene Daten erhalten.
3. Erstelle unter **Workers & Pages** einen Worker. Öffne dessen Code-Editor und ersetze den Beispielcode vollständig durch **worker.mjs**. Verwende einen JavaScript-Modul-Worker.
4. Verbinde unter **Bindings** die D1-Datenbank mit dem Worker. Der Variablenname muss exakt **DB** sein.
5. Lege unter **Settings → Variables and Secrets** die beiden Werte aus der Tabelle unten an. Speichere die Änderungen und veröffentliche den Worker. Kopiere seine HTTPS-Adresse.
6. Gehe zurück auf die veröffentlichte FoodWars-Seite. Trage unter **Einstellungen** die Worker-Adresse ohne zusätzlichen Pfad und den erzeugten Schlüssel ein. Klicke auf **Verbinden**. Nur beim allerersten Verbinden mit einer leeren Datenbank wird der aktuelle lokale Stand hochgeladen. Ein bereits vorhandener Stand hat Vorrang. Die lokale Kopie bleibt getrennt.
7. Prüfe, dass **Team synchron** erscheint. In den Einstellungen kannst du jetzt **Team-Link kopieren**. Teile diesen Link ausschließlich vertraulich mit berechtigten Personen. Alternativ gibst du die Serveradresse und den Schlüssel auf jedem Gerät einzeln ein.
8. Öffne den Team-Link in einem zweiten Browser und bestätige den Beitritt. Ändere zum Test einen Avatar auf Gerät A und lasse auf Gerät B die Lobby geöffnet. Nach etwa acht Sekunden sollte der neue Stand erscheinen. Teste danach die Ziehung. Beide Geräte müssen im Verlauf dasselbe Duo sehen.

| Name | Typ | Wert |
| --- | --- | --- |
| PAGE_ORIGIN | Text | Protokoll und Host der fertigen **FoodWars-Seite**, ohne Pfad oder abschließenden Schrägstrich. Für https://gruppe.github.io/foodwars/ lautet der Wert https://gruppe.github.io |
| TEAM_KEY | Secret | Der von FoodWars erzeugte Schlüssel mit 64 kleinen Hexadezimalzeichen |

### Zugriff und Betrieb

- **Jeder mit dem Team-Link kann lesen und ändern**, auch den Verlauf löschen. Es gibt keine Einzelkonten und keine Rollen. Der Link enthält den Schlüssel im URL-Fragment. Die App entfernt ihn beim Öffnen aus der Adressleiste und speichert die Verbindung im lokalen Browserprofil. Benutze dafür einen vertrauenswürdigen Host und vertrauenswürdige Geräte. Der Server erhält den Schlüssel im Authorization-Header über HTTPS.
- **Gerät trennen** löscht die lokale Verbindung und öffnet wieder die separate lokale Liste. Um einen weitergegebenen Link ungültig zu machen, ersetze TEAM_KEY beim Worker und verbinde die berechtigten Geräte erneut. Die Datenbank bleibt erhalten.
- **Synchronisierung** ruft in der sichtbaren Lobby alle acht Sekunden den aktuellen Stand ab. Ein geöffnetes Bearbeitungsfenster oder eine laufende Ziehung pausiert diese Abfrage. Geräte können dieselbe Ziehung zeitversetzt anzeigen. Die Versionsprüfung verhindert ein versehentliches Überschreiben. Bei einem Konflikt den neuen Stand prüfen und die gewünschte Änderung erneut vornehmen. Bei einem Verbindungsfehler vor einer erneuten Ziehung zuerst aktualisieren und den Verlauf prüfen.
- **Team offline** bedeutet, dass der Server nicht erreichbar oder die Konfiguration unvollständig ist. Prüfe die Worker-Adresse, den Schlüssel, den DB-Namen der Bindung, die beiden SQL-Anweisungen und PAGE_ORIGIN. Die Synchronisierung funktioniert über die veröffentlichte HTTPS-Seite. Ein Doppelklick auf eine lokale HTML-Datei ist für die lokale Nutzung gedacht.
- **Sicherung** funktioniert auch für ein verbundenes Team. Ein Import ersetzt in diesem Fall den gemeinsamen Datenstand. Sichere diesen vorab.

## 4. Technische Prüfung

Die App zeichnet dreidimensionale Figuren mit einer Gelenkhierarchie, Tiefenprüfung und animierten Gesichtszügen. Die Küche ist ein festes Hintergrundbild. Der Editor erzeugt die Vorschaubilder aus denselben Modellen. Die Geometrie wird beim Laden aus dem Quellcode erzeugt. Alle Grafiken, Three.js r170 sowie Nunito und die Lizenztexte liegen in der fertigen HTML. Die App lädt keine Modelle oder Skripte von Drittanbietern.

Unter **Einstellungen → Auf diesem Gerät** steht der verwendete Grafikmodus. Auf unterstützten PCs nutzt FoodWars WebGL 2. Andernfalls zeichnet der Prozessor die Modelle, je nach Browser mit mehreren Web Workern. Auf langsamen PCs kann die Bildrate sinken, vor allem bei großen Teams. **Bewegung reduzieren** beruhigt die Lobby und verkürzt die Ziehung.

### Quellcode und lokaler Build

Die Datei **index.html** funktioniert ohne Installation. Für Änderungen liegen die Module zusätzlich im Ordner **src**. Die Dateien **model.js**, **head.js**, **hair.js** und **wear.js** erzeugen die Modelle. **motion.js** steuert die Gelenke und **stage.js** regelt die Aufstellung, Aktionen und Ziehungen. **gpu.js**, **raster.js** und **parallel.js** übernehmen die Darstellung. **shared.js** enthält die gemeinsam verwendeten Regeln und die Datenprüfung.

Zum erneuten Erstellen aus dem Projektordner mit Python 3 den Befehl `python src/build.py` ausführen. Er schreibt **index.html** und **worker.mjs** neu. Mit Node.js 24 lässt sich die Geometrie über `node src/check-models.mjs` prüfen. Der dort gemessene Zeitwert betrifft nur den seriellen CPU-Test.

Optional im entpackten Verzeichnis mit Node.js 24 die Tests über `node test.mjs` ausführen. Die Tests verwenden SQLite im Arbeitsspeicher, keine echten Cloud-Zugangsdaten. Sie prüfen die Regeln, inaktive Personen, den Worker, Zugangskontrollen und konkurrierende Schreibzugriffe. Der abschließende Test auf zwei realen Geräten erfolgt nach der Bereitstellung.

### Offizielle Dokumentation

- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitLab Pages](https://docs.gitlab.com/user/project/pages/getting_started/pages_from_scratch/)
- [Cloudflare D1](https://developers.cloudflare.com/d1/get-started/)
- [Worker-Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
