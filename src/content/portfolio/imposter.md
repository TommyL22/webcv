---
title: "Imposter"
description: "Party game for one shared screen and everyone's phones, running on a Raspberry Pi or Cloudflare Workers from the same code"
pubDate: "Sep 4 2026"
kind: "game"
tags: ["Cloudflare Workers", "WebSockets", "Node"]
heroImage: "/imposter.svg"
---

A party game for one shared screen and everyone's phones. Everyone gets the same secret word (say, **Spider‑Man**) — except the **imposter**, who gets nothing, a hint ("web"), or just the category ("Superheroes"). Players take turns saying one word each to prove they know the secret without giving it away. After a couple of rounds, everyone votes.

- Imposter survives the vote → imposter scores.
- Imposter is caught → they get one guess at the word. Right → imposter scores. Wrong → every innocent scores.

**A shared screen is optional.** Three people in a car with nothing but phones can play: one taps *Start a game*, reads out the four-letter code, and the others type it in. Everything the game needs — your role, whose turn it is, the vote, the reveal, the scores — is on every phone. Put it on a TV as well and you get the big lobby, the speaking order, the dramatic reveal and a leaderboard.

It runs two ways from the same code:

| | Where it runs | Rooms | Who can play |
| --- | --- | --- | --- |
| **LAN** | your Raspberry Pi / Ubuntu box | one shared game | anyone on your Wi‑Fi |
| **Cloudflare** | Workers + Durable Objects | a room per group, joined by a 4‑letter code | anyone with the link |

---

## 🌐 Live Demo

