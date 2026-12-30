# Daymark: Product Requirements Document

|                     |                                             |
| ------------------- | ------------------------------------------- |
| **Version**         | 1.0, approved                               |
| **Date**            | 22 December 2026                            |
| **Platforms**       | iOS and Android phones                      |
| **App name**        | Daymark                                     |
| **This phase ends** | With an approved PRD, Design.md and mockups |
| **Next document**   | [Design.md](Design.md), 1.0                 |

## 1. Summary

A personal todo app for phones. People capture tasks quickly, organise them into lists, attach photos and files, see what is due today or on a calendar, and get reminded on time. Everything is saved to an account and stays in sync across the person's devices. The app keeps working without a connection.

This phase produces documents and mockups only, not a working app. The design should also show every common mobile pattern in a place where it makes sense: tabs, stacked screens, modals, bottom sheets, dialogs, toasts, banners, notifications, and empty, loading and error states.

## 2. Goals

1. A new user can sign up and add their first task without help.
2. Adding a task takes one tap and a title. Everything else is optional.
3. Opening the app answers "what do I need to do today?" straight away.
4. A reminder arrives on time, even when the phone is offline.
5. Nobody loses a task because of a bad connection or an accidental tap.

When a choice is needed, showing every common mobile pattern clearly matters more than adding features. The design must still be realistic enough for a team to build.

### Not in version 1

- A guest mode: an account is required, because sync depends on it
- A recycle bin for deleted tasks: the 5-second Undo is enough for a personal app
- Google and Apple login (planned for a later phase)
- Voice input and location reminders
- Sharing lists, assigning tasks, comments and teams (planned for a later phase)
- Home screen widgets, watch, tablet, desktop and web versions
- Connecting to Google Calendar or Apple Calendar
- Payments, subscriptions and ads
- Languages other than English

## 3. Who it is for

| Person                        | Situation                              | What they need                                 |
| ----------------------------- | -------------------------------------- | ---------------------------------------------- |
| **Busy professional**         | Juggles work and home on one phone     | Separate lists, priorities, a clear today view |
| **Student**                   | Has deadlines weeks ahead              | Calendar view, subtasks, early reminders       |
| **Person building a routine** | Repeats the same tasks daily or weekly | Repeating tasks and dependable reminders       |

## 4. Navigation

A new user goes through onboarding, signs up by email and enters a code, which leads to Today. A returning user who is still logged in goes from the splash screen to Today.

```
Bottom tabs
├── Today ──────── Search · Notifications · Task details
├── Lists ──────── List details ── Task details ── Attachment viewer
├── Calendar ───── Task details
└── Settings ───── Profile ── Change password · Delete account
                   Notification settings · Help and about

Add button (+) on Today, Lists, List details and Calendar opens the Add task sheet
```

Rules:

- Each tab remembers where the user was. Tapping the active tab again returns to its first screen.
- The bottom tabs are hidden on login screens, Task details, Attachment viewer, Search, and screens opened from Settings.
- Android's back button closes an open sheet, or cancels a dialog that has a Cancel choice, then goes back one screen. On the first screen of another tab it returns to Today, and on Today it leaves the app.
- Tapping a notification opens the matching task. Back then goes to Today.

## 5. Screens

