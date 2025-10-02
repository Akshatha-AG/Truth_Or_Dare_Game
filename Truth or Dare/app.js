const truth = document.querySelector(".truth");
const dare = document.querySelector(".dare");
const first = document.querySelector(".first");
const second = document.querySelector(".second");
const b = document.querySelectorAll(".b");
const c = document.querySelectorAll(".c");
const task = document.querySelector(".task");

truth.addEventListener("click", () => {
    first.style.backgroundColor="rgb(64, 64, 217)";
    b.forEach(el =>{
         el.style.color="rgb(64, 64, 217)";
    })
   
})

dare.addEventListener("click", () => {
    second.style.backgroundColor="rgb(64, 64, 217)";
    c.forEach(el =>{
         el.style.color="rgb(64, 64, 217)";
    })
})

b.forEach(el  =>{
    el.addEventListener("click", () => {
        let text = el.getAttribute("id");
        task.innerText=text;
    })
})

c.forEach(el  =>{
    el.addEventListener("click", () => {
        let text = el.getAttribute("id");
        task.innerText=text;
    })
})