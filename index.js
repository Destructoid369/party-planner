const app = document.querySelector("#app");

const listTitle1 = document.createElement(`h2`);
const listTitle2 = document.createElement(`h2`);
const eventList = document.createElement(`ul`);
const eventDetails = document.createElement("div");
listTitle1.classList.add(`title1`);
listTitle2.classList.add(`title2`);
eventList.classList.add(`eList`);
eventDetails.classList.add("details");
listTitle1.innerText = `Upcoming Events`;
listTitle2.innerText = `Event Details`;

app.appendChild(listTitle1);
app.appendChild(eventList);
app.appendChild(listTitle2);
app.appendChild(eventDetails);

const getAPI = async () => {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2150-FTB-CT-WEB-PT/events`
    );
    const jsonObj = await response.json();
    const events = jsonObj.data;
    console.log(events);

    events.forEach((item) => {
      /*console.log(item.id);
    console.log(item.name);
    console.log(item.description);
    console.log(item.date);
    console.log(item.location);*/
      const li = document.createElement(`li`);
      li.innerText = item.name;
      li.addEventListener(`click`, () => {
        eventDetails.innerHTML = `
    <h3>${item.name}</h3>
    <p><strong>Description:</strong> ${item.description}</p>
    <p><strong>Date:</strong> ${item.date}</p>
    <p><strong>Location:</strong> ${item.location}</p>
  `;
      });
      const ul = document.querySelector(`.eList`);
      ul.append(li);
    });
  } catch (err) {
    console.log(`ERROR:`, err);
  }
};

getAPI();
