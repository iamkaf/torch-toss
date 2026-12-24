# Torch Toss Changelog

All notable changes to Torch Toss will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 5.7.1

### Fixed

- Minecraft 26.4 and 26.4.1: Throwing a torch at a block no longer disconnects you or players near you.

## 5.7.0

### Changed

- Ported to Minecraft 26.4.1.

## 5.6.0

### Added

- Added Forge support for Minecraft 26.4.

## 5.5.0

### Changed

- Ported to Minecraft 26.4.

## 5.4.1

### Fixed

- NeoForge 1.21.1: Torch Toss works with NeoForge 21.1.62 and newer again. 5.4.0 required NeoForge 21.1.268, which launchers don't offer yet.

## 5.4.0

### Added

- Forge: The Config button in the mod list now opens the config screen.

### Changed

- Ported to Minecraft 1.21.1.

### Fixed

- NeoForge: The Config button in the mod list opens the config screen again.

## 5.3.0

### Changed

- Ported to Minecraft 26.3.

## 5.2.0

### Added

- Added LambDynamicLights support for throwable torches.

## 5.1.0

### Changed

- Ported to Minecraft 1.21.11, 26.1, 26.1.1, 26.1.2, and 26.2.

## 5.0.0

### Added

- Ported to Minecraft 26.1 for Fabric and NeoForge.
- Added configs for torch damage.

## 4.0.0

### Changed

- Ported to Minecraft 1.21.11
- **Forge support is temporarily disabled** until ForgeGradle supports Gradle 9

## 3.1.0

### Added

- Copper torch support - you can now throw copper torches!
- Loot table integration - throwable torches can now be found in chests throughout the world
  - Basic torches appear in dungeons, mineshafts, and temples
  - Soul torches in Nether structures and ancient cities
  - Copper torches in trial chambers
  - All torch types (with soul emphasis) in ancient cities
- Added 4 advancements, for throwing each type of torch
- Added Forge support

### Changed

- Migrated from Architectury to Amber for multi-loader support

## 3.0.0

### Changed

- Ported to Minecraft 1.21.10

## 2.2.0

### Changed

- Ported to Minecraft 1.21.7

## 2.1.1

### Fixed

- Gave recipes an ID to prevent conflicts

## 2.1.0

### Changed

- Ported to Minecraft 1.21.6

## 2.0.0

### Changed

- Updated to Minecraft 1.21.5

## 1.2.0

### Added

- Added the new torches to the functional blocks creative tab

### Changed

- Ported to Minecraft 1.21.1

## 1.1.0

### Added

- Throwable soul torches
- Throwable redstone torches

## 1.0.1

### Fixed

- Snowballs no longer place down torches (oops)

## 1.0.0

### Added

- Initial Release
- Throwable torches - throw torches to light up caves and dark areas!
- Crafting recipes to convert between regular and throwable torches (2x conversion)

## Types of changes
- `Added` for new features.
- `Changed` for changes in existing functionality.
- `Deprecated` for soon-to-be removed features.
- `Removed` for now removed features.
- `Fixed` for any bug fixes.
- `Security` in case of vulnerabilities.
