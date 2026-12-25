<p align="center">
  <img src="site/img/cover-en.png" alt="AirGuard: pick one of 161 nations and command the skies in real time" width="860">
</p>

<p align="center"><b>English</b> · <a href="README.tr.md">Türkçe</a></p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.6.0-00b8c4" alt="Version 1.6.0">
  <img src="https://img.shields.io/badge/PHP-8-777bb4" alt="PHP 8">
  <img src="https://img.shields.io/badge/MySQL-MariaDB-00758f" alt="MySQL / MariaDB">
  <img src="https://img.shields.io/badge/JavaScript-Canvas-c9a800" alt="JavaScript and Canvas">
</p>

# AirGuard

AirGuard is a real-time air defense and strategy game that runs in the browser. You pick one of 161 nations, protect its airspace on a live map, handle crises through diplomacy and build up your air force.

> [!NOTE]
> This repository presents the game. The source code, database files and setup documents are not public and are not included here.

![Tactical map with air patrols, radar coverage and an AWACS on station](site/img/harita.webp)

## The world

| Nations | Air bases | Ground radars | Aircraft carriers | Aircraft and drones | Munitions |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 161 | 460 | 405 | 28 | 155 | 90 |

## What you do

- **Defend your airspace.** Launch combat air patrols, put AWACS and tankers on station, and let automatic quick reaction alert intercept violations.
- **Run diplomacy.** Negotiate, ask allies for help, found your own alliance, or prepare for war when talks fail.
- **Command large operations.** Send strike packages with tanker support, move squadrons between bases and set up forward operating bases.
- **Develop your own aircraft.** Fund research programs for drones, fighters, munitions and radars, then name what you build.
- **Delegate.** Regional commanders gain experience, request supplies and can lead strikes. A logistics network keeps bases stocked.

Radar range, fuel, pilot training and electronic warfare all affect how an engagement ends.

## Multiplayer

Up to 4 commanders share one live map. Lobbies are joined from a list or with a six-character code, and everyone can chat in the lobby and in the game.

One player hosts the match and owns the save. If most players are away for more than 5 minutes, the match is saved and closed. It can be resumed later from a new lobby.

![A three-player match with the in-game chat panel open](site/img/cokoyunculu.webp)

## Screenshots

| Diplomacy | Research and construction |
| :-: | :-: |
| ![Diplomacy center listing allied nations](site/img/diplomasi.webp) | ![Research programs for drones and fighter aircraft](site/img/arge.webp) |
| **Operations center** | **Multiplayer lobby** |
| ![Transferring aircraft and munitions between bases](site/img/harekat.webp) | ![Lobby with three commanders ready](site/img/lobi.webp) |

The game interface is in Turkish.

## Controls

| Key | Action | Key | Action |
| :-: | --- | :-: | --- |
| `N` | New mission | `K` | Regional commanders |
| `D` | Diplomacy | `Y` | Commander requests |
| `T` | Procurement | `[` `]` | Hide or show side panels |
| `O` | Operations center | `1`–`6` | Game speed |
| `G` | Research and construction | `Space` | Pause |
| `F1` | Help | `F6` | Save |

## Built with

The simulation runs in the browser in plain JavaScript, and the map is drawn with HTML5 Canvas. Accounts, saves and multiplayer use PHP and MySQL. Single player also works without a server connection.

A desktop browser is required to play. Phones can only open the sign-in screen and the main menu.

## This repository

| Path | Contents |
| --- | --- |
| `site/` | The presentation website, in Turkish and English |
| `releases/` | One file of release notes per version |
| `.github/` | The workflow that publishes both automatically |

Every push to `main` is checked for game files first. If it is clean, the website is published to GitHub Pages and any version in `releases/` without a GitHub Release gets one.

## Credits and legal

Music by Kevin MacLeod ([incompetech.com](https://incompetech.com)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

AirGuard is a work of fiction. It is not affiliated with or endorsed by any government, armed force or manufacturer.

© 2026 AirGuard. All rights reserved.
