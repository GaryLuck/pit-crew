# 🏎️ Super Fun Pit Stop Racers

A cheerful little racing game for young drivers, and an experiment in learning
how a website is put together and how GitHub keeps track of it.

Race an oval track, call a pit stop whenever you like, then fill the tank,
fit mega tires, wash the windshield and repaint the car. There's no way to
crash and no way to lose.

**Play it:** https://garyluck.github.io/pit-crew/ *(once GitHub Pages is switched on — see below)*

## What's in this repository

The game began as one HTML file with the styling and the code packed inside it.
It has since been split into the pieces a normal website is made of:

```
index.html          Home page
how-to-play.html    The controls, explained
about.html          How the game is built
game.html           The race screen itself
favicon.svg         The little icon in the browser tab

css/
  site.css          Styling for the website pages
  game.css          Styling for the race screen

js/
  main.js           Starting point — game.html loads only this file
  config.js         Every tunable number: speeds, fuel use, track size, colours
  state.js          The lap count, fuel, tires and cars — plus save and load
  audio.js          Beeps and honks, generated live (there are no sound files)
  track.js          Draws the oval and the cars onto the canvas
  ui.js             The scoreboard, the overlays and the pop-up emoji
  pit.js            The pit garage and its four tools
  race.js           The animation loop, the pedals and the pause button
  controls.js       Connects the on-screen buttons to the code above
```

Each JavaScript file has one job, and they hand work to each other with
`import` / `export`. Want the cars to go faster? That's `config.js`. Want to
change what the paint tool does? That's `pit.js`.

## Running it on your own computer

The pages load JavaScript modules, and browsers refuse to load those from a
plain `file://` path for security reasons — so opening `index.html` by
double-clicking it will show a blank race screen. It needs to be served over
`http://` instead. There is nothing to build and nothing to install first.

### In VS Code

Open this folder, accept the prompt to install the recommended **Live Server**
extension, then right-click `index.html` and choose **Open with Live Server**.
The site opens at <http://127.0.0.1:5500> and reloads every time you save a
file. The port and a few whitespace settings are checked in under `.vscode/`.

### From a terminal

```bash
# from inside this folder
python3 -m http.server 8000
```

Then open **http://localhost:8000**. Press `Ctrl+C` to stop the server.
`npx serve` does the same job if you have Node installed.

Either way, the game's saved progress is stored per address, so your local
laps are kept separately from the ones on the published site.

## Publishing it with GitHub Pages

GitHub can host these files as a real website, for free:

1. Go to the repository's **Settings** tab on GitHub.
2. Choose **Pages** in the left sidebar.
3. Under **Source**, pick **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.

Give it a minute, then the site appears at
`https://garyluck.github.io/pit-crew/`. Every future push to `main` updates it
automatically.

## How the game works, briefly

- The track and cars are drawn on an HTML `<canvas>`, repainted roughly 60
  times a second. The cars are drawn shapes, not images.
- Each car has a `progress` value from 0 to 1 — one full lap around the oval.
  Crossing 1 rolls back to 0 and adds a lap.
- The gas and brake pedals nudge the player's speed, which then drifts back to
  normal on its own.
- Sounds are synthesised with the Web Audio API.
- Progress is saved to `localStorage`, which lives in your own browser and
  never leaves your device.
