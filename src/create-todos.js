class Project {
    constructor(name = "Project", description = undefined) {
        this.name = name;
        this.description = description;
        this.tasks = [];
    }
}

class Task {
    constructor(name = "Task", dueDate = undefined, description = undefined) {
        this.name = name
        this.dueDate = dueDate;
        this.description = description;
    }

    get remainingTime() {
        const currentTime = new Date();
        const dueDate = this.dueDate;

        if (dueDate === undefined) {
            return 'No due date!';
        } else if (dueDate - currentTime < 0) {
            return 'Task ended.';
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

            return `${timeLeft[0]} years, ${timeLeft[1]} days, ${timeLeft[2]} hours, ${timeLeft[3]} minutes.`;
        }
    }
}

export {Task, Project};