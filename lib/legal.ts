/**
 * Text of the legal pages (/datenschutz, /agb). Drafts until reviewed by someone qualified;
 * `reviewed: false` makes the page show a visible note that the text is a draft.
 * Written by a non-lawyer in November 2026. Prices must match lib/billing.ts.
 */
export interface LegalSection {
  heading: string
  paragraphs: string[]
}

export interface LegalDoc {
  title: string
  /** e.g. "November 2026" */
  updated: string
  reviewed: boolean
  intro: string
  sections: LegalSection[]
}

export const datenschutz: LegalDoc = {
  title: "Datenschutzerklärung",
  updated: "November 2026",
  reviewed: false,
  intro:
    "Diese Datenschutzerklärung beschreibt, welche Personendaten Vocafy bearbeitet, wenn du die Website vocafy.ch und die Web-App app.vocafy.ch benutzt, wozu wir sie brauchen und wie lange wir sie aufbewahren. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG) und, für Personen in der EU, nach der Datenschutz-Grundverordnung (DSGVO).",
  sections: [
    {
      heading: "Wer verantwortlich ist",
      paragraphs: [
        "Verantwortlich für die Bearbeitung deiner Daten ist Kevin Schmid, Schweiz. Du erreichst uns per E-Mail an Kev.schmid2006@gmail.com. Weitere Angaben stehen im Impressum.",
      ],
    },
    {
      heading: "Welche Daten wir bearbeiten",
      paragraphs: [
        "Konto: Wenn du in der App ein Konto anlegst, speichern wir deinen Namen, deinen Benutzernamen, deine E-Mail-Adresse und dein Passwort.",
        "Wortlisten: Listen, die du erstellst, speichern wir mit Titel, Inhalt und deinem Benutzernamen als Autorin oder Autor. Wortlisten sind in Vocafy öffentlich. Alle, die Vocafy benutzen, können sie finden, ansehen und mit ihnen lernen, auch ohne Konto. Schreib darum keine persönlichen Angaben in eine Liste.",
        "Lernfortschritt: Für jedes Wort, das du lernst, speichern wir eine Punktzahl und wie oft du es geübt hast. Ausserdem speichern wir, welche Listen du zuletzt benutzt hast.",
        "Angemeldet bleiben: Nach dem Anmelden speichert die App deinen Benutzernamen im lokalen Speicher deines Browsers (localStorage), damit du angemeldet bleibst. Beim Abmelden wird dieser Eintrag gelöscht.",
        "Server-Logs: Wenn du die Website oder die App aufrufst, speichert der Webserver technische Angaben, nämlich IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, die Seite, von der du kommst, sowie Browser und Betriebssystem.",
        "Abo und Zahlung: Wenn du ein Abo abschliesst, erhalten wir von unserem Zahlungsanbieter Stripe Angaben zum Abo, zum Beispiel deine E-Mail-Adresse, den gewählten Plan, den Zahlungsstatus und das Land. Deine vollständigen Kartendaten erhalten wir nicht.",
        "Kontakt: Wenn du uns schreibst, bearbeiten wir deine Nachricht und deine E-Mail-Adresse, um dir zu antworten.",
      ],
    },
    {
      heading: "Wozu wir die Daten brauchen",
      paragraphs: [
        "Wir bearbeiten deine Daten, um Vocafy bereitzustellen: dein Konto zu führen, deine Listen und deinen Fortschritt zu speichern, dein Abo abzuwickeln und deine Fragen zu beantworten. Server-Logs brauchen wir, um den Betrieb sicherzustellen und Fehler und Missbrauch zu erkennen.",
        "Wir verkaufen keine Personendaten und zeigen in Vocafy keine Werbung.",
        "Für Personen in der EU stützen wir die Bearbeitung auf folgende Grundlagen der DSGVO: die Erfüllung des Vertrags mit dir (Konto, Listen, Fortschritt, Abo), unser berechtigtes Interesse an einem sicheren Betrieb (Server-Logs) und an einer Besuchsstatistik ohne Personendaten (eigene Messung, siehe unten), gesetzliche Pflichten (Aufbewahrung von Zahlungsbelegen) und deine Einwilligung (Pixel von TikTok und Meta, siehe unten).",
      ],
    },
    {
      heading: "Hosting in Deutschland",
      paragraphs: [
        "Website und App laufen auf einem Server der Hetzner Online GmbH in Deutschland. Deine Konto-, Listen- und Fortschrittsdaten liegen damit in der EU. Hetzner stellt den Server bereit und hat dadurch technisch Zugriff auf die gespeicherten Daten.",
      ],
    },
    {
      heading: "Zahlung über Stripe",
      paragraphs: [
        "Wenn du Core abschliesst, bezahlst du auf einer Zahlungsseite von Stripe. Stripe bearbeitet dabei deine Zahlungsangaben, deine E-Mail-Adresse und weitere Angaben, die Stripe für die Zahlung und zur Verhinderung von Betrug braucht. Auch das Kundenportal, in dem du dein Abo verwaltest und kündigst, wird von Stripe betrieben.",
        "Stripe bearbeitet Daten auch ausserhalb der Schweiz und der EU, zum Beispiel in den USA. Für die Bearbeitung durch Stripe gilt zusätzlich die Datenschutzerklärung von Stripe.",
      ],
    },
    {
      heading: "Cookies und lokaler Speicher",
      paragraphs: [
        "Die Website setzt ein eigenes Cookie mit dem Namen vy_trial, sobald du deine Testphase startest. Es speichert das Datum, an dem die Testphase begonnen hat, damit die Website weiss, wann die 14 Tage vorbei sind. Dazu kommt, falls bekannt, über welchen Kanal (zum Beispiel Instagram oder TikTok) und über welchen Beitrag du auf die Website gekommen bist. Das Cookie enthält keinen Namen und keine E-Mail-Adresse und wird nur an vocafy.ch und dessen Unteradressen wie app.vocafy.ch gesendet.",
        "Für die Dauer deines Besuchs merkt sich die Website im Sitzungsspeicher deines Browsers, über welchen Link du gekommen bist. Dieser Eintrag verschwindet, wenn du den Tab schliesst.",
        "Den Eintrag im lokalen Speicher der App, mit dem du angemeldet bleibst, haben wir oben beschrieben.",
        "Du kannst Cookies und den lokalen Speicher in deinem Browser jederzeit löschen. Dann weiss die Website nicht mehr, wann deine Testphase begonnen hat, und die App meldet dich ab.",
      ],
    },
    {
      heading: "Eigene Besuchsmessung ohne Cookies",
      paragraphs: [
        "Wir zählen selbst, wie die Website genutzt wird: welche Seiten geöffnet werden, welche Knöpfe gedrückt werden, wie lange eine Seite sichtbar ist, ob ein Handy oder ein Computer verwendet wird und über welchen Kanal ein Besuch kommt. Diese Messung läuft auf unserem eigenen Server in Deutschland und nicht bei einem Drittanbieter.",
        "Die Messung setzt kein Cookie und legt für sich nichts in deinem Browser ab. Deine IP-Adresse und die Kennung deines Browsers werden nicht gespeichert. Aus beiden bildet der Server eine Kennzahl, die nur einen Tag lang gilt und sich danach nicht mehr berechnen lässt. Damit können wir Besuche zählen, aber keine Person wiedererkennen. Was du in ein Feld tippst, wird nicht übertragen.",
        "Wenn du Core kaufst, erhält der Bezahlvorgang eine zufällige Nummer. Mit ihr sehen wir, über welchen Kanal ein Kauf zustande kam. Deinen Namen, deine E-Mail-Adresse und deine Zahlungsdaten erhält die Messung nicht.",
      ],
    },
    {
      heading: "Pixel von TikTok und Meta",
      paragraphs: [
        "Um zu sehen, ob unsere Anzeigen Besuche bringen, können wir auf der Website die Pixel von TikTok und von Meta (Facebook, Instagram) einsetzen. Sie sind nur aktiv, wenn wir sie eingeschaltet haben, und auch dann erst, nachdem du im Hinweis zu Cookies zugestimmt hast. Ohne deine Zustimmung werden sie nicht geladen.",
        "Wenn sie aktiv sind und du zugestimmt hast, übermitteln sie Angaben über deinen Besuch an den jeweiligen Anbieter, zum Beispiel aufgerufene Seiten, Gerät, Browser und IP-Adresse. TikTok und Meta können diese Daten auch ausserhalb der Schweiz und der EU bearbeiten. Deine Zustimmung kannst du jederzeit mit Wirkung für die Zukunft widerrufen.",
      ],
    },
    {
      heading: "Wie lange wir Daten aufbewahren",
      paragraphs: [
        "Kontodaten, Wortlisten und Lernfortschritt bewahren wir auf, bis du dein Konto löschen lässt. Server-Logs bewahren wir nur so lange auf, wie es für Betrieb und Sicherheit nötig ist. Angaben zu Zahlungen bewahren wir so lange auf, wie das Gesetz es für Geschäftsunterlagen verlangt.",
        "Wenn du dein Konto löschen lassen willst, schreib uns eine E-Mail. Öffentliche Wortlisten, die du erstellt hast, löschen wir dabei mit, ausser du möchtest, dass sie für andere bleiben.",
      ],
    },
    {
      heading: "Weitergabe an Dritte",
      paragraphs: [
        "Wir geben Personendaten nur an die Anbieter weiter, die in dieser Erklärung genannt sind: Hetzner für das Hosting, Stripe für die Zahlung und, nur nach deiner Zustimmung, TikTok und Meta. Darüber hinaus geben wir Daten nur weiter, wenn das Gesetz uns dazu verpflichtet.",
      ],
    },
    {
      heading: "Sicherheit",
      paragraphs: [
        "Wir arbeiten laufend daran, die Technik von Vocafy sicherer zu machen. Eine vollständige Sicherheit kann bei einem Dienst im Internet niemand garantieren. Verwende für Vocafy darum ein Passwort, das du nirgends sonst benutzt.",
      ],
    },
    {
      heading: "Kinder und Jugendliche",
      paragraphs: [
        "Vocafy richtet sich an Schülerinnen und Schüler. Konten von Jugendlichen sind willkommen, wenn ihre Eltern davon wissen. Für ein Abo braucht es bei Personen unter 18 Jahren das Einverständnis der Eltern.",
        "Eltern können uns jederzeit schreiben, um Auskunft über das Konto ihres Kindes zu erhalten oder es löschen zu lassen.",
      ],
    },
    {
      heading: "Deine Rechte",
      paragraphs: [
        "Nach dem Schweizer Datenschutzgesetz kannst du Auskunft darüber verlangen, welche Daten wir über dich bearbeiten. Du kannst verlangen, dass wir falsche Daten berichtigen, dass wir Daten löschen und dass wir dir deine Daten in einem gängigen Format herausgeben. Du kannst einer Bearbeitung widersprechen. Wenn du findest, dass wir gegen das Datenschutzrecht verstossen, kannst du dich beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) beschweren.",
        "Wenn du in der EU wohnst, hast du nach der DSGVO zusätzlich das Recht auf Einschränkung der Bearbeitung und auf Datenübertragbarkeit, und du kannst eine erteilte Einwilligung jederzeit widerrufen. Du kannst dich bei der Datenschutz-Aufsichtsbehörde in deinem Land beschweren.",
        "Für alle diese Anliegen genügt eine E-Mail an Kev.schmid2006@gmail.com. Wir können dich bitten, zu belegen, dass es um dein eigenes Konto geht.",
      ],
    },
    {
      heading: "Änderungen",
      paragraphs: [
        "Wir passen diese Erklärung an, wenn sich Vocafy oder die eingesetzten Dienste ändern. Es gilt die Fassung, die auf dieser Seite steht.",
      ],
    },
  ],
}

