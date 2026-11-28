# UwUify for Valenced

UwUifies the messages you send, like the UwUify plugins for Vencord and BetterDiscord. Links, code, mentions and emoji are left alone. Turn it on or off with /uwuify or in the plugin settings.

## Install

Add this repository in Valenced's plugin repository settings:

https://dxckie-cell.github.io/UwUify

## Development

```
bun install
bun run package
bun run serve
```

## Releasing

Bump `version` in `plugins/uwuify/manifest.json` and push to `main`. The Release workflow builds the plugin and publishes it to the `gh-pages` pool.

Licensed under GPL-3.0.
