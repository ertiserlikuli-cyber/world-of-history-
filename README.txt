WORLD OF HISTORY — PROJECT FILES
================================

A static five-page educational website for the ICT course, published with GitHub Pages.

MAIN PAGES
- index.html: Home
- events.html: Timeline, data-based agent and dynamic study table
- figures.html: Historical biographies and multimedia
- map.html: Interactive map and historical territory profiles
- about.html: Project description, development approach and selected bibliography

SHARED FILES
- style.css: Shared visual system, green Home hero and burgundy internal-page banners
- history-data.js: EVENTS, PEOPLE and TERRITORY_DATA
- app.js: Navigation, HistoryBot, Events tools, Figures, Map and About feedback demo
- assets/: Images, video and music
- CODE_GUIDE_RU.md: Russian guide to the code and oral explanation

DATA AND FUNCTIONALITY
- 25 historical events and 25 territory profiles
- 9 people records; 8 biography cards are displayed on Figures
- Each territory profile has its own source links
- 12 profiles include a numerical area estimate; other profiles use a geographical description
- The Events Agent and HistoryBot are local JavaScript/data-driven tools, not external generative-AI APIs
- Study notes and the feedback demonstration are stored in the current browser only

PUBLISHING
Keep all five HTML files, style.css, history-data.js and app.js in the repository root.
Keep all media files inside the assets folder. GitHub Pages should publish the main branch
from the repository root. index.html is the home page.

The Map uses modern country outlines as a geographical base. They must not be interpreted
as the exact borders of historical states.
