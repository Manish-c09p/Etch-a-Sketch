let noGrid = 16;

let containerWidth = 620;
let containerHeight = 580;

const container = document.querySelector(".container");
// container.parentElement.style.width = `${containerWidth}px`;
// container.parentElement.style.height = `${containerHeight}px`;

function divChilds(num) {
    for (let i = 1; i <= num; i++) {
        const child = document.createElement("div");
        child.classList.add("cell");
        container.appendChild(child);
        // console.log("Is it working");

        let widthGrids = containerWidth / noGrid;
        let heightGrids = containerHeight / noGrid;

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

const button = document.querySelector(".resizeGrid");
button.removeEventListener("click", divChilds);
button.addEventListener("click", () => {
    while(container.firstElementChild){
        container.removeChild(container.firstElementChild);
    }
    noGrid = prompt("Enter the number of squares per side (maximum 100):");
    let newdiv = noGrid * noGrid;
    divChilds(newdiv);
});

