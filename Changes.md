# TaskNest Productivity System Improvements

## Investigation findings

The original Productivity Score combined two unrelated sources of truth. Creating a task added five points to a stored `Score` row, completing a task added ten more points, and the score endpoint then added a dynamic momentum bonus based on the number of completed tasks. Deleting a task did not reduce the stored score. As a result, the same task state could produce different scores depending on the sequence of actions that created it.

The client requirement also said that important tasks should influence productivity, but the `Task` model had no importance field and the UI had no way to mark a task as important.

## Interpretation of the vague requirement

I interpreted “important tasks” as tasks that have greater impact on the user’s day and therefore deserve greater weight in the score. I chose a simple, explainable model rather than a hidden streak or momentum formula:

- A normal task is worth one point.
- An important task is worth two points.
- The score is the percentage of weighted points completed, normalized to a 0–100 scale.
- With no tasks, the score is 0.

This means the score is a pure function of the current task list. Completing, uncompleting, marking important, unmarking important, or deleting a task immediately changes the score in an understandable way.

## Implemented improvements

The Prisma `Task` model now includes `important Boolean @default(false)`. The task creation form includes an **Important task** checkbox, and each task card has a star control to toggle importance after creation. The existing task endpoints remain in place, while the `POST /tasks` and `PATCH /tasks/:id` payloads now accept the new field.

The score controller no longer reads or mutates the stored `Score` value. It fetches the current task state and returns the weighted score together with completed-task counts and important-task counts. The dashboard explains the formula directly, shows a progress bar, and displays the important-task completion breakdown.

## Why this improves the system

The new implementation directly maps the vague requirement to visible product behavior. Users can identify important work, see exactly how it contributes to their score, and understand which action will improve their progress. The score is deterministic, bounded, and reversible, so it cannot drift because of historical API call order. The implementation also avoids adding a new service or unnecessary dependency.

## Database and deployment notes

After pulling the changes, run the Prisma migration against the configured PostgreSQL database:

```bash
cd server
npx prisma migrate dev --name add-important-task
npx prisma generate
npm install
npm start
```

Then install and build the frontend:

```bash
cd client
npm install
npm run build
```

The deployed frontend should point its API service URL at the deployed backend. Deployment links can be added below after the hosting services are configured:

- **Frontend Deployment Link:** Pending deployment credentials
- **Backend Deployment Link:** Pending deployment credentials
