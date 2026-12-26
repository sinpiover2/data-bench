# Data Bench

*Pull data apart by hand.*

A TinkerPlots-style data and chance workspace that runs in Chrome. It is plain HTML, CSS and JavaScript: no server, no accounts, no build step.

## With gratitude to TinkerPlots
The heart of this tool comes from [TinkerPlots](https://www.tinkerplots.com), created by Clifford Konold and Craig D. Miller at the University of Massachusetts Amherst with support from the National Science Foundation. Separating, ordering and stacking icons until a graph appears, the hat plot, the color gradients and the sampler are their ideas, grounded in their research on how young people reason about data.

If your school has Macs or Windows computers, please consider the original. It does more, and buying it supports the people who keep it going.

Data Bench was written independently for Chromebook classrooms. It is not affiliated with or endorsed by TinkerPlots or its publisher, Learn Troop, and contains none of their code or artwork.

## Put it on a website
Upload everything in this folder, keeping the names, to any web host. The address of `index.html` is the address of the app. It must be `https://` for offline use to work.

**GitHub Pages:** make a public repository, upload these files, then choose Settings > Pages > Deploy from a branch > main > / (root) > Save. The site appears at `https://YOURNAME.github.io/REPOSITORY/`.

## Give students a ready-made lesson
1. Set up the desk the way you want students to find it, then press Save.
2. Upload the saved `.json` file (or any `.csv`) to the `lessons` folder.
3. Share the link: `https://YOUR-SITE/?open=lessons/your-file.json`

Try it: `?open=lessons/example-class.csv`. The built-in samples have links too: `?sample=penguins`, `faithful`, `classd`, `dice`, `cats`.

## Where student work lives
In the student's own browser, on that Chromebook. Student work and data are never sent anywhere. The page does fetch its font from jsDelivr, a public file host; if a school filter blocks that, the app uses the Chromebook's own font and works the same. Save downloads a file they can hand in or open later; a shared or wiped Chromebook will not keep unsaved work.

## Animation
Motion is part of the lesson. On the slower speeds the sampler shows each choice being made: the balls tumble, the spinner spins, the value rises into its heading, and the finished case joins the table and the plot. Move the speed slider at any time, even during a run. Press Esc to stop.

For slow-motion plots, choose Options > Slow-motion animation on any plot. If a Chromebook is set to reduce motion (an accessibility setting), Data Bench shows results without the movement.

## Hidden devices and the lock
Hide a sampler's devices, then lock it with a password, and students can run it without seeing inside. The lock stops ordinary clicking. It is not real security: someone who opens the saved file in a text editor could still read the contents. There is no way to recover a forgotten password, so keep an unlocked copy.

## Files
`core.js` data, statistics, formulas · `plot.js` plots · `sampler.js` chance devices · `app.js` windows, toolbars, files · `data.js` sample data · `sw.js` offline copy. When you change a file, raise the number in `CACHE` in `sw.js`.

Sample data: Palmer Penguins (Horst, Hill and Gorman, 2020, CC0) and R's Old Faithful data. The class data are made up. The Schibsted Grotesk font has its own license, in FONT-LICENSE.txt.
