
function updateDateTime() {

    const now = new Date();

    
    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

  
    const timeOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    };

    
    const dateElement = document.getElementById("date");
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString("en-US", dateOptions);
    }

    // Update Time
    const timeElement = document.getElementById("time");
    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString("en-US", timeOptions);
    }

}


updateDateTime();


setInterval(updateDateTime, 1000);


const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".card, .benefit").forEach(item => {

    observer.observe(item);

});