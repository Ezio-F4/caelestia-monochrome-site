# Caelestia Monochrome

A monochrome Hyprland starter setup for Arch Linux and Ubuntu, with a touch-friendly interactive desktop simulation on GitHub Pages.

> Independent community project inspired by the Caelestia desktop aesthetic; not affiliated with the Caelestia upstream project.

The original [Caelestia dotfiles](https://github.com/caelestia-dots/caelestia) and [Caelestia shell](https://github.com/caelestia-dots/shell) remain upstream. This repository is a browser preview and starter config, not a GitHub fork and not a remote desktop connection. To create a real fork, use GitHub's [Fork button](https://github.com/caelestia-dots/caelestia/fork) while signed in.

## Preview

The site is deployed from `main` with GitHub Actions at [Ezio-F4.github.io/caelestia-monochrome-site](https://ezio-f4.github.io/caelestia-monochrome-site/). Open the full preview on any screen, then use touch or a mouse to open the launcher, workspaces, quick settings, notifications, and simulated app windows. The preview does not run Linux apps or stream your PC.

## Install

Clone the repository, inspect `setup.sh`, then run:

```sh
./setup.sh
```

The script supports Arch Linux and Ubuntu 24.04 or newer. It asks before installing system packages, adds no third-party package sources, and backs up each existing config file before replacing it. On Ubuntu, all required packages must be available from enabled Ubuntu repositories.

The included configs cover Hyprland, Waybar, and Kitty. Review and adjust `config/hypr/hyprland.conf` before using the session; the default keyboard layout is US.

## Files

- `setup.sh` — distro-aware installer
- `config/` — monochrome Hyprland, Waybar, and Kitty configuration
- `index.html`, `styles.css`, `script.js` — static showcase site
