
function updateDateTime() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const date = now.toLocaleDateString("en-US", options);
    const time = now.toLocaleTimeString();

    const element = document.getElementById("datetime");

    if(element){
        element.innerHTML = date + " | " + time;
    }

}

setInterval(updateDateTime,1000);

updateDateTime();


function validateForm(){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name==""){
        alert("Please enter your name.");
        return false;
    }

    if(email==""){
        alert("Please enter your email.");
        return false;
    }

    if(phone==""){
        alert("Please enter your phone number.");
        return false;
    }

    if(address==""){
        alert("Please enter your address.");
        return false;
    }

    if(message==""){
        alert("Please enter your message.");
        return false;
    }

    alert("Form Submitted Successfully!");

    return true;

}



const scrollButton = document.createElement("button");

scrollButton.innerHTML = "⬆";

scrollButton.id = "topBtn";

document.body.appendChild(scrollButton);

scrollButton.style.position="fixed";
scrollButton.style.bottom="20px";
scrollButton.style.right="20px";
scrollButton.style.padding="10px 15px";
scrollButton.style.border="none";
scrollButton.style.borderRadius="50%";
scrollButton.style.background="#0d6efd";
scrollButton.style.color="white";
scrollButton.style.fontSize="20px";
scrollButton.style.display="none";
scrollButton.style.cursor="pointer";
scrollButton.style.zIndex="999";

window.onscroll=function(){

    if(document.documentElement.scrollTop>200){

        scrollButton.style.display="block";

    }

    else{

        scrollButton.style.display="none";

    }

}

scrollButton.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}


const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-link").forEach(link=>{

    if(link.getAttribute("href")===currentPage){

        link.classList.add("active");

    }

});