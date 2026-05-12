/* For snowfall*/
const snowContainer = document.getElementById("snow");

for(let i = 0; i < 100; i++){

  const snowflake = document.createElement("div");

  snowflake.classList.add("snowflake");

  // random size
  let size = Math.random() * 5 + 2;

  snowflake.style.width = size + "px";
  snowflake.style.height = size + "px";

  // random position
  snowflake.style.left =
    Math.random() * 100 + "vw";

  // random duration
  snowflake.style.animationDuration =
    Math.random() * 5 + 5 + "s";

  // random delay
  snowflake.style.animationDelay =
    Math.random() * 5 + "s";

  snowContainer.appendChild(snowflake);
}

/*searchbar*/
function searchProducts(){

  let input =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

  let products =
    document.querySelectorAll(".product-card");

  products.forEach(product => {

    let title =
      product.querySelector("h3")
      .innerText
      .toLowerCase();

    if(title.includes(input)){
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }

  });
}

/*dataprice*/
function filterByPrice(){

  let min =
    document.getElementById("minPrice").value;

  let max =
    document.getElementById("maxPrice").value;

  let products =
    document.querySelectorAll(".product-card");

  products.forEach(product => {

    let price =
      parseInt(product.dataset.price);

    if(
      (min === "" || price >= min) &&
      (max === "" || price <= max)
    ){
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }

  });
}

/*filter category*/
function filterCategory(category){

  let products =
    document.querySelectorAll(".product-card");

  products.forEach(product => {

    let productCategory =
      product.dataset.category;

    if(
      category === "all" ||
      productCategory === category
    ){
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }

  });
}

/*productpopup*/
function openPopup(title, price, desc, image){

  document.getElementById("popup").style.display = "flex";

  document.getElementById("popup-title").innerText = title;

  document.getElementById("popup-price").innerText = price;

  document.getElementById("popup-desc").innerText = desc;

  document.getElementById("popup-img").src = image;
}

function closePopup(){

  document.getElementById("popup").style.display = "none";
}

/*sell*/
let sellerProducts = [];

function addProduct(){

  let name =
    document.getElementById("productName").value;

  let price =
    document.getElementById("productPrice").value;

  let image =
    document.getElementById("productImage").value;

  if(name === "" || price === "" || image === ""){
    alert("Please fill all fields");
    return;
  }

  sellerProducts.push({
    name,
    price,
    image
  });

  displayProducts(container.innerHTML += `

  <div class="dashboard-card">

    <img src="${product.image}">

    <div class="info">

      <h3>${product.name}</h3>

      <p>Rs. ${product.price}</p>

      <button onclick="editProduct(${index})">
        ✏️ Edit
      </button>

      <button onclick="deleteProduct(${index})">
        ❌ Delete
      </button>

    </div>

  </div>
`);
}

function displayProducts(){

  let container =
    document.getElementById("dashboardProducts");

  container.innerHTML = "";

  sellerProducts.forEach((product,index)=>{

    container.innerHTML += `

      <div class="dashboard-card">

        <img src="${product.image}">

        <div class="info">

          <h3>${product.name}</h3>

          <p>Rs. ${product.price}</p>

          <button onclick="deleteProduct(${index})">
            Delete
          </button>

        </div>

      </div>
    `;
  });
}

function deleteProduct(index)

{

  sellerProducts.splice(index,1);

  displayProducts();
}
function editProduct(index){

  let product = sellerProducts[index];

  // fill form with old values
  document.getElementById("productName").value =
    product.name;

  document.getElementById("productPrice").value =
    product.price;

  document.getElementById("productImage").value =
    product.image;

  // remove old product
  sellerProducts.splice(index,1);

  displayProducts();
}