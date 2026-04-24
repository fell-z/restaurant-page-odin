const contactInfos = [
  {
    name: "Bob",
    email: "bob@example.com",
    telephone: "555-555-5555",
  },
  {
    name: "Mary",
    email: "mary@example.com",
    telephone: "555-888-7777",
  },
];

export function showContact() {
  const contactSection = document.createElement("section");
  contactSection.classList.add("contact-container");
  const contactHeading = document.createElement("h1");
  contactHeading.textContent = "Contact us";
  contactSection.appendChild(contactHeading);

  for (const info of contactInfos) {
    const infoArticle = document.createElement("article");

    const infoHeading = document.createElement("h2");
    infoHeading.textContent = info.name;
    infoArticle.appendChild(infoHeading);

    const address = document.createElement("address");
    address.innerHTML = `
    Email: ${info.email}<br>
    Telephone: ${info.telephone}
    `;
    infoArticle.appendChild(address);

    contactSection.appendChild(infoArticle);
  }

  const contentDiv = document.getElementById("content");
  contentDiv.appendChild(contactSection);
}
