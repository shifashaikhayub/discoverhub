# DiscoverHub

A frontend-only global discovery engine for Indian engineering students, teachers, professionals, founders and shoppers. One search shows live, filterable cards from many public sources in a clean, Gemini-inspired workspace.

## Live Demo
[Open DiscoverHub](https://shifashaikhayub.github.io/discoverhub/)

## Screenshot
![DiscoverHub screenshot](screenshot.png)

## Features
- Role-based workspaces (Student, Teacher, Professional, Founder, Shopper) with a local profile or guest mode
- Smart search with keyword clean-up, live Wikipedia autocomplete, sorting and source toggles
- Voice search and image-upload search with reverse-image-search shortcuts
- Interactive topic map, image lightbox and side-by-side compare mode (up to 3 cards)
- Save items into custom folders with personal notes
- Export to Markdown, PDF (print) and JSON, with JSON import
- Shareable search links (`?q=...&mode=...`)
- Student and founder tools: sponsor outreach tracker, copy-pitch and IEEE citation copy
- Keyboard shortcuts: `/` to search, `Ctrl + K` for a new search, `Esc` to close

## Data Sources
Wikipedia, Wikimedia Commons, GitHub (repositories and users), OpenAlex, Open Library, and a curated directory of Indian grant portals and Pune automation companies.

## Built With
HTML5, CSS3 and vanilla JavaScript. No backend and no API keys. Data is kept in the browser with `localStorage`. Browser APIs used: Web Speech, FileReader, Clipboard and History.

## Known Limitations
- Public APIs have rate limits, so some sources may be temporarily unavailable
- Image search uses the file name; use Google Lens for true reverse search
- Voice search works in Chrome and Edge only
- The sponsors directory is curated by hand; always check the official websites

## How to Run
1. Download or clone this repository
2. Open `index.html` in a browser (an internet connection is needed)

## Author
**Shaikh Shifa Ayub**
ENTC Engineering Student | Aspiring Software Developer
GitHub: [shifashaikhayub](https://github.com/shifashaikhayub)
