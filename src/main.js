import { products } from "./data.js";
import { productCard } from "./template.js";

import "./style.css";
const app = document.querySelector("#app");

app.innerHTML = `
  <main class="min-h-screen bg-gray-100 py-10 px-6">
    <div class="max-w-7xl mx-auto">

      <header class="text-center mb-10">
        <h1 class="text-4xl font-bold text-gray-900">
          NovaStore
        </h1>

        <p class="text-gray-600 mt-3">
          Discover quality products for your everyday life.
        </p>
      </header>

      <section
        id="product-grid"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        ${products.map(productCard).join("")}
      </section>

    </div>
  </main>
`;