| ID  | Screen                | Purpose                                                                              |
| --- | --------------------- | ------------------------------------------------------------------------------------ |
| S01 | Splash                | Logo while the app checks for a logged-in user                                       |
| S02 | Onboarding            | Three swipeable pages with Skip; the last offers Sign up with email, and Log in      |
| S03 | Sign up               | Name, email and password; links to Terms and Privacy                                 |
| S04 | Log in                | Email and password; Forgot password                                                  |
| S05 | Forgot password       | Ask for a reset code by email                                                        |
| S06 | Enter code            | Six-digit code, used for new accounts and password resets                            |
| S07 | New password          | Set a password after a reset code                                                    |
| S08 | Today                 | Greeting, progress, Overdue, Today and Completed today sections                      |
| S09 | Lists                 | Built-in views (All, Upcoming, Completed) and the user's lists with open-task counts |
| S10 | List details          | Tasks in one list or built-in view, with sort and filter                             |
| S11 | Calendar              | Month grid that collapses to a week, with the selected day's tasks below             |
| S12 | Task details          | View and edit every field of a task and its attachments                              |
| S13 | Search                | Recent searches, results as you type                                                 |
| S14 | Notifications         | Past reminders, daily summaries and account alerts, with read and unread states      |
| S15 | Settings              | Profile, notifications, appearance, help, log out                                    |
| S16 | Profile               | Edit name, view email, open Change password and Delete account                       |
| S17 | Change password       | Current and new password                                                             |
| S18 | Notification settings | Switches for reminders and daily summary, summary time                               |
| S19 | Help and about        | Contact support, Terms, Privacy, app version                                         |
| S20 | Delete account        | Explains what is lost and confirms identity                                          |
| S22 | Attachment viewer     | Full-screen photo or file preview, with Share and Delete                             |

S21 (Your name) belonged to Google and Apple login and is not used in this version. The other IDs keep their numbers.

## 6. Popups, sheets and messages

Each type has one job, so the app stays predictable.

| Type             | Use it when                                                 | How it closes                                  |
| ---------------- | ----------------------------------------------------------- | ---------------------------------------------- |
| **Bottom sheet** | Making a quick choice or a short entry                      | Swipe down, tap outside, or finish             |
| **Full modal**   | Filling in a form that needs focus                          | Cancel or Save                                 |
| **Dialog**       | A decision is hard to undo, or the user cannot continue     | By choosing a button, never by tapping outside |
| **Toast**        | Confirming something that just happened, with Undo or Retry | By itself after 5 seconds, or by swipe         |
| **Banner**       | Something is still true, such as being offline              | When the situation ends                        |

With a screen reader on, a toast that has a button stays until the user dismisses it.

### Sheets and modals

| ID  | Name             | Type         | Content                                                                |
| --- | ---------------- | ------------ | ---------------------------------------------------------------------- |
| M01 | Add task         | Bottom sheet | Title with keyboard open, shortcuts for date, priority, list, reminder |
| M02 | Due date         | Bottom sheet | Today, Tomorrow, Next week, calendar, optional time, Remove            |
| M03 | Reminder         | Bottom sheet | Reminder choices (section 7.5)                                         |
| M04 | Repeat           | Bottom sheet | Never, Daily, Weekly with weekdays, Monthly, optional end date         |
| M05 | Priority         | Bottom sheet | None, Low, Medium, High                                                |
| M06 | Choose list      | Bottom sheet | All lists, plus New list                                               |
| M07 | New or edit list | Full modal   | Name, colour, icon                                                     |
| M08 | Sort and filter  | Bottom sheet | Sort order, priority filter, show completed, Reset                     |
| M09 | Appearance       | Bottom sheet | System, Light, Dark                                                    |
| M10 | Task menu        | Bottom sheet | Opened by long press: Edit, Change date, Move to list, Delete          |
| M11 | Add attachment   | Bottom sheet | Take photo, Choose photos, Choose files                                |

### Dialogs

| ID  | Name                  | Message and buttons                                                                                              |
| --- | --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| D01 | Discard changes       | Closing M01 or M07 with something typed: Keep editing / Discard                                                  |
| D02 | Delete list           | Names the list and its task count: Move tasks to Inbox / Delete list and tasks / Cancel                          |
| D03 | Delete repeating task | Skip this one / Delete all / Cancel                                                                              |
| D04 | Log out               | Log out / Cancel. If changes have not synced, it warns how many will be lost and offers Sync now                 |
| D05 | Allow notifications   | Explains why before the phone's own permission prompt: Continue / Not now                                        |
| D06 | Session expired       | Log in again. Unsynced changes are kept for the same account; using another account warns that they will be lost |
| D07 | Delete account        | Final confirmation: Delete account / Cancel                                                                      |
| D08 | Update required       | This version is no longer supported: Update                                                                      |
| D09 | Delete attachment     | It cannot be recovered: Delete / Cancel                                                                          |
| D10 | Camera access is off  | Explains how to allow it: Open settings / Not now                                                                |

