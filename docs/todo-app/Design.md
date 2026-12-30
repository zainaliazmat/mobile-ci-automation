# Daymark: Design System

|               |                                                                                    |
| ------------- | ---------------------------------------------------------------------------------- |
| **Version**   | 1.1, draft: every state of each component is being added, one component at a time  |
| **Date**      | 22 December 2026                                                                   |
| **Based on**  | The Skylearn DESIGN.md, adapted from a kids' learning app to a todo app for adults |
| **Used with** | [PRD.md](PRD.md). IDs such as S08 and M01 refer to it                              |

## 1. Look and feel

The app should feel **friendly, clear and encouraging**, like a tidy desk on a good morning. It is warm without being childish.

- Bright, open surfaces and rounded cards make a full day look manageable.
- Blue means "you can act on this" or "this is selected". Green means progress and done.
- Progress is noticed quietly. There are no stars, streaks, mascots or confetti.
- Light is the main look. Dark is a full second theme based on deep navy.

## 2. Colour

Always use the token name, never the raw value. Each token has one job in both themes.

### Surfaces and text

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

### Meaning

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

### List colours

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

### Contrast

Text reaches at least 4.5:1, and control outlines and progress bars at least 3:1, in both themes. The main pairs, calculated from the values above, are:

| Pair                            | Light  | Dark   |
| ------------------------------- | ------ | ------ |
| `textPrimary` on `surface`      | 17.1:1 | 14.0:1 |
| `textSecondary` on `surface`    | 7.2:1  | 7.6:1  |
| `textFaint` on `background`     | 4.8:1  | 6.7:1  |
| `textFaint` on `surfaceRaised`  | 4.8:1  | 4.7:1  |
| `accent` on `surface`           | 6.4:1  | 5.8:1  |
| `onAccent` on `accent`          | 6.7:1  | 7.0:1  |
| `onAccent` on `accentPressed`   | 7.8:1  | 5.7:1  |
| `onDanger` on `dangerPressed`   | 7.6:1  | 7.6:1  |
| `accent` on `surfacePressed`    | 6.1:1  | 4.6:1  |
| `accent` on `accentSoft`        | 5.5:1  | 4.5:1  |
| `accent` on `accentSoftPressed` | 4.7:1  | 4.8:1  |
| `danger` on `surface`           | 6.3:1  | 7.7:1  |
| `warning` on `warningSoft`      | 5.1:1  | 7.4:1  |
| `success` on `surface`          | 4.8:1  | 8.4:1  |
| `borderStrong` on `surface`     | 4.6:1  | 4.7:1  |
| `progress` on `progressTrack`   | 3.3:1  | 10.3:1 |

## 3. Typography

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

## 4. Spacing, shape and depth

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

## 5. Icons and images

- One outline icon set, 24 × 24 with a 2 px line and rounded ends. Icons are never mixed from different sets.
- The selected tab uses a slightly heavier line as well as `accent`.
- Icons without visible text always have a name for screen readers.
- Onboarding and empty states use simple, rounded drawings of everyday objects in `accentSoft` and `accent`, with small touches of `progress`. No characters, mascots or emoji.
- **Logo:** a rising sun with a tick inside it, above a horizon line, in `onAccent` on a rounded `accent` square. The corners are a quarter of its width. On Splash it is 96 wide with "Daymark" in `title` below.

## 6. Components

Every interactive component has these states. Only exceptions are listed below.

| State        | Appearance                                                                                                             |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Pressed**  | Background moves to `surfacePressed`. Filled buttons use `accentPressed` or `dangerPressed`, 10% darker. Within 100 ms |
| **Focused**  | 2 px `accent` outline with a 2 px gap, for keyboards and switch control                                                |
| **Disabled** | 40% opacity, no response to taps, announced as unavailable                                                             |
| **Busy**     | Spinner replaces the label, width does not change, further taps ignored                                                |

Each component also gets a **contract**: what a screen passes in, and what the component decides by itself. The screen says what the component is; the component decides how it looks. No component accepts a colour, corner size or style from outside.

### 6.1 Headers and tab bar

They show where the user is and how to get back. They look the same on every screen, so nobody has to search for Back.

Every kind and state: [light](components/navigation-light.png) and [dark](components/navigation-dark.png). To try them, open [navigation-try.html](components/navigation-try.html) in a browser.

![Headers and tab bar in light mode](components/navigation-light.png)

**When to use something else**

| Situation                                | Use                                           |
| ---------------------------------------- | --------------------------------------------- |
| Switching the view of the same screen    | Segmented control (6.6), such as Month / Week |
| The title of a sheet or dialog           | Its own title (6.8)                           |
| Opening a screen from a list             | List row (6.5)                                |
| Saying that something is wrong or paused | Banner (6.9), below the header                |

#### Headers

**Kinds**

| Kind        | Left                                                       | Centre                                      | Right                                               | Used on                                             |
| ----------- | ---------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| **Today**   | Greeting in `title`, the date in `label` below it          |                                             | Search and the notification bell                    | S08                                                 |
| **Main**    | `title`                                                    |                                             | Nothing, or a segmented control                     | Lists, Calendar and Settings                        |
| **Inner**   | Back                                                       | `heading`                                   | Nothing, or one icon button                         | S14, S16 to S20, and Task details with More options |
| **List**    | Back                                                       | The list's icon 22 wide in its colour, name | Edit list. Nothing for Inbox and the built-in views | S10                                                 |
| **Viewer**  | Close                                                      | File name in `heading`, details in `label`  | Nothing. Share and Delete are at the bottom         | S22                                                 |
| **Form**    | Cancel as a text button                                    | `heading`                                   | Save as a text button                               | M07                                                 |
| **Account** | Back. Below it `title` and one sentence in `textSecondary` |                                             | Nothing                                             | S03 to S07                                          |
| **Search**  | Back                                                       | The search field (6.3)                      | Nothing                                             | S13                                                 |

- A header starts below the phone's status bar and is 48 high. Today is 52 high, because it has two lines. It has the colour of the screen, without a card or shadow.
- Icon buttons are the plain ones from 6.2, 48 × 48. The Back arrow lines up with the content below it, so its touch area reaches 8 closer to the edge of the screen.
- Cancel and Save have 8 of padding instead of 16, so their pressed fill and outline stay on the screen.
- The greeting follows the phone's clock: "Good morning" until 12:00, "Good afternoon" until 17:00, then "Good evening".
- On Android the title of an inner, list or viewer header is on the left, beside Back or Close.

**States**

| Part                          | Pressed                                          | Focused                               | Disabled                                                                            |
| ----------------------------- | ------------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------------- |
| **Back, Close, icon buttons** | `surfacePressed` fill                            | 2 px `accent` outline with a 2 px gap | Never. Leaving a screen is always possible. An action that does not fit is left out |
| **Cancel**                    | `surfacePressed` fill                            | The same                              | Never                                                                               |
| **Save**                      | `surfacePressed` fill                            | The same                              | 40% opacity until the form can be saved                                             |
| **Header**, screen at the top | No line                                          |                                       |                                                                                     |
| **Header**, content behind it | 1 px `border` line below it, over the full width |                                       |                                                                                     |

**Behaviour**

- **Scrolling:** Today, main, inner and list headers shrink, hide and come back. The table below has the numbers. The other kinds do not change size: form, viewer and search headers always stay, and on account screens only Back stays while the title scrolls away.
- **A long title** stays on one line and ends with "…". It never moves or shrinks the buttons. A long greeting goes on a second line instead, and a very long name then ends with "…".
- **With larger text** a title may use two lines and the header grows. Icons and buttons keep their size.
- **Back** goes one screen back, to the same place in the list. In a form, Cancel asks first when something was changed (D01).
- **Screen readers** start at the title when a screen opens and announce it as a heading. The order is Back, title, action. The date is read together with the greeting.

**When the user scrolls** (Today, main, inner and list)

| Moment                        | What the header does                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| **At the top**                | Full size: about 64 high with the space below it, and no line                                           |
| **The first 48**              | Shrinks with the finger to 48 high, 25% less. The line fades in                                         |
| **After 160**                 | Slides up in 200 ms, once the user has scrolled 24 or more in that direction. Only the status bar stays |
| **Scrolling back 16 or more** | The small header slides down in 200 ms, anywhere on the screen                                          |
| **Back at the top**           | Grows with the finger to full size                                                                      |

- **When small,** `title` goes from 26 to 20 and `heading` from 18 to 16. All icons become 20, but every touch area stays 48 × 48. The date on Today fades out. A segmented control and the badge keep their size.
- **The content does not jump.** It starts below the full header and moves behind it. The status bar area keeps the colour of the screen, so tasks never show behind the clock. The tab bar and the add button stay in place.
- **Short screens:** with less than 240 to scroll the header shrinks but never hides.
- **It is always visible** when a screen or tab opens, after a tap on the selected tab, when keyboard focus moves to one of its buttons, and while a screen reader is on.
- **With reduced motion** it stays at full size and never hides. Only the line appears.

#### Notification bell

The bell on Today shows how many notifications are unread.

| Unread         | Badge                          | Screen readers say                   |
| -------------- | ------------------------------ | ------------------------------------ |
| **None**       | No badge                       | "Notifications, none unread, button" |
| **1 to 9**     | The number, 18 high            | "Notifications, 2 unread, button"    |
| **10 or more** | "9+", in a badge that is wider | The real number, such as "12 unread" |

- The badge is `danger` with the number in `onDanger`, in `caption`, over the top right of the bell.
- The number changes at once, without movement or sound, because the in-app reminder (6.9) already gets attention.
- Opening Notifications does not clear the number. It goes down when a notification is opened, and to none with Mark all as read.

#### Tab bar

- Four tabs, always in this order: Today, Lists, Calendar, Settings. `surface` fill with a 1 px `border` line on top.
- Each tab is a quarter of the width: icon 24, a gap of 4, and the name in `caption`. Names are always visible.
- It is 80 high, with the phone's bottom edge included. Above Android's three system buttons it is 56 high.
- It is hidden on login screens, Task details, Attachment viewer, Search, and screens opened from Settings, and while the keyboard is open.

| State        | Appearance                                                 |
| ------------ | ---------------------------------------------------------- |
| **Default**  | Icon and name in `textSecondary`                           |
| **Selected** | Icon with a heavier line and name, both in `accent`        |
| **Pressed**  | `surfacePressed` fill with `medium` corners behind the tab |
| **Focused**  | 2 px `accent` outline inside the tab                       |

There is no disabled tab, because every tab works offline. Tabs have no badges; the unread number is only on the bell.

**Behaviour**

- **Another tab** opens with a soft shift. The old page fades out in 100 ms while it moves 24 to the side. The new page starts 60 ms after the tap, and fades in over 190 ms while it moves 24 into place. A tab further right comes from the right, a tab further left from the left. The tab bar itself does not move.
- **A quick second tap** does not wait: the new tab starts at once. With reduced motion the pages only fade, in 150 ms.
- **The place is kept:** a tab shows the screen and scroll position where the user left it. Pages cannot be swiped sideways to change tabs.
- **The selected tab** goes back to its first screen. If that is already open, it scrolls to the top.
- **An inner screen** keeps its tab selected: List details belongs to Lists, and Notifications to Today.
- **With larger text** the names grow up to 150% and the bar grows with them. "Calendar" would not fit in a quarter of the screen beyond that.
- **Screen readers** say "Lists, tab, 2 of 4", and "selected" for the current one.

#### Add button

- 56 × 56, `accent`, plus icon in `onAccent`, 16 from the right edge and the tab bar. Its states are on the button boards (6.2).
- It is on Today, Lists, List details and Calendar, and opens Add task.
- It never covers the last row, because lists have 88 of extra space at the bottom. It stays in place while the user scrolls.
- It is hidden while an empty or error state shows a primary button, so a screen never has two main actions, and while lists are being reordered.

#### Page dots (S02)

- 8 px dots in `borderStrong`, 8 apart. The current page is a 24 wide bar in `accent`, so its shape shows it as well as its colour.
- When the page changes, the bar flows to the next dot like water (section 7). With reduced motion it changes at once.
- They cannot be tapped: swiping and Next change the page. Screen readers say "Page 1 of 3".

