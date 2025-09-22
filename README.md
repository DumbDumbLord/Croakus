# Croakus

## App Rationale and Features

### Home Page
- Central hub featuring the frog mascot.  
- Overview of progress, rewards collected, and upcoming tasks.  
- Entry point to focus mode, planner, break activities, and music.

### Focus Page
- **Focus Timer** – Start, pause, or quit focus sessions with custom durations.  
- **Frog Companion** – The frog works alongside the user, reacting positively when they stay focused and becoming sad if distracted.  
- **Break Reminders** – Optional prompts to take short breaks during long sessions. 

### Music Page
- **Focus Sound** – Play background music to aid focus or relaxation.  
- **Sound Library** - Choose desired sound for focus from the library.  

### Break Page
- **Break Reminder**
– Motion detection prompts the user to take breaks if inactive.
- **Break Recommendation**
– Suggested break activities (walk, meal, stretch) with timers and checklists.

### Planner Page
- **Task Planner** 
– Create, edit, and delete tasks with start and end times.
- **Task Tracking**
– Mark tasks as done and view daily tasks in chronological order.
- **Cloud Sync**
– Task data is stored in Firebase Firestore, ensuring persistence across devices.

## Currently Functioning

### Home Page
- Basic navigation to all app features.  

### Focus Page
- Start, pause, and quit functionality for the timer.
- Frog (dummy mascot) reacts to user staying in or leaving focus mode. 

### Music Page
- Placeholder screen with sound player (library not yet implemented).  

### Break Page
- Break reminder with predefined break activities recommendation.

### Planner Page
- Planner page with calendar, task creation modal, start & end time picker, and per-day task list.
- Task sorting: daily tasks are sorted by start time in ascending order and then by task title in ascending order.
- Task persistence – stored locally with AsyncStorage, migrated to Firebase Firestore.

## TODO Items

### Home Page
- **Balanced Life Statistic**
– Show frog mascot with rewards collected and statistics, indicating balanced life.

### Focus Page
- **Focus Notification** 
– Prompt user to go back to focus when distracted.
- **App or Notification Blocking**
– Limit user access to distraction applications.
- **Reward System**
- Finalise end-of-timer celebration screen with frog + virtual gift confirmation.

### Music Page
- **Music Library**
– Design music library selection and integration with sessions.

### Break Page
- **Motion Sensor** 
– Detect user inactivity during focus time using motion sensor.
- **Geo Location**
– Give break activities suggestion based on user's current location.

### Planner Page
- **Task Completion State**
– Design and implement task completion state (greyed-out, auto-move to bottom).

### Settings Page
- Determine what users may want to customise about the app, and implement these as settings that can be changed

## Current Challenges
- Audio player retains its information when the sounds are being played in the background
- Difficult to keep the visual design perfectly consistent across pages