export const agb: LegalDoc = {
  title: "Allgemeine Geschäftsbedingungen",
  updated: "November 2026",
  reviewed: false,
  intro:
    "Diese Allgemeinen Geschäftsbedingungen (AGB) regeln die Nutzung von Vocafy und das Abo Core. Anbieter ist Kevin Schmid, Schweiz. Die Kontaktangaben stehen im Impressum. Mit dem Abschluss eines Abos erklärst du dich mit diesen AGB einverstanden.",
  sections: [
    {
      heading: "Was Vocafy anbietet",
      paragraphs: [
        "Vocafy ist ein Vokabeltrainer im Browser, erreichbar unter app.vocafy.ch. Du kannst eigene Wortlisten anlegen, als Text importieren, bearbeiten, zusammenlegen, ausdrucken und per Link teilen. Du lernst sie im Modus Study, in dem du falsch getippte Wörter richtig nachtippst, und prüfst dich mit den Modi Test und Match. Vocafy speichert deinen Fortschritt pro Wort, wenn du angemeldet bist. Die Oberfläche der App ist auf Englisch.",
        "Vocafy ist ein Werkzeug zum Lernen. Wie du in einem Test oder einer Prüfung abschneidest, hängt von deinem Lernen ab. Bestimmte Noten oder Ergebnisse versprechen wir nicht.",
      ],
    },
    {
      heading: "Konto",
      paragraphs: [
        "Für eigene Listen und gespeicherten Fortschritt brauchst du ein Konto. Gib dabei wahre Angaben an und halte dein Passwort geheim.",
        "Wortlisten sind in Vocafy öffentlich und zeigen deinen Benutzernamen. Lade nur Inhalte hoch, die du verwenden darfst, und nichts, was gegen das Gesetz oder die Rechte anderer verstösst. Inhalte, die das tun, dürfen wir entfernen.",
      ],
    },
    {
      heading: "Testphase",
      paragraphs: [
        "Du kannst Vocafy 14 Tage lang testen, ohne Zahlungsdaten anzugeben. Die Testphase beginnt, wenn du sie auf vocafy.ch startest. Nach Ablauf der 14 Tage verlängert sich nichts automatisch, und es entstehen dir keine Kosten. Wer Vocafy danach weiter nutzen will, schliesst Core ab.",
      ],
    },
    {
      heading: "Preise und Zahlung",
      paragraphs: [
        "Core kostet CHF 2.90 pro Monat oder CHF 24.– pro Jahr. Die Preise verstehen sich in Schweizer Franken.",
        "Du bezahlst jeweils im Voraus für die gewählte Periode, also für einen Monat oder für ein Jahr. Die Zahlung läuft über unseren Zahlungsanbieter Stripe. Welche Zahlungsarten möglich sind, zeigt die Zahlungsseite.",
        "Pro ist in Arbeit und kann noch nicht abgeschlossen werden. Der geplante Preis von CHF 7.90 pro Monat ist noch kein Angebot.",
      ],
    },
    {
      heading: "Verlängerung und Kündigung",
      paragraphs: [
        "Das Abo verlängert sich automatisch um die gleiche Periode, also um einen Monat oder um ein Jahr, wenn du es nicht vorher kündigst.",
        "Du kannst jederzeit kündigen, auf das Ende der Periode, die du bereits bezahlt hast. Das geht über das Kundenportal von Stripe, dessen Link auf vocafy.ch/preise steht, oder per E-Mail an die Adresse im Impressum. Bis zum Ende der bezahlten Periode kannst du Vocafy weiter nutzen. Danach wird nichts mehr abgebucht. Für eine bereits bezahlte Periode erstatten wir keinen anteiligen Betrag zurück, ausser das Gesetz verlangt es.",
        "Wenn wir die Preise für künftige Perioden ändern, informieren wir dich vorher per E-Mail. Du kannst dann auf das Ende der laufenden Periode kündigen, bevor der neue Preis gilt.",
      ],
    },
    {
      heading: "Jugendliche unter 18 Jahren",
      paragraphs: [
        "Wer unter 18 Jahre alt ist, braucht für den Abschluss eines Abos das Einverständnis der Eltern oder der gesetzlichen Vertretung. Mit dem Abschluss bestätigst du, dass dieses Einverständnis vorliegt. Eltern können sich bei Fragen jederzeit an uns wenden.",
      ],
    },
    {
      heading: "Widerrufsrecht für Verbraucherinnen und Verbraucher in der EU",
      paragraphs: [
        "Wenn du als Verbraucherin oder Verbraucher in der EU wohnst, kannst du den Vertrag über Core innert 14 Tagen ab Vertragsschluss ohne Angabe von Gründen widerrufen.",
        "Für den Widerruf genügt eine eindeutige Erklärung per E-Mail an die Adresse im Impressum, zum Beispiel: «Hiermit widerrufe ich meinen Vertrag über Vocafy Core vom [Datum]. Name, E-Mail-Adresse, mit der ich bezahlt habe.» Es reicht, wenn du die Erklärung vor Ablauf der 14 Tage absendest.",
        "Nach einem Widerruf erstatten wir dir die Zahlung innert 14 Tagen ab Eingang des Widerrufs zurück, über dasselbe Zahlungsmittel, mit dem du bezahlt hast. Hast du ausdrücklich verlangt, dass Core schon während der Widerrufsfrist beginnt, kannst du für die Zeit bis zum Widerruf einen anteiligen Betrag schulden.",
      ],
    },
    {
      heading: "Verfügbarkeit und Änderungen von Vocafy",
      paragraphs: [
        "Wir bemühen uns, dass Vocafy jederzeit erreichbar ist. Wir können das aber nicht garantieren, zum Beispiel bei Wartungsarbeiten, Störungen oder Ausfällen bei unseren Anbietern.",
        "Wir entwickeln Vocafy weiter und können Funktionen ändern, ergänzen oder entfernen. Fällt eine wesentliche Funktion von Core weg, informieren wir dich vorher, und du kannst das Abo auf diesen Zeitpunkt kündigen.",
      ],
    },
    {
      heading: "Haftung",
      paragraphs: [
        "Wir haften für Schäden, die wir absichtlich oder grobfahrlässig verursachen. Für leichte Fahrlässigkeit haften wir nicht, soweit das Gesetz dies erlaubt. Das gilt auch für den Verlust von Wortlisten oder Lernfortschritt. Bewahre wichtige Listen darum zusätzlich anderswo auf, zum Beispiel ausgedruckt.",
      ],
    },
    {
      heading: "Änderungen dieser AGB",
      paragraphs: [
        "Wir können diese AGB ändern. Änderungen, die ein laufendes Abo betreffen, teilen wir dir vor Beginn der nächsten Periode per E-Mail mit. Wenn du nicht einverstanden bist, kannst du auf das Ende der laufenden Periode kündigen.",
      ],
    },
    {
      heading: "Anwendbares Recht und Gerichtsstand",
      paragraphs: [
        "Es gilt Schweizer Recht. Gerichtsstand ist der Wohnsitz des Anbieters in der Schweiz.",
        "Bist du Konsumentin oder Konsument, bleiben die Gerichtsstände bestehen, die das Gesetz dir zwingend gewährt, insbesondere an deinem eigenen Wohnsitz. Wohnst du in der EU, bleiben dir ausserdem die zwingenden Verbraucherschutzvorschriften deines Wohnsitzlandes erhalten.",
      ],
    },
  ],
}