#### Contracts

**Contract: `MainHeader`** (Today and main)

| Prop       | Values                                                                                                    | Required | Default               |
| ---------- | --------------------------------------------------------------------------------------------------------- | -------- | --------------------- |
| `title`    | "Lists", or the greeting with the name                                                                    | Yes      |                       |
| `subtitle` | One line below it, such as the date                                                                       | No       | None                  |
| `actions`  | Up to two of `IconButton` and `NotificationBell`                                                          | No       | None                  |
| `control`  | One `SegmentedControl`. Not together with `actions`                                                       | No       | None                  |
| `scroll`   | The scroll position and length of the content below. The header shrinks, hides and shows its line from it | No       | It stays at full size |
| `testID`   | The name automated tests use                                                                              | No       |                       |

**Contract: `InnerHeader`** (inner, list and viewer)

| Prop         | Values                                                                          | Required | Default               |
| ------------ | ------------------------------------------------------------------------------- | -------- | --------------------- |
| `title`      | The name of the screen, list or file                                            | Yes      |                       |
| `onLeave`    | Called by Back or Close                                                         | Yes      |                       |
| `leave`      | `back` or `close`. Decides the icon and its name                                | No       | `back`                |
| `icon`       | A name from the icon set, before the title                                      | No       | No icon               |
| `listColour` | One of the eight list colour names, for the icon. Only with `icon`              | No       | None                  |
| `detail`     | One line below the title, such as "1.8 MB"                                      | No       | None                  |
| `action`     | One icon button on the right: its icon, its name and what it does               | No       | None                  |
| `scroll`     | The same as `MainHeader`. Left out for `close`, because the viewer header stays | No       | It stays at full size |
| `testID`     | The name automated tests use                                                    | No       |                       |

**Contract: `FormHeader`** needs `title`, `onCancel` and `onSave`. `canSave` is yes or no, and yes by default. **Contract: `AccountHeader`** needs `title` and `onBack`. `sentence` is optional. Both also take `testID`, and `scrolled`: yes when content is behind the header, which shows the line. They never shrink or hide.

**Contract: `NotificationBell`** needs `unread`, a number of 0 or more, and `onPress`.

**Contract: `TabBar`**

| Prop       | Values                                                                   | Required | Default |
| ---------- | ------------------------------------------------------------------------ | -------- | ------- |
| `selected` | `today`, `lists`, `calendar` or `settings`                               | Yes      |         |
| `onSelect` | Called with the name of the tapped tab, also when it is already selected | Yes      |         |
| `testID`   | The name automated tests use                                             | No       |         |

**Contract: `AddButton`** needs `onPress`. **Contract: `PageDots`** needs `page` and `total`. All of these also take a `testID`.

**Decided inside, never passed in**

- Colours, heights, fonts, icon sizes, the line and the badge
- The names, icons and order of the four tabs
- Where the title goes on iOS and Android, and how long titles end
- "9+", and the words "Back", "Close", "Cancel" and "Save"
- Space for the status bar and the bottom of the phone
- How far a header shrinks, when it hides and when it comes back
- Movement, and what screen readers say

**Decided by the screen, never by the component**

- The title, the greeting and whether there is an action
- Which screens show the tab bar and the add button
- What Back opens, and asking before changes are lost
- Counting unread notifications, and remembering each tab's place
- Passing on how far the content has scrolled

**Not allowed**

- Two icon buttons on the right of an inner header. More options holds the rest
- An inner header without Back or Close
- A title button that opens something
- A form header that hides, because Save must stay in sight
- A screen with its own distance for shrinking or hiding
- A fifth tab, a tab without a name, or a badge on a tab
- A tab bar and Cancel / Save on the same screen

```tsx
<MainHeader
  title="Good morning, Sara"
  subtitle="Tuesday, 22 December"
  actions={[
    <IconButton icon="search" label="Search" onPress={openSearch} />,
    <NotificationBell unread={2} onPress={openNotifications} />,
  ]}
/>
<InnerHeader
  title="Work"
  icon="work"
  listColour="blue"
  onLeave={goBack}
  action={{ icon: 'edit', label: 'Edit list', onPress: editList }}
/>
<FormHeader title="New list" onCancel={askToLeave} onSave={save} canSave={name !== ''} />
<TabBar selected="lists" onSelect={openTab} />
```

### 6.2 Buttons

A button does something. If it only opens another screen from a list, use a row with an arrow (6.5) instead.

Every type, size and state: [light](components/button-light.png) and [dark](components/button-dark.png).

![Button in light mode](components/button-light.png)

**Types**

| Type            | Fill     | Outline             | Text and icon | Used for                                                                          |
| --------------- | -------- | ------------------- | ------------- | --------------------------------------------------------------------------------- |
| **Primary**     | `accent` | None                | `onAccent`    | The main action. One per screen, sheet or dialog                                  |
| **Secondary**   | None     | 1 px `borderStrong` | `textPrimary` | Other actions, such as Cancel and Not now                                         |
| **Text**        | None     | None                | `accent`      | Low-key actions, such as Forgot password and Undo                                 |
| **Destructive** | `danger` | None                | `onDanger`    | Confirming a deletion or a loss, only in a dialog or on the last step of deleting |
| **Danger text** | None     | None                | `danger`      | Starting a deletion, or removing something small, such as Remove due date         |

**Sizes**

|                  | Large (default)     | Small                                                                |
| ---------------- | ------------------- | -------------------------------------------------------------------- |
| **Height**       | 48                  | 36, inside a 48 touch area                                           |
| **Text**         | `bodyStrong`        | `labelStrong`                                                        |
| **Corners**      | `button`            | `buttonSmall`                                                        |
| **Side padding** | 16                  | 12                                                                   |
| **Icon**         | 20, with a gap of 8 | 18, with a gap of 4                                                  |
| **Icon only**    | 48 × 48, icon 24    | 36 × 36 inside a 48 touch area, icon 20                              |
| **Used for**     | Everywhere          | Tight places inside a card or row. Never the main action of a screen |

The add button (6.1) is the only larger one, at 56 × 56.

**Text and icons**

| Content         | Rule                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Text only**   | The default. Always used for the buttons in a dialog                                                                |
| **Icon before** | The icon shows what the button does: plus, bin, calendar                                                            |
| **Icon after**  | Only an arrow, and only when the button leads to another step. Never on Destructive, because it finishes the action |
| **Icon only**   | Only for well-known icons: Back, Close, Search, More, Edit, Delete. It always has a name for screen readers         |

- A button never has two icons.
- **Plain icon button:** no fill or outline, icon in `textPrimary`. This is the one used in headers.

**States**

| State        | Primary                                             | Destructive           | Secondary, Text, Danger text, plain icon |
| ------------ | --------------------------------------------------- | --------------------- | ---------------------------------------- |
| **Default**  | `accent` fill                                       | `danger` fill         | No fill                                  |
| **Pressed**  | `accentPressed` fill                                | `dangerPressed` fill  | `surfacePressed` fill                    |
| **Focused**  | 2 px `accent` outline with a 2 px gap               | The same              | The same                                 |
| **Disabled** | The whole button at 40% opacity                     | The same              | The same                                 |
| **Busy**     | Spinner in `onAccent` in place of the text and icon | Spinner in `onDanger` | Spinner in the button's text colour      |

There is no hover state, because the app is only for phones. On Android the press colour spreads as a ripple.

**Behaviour**

- The action happens when the finger lifts. Sliding off the button first cancels it.
- **Busy:** the button keeps its width, ignores more taps and tells screen readers what is happening, such as "Logging in". The spinner is 24 wide in a large button and 18 in a small one. With reduced motion on, it fades in and out instead of turning.
- **After busy:** on success the screen moves on or a toast confirms it. On failure the button returns to Default, so the user can try again, and a message says what went wrong.
- **Disabled:** used when the form is not complete yet or the phone is offline. The reason is always visible nearby, such as the password rule or the offline banner.

**Width and position**

- **Full width:** the main action of a form, sheet or dialog. 16 from the screen edges.
- **As wide as its text:** text buttons, small buttons and buttons inside a card.
- **Text buttons** have no visible edge, so their words line up with the content beside them. The 16 of padding goes outside that line and shows only while pressed or focused.
- **Side by side:** two buttons of equal width with a gap of 8, only when both texts fit on one line. Primary is on the left.
- **Stacked:** full width with a gap of 8. The safe main choice comes first, then the destructive one, then Cancel.
- **Long text:** wraps to a second line and the button grows taller. It is never cut off or made smaller.

**Delete buttons**

| Step            | Button                                                                       | Example                                                  |
| --------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------- |
| **1. Start**    | Danger text, or a bin icon in `danger`                                       | "Delete list" at the bottom of Edit list                 |
| **2. Confirm**  | Destructive in a dialog, above Cancel                                        | "Delete list and 12 tasks"                               |
| **3. Deleting** | The same button, busy, with Cancel disabled. Only when it needs a connection | "Delete account": screen readers hear "Deleting account" |

- Tapping Delete never deletes at once when something is lost for good. A single task needs no dialog, because its toast offers Undo.
- The confirming button names what will be lost. It is never just "Delete", "OK" or "Yes".

**Contract: `Button`**

| Prop        | Values                                                          | Required            | Default   |
| ----------- | --------------------------------------------------------------- | ------------------- | --------- |
| `text`      | The visible words                                               | Yes                 |           |
| `onPress`   | What happens on tap                                             | Yes                 |           |
| `type`      | `primary`, `secondary`, `text`, `destructive`, `dangerText`     | No                  | `primary` |
| `size`      | `large`, `small`                                                | No                  | `large`   |
| `icon`      | A name from the icon set, such as `plus`. Shown before the text | No                  | No icon   |
| `arrow`     | Yes or no. Shows the arrow after the text                       | No                  | No        |
| `fullWidth` | Yes or no                                                       | No                  | No        |
| `disabled`  | Yes or no                                                       | No                  | No        |
| `busy`      | Yes or no                                                       | No                  | No        |
| `busyText`  | What screen readers hear while busy, such as "Logging in"       | When `busy` is used |           |
| `testID`    | The name automated tests use                                    | No                  |           |

**Contract: `IconButton`**

A separate component, because a button without text must always have a name for screen readers.

| Prop                                             | Values                                                               | Required | Default  |
| ------------------------------------------------ | -------------------------------------------------------------------- | -------- | -------- |
| `icon`                                           | A name from the icon set                                             | Yes      |          |
| `label`                                          | The name screen readers say, such as "Search"                        | Yes      |          |
| `onPress`                                        | What happens on tap                                                  | Yes      |          |
| `type`                                           | `plain`, `primary`, `secondary`, `text`, `destructive`, `dangerText` | No       | `plain`  |
| `size`, `disabled`, `busy`, `busyText`, `testID` | The same as `Button`                                                 | The same | The same |

**Decided inside both, never passed in**

- Colours for every type, in light and dark
- Height, padding, corners, font, icon size and gaps
- The pressed and focused states, and the spinner
- Ignoring taps while busy or disabled. If both are set, the button shows busy
- The 48 touch area of small buttons

**Not allowed**

- `icon` together with `arrow`, because a button has one icon at most
- `arrow` on `destructive`

```tsx
<Button text="Log in" onPress={submit} busy={loading} busyText="Logging in" fullWidth />
<Button text="Delete list" type="dangerText" icon="trash" onPress={askToDelete} />
<IconButton icon="search" label="Search" onPress={openSearch} />
```

**Link in a sentence:** `accent` and underlined, such as Terms and Privacy policy.

### 6.3 Inputs

For choosing from a list instead of typing, see Dropdown (6.12). Three components let the user type: `TextField` for almost everything, `SearchField` and `CodeField`. All three are one size and as wide as the space they are in.

Every type and state: [light](components/input-light.png) and [dark](components/input-dark.png).

![Input fields in light mode](components/input-light.png)

**Parts of a text field**

| Part            | Appearance                                                                                                                   |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Label**       | Always visible above the box, `label` in `textSecondary`, 6 above it. Fields are required unless the label says "(optional)" |
| **Box**         | 48 high, `surface` fill, 1 px `borderStrong` outline, `medium` corners, 14 of padding at the sides                           |
| **Text**        | `body` in `textPrimary`                                                                                                      |
| **Placeholder** | `body` in `textSecondary`. An example only, never a replacement for the label. It disappears when typing starts              |
| **Line below**  | In `label`, 6 below the box: a hint, a rule that is met, an error or a counter. A long message wraps                         |

