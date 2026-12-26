# guildop.github.io

The project page for [GuildOP](https://github.com/GuildOP/guildop), published at https://guildop.github.io.

Plain HTML and CSS, in 15 languages. Edit `src/page.html` (sentences in English, between `{{` and `}}`), `src/locales/<code>.json` (the same sentences, translated) or `style.css`, then run `node build.mjs`: it writes `index.html` and one folder for each language. Do not edit those by hand. Push to `main`, and GitHub Pages publishes it.

To add a language, copy a file of `src/locales/`, translate it and run `node build.mjs`. `node build.mjs check` fails when something is missing.
