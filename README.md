# Torch Toss

[![Amber](https://img.shields.io/badge/Amber-iamkaf?style=for-the-badge&label=Requires&color=ebb134)](https://modrinth.com/mod/amber)
[![Issues](https://img.shields.io/github/issues/iamkaf/mod-issues?style=for-the-badge&color=eee)](https://github.com/iamkaf/mod-issues)
[![Discord](https://img.shields.io/discord/1207469438719492176?style=for-the-badge&logo=discord&label=DISCORD&color=5865F2)](https://discord.gg/HV5WgTksaB)
[![KoFi](https://img.shields.io/badge/KoFi-iamkaf?style=for-the-badge&logo=kofi&logoColor=30d1e3&label=Support+Me&color=30d1e3)](https://ko-fi.com/iamkaffe)

With Torch Toss, you can throw torches ahead of you, lighting up caves, tunnels, and dark paths with ease!

Requires [Amber](https://modrinth.com/mod/amber) and [Konfig](https://modrinth.com/mod/konfig).

## Development

Torch Toss is maintained for Minecraft 1.18.2, 1.19.4, 1.20.1, 1.21.1, 1.21.11, 26.1.2, 26.2, 26.3, and 26.4. Shared gameplay code and stable assets live in the top-level `common`, `fabric`, `forge`, and `neoforge` roots. Minecraft-version-specific resources live under `versions/<minecraft>/...`.

Generated runtime resources are committed as source artifacts under:

```text
versions/<minecraft>/common/src/main/generated
```

Run `just datagen-all` after changing datagen providers. Fabric datagen writes into each selected version lane.

Use `just run <minecraft-version> build` for a full build of one Minecraft line, or `just teakit-check <minecraft-version>-<loader>` for a runtime feature check.