**Types**

| Type         | Looks                                                                              | Keyboard and help from the phone                                                |
| ------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Text**     | The box above                                                                      | Normal keyboard, first letter is a capital                                      |
| **Email**    | The same                                                                           | Email keyboard with @, no capitals or autocorrect, suggests the user's email    |
| **Password** | Dots, with a show or hide button (eye icon, 48 × 48) on the right                  | No capitals or autocorrect. Password managers can fill in or suggest a password |
| **Notes**    | At least 96 high. Grows with the text up to 200, then scrolls inside               | Normal keyboard. Return starts a new line                                       |
| **Search**   | Magnifier on the left, no visible label. Clear (×) on the right once text is typed | Search key in place of Return, no autocorrect                                   |
| **Code**     | Six boxes 56 high with a gap of 8, digits in `metric`. One real input behind them  | Number keypad. Paste fills all six boxes, and the phone may offer the code      |

**States**

| State         | Appearance                                                                                                             |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Empty**     | 1 px `borderStrong` outline, with a placeholder if it has one                                                          |
| **Focused**   | 2 px `accent` outline and a text cursor in `accent`. There is no extra outline with a gap, as buttons have             |
| **Filled**    | The same as empty, with text in `textPrimary`                                                                          |
| **Error**     | 2 px `danger` outline, with an alert icon and a message below in `danger`. It stays red while the user is in the field |
| **Disabled**  | Label and box at 40% opacity. Cannot be tapped                                                                         |
| **Read-only** | Label and text without a box, such as the email on Profile. The text can be selected and copied                        |

- The outline grows inwards from 1 to 2 px, so nothing moves.
- A pressed field looks the same until the finger lifts. Then it becomes focused.
- **While a form is being sent,** the fields look the same but cannot be edited, and the button shows busy.
- **Code:** the next empty box has the `accent` outline. When the code is wrong, all six boxes turn `danger` with one message below.

**The line below the box**

Only one shows at a time. An error comes before a counter, and a counter before a hint.

| Line         | Appearance                    | Example                                     |
| ------------ | ----------------------------- | ------------------------------------------- |
| **Hint**     | `textSecondary`               | "At least 8 characters"                     |
| **Rule met** | `success` with a tick         | "At least 8 characters"                     |
| **Counter**  | `textSecondary`, on the right | "185 of 200", shown from 90% of the limit   |
| **Error**    | `danger` with an alert icon   | "Use at most 200 characters. You have 212." |

**Behaviour**

- **When an error appears:** when the user leaves the field, or taps the main button. Never while they are still typing for the first time. An empty field shows an error only after the main button is tapped.
- **When it goes away:** as soon as the text is changed. It is checked again when the user leaves the field.
- **The one exception** is text that is too long: that error shows while typing and stays until the text fits.
- **Several errors:** the first field with an error gets focus, and screen readers read its message.
- **Error text** says what to do, such as "Use at least 8 characters". It never says only "Invalid".
- **Too long:** typing and pasting are never cut off without a word. The error says the limit, and the main button is disabled until the text fits.
- **Spaces** at the start and end are removed when saving, but never from a password.
- **Long text** in a single line scrolls with the cursor. When the field is not focused, it ends with "…". With larger text settings, the box grows taller.
- **Return key:** moves to the next field. In the last field it does the same as the main button.
- **Keyboard:** the focused field and the line below it always stay visible above the keyboard.
- **Show password:** it hides again when the user leaves the screen. The cursor stays where it was.
- **Clear in search:** empties the field and keeps the keyboard open.
- **Wrong login:** both fields get the `danger` outline with one message below the second, so it never says which is wrong.
- **Search on S13:** sits beside Back. Recent searches below are rows with a clock icon and a Remove button.
- **Code screens:** Continue is disabled until all six digits are entered. "Resend code in 0:24" becomes a text button when the wait ends.

**Contract: `TextField`**

| Prop          | Values                                                                        | Required               | Default  |
| ------------- | ----------------------------------------------------------------------------- | ---------------------- | -------- |
| `label`       | The words above the box                                                       | Yes                    |          |
| `value`       | The text in the field                                                         | Yes                    |          |
| `onChange`    | Called with the new text                                                      | Yes, unless `readOnly` |          |
| `type`        | `text`, `email`, `password`, `notes`                                          | No                     | `text`   |
| `placeholder` | An example                                                                    | No                     | None     |
| `hint`        | The line below the box                                                        | No                     | None     |
| `hintMet`     | Yes or no. Turns the hint green with a tick                                   | No                     | No       |
| `error`       | The message. If there is one, the field shows its error state                 | No                     | None     |
| `maxLength`   | A number. Shows the counter from 90%                                          | No                     | No limit |
| `optional`    | Yes or no. Adds "(optional)" to the label                                     | No                     | No       |
| `disabled`    | Yes or no                                                                     | No                     | No       |
| `readOnly`    | Yes or no                                                                     | No                     | No       |
| `autoFocus`   | Yes or no. Opens the keyboard with the screen                                 | No                     | No       |
| `autofill`    | `name`, `email`, `currentPassword`, `newPassword`: what the phone may fill in | No                     | None     |
| `onLeave`     | Called when the user leaves the field. This is when the screen checks it      | No                     | None     |
| `onSubmit`    | Called when Return is pressed                                                 | No                     | None     |
| `testID`      | The name automated tests use                                                  | No                     |          |

**Contract: `SearchField`**

| Prop                              | Values                                                          | Required | Default   |
| --------------------------------- | --------------------------------------------------------------- | -------- | --------- |
| `label`                           | The name screen readers say, such as "Search tasks"             | Yes      |           |
| `value`, `onChange`               | The same as `TextField`. Clear calls `onChange` with empty text | Yes      |           |
| `placeholder`                     | The same as `TextField`                                         | No       | The label |
| `autoFocus`, `onSubmit`, `testID` | The same as `TextField`                                         | No       | The same  |

**Contract: `CodeField`**

| Prop                                       | Values                                                | Required | Default  |
| ------------------------------------------ | ----------------------------------------------------- | -------- | -------- |
| `label`                                    | The name screen readers say, such as "Six-digit code" | Yes      |          |
| `value`, `onChange`                        | The digits so far, as text                            | Yes      |          |
| `error`, `disabled`, `autoFocus`, `testID` | The same as `TextField`                               | No       | The same |

**Decided inside all three, never passed in**

- Colours, height, padding, corners, fonts and icons
- The focused state, and the change from hint to counter to error
- The keyboard, capitals and autocorrect for each type
- Show or hide password, and Clear
- Reading the label, hint and error to screen readers

**Decided by the screen, never by the field**

- Whether the text is correct, and the words of the error. The field only shows them

**Not allowed**

- A field without a label
- `disabled` together with `readOnly`, or `hintMet` without `hint`
- An icon inside a `TextField`. Only search has one

```tsx
<TextField label="Email" type="email" autofill="email" value={email} onChange={setEmail} error={emailError} />
<TextField label="Password" type="password" autofill="newPassword" value={password} onChange={setPassword}
  hint="At least 8 characters" hintMet={password.length >= 8} />
<SearchField label="Search tasks" value={query} onChange={setQuery} autoFocus />
<CodeField label="Six-digit code" value={code} onChange={setCode} error={codeError} autoFocus />
```

For checkboxes, see 6.13. For switches, see 6.14.

### 6.4 Task row

The most important component. `TaskRow` is one task. `TaskSection` is a heading with its tasks below.

Every kind and state: [light](components/taskrow-light.png) and [dark](components/taskrow-dark.png). To try it, open [taskrow-try.html](components/taskrow-try.html) in a browser.

![Task row in light mode](components/taskrow-light.png)

```
┌──────────────────────────────────────────────┐
│ ○  Send the invoice                     ▲▲▲  │
│    3:00 PM ·  ◆ Work  ·  2/5  ·  ↻  ·  📎 2   │
└──────────────────────────────────────────────┘
```

Drawing symbols above stand in for icons from the icon set.

**When to use something else**

| Situation                   | Use                  |
| --------------------------- | -------------------- |
| A subtask on Task details   | Task checkbox (6.13) |
| A list on S09, or a setting | List row (6.5)       |
| A notification              | Notification row     |

**Parts**

| Part         | Appearance                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------- |
| **Row**      | At least 64 high, `surface` fill, 16 of padding on the right                                 |
| **Circle**   | The task checkbox (6.13), in a touch area 52 wide and as high as the row                     |
| **Title**    | `body` in `textPrimary`. Up to two lines, then "…"                                           |
| **Details**  | `label` in `textSecondary`, 2 below the title and 12 apart, each with an icon 14 wide        |
| **Priority** | On the right, one, two or three bars in `success`, `warning` or `danger`. None shows nothing |

- **Details come in this order** when they exist: date or time, list, subtasks, repeat, attachments. Missing details leave no gap. With none, the title sits in the middle of the row.
- **Details that do not fit** go on a second line, and the row grows. Nothing is hidden.
- **A date without a time** uses the calendar icon. A date with a time uses the clock icon.
- **Attachments** use a paperclip and the number of files.
- **What the heading already says is left out.** Inside one list there is no list name. Under Today on S08 there is only the time.
- **The number of priority bars** carries the meaning without colour.

**States**

| State            | Appearance                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Default**      | As above                                                                                                                                               |
| **Pressed**      | `surfacePressed` fill on the whole row. Pressing the circle changes only the circle                                                                    |
| **Focused**      | 2 px `accent` outline inside the row's edge                                                                                                            |
| **Overdue**      | Date in `danger` and bold, with a clock icon and the word "Overdue"                                                                                    |
| **Ticked**       | Green circle with a tick, title in `textSecondary` with a line through it. Lasts 600 ms                                                                |
| **Completed**    | The same, directly on `background` without a block. 44 high, title only. On S10 Completed and in search it also shows the list                         |
| **Not synced**   | Small cloud icon with an up arrow in `warning`, on the right before the priority                                                                       |
| **Search match** | The matching letters are in bold. When the match is not in the title, an extra line says where it is, such as "Note: Use the new **bill**ing address." |

It has no disabled or busy state. Changes show at once and sync later.

**What each touch does**

| Touch               | Result                                                                               |
| ------------------- | ------------------------------------------------------------------------------------ |
| **Tap the circle**  | Completes the task (6.13)                                                            |
| **Tap the row**     | Opens Task details                                                                   |
| **Hold for 500 ms** | A light vibration, then the task menu (M10): Edit, Change date, Move to list, Delete |
| **Swipe right**     | Completes the task. `success` behind the row, with a tick and "Done"                 |
| **Swipe left**      | Deletes the task. `danger` behind the row, with a bin and "Delete"                   |

**Swiping**

- The row follows the finger. Nothing happens until the finger lifts.
- **Less than 96:** the row slides back in 200 ms and nothing changes.
- **96 or more:** the icon grows a little and the phone vibrates lightly, so the user knows that letting go will do it. Moving back below 96 cancels it.
- **After a swipe right** the row slides back with its tick, then continues the same as a tap on the circle.
- **A completed task** can only be swiped left. Tap its circle to make it not done.
- **A repeating task** swiped left slides back, and the dialog asks: skip this one, or delete all repeats (D03).
- **Scrolling wins:** a swipe starts only when the finger moves more sideways than up or down. A swipe from the left edge of the screen still goes back.
- **Never the only way:** the circle and the task menu do the same two things.

**When a task leaves its section**

1. **Completed:** it stays for 600 ms, fades, and appears at the top of Completed. **Deleted:** it slides off to the left in 200 ms.
2. The rows below slide up and close the gap in 200 ms.
3. The count in the heading changes. A section with no tasks left closes together with its heading.
4. **Undo** opens the gap again and puts the task back in the same place.

- The progress card on S08 changes as soon as the circle is ticked.
- With reduced motion, rows disappear and appear at once.

