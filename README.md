# Study Buddy

Find study partners who take your course and are free when you are. The app runs in the browser, with no libraries and nothing to install.

![The Study Buddy home page](docs/home.png)

| Matches | Groups |
| --- | --- |
| ![Matches with scores and reasons](docs/matches.png) | ![Study groups](docs/groups.png) |

**This is a demo.** The students are invented, chat replies are automatic, and everything you type stays in your browser. Connecting real people would need a server and accounts.

## Features

- Matches ranked by a score, with the reasons shown
- Study groups you can join, leave or create, with a limit on places
- A separate, saved chat for each study partner
- Works with a keyboard and on phones

## How matching works

| In common | Points |
| --- | --- |
| Course | 50 |
| At least one free time | 30 |
| Education level | 10 |
| Learning style | 10 |

People with fewer than 30 points are not shown.

## Run it

Open `index.html` in a browser.

## Test it

```bash
npm test
```

```bash
python -m unittest discover tests
```

The first needs [Node.js](https://nodejs.org) 20 or newer, the second Python 3.9 or newer. Neither needs any packages.

## How it is built

| File | Job |
| --- | --- |
| `studybuddy.js` | Matching, groups and checks on saved data |
| `script.js` | The code for the pages |
| `stylesheet.css` | The style for every page |
| `tests/` | Tests for the JavaScript and the Python |

## Also in this repository

- **`student_management_system.py`** covers the same idea in Python: students, groups, recommendations, JSON storage and CSV export. Run `python student_management_system.py` for a demo.
- **`database_demo.sql`** is a MySQL 8 schema with sample data and ten queries.

## Author

Simbil Nessek, Ottawa. [GitHub](https://github.com/Nessek29) · [LinkedIn](https://www.linkedin.com/in/simbil-nessek-7916a1285/)
