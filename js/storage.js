
function saveData(key, value) {

    localStorage.setItem(key, JSON.stringify(value));

}

function getData(key) {

    const data = localStorage.getItem(key);

    if (data === null) {
        return null;
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        return null;
    }

}