**Screen readers** say the row as one item: "Send the invoice, today 3:00 PM, Work, 2 of 5 subtasks, medium priority". Complete, Delete and Open menu are offered as actions, so no swipe or hold is needed.

**A section**

- `TaskSection` has a heading in `heading` with the count beside it in `label`, then the rows 8 below.
- The rows share one block on `surface`, with a 1 px `border`, `card` corners and a 1 px `border` line between rows. Completed has no block and no lines.

**Contract: `TaskRow`**

| Prop       | Values                                                                                                                       | Required | Default |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------- | -------- | ------- |
| `task`     | The whole task: title, date, time, list, priority, subtasks, repeat, attachments, and whether it is done, overdue and synced | Yes      |         |
| `onToggle` | Called when the circle is tapped or the row is swiped right                                                                  | Yes      |         |
| `onOpen`   | Called when the row is tapped                                                                                                | Yes      |         |
| `onMenu`   | Called when the row is held                                                                                                  | Yes      |         |
| `onDelete` | Called when the row is swiped left                                                                                           | Yes      |         |
| `hide`     | `list`, `day`, or both: what the heading already says                                                                        | No       | Nothing |
| `match`    | The words that were searched for                                                                                             | No       | None    |
| `testID`   | The name automated tests use                                                                                                 | No       |         |

**Contract: `TaskSection`**

| Prop                                       | Values                                      | Required | Default             |
| ------------------------------------------ | ------------------------------------------- | -------- | ------------------- |
| `title`                                    | The heading, such as "Today"                | Yes      |                     |
| `tasks`                                    | The tasks, already in the right order       | Yes      |                     |
| `onToggle`, `onOpen`, `onMenu`, `onDelete` | The same as `TaskRow`, called with the task | Yes      |                     |
| `count`                                    | Text beside the heading, such as "1 of 5"   | No       | The number of tasks |
| `completed`                                | Yes or no. Shows the tasks without a block  | No       | No                  |
| `hide`, `match`, `testID`                  | The same as `TaskRow`                       | No       | The same            |

**Decided inside, never passed in**

- Colours, height, icons, the order of details, and what is left out when it is missing
- The words for dates, such as "Tomorrow" and "Overdue, yesterday"
- Swiping, the 96 limit, holding, vibration and reduced motion
- Closing and opening the gap, and what screen readers say

**Decided by the screen, never by the component**

- Which tasks are shown, their order and their sections
- The 600 ms wait, the toast and Undo
- The dialog for a repeating task, and what opens after a tap or a hold

**Not allowed**

- A task in a card of its own when it has neighbours. They share one block
- Buttons inside the row, other than the circle
- Other actions behind a swipe, or two actions on one side
- `completed` rows mixed with open rows in one block

```tsx
<TaskSection title="Today" tasks={todayTasks} hide={['day']}
  onToggle={toggle} onOpen={open} onMenu={openMenu} onDelete={remove} />
<TaskSection title="Completed" completed tasks={doneTasks}
  onToggle={toggle} onOpen={open} onMenu={openMenu} onDelete={remove} />
```

**List details (S10):**

- The header shows the list's icon and name, with Edit list on the right. Inbox and the built-in views have no Edit list.
- Below it are a "Sort and filter" chip and the current order in `label`, such as "By due date". An active filter adds a selected chip, such as "High priority", and a Clear text button in place of the order. The count becomes "1 of 5".
- One list shows an Open section, then Completed. All and Upcoming group tasks by date: Overdue, Today, Tomorrow, This week, Later, No date. Completed groups them by the day they were finished and has no "Sort and filter" chip.

### 6.5 Cards and list rows

A card is one block with round corners. Most cards hold rows. The progress card on Today is the only card with its own look.

Every kind and state: [light](components/cards-light.png) and [dark](components/cards-dark.png). To try them, open [cards-try.html](components/cards-try.html) in a browser.

![Cards and list rows in light mode](components/cards-light.png)

**When to use something else**

| Situation                       | Use                             |
| ------------------------------- | ------------------------------- |
| A task                          | Task row (6.4)                  |
| Turning a setting on or off     | Switch (6.14), in the same card |
| Choosing one thing in a sheet   | Single choice (6.13)            |
| A notification or an attachment | Its own row (6.9, 6.10)         |
| The main action of a screen     | Button (6.2)                    |

#### Card with rows

- `surface` fill, 1 px `border`, `card` corners, and a 1 px `border` line between rows. There is no line above the first row or below the last. Cards are 16 apart.
- A card can have a heading above it in `heading`, 8 away, with one text button on the right, such as Reorder.
- Text without rows has 20 of padding.
- Rows that belong together share a card. One row alone is also a card, such as Log out.

**Kinds of row**

| Kind            | Looks                                                                                                              | Used for                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| **List**        | Icon 24 wide in the list's colour, name, count in `label`, arrow                                                   | Lists on S09                         |
| **View**        | The same, with the icon in `textSecondary`                                                                         | All, Upcoming and Completed on S09   |
| **Setting**     | Icon 20 wide in `textSecondary`, name, current value in `textSecondary`, arrow                                     | Settings, and Task details           |
| **Action**      | A setting row without an arrow, because it opens a dialog and not a screen                                         | Log out                              |
| **Danger**      | Icon and name in `danger`                                                                                          | Delete account on Profile            |
| **Information** | Icon and text only. It cannot be tapped                                                                            | What will be lost, on Delete account |
| **Always on**   | Name, "Always on" in `textSecondary`, and an extra line. It cannot be tapped                                       | Account alerts on S18                |
| **Reorder**     | A list row with Move up and Move down buttons in place of the count and arrow                                      | Reorder on S09                       |
| **Add**         | A plus and bold text, both in `accent`, 48 high. Always the last row. The plus is centred under the icons above it | New list                             |
| **Profile**     | Letter circle, name in `bodyStrong`, email in `label`, arrow. At least 80 high                                     | The first row in Settings            |

- Rows are at least 52 high, with 16 before the icon and 12 between the parts.
- **Letter circle:** `accentSoft` fill with the first letter in `accent`, 48 wide in Settings and 80 on Profile. There are no profile photos.

**States**

| State        | Appearance                                           |
| ------------ | ---------------------------------------------------- |
| **Default**  | As above                                             |
| **Pressed**  | `surfacePressed` fill on the whole row               |
| **Focused**  | 2 px `accent` outline inside the row's edge          |
| **Disabled** | The row at 40% opacity. The reason is visible nearby |

Rows that cannot be tapped have only the default state.

**Behaviour**

- **The whole row** is one touch area. Only a reorder row has two buttons, each 48 × 48.
- **A long list name** stays on one line and ends with "…". Counts are never cut.
- **A long value** ends with "…", so the name of a setting can always be read in full.
- **With larger text** the row grows and icons keep their size. If the name and value no longer fit side by side, the value goes under the name.
- **An empty list** shows 0.
- **Screen readers** say the name, the number and what it counts: "Work, 3 open, button". A setting says its value: "Appearance, System, button". An information row is plain text.

**Reordering lists (S09)**

- Reorder, beside "My lists", swaps every count and arrow for the two move buttons. Done ends it. The add button and New list are hidden meanwhile. No dragging is needed.
- The two rows change places in 200 ms, and the new order is kept at once. With reduced motion they swap at once.
- The first row cannot move up and the last cannot move down. Those buttons are at 40% opacity.
- The button keeps its focus when its row moves. If that button is now disabled, the focus goes to the other one.
- Screen readers say the new place: "Work, 1 of 4".

**Where they are used**

- **Lists (S09):** All, Upcoming and Completed share the first card. "My lists" is the second and ends with New list. Upcoming counts tasks due after today, and Completed counts finished tasks.
- **Settings (S15):** Profile first, then Notifications and Appearance, Help and about, Log out.
- **Delete account (S20):** an information card lists what will be lost, with real counts. The user then confirms who they are, and D07 repeats the counts.

**Contract: `RowCard`**

| Prop       | Values                                                                  | Required | Default    |
| ---------- | ----------------------------------------------------------------------- | -------- | ---------- |
| `children` | The rows. `ListRow`, `ProfileRow`, `AddRow` and `SwitchRow` are allowed | Yes      |            |
| `title`    | The heading above the card, such as "My lists"                          | No       | No heading |
| `action`   | One text button beside the heading: its words and what it does          | No       | None       |
| `label`    | The name screen readers say when there is no heading, such as "Views"   | No       | None       |
| `testID`   | The name automated tests use                                            | No       |            |

**Contract: `ListRow`**

| Prop                     | Values                                                                               | Required     | Default  |
| ------------------------ | ------------------------------------------------------------------------------------ | ------------ | -------- |
| `label`                  | The name, such as "Work"                                                             | Yes          |          |
| `icon`                   | A name from the icon set                                                             | No           | No icon  |
| `listColour`             | One of the eight list colour names, for the icon. Allowed because the user picked it | No           | None     |
| `count`                  | A number. Makes it a list or view row                                                | No           | None     |
| `countLabel`             | What the number counts, for screen readers, such as "open"                           | With `count` |          |
| `value`                  | The current value, such as "System"                                                  | No           | None     |
| `detail`                 | One extra line under the name                                                        | No           | None     |
| `onPress`                | Called when the row is tapped. Without it the row is information                     | No           | None     |
| `opens`                  | `screen` shows an arrow, `dialog` does not                                           | No           | `screen` |
| `danger`                 | Yes or no                                                                            | No           | No       |
| `disabled`               | Yes or no                                                                            | No           | No       |
| `reorder`                | Yes or no. Shows the move buttons                                                    | No           | No       |
| `onMoveUp`, `onMoveDown` | Called when a move button is tapped. Left out when the row cannot move that way      | No           | None     |
| `testID`                 | The name automated tests use                                                         | No           |          |

**Contract: `ProfileRow`** needs `name`, `email` and `onPress`. **Contract: `AddRow`** needs `label` and `onPress`. Both also take a `testID`.

#### Progress card

It shows how much of today is done. It is only on Today (S08), above the tasks.

- `accentSoft` fill without a border, `card` corners, 20 of padding, 16 at the top.
- "2 of 6 done" in `metric` on the left and "4 to go" in `body` on the right, in `textSecondary`.
- Below them a bar 10 high with `full` corners, in `progress` on `progressTrack`.

| State           | Appearance                                                                                                  |
| --------------- | ----------------------------------------------------------------------------------------------------------- |
| **Not started** | "0 of 6 done", "6 to go", and an empty bar                                                                  |
| **Started**     | The bar is as long as the part that is done, but never shorter than 10, so its ends stay round              |
| **All done**    | "6 of 6 done", "All done" and a full bar. The empty state below already says "Everything is done for today" |

With no tasks at all the card is not shown.

- **When a task is ticked** the numbers change at once and the bar moves to its new length in 480 ms. A tick meanwhile goes on from where the bar is. Undo moves it back in the same way.
- **With reduced motion** the bar changes at once.
- **It cannot be tapped,** so it has no pressed, focused or disabled state.
- **With larger text** "4 to go" goes under the numbers.
- **Screen readers** say one sentence: "Progress, 2 of 6 done, 4 to go". They do not say it again after every tick, because the toast already speaks.

**Contract: `ProgressCard`**

| Prop     | Values                                | Required | Default |
| -------- | ------------------------------------- | -------- | ------- |
| `done`   | How many of today's tasks are done    | Yes      |         |
| `total`  | How many there are today, done or not | Yes      |         |
| `testID` | The name automated tests use          | No       |         |

**Decided inside, never passed in**

- Colours, heights, corners, lines, icon sizes and arrows
- The words "of", "done", "to go" and "All done", and the length of the bar
- Which row is first or last, and the lines between rows
- Movement, reduced motion, and what screen readers say

**Decided by the screen, never by the component**

- Which rows and cards there are, and their order
- Counting tasks, and which tasks count as today's
- Saving the new order, and when Reorder starts and ends
- What opens after a tap, and asking before something is deleted

**Not allowed**

- A card inside a card
- A row with both an arrow and a switch, or with a count and a value
- A button inside a row, other than Move up and Move down
- `danger` for something that can be undone
- A second progress card on one screen

