# Simple New Tab Redirect (SNTR)

[![en](https://img.shields.io/badge/lang-en-red.svg)](https://github.com/alejgr/Simple-NewTab-Redirect/blob/master/README.md)
[![es](https://img.shields.io/badge/lang-es-yellow.svg)](https://github.com/alejgr/Simple-NewTab-Redirect/blob/master/README.es.md)

An extremely simplified, personal-use version of [NewTab-Redirect](https://github.com/nicedoc/NewTab-Redirect) by [Jim Schubert](https://github.com/jimschubert). All credit for the original idea goes to him.

This fork strips the extension down to the bare essentials — just a URL input and a redirect — for those who want the core functionality without any extras.

## Features

- Redirect new tabs to any URL (`https://`, `file:///`, etc.)
- Minimal and fast — no unnecessary bloat
- Simple options page to configure the redirect URL

## Installation

1. Clone or download this repository
2. Open `chrome://extensions/` in Chrome
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select the project folder

## Usage

1. Right-click the extension icon and select **Options** (or go to `chrome://extensions/` → SNTR → Details → Extension options)
2. Enter the URL you want new tabs to redirect to
3. Click **Save**
4. Open a new tab — it will redirect to your configured URL

### Local files

To redirect to a local HTML file, use the `file:///` protocol:

```
file:///Users/yourname/path/to/file.html
```

> Chrome requires the **Allow access to file URLs** permission for this to work. Enable it in `chrome://extensions/` → SNTR → Details.
