# Duo 2600

An Atari 2600 and ColecoVision emulator in one web page, laid out for the folding iPhone Duo. It runs entirely in your browser: there is no account and no server, and your games stay on your device.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `duo2600`. It can be public or private (private repositories need a paid GitHub plan for Pages).
2. Upload every file in this folder to the repository, keeping them at the top level.
3. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute or two the page is live at `https://YOUR-NAME.github.io/duo2600/`.

## Install it on your iPhone

Open the address in Safari, tap **Share**, then **Add to Home Screen**. It then opens full screen and works offline.

## Your games

Games, your ColecoVision BIOS and your settings are stored in the browser on each device. Use **Setup > Back up** to save them all to one file (iCloud Drive is a good place), and **Setup > Restore** to load that file on another device or after Safari clears its storage.

Manuals: **Setup > Game manuals** takes PDFs of manuals and matches them to your games by file name. They stay on that device. **Back up manuals** saves them all as one zip of ordinary PDFs, and **Restore manuals** puts them back on this or another device; the games backup does not include them.

Only add homebrew that its author gives away, or copies of cartridges you own. No games are included.

## Credits

- Atari 2600 core: 6502.ts by Christian Speckner, MIT license
- ColecoVision core: by Monte Ohrt, MIT license
- Manual viewer: PDF.js by Mozilla, Apache License 2.0
- Free ColecoVision startup ROM: ColecoJam BIOS, MIT license

Each core file keeps its license text at the top. This project isn't connected with Atari or Coleco.
