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

        let count = 0;
        // console.log("Is it working");

        let widthGrids = 100 / noGrid;
        let heightGrids = 100 / noGrid;

        child.style.width = widthGrids + "%";
        child.style.height = heightGrids + "%";

        child.addEventListener("mouseenter", () => {

            let r = Math.floor(Math.random() * 256);
            let g = Math.floor(Math.random() * 256);
            let b = Math.floor(Math.random() * 256);
            child.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

            if (count < 10){
                count++;
                child.style.opacity = count * 0.1;
            }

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

