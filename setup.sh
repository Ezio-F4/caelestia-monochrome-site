#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_DIR="${XDG_CONFIG_HOME:-$HOME/.config}"
BACKUP_DIR="$CONFIG_DIR/caelestia-monochrome-backups/$(date +%Y%m%d-%H%M%S)"

if [[ ! -r /etc/os-release ]]; then
  printf 'Cannot identify this Linux distribution (/etc/os-release missing).\n' >&2
  exit 1
fi

# shellcheck disable=SC1091
source /etc/os-release

case "${ID:-}" in
  arch)
    packages=(hyprland waybar kitty wofi swaybg pipewire wireplumber xdg-desktop-portal-hyprland wl-clipboard grim slurp)
    printf 'This will install packages with pacman: %s\n' "${packages[*]}"
    read -r -p 'Continue? [y/N] ' answer
    [[ "$answer" =~ ^[Yy]$ ]] || { printf 'Cancelled.\n'; exit 0; }
    sudo pacman -S --needed "${packages[@]}"
    ;;
  ubuntu)
    version="${VERSION_ID:-0}"
    if [[ "${version%%.*}" -lt 24 ]]; then
      printf 'Ubuntu 24.04 or newer is required; detected %s.\n' "$version" >&2
      exit 1
    fi
    packages=(hyprland waybar kitty wofi swaybg pipewire wireplumber xdg-desktop-portal-hyprland wl-clipboard grim slurp)
    printf 'This will update apt metadata and install: %s\n' "${packages[*]}"
    read -r -p 'Continue? [y/N] ' answer
    [[ "$answer" =~ ^[Yy]$ ]] || { printf 'Cancelled.\n'; exit 0; }
    sudo apt-get update
    missing=()
    for package in "${packages[@]}"; do
      if ! apt-cache show "$package" >/dev/null 2>&1; then
        missing+=("$package")
      fi
    done
    if ((${#missing[@]})); then
      printf 'These packages are not available in your enabled Ubuntu repositories: %s\n' "${missing[*]}" >&2
      printf 'Enable the appropriate official Ubuntu repositories and retry. No third-party source was added.\n' >&2
      exit 1
    fi
    sudo apt-get install "${packages[@]}"
    ;;
  *)
    printf 'Unsupported distribution: %s. Supported: Arch Linux and Ubuntu 24.04+.\n' "${ID:-unknown}" >&2
    exit 1
    ;;
esac

mkdir -p "$CONFIG_DIR"
for relative_path in hypr/hyprland.conf waybar/config.jsonc waybar/style.css kitty/kitty.conf; do
  source_path="$ROOT_DIR/config/$relative_path"
  destination="$CONFIG_DIR/$relative_path"
  if [[ -e "$destination" ]]; then
    mkdir -p "$BACKUP_DIR/$(dirname -- "$relative_path")"
    cp -a -- "$destination" "$BACKUP_DIR/$relative_path"
    printf 'Backed up %s to %s\n' "$destination" "$BACKUP_DIR/$relative_path"
  fi
  install -D -m 0644 -- "$source_path" "$destination"
done

printf '\nInstalled monochrome configs in %s\n' "$CONFIG_DIR"
printf 'Review config/hypr/hyprland.conf before logging into Hyprland.\n'
