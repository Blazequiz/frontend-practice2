const tech = [
  { label: "HTML" },
  { label: "CSS" },
  { label: "JavaScript" },
  { label: "Node.js" },
  { label: "React" },
  { label: "Vue" },
  { label: "Next.js" },
  { label: "Mobx" },
  { label: "Redux" },
  { label: "React Router" },
  { label: "GraphQl" },
  { label: "PostgreSQL" },
  { label: "MongoDB" },
];

const list = document.querySelector(".js-list");
const input = document.querySelector("#filter");

const createListMarkup = function (arr) {
  const markup = arr.map((item) => `<li>${item.label}</li>`).join(""); //interpulation `${}`
  return markup;
};

list.innerHTML = createListMarkup(tech);

const onInputChange = function (e) {
  const filterValue = e.target.value.toLowerCase();
  console.log(filterValue);
  const filteredItems = tech.filter((item) =>
    item.label.toLowerCase().includes(filterValue)
  );
  console.log(filteredItems);
  list.innerHTML = createListMarkup(filteredItems);
};
console.dir(_);

input.addEventListener("input", _.debounce(onInputChange, 300));

// Напишіть скрипт привітання користувача на сторінці. 
// Коли користувач введе своє ім’я в інпут на екрані повино з’явитися 
// текст “Вітаємо, ім’я!”. Текст повинен змінитися лише 
//  після того як користувач 
// повністю ввів своє ім’я.
