---
wave: 1
name: Daymark
lang: en
viewports: [360, 390]
access: signed-in
element-access: everyone
icons: inline
content:
  copy: final
  source: code
analytics:
  controls: none
  page-views: none
flags: none
responsive: stack
forms:
  validate-on: blur
  dirty-guard: on
data:
  empty: hide
  overflow: clamp:2
images:
  fit: cover
links:
  external: _blank
overlays:
  modal: close-button escape
  toast: auto:5
---

# Daymark design

## Product

Daymark is a personal todo app for iOS and Android phones. People capture tasks quickly, organise them into lists, attach photos and files, see what is due today or on a calendar, and get reminded on time. Tasks are saved to an account, sync across devices and keep working offline.

It is for busy professionals, students and people building a routine. Opening the app must answer "what do I need to do today?" straight away.

Version 1 is phones only, portrait only and English only. There is no tablet, desktop or web version, no guest mode, no sharing, and no Google or Apple login.

## Voice and copy

- Use plain, short sentences. Buttons start with a verb: "Add task", "Delete list".
- Say what happened and what to do next: "Couldn't upload the photo. Check your connection and try again."
- Do not blame the user, make jokes in errors or talk down to them.
- Be specific instead of cheering: "4 to go", not "Great job!"
- Empty screens invite the next step: "Nothing planned for this day. Add a task to get started."

## Visual language

The app feels friendly, clear and encouraging, like a tidy desk on a good morning. It is warm without being childish. Light is the main look; dark is a full second theme based on deep navy. The theme follows the phone unless the user chooses Light or Dark.

### Colour

Always use the token name, never the raw value. Each token has one job in both themes.

#### Surfaces and text

| Token            | Light            | Dark             | Used for                                                            |
| ---------------- | ---------------- | ---------------- | ------------------------------------------------------------------- |
| `background`     | `#FFFFFF`        | `#0F172A`        | Screen background                                                   |
| `surface`        | `#F8FAFC`        | `#1E293B`        | Cards, task blocks, tab bar, input fields                           |
| `surfaceRaised`  | `#FFFFFF`        | `#273449`        | Sheets, dialogs, toasts                                             |
| `surfacePressed` | `#F1F5F9`        | `#2B394F`        | Pressed rows, loading shapes on screens                             |
| `border`         | `#E2E8F0`        | `#334155`        | Card outlines, dividers, loading shapes on sheets (decorative only) |
| `borderStrong`   | `#64748B`        | `#8494AB`        | Input outlines, empty checkboxes, switches that are off             |
| `textPrimary`    | `#0F172A`        | `#F8FAFC`        | Titles and body text                                                |
| `textSecondary`  | `#475569`        | `#B0BCCD`        | Labels, hints, completed tasks                                      |
| `textFaint`      | `#64748B`        | `#90A0B5`        | Days of another month in a calendar, nothing else                   |
| `scrim`          | `#0F172A` at 40% | `#000000` at 60% | Behind sheets and dialogs                                           |

#### Meaning

| Token               | Light     | Dark      | Used for                                            |
| ------------------- | --------- | --------- | --------------------------------------------------- |
| `accent`            | `#1D4ED8` | `#60A5FA` | Main buttons, links, selected items, focus          |
| `accentPressed`     | `#1A46C2` | `#5694E1` | Filled `accent` buttons while pressed               |
| `onAccent`          | `#FFFFFF` | `#0F172A` | Text and icons on `accent`                          |
| `accentSoft`        | `#DBEAFE` | `#1E3A5F` | Progress card, selected chips, unread notifications |
| `accentSoftPressed` | `#CCDAEC` | `#1C3658` | Selected chips while pressed                        |
| `progress`          | `#16A34A` | `#4ADE80` | Filled part of a progress bar only, never text      |
| `progressTrack`     | `#FFFFFF` | `#0F172A` | Empty part of a progress bar                        |
| `success`           | `#15803D` | `#4ADE80` | Completed checkbox, synced, low priority            |
| `onSuccess`         | `#FFFFFF` | `#0F172A` | Tick on `success`                                   |
| `warning`           | `#A8480A` | `#FDBA74` | Offline, waiting to upload, medium priority         |
| `warningSoft`       | `#FFEDD5` | `#45301C` | Offline banner background                           |
| `danger`            | `#B42318` | `#FCA5A5` | Delete buttons, overdue, errors, high priority      |
| `dangerPressed`     | `#A22016` | `#E39494` | Filled `danger` buttons while pressed               |
| `onDanger`          | `#FFFFFF` | `#0F172A` | Text and icons on `danger`                          |
| `dangerSoft`        | `#FEE2E2` | `#4A2328` | Error banner background                             |

