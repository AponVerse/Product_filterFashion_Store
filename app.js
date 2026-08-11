const products = [
  { name: "iPhone 15 Pro",      cat: "phone",       price: 135000, stock: true  },
  { name: "MacBook Air M2",     cat: "laptop",      price: 125000, stock: true  },
  { name: "Wireless Earbuds",   cat: "accessories", price: 3500,   stock: true  },
  { name: "Samsung Galaxy S24", cat: "phone",       price: 95000,  stock: false },
  { name: "Dell XPS 13",        cat: "laptop",      price: 110000, stock: true  },
  { name: "Smart Watch S9",     cat: "accessories", price: 8500,   stock: true  },
  { name: "Gaming Mouse",       cat: "accessories", price: 2200,   stock: false }
];

let activeCat = "all";
let stockOnly = true;

const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const stockCheckbox = document.getElementById("stock");
const filterButtons = document.querySelectorAll(".filters .f");

function render() {
  const list = products
    .filter(p => activeCat === "all" ? true : p.cat === activeCat)
    .filter(p => stockOnly ? p.stock : true)
    .map(p => ({ ...p, discounted: Math.round(p.price * 0.9) }));

  const total = list.reduce((s, p) => s + (p.stock ? p.discounted : 0), 0);

  grid.innerHTML = list.map(p => `
    <div class="card ${p.stock ? "" : "out"}">
      <div class="cat">${p.cat}</div>
      <h3>${p.name}</h3>
      <div class="price">
        <span class="old">৳${p.price}</span>৳${p.discounted}
      </div>
      ${p.stock ? "" : '<span class="out-badge">Out of stock</span>'}
    </div>
  `).join("");

  countEl.textContent = list.length;
  totalEl.textContent = "৳" + total;
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.f;
    render();
  });
});

stockCheckbox.addEventListener("change", (e) => {
  stockOnly = e.target.checked;
  render();
});

// Initial Load
render();