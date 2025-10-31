# Croakus User Guide

Welcome to **Croakus** — a friendly frog that helps you plan tasks, focus, and take healthy breaks. This guide walks you through the minimum value path to get productive in minutes.

> Work Flow: **Create a task → Start a focus session → Take a break → Finish a focus session → Earn coins → Spend in shop**

---

## 1) Install & Launch (first time)

1. Install the app following the main README (`npx expo start`).
2. Open on Android/iOS simulator or Web.
3. When prompted, allow location and notification (Break and Focus page needs this).

---

## 2) Home — overview & statistics

1. Open the app to the Home page to see a quick summary of your progress:
   - Focused hours — cumulative focused time displayed as minutes.
   - Tasks done — number of tasks completed and number of task for the current day shown as a progress bar.
2. Frog avatar customised from the Shop Page is reflected on the Home Page.

> _Screenshots:_
>
> ![home-stats](images/home-page.png)

---

## 3) Plan — add today’s tasks

1. Tap Plan from Home (or the top header).
2. Pick a date in the calendar.
3. Press Add Task to open the modal.
4. Enter a title, choose Start and End times, then Save.
5. Tasks are stored in the cloud (Firestore) and appear in the day list.

> _Screenshots:_
>
> ![Plan Calendar](images/plan-calendar.jpg)
> ![Add Task Modal](images/plan-add-modal.jpg)
> ![Plan List](images/plan-list.jpg)

**Tips**
- Edit a task by tapping it in the list.
- Mark Done by checking the box to complete it and earn 2 coins.

---

## 4) Focus — stay on track (earn coins)

1. Go to Focus.
2. Choose a session length and press Start.
3. Keep the app in focus; periodic break reminders appear for long sessions.
4. When you focus for 2 minutes, you earn 5 coins automatically.
5. If you leave the app to open another app in between focus session, you will receive a notification to prompt you to go back in focus.

> _Screenshots:_
> 
> ![Focus-timer](images/focus-timer.jpg)
> ![Focusing](images/focusing.jpg)
> ![Focus-reward-modal](images/focus-reward-modal.jpg)

**Notes**
- Coins are saved to your demo profile `DEV` in Firestore.
- If you leave earlier than 2 minutes, you may earn no coins.

---

## 5) Break — quick recovery

1. Open Break (or automatically every 30 minutes from Focus page) for curated options:
   - Walk — shows a route from your current location.
   - Music — calming sound suggestions (player scaffolded).
   - Cafés — nearby café recommendations with distance/ratings.
2. If using maps, ensure your Google Maps API key is valid.

> _Screenshots:_
> 
> ![break-options](images/break-options.jpg)
> ![break-map-route](images/break-map-route.jpg)
> ![break-cafes](images/break-cafes.jpg)

--- 

## 6) Music — calming audio (in Break)

1. In Home Page or Break Page tap Music to browse prelisted sounds.
2. Select a track and to start audio playback.
3. Use on-screen controls: Play / Pause, Skip / Previous.

> _Screenshots:_
>
> ![music-player](images/music-player.png)

---

## 7) Shop — treat your frog

1. Open Shop.
2. Browse hats, shoes, and accessories.
3. Tap **Buy** to purchase an item.
    - If you have enough coins, the item is added to your inventory and your balance decreases.
    - If not, an alert will appear saying “Insufficient balance”.
4. Tap **Equipped** again to **unequip** (remove) it.

> _Screenshots:_
>
> ![shop-list](images/shop-list.jpg)  
> ![shop-buy](images/shop-buy.jpg)  
> ![shop-equip](images/shop-equip.jpg)  
> ![shop-equipped](images/shop-equipped.jpg)

---

## 8) FAQ

- **Why don’t I see my coins?**  
  Make sure you completed a focus session; the header shows your balance via a realtime Firestore listener. Check connectivity.

- **My map is blank or routing fails**  
  Verify your Maps/Directions/Places APIs are enabled and your key is set in the app.

- **Where are my tasks saved?**  
  In Firestore under the `tasks` collection. Each task has `title`, `date`, `startTime`, `endTime`, `done`.