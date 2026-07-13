# Task Tracker CLI

A simple command-line task tracker built with Node.js. Add, update, delete, and track the status of your tasks and all stored locally in a JSON file. Run it from anywhere using the `please` command.

## Features

- Add new tasks
- Update task descriptions
- Delete tasks (auto re-indexes remaining IDs)
- Mark tasks as **In Progress** or **Done**
- List all tasks, or filter by status (`todo`, `in-progress`, `done`)
- Data persisted locally in `data.json`

## Project Structure

```
task-tracker/
├── package.json
└── bin/
    ├── data.json       # Task storage (auto-created if missing)
    └── index.js        # CLI logic
```

## Installation

Clone the repo and install it globally so the `please` command is available anywhere on your machine:

```bash
git clone https://github.com/Daksh1909/task-tracker.git
cd task-tracker
npm install
npm link
```

`npm link` uses the `bin` field in `package.json` to make `please` available as a global command.

## Usage

```bash
please <command> [arguments]
```

### Commands

| Command | Description |
|---|---|
| `please add "description"` | Add a new task |
| `please update <id> "new description"` | Update a task's description |
| `please delete <id>` | Delete a task by ID |
| `please mark-in-progress <id>` | Mark a task as In Progress |
| `please mark-done <id>` | Mark a task as Done |
| `please list` | List all tasks |
| `please list todo` | List only Todo tasks |
| `please list in-progress` | List only In Progress tasks |
| `please list done` | List only Done tasks |
| `please help` | Show usage help |

### Examples

```bash
please add "Buy groceries"
please mark-in-progress 1
please mark-done 1
please list
```

## How it works

Tasks are stored as a JSON array in `data.json`, sitting next to `index.js` inside the `bin` folder. Each task has the shape:

```json
{ "id": 1, "description": "Buy groceries", "status": "Todo" }
```

If `data.json` doesn't exist yet, it's created automatically on first run.
