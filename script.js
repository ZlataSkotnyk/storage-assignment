const userName = document.getElementById("username");
const saveBtn = document.getElementById("save-btn");
const clearBtn = document.getElementById("clear-btn");
const displayName = document.getElementById("display-name");

function displayUserName() {
    const savedName = localStorage.getItem("username");

    if (savedName) {
        displayName.textContent = `Saved name is: ${savedName}`;
    } else {
        displayName.textContent = "There is no saved name";
    }
}

saveBtn.addEventListener("click", () => {
    const name = userName.value.trim();

    if (name) {
        localStorage.setItem("username", name);
        displayUserName();
    } else {
        alert("Please enter a name");
    }
});

clearBtn.addEventListener("click", () => {
    localStorage.removeItem("username");
    userName.value = "";
    displayUserName();
});

window.addEventListener("DOMContentLoaded", displayUserName);