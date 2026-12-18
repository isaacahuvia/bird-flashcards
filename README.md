# Bird Flashcards

Flashcards for learning the birds of a trip: Costa Rica (Jan 29–Feb 11: Tortuguero, La Fortuna/Arenal, Monteverde, San Gerardo de Dota). Trinidad & Tobago (Dec 14–21) is archived: its settings are kept in the code as `ARCHIVED_TRIPS`, and its progress and downloads are deleted from the phone on first start, except photos and recordings of birds also on the Costa Rica list.

- **Bird list:** eBird reports for the trip dates across past years, with how often each bird is reported. Each Costa Rica area uses every eBird hotspot within 10–12 km of the town.
- **Photos:** iNaturalist featured photos and favorited research-grade photos, at least 1000 px.
- **Audio:** xeno-canto recordings graded A (B where A is scarce), 3 s to 3 min, at most one other bird in the background.
- **Range, habitat and behavior:** sentences from each bird's Wikipedia article.
- **Review:** Leitner-style spaced repetition; missed birds come back within a few cards. Up to 12 birds are in learning at once, and about one card in four brings back a Familiar or Recognized bird from an earlier day for an extra look.
- **No internet:** the app opens from its saved copy if the network doesn't answer within 3 seconds (planes, captive portals), and lookups give up after 12 seconds, so downloaded decks work without a real connection.
- **Offline:** decks can be downloaded to the device; the app works as a home-screen web app.

The API keys are stored in `index.html` encrypted with a password (PBKDF2-SHA256, 600,000 iterations, AES-GCM) and are decrypted once per device.
