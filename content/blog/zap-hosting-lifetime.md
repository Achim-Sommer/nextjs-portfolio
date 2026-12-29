---
title: 'Server kaufen statt mieten: Lohnt sich Lifetime? Mit Rechner'
description: 'Server kaufen statt mieten? Vergleiche Gameserver, vServer und Dedicated Server mit dem Lifetime-Rechner. Aktuelle Preise, ZapX Pass, Raten und Break-even.'
date: '2024-11-20'
lastModified: '2026-12-29'
tags: ['Server-Hosting', 'Gameserver', 'Self-Hosting']
featured: true
ogDiagram: '/img/blog/zap-hosting-lifetime/break-even.webp'
---

Wer einen Server kaufen statt mieten will, hat drei Möglichkeiten: einen Server beim Hoster monatlich mieten, ein Lifetime-Paket einmalig kaufen oder eigene Hardware betreiben. Welche Variante günstiger ist, hängt von der geplanten Laufzeit, dem Paketpreis und den laufenden Kosten ab.

> **Kurz gesagt:** Bei ZAP-Hosting kostet ein Lifetime-Gameserver beispielsweise ab 49,39 €, ein vServer ab 63,69 € einmalig. Hinzu kommt der ZapX Pass ab 4,99 € je 30 Tage. Der Kauf ist nicht automatisch günstiger: Beim ZAP Core vServer (8,99 € Miete bzw. 98,89 € Kaufpreis) dauert es mit neuem Pass rund 25 Abrechnungsperioden, bis sich Lifetime rechnet. Hast du bereits einen Pass mit freiem Slot, sind es ohne Mietrabatt 11. Für kurze Projekte ist Mieten oft besser. Stand: 27. Dezember 2026.

## Server kaufen oder mieten: Lifetime-Rechner

Die Rechnung hat zwei Teile. Der Lifetime-Preis ist die einmalige Ausgabe. Jeden Monat sparst du die Miete, zahlst aber weiter den Pass. Also:

Break-even in 30-Tage-Perioden = Kaufpreis ÷ (Miete je 30 Tage − zusätzliche laufende Kosten)

Beispiel ZAP Core (4 Kerne, 8 GB RAM): 98,89 € ÷ (8,99 € − 4,99 €) = 24,7 Perioden. Nach 25 vollständigen Abrechnungen ist Lifetime günstiger. Hast du schon einen aktiven Pass mit freiem Slot und brauchst kein Upgrade, sind es ohne Mietrabatt 11 Perioden. Beim Dedicated Server bleibt der separate Slot auch in diesem Fall kostenpflichtig. Der Rechner verwendet 30-Tage-Perioden als Monate; 12 Perioden sind 360 Tage.

Im Diagramm siehst du, wie sich die Kosten entwickeln: Die orange Linie ist die Miete, die jeden Monat weiter steigt. Die helle Linie ist der Kaufpreis plus Pass. Sie beginnt beim Lifetime-Preis und steigt leicht, solange der Haken bei „ZapX Pass einrechnen“ gesetzt ist. Wo sich beide Linien treffen, liegt der Break-even. Nach diesem Schnittpunkt ist der gekaufte Server günstiger. Wähle ein Produkt aus, um die Kurve anzupassen.

<BreakEvenChart initial="vcore" />

