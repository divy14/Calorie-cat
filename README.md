# Calorie Cat

A cute food and workout calorie tracker you can install on an iPhone home screen (PWA). It has no sign-in, and all data stays on the phone.

## Publish on GitHub Pages
1. Create a **public** repo named `calorie-cat` and upload every file in this folder, including the `` and `` folders.
2. Open the repo's **Settings → Pages**. Set **Source** to **Deploy from a branch** and **Branch** to `main` with the `/ (root)` folder, then **Save**.
3. After 1–2 minutes the app is live at `https://<username>.github.io/calorie-cat/`.

## Install on iPhone
Open the link in **Safari**, then tap **Share → Add to Home Screen → Add**. Do the setup inside the installed app, because data saved in a Safari tab stays in Safari.

## How it works
- The day and the calorie bar reset at **3 am**. The bar shows food eaten minus calories burnt, with a limit of the goal + 50 kcal.
- A **protein bar** sits under the calorie bar. Protein is counted automatically from every food (each library item has protein per 100 g). Foods added with "Add your own" take their protein (optional) from the same form as the calories. The **Protein shake** item lets you enter the powder's protein in grams, pick water or a milk, choose a size and add extras.
- Weight, calorie goal and protein goal are asked once a month. Tap the goal on the home screen to change them any time.
- Calories burnt by walking and running use the ACSM treadmill equations (speed + incline). Other cardio uses MET values. Strength exercises combine time, MET and the work done lifting the weight. All results are estimates.
- **Excel** creates `calorie-log-YYYY-MM-DD.xlsx` with two sheets: Food (with calories and protein) and Workout. It also works as a backup.

## Workout plan
The **Workout plan** menu reads the `Gym` tab of her Google Sheet (see `plan.js` for the link) every time the app opens online, with a built-in copy for offline use. Each day lists the sheet's exercises with editable weight, sets and reps. Ticking one logs it to today's workout log with calories burnt, and unticking removes it. Edit the sheet to change the plan or add reel links: keep each day's block titled with the weekday (e.g. `Friday: Legs`) and the columns as Exercise / Sets × Reps / Link.

## Updating
Edit the files and push. The app picks up changes the next time it's opened with internet, and fully applies them on the open after that.

## Files
`index.html` (layout + styles) · `app.js` (logic) · `data.js` (food + workout library; add rows here) · `sw.js` (offline) · `manifest.json` · `xlsx.mini.min.js` (SheetJS, Apache-2.0) · `` (Fredoka + Nunito, OFL) · ``
