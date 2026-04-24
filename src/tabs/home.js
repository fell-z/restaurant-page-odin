const homeData = {
  title: "Lorem ipsum Restaurant",
  aboutUsContent: `
  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam sed libero consectetur
  fugiat quasi ullam atque natus! Consectetur, doloribus distinctio? Repellendus blanditiis
  voluptatum esse. Voluptatibus doloribus corporis numquam facilis aspernatur. Totam,
  voluptates vero exercitationem perferendis commodi sint modi nisi numquam provident
  obcaecati, corporis praesentium ab! Doloribus, dolorem enim. Voluptatum, quod.
  `,
  location: "123 Lorem street, Ipsum City, Sit",
};

export function showHome() {
  const mainHeadingSection = document.createElement("section");
  const mainHeading = document.createElement("h1");
  mainHeading.textContent = homeData.title;
  mainHeadingSection.appendChild(mainHeading);

  const aboutUsSection = document.createElement("section");
  const aboutUsHeading = document.createElement("h2");
  const aboutUsParagraph = document.createElement("p");
  aboutUsHeading.textContent = "About us";
  aboutUsParagraph.textContent = homeData.aboutUsContent;
  aboutUsSection.appendChild(aboutUsHeading);
  aboutUsSection.appendChild(aboutUsParagraph);

  const locationSection = document.createElement("section");
  const locationHeading = document.createElement("h2");
  const locationParagraph = document.createElement("p");
  locationHeading.textContent = "Location";
  locationParagraph.textContent = homeData.location;
  locationSection.appendChild(locationHeading);
  locationSection.appendChild(locationParagraph);

  const contentDiv = document.getElementById("content");
  contentDiv.appendChild(mainHeadingSection);
  contentDiv.appendChild(aboutUsSection);
  contentDiv.appendChild(locationSection);
}