Die Tabelle vergleicht ausgewählte Pakete anhand der [offiziellen Preisübersicht](https://zap-hosting.com/de/preise) vom 27. Dezember 2026, ohne Standort-Aufschlag, zusätzliche Ressourcen oder zeitlich befristete Aktionen. Die aktuellen Konditionen im Konfigurator sind entscheidend.

<BreakEvenTabelle />

Vier Hinweise zum Lesen der Tabelle:

- **ZapX Pass:** Die Spalte mit Pass rechnet mit der Stufe Plus zu 4,99 € je 30 Tage. Beim Gameserver-Einstieg für 4,49 € kostet der Pass mehr als die Miete. Der Kauf rechnet sich dort allein nie. Die letzte Spalte gilt nur, wenn der Pass ohnehin läuft und ausreichend Kapazität hat; Dedicated-Server-Kosten sind weiterhin enthalten.
- **Mehrere Server:** Der Pass Plus deckt zwei Lifetime-Server gleichzeitig ab. Teilen sich zwei Server den Pass, sind es je Server rund 2,50 € laufend. Im Jahrestarif kostet der Pass 3,74 € je 30 Tage. Beides verkürzt den Break-even. Größere Pakete rechnen sich ohnehin schneller, weil der Pass gleich viel kostet.
- **Mietrabatt:** Die Tabelle rechnet mit dem normalen Preis für 30 Tage. Mit dem Code `ZAPX-M26R79` sind 20 % Rabatt bei berechtigten Mietprodukten möglich. Laut [ZAP-Partnerguide](https://zap-hosting.com/en/help/articles/partner-guide-your-start-in-zapx-partnership-program#how-to-use-links-and-discount-codes) gilt der Partnercode weder für Dedicated Server noch für Lifetime-Käufe. Bei einem tatsächlich gewährten Mietrabatt dauert es länger, bis sich der Kauf rechnet.
- **Dedicated Server:** Miete und Lifetime sind hier beides „ab“-Preise und gehören nicht zwingend zum selben Modell. Zum Pass kommt ein eigener Slot für 9,90 € je 30 Tage. Der Wert ist nur eine grobe Orientierung.

### Was du langfristig sparst

Die Ersparnis ergibt sich aus den Mietkosten über den Zeitraum abzüglich des Lifetime-Preises und der Pass-Kosten. Gerechnet ist ohne Rabatt, mit gleichbleibendem Mietpreis und mit dem Pass Plus zu 4,99 € je 30 Tage. Ein Jahr steht hier für zwölf Abrechnungsperioden (360 Tage).

<ErsparnisTabelle />

Die Tabelle zeigt auch die Kehrseite: Endet dein Projekt vor dem Break-even, hast du mehr bezahlt als mit der Miete. Beim kleinsten vServer (Spark) wäre der Kauf mit neuem Pass selbst nach fünf Jahren noch teurer. Mit einem vorhandenen Pass und freiem Slot kann die Rechnung ganz anders aussehen.

## Server kaufen, mieten oder selbst hosten?

| Variante | Einmalig | Laufend | Sinnvoll für |
| --- | --- | --- | --- |
| Mietserver | meist keine Anschaffung | Mietpreis, ggf. Extras | kurze Projekte, Tests, wechselnder Bedarf |
| Lifetime beim Hoster | Paketpreis | ZapX Pass, ggf. Slot oder Upgrade | dauerhaft laufende Projekte mit planbarem Bedarf |
| Eigene Hardware | Hardware, ggf. Einrichtung | Strom, Internet, Ersatzteile oder Colocation | Homelab, spezielle Hardware, eigene Infrastruktur |

Lifetime bedeutet nicht, dass du die Serverhardware nach Hause geliefert bekommst. Ein Server steht weiter beim Hoster. Wer stattdessen eigene Hardware kauft, sollte die Stromkosten berücksichtigen: Ein beispielhafter Server, der im Durchschnitt 40 Watt zieht, verbraucht in 360 Tagen rund 346 kWh. Bei angenommenen 0,30 €/kWh wären das etwa 104 € im Jahr, zusätzlich zu Anschaffung, Internet, Wartung und Sicherungen. Für einen fairen Vergleich müssen Leistung und Verfügbarkeit ebenfalls passen. Mit dem [Heimserver-Kostenrechner: zuhause betreiben oder mieten](/blog/server-zuhause-oder-mieten) kannst du Anschaffung, gemessenen Stromverbrauch, Restwert und Miete über dieselbe Nutzungsdauer vergleichen.

## Was „Lifetime“ bei ZAP-Hosting bedeutet

Beim Lifetime-Modell bezahlst du den Server einmal statt alle 30 Tage. Er läuft weiterhin im Rechenzentrum des Anbieters: gleiches Webpanel, gleiche Verwaltung, gleiche Verfügbarkeit wie beim Mietserver. Anders ist das Bezahlmodell.

Die Option gibt es unter anderem für:

- Gameserver
- vServer (Linux und Windows)
- Dedicated Server
- TeamSpeak-Server
- Discord-Bots

Laut [ZAP-Hosting](https://zap-hosting.com/de/lifetime), Stand 27. Dezember 2026, gelten dafür diese Regeln:

- **Preis:** Der Kaufpreis für Gameserver und vServer beträgt regulär das Elffache ihrer 30-Tage-Miete. Bei anderen Produkten gelten andere Faktoren; beim Dedicated Server richtet er sich nach der Hardware.
- **ZapX Pass:** Ein Lifetime-Server setzt einen aktiven ZapX Pass voraus. Der Pass ist ein Abo für das ganze Konto, nicht pro Server. Beim Kauf vieler Lifetime-Produkte wird ein fehlender Pass automatisch ergänzt. Dedicated Server erfordern einen bereits aktiven Pass plus separaten Slot.
- **Pass endet:** Läuft der Pass aus, wird der Server gesperrt. Der Lifetime-Anspruch bleibt bestehen.
- **Keine Aktivitätschecks:** Mit aktivem Pass wird der Server nicht wegen Inaktivität gesperrt oder gelöscht. Regelmäßiges Einloggen ist nicht nötig.
- **Extras:** Der Pass enthält außerdem zusätzliche Backup-Slots und den ZapX AI Agent.

Den Pass gibt es in drei Stufen:

| ZapX Pass | Preis je 30 Tage | Bei 365 Tagen Laufzeit | Slots bei Buchung bis Ende 2026 | Slots bei Neubuchung ab 2027 |
| --- | --- | --- | --- | --- |
| Plus | 4,99 € | 3,74 € je 30 Tage | 2 | 2 |
| Pro | 9,99 € | 7,49 € je 30 Tage | 8 | 4 |
| Max | 14,99 € | 11,24 € je 30 Tage | unbegrenzt | 8, weitere zubuchbar |

Die [ZapX-Pass-FAQ](https://zap-hosting.com/de/zapx-pass) kündigt für Neubuchungen ab 2027 eine niedrigere Slot-Kapazität bei Pro und Max an. Bereits vorher gebuchte Pässe behalten ihr Kontingent. Dedicated Server belegen unabhängig davon separate kostenpflichtige Slots. Der [ZapX-Pass-Ratgeber](/blog/zapx-pass) erklärt die Stufen, die Änderungen für 2027 und die Folgen einer Kündigung genauer.

Früher lief das Lifetime-Modell ohne Pass. Dafür gab es eine Aktivitätsprüfung, und Server konnten bei längerer Inaktivität gesperrt werden. Für ältere Lifetime-Server können eigene Regeln gelten. Wenn du so einen Server hast, frag beim Support nach.

Wichtig ist das Kleingedruckte: „Lifetime“ bezieht sich auf die Laufzeit des Produkts beim Anbieter und ist keine Garantie für alle Zukunft. Die Bedingungen können sich ändern. Prüfe sie vor dem Kauf im Shop. Mehr dazu im Abschnitt zu den Risiken weiter unten.

<iframe width="100%" height="415" src="https://www.youtube.com/embed/eVt7DiYif2k" title="ZAP-Hosting Lifetime Server Ankündigung" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

## Gameserver kaufen statt mieten

Gameserver gibt es bei ZAP-Hosting ab 4,49 € für 30 Tage, als Lifetime-Server ab 49,39 €. Das gilt zum Beispiel für Minecraft. Wer einen Minecraft Server kaufen und für immer behalten will, zahlt also 49,39 € einmalig und dazu den ZapX Pass. Welches Paket zu deiner Welt passt, steht im Guide [Minecraft Server mieten](/blog/minecraft-server-mieten).

Genau beim kleinsten Paket geht die Rechnung aber nicht auf: Der Pass kostet mit 4,99 € mehr als die Miete von 4,49 €. Ein einzelner kleiner Gameserver rechnet sich als Lifetime-Kauf deshalb nie. Sinnvoll wird der Kauf,

- wenn der Pass ohnehin läuft, weil du schon einen Lifetime-Server hast oder die Zusatzfunktionen nutzt. Dann liegt der Break-even ohne Mietrabatt bei 11 Perioden, sofern ein Slot frei ist.
- wenn du ein größeres Paket brauchst. Ein Palworld-Server für 12,99 € (Lifetime 142,89 €) rechnet sich mit Pass nach rund 18 Monaten, ein Hytale-Server für 7,49 € (Lifetime 82,39 €) nach rund 33 Monaten.

Davon abgesehen hängt die Entscheidung stärker am Spiel als an der Technik. Die entscheidende Frage ist weniger „Wie viel Leistung brauche ich?“ als „Spielt die Gruppe in zwei Jahren noch?“.

Ein Lifetime-Gameserver passt, wenn

- ihr eine feste Gruppe seid oder eine Community betreibt, die seit Monaten aktiv ist,
- die Welt dauerhaft laufen soll und nicht nach jedem größeren Update neu beginnt,
- das Spiel die Early-Access-Phase hinter sich hat oder sich zumindest stabil entwickelt.

Mieten ist besser, wenn ihr ein neues Spiel erst ausprobiert, einen Server nur für ein Event oder Turnier braucht oder die Roadmap des Spiels noch offen ist.

Ein Punkt spricht bei ZAP-Hosting für Lifetime: Bei Gameservern ist der Wechsel innerhalb der gekauften oder einer günstigeren Preisklasse möglich; für höhere Klassen wird ein Aufpreis fällig. Verliert die Gruppe das Interesse an einem Titel, ist das bezahlte Paket nicht automatisch verloren. Prüfe aber vorher, ob die Ressourcen deines Pakets für andere Spiele reichen, denn der Bedarf unterscheidet sich stark.

Ein sinnvoller Weg: erst ein paar Monate mieten und auf Lifetime wechseln, sobald klar ist, dass die Gruppe dabei bleibt. Anleitungen mit Einstellungen und Break-even für einzelne Spiele findest du in den Guides [Palworld Server mieten oder kaufen](/blog/palworld-server-mieten) und [Hytale Server mieten oder kaufen](/blog/hytale-server-mieten).

## vServer kaufen statt mieten

Ein vServer ist ein virtueller Server mit Root-Zugriff. Du wählst das Betriebssystem, installierst, was du brauchst, und kannst mehrere Projekte auf einer Maschine betreiben. Typische Einsatzzwecke:

- Webseiten und Blogs mit Apache oder Nginx
- Docker-Container und Deployment-Plattformen wie Coolify
- Datenbanken wie MySQL oder PostgreSQL
- Entwicklungs- und Staging-Umgebungen
- VPN, Mailserver, Bots und Monitoring

Ein Lifetime-vServer kostet ab 63,69 € einmalig (ZAP Spark, 2 vCores und 4 GB RAM). Die Miete beträgt 5,79 € je 30 Tage. Mit neuem Pass liegt der Break-even bei rund 79,6 Perioden, also über sechs Jahren. ZAP Core mit 4 vCores, 8 GB RAM und 80 GB NVMe kostet 8,99 € Miete oder 98,89 € einmalig. Mit neuem Pass lohnt sich der Kauf erst nach 25 vollständigen Perioden. Nach 60 Perioden spart Core 141,11 €, während Spark noch 15,69 € teurer als Miete wäre. Das Beispiel setzt unveränderte Preise voraus.

Für den Kauf spricht: Viele vServer-Projekte laufen über Jahre mit ähnlichem Bedarf. Eine Website, ein VPN oder ein kleiner Docker-Stack ändern sich selten grundlegend. Genau für solche Dienste ist Lifetime gedacht. Dagegen spricht beim kleinsten Paket der lange Weg bis zum Break-even. Er lohnt sich bei einem neuen Pass erst bei sehr langer Laufzeit; mit vorhandenem Pass und freiem Slot dagegen deutlich früher.

Worauf du achten solltest: Docker-Stacks wachsen gern. Jeder weitere Container braucht RAM, und irgendwann reicht das Einstiegspaket nicht mehr. Rechne deshalb ein wahrscheinliches Upgrade mit ein oder starte gleich eine Stufe größer. Das größere Paket rechnet sich außerdem schneller.

## Rootserver kaufen statt mieten

Der Begriff Rootserver wird nicht einheitlich verwendet. Gemeint ist ein Server mit vollem Root-Zugriff. Bei ZAP-Hosting ist der Rootserver keine eigene Produktlinie mehr: Die Seite „Root Server mieten“ zeigt dieselben vServer-Pakete, also ab 5,79 € für 30 Tage oder ab 63,69 € als Lifetime-Server. Wenn du einen Rootserver kaufen willst, gilt deshalb die Rechnung aus dem Abschnitt zum vServer.

Brauchst du mehr Leistung, etwa für einen Gameserver, eine Website und einen Discord-Bot auf einer Maschine, nimmst du ein größeres vServer-Paket. Erst bei dauerhaft hoher Last ist ein Dedicated Server die nächste Stufe.

## Dedicated Server kaufen statt mieten

Ein Dedicated Server ist ein physischer Server, den nur du nutzt. Bei ZAP-Hosting kostet die Miete ab 92,99 € für 30 Tage (Intel Xeon E5 v4), größere Klassen beginnen bei 163,99 € und 192,99 €. Der Lifetime-Preis liegt je nach Hardware ab 1.664,30 €.

Zwei Dinge sind hier anders als bei Gameservern und vServern:

- **Eigener Slot:** Jeder Lifetime-Dedicated braucht laut ZAP-Hosting, Stand Dezember 2026, einen eigenen Slot für 9,90 € je 30 Tage, zusätzlich zum ZapX Pass. Laufend sind das mit dem Pass Plus 14,89 € je 30 Tage.
- **„ab“-Preise:** Welche Hardware zum Lifetime-Preis von 1.664,30 € gehört, siehst du im Konfigurator. Miet- und Lifetime-Einstieg gehören nicht zwingend zum selben Modell.

Als grobe Orientierung: 1.664,30 € ÷ (92,99 € − 14,89 €) ≈ 21,31 Abrechnungsperioden. Mit neuem Pass wird Lifetime nach 22 vollständigen Perioden günstiger. Läuft der Pass bereits, bleiben 9,90 € Slotkosten: Der Schnittpunkt liegt bei 20,03 Perioden, also erst nach 21 vollständigen Perioden im Plus. Rechne mit den Preisen deines Modells nach.

Beim Dedicated Server geht es um deutlich höhere Beträge. Deshalb gelten ein paar zusätzliche Überlegungen:

- **Hardware altert:** Finanziell rechnet sich der Kauf nach knapp zwei Jahren. Ob die Hardware in fünf Jahren noch zu deinen Anforderungen passt, ist eine andere Frage.
- **Defekte:** Kläre vorher, was bei einem Hardware-Defekt passiert und ob du gleichwertigen Ersatz bekommst.
- **Kapitalbindung:** Rund 1.700 € oder mehr sind weg, wenn das Projekt nach einem halben Jahr endet.

Sinnvoll ist ein gekaufter Dedicated Server für dauerhaft hohe Last: große Datenbanken, eigene Virtualisierung mit mehreren VMs oder rechenintensive Dienste. Ob du überhaupt einen Dedicated Server brauchst oder ein vServer reicht, klärt der Vergleich [vServer oder Dedicated Server](/blog/vserver-vs-dedicated-server).

## Lifetime-Server auf Raten kaufen

Seit dem 26. Dezember 2026 bietet ZAP-Hosting für Gameserver, vServer, TeamSpeak und Discord-Bots auch Ratenzahlung an. Je nach Ratenzahl kostet der Kauf 10 bis 25 Prozent mehr, und der ZapX Pass kommt separat hinzu. Vergleiche im Ratgeber [Server auf Raten kaufen](/blog/server-auf-raten-kaufen) die drei bis sechs Raten mit normaler Miete und direkter Einmalzahlung.

## Mieten oder Lifetime: Die Entscheidungshilfe

| Situation | Empfehlung |
| --- | --- |
| Du testest ein Spiel, ein Tool oder eine Idee | Mieten |
| Server für ein Event, ein Turnier oder eine Saison | Mieten |
| Spiel in Early Access mit offener Roadmap | Mieten |
| Leistungsbedarf ist noch unklar | Erst mieten, nach ein paar Monaten entscheiden |
| Budget für eine Einmalzahlung fehlt | Mieten |
| Kleinstes Gameserver-Paket, kein ZapX Pass vorhanden | Mieten |
| Website oder Dienst läuft seit Monaten stabil | Lifetime prüfen |
| Feste Gruppe oder aktive Community | Lifetime prüfen |
| ZapX Pass läuft ohnehin schon | Lifetime prüfen, bei freiem Slot oft nach 11 Perioden |
| Geplante Laufzeit deutlich über dem Break-even | Lifetime |

Wenn du unsicher bist, beantworte dir vier Fragen:

1. Wie lange läuft das Projekt realistisch, nicht im besten Fall?
2. Wie sicher bist du, dass die gewählte Leistung auch in zwei Jahren noch reicht?
3. Kannst du die Einmalzahlung verschmerzen, falls das Projekt früher endet?
4. Hast du den ZapX Pass schon oder würdest du ihn nur für diesen einen Server bezahlen?

## Vor dem Kauf prüfen: Risiken und Checkliste

### Bedingungen des Anbieters lesen

„Lifetime“ bedeutet: für die Laufzeit des Produkts beim Anbieter. Lies vor dem Kauf die aktuellen Produkt- und Vertragsbedingungen von ZAP-Hosting. Achte darauf, was genau zum Paket gehört (Ressourcen, Traffic, IP-Adressen, Backups), ob Nutzungsregeln gelten und wie Upgrades berechnet werden.

### ZapX Pass einplanen

Der Pass ist die laufende Ausgabe, die bleibt. Rechne ihn von Anfang an ein und prüfe, welche Stufe du brauchst: Beachte die Slot-Tabelle oben: Die Zahl hängt bei Pro und Max auch vom Buchungszeitpunkt ab. Endet der Pass, wird der Server laut ZAP-Hosting gesperrt, bis wieder ein Pass aktiv ist. Der Preis des Passes kann sich wie jeder Abo-Preis ändern.

### Was passiert bei Produktänderungen?

Produkte werden überarbeitet, Hardware wird ausgetauscht, Spiele werden eingestellt. Kläre, was dann mit deinem Lifetime-Paket passiert: Umzug auf neue Hardware, Wechsel auf ein vergleichbares Produkt oder Ende der Laufzeit. Wenn die Bedingungen dazu nichts sagen, frag den Support vor dem Kauf und lass dir die Antwort schriftlich geben.

### Dein Leistungsbedarf kann wachsen

Vergleiche nicht nur Einstiegspaket gegen Einstiegspaket, sondern rechne das wahrscheinliche Upgrade mit ein. Die Upgrade-Preise siehst du im Konfigurator. Wenn früh absehbar ist, dass du deutlich mehr brauchst, kauf gleich passend oder miete, bis der Bedarf klar ist.

### Backups bleiben deine Aufgabe

Lifetime ändert nichts an der Verantwortung für deine Daten. Backups im Panel liegen beim selben Anbieter wie der Server, auch die zusätzlichen Backup-Slots aus dem Pass. Bei versehentlichem Löschen, einem kompromittierten Account oder Problemen beim Anbieter hilft nur eine Kopie an einem anderen Ort. Wie du Sicherungen sauber planst, beschreibe ich im Artikel zur [Backup-Strategie](/blog/backup-strategie-mittelstand).

### Das Geld ist gebunden

Die Einmalzahlung bekommst du nicht zurück, wenn das Projekt vor dem Break-even endet. Beispiel Palworld: Hört die Gruppe nach drei Monaten auf, hast du 142,89 € für den Server und 14,97 € für den Pass bezahlt, zusammen 157,86 €. Die Miete hätte 38,97 € gekostet.

## Fazit

Ein Serverkauf spart nur dann Geld, wenn du ihn ausreichend lange betreibst. Bei Lifetime bleibt der ZapX Pass als laufender Kostenblock. Im aktuellen Beispiel lohnt sich Palworld mit neuem Pass nach rund 18, ZAP Core nach rund 25 und Spark erst nach rund 80 Abrechnungsperioden. Der kleinste Gameserver lohnt sich mit dafür eigens gebuchtem Pass gar nicht. Mit vorhandenem Pass und freien Slots kann sich das ändern. Wenn du unsicher bist, mietest du zuerst und wechselst, sobald klar ist, dass das Projekt bleibt. Vor dem Kauf gilt: Bedingungen im Shop prüfen, Pass und Upgrade-Kosten einplanen, Backups selbst organisieren.

<ZapHostingCta href="https://zap-hosting.com/vserverhomepage" title="Lifetime-Pakete bei ZAP-Hosting" description="Gameserver, vServer und Dedicated Server mieten oder als Lifetime-Server kaufen. Aktuelle Preise und Bedingungen findest du direkt beim Anbieter." couponCode="" buttonText="Pakete und Preise ansehen" />

Wenn du bei Einrichtung oder Betrieb deines Servers Unterstützung brauchst, [schreib mir gern](/kontakt).

## Häufige Fragen

### Kann man einen Server kaufen statt mieten?

Ja. Du kannst einen physischen Server kaufen und selbst betreiben oder bei einem Anbieter ein Lifetime-Paket erwerben. Bei ZAP-Hosting bleibt der Server im Rechenzentrum und ist mit aktivem ZapX Pass und den erforderlichen Slots nutzbar. Nutze den Rechner oben, um Kaufpreis und alle laufenden Kosten mit der Miete zu vergleichen.

### Ist ein Lifetime-Server wirklich unbegrenzt nutzbar?

Du bezahlst den Server einmal. Laut ZAP-Hosting, Stand Dezember 2026, brauchst du dazu dauerhaft einen aktiven ZapX Pass, sonst wird der Server gesperrt. „Lifetime“ bezieht sich außerdem auf die Laufzeit des Produkts beim Anbieter. Was bei Produktänderungen oder bei der Einstellung eines Produkts passiert, regeln die Bedingungen von ZAP-Hosting. Lies sie vor dem Kauf.

### Was kostet ein Lifetime-Server laufend?

Den ZapX Pass: in der Stufe Plus 4,99 € je 30 Tage oder 3,74 € je 30 Tage bei 365 Tagen Laufzeit. Der Pass gilt für das ganze Konto und deckt in dieser Stufe zwei Lifetime-Server ab. Bei einem Dedicated Server kommt ein eigener Slot für 9,90 € je 30 Tage dazu.

### Kann ich einen Minecraft Server für immer kaufen?

Ja, als Lifetime-Server ab 49,39 €. Die Miete beginnt bei 4,49 € für 30 Tage. Weil der ZapX Pass mit 4,99 € mehr kostet als diese Miete, lohnt sich der Kauf beim kleinsten Paket nur, wenn der Pass ohnehin läuft.

### Wird ein Lifetime-Server bei Inaktivität gelöscht?

Laut ZAP-Hosting, Stand Dezember 2026, gibt es mit aktivem ZapX Pass keine Aktivitätschecks. Der Server wird nicht wegen Inaktivität gesperrt oder gelöscht. Für ältere Lifetime-Server aus der Zeit vor dem Pass können eigene Regeln gelten, das klärt der Support.

### Kann ich einen Lifetime-Server später upgraden?

Die Upgrade-Möglichkeiten und Preise für dein Paket siehst du im Konfigurator. Beziehe sie vorab in deine Rechnung ein.

### Gilt der Rabattcode ZAPX-M26R79 auch für Lifetime?

Nein. Die 20 % gelten für berechtigte Mietprodukte (zum Beispiel Gameserver und vServer). Laut ZAP-Partnerguide sind Lifetime-Käufe und Dedicated Server vom Partnercode ausgeschlossen. Mit einem tatsächlich gewährten Rabatt auf die Miete dauert es länger, bis sich der Kauf rechnet.

### Läuft ein Lifetime-Server schlechter als ein Mietserver?

Nein. Er läuft im selben Rechenzentrum mit demselben Panel und derselben Verfügbarkeit. Unterschiedlich ist nur das Bezahlmodell.

### vServer oder Dedicated Server als Lifetime?

Für Webseiten, Docker und kleinere Dienste reicht meist ein vServer. Bei einem neuen Pass liegt der Break-even im Beispiel für Core bei 24,7 und für Spark bei 79,6 Perioden. Dedicated lohnt sich eher bei dauerhaft hoher Last oder dem Bedarf an exklusiver Hardware.