Already deployed on Cloudflare at **[imposter.tommyl22.com](https://imposter.tommyl22.com)** — nothing to install. Open it on a laptop or TV, press *Start a game*, and read out the four‑letter code so everyone else can join from their phone.

---

## Run it on your own machine (LAN)

```bash
npm install
npm start
```

1. Open **http://\<server-ip\>:3000/** on the TV.
2. Everyone scans the QR code, or visits `http://<server-ip>:3000/play`.
3. The **first person to join is the admin** 👑 — they pick settings and press *Start*.

Requires Node.js 18+. On a fresh Raspberry Pi OS / Ubuntu:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs
```

To boot with the Pi:

```bash
sudo cp imposter.service /etc/systemd/system/imposter.service
sudo nano /etc/systemd/system/imposter.service   # set User= and WorkingDirectory=
sudo systemctl daemon-reload && sudo systemctl enable --now imposter
```

Run `npm run start:rooms` instead if you want room codes on the LAN box too, which turns `/` into the landing page rather than the TV screen.

### Docker

```bash
docker build -t imposter .
docker run -d --name imposter --network host -v imposter-data:/app/data --restart unless-stopped imposter
```

`--network host` lets the server detect your LAN IP for the QR code. Otherwise set `PUBLIC_URL`.

---

## Deploy it to Cloudflare

This puts the game on a public URL with no always-on machine of your own. Each group gets its own room, so strangers never land in each other's games.

```bash
npx wrangler login          # opens a browser, pick your Cloudflare account
npm run deploy              # builds the word bank, then deploys
```

The first deploy prints a `*.workers.dev` URL you can test immediately. To put it on your own domain, add a route in `wrangler.jsonc` and deploy again:

```jsonc
"routes": [
  { "pattern": "imposter.example.com", "custom_domain": true }
]
```

Cloudflare creates the DNS record for you, as long as the zone is on the same account. Then:

```bash
npm run deploy
npm run tail                # live logs
node scripts/e2e-worker.js https://imposter.example.com   # smoke-test the real thing
```

**Cost.** Durable Objects are on the Workers free plan, using the SQLite storage backend that `wrangler.jsonc` already declares. Rooms sleep through WebSocket hibernation, so an idle room with phones still connected bills nothing. A group's evening of games is a few thousand requests against an allowance of 100,000 per day.

**Abuse control.** `wrangler.jsonc` declares a rate limit of 10 new rooms per minute per IP address, so nobody can spin up rooms in a loop. Wrangler warns that the `unsafe` block holding it is experimental; that is currently the only way to declare a rate limit in config, and deleting the block simply removes the limit. Abandoned rooms delete their own storage after twelve hours.

**Local development:**

```bash
npm run dev                 # wrangler dev on :8787, real Durable Objects locally
npm run test:worker         # plays full games against it
```

Durable Object state persists in `.wrangler/` between local runs, so you can stop the dev server mid-game and confirm a room comes back intact.

---

## Playing

**Which screen you get.** Pressing *Start a game* on a wide screen (820px or more) opens the shared board; on a phone it takes you straight into the game as a player. Joining with a code always makes you a player, whatever you are on. The shared board is a viewer and never a player, so if three people on laptops all want to play, whoever started should use the *Play on this device instead* button on that screen. A player on a wide screen gets the mirror of it, *Use this screen as the shared board*.

**Phones alone** work fine. The lobby on the phone that started the game shows the room code in large type, a *Share* button that hands the link to WhatsApp or Messages, and a QR anyone can point a camera at. Once the game starts, every phone shows the round, the current speaker, the speaking order, the vote and the results.

**The shared screen**, if you use one, shows the QR code and room code, then the speaking order with the current speaker, the vote, the reveal, and a leaderboard. Click once on the page to enable sound; `M` toggles it.

**Phones** show each player their secret role card, tap to hide it from prying eyes. Then *Done* on your turn, your vote, and — if caught — your guess. A guess is accepted automatically when it matches, typos tolerated; otherwise a non-imposter decides whether it was close enough.

**Admin controls** (Settings tab): what the imposter gets (nothing / hint / category), speaking rounds, an optional per-turn timer, word difficulty, tie rule, whether the screen reveals who voted for whom, every category on or off, and a score reset. The admin can also skip turns, jump to voting, close a vote early, kick players, or hand over the crown.

If the admin's phone goes offline for 30 seconds, the controls unlock for the longest-serving player present, who takes the crown by using them. Only that player — a stranger who just walked in cannot wait out the timer and take over the room. If the admin leaves outright, the crown passes immediately.

Phones reconnect automatically after a screen lock or a Wi‑Fi hiccup and keep their identity and score. People who join mid-game watch as spectators and are dealt in next round.

---

## Configuration

| Variable | Default | What it does |
| --- | --- | --- |
| `PORT` | `3000` | HTTP port (Node host) |
| `HOST` | `0.0.0.0` | Interface to bind |
| `PUBLIC_URL` | auto-detected | Base URL encoded in the QR code, e.g. `http://192.168.1.50:3000`. Set it if the QR shows the wrong address. |
| `MULTI_ROOM` | off | Room codes on the Node host, matching the Cloudflare behaviour |
| `DATA_FILE` | `data/state.json` | Where the Node host saves rooms and scores |
| `ADMIN_GRACE_MS` | `30000` | How long an absent admin keeps the crown |
| `MAX_ROOMS` | `500` | Room cap for the Node host |
| `FRESH=1` | | Ignore the saved state and start empty |

---

## Words

`words/*.json` holds 58 categories and about 3,450 words, each with four hints. Drop your own file into `words/custom/` using the same shape:

```json
{
  "id": "our-inside-jokes",
  "name": "Inside Jokes",
  "emoji": "🤫",
  "words": [
    { "word": "Spider-Man", "hints": ["web", "New York", "teenager"], "difficulty": 1 }
  ]
}
```

The imposter is shown ONE of the four hints, picked at random, so the same word feels different when it comes round again and nobody can memorise which hint means what.

A hint has one job: give the imposter a fighting chance without handing over the answer. The test to apply is *hint plus one clue*. If the imposter holds the hint, hears one ordinary clue from an innocent, and now knows the answer, the hint is too strong. `Lady Gaga` for "Poker Face" fails that test the moment somebody says "cards". `spoilers` for "Tom Holland" passes: even after hearing "Marvel" there are still several actors it could be. So no artist names for songs, no authors for books, no signature roles for actors, no managers for clubs, and no place that only one entry in its category comes from. Aim for a mix of angles across the four: an era, a mood, an occasion, a physical trait, the kind of person who likes it, or something sideways and funny.

`node scripts/hint-risk.js` flags hints that look like giveaways, and `--file=x.json` narrows it to one category. It catches the common shape, a proper noun no other word in the bank uses, and it does produce false alarms for genuinely broad places.

`difficulty` is 1 (everyone knows it), 2 (most people) or 3 (fans only), filtered by the admin's difficulty setting. The Node host picks up new files on restart. For Cloudflare, `npm run deploy` bundles them automatically. Check your files with `npm run validate-words`.

---

## How it fits together

```
lib/game.js      the rules: phases, scoring, voting, admin. No I/O, no timers.
lib/words.js     word bank and picking          lib/rooms.js   room codes
lib/rng.js       Web Crypto randomness          lib/actions.js  client message → game call
lib/qr.js        QR rendering                   lib/persist.js  file saves (Node only)
server.js        Node host: express + ws, one process holding many rooms
worker/index.js  Cloudflare host: routing, room creation, static assets
worker/room.js   one Durable Object per room, WebSocket hibernation, alarms
public/          the three screens: landing, shared screen, phone. No build step.
```

`lib/game.js` never touches the network, the clock or the disk. It tells its host when it next needs waking, and the host uses `setTimeout` on Node or a Durable Object alarm on Cloudflare. That is the whole reason one copy of the rules runs in both places.

```bash
npm test             # unit tests, then full games over WebSockets against the Node host
npm run test:worker  # the same against wrangler dev, plus Durable Object alarms and room isolation
npm run validate-words
```

`scripts/unit.js` is where the Cloudflare-specific hazards are pinned down: a room rebuilt from storage must keep its turn deadline rather than restarting it, and the game must never ask its host to wake in the past.
