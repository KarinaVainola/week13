const images = ['CV1.jpg', 'CV2.jpg', 'CV3.jpg', 'CV4.jpg'];
const targetImage = document.querySelector('.photo img');
let i = 0;

targetImage.addEventListener('click', () => {
    i = (i + 1) % images.length;

    const newImage = new Image();
    newImage.src = 'images/' + images[i];

    newImage.onload = () => {
        targetImage.style.opacity = 0;

        setTimeout(() => {
            targetImage.src = newImage.src;
            targetImage.style.opacity = 1;
        }, 100);
    };
});


fetch("data.json")
  .then(response => response.json())
  .then(data => {
    
    document.getElementById("Pealkiri").textContent = data.Pealkiri;
    document.getElementById("Alapealkiri").textContent = data.Alapealkiri;

    const aboutBox = document.getElementById("AboutText");
    aboutBox.innerHTML = "";
    data.minust.forEach(p => {
        const paragraph = document.createElement("p");
        paragraph.textContent = p;
        aboutBox.appendChild(paragraph);
    });

    const koolidUL = document.getElementById("Koolid");
    koolidUL.innerHTML = "";
    data.haridus.koolid.forEach(k => {
        const li = document.createElement("li");
        li.textContent = k;
        koolidUL.appendChild(li);
    });

    const teadmisedUL = document.getElementById("Teadmised");
    teadmisedUL.innerHTML = "";
    data.haridus.teadmised.forEach(t => {
        const li = document.createElement("li");
        li.textContent = t;
        teadmisedUL.appendChild(li);
    });

    const tookoBox = document.getElementById("Tookogemus");
    tookoBox.innerHTML = "";
    data.tookogemus.forEach(job => {
        const art = document.createElement("article");
        art.classList.add("job");

        art.innerHTML = `
            <h3>${job.pealkiri}</h3>
            <p>${job.kirjeldus}</p>
        `;

        tookoBox.appendChild(art);
    });

    const skillsUL = document.getElementById("Oskused");
    skillsUL.innerHTML = "";
    data.oskused.forEach(s => {
        const li = document.createElement("li");
        li.textContent = s;
        skillsUL.appendChild(li);
    });

  });

