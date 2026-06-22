function validateString(...input) {
    return input.every( item => 
        typeof item === 'string' && item.trim() !== ''
    )
}

function validateDate(input) {
    if (input instanceof Date) {
        if (isNaN(input.getTime())) {
            return false;
        } else {
            return true;
        }
    } else {
        return false;
    }
}

export class Project {
    constructor(name = "project", description = undefined) {
        this.name = name;
        this.description = description;
        this.tasks = [];
    }

    addTask(name = "task", dueDate = undefined, description = undefined) {
        if (!validateString(name)) return 'Invalid name.';
        if (!validateDate(dueDate)) return 'Invalid date.';
        if (description !== undefined && !validateString(description)) return 'Invalid description.';
        this.tasks.push(new Task(name, dueDate, description))
    }

    get priorityNumber() {
        if (this.tasks.length === 0) return 0;
        return this.tasks.reduce(
            function(accumulator, task) {
                const deadline = task.remainingTime || 0;
                const number = parseInt(deadline.join(''));
                if (number > accumulator) return number;
                return accumulator;
            }, 0
        )
    }

    arrangeTasks() {
        this.tasks.sort((taskA, taskB) => {
            const aPriority = taskA.remainingTime.join('');
            const bPriority = taskB.remainingTime.join('');

            if (taskA.remainingTime.join('') === 0) {
                return 1;
            } else {
                return aPriority - bPriority;
            }
        })
    }
}

class Task {
    constructor(name, dueDate, description) {
        this.name = name
        this.dueDate = dueDate;
        this.description = description;
    }

    get remainingTime() {
        const currentTime = new Date();
        const dueDate = this.dueDate;

        if (dueDate === undefined) {
            return undefined;
        } else if (dueDate - currentTime <= 0) { // if due date passed
            return undefined;
        } else {
            const timeLeft = [0, 0, 0, 0]; // years/days/hours...
            const timeAlgorithm = [3.154e+10, 8.64e+7, 3.6e+6, 60000];
            let distance = dueDate - currentTime;

            timeLeft.forEach((_, index) => {
                if (distance % timeAlgorithm[index] >= 0) {
                    timeLeft[index] = (distance - distance % timeAlgorithm[index]) / timeAlgorithm[index];
                    distance %= timeAlgorithm[index];
                }
            })

            return timeLeft;
        }
    }
}