let inputs = document.querySelectorAll("input");
let textarea = document.querySelector("textarea");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let img = document.createElement("img");
    img.src = inputs[2].value;

    let h2 = document.createElement("h2");
    h2.textContent = inputs[0].value;

    let h4 = document.createElement("h4");
    h4.textContent = inputs[1].value;

    let p = document.createElement("p");
    p.textContent = textarea.value;

    profile.appendChild(img);

    card.appendChild(profile);
    card.appendChild(h2);
    card.appendChild(h4);
    card.appendChild(p);

    main.appendChild(card);

    form.reset();
});