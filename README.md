# shadow-files
a detective web application where players step into the role of an investigator, read through crime scene reports, witness statements and evidence lockers, then solve each case.

## Collaborators
- Roua Dridi
- Hiba bhiri

## Features
- Solvable cases — answer the 3 questions correctly and solve the mystery
- Detective accounts — sign up, log in, and track your progress
- Personal stats — see how many cases you've solved and your investigator rank
- Global stats dashboard — number of cases, investigators and rates per case
- Leaderboard — top 3 detectives ranked by cases solved
- Dark-styled UI with rain animation, film-grain texture, and a red/cream detective palette

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: PHP (PDO + MySQL)
- Database: MySQL (via XAMPP)
- Local server: Apache (XAMPP)

## Project Structure
```
shadow-files/
├── page1.html / page1.css / page1.js       # Home page
├── page2.html / page2.css / page2.js       # Login
├── Inscription.html / .css / .js           # Sign up
├── page3.html / page3.css / page3.js       # Case selection + personal stats popup
├── page4.html / page4.css / page4.js       # Global stats dashboard
├── leaderboard.html / .css / .js           # Top detectives leaderboard
├── case1.html … case6.html                 # The 6 mystery cases
├── case1.js … case6.js                     # Per-case answer-checking logic
├── case.css                                # Shared styling for case pages
├── api/                                    # PHP backend
│   ├── db.php                              # MySQL connection (PDO)
│   ├── signup.php
│   ├── login.php
│   ├── caseSolved.php
│   ├── getInvestigator.php
│   ├── leaderboard.php
│   └── globalStats.php
└── schema.sql                               # MySQL database schema
```

## Setup (XAMPP)
1. Install XAMPP (https://www.apachefriends.org/) if you don't already have it.
2. Clone this repo directly into your `htdocs` folder:
   ```
   cd C:\xampp\htdocs
   git clone <your-repo-url> shadow-files
   ```
3. Start Apache and MySQL from the XAMPP Control Panel.
4. Create the database:
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Go to **Import**, select `schema.sql` from this project, and run it.
   - This creates the `shadow_files` database with the `Investigator`, `cases`, and `solved_cases` tables.
5. Check the DB credentials in `api/db.php` match your MySQL setup (defaults to XAMPP's default `root` user with no password).

6. Open the app in your browser — not by double-clicking the HTML files, but via Apache:
   ```
   http://localhost/shadow-files/page1.html
   ```
  
## Notes
- This project relies on PHP running through Apache, so it won't work with static file servers like VS Code's Live Server — the API calls will fail silently.
- All API calls use relative paths (`api/signup.php`, etc.), so the `api/` folder must live alongside the HTML/JS files.

## Project Context
- This is an academic project built as a part of web devolopement course and not in a professional context.
