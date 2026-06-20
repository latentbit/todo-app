import { Task, Project } from "./barrel.js";

//The user can add new projects/tasks
    //Sanitize what their input for tasks/projects info
    //We'd like to access the todos' names, description, due date
    //We'd like to sort the tasks in a project based on their urgency level
    //We'd like to sort projects based on its tasks urgency. The more tasks with high urgency it has, 
    // the higher its priority should be.

//The user can remove projects/tasks

let todos = [];

function validateString(input) {
    if (typeof input !== 'string') return false;
    const transformedString = input.trim();
    if (!transformedString) {
        return false;
    } else {
        return true;
    }
}

function validateDate(input) {
    if (input instanceof Date) {
        if (isNaN(input.getFullYear())) {
            return false;
        } else {
            return true;
        }
    } else {
        return false;
    }
}

export {validateString, validateDate}