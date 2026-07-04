const products = [];

for(let i=1;i<=20;i++){
  products.push({
    name:"Product " + i,
    price: Math.floor(Math.random()*100)+10
  });
}

const container = document.getElementById("products");
const popup = document.getElementById("popup");
const pName = document.getElementById("pName");
const pPrice = document.getElementById("pPrice");

// render products
products.forEach(p=>{
  let div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `<h3>${p.name}</h3><p>$${p.price}</p>`;

  div.onclick = ()=>{
    pName.innerText = p.name;
    pPrice.innerText = "Price: $" + p.price;
    popup.style.display = "block";
  };

  container.appendChild(div);
});

// popup functions
function closePopup(){
  popup.style.display = "none";
}

// scroll
function scrollToProducts(){
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}