#### List colours

The user picks one for each list. Red is left out because it always means danger or overdue. A list colour always appears with the list's icon and name.

| Name           | Light     | Dark      |
| -------------- | --------- | --------- |
| Blue (default) | `#1D4ED8` | `#60A5FA` |
| Purple         | `#7E22CE` | `#C792FC` |
| Pink           | `#BE185D` | `#F584C0` |
| Orange         | `#A8480A` | `#FDBA74` |
| Teal           | `#0F766E` | `#2DD4BF` |
| Cyan           | `#0E7490` | `#22D3EE` |
| Green          | `#15803D` | `#4ADE80` |
| Grey           | `#475569` | `#B0BCCD` |

Text reaches at least 4.5:1 and control outlines and progress bars at least 3:1, in both themes.

### Typography

**Nunito** is used for titles and headings. Its rounded letters give the app its warmth. **Atkinson Hyperlegible** is used for everything else, because it was designed to be easy to read and keeps letters and numbers such as 0 and O clearly different.

| Style         | Font                          | Size / line height | Used for                               |
| ------------- | ----------------------------- | ------------------ | -------------------------------------- |
| `metric`      | Nunito ExtraBold              | 24 / 32            | "2 of 6 done" on Today, six-digit code |
| `title`       | Nunito ExtraBold              | 26 / 32            | Screen titles                          |
| `heading`     | Nunito ExtraBold              | 18 / 24            | Sheet, dialog and section titles       |
| `body`        | Atkinson Hyperlegible Regular | 16 / 22            | Task titles, notes, inputs             |
| `bodyStrong`  | Atkinson Hyperlegible Bold    | 16 / 22            | Buttons, selected rows                 |
| `label`       | Atkinson Hyperlegible Regular | 14 / 18            | Dates, counts, details, hints, errors  |
| `labelStrong` | Atkinson Hyperlegible Bold    | 14 / 18            | Small buttons, chosen colour name      |
| `caption`     | Atkinson Hyperlegible Bold    | 12 / 16            | Tab names, badges                      |

- Text grows with the phone's text size setting, up to 200%. Rows grow taller instead of cutting text off.
- Task titles wrap to two lines in lists, then end with "…". Task details always shows the full title.
- Use sentence case everywhere. Do not use all capitals.

### Spacing, shape and depth

**Spacing** uses these steps: `4`, `8`, `12`, `16`, `24`, `32`, `48`.

| Rule                             | Value                       |
| -------------------------------- | --------------------------- |
| Space at the sides of the screen | 16                          |
| Space between sections           | 16                          |
| Padding inside large cards       | 20                          |
| Padding inside task rows         | 16 sideways, 12 up and down |
| Smallest touch area              | 48 × 48 on both platforms   |

| Corner radius | Value       | Used for                                             |
| ------------- | ----------- | ---------------------------------------------------- |
| `small`       | 8           | Attachment thumbnails, square checkboxes             |
| `medium`      | 12          | Inputs, calendar days                                |
| `large`       | 16          | Toasts, banners                                      |
| `button`      | 16          | Large buttons                                        |
| `buttonSmall` | 12          | Small buttons                                        |
| `card`        | 20          | Cards and task blocks                                |
| `sheet`       | 28          | Dialogs, the top of sheets                           |
| `full`        | Fully round | Task checkboxes, chips, badges, switches, add button |

**Depth** comes from a 1 px `border` and soft surfaces. Only things that float over content have a soft shadow: the add button, toasts, sheets, dialogs and the in-app reminder.

**Layers**, bottom to top: screen, tab bar, add button, banner, sheet, dialog, toast, in-app reminder.

### Icons and images

- One outline icon set, 24 × 24 with a 2 px line and rounded ends. Icons are never mixed from different sets.
- The selected tab uses a slightly heavier line as well as `accent`.
- Icons without visible text always have a name for screen readers.
- Onboarding and empty states use simple, rounded drawings of everyday objects in `accentSoft` and `accent`, with small touches of `progress`. No characters, mascots or emoji.
- **Logo:** a rising sun with a tick inside it, above a horizon line, in `onAccent` on a rounded `accent` square. The corners are a quarter of its width. On Splash it is 96 wide with "Daymark" in `title` below.

### Motion

Motion is gentle and explains what changed. It never makes the user wait.