### Toasts and banners

| ID  | Type   | Message                                                                       |
| --- | ------ | ----------------------------------------------------------------------------- |
| T01 | Toast  | Task completed · Undo                                                         |
| T02 | Toast  | Task deleted · Undo                                                           |
| T03 | Toast  | Task added · View (shown when the task is not on the current screen)          |
| T04 | Toast  | Something went wrong · Retry                                                  |
| B01 | Banner | You're offline. Changes will sync when you reconnect.                         |
| B02 | Banner | Some changes haven't synced · Retry                                           |
| B03 | Banner | Notifications are off, so reminders won't arrive · Open settings              |
| B04 | Banner | In-app reminder that slides down when a reminder is due while the app is open |

## 7. Features and requirements

A feature is complete when every statement under it is true.

### 7.1 Account

- Users sign up and log in with email and password, on both iOS and Android.
- Sign up needs a name, a valid email and a password of at least 8 characters. Errors appear under the field they belong to.
- Signing up with a registered email says so and offers Log in.
- A new account must enter a six-digit email code before using the app. Codes last 10 minutes, and Resend becomes available after 30 seconds.
- A failed login says "Email or password is incorrect" and never reveals which one is wrong.
- Forgot password shows the same message whether or not the email is registered.
- Changing or resetting a password logs out the user's other devices and sends an email alert.
- Users stay logged in until they log out, their session expires or their password changes.
- One account's tasks are never shown to another account on the same phone.
- Users can delete their account in the app. This permanently deletes their lists, tasks and files.

### 7.2 Tasks

| Field           | Rules                                                      |
| --------------- | ---------------------------------------------------------- |
| **Title**       | Required, 1 to 200 characters, blank spaces alone rejected |
| **Notes**       | Optional, up to 5,000 characters                           |
| **Due date**    | Optional date, with an optional time                       |
| **Priority**    | None (default), Low, Medium or High                        |
| **List**        | Exactly one; Inbox unless the user picks another           |
| **Reminder**    | Optional, one per task, needs a due date                   |
| **Repeat**      | Optional, needs a due date                                 |
| **Subtasks**    | Optional, up to 50, title only                             |
| **Attachments** | Optional, up to 10 photos or files                         |

- Tasks added from Today default to today's date, from Calendar to the selected day, and from List details to that list.
- Tapping the checkbox completes a task and shows T01. Undo restores it exactly as it was.
- Swiping a task right completes it and swiping left deletes it. Both actions are also available without swiping.
- Deleting a normal task happens at once and shows T02. After the toast closes, the task cannot be recovered.
- Changes on Task details save automatically. If the title is cleared, the previous title comes back.
- Removing a due date also removes the reminder and repeat, and the sheet says so first.
- A task due today with a time becomes overdue when that time passes. A task without a time becomes overdue the next day.

### 7.3 Subtasks and repeating tasks

- Subtasks can be added, renamed, reordered, completed and deleted on Task details. Task rows show progress such as "2 of 5".
- Finishing every subtask does not complete the task. Completing a task leaves its subtasks unchanged.
- Completing a repeating task creates the next one, using the first matching date that is after both today and the current due date. Missed dates are skipped, not piled up.
- The next one keeps the title, notes, priority, list, reminder and attachments. Its subtasks start unchecked.
- Undoing the completion also removes the next one.
- A monthly task on a date that a month lacks uses that month's last day, then returns to its original date.
- Editing a repeating task changes the current one and all later ones.
- The calendar shows only the current occurrence, marked with a repeat icon.

### 7.4 Lists, search, sort and filter

