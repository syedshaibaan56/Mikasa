# Mikasa — Your Companion

A browser-based AI companion chatbot styled after Mikasa Ackerman (Attack on Titan), powered by the Google Gemini API.
Warm replies, mood detection, voice in/out, saved chats, and three chat modes — no build step, just static files.

## Features

- **Chat modes** — Casual, Deep Talk, Focus
- **Mood detection** — sidebar mood log + avatar mood ring
- **Voice** — text-to-speech replies and speech-to-text mic input (Web Speech API)
- **Memory** — conversation history and saved chats via `localStorage`
- **Customisation** — rename your companion, quick-message shortcuts, rotating quotes
- **Responsive** — collapsible sidebar on mobile

## Project structure

```
mikasa-ai/
├── index.html            # markup only
├── assets/
│   └── mikasa.webp       # avatar
└── src/
    ├── css/
    │   └── styles.css
    └── js/                # classic scripts, loaded in this order:
        ├── state.js       # DOM refs + persisted state
        ├── sidebar.js     # mobile sidebar + collapsible sections
        ├── voice.js       # TTS + microphone
        ├── settings.js    # rename, API key, modes
        ├── mood.js        # mood detection + log
        ├── history.js     # saved chats, load, clear
        ├── messages.js    # rendering + send flow + quick messages
        ├── ai.js          # system prompt + Gemini request
        ├── effects.js     # particles + quotes
        └── main.js        # entry point (greeting)
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## API key

The app calls Gemini directly from the browser. **No key is bundled with the code.**
Get a free key at [aistudio.google.com](https://aistudio.google.com), then either click
**Settings → Set API Key** or paste it when prompted. It's stored only in your browser's `localStorage`.

> Because this is a client-side app, any key you enter is visible to that browser's user.
> For a public deployment, restrict the key (HTTP referrer limits in Google AI Studio / Cloud Console)
> or proxy requests through a small serverless function.

## Deploy

It's fully static — drop the folder on Netlify, Vercel, or GitHub Pages (publish directory: repo root).
