import { Project } from "./barrel.js";

function Todo() {
    let storage = [];

    function arrangeStorage(storageArr) {
        if (storageArr.length > 1) {
            storageArr.sort((a, b) => {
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