- Every account starts with an Inbox list that cannot be renamed or deleted.
- List names are 1 to 50 characters. Two lists cannot share a name.
- Lists have a colour and an icon, and can be reordered.
- Sort by due date (default), priority, date added or title. Tasks without a due date go last.
- Each list remembers its sort and filter. An active filter is clearly visible and easy to clear.
- Search covers titles, notes, subtasks and attachment names. It ignores upper and lower case, and works offline.
- Search results include completed tasks, shown after open ones.

### 7.5 Notifications

| Type              | Example                             | When                                                                   | Default   |
| ----------------- | ----------------------------------- | ---------------------------------------------------------------------- | --------- |
| **Task reminder** | "Send the invoice · due at 3:00 PM" | At the time chosen on the task                                         | On        |
| **Daily summary** | "5 tasks today, 1 overdue"          | Daily at a chosen time, 8:00 AM to start; not sent when nothing is due | Off       |
| **Account alert** | "Your password was changed"         | When it happens                                                        | Always on |

- For tasks with a time, reminder choices are: at that time, 10 minutes, 1 hour or 1 day before, or custom.
- For tasks without a time, the choices are 9:00 AM on the day, 9:00 AM the day before, or custom.
- A reminder in the past cannot be saved.
- The app asks for notification permission when the user first sets a reminder or turns on the daily summary, never at launch. D05 appears first.
- If permission is refused, the task still saves and B03 explains how to turn notifications on.
- Reminder notifications have two buttons: Mark done, and Snooze for 10 minutes.
- Completing or deleting a task cancels its reminder. Changing its due date moves the reminder with it, except a custom time, which stays as set.
- Reminders work offline. A change made on another device takes effect after this phone syncs, so an old reminder may still appear before then.
- The Notifications screen keeps 30 days of history, shows an unread count on the bell, and has Mark all as read.
- The lock screen shows task titles, following the phone's own privacy settings.

### 7.6 Calendar

- Days with open tasks show a dot. Today and the selected day look different from each other.
- Users can swipe between months or weeks, and a Today button returns to the current date.
- The first day of the week follows the phone's region setting.
- Tasks with times come first in time order, followed by tasks without times.

### 7.7 Sync and offline use

- Tasks can be viewed, added, edited, completed, deleted and searched offline.
- Signing up, logging in, password changes and account deletion need a connection, and the app says so.
- Changes appear on screen immediately and sync by themselves when the phone reconnects.
- If two devices change different fields of a task, both changes are kept. If they change the same field, the latest change wins.
- If one device deletes a task while another edits it, the task stays deleted.
- Pulling down on Today, Lists or List details syncs now.
- Attachments added offline show as "Waiting to upload" and finish when the phone reconnects.
- Attachments already opened on this phone can be viewed offline. Others say they need a connection.

### 7.8 Appearance

- System is the default theme and follows the phone. Choosing Light or Dark overrides it.
- Changes apply immediately, without a restart, on every screen, sheet and dialog.

### 7.9 Photo and file attachments

- Tasks can have attachments, added from the camera, the photo library or the phone's files.
- Accepted types are photos (JPEG, PNG, HEIC), PDF, plain text, and Word, Excel and PowerPoint files.
- Each attachment can be up to 25 MB, with up to 10 on a task. Anything larger or of another type is refused with a clear reason before it uploads.
- Uploads show progress and can be cancelled. A failed upload stays in place with Retry.
- The app asks for camera access only when the user chooses Take photo. If it is refused, D10 appears and the other choices still work.
- Photos open in the app and can be zoomed. Files the app cannot preview open in another app.
- Deleting an attachment asks first with D09.
- Attachments are private to the account that added them.

## 8. Screen states

Every screen that shows data needs these states in Design.md and the mockups.

| State           | Behaviour                                                                |
| --------------- | ------------------------------------------------------------------------ |
| **First load**  | Placeholder shapes in the layout of the real content, not a blank screen |
| **Empty**       | Short explanation and one clear action                                   |
| **Error**       | What happened in plain words, and Try again                              |
| **Offline**     | Saved content stays visible with B01                                     |
| **Button busy** | Shows progress and ignores further taps, so nothing is submitted twice   |

