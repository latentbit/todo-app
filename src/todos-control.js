import { Project } from "./barrel.js";

function Todo() {
    let storage = [];

    function arrangeStorage(storageArr) {
        if (storageArr.length > 1) {
            storageArr.sort((a, b) => {
                const aPriority = a.priorityNumber;
                const bPriority = b.priorityNumber;
                return aPriority - bPriority;
            })
        }
    }

    return {
        storage,
        arrangeStorage,
    }
}

export {Todo}