| Movement                 | Time             | Style                                                     |
| ------------------------ | ---------------- | --------------------------------------------------------- |
| Press and colour change  | 100 ms           | Ease out                                                  |
| Checkbox tick            | 240 ms           | Small, soft bounce, with a light vibration                |
| Liquid movement          | 520 ms           | Ease in: switch, segmented control, page dots, chosen day |
| Line below a header      | 100 ms           | Fade                                                      |
| Header shrinks           | With the finger  | Follows the scroll, without its own time                  |
| Header hides, comes back | 200 ms           | Slide, ease out                                           |
| New month or week        | 250 ms           | Slides in beside the old one, ease out                    |
| Month to week            | 200 ms           | The other rows close, ease out                            |
| Tab change               | 250 ms           | Soft shift: the pages fade and move 24 to the side        |
| Swiped row slides back   | 200 ms           | Ease out                                                  |
| Rows close or open a gap | 200 ms           | Ease out                                                  |
| Reordered rows swap      | 200 ms           | Ease out                                                  |
| Progress bar fills       | 480 ms           | Ease out                                                  |
| Toast and banner         | 200 ms           | Slide and fade                                            |
| Sheet and dialog open    | 300 ms           | Ease out; closing takes 200 ms                            |
| Screen change            | Platform default | iOS and Android each keep their own                       |

A completed task stays in place for 600 ms before it moves to Completed, so an accidental tap is easy to notice. With reduced motion on, slides become simple fades and the bounce is removed.

#### Liquid movement

One mark that moves between places flows there like water. It is the same movement everywhere: 520 ms, ease in. It starts slowly and arrives fast.

| Where                 | What flows                    |
| --------------------- | ----------------------------- |
| **Switch**            | The knob                      |
| **Segmented control** | The highlight behind the name |
| **Page dots**         | The bar                       |
| **Calendar**          | The box behind the chosen day |

- **The steps:** the mark becomes round and stretches. A part stays behind on a thread that gets thinner, catches up and joins. After a small wobble the mark has its own shape again. On a long way the thread breaks.
- **The size follows the mark.** A small knob makes small water, so the steps look the same.
- **The result does not wait.** The setting, view or day changes at once.
- **A tap on the way** turns it round from where it is. Nothing waits in a queue.
- **With reduced motion** the mark changes place at once.
- **Not for** marks that only appear or change colour, such as ticks, chips and tabs, or for whole pages, rows and sheets.
- **For developers:** build it once and share it. The mark travels with `cubic-bezier(0.42, 0, 1, 1)` in the first 68% of the time, and the part left behind follows with the same curve from 24% to 84%. The rest of the time is for settling. React Native's own animations cannot draw this shape. It needs a drawing library, such as React Native Skia, and a test on a slower Android phone first.

### Do and don't

| Do                                                      | Don't                                            |
| ------------------------------------------------------- | ------------------------------------------------ |
| Use blue for things the user can act on                 | Use blue as decoration                           |
| Use green for progress and done                         | Use green for ordinary buttons                   |
| Pair every colour with an icon, word or shape           | Rely on red or green alone                       |
| Group a section's tasks in one block with divider lines | Put cards inside cards                           |
| Keep praise short and factual                           | Add confetti, stars, streaks or mascots          |
| Use the darker shades listed here for text              | Use pale sky, coral or light grey for small text |

## Layout and breakpoints

- Phone widths only: 360 is the narrowest supported and 390 is the width the mockups are drawn at. Layouts are fluid between them, with one column and no desktop layout.
- Sizes are in points (iOS) and dp (Android), equal to CSS px in the HTML screens.
- Four bottom tabs: Today, Lists, Calendar, Settings. They are hidden on login screens, Task details, Attachment viewer, Search, and screens opened from Settings.
- The add button floats above the tab bar on Today, Lists, List details and Calendar.
- Nothing scrolls sideways except rows that can be swiped, and the calendar's months and weeks.

One layout is shared by both platforms. Only these differ:

Both platforms share the same layout, colours and components. Only these differ:

|                                        | iOS                                     | Android                               |
| -------------------------------------- | --------------------------------------- | ------------------------------------- |
| **Going back**                         | Back arrow and swipe from the left edge | Back arrow and the system back action |
| **Header title**                       | Centred                                 | Left, beside Back                     |
| **Time picker**                        | iOS wheel                               | Android clock                         |
| **Permission prompt and notification** | iOS style                               | Android style                         |
| **System buttons**                     | None                                    | Back, home and recent, 48 high        |
| **Press feedback**                     | Colour change                           | Ripple                                |

## Components

