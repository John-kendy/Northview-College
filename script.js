const events = [
    {title:"Football Match", date:"2026-02-03", category:"Sports", description:"Intercollege football match", location:"Ground"},
    {title:"AI Workshop", date:"2026-02-08", category:"Workshops", description:"AI webinar", location:"Vedhanayagam Auditorium"},
    {title:"Guest Lecture on Climate", date:"2026-02-02", category:"Guest Lecture", description:"Global Warming", location:"BIT Auditorium"},
    {title:"Cultural Night", date:"2026-02-14", category:"Cultural", description:"Dance and music events", location:"SF Seminar Hall 1"},
    {title:"Basketball Finals", date:"2026-02-05", category:"Sports", description:"Final match", location:"Court"},
    {title:"Resume Workshop", date:"2026-02-10", category:"Workshops", description:"Resume building tips", location:"EEE Seminar Hall"},
    {title:"Cybersecurity Lecture", date:"2026-02-06", category:"Guest Lecture", description:"Online safety awareness", location:"Class"},
    {title:"Science Expo", date:"2026-02-20", category:"Cultural", description:"Student projects display", location:"Textile Seminar Hall"}
];

let currentPage = 1;
const perPage = 5;

const dateFilter = document.getElementById("dateFilter");
const customRange = document.getElementById("customRange");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const eventsDiv = document.getElementById("events");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const pageInfo = document.getElementById("pageInfo");

function filterEvents(){
    let filtered = events;

    if(dateFilter.value === "today"){
        const today = new Date().toISOString().split("T")[0];
        filtered = filtered.filter(e => e.date === today);
    }

    if(dateFilter.value === "week"){
        const now = new Date();
        const weekLater = new Date();
        weekLater.setDate(now.getDate() + 7);
        filtered = filtered.filter(e => {
            const d = new Date(e.date);
            return d >= now && d <= weekLater;
        });
    }

    if(dateFilter.value === "custom" && startDate.value && endDate.value){
        filtered = filtered.filter(e => e.date >= startDate.value && e.date <= endDate.value);
    }

    return filtered;
}

function displayEvents(){
    const data = filterEvents();
    const start = (currentPage - 1) * perPage;
    const paginated = data.slice(start, start + perPage);

    eventsDiv.innerHTML = "";

    paginated.forEach(e => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `<h3>${e.title}</h3>
                         <p>${e.date} | ${e.category}</p>
                         <p>${e.description}</p>
                         <p>${e.location}</p>`;
        eventsDiv.appendChild(div);
    });

    pageInfo.innerText = `Page ${currentPage}`;
}

dateFilter.addEventListener("change", () => {
    customRange.classList.toggle("hide", dateFilter.value !== "custom");
    currentPage = 1;
    displayEvents();
});

startDate.addEventListener("change", displayEvents);
endDate.addEventListener("change", displayEvents);

prevBtn.addEventListener("click", () => {
    if(currentPage > 1){
        currentPage--;
        displayEvents();
    }
});

nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(filterEvents().length / perPage);
    if(currentPage < totalPages){
        currentPage++;
        displayEvents();
    }
});

displayEvents();
