# 🧩 Unlimited Shortcuts Chrome Extension

A lightweight Chrome extension that replaces the New Tab page and lets you keep more than Chrome's default 10 shortcuts.

**Install:** [Unlimited Chrome Shortcuts on the Chrome Web Store](https://chromewebstore.google.com/detail/unlimited-chrome-shortcut/cnjlcgimlbkpfcbdgdofemdkoiabmgkf)

## 🚀 Features
- Add as many website shortcuts as you like to your New Tab page
- Remove a shortcut by clicking its ×
- Shortcuts are saved with `chrome.storage.sync`, so they follow you across devices signed in to the same Chrome profile
- Search bar that uses your default search engine (`chrome.search`)
- Simple, clean UI with no unnecessary clutter

## 🛠 Tech Stack
- JavaScript, HTML and CSS
- Chrome Extensions API (Manifest V3): `chrome_url_overrides`, `storage`, `search`

## 📦 Run from source
1. Download or clone this repository.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** in the top right.
4. Click **Load unpacked** and select this folder.
5. Open a new tab to start using it.

## 🗂 Project structure
| File | Purpose |
|---|---|
| `manifest.json` | Extension manifest (MV3), permissions and New Tab override |
| `newtab.html` | The New Tab page |
| `script.js` | Adding, removing and loading shortcuts, and search |
| `styles.css` | Styling |
| `images/` | Extension icons |

## 🌟 Future ideas
- Edit shortcut icons
- Light mode toggle, or any colour background

## 🤝 Contributing
Contributions are welcome. Open an issue, or fork the repo, make a branch and submit a pull request.

## 📝 Licence
MIT. See [LICENSE](LICENSE).

---

⭐ If you find this useful, consider starring the repo!