| Group                  | Components                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| Headers and navigation | MainHeader, InnerHeader, FormHeader, AccountHeader, NotificationBell, TabBar, AddButton, PageDots |
| Buttons                | Button (sizes and types), IconButton                                                              |
| Inputs                 | TextField, SearchField, CodeField, SelectField                                                    |
| Choices                | TaskCheckbox, Checkbox, CheckboxGroup, ChoiceList, SwitchRow, Chip, ChipGroup, SegmentedControl   |
| Tasks                  | TaskRow, TaskSection, ProgressCard                                                                |
| Cards and rows         | RowCard, ListRow, ProfileRow, AddRow                                                              |
| Dates                  | Calendar, TimePicker, WeekdayPicker, DueDateSheet, ReminderSheet, RepeatSheet                     |
| Sheets and dialogs     | Bottom sheet, full modal, dialog                                                                  |
| Messages               | Toast, banner, in-app reminder, notification row                                                  |
| Attachments            | Attachment row, attachment viewer                                                                 |
| Screen states          | Loading shapes, empty state, error state                                                          |

The last four groups have rules, but their full list of states and their final component names are not approved yet.

## Interaction and states

Every interactive component has these states. Only exceptions are listed below.

| State        | Appearance                                                                                                             |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Pressed**  | Background moves to `surfacePressed`. Filled buttons use `accentPressed` or `dangerPressed`, 10% darker. Within 100 ms |
| **Focused**  | 2 px `accent` outline with a 2 px gap, for keyboards and switch control                                                |
| **Disabled** | 40% opacity, no response to taps, announced as unavailable                                                             |
| **Busy**     | Spinner replaces the label, width does not change, further taps ignored                                                |

Each component also gets a **contract**: what a screen passes in, and what the component decides by itself. The screen says what the component is; the component decides how it looks. No component accepts a colour, corner size or style from outside.

- **First load:** placeholder shapes in the layout of the real content, shown only after 300 ms.
- **Empty:** a drawing, a heading, one sentence and one button.
- **Error:** the same layout, saying what happened in plain words, with Try again.
- **Offline:** saved content stays visible with a banner. Signing up, logging in, password changes and account deletion need a connection and say so.
- **Bottom sheet:** for a quick choice. Closes by swiping down, tapping outside or finishing.
- **Full modal:** for a form. Closes with Cancel or Save.
- **Dialog:** for a decision that is hard to undo. Closes only by choosing a button, never by tapping outside. The dangerous button says exactly what happens.
- **Toast:** closes after 5 seconds or by swipe. One at a time. With a screen reader on, a toast with a button stays until dismissed.
- **Banner:** stays until the situation ends.
- Every swipe or long-press action is also available without the gesture.

## Forms

- Labels are always visible above the field. Fields are required unless the label says "(optional)".
- An error appears when the user leaves the field or taps the main button, never while they type for the first time. An empty field shows an error only after the main button is tapped.
- The exception is text that is too long: that error shows while typing, and the main button is disabled until it fits. Text is never cut off without a word.
- An error goes away as soon as the text changes. With several errors, the first field gets focus.
- Errors sit under their field and say what to do, such as "Use at least 8 characters".
- A failed login shows one message for both fields and never says which is wrong.
- While a form is being sent, its fields cannot be edited and the button shows busy.
- Closing Add task, New list or Edit list with something typed asks first: Keep editing or Discard. Task details saves automatically and has no such warning.
- A few choices are chips or sheet rows. Choosing from a longer list opens a bottom sheet, with search above 10 choices.
- In a full modal, Save is disabled until the form is valid. On code screens, Continue is disabled until all six digits are entered.

## Accessibility

- Meets WCAG 2.2 AA and supports VoiceOver, TalkBack and switch control.
- Text grows up to 200%. Rows grow taller instead of cutting text off.
- Touch areas are at least 48 x 48 on both platforms.
- Colour is never the only signal, including for priority.
- Icons without visible text have a name for screen readers.
- With reduced motion on, slides become fades, and bounces and liquid movement are removed.

## Content and data

- Screens need a logged-in user, except Splash, Onboarding, Sign up, Log in, Forgot password, Enter code and New password, which are public. There are no roles.
- Sample content stays the same on every screen: the user is Sara and the date is Tuesday, 22 December. Lists are Inbox, Work, Home and Personal.
- An optional value that is missing is hidden, not shown as a dash.
- Task titles wrap to two lines in lists, then end with "...". Task details shows the full title.
- Dates and times follow the phone's 12-hour or 24-hour setting, and the week starts on the phone's regional first day.
- Terms, Privacy and support links open outside the app.

## Analytics

Nothing is tracked in version 1 designs. Task content and files must never appear in logs or analytics.
