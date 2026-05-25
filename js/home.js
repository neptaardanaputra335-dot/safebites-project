const products = [
  {
    id: 1,
    name: "Es Cincau Lumut Cappucino",
    price: "Rp 6.000",
    image: "./asset/images/Minuman.jpg"
  },

  {
    id: 2,
    name: "Eclair",
    price: "Rp 5.000",
    image: "./asset/images/Eclair.jpg"
  },

  {
    id: 3,
    name: "Bento",
    price: "Rp 10.000",
    image: "./asset/images/Bento.jpg"
  },

  {
    id: 4,
    name: "Karipap",
    price: "Rp 5.000",
    image: "./asset/images/Karipap.jpg"
  }
];

const productList = document.getElementById("product-list");

products.forEach(product => {

  productList.innerHTML += `

    <div class="card">

      <img src="${product.image}" alt="${product.name}">

      <div class="card-body">

        <h3>${product.name}</h3>

        <p class="harga">
          ${product.price}
        </p>

        <p class="eta">
          Fresh Everyday
        </p>

        <button>
          Tambah ke Keranjang
        </button>

      </div>

    </div>

  `;

});