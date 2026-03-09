# Task Tracker — Architecture & Development Plan

## 1. Project Overview

**Task Tracker** is a small mobile app that lets users manage a list of tasks. It is built with Expo, React Native, and TypeScript, with an emphasis on clean structure and simple architecture.

### Core Features

- **View a list of tasks** — Display all tasks with title and completion state.
- **Create a new task** — Add tasks via an input and button; empty/whitespace-only entries are rejected.
- **Mark tasks complete/incomplete** — Toggle completion with a checkbox per task.
- **Filter tasks** — Tabs: **All** | **Active** | **Completed**.
- **Persist tasks locally** — Use AsyncStorage so tasks survive app restarts.

---

## 2. Tech Stack

| Technology | Purpose |
|------------|---------|
| **React Native** | Cross-platform UI |
| **Expo** | Tooling, build, and dev experience |
| **TypeScript** | Type safety and maintainability |
| **AsyncStorage** (`@react-native-async-storage/async-storage`) | Local persistence |

No Redux or heavy state libraries. Optional lightweight utilities only if needed.

---

## 3. Folder Structure (High Level)

```
src/
  app/                 # Expo Router screens
  components/          # Reusable + task-specific components
  theme/              # Central theme (colors, light/dark, provider)
  hooks/              # Custom hooks (e.g. useTasks, useTheme)
  types/              # Shared TypeScript types
  constants/          # Storage key, etc.
```

---

## 4. Component Architecture

### Reusable (small, testable)

| Component | Responsibility |
|-----------|----------------|
| **Button** | Pressable button using theme colors; accepts label, onPress, variant (e.g. primary/secondary). |
| **TextInput** | Themed text input; value, onChangeText, placeholder, optional error state. |
| **Container** | Layout wrapper (SafeArea + padding) for screens; uses theme background. |

### Task-specific

| Component | Responsibility |
|-----------|----------------|
| **TaskItem** | Renders one task: checkbox (completed state) + title. Calls onToggle and uses theme. |
| **TaskInput** | Input field + “Add” button; validates (trim, non-empty) and calls onAdd; shows validation feedback. |
| **TaskList** | Renders list of tasks (FlatList); receives filtered tasks and toggle handler. |
| **FilterTabs** | “All” / “Active” / “Completed” selector; receives current filter and onFilterChange. |
| **EmptyState** | Shown when there are no tasks (or no tasks for current filter); short message + optional icon. |

Components use theme values (no hardcoded colors) and co-located StyleSheet files where specified.

---

## 5. State Management

**React state + hooks only** (no Redux).

- **`tasks`** — Array of `Task` (id, title, completed). Source of truth.
- **`filter`** — `'all' | 'active' | 'completed'`. Which tab is selected.
- **Derived state** — `filteredTasks` computed from `tasks` and `filter` (e.g. in component or small helper).
- **Persistence** — Load from AsyncStorage on mount; save to AsyncStorage whenever `tasks` changes (e.g. in a `useEffect`).

Optional: custom hook `useTasks()` that returns `{ tasks, addTask, toggleTask, loadTasks }` and encapsulates AsyncStorage read/write for clarity.

---

## 6. Local Storage Strategy

- **Key:** `TASKS_STORAGE_KEY` (e.g. `'@TaskTracker:tasks'`).
- **Format:** JSON array of `{ id: string, title: string, completed: boolean }`.

**Load on app start**

- In the main screen (or a hook), on mount call `AsyncStorage.getItem(TASKS_STORAGE_KEY)`.
- Parse JSON; if valid array, set `tasks` state; otherwise default to `[]`.

**Save on change**

- Whenever `tasks` is updated (add, toggle, or any future mutation), run `AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))` (e.g. in `useEffect` that depends on `tasks`).

---

## 7. Validation

- **Trim whitespace** — Before adding a task, use `title.trim()`.
- **Reject empty** — If `trim()` result is `''`, do not add; show user feedback (e.g. “Task title cannot be empty” or highlight input).
- **No duplicate validation** in scope; keep logic minimal.

---

## 8. UI States

- **Empty task list** — Show `EmptyState` (“No tasks yet” or “No active tasks” depending on filter).
- **Creating tasks** — TaskInput handles loading/disabled state if needed; otherwise immediate add.
- **Completed tasks** — Rendered with distinct style (e.g. strikethrough, muted color) in TaskItem.
- **Validation errors** — Message or border/error state on TaskInput when user submits empty.

---

## 9. Theming System

- **Light Mode / Dark Mode** — Driven by system (or explicit toggle later); app respects `useColorScheme()`.
- **Central theme configuration:**
  - `theme/colors.ts` — Base color tokens (e.g. primary, background, text, border).
  - `theme/lightTheme.ts` — Light palette.
  - `theme/darkTheme.ts` — Dark palette.
  - `theme/ThemeProvider.tsx` — Provides current theme (and optionally setTheme) via React context; components consume via `useTheme()`.
- All UI uses theme values (no hardcoded hex in components).

---

## 10. Styling Approach

- **StyleSheet in separate files** where applicable:
  - Example: `components/TaskItem/TaskItem.tsx` + `TaskItem.styles.ts`.
- Prefer named styles (e.g. `styles.container`, `styles.title`) over inline styles.
- Reusable components (Button, TextInput, Container) can have their own `.styles.ts` or a shared `components/ui/` folder.

---

## 11. Reusability Guidelines

- **Small components** — Single responsibility; easy to reason about and test.
- **Button** — Used for “Add” and any future actions; accepts children or label.
- **TextInput** — Used in TaskInput; can be reused for future forms.
- **Container** — Consistent padding and safe area across screens.

---

## 12. Performance Considerations

- **FlatList** for the task list (not ScrollView + map) to virtualize long lists.
- **React.memo** on TaskItem (and optionally TaskList) to avoid unnecessary re-renders when only one task toggles.
- Keep state updates and AsyncStorage writes straightforward; no heavy logic on each keystroke.

---

## 13. README Plan

The final **README.md** will include:

- **Project description** — What the app does and target stack (Expo, React Native, TypeScript).
- **Setup** — `npm install`, `npx expo start`, and how to run on device/simulator.
- **Libraries used** — Expo, React Native, AsyncStorage, and why each is chosen.
- **Architecture overview** — Short summary of components, state, theme, and persistence.
- **Future improvements** — e.g. delete task, edit task, categories, or sync.

---

## Implementation Order

1. Theme system (colors, light/dark, ThemeProvider).
2. Reusable UI: Button, TextInput, Container.
3. Types and constants (Task, TASKS_STORAGE_KEY).
4. Task components: TaskItem, TaskInput, TaskList, FilterTabs, EmptyState.
5. Main screen: state, filtering, persistence (load/save), validation.
6. Wire app entry/layout to ThemeProvider and main task screen.
7. README and final checks.
