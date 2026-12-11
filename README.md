# Pelican Farm for Navidrome

An original cozy pixel-farm theme for [Navidrome](https://www.navidrome.org/), featuring parchment panels, dark wooden navigation, cream-colored sidebar text, green controls, golden player accents, and a pixel-art farm login background.

一套原创的 Navidrome 温暖农场像素主题，包含羊皮纸内容区、深木色导航栏、浅黄色侧栏文字、绿色操作按钮、金色播放器，以及像素农场登录背景。

![Pelican Farm background](ui/src/themes/assets/farm-sunrise.png)

> [!NOTE]
> This is an unofficial community theme. It does not contain characters, logos, maps, or artwork from Stardew Valley. The included background is an original AI-generated asset.

## Features / 特色

- Cozy 16-bit-inspired farm palette / 温暖的 16-bit 农场配色
- High-contrast cream sidebar labels and icons / 高对比度浅黄色侧栏文字与图标
- Pixel borders, hard shadows, and stepped interactions / 像素边框、硬阴影和步进交互
- Styled album cards, tables, forms, login screen, and audio player
- Desktop and mobile player styling / 桌面端和移动端播放器样式
- Chinese font fallback through `Noto Sans SC`, with no external font download

## Compatibility / 兼容性

The theme follows Navidrome's Material UI v4 theme structure and is continuously built against the latest official Navidrome release via GitHub Actions (verified on **Navidrome 0.62.0 – 0.65.0**).

Navidrome themes are compiled into the web UI. Installing this theme therefore requires either using the prebuilt Docker image published by this repository or building Navidrome from source; copying the files into an already-installed binary is not sufficient.

主题基于 Navidrome 的 Material UI v4 结构，并通过 GitHub Actions 自动跟踪构建最新的官方 Navidrome 镜像（已验证 **0.62.0 – 0.65.0**）。Navidrome 会将主题编译进 Web UI，因此推荐使用本仓库自动发布的 Docker 镜像，或从源码重新编译，不能只把文件复制到现有安装目录。

## Docker Deployment (Recommended) / Docker 部署（推荐）

GitHub Actions checks daily for new Navidrome releases and automatically builds & publishes a Docker image containing the **Pelican Farm** theme to GitHub Container Registry:

```text
ghcr.io/aluluvip/navidrome-pelican-farm-theme:latest
```

See [docker-compose.example.yml](docker-compose.example.yml) for a ready-to-use Compose file. To update to newer Navidrome releases without losing the theme, simply pull the latest image and recreate the container:

```bash
docker compose pull && docker compose up -d
```

## Installation from Source / 从源码手动安装

1. Check out the Navidrome source version matching your installation.

2. Apply the theme files and register the theme automatically:

   ```bash
   node /path/to/navidrome-pelican-farm-theme/scripts/apply-theme.mjs /path/to/navidrome
   ```

   Or copy the files manually (`ui/src/themes/stardewValley.js`, `ui/src/themes/stardewValley.css.js`, `ui/src/themes/assets/farm-sunrise.png`) and register `StardewValleyTheme` in `ui/src/themes/index.js`.

3. Follow the [official Navidrome build instructions](https://www.navidrome.org/docs/developers/creating-themes/) to build the UI and server.

4. Start Navidrome and select **Pelican Farm** in the theme selector. To make it the default for new browser sessions, add this to `navidrome.toml`:

   ```toml
   DefaultTheme = "Pelican Farm"
   ```

## Updating / 更新

Replace the three theme files with the latest versions, rebuild Navidrome, and restart the service. Keep a backup of the original Navidrome executable and configuration before replacing a production installation.

更新时替换三个主题文件，重新构建 Navidrome 并重启服务。替换生产环境程序前，请备份原始可执行文件和配置。

## Project structure / 项目结构

```text
.
├── index.patch
└── ui/src/themes
    ├── assets/farm-sunrise.png
    ├── stardewValley.css.js
    └── stardewValley.js
```

## License

Code and the included original background asset are released under the [MIT License](LICENSE).

This project is not affiliated with or endorsed by Navidrome or ConcernedApe.
