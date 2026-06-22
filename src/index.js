import "./styles.css";

import {
    Project,
    Todo,
    showProjects,
} from "./barrel.js";

const todo = Todo();

const webDev = new Project(
    "Web Development",
    "Things related to learning and building projects"
);

webDev.addTask(
    "Finish portfolio hero section",
    new Date("2026-06-24")
);

webDev.addTask(
    "Refactor todo app storage",
    new Date("2026-06-26")
);

webDev.addTask(
    "Deploy portfolio update",
    new Date("2026-06-30")
);

const personal = new Project(
    "Personal"
);

personal.addTask(
    "Practice handstand",
    new Date("2026-06-23")
);

personal.addTask(
    "Journal for 15 minutes",
    new Date("2026-06-22T21:00:00")
);

const school = new Project(
    "School"
);

school.addTask(
    "Review English vocabulary",
    new Date("2026-06-25")
);

todo.storage.push(webDev);
todo.storage.push(personal);
todo.storage.push(school);

todo.arrangeStorage();
todo.storage.forEach((project) => {
    project.arrangeTasks();
})

console.log(todo.storage);