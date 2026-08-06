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

button.addEventListener("click", () => {

    noGrid = Number(prompt("Enter the number of squares per side (maximum 100):"));
    console.log(`Number(${noGrid})`);
    if (0 < noGrid && noGrid <= 100) {
        while (container.firstElementChild) {
            container.removeChild(container.firstElementChild);
        }
        let newdiv = noGrid * noGrid;
        divChilds(newdiv);
    } else {
        alert("Please enter a valid number !!");
    }
});

