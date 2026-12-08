# Culture News veröffentlichen

Die Website lädt Beiträge aus `content/culture-news.json`. Englisch bleibt die Standardsprache; deutsche Texte erscheinen auf culture-news-de.html. Fehlt eine deutsche Übersetzung, erscheint der englische Text.

Claude kann die Datei im Repository SendReturnAgency/website aktualisieren und auf main committen, sobald du Claude selbst Zugriff auf das Repository gegeben hast. Dieser Upload richtet keine Verbindung zu Claude ein. GitHub Pages veröffentlicht den Commit über die bestehende Bereitstellung.

Dateiformat (das Beispiel vor Veröffentlichung durch echte, geprüfte Inhalte ersetzen):

```json
{
  "articles": [
    {
      "date": "2026-12-08",
      "published": true,
      "title": {"en": "English headline", "de": "Deutsche Überschrift"},
      "summary": {"en": "Short original summary.", "de": "Kurze eigene Zusammenfassung."},
      "sourceName": "Name der Quelle",
      "sourceUrl": "https://example.com/article"
    }
  ]
}
```

Neue Beiträge in articles ergänzen. Die Seite sortiert nach Datum, neueste zuerst. published:false blendet einen Entwurf aus. Zum Entfernen einen Eintrag löschen. Die Datei muss gültiges JSON bleiben (keine Kommentare oder abschliessenden Kommas). Texte werden als Text angezeigt, HTML wird nicht ausgeführt.

Nach dem Commit die erfolgreiche GitHub-Pages-Bereitstellung abwarten und /culture-news.html prüfen. Für weitere News-Updates genügt die Inhaltsdatei. Kein DNS-Wechsel erforderlich.

Team-Texte: creative.html und creative-de.html. Nach Änderungen an diesen Seiten `node tools/build-transition-pages.mjs` ausführen und agency-pages.js mit hochladen.
