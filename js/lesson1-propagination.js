// написати функцію createPaletItems (data)

const colorPallet = document.querySelector(".color-palette")
const output = document.querySelector(".output")
let activeBtn = null;

// додати айтеми до розмітка

const createPaletItems = function() {
  const array = [];
  for(let i = 0;i < 36; i+=1) {
    const button = document.createElement("button")
    const buttonColor = getRandomHexColor();
    button.style.backgroundColor = buttonColor;
    button.classList.add("item")
    button.dataset.color = buttonColor;
    console.log(button);
    array.push(button)
  }
  console.log(array);
  colorPallet.append(...array)
}

createPaletItems()

function getRandomHexColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
  
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// повісити обробник на бат. елемент 

colorPallet.addEventListener("click", (event) => {
  if (event.target.nodeName !== "BUTTON") { return } // tagName 
  console.log(event.target.dataset.color);
  const color = event.target.dataset.color;
  output.innerHTML = `Selected color: - ${color}`
  output.style.color = `${color}`
  if(activeBtn) {
    activeBtn.classList.remove("active")
  }
  event.target.classList.add("active")
  activeBtn = event.target
})

// зчитування значення атрибуту дата і змінна коліру аутпута
// змінити айтем на активний 
