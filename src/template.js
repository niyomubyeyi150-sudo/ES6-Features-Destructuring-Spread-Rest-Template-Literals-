
export const productCard = ({ id, name, price, category, image, description }) => {
  return `
    <article class="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
      <img
        src="${image}"
        alt="${name}"
        class="w-full h-48 object-cover"
      />

      <div class="p-5">
        <p class="text-sm text-purple-600 font-medium">${category}</p>

        <h2 class="text-xl font-bold text-gray-800 mt-2">
          ${name}
        </h2>

        <p class="text-gray-600 text-sm mt-2">
          ${description}
        </p>

        <div class="flex items-center justify-between mt-4">
          <span class="text-lg font-bold text-gray-900">$${price}</span>

          <button
            data-product-id="${id}"
            class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            View Product
          </button>
        </div>
      </div>
    </article>
  `;
};
