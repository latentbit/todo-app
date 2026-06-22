import { Project } from "./barrel.js";

function Todo() {
    let storage = [];

    function arrangeStorage() {
        if (storage.length > 1) {
            storage.sort((a, b) => {
                if (a.priorityNumber === 0) return 1;
                return a.priorityNumber - b.priorityNumber;
            })
        }
    }

    return {
        storage,
        arrangeStorage,
    }
}

export {Todo}