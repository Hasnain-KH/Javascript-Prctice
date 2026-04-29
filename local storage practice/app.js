let h1 = document.getElementById("h1");

setInterval(() => {
    h1.innerText--;
    if (h1.innerText < 0) {
        h1.innerText = "";
    }
}, 1000)


