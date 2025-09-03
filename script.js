const name1 = document.getElementById("name");
const age = document.getElementById('age');
const country = document.getElementById('country');
const form = document.getElementById('profileForm');
const profileInfo = document.getElementById('info');


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = name1.value.trim();
    const userAge = age.value;
    const userCountry = country.value.trim();

    const params = new URLSearchParams(location.search);
    params.set("name", username);
    params.set("age", userAge);
    params.set("country", userCountry);

    location.replace(location.pathname + "?" + params.toString() + "#profile");
});


document.addEventListener('DOMContentLoaded', () => {
    const param = new URLSearchParams(location.search);

    if (location.hash === '#profile') {
        profileInfo.scrollIntoView();
    }

    const usersName = param.get("name") || "Guest";
    const usersAge = param.get("age") || "Unknown";
    const usersCountry = param.get("country") || "N/A";

    profileInfo.innerHTML = `
    <p>Name: ${usersName}</p>
    <p>Age: ${usersAge}</p>
    <p>Country: ${usersCountry}</p>
    `;

    if (usersCountry === "Ghana") {
        document.body.style.backgroundColor = "lightYellow";
        document.getElementsByTagName('h1')[0].style.color = 'black';
    }
});


