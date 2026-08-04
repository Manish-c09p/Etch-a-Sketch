const container = document.querySelector(".container");

function divChilds(num) {
    for (let i = 1; i <= num; i++) {
        const child = document.createElement("div");
        child.classList.add("cell");
        container.appendChild(child);
        // console.log("Is it working");

        child.addEventListener("mouseenter", () => {
            child.style.backgroundColor = "black";
            child.style.opacity = 1;
        });
    }
}

let noOfDivs = 256;

divChilds(noOfDivs);