```tsx
<ProgressCard done={2} total={6} />
<RowCard title="My lists" action={{ label: 'Reorder', onPress: startReorder }}>
  <ListRow label="Work" icon="work" listColour="blue" count={3} countLabel="open" onPress={openWork} />
  <AddRow label="New list" onPress={newList} />
</RowCard>
<RowCard>
  <ListRow label="Log out" icon="logout" opens="dialog" onPress={askLogOut} />
</RowCard>
```

**Icons added for these rows:** half-filled circle (Appearance), question mark in a circle (Help), door with an arrow (Log out), padlock (passwords and privacy) and envelope (Contact support).

### 6.6 Chips and segmented control

| Component                                | Looks                             | Means                                            |
| ---------------------------------------- | --------------------------------- | ------------------------------------------------ |
| **Chip** `Chip`                          | One small rounded button          | "Set this" or "open this"                        |
| **Chip group** `ChipGroup`               | Several chips under one label     | "This one", or "these ones"                      |
| **Segmented control** `SegmentedControl` | Two or three names in one outline | "Show it this way". Exactly one is always chosen |

Every state: [light](components/chips-light.png) and [dark](components/chips-dark.png). To try them, open [chips-try.html](components/chips-try.html) in a browser.

![Chips and segmented control in light mode](components/chips-light.png)

**When to use something else**

| Situation                                | Use                                     |
| ---------------------------------------- | --------------------------------------- |
| The main action of a screen              | Button (6.2)                            |
| More than five choices, or long names    | Single choice (6.13) or dropdown (6.12) |
| One thing that is on or off              | Switch (6.14)                           |
| Moving between the main parts of the app | Tab bar (6.1)                           |

#### Chip

36 high with `full` corners, in the middle of a touch area 48 high. Text in `label`, or `labelStrong` when chosen.

| Kind                 | What a tap does                                            | Used for                                      |
| -------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| **Opens a sheet**    | Opens the choice. Once set, the chip shows what was chosen | Date, list, Priority and Reminder in Add task |
| **Opens the filter** | Opens Sort and filter. An active filter is a chosen chip   | List details                                  |
| **Choose one**       | Chooses it, and removes the old choice                     | Today, Tomorrow and Next week in Due date     |
| **Choose several**   | Adds or removes it                                         | Priorities in Sort and filter                 |

| State          | Appearance                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------- |
| **Not chosen** | `surfaceRaised` fill, 1 px `borderStrong` outline, `textPrimary` text                          |
| **Chosen**     | `accentSoft` fill, `accent` text in bold, and a tick, 16 wide. The tick takes the icon's place |
| **Pressed**    | `surfacePressed` fill, or `accentSoftPressed` when chosen                                      |
| **Focused**    | 2 px `accent` outline around the chip, with a 2 px gap                                         |
| **Disabled**   | 40% opacity, chosen or not. The reason is visible nearby                                       |

- **Icon:** optional, 16 wide, 4 before the text. Only chips that open something have one.
- **Space:** 10 beside an icon or tick, 14 beside text, and 8 between chips. The round ends make text look closer to the edge, so text gets more room.
- **Compact:** in the Add task row it is 6 beside an icon or tick, 10 beside text and 6 between chips, so its four chips fit on one line.
- **Not enough room:** chips continue on the next line. They never scroll sideways, so none is hidden.
- **Long names,** such as a list name, end in "…" when the chip is 200 wide. Screen readers say the whole name.
- **On tap** the colour changes in 100 ms and the tick appears. There is no vibration and no toast.
- **Choose one:** tapping the chosen chip keeps it. In Due date no chip is chosen when the calendar shows another date.
- **Choose several:** none chosen means no filter, so everything shows. In a sheet with Done, the choice counts after Done.
- **An active filter chip** opens Sort and filter when tapped. The Clear text button beside it removes the filter.
- **Screen readers** say what it sets, its value and what it does: "Date, Today, button". In a group they say whether it is chosen: "High, chosen, 4 of 4".

#### Segmented control

Shows the same content in another way, such as the calendar by month or by week. 38 high in a touch area 48 high, with a 1 px `borderStrong` outline and `full` corners.

| State          | Appearance                                                         |
| -------------- | ------------------------------------------------------------------ |
| **Chosen**     | A 32 high `accentSoft` highlight behind the name, in bold `accent` |
| **Not chosen** | Name in `label` and `textPrimary`, no fill                         |
| **Pressed**    | `surfacePressed` behind that name                                  |
| **Focused**    | 2 px `accent` outline around that name                             |

- **On tap** the highlight flows to the new name like water (section 7). The part of a name in the water is `accent`, the rest `textPrimary`. The view below changes at once and does not wait.
- **With reduced motion** the highlight changes place at once.
- **Tapping the chosen name** does nothing.
- **Two or three names,** one word each. Every name keeps the width of its bold text, so nothing moves when the choice changes.
- **It has no disabled state.** If only one view is possible, the control is hidden.
- **The choice is remembered** on this phone until the user changes it.
- **Screen readers** say "Week, chosen, 2 of 2".

**Contract: `Chip`**

| Prop       | Values                                                                             | Required | Default |
| ---------- | ---------------------------------------------------------------------------------- | -------- | ------- |
| `text`     | The visible words: the name, or the value once it is set                           | Yes      |         |
| `onPress`  | What happens on tap                                                                | Yes      |         |
| `label`    | What it sets, for screen readers, such as "Date". Needed when `text` shows a value | No       | `text`  |
| `icon`     | A name from the icon set, such as `flag`. Hidden while chosen                      | No       | No icon |
| `chosen`   | Yes or no                                                                          | No       | No      |
| `compact`  | Yes or no. Only for the row in Add task                                            | No       | No      |
| `disabled` | Yes or no                                                                          | No       | No      |
| `testID`   | The name automated tests use                                                       | No       |         |

**Contract: `ChipGroup`**

| Prop          | Values                                               | Required | Default |
| ------------- | ---------------------------------------------------- | -------- | ------- |
| `label`       | What is being chosen, shown above                    | Yes      |         |
| `options`     | Two to five, each with an `id` and a `text`          | Yes      |         |
| `value`       | One `id` or nothing. With `several`, a list of `id`s | Yes      |         |
| `onChange`    | Called with the new value                            | Yes      |         |
| `several`     | Yes or no                                            | No       | No      |
| `labelHidden` | Yes or no. Screen readers still say the label        | No       | No      |
| `disabled`    | Yes or no, for all of them                           | No       | No      |
| `testID`      | The name automated tests use                         | No       |         |

**Contract: `SegmentedControl`**

| Prop       | Values                                              | Required | Default |
| ---------- | --------------------------------------------------- | -------- | ------- |
| `label`    | What it changes, for screen readers, such as "View" | Yes      |         |
| `options`  | Two or three, each with an `id` and a `text`        | Yes      |         |
| `value`    | One `id`                                            | Yes      |         |
| `onChange` | Called with the new `id`                            | Yes      |         |
| `testID`   | The name automated tests use                        | No       |         |

**Decided inside, never passed in**

- Height, corners, colours, space, touch area and the tick
- The colour change, the water, and reduced motion
- Cutting long names, and what screen readers say about the state

**Decided by the screen, never by the component**

- Which sheet a chip opens, and the text it shows afterwards
- Waiting for Done in a sheet, and the Clear button
- Changing the view below the segmented control, and remembering it

**Not allowed**

- A chip for the main action, or for deleting
- A small × inside a chip. It is too small to tap safely
- A chip or segment with only an icon
- A segmented control with nothing chosen, or with a choice that saves or deletes something

```tsx
<Chip compact icon="flag" text="Priority" onPress={openPriority} />
<Chip compact chosen label="Date" text="Today" onPress={openDate} />
<ChipGroup label="Show only these priorities" several options={priorities} value={shown} onChange={setShown} />
<SegmentedControl label="View" options={views} value={view} onChange={setView} />
```

### 6.7 Calendar and pickers

| Component                          | Looks                          | Used for                                    |
| ---------------------------------- | ------------------------------ | ------------------------------------------- |
| **Calendar** `Calendar`            | A month or a week of days      | The Calendar tab, and choosing a date       |
| **Time picker** `TimePicker`       | The phone's own wheel or clock | A task's time, a reminder, the summary time |
| **Weekday picker** `WeekdayPicker` | Seven round buttons            | Weekly in Repeat                            |
| **Due date sheet** `DueDateSheet`  | Chips, a calendar and a time   | M02                                         |
| **Reminder sheet** `ReminderSheet` | Rows, each with its exact time | M03                                         |
| **Repeat sheet** `RepeatSheet`     | Rows, weekdays and an end date | M04                                         |

Every state: [light](components/pickers-light.png) and [dark](components/pickers-dark.png). To try them, open [pickers-try.html](components/pickers-try.html) in a browser.

![Calendar and pickers in light mode](components/pickers-light.png)

#### Calendar

Seven equal columns. The grid sits 8 from the screen edges and each row is 48 high, so every day has a touch area of at least 48 even on a phone 360 wide. Day numbers use `body` and the day names above them `label`.

| Place                          | Box of a day              | Dots | Above the grid                               |
| ------------------------------ | ------------------------- | ---- | -------------------------------------------- |
| **On the Calendar tab** (S11)  | 44 × 44, `medium` corners | Yes  | Month or week name, Today, Previous and Next |
| **In a sheet** (M02, M03, M04) | 40 × 40, `medium` corners | No   | Month name, Previous and Next                |

| Day              | Appearance                                                                                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Normal**       | `textPrimary`, no box                                                                                                                                      |
| **Today**        | Bold, with a 1 px `accent` outline. The same in a sheet                                                                                                    |
| **Chosen**       | `accent` fill with bold `onAccent` text. It looks the same when it is also today                                                                           |
| **Other month**  | `textFaint` and 14 instead of 16, so this month stands out. `textSecondary` while pressed. It can still be chosen                                          |
| **With tasks**   | A 4 px `accent` dot below the number, `onAccent` on the chosen day                                                                                         |
| **Pressed**      | `surfacePressed` fill, or `accentPressed` when chosen                                                                                                      |
| **Focused**      | 2 px `accent` outline with a 2 px gap                                                                                                                      |
| **Not possible** | 40% opacity, no response. Only where an earlier day makes no sense, such as End date. Previous is disabled too when the whole month before is not possible |

- **One dot** means one or more open tasks. The number is not shown, because the list below shows them. Completed tasks have no dot.
- **A repeating task** has a dot only on its current date.
- **The first day of the week** follows the phone's region, so the week may start on Monday, Sunday or Saturday.
- **Rows:** as many as the month needs, four to six. The first and last row are filled with days of the months beside it.
- **In a sheet,** the grid grows when a month needs six rows and keeps that height until the sheet closes. The arrows then move once at most while someone taps through the months.

**How the chosen day moves**

The chosen day is one box behind the numbers. When another day is chosen, it flows there with the liquid movement (section 7). The date and the tasks below change at once and do not wait.

| Moment            | What happens                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------- |
| **It leaves**     | The box becomes round, and most of it flows straight to the new day                       |
| **On the way**    | A part stays behind on a thread that gets thinner. On a long move the thread breaks       |
| **It arrives**    | The part left behind catches up and joins                                                 |
| **It settles**    | After a small wobble it is the box again                                                  |
| **Numbers in it** | `onAccent` exactly where the water covers them, and their own colour outside it. Dots too |

- **It flows** when both days are in the days shown: after a tap, Today, a chip or Enter. It is the same in a sheet.
- **To a day in another month or week** it does not flow. The new days slide in with the box already on its day. In a sheet too.
- **A tap while it moves** changes its direction from where it is. Nothing waits in a queue.
- **The first day chosen** in an empty calendar fades in within 100 ms. Choosing the same day again moves nothing.
- **Today's outline** stays in its place. Screen readers do not notice the water, and there is no vibration.
- **With reduced motion** the box changes place at once.

**Moving around**

| Action                         | On the Calendar tab                                                                                    | In a sheet                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ | -------------------------------- |
| **Tap a day**                  | Chooses it and shows its tasks below                                                                   | Chooses it. Done confirms        |
| **Tap a day of another month** | Chooses it and moves to that month                                                                     | The same                         |
| **Previous, Next or swipe**    | Moves one month or week, and chooses a day there, so the tasks always belong to a day that can be seen | Only looks. The chosen day stays |
| **Today**                      | Goes to today and chooses it                                                                           | Not there. Use the Today chip    |
| **Month or Week**              | Keeps the chosen day. Week shows the week around it                                                    | Not there                        |

- **The day chosen after moving** is today if it is in that month or week. Otherwise it is the 1st of the month, or the same weekday of the week.
- **Movement:** a new month or week slides in from the side it is on in 250 ms, 24 beside the old one, which leaves on the other side. They never lie over each other, and nothing fades. With a swipe both follow the finger, and a short swipe brings them back. The height changes along, so days never cover the title below. When the view changes to Week, the other rows close in 200 ms and the chosen week stays.
- **With reduced motion** the new days replace the old ones at once.
- **The name above the grid** is the month and year, such as "December 2026", or the days of the week, such as "21 to 27 December" and "28 December to 3 January".
- **Below the grid** is the full date as a section title with the number of tasks, then the tasks: those with a time first, in order, then the others. Rows show the time but not the date.
- **Nothing on that day:** the empty state with an Add task button. The round add button is then hidden.
- **Tasks added here** get the chosen day, shown as a selected chip in Add task.
- **Loading:** the month name and buttons stay, and after 300 ms loading shapes take the place of the days and tasks. Moving to another month shows its days at once; the dots follow.
- **With larger text** day numbers and names grow up to 150%. The boxes keep their size.
- **Keyboard:** the arrow keys move between days, and Enter chooses.
- **Screen readers** say "Tuesday 22 December, today, chosen, 3 tasks". After moving they say the new month or week.

#### Due date sheet

From top to bottom: the chips Today, Tomorrow and Next week, the calendar, a Time row, Done, and Remove due date.

- **It opens** at the chosen date. Without one it shows this month with no day chosen, and Time and Done are disabled until there is a date.
- **Next week** is the Monday of next week. On a Sunday that is also tomorrow, and then only Tomorrow is shown as chosen.
- **Chips and calendar show the same date.** Tapping a chip chooses that day and moves to its month. Choosing the same day in the calendar chooses the chip as well.
- **An earlier day** can be chosen. The task is then overdue at once.
- **Time** opens the time picker. Without a time the row says "None".
- **Done** saves the date and time together. Closing in another way changes nothing.
- **A second step,** such as Time, Custom or End date, goes back to the sheet it came from, also when it is closed without Done.
- **Remove due date** is there only when the task already has a date. It works at once and closes the sheet. The line below says what else goes: "This also removes the reminder", "the repeat" or "the reminder and repeat". If nothing else goes, there is no line.

#### Time picker

| Platform    | What it is                                         | How it closes                      |
| ----------- | -------------------------------------------------- | ---------------------------------- |
| **iOS**     | The wheel, in a sheet with its own title           | Done                               |
| **Android** | The clock, in a dialog: the hour, then the minutes | OK, or Cancel to keep the old time |

- They are the phone's own controls in Daymark's colours. Their type, sizes and movement are not changed.
- **12 or 24 hours** follows the phone. With 24 hours there is no AM and PM.
- **Minutes** go in steps of 5 on the wheel. If the time was set to another minute, such as 3:07 on Android, the wheel shows every minute, so opening it never changes the time.
- **It opens** at the time already set. Without one it opens at the next full hour for today, at 11:55 PM if there is none left, and at 9:00 AM for any other day.
- **Remove time** is a danger text button below Done. It is there only when a time is set and the time is optional. On Android it is in the Due date sheet, below the Time row.

#### Reminder sheet

Sheet rows (6.8) with the exact time on the right, so nobody has to calculate. It closes as soon as a row is tapped, except Custom.

| Task               | Choices                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------- |
| **With a time**    | None, At the time, 10 minutes before, 1 hour before, 1 day before, Custom                     |
| **Without a time** | None, On the day (9:00 AM), The day before (9:00 AM), Custom                                  |
| **Without a date** | The Reminder row on Task details is disabled and says "Needs a due date". The same for Repeat |

- **The line below the title** says what the times are based on: "Due today at 3:00 PM".
- **On another day than the task,** the row also shows the day: "Sun, 27 Dec, 3:00 PM".
- **A time that has passed** is disabled and says "Already passed".
- **Custom** opens a second step with a calendar, a Time row and Done. Days before today are not possible, and Done is disabled when the time has passed. Once set, the Custom row is chosen and shows the date and time beside its arrow.
- **The first reminder ever** shows D05 before the phone's own question. The choice is saved whatever the answer.
- **When the due date changes,** the reminder moves with it, but a custom one stays. If it would then be in the past, it is removed, and the Due date sheet says so above Done: "The reminder has passed and will be removed."
- **When a time is added or removed,** the reminder becomes the nearest choice: "1 day before" and "The day before" change into each other, and the others become "At the time" or "On the day".

#### Repeat sheet

Single choice (6.13) that ends with Done, because Weekly and End date hold more than one choice.

| Choice      | Value on the right                                      | What opens below it              |
| ----------- | ------------------------------------------------------- | -------------------------------- |
| **Never**   | None                                                    | Nothing. End date is hidden too  |
| **Daily**   | None                                                    | End date                         |
| **Weekly**  | "Every Tuesday", "Tue and Fri", "3 days" or "Every day" | The weekday picker, and End date |
| **Monthly** | "On day 22", or "Last day" for the 31st                 | End date                         |

- **Weekly** starts with the weekday of the due date.
- **The due date moves to another weekday:** if it was the only one chosen, the repeat moves with it. If there are more, they stay.
- **Monthly on the 29th, 30th or 31st** uses the last day of a shorter month, then goes back to its own day.
- **End date** opens a calendar with No end date and Done. Days before the due date are not possible. The end date itself still counts. If the due date moves past it, the end date moves along.

**Weekday picker:** seven round 40 buttons, each in a 48 touch area, in the order of the phone's week.

| State       | Appearance                                           |
| ----------- | ---------------------------------------------------- |
| **Off**     | 1 px `borderStrong` outline, letter in `textPrimary` |
| **On**      | `accent` fill, bold `onAccent` letter                |
| **Pressed** | `surfacePressed` fill, or `accentPressed` when on    |
| **Focused** | 2 px `accent` outline with a 2 px gap                |

- **At least one day stays on.** Tapping the last one does nothing, and screen readers say "At least one day is needed".
- Two days share the letter T and two share S. The value on the right names the days, and screen readers say the full name: "Tuesday, on".

**Contract: `Calendar`**

| Prop       | Values                                                                 | Required | Default |
| ---------- | ---------------------------------------------------------------------- | -------- | ------- |
| `value`    | The chosen date, or nothing. On the Calendar tab there is always one   | Yes      |         |
| `onChange` | Called with the new date                                               | Yes      |         |
| `place`    | `screen` or `sheet`. Decides the box size, Today, and what moving does | No       | `sheet` |
| `view`     | `month` or `week`. Only on a screen                                    | No       | `month` |
| `counts`   | The number of open tasks for each date. Only on a screen               | No       | No dots |
| `onMove`   | Called with the first and last day shown, so the screen can load tasks | No       |         |
| `earliest` | The first day that is possible                                         | No       | Any day |
| `testID`   | The name automated tests use                                           | No       |         |

**Contract: `TimePicker`**

| Prop       | Values                                        | Required | Default |
| ---------- | --------------------------------------------- | -------- | ------- |
| `title`    | Such as "Time" or "Summary time"              | Yes      |         |
| `value`    | A time, or nothing                            | Yes      |         |
| `startAt`  | The time it opens at when there is no `value` | No       | 9:00 AM |
| `onChange` | Called with the new time after Done or OK     | Yes      |         |
| `onRemove` | Given when the time is optional               | No       | None    |
| `onClose`  | Called when it closes without a change        | Yes      |         |
| `testID`   | The name automated tests use                  | No       |         |

**Contract: `WeekdayPicker`**

| Prop       | Values                                 | Required | Default |
| ---------- | -------------------------------------- | -------- | ------- |
| `value`    | The weekdays that are on, at least one | Yes      |         |
| `onChange` | Called with the new weekdays           | Yes      |         |
| `testID`   | The name automated tests use           | No       |         |

**Contract: `DueDateSheet`, `ReminderSheet` and `RepeatSheet`**

| Prop       | Values                                                                                          | Required | Default |
| ---------- | ----------------------------------------------------------------------------------------------- | -------- | ------- |
| `task`     | The due date, time, reminder and repeat, saved or not                                           | Yes      |         |
| `onChange` | Called once with everything that changed, so a removed date takes its reminder and repeat along | Yes      |         |
| `onClose`  | Called when the sheet closes                                                                    | Yes      |         |
| `testID`   | The name automated tests use                                                                    | No       |         |

**Decided inside, never passed in**

- Colours, sizes, dots, movement and reduced motion
- Today's date, the first day of the week, 12 or 24 hours, and the names of months and days: all from the phone
- Wheel or clock
- The exact reminder times, what has already passed, and the text of the values
- Keeping chips and calendar on the same date

**Decided by the screen, never by the component**

- The tasks below the calendar, and remembering Month or Week
- Asking for permission to send notifications
- Saving, and moving the task to its new day

**Not allowed**

- Typing a date or a time in a text field
- A calendar in a small menu or popup. It is always on a screen or in a sheet
- Colours or numbers on days for lists, priorities or overdue tasks. There is one dot
- A time without a date, or a reminder or repeat without a due date

```tsx
<Calendar place="screen" view={view} value={day} onChange={setDay} counts={openTasks} onMove={loadTasks} />
<Calendar value={endDate} onChange={setEndDate} earliest={task.dueDate} />
<TimePicker title="Summary time" value={summaryTime} onChange={setSummaryTime} onClose={close} />
<WeekdayPicker value={days} onChange={setDays} />
<DueDateSheet task={task} onChange={update} onClose={close} />
```

### 6.8 Sheets, modals and dialogs

- **Bottom sheet:** `surfaceRaised`, `sheet` top corners, a 32 × 4 handle, `heading` title. It is as tall as its content up to 90% of the screen, then scrolls. It moves above the keyboard.
- **Sheet row (M02 to M06, M10, M11):** 52 high with a `border` line between rows. An optional icon on the left, the name in `body`, and an optional value in `textSecondary` on the right. The chosen row uses `bodyStrong` in `accent` with a tick. A row that opens another step ends with an arrow. Delete uses `danger` for its icon and text.
- **Choice that is not possible:** the row is disabled and says why, such as "Already passed" for a reminder time.
- **Sheets that need Done:** Due date, Repeat, and Sort and filter hold more than one choice, so they end with a primary Done button. The other sheets close as soon as a row is tapped.
- **Colour picker (M07):** the eight list colours as 32 circles in rows of four, each with its name in `label`. The chosen one has a tick, a 2 px `accent` ring and its name in bold `accent`.
- **Icon picker (M07):** twelve icons in rows of six, each in a 48 square: house, briefcase, person, cart, heart, book, paper plane, leaf, gift, car, music, tag. The chosen one has `accentSoft` fill and a 2 px `accent` outline.
- **Edit list (M07):** the same form as New list, with Delete list as a danger text button at the bottom. It opens D02.
- **Sort and filter (M08):** sort order as sheet rows, priorities as chips (more than one can be chosen), a Show completed switch, then Done and a Reset text button.
- **Due date, Reminder and Repeat (M02 to M04):** see 6.7.
- **Full modal:** covers the screen, with Cancel on the left, title in the centre and Save on the right. Save is disabled until the form is valid.
- **Dialog:** `surfaceRaised`, `sheet` corners, 16 from the screen edges, padding 24, `heading` title that names the thing affected, one short sentence, then buttons stacked at full width.
- In a dialog, the button for the dangerous choice says exactly what happens, such as "Delete list and 12 tasks". It is never just "OK" or "Yes".
- The phone's own permission prompts are shown as each platform draws them.

### 6.9 Messages

- **Toast:** `surfaceRaised` with a 1 px `border`, 16 above the tab bar, message plus one text button, 56 high with `large` corners. One toast at a time; a new one replaces the old. On screens without the tab bar it sits 16 above the bottom safe area.
- **Toast and add button:** while a toast shows, the add button moves up to 16 above it, so neither covers the other.
- **Banner:** a card below the header with `large` corners and a soft fill, holding an icon, `textPrimary` text and an optional action. A short action such as Retry sits on the right. A longer one such as Open settings goes under the text.
- **Notifications off (B03)** also shows at the top of Notification settings, because the switches there have no effect until the phone allows notifications.

| Banner                   | Background    | Icon and action |
| ------------------------ | ------------- | --------------- |
| Offline (B01)            | `warningSoft` | `warning`       |
| Offline, account screens | `warningSoft` | `warning`       |
| Not synced (B02)         | `dangerSoft`  | `danger`        |
| Notifications off (B03)  | `warningSoft` | `warning`       |

On account screens the offline banner says "You're offline. Reconnect to log in." (or "to change your password" on S17), and buttons that need a connection are disabled.

- **In-app reminder (B04):** a floating card at the top, 8 from the screen edges, with the bell icon, task title, time, Mark done (primary) and Snooze 10 min (secondary) side by side.
- **System notification:** the app icon, task title, due time, and the Mark done and Snooze buttons, drawn as each platform shows them.
- **Notification row (S14):** icon by type (bell for a reminder, circled tick for a daily summary, person for an account alert), title, one line of detail and time. Unread rows use `accentSoft`, a bold title and an `accent` dot.
- **Notifications screen (S14):** rows are grouped under Today, Yesterday and Earlier. Above them are the unread count and a Mark all as read text button.

### 6.10 Attachments

- **Photo:** a row 72 high with a 48 × 48 thumbnail (`small` corners), file name and size in `label`.
- **File:** the same row, with a type icon on `accentSoft` in place of the thumbnail, file name and size in `label`.
- **Uploading:** progress ring in `accent` and Cancel. **Waiting:** cloud icon in `warning` with "Waiting to upload". **Failed:** `danger` icon with Retry.
- **Refused:** the same row as Failed, with the reason and Remove in place of Retry: "41 MB. The limit is 25 MB." or "This type can't be added." Refused files are not uploaded and do not count towards the number of attachments.
- **Viewer (S22):** black background in both themes, with text and icons in the dark theme's colours. Close and the file name are at the top, Share and Delete at the bottom. A file not yet opened on this phone shows "Connect to see this file" when offline, with Share disabled.

### 6.11 Loading, empty and error states

- **Loading:** shapes in `surfacePressed`, matching the real layout. They appear only after 300 ms, so quick loads do not flicker.
- **Empty:** drawing, `heading`, one `label` sentence and one button, centred.
- **Error:** the same layout, with what happened and a Try again button.

### 6.12 Dropdown

A dropdown is a field that opens a bottom sheet with the choices. It never opens a small menu under the field, because that gets cut off by the keyboard and the edge of the screen. The component is called `SelectField`.

Every state: [light](components/dropdown-light.png) and [dark](components/dropdown-dark.png).

![Dropdown in light mode](components/dropdown-light.png)

**When to use it**

| Situation                            | Use                                     |
| ------------------------------------ | --------------------------------------- |
| A form with a label above each field | Dropdown                                |
| A settings card or Task details      | A row with the value and an arrow (6.5) |
| Add task and filters                 | Chips (6.6)                             |
| Only two choices, on or off          | Switch                                  |

All of them open the same kind of sheet. No approved screen uses the field yet: they use rows and chips.

**The field**

It has the same label, box, sizes, colours and line below as a text field (6.3). Only these differ:

- An arrow pointing down on the right, 20 wide, in `textSecondary`.
- The icon of the chosen item before its text, 20 wide, if the choices have icons.
- **Several chosen:** the names with commas, such as "Medium, High". If they do not fit, the number: "4 chosen".

| State         | Appearance                                                                   |
| ------------- | ---------------------------------------------------------------------------- |
| **Empty**     | Placeholder in `textSecondary`, such as "Choose a list"                      |
| **Chosen**    | The choice in `textPrimary`                                                  |
| **Pressed**   | `surfacePressed` fill                                                        |
| **Open**      | 2 px `accent` outline while the sheet is open. Keyboard focus looks the same |
| **Error**     | 2 px `danger` outline, with an alert icon and a message below                |
| **Disabled**  | Label and box at 40% opacity. The reason is visible nearby                   |
| **Read-only** | Label and text, without a box or arrow                                       |

**The sheet**

It follows the sheet and sheet row rules in 6.8, with the field's label as its title.

| Case                 | What the sheet shows                                                                                                                |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **One choice**       | Rows with a tick on the chosen one. Tapping a row chooses it and closes the sheet                                                   |
| **Several choices**  | "Choose one or more" under the title. Tapping a row adds or removes its tick. A primary Done button closes it                       |
| **Optional field**   | "None" as the first row                                                                                                             |
| **Not possible now** | The row is disabled and says why on the right, such as "Already passed"                                                             |
| **More than 10**     | A search field above the rows. It is not focused at first, so the keyboard does not hide the choices                                |
| **Nothing found**    | "No matches for" and the words typed                                                                                                |
| **Loading**          | Three rows of loading shapes after 300 ms. On a sheet they use `border`, because `surfacePressed` is hard to see there in dark mode |
| **Could not load**   | "Couldn't load the choices" with a Try again text button                                                                            |
| **No choices yet**   | One sentence, and the action row if there is one                                                                                    |
| **Action row**       | One last row in `accent` with a plus icon, such as New list                                                                         |

**Behaviour**

