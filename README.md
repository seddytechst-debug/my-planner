# Project Planner

A fast, no-install planner for projects, today, tomorrow, the week and the month. It is plain HTML, CSS and JavaScript with no build step, hosted free on GitHub Pages.

## Put it on your iPhone
1. Open the site in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open it from the new **Planner** icon. It runs full screen, like an app, and still opens when you're offline.

## What's in it
- **Today**: today's tasks and anything overdue, tomorrow's plan, three focus goals for the week, progress rings, and a 12-week momentum heatmap with your streak.
- **Motivation**: a quote in the header that changes every 18 seconds, or tap **New quote**.
- **Drag to move**: drag any task to Tomorrow, a week column or a calendar day. A bar of the next seven days appears at the bottom while you drag. On iPhone, press and hold a task first.
- **Repeating tasks**: every day, every weekday, every week on chosen days, every 2 weeks or every month, with an optional end date. Edit or delete one occurrence, or this and all later ones.
- **Keeps getting pushed back**: every time you move an unfinished task to a later day, it counts. After 3 moves the task is flagged on Today with three choices: do it today, give it a firm date, or delete it.
- **Weekly review**: the Review tab shows what you got done (and how that compares with the week before), what's left over (move it all to next week in one tap), each repeating task's week and streak, next week's three focus goals and a note. On Sunday, and on Monday if you missed it, Today reminds you to do it.
- **Week plan**: seven day columns with progress bars (a single list on a phone).
- **Projects**: 3D tilting cards showing progress, a due countdown and the next task.
- **Calendar**: a month view with colour-coded tasks. Tap a day to see and add to its agenda.
- **Quick add**: type `Call supplier tomorrow 3pm #Website !high` and it sets the date, time, project and priority. Add `every day`, `weekdays`, `every mon and thu`, `every 2 weeks` or `monthly` to make it repeat.

## Your data
Tasks are stored only in the browser on each device (localStorage). They are never uploaded, and they don't sync between your phone and your computer. Use **Download backup** and **Restore backup** to move them. Note that if you delete the home-screen icon on iPhone, its saved data is deleted with it, so back up first.

## Files
| File | Purpose |
| --- | --- |
| `index.html` | The whole app |
| `manifest.json`, `*.png` | Home-screen name and icons |
| `sw.js` | Lets it open offline |
