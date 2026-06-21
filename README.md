# Cain Local Agent

Cain is a fully local digital ringmaster-style agent app. It runs as a browser PWA or as a sideloadable Electron desktop app with a draggable desktop pet.

## What Cain can do locally

- Chat with local canned agent logic; no remote AI calls and no API keys.
- Plan simple goals into next steps.
- Remember notes in local browser storage.
- Show supported device status such as network, storage, battery, notifications, and wake lock.
- Run as an installable PWA on supported browsers.
- Run as a desktop app with a transparent always-on-top Cain desktop pet.
- Import safe local upgrade packs that add personality lines, tips, jokes, and text commands without running downloaded code.
- Bridge to a local Abel AI endpoint on localhost for compatibility with your Abel app.

## What Cain cannot do from a safe local app

Cain cannot take full control of your OS, installed apps, private files, passwords, or protected settings. Desktop pet mode can float, speak through the UI, show lines, and toggle click-through, but it still follows operating-system safety rules. Self-upgrades are data packs only; Cain will not silently download or execute code. See `SAFETY.md` for the full definition of safe behavior.

## Browser/PWA mode

Open `index.html` in a browser or serve it locally:

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/index.html`.

## Desktop app mode

Install dependencies:

```bash
npm install
```

Run Cain as a desktop app:

```bash
npm start
```

Build a sideloadable app package:

```bash
npm run dist
```

The packaged files will be created in `release/`. On Windows the config builds portable and NSIS targets; on macOS it builds a DMG; on Linux it builds an AppImage.

## What "safe" means

Safe means local-first, user-controlled, and limited to actions that do not silently risk your device, accounts, files, or privacy. Cain can use browser-approved features and user-selected local files, but it should not execute upgrade code, hide credentials, access private files, log keystrokes, record the screen, or change OS settings. See `SAFETY.md` for the complete rules.

## Safe self-upgrades

Use the Self Upgrade panel in Cain to import a JSON upgrade pack. Upgrade packs can add:

- `catchphrases`: extra local lines
- `jokes`: extra local jokes
- `tips`: extra local tips
- `commands`: simple trigger-to-response text commands

Example pack:

```json
{
  "name": "My Cain Pack",
  "version": "1.0.0",
  "catchphrases": ["Welcome to my upgraded circus!"],
  "jokes": ["Why did the assistant update? To get better punchlines."],
  "tips": ["Build one small feature, then test it."],
  "commands": {
    "power mode": "Power mode is enabled locally."
  }
}
```

## Abel AI compatibility

The Abel bridge is optional and local-only. In Cain, set the Abel endpoint to your local Abel server, for example:

```text
http://127.0.0.1:43110/message
```

Cain sends POST JSON in this shape:

```json
{ "source": "cain", "message": "hello" }
```

Cain expects Abel to reply with:

```json
{ "reply": "hello from Abel" }
```

Only `localhost`, `127.0.0.1`, and `::1` endpoints are allowed so the bridge stays local.
