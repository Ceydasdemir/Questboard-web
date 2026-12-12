# Quest Board (Web)

A task board that looks like an RPG quest board. Post quests, start and finish them, and watch your heroes earn XP and level up. Built with React, Vite and Tailwind CSS. All data is saved in the browser's LocalStorage, so there is no backend to run.

This is the front end for the [Quest Board API](https://github.com/Ceydasdemir/Questboard).

## Features

- **Add** a quest with a title, description, difficulty and hero name (with form validation)
- **List** quests and filter them by status
- **Update** a quest: edit its details, or move it from To do to In progress to Completed
- **Delete** a quest (asks "Sure?" first)
- Hero leaderboard: completed quests give XP (Easy 10, Normal 25, Hard 50) and every 100 XP is a level
- Data stays after you refresh the page
- Cozy pixel farm look: wooden sign, parchment notes, star ratings for difficulty (an original design inspired by farming sims)

## Setup

You need Node.js 18 or newer.

```bash
git clone https://github.com/Ceydasdemir/questboard-web.git
cd questboard-web
npm install
npm run dev
```

Open the address that Vite prints (usually `http://localhost:5173`).

To build for production, run `npm run build`. The result is in the `dist/` folder.

## Project structure

```
src/
  components/   QuestForm, QuestCard, HeroBoard
  pages/        QuestBoardPage (puts the components together)
  interfaces/   quest.js (Quest type, priorities, statuses)
  hooks/        useLocalStorage.js
  App.jsx       page layout
  main.jsx      entry point
screenshots/    app screenshots
netlify.toml    Netlify build settings
```

## Deploy to Netlify

1. Push the project to GitHub.
2. On netlify.com choose **Add new site > Import an existing project** and pick the repo.
3. Netlify reads `netlify.toml` (build command `npm run build`, publish folder `dist`), so just press **Deploy**.

Live site: _add your Netlify link here_

## Screenshots

The board when it is empty, after adding quests, and after completing one:

![Empty board](screenshots/01-empty-board.png)
![Quests added](screenshots/02-quests-added.png)
![Quest completed](screenshots/03-quest-completed.png)

Running the project locally with `npm run dev`:

![npm run dev](screenshots/04-npm-run-dev.png)
