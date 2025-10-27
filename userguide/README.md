# Croakus User Guide

Welcome to **Croakus** — a friendly frog that helps you plan tasks, focus, and take healthy breaks. This guide walks you through the minimum value path to get productive in minutes.

> Work Flow: **Create a task → Start a focus session → Take a break → Earn coins → Spend in shop**

---

## 1) Install & Launch (first time)

1. Install the app following the main README (`npx expo start`).
2. Open on Android/iOS simulator or Web.
3. When prompted, allow location (Break page needs this).

---

## 2) Plan — add today’s tasks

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

## 3) Focus — stay on track (earn coins)

1. Go to Focus.
2. Choose a session length and press Start.
3. Keep the app in focus; periodic break reminders appear for long sessions.
4. When you focus for 2 minutes, you earn 5 coins automatically.

> _Screenshots:_
> 
> ![Focus-timer](images/focus-timer.jpg)
> ![Focusing](images/focusing.jpg)
> ![Focus-reward-modal](images/focus-reward-modal.jpg)

**Notes**
- Coins are saved to your demo profile `DEV` in Firestore.
- If you leave earlier than 2 minutes, you may earn no coins.

---

## 4) Break — quick recovery

1. Open Break for curated options:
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

## 5) Shop — treat your frog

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

## 6) FAQ

- **Why don’t I see my coins?**  
  Make sure you completed a focus session; the header shows your balance via a realtime Firestore listener. Check connectivity.

- **My map is blank or routing fails**  
  Verify your Maps/Directions/Places APIs are enabled and your key is set in the app.

- **Where are my tasks saved?**  
  In Firestore under the `tasks` collection. Each task has `title`, `date`, `startTime`, `endTime`, `done`.

---

## 7) Report a Problem

When reporting, include:
- What you tried, what you expected, what happened
- Platform (Android/iOS/Web), OS version, and a screenshot
- Relevant logs from the Metro console

---

Happy focusing!
