const peoples = [
    { name: "Ahmed", desc: "Web Developer", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9C3lki5ynAYoUhPoMvM9Tn0Mmm74rWRsUDg&s" },
    { name: "Mona", desc: "Graphic Designer", img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhc7UUyKHMEN0l31YPN8__28GzZG3TMWozhCGg0YRmzM6k5QzUH85fgXA8X9Zf4pqmMZHOwSSb-p40mIhgWukHlGup22ng4VX6-7gyqyRB1lXUUxDcmn0ndHWNIMN78JVOcdeCWAaPhomrhu9sDgw4ev1UC-1j4r6dCkBtGdgp3A83V1DAUxP9s9aRNnJk/w468-h832-rw/%D8%B5-%D8%B5%D9%88%D8%B1-%D8%AD%D9%84%D9%88%D8%A9-%D9%83%D9%8A%D9%88%D8%AA%20(2).jpg" },
    { name: "Kareem", desc: "Mobile Developer", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc-DvtoElOY-tHbxw9Oov8xGFN5FtOoV26kQ&s" }
];

const mainDiv = document.createElement("div");
mainDiv.setAttribute("class", "Container");

document.body.appendChild(mainDiv);

for (const people of peoples) {

    const card = document.createElement("div");
    card.setAttribute("class", "card");

    const h2 = document.createElement("h2");
    const name = document.createTextNode(people.name);
    h2.appendChild(name);

    const p = document.createElement("p");
    const desc = document.createTextNode(people.desc);
    p.appendChild(desc);

    const img = document.createElement("img");
    img.setAttribute("src", people.img); 

    card.appendChild(h2);
    card.appendChild(p);
    card.appendChild(img);

    mainDiv.appendChild(card);
}

const allCards = document.querySelectorAll(".card");

allCards.forEach(c => {
    c.style.backgroundColor = "#f0f0f0";
    c.style.padding = "10px";
    c.style.margin = "10px";
    c.style.border = "1px solid #ccc";
});
























// const peoples = [
//     { name: "Ahmed", desc: "Web Developer", img: "https://via.placeholder.com/150" },
//     { name: "Mona", desc: "Graphic Designer", img: "https://via.placeholder.com/150" },
//     { name: "Kareem", desc: "Mobile Developer", img: "https://via.placeholder.com/150" }
// ];


// const mainDiv =document.createElement("div")
//     mainDiv.setAttribute("class","Container")

//     document.body.appendChild(mainDiv)


// for (const people of peoples) {

//     const card = document.createElement("div")
//     card.setAttribute("class","card")


//     const h2 = document.createElement("h2")
//     const name = document.createTextNode(people.name)
//     h2.appendChild(name);

//     const p = document.createElement ("p")
//     const desc = document.createTextNode(people.desc)
//     p.appendChild(desc)

//     img.setAttribute("src", people.img)



//     card.appendChild(h2);
//     card.appendChild(p);
//     card.appendChild(img);

//     mainDiv.appendChild(card)

// }

// const allCards = document.querySelectorAll(".card");
// allCards.forEach(c => {
//     c.style.backgroundColor = "#f0f0f0";
//     c.style.padding = "10px";
//     c.style.margin = "10px";
//     c.style.border = "1px solid #ccc";
// });































// let myMainDiv = document.createElement("div");

// let ChildDivOne =document.createElement ("div");
// let h2 = document.createElement ("h2");
// let p = document.createElement ("p");
// let img = document.createElement ("img");


// myMainDiv.setAttribute("class" , "Cards");
// ChildDivOne.setAttribute("class" , "card");



