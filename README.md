# The Last House on the Internet

A cinematic, interactive 404 experience built with Next.js 15, React 19 and TypeScript.

## Run locally

```bash
npm.cmd install
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start
```

Open http://localhost:3000. For development, use `npm.cmd run dev`.

## Experience flow

- `/` is the moonlit mansion entrance.
- Any unknown URL renders the custom 404 rotunda.
- Choose a lost URL doorway, enter its room, and explore the objects.
- The brass key opens the hidden archive.
- The guestbook is stored locally in the visitor's browser.
- The sound control starts an original synthesized ambient loop after an explicit click.

The visual scenes use local image assets in `public/images`, so the experience does not depend on remote image hosting.


## Sound design

The interface includes subtle synthesized click sounds for buttons, links, and navigation controls. The lost-room experience also includes an original haunted ambient soundscape (low bowed drones, soft wind, and a distant bell overtone). Browsers require a user gesture before audio can play, so use the sound toggle in the experience to start or stop the ambience. Audio is generated locally with the Web Audio API; no external audio files or services are required.