- The sheet opens with the chosen row in view.
- **Closing without choosing** (swipe down, tap outside or Android's back button) keeps the old choice. With several choices, new ticks count only after Done.
- After the sheet closes, focus returns to the field.
- An error goes away as soon as something is chosen. A required field that is still empty shows its error only after the main button is tapped.
- Long names wrap to two lines in the sheet, and end with "…" in the field.
- The order never changes while the sheet is open. Chosen rows do not jump to the top.
- Screen readers say the label, the choice and that it opens a list: "List, Work, opens a list of choices". In the sheet they say which row is chosen.

**Contract: `SelectField`**

| Prop                                                          | Values                                                               | Required               | Default                 |
| ------------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------- | ----------------------- |
| `label`                                                       | The words above the field, also the title of the sheet               | Yes                    |                         |
| `options`                                                     | The choices, in the order they are shown                             | Yes                    |                         |
| `value`                                                       | The `id` of the choice, or nothing. With `multiple`, a list of `id`s | Yes                    |                         |
| `onChange`                                                    | Called with the new value                                            | Yes, unless `readOnly` |                         |
| `multiple`                                                    | Yes or no                                                            | No                     | No                      |
| `placeholder`                                                 | Such as "Choose a list"                                              | No                     | "Choose"                |
| `action`                                                      | The text of the last row and what happens on tap                     | No                     | None                    |
| `loading`                                                     | Yes or no                                                            | No                     | No                      |
| `onRetry`                                                     | Given when loading failed. Shows the message and Try again           | No                     | None                    |
| `emptyText`                                                   | The sentence when there are no choices                               | No                     | "Nothing to choose yet" |
| `hint`, `error`, `optional`, `disabled`, `readOnly`, `testID` | The same as `TextField`                                              | No                     | The same                |

**Each option**

| Part          | Values                                                                                                  | Required |
| ------------- | ------------------------------------------------------------------------------------------------------- | -------- |
| `id`          | A value that never changes, not shown                                                                   | Yes      |
| `text`        | The name                                                                                                | Yes      |
| `icon`        | A name from the icon set. Either all options have one or none do                                        | No       |
| `listColour`  | One of the eight list colour names, for the icon. Allowed because the user picked it; it is not a style | No       |
| `detail`      | Short text on the right, such as "3:00 PM"                                                              | No       |
| `notPossible` | The reason, such as "Already passed". It disables the row and replaces `detail`                         | No       |

**Decided inside, never passed in**

- The look of the field and the sheet, and the tick
- Opening and closing, and when Done is needed
- When search appears, and searching the names
- Changing names to "4 chosen" when they do not fit

**Not allowed**

- `optional` together with `multiple`: choosing nothing already means none
- `loading` together with `onRetry`
- A dropdown inside another dropdown's sheet

```tsx
<SelectField label="List" options={lists} value={listId} onChange={setListId} placeholder="Choose a list"
  action={{ text: "New list", onPress: openNewList }} />
<SelectField label="Priority" options={priorities} value={chosen} onChange={setChosen} multiple />
```

### 6.13 Checkbox and single choice

The shape says what a tap means:

| Component                        | Looks                               | Means                                |
| -------------------------------- | ----------------------------------- | ------------------------------------ |
| **Task checkbox** `TaskCheckbox` | Circle, green when ticked           | "I did this"                         |
| **Checkbox** `Checkbox`          | Square, blue when ticked            | "I want this". Several can be ticked |
| **Single choice** `ChoiceList`   | Rows, a blue tick on the chosen one | "This one". Exactly one is chosen    |

Every state: [light](components/checkbox-light.png) and [dark](components/checkbox-dark.png).

![Checkbox and single choice in light mode](components/checkbox-light.png)

**When to use something else**

| Situation                                           | Use                                   |
| --------------------------------------------------- | ------------------------------------- |
| A setting that works at once, such as Daily summary | Switch                                |
| Short filters side by side, such as priorities      | Chips (6.6)                           |
| A choice inside a form with other fields            | Dropdown (6.12)                       |
| Several choices in a sheet                          | Sheet rows with ticks and Done (6.12) |

There are no round radio buttons, because next to round task checkboxes they would look like tasks. No approved screen uses the square checkbox yet.

#### Task checkbox

A 24 × 24 circle in the middle of a touch area at least 48 high and wide. Used for tasks and subtasks.

| State        | Appearance                                                                  |
| ------------ | --------------------------------------------------------------------------- |
| **Not done** | 2 px `borderStrong` outline, empty inside                                   |
| **Done**     | `success` fill with an `onSuccess` tick, 16 wide                            |
| **Pressed**  | A 40 wide `surfacePressed` circle behind it. The row itself does not change |
| **Focused**  | 2 px `accent` outline around the circle, with a 2 px gap                    |

It has no disabled, busy or error state: completing a task always works, also offline.

**What happens on tap**

1. The circle fills and the tick appears in 240 ms, with a light vibration. The title turns `textSecondary` with a line through it.
2. The "Task completed" toast with Undo appears at once.
3. The task stays in place for 600 ms. Another tap in that time makes it not done again and removes the toast.
4. Then it moves to Completed. Undo in the toast puts it back exactly as it was.

- **Tapping a completed task** makes it not done and moves it back to its section. There is no toast.
- **Subtasks** are ticked in place. They do not move and have no toast, because another tap undoes it.
- **Only the circle** completes a task. A tap on the rest of the row opens the task.
- **With reduced motion** the tick appears without the bounce.
- **Screen readers** say the title and the state: "Send the invoice, checkbox, not ticked".

#### Checkbox

A 24 × 24 square with `small` corners, 12 before its label. The whole row can be tapped and is at least 48 high.

| State          | Appearance                                                                   |
| -------------- | ---------------------------------------------------------------------------- |
| **Not ticked** | 2 px `borderStrong` outline, empty inside. Label in `body`                   |
| **Ticked**     | `accent` fill with an `onAccent` tick. The label does not change             |
| **Pressed**    | A 40 wide `surfacePressed` circle behind the square                          |
| **Focused**    | 2 px `accent` outline around the square, with a 2 px gap                     |
| **Error**      | 2 px `danger` outline, with an alert icon and a message below                |
| **Disabled**   | Square and label at 40% opacity, ticked or not. The reason is visible nearby |

- **Extra line:** an optional line in `label` and `textSecondary` under the label.
- **Long labels** wrap. The square stays level with the first line.
- **Several together** are a `CheckboxGroup`: a label above in `label`, one row each, and one error for the whole group below.
- Ticking changes nothing by itself. It counts when the form's main button is tapped.
- An error goes away as soon as a box is ticked or unticked.
- A checkbox never starts ticked if it agrees to something for the user.

#### Single choice

Rows at least 52 high with a `border` line between them, in a sheet or in a card on a screen. Best for two to six choices.

| State            | Appearance                                                                           |
| ---------------- | ------------------------------------------------------------------------------------ |
| **Not chosen**   | Name in `body`                                                                       |
| **Chosen**       | Name in `bodyStrong` and `accent`, with an `accent` tick on the right                |
| **Pressed**      | `surfacePressed` behind the whole row                                                |
| **Focused**      | 2 px `accent` outline just inside the row                                            |
| **Not possible** | 40% opacity, with the reason on the right, such as "Already passed"                  |
| **Disabled**     | The whole list at 40% opacity                                                        |
| **Error**        | An alert icon and a message below the list, when a choice is needed and none is made |

- **Tapping another row** moves the tick. Tapping the chosen row keeps it: a choice cannot be removed by tapping it. If choosing nothing is allowed, "None" is a row.
- **In a sheet** the sheet closes after the tap, unless it ends with Done, such as Sort and filter.
- **In a card** the change works at once and nothing closes.
- **Screen readers** say the name, whether it is chosen, and its place: "Dark, not chosen, 3 of 3".

**Contract: `TaskCheckbox`**

| Prop       | Values                                                | Required | Default |
| ---------- | ----------------------------------------------------- | -------- | ------- |
| `title`    | The task's title, for screen readers. It is not drawn | Yes      |         |
| `done`     | Yes or no                                             | Yes      |         |
| `onChange` | Called with the new yes or no                         | Yes      |         |
| `testID`   | The name automated tests use                          | No       |         |

**Contract: `Checkbox`**

| Prop       | Values                                              | Required | Default |
| ---------- | --------------------------------------------------- | -------- | ------- |
| `label`    | The words beside the square                         | Yes      |         |
| `checked`  | Yes or no                                           | Yes      |         |
| `onChange` | Called with the new yes or no                       | Yes      |         |
| `detail`   | One extra line under the label                      | No       | None    |
| `error`    | The message. If there is one, the error state shows | No       | None    |
| `disabled` | Yes or no                                           | No       | No      |
| `testID`   | The name automated tests use                        | No       |         |

**Contract: `ChoiceList` and `CheckboxGroup`**

| Prop          | Values                                                                                 | Required | Default |
| ------------- | -------------------------------------------------------------------------------------- | -------- | ------- |
| `label`       | What is being chosen, shown above                                                      | Yes      |         |
| `options`     | The same options as `SelectField` (6.12)                                               | Yes      |         |
| `value`       | `ChoiceList`: one `id`, or nothing. `CheckboxGroup`: a list of `id`s                   | Yes      |         |
| `onChange`    | Called with the new value                                                              | Yes      |         |
| `labelHidden` | Yes or no. For a sheet whose title already says it. Screen readers still say the label | No       | No      |
| `error`       | The message below                                                                      | No       | None    |
| `disabled`    | Yes or no, for all of them                                                             | No       | No      |
| `testID`      | The name automated tests use                                                           | No       |         |

**Decided inside, never passed in**

- Shape, size, colours, tick and touch area
- The tick's movement, the vibration, and reduced motion
- What screen readers say about the state

**Decided by the screen, never by the component**

- The toast, Undo, the 600 ms wait and moving the task. `TaskCheckbox` only says that it was tapped
- Closing the sheet after a choice

**Not allowed**

- A checkbox without a label or title
- A square checkbox for a task, or a round one for a choice
- A `ChoiceList` with only one option

```tsx
<TaskCheckbox title={task.title} done={task.done} onChange={(done) => setDone(task.id, done)} />
<Checkbox label="Morning summary" checked={morning} onChange={setMorning} />
<ChoiceList label="Appearance" labelHidden options={themes} value={theme} onChange={setTheme} />
```

### 6.14 Switch

A row with a name on the left and a switch on the right. It turns one thing on or off, and it works at once: there is no Save button.

Every state: [light](components/switch-light.png) and [dark](components/switch-dark.png). To try it, open [switch-try.html](components/switch-try.html) in a browser.

![Switch in light mode](components/switch-light.png)

**When to use something else**

| Situation                                            | Use                                         |
| ---------------------------------------------------- | ------------------------------------------- |
| Saying yes to something in a form with a main button | Checkbox (6.13)                             |
| Finishing a task                                     | Task checkbox (6.13)                        |
| Two named choices, such as Month and Week            | Segmented control (6.6)                     |
| Something the user cannot turn off                   | A row that says "Always on", with no switch |

**Kinds**

| Kind                | Looks                                                      | Used for                               |
| ------------------- | ---------------------------------------------------------- | -------------------------------------- |
| **Name only**       | One row, 52 high                                           | Show completed in Sort and filter      |
| **With extra line** | One line of `label` text in `textSecondary` under the name | Task reminders, Daily summary          |
| **With icon**       | A 20 wide `textSecondary` icon, 12 before the name         | Settings groups. No screen uses it yet |

There is one size. The switch is 52 × 32 with `full` corners, and its round knob is 24 wide, 4 from the edge.

**States**

| State        | Appearance                                                               |
| ------------ | ------------------------------------------------------------------------ |
| **Off**      | `borderStrong` fill, knob in `onAccent` on the left                      |
| **On**       | `accent` fill, knob in `onAccent` on the right. The name does not change |
| **Pressed**  | `surfacePressed` behind the whole row                                    |
| **Focused**  | 2 px `accent` outline just inside the row                                |
| **Disabled** | The row at 40% opacity, on or off. The reason is visible nearby          |

It has no busy or error state. The change is saved on the phone first and syncs later, so it also works offline. If syncing fails, the "Not synced" banner (6.9) says so.

**Behaviour**

- **The whole row** can be tapped, not only the switch. A short slide across the switch counts as a tap.
- **On tap** the knob flows to the other side like water (section 7), and the switch changes colour in 200 ms, with a light vibration. There is no toast, because another tap undoes it.
- **While it flows** the knob never leaves the switch, and it is round again when it stops. The setting itself changes at once.
- **With reduced motion** the knob does not flow. It changes side at once.
- **Settings that belong to a switch** sit under it in the same card. They show only while it is on, open and close in 200 ms, and keep their value while hidden. Example: Summary time under Daily summary.
- **In a sheet that ends with Done**, the change counts after Done, like the other choices there. Closing the sheet another way keeps the old setting.
- **When the phone does not allow notifications**, the switch still shows what the user chose. It is not disabled, and the banner above says what to do.
- **The name says what is on**, such as "Daily summary". It never changes with the state, and never says "Turn on" or "Don't".
- **Long names** wrap. The switch stays in the middle of the name's lines, and at least 16 away from them. The row grows, with at least 10 above and below.
- **Both platforms** use this same switch, not the phone's own.
- **Screen readers** say the name, the kind, the state and the extra line: "Daily summary, switch, on. What is due today and what is overdue."

**Contract: `SwitchRow`**

| Prop       | Values                                                          | Required | Default |
| ---------- | --------------------------------------------------------------- | -------- | ------- |
| `label`    | The name of the setting                                         | Yes      |         |
| `on`       | Yes or no                                                       | Yes      |         |
| `onChange` | Called with the new yes or no                                   | Yes      |         |
| `detail`   | One extra line under the name                                   | No       | None    |
| `icon`     | A name from the icon set, such as `bell`. Shown before the name | No       | No icon |
| `disabled` | Yes or no                                                       | No       | No      |
| `testID`   | The name automated tests use                                    | No       |         |

**Decided inside, never passed in**

- Size, shape, colours, knob and touch area
- The movement, the vibration, and reduced motion
- What screen readers say about the state

**Decided by the screen, never by the component**

- Saving the setting, and asking for notification permission (D05)
- Showing the settings that belong to it
- Waiting for Done in a sheet

**Not allowed**

- A switch without a name
- The words "On" or "Off" beside the switch
- A switch that starts something, such as deleting or logging out. That is a button
- A switch that needs a Save button

```tsx
<SwitchRow label="Show completed" on={showCompleted} onChange={setShowCompleted} />
<SwitchRow label="Daily summary" detail="What is due today and what is overdue." on={summary} onChange={setSummary} />
```

## 7. Motion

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

### Liquid movement

One mark that moves between places flows there like water. It is the same movement everywhere: 520 ms, ease in. It starts slowly and arrives fast.

| Where                       | What flows                    |
| --------------------------- | ----------------------------- |
| **Switch** (6.14)           | The knob                      |
| **Segmented control** (6.6) | The highlight behind the name |
| **Page dots** (6.1)         | The bar                       |
| **Calendar** (6.7)          | The box behind the chosen day |

- **The steps:** the mark becomes round and stretches. A part stays behind on a thread that gets thinner, catches up and joins. After a small wobble the mark has its own shape again. On a long way the thread breaks.
- **The size follows the mark.** A small knob makes small water, so the steps look the same.
- **The result does not wait.** The setting, view or day changes at once.
- **A tap on the way** turns it round from where it is. Nothing waits in a queue.
- **With reduced motion** the mark changes place at once.
- **Not for** marks that only appear or change colour, such as ticks, chips and tabs, or for whole pages, rows and sheets.
- **For developers:** build it once and share it. The mark travels with `cubic-bezier(0.42, 0, 1, 1)` in the first 68% of the time, and the part left behind follows with the same curve from 24% to 84%. The rest of the time is for settling. React Native's own animations cannot draw this shape. It needs a drawing library, such as React Native Skia, and a test on a slower Android phone first.

## 8. iOS and Android

Both platforms share the same layout, colours and components. Only these differ:

|                                        | iOS                                     | Android                               |
| -------------------------------------- | --------------------------------------- | ------------------------------------- |
| **Going back**                         | Back arrow and swipe from the left edge | Back arrow and the system back action |
| **Header title**                       | Centred                                 | Left, beside Back                     |
| **Time picker**                        | iOS wheel                               | Android clock                         |
| **Permission prompt and notification** | iOS style                               | Android style                         |
| **System buttons**                     | None                                    | Back, home and recent, 48 high        |
| **Press feedback**                     | Colour change                           | Ripple                                |

## 9. Writing style

- Use plain, short sentences. Buttons start with a verb: "Add task", "Delete list".
- Say what happened and what to do next: "Couldn't upload the photo. Check your connection and try again."
- Do not blame the user, make jokes in errors or talk down to them.
- Be specific instead of cheering: "4 to go", not "Great job!"
- Empty screens invite the next step: "Nothing planned for this day. Add a task to get started."

## 10. Do and don't

| Do                                                      | Don't                                            |
| ------------------------------------------------------- | ------------------------------------------------ |
| Use blue for things the user can act on                 | Use blue as decoration                           |
| Use green for progress and done                         | Use green for ordinary buttons                   |
| Pair every colour with an icon, word or shape           | Rely on red or green alone                       |
| Group a section's tasks in one block with divider lines | Put cards inside cards                           |
| Keep praise short and factual                           | Add confetti, stars, streaks or mascots          |
| Use the darker shades listed here for text              | Use pale sky, coral or light grey for small text |

## 11. Changes from Skylearn

| Skylearn                                                                       | Here                                                      | Why                                                                           |
| ------------------------------------------------------------------------------ | --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Made for children aged 5 to 14                                                 | Made for adults                                           | The PRD's users are professionals, students and people building routines      |
| Light only                                                                     | Light first, plus a navy dark theme                       | The PRD includes both                                                         |
| Sky blue `#3B82F6` buttons with white text                                     | The darker blue `#1D4ED8`; sky blue is the accent in dark | White on sky blue is about 3.7:1, too weak for button text                    |
| Pale coral for errors                                                          | Deeper red                                                | Coral is unreadable as small text on white, and deleting needs a clear signal |
| Yellow for rewards                                                             | Left out                                                  | There are no rewards                                                          |
| No warning colour                                                              | Orange added                                              | Needed for offline messages and medium priority                               |
| Hubot Sans, with Nunito as a fallback                                          | Nunito                                                    | One rounded heading font on both platforms                                    |
| Body text 18, buttons 64 high, touch areas 56                                  | 16, 48 and 48                                             | Fits more tasks on a phone and still meets touch size rules                   |
| Stars, streaks, confetti, mascots, quizzes, reading tools                      | Left out                                                  | They belong to a children's learning app                                      |
| Rounded cards, green progress, readable font, gentle motion, encouraging words | Kept                                                      | They are what makes the style friendly                                        |
