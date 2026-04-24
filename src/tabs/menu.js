const mainDishes = [
  {
    name: "Dish 1",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
  {
    name: "Dish 2",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
  {
    name: "Dish 3",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
  {
    name: "Dish 4",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
];

const sideDishes = [
  {
    name: "Side Dish 1",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
  {
    name: "Side Dish 2",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
  {
    name: "Side Dish 3",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
  {
    name: "Side Dish 4",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, saepe!",
  },
];

export function showMenu() {
  const mainHeadingSection = document.createElement("section");
  const mainHeading = document.createElement("h1");
  mainHeading.textContent = "Menu";
  mainHeadingSection.appendChild(mainHeading);

  const mainDishesSection = document.createElement("section");
  mainDishesSection.classList.add("dishes-container");
  const mainDishesHeading = document.createElement("h2");
  mainDishesHeading.textContent = "Main Dishes";
  mainDishesSection.appendChild(mainDishesHeading);

  for (const mainDish of mainDishes) {
    const dishArticle = document.createElement("article");

    const dishHeading = document.createElement("h3");
    dishHeading.textContent = mainDish.name;

    const dishDescription = document.createElement("p");
    dishDescription.textContent = mainDish.description;

    dishArticle.appendChild(dishHeading);
    dishArticle.appendChild(dishDescription);

    mainDishesSection.appendChild(dishArticle);
  }

  const sideDishesSection = document.createElement("section");
  sideDishesSection.classList.add("dishes-container");
  const sideDishesHeading = document.createElement("h2");
  sideDishesHeading.textContent = "Side Dishes";
  sideDishesSection.appendChild(sideDishesHeading);

  for (const sideDish of sideDishes) {
    const dishArticle = document.createElement("article");

    const dishHeading = document.createElement("h3");
    dishHeading.textContent = sideDish.name;

    const dishDescription = document.createElement("p");
    dishDescription.textContent = sideDish.description;

    dishArticle.appendChild(dishHeading);
    dishArticle.appendChild(dishDescription);

    sideDishesSection.appendChild(dishArticle);
  }

  const contentDiv = document.getElementById("content");
  contentDiv.appendChild(mainHeadingSection);
  contentDiv.appendChild(mainDishesSection);
  contentDiv.appendChild(sideDishesSection);
}
