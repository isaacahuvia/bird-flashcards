# Bird Flashcards

Flashcards for learning the birds of a trip: Costa Rica (Jan 29–Feb 11: Tortuguero, La Fortuna/Arenal, Monteverde, San Gerardo de Dota). Trinidad & Tobago (Dec 14–21) is archived: its settings are kept in the code as `ARCHIVED_TRIPS`, and its progress and downloads are deleted from the phone on first start, except photos and recordings of birds also on the Costa Rica list.

- **Bird list:** eBird reports for the trip dates across past years, with how often each bird is reported. Each Costa Rica area uses every eBird hotspot within 10–12 km of the town.
- **Photos:** iNaturalist featured photos and favorited research-grade photos, at least 1000 px.
- **Audio:** xeno-canto recordings graded A (B where A is scarce), 3 s to 3 min, at most one other bird in the background.
- **Habitat and behavior:** sentences from each bird's Wikipedia article.
- **Review:** Leitner-style spaced repetition; missed birds come back within a few cards. Up to 15 birds are in learning at once, and about one card in four can bring back a Familiar or Recognized bird from an earlier sitting (12+ hours ago) for an extra look. New birds come in order of how often they're reported in the area that has them most.
- **Levels:** Familiar (multiple choice) → Recognized after 2 right in a row among similar birds (then self-graded recall) → Known after 5 recalls in a row over 2+ days. A Recognized bird drops back only after two misses in a row. Juvenile photos are held until a bird is Recognized.
- **Drills:** open for an area at 10 Known birds; the icon is a badge for finishing every Common, Uncommon or Rare bird there.
- **No internet:** the app opens from its saved copy if the network doesn't answer within 3 seconds (planes, captive portals), and lookups give up after 12 seconds, so downloaded decks work without a real connection.
- **Offline:** decks can be downloaded to the device; the app works as a home-screen web app. A download settles every bird in one run: files or lookups that fail get a second try at the end, and birds still short after that are listed in the menu with a Try again button (details in Diagnostics, which starts with the app version).
- **Recording relay:** xeno-canto lets the app play recordings but not save them (no CORS headers on downloads), so downloads go through a small Cloudflare Worker, `relay/xc-relay.js`, deployed at `bird-relay.isaacahuvia.workers.dev` (`XC_RELAY` in index.html). It answers only this app's site, only for `/xc/<recording number>`.

The API keys are stored in `index.html` encrypted with a password (PBKDF2-SHA256, 600,000 iterations, AES-GCM) and are decrypted once per device.