Empty states to write and draw:

| Where           | Message                            |
| --------------- | ---------------------------------- |
| Today, new user | Add your first task                |
| Today, all done | Everything is done for today       |
| List details    | No tasks in this list yet          |
| Filtered list   | No tasks match, with Clear filters |
| Calendar day    | Nothing planned for this day       |
| Search          | No results for the words typed     |
| Notifications   | No notifications yet               |

## 9. Main user journeys

The mockups must cover each journey from start to finish.

1. **First use:** Onboarding → Sign up → Enter code → empty Today → Add task → Today with one task.
2. **Reminder:** Task details → Reminder sheet → permission dialog → notification on the lock screen → Task details → Mark done → Undo toast.
3. **Organising:** Lists → New list → List details → Add task → Sort and filter.
4. **Repeating task:** Add task → Repeat sheet → complete it → next one appears → delete dialog.
5. **Planning ahead:** Calendar → pick a day → Add task → dot appears on that day.
6. **Losing connection:** Offline banner → add a task → reconnect → banner clears.
7. **Forgotten password:** Log in → Forgot password → Enter code → New password → Today.
8. **Leaving:** Settings → Profile → Delete account → final dialog → Onboarding.
9. **Attaching a photo:** Task details → Add attachment → camera permission → upload progress → Attachment viewer.

## 10. Quality requirements

- **Accessibility:** Meets WCAG 2.2 AA. Supports VoiceOver, TalkBack, larger system text up to 200% and reduced motion. Touch areas are at least 44 pt on iOS and 48 dp on Android. Colour is never the only signal, including for priority.
- **Speed (proposed):** Saved tasks appear within 2 seconds of opening the app on a mid-range phone. Taps respond within 100 ms.
- **Scale (proposed):** Lists scroll smoothly with 5,000 tasks in an account.
- **Security:** Data is encrypted in transit and on the server. Login details use the phone's secure storage. The server checks access on every request, so hiding a button is never the only protection. Task content and files never appear in logs or analytics.
- **Dates:** A task due at 9:00 AM stays 9:00 AM when the user travels. Dates and times follow the phone's 12-hour or 24-hour setting.
- **Screen sizes:** Phones from 360 points wide, in portrait.

## 11. Measuring success

These are proposed targets for a future release, not results.

| Measure                                             | Proposed target |
| --------------------------------------------------- | --------------- |
| New users who add a task in their first session     | 70%             |
| New users who return after 7 days                   | 30%             |
| Reminders delivered within 1 minute of the set time | 95%             |
| Sessions without a crash                            | 99.5%           |

## 12. Open questions

Each has a default, so work can continue without an answer.

| #   | Question                                       | Default used in this PRD                                                     |
| --- | ---------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Is the name Daymark free to use?               | Daymark is chosen, but app stores and trademarks have not been checked       |
| 2   | Are the attachment limits right?               | 25 MB each, 10 per task. Higher limits raise storage costs                   |
| 3   | Which cloud service stores the data and files? | Not decided. It does not affect the design, but it does affect running costs |

## 13. What comes next

1. **This PRD:** approved on 22 December 2026.
2. **Design.md:** approved on 22 December 2026. Colours for dark and light, type, spacing, icons, motion and every component in section 6, based on the Skylearn design system.
3. **Mockups:** made with Claude Design, approved on 22 December 2026.
   - All 21 screens, the sheets, dialogs and messages in section 6, and the states in section 8.
   - One shared design drawn on an iPhone, plus Android versions where the phones differ: back button, permission prompts, time picker and notifications.
   - The main journeys in section 9 are clickable. Everything else is a still image.
   - Every screen in light mode, which is the main look. These 8 also in dark mode: Log in, Today, Lists, List details, Calendar, Task details, Add task and Settings.
