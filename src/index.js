import "./styles.css";

import {
    Project,
    Todo,
} from "./barrel.js";

const todoController = Todo();

const sprint = new Project("Sprint");

sprint.addTask(
    "Deploy",
    new Date(Date.now() + 15 * 60 * 1000)
);

sprint.addTask(
    "Fix typo",
    new Date(Date.now() + 5 * 60 * 1000)
);

const vacation = new Project("Vacation");

vacation.addTask(
    "Book hotel",
    new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
);

vacation.addTask(
    "Pack luggage",
    new Date(Date.now() + 58 * 24 * 60 * 60 * 1000)
);

const chaos = new Project("Chaos");

chaos.addTask(
    "Task 1",
    new Date(Date.now() + 12 * 60 * 60 * 1000)
);

chaos.addTask(
    "Task 2",
    new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
);

chaos.addTask(
    "Task 3",
    new Date(Date.now() + 90 * 1000)
);

chaos.addTask(
    "Task 4",
    new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)
);

const lonely = new Project("Lonely");

lonely.addTask(
    "Only task",
    new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
);

const empty = new Project("Empty");

todoController.storage.push(
    sprint,
    vacation,
    chaos,
    lonely,
    empty
);

todoController.arrangeStorage(todoController.storage);

console.log(todoController.storage);