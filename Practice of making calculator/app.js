// let obj = {
//     name: "hasnain",
//     email: "webdevhasnain@gmail.com"
// }


// for (let key in obj) {
//     let div = document.createElement("div");
//     div.
//     document.append(div)


// }

let inp = document.querySelector("input");

// let btns = document.querySelectorAll("button");
// btns.forEach((btn) => {
//     btn.addEventListener("click", function (detail) {
//         if (detail.target.value === "=") {
//             let save = eval(inp.value);
//             inp.value = save;
//         } else {
//             inp.value = inp.value + detail.target.value;
//         }
//     })
// })


let btns = document.querySelectorAll("button");
let history = document.querySelector("#history");

btns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
        if (e.target.value === "=") {
            let expression = inp.value;
            let save = eval(inp.value);
            history.innerHTML = expression + "=" + save;
           inp.value = save;
        } else {
            inp.value = inp.value + e.target.value;
        }
    })
})