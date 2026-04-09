# Pablo's STS 2 Stats

<p align="center">
	<img src="website_images/queen_boss.png" alt="Pablo's STS 2 Stats icon" width="96">
</p>

<p align="center">
	Static browser app for exploring <strong>Slay the Spire 2</strong> run history locally.<br>
	Upload your <code>.run</code> folder, slice the data with filters, and inspect cards, relics, win rates, deaths, and run trends without sending anything to a server.
</p>

## Showcase

<p align="center">
	<img src="showcase_screenshots/showcase_1.png" alt="Overview of the upload, filters, and summary stats panels" width="48%">
	<img src="showcase_screenshots/showcase_2.png" alt="Tables and charts for cards, relics, and run analysis" width="48%">
</p>

## Features

- Imports Slay the Spire 2 <code>.run</code> files directly in the browser.
- Stats on win, relics, floors reached, cause of death, HP trajectory, and pick-rate vs win-delta views.
- Filters by character, run type, abandoned runs, minimum samples, and search.

## Privacy

All parsing happens in your browser. No uploaded runs are sent to a backend service.

## How To Use

1. Open the website in a browser.
2. Drag <code>.run</code> files onto the dropzone, or <strong>Select folder</strong> to choose your Slay the Spire 2 <code>history</code> folder.
3. On Windows, start at <code>%APPDATA%\SlayTheSpire2\steam</code>, then open your own <code>&lt;SteamID&gt;\profileX\saves\history</code> folder. The Steam ID and profile number are different for each player.
4. Use the filters to narrow the dataset.
5. Review the tables and charts.
6. Lose to the Queen
7. Repeat

## Development

This is a plain static site. There is no build step. Feel free to clone this and extend/change it, or open an issue/PR with feature requests.

## Project Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Main page markup |
| `styles.css` | Site styling |
| `app.js` | Parsing, filtering, tables, charts, and UI logic |
| `assets.manifest.json` | Card and relic asset lookup data |
| `boss.manifest.json` | Boss asset lookup data |
| `monsters.manifest.json` | Monster asset lookup data |
| `localization/` | English localization data used for card and relic names and descriptions |
| `card_portraits/` | Card images |
| `relics/` | Relic images |
| `boss/` | Boss images |
| `potions/` | Potion images used by the slosher tab |
| `sounds/` | MP3 files used for background music and UI sound effects |
| `website_images/` | UI artwork including the title icon, merchant hand previews, and link icons |
| `showcase_screenshots/` | README screenshots |


## Notes

- The repo is intentionally simple: HTML, CSS, JavaScript, static assets, and data manifests.
- If you change asset paths or folder names, update the related manifest references in <code>app.js</code>.
- Feel free to fork it, extend it, or publish your own stats view on GitHub Pages.


# TODO: add event choices history win/loss