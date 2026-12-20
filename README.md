# Darshan Kannal — Multi-Page Student Portfolio Website

A complete, responsive 10-page student portfolio website created for **Darshan Kannal**, a Computer Science and Engineering student at **Rajeev Institute of Technology, Hassan**, built using **HTML5, CSS3, JavaScript, and jQuery**.

## Theme
- **Dark Forest Green:** `#102419` / `#173424`
- **Cream:** `#f7f4ec` / `#ece6d8`
- **Sage Green:** `#7a9b84`
- **Subtle Gold:** `#c6a564`

## Project Structure
```text
darshan-kannal-portfolio/
├── index.html              # Home / Overview
├── about.html              # About & Core Interests
├── resume.html             # Printable Resume (Print / Save as PDF)
├── education.html          # Academic Background
├── skills.html             # 8 Technical & Professional Skills with Filters
├── projects.html           # 7 Student Projects with Category Filters
├── journey.html            # Learning Journey Timeline
├── personal-details.html   # Personal Profile Sheet (with placeholders)
├── visitor-details.html    # Visitor Guestbook (localStorage + Clear Entries)
├── contact.html            # Contact Info & Demo Form
├── css/
│   ├── style.css           # Main responsive stylesheet
│   └── print.css           # Dedicated print stylesheet for resume.html
├── js/
│   └── main.js             # jQuery & JavaScript interactivity
└── README.md               # This guide
```

## How to Run
1. Extract the ZIP file to any folder on your computer.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. All 10 pages are linked locally via standard relative paths (`href="about.html"`, etc.) and work directly without a backend server.
4. *(Optional)* You can also serve the folder using VS Code **Live Server** or Python:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Key Features
- **10 Separate HTML Pages:** Every navigation link opens its own standalone HTML file.
- **Responsive Mobile Menu:** Hamburger toggle works smoothly on tablets and phones.
- **Unrestricted Vertical Scrolling:** No CSS or JavaScript locks, hijacks, or disables mouse-wheel, touchpad, keyboard, or touch scrolling.
- **Visitor Details (`localStorage`):**
  - Name, Email, and Message fields with validation.
  - Submitted entries render immediately below the form and persist across reloads.
  - Working **Clear Entries** button removes stored entries.
- **Resume Page:** Includes a **Print / Save as PDF** button backed by `css/print.css`.
- **Honest Placeholders:** No private contact details, grades, or dates were invented. Sample projects are clearly labeled.
