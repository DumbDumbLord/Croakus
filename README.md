# Croakus

## App Rationale and Features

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

### Break Page
- Break reminder with predefined break activities recommendation.

### Planner Page
- Planner page with calendar, task creation modal, start & end time picker, and per-day task list.
- Task sorting: daily tasks are sorted by start time in ascending order and then by task title in ascending order.
- Task persistence – stored locally with AsyncStorage, migrated to Firebase Firestore.

## TODO Items

### Break Page
- **Motion Sensor** 
– Detect user inactivity during focus time using motion sensor.
- **Geo Location**
– Give break activities suggestion based on user's current location.


## Current Challenges
