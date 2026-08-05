let noGrid = prompt("Enter the number of squares per side (maximum 100):");

let widthGrids = 620 / noGrid;
let heightGrids = 580 / noGrid;

const container = document.querySelector(".container");

function divChilds(num) {
    for (let i = 1; i <= num; i++) {
        const child = document.createElement("div");
        child.classList.add("cell");
        container.appendChild(child);
        // console.log("Is it working");

        child.style.width = widthGrids + "px";
        child.style.height = heightGrids + "px";

        child.addEventListener("mouseenter", () => {
            child.style.backgroundColor = "black";
            child.style.opacity = 0.7;
        });
    }
}

let noOfDivs = noGrid * noGrid;

divChilds(noOfDivs);

