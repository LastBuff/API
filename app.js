document.addEventListener("DOMContentLoaded", async () => {
  const productList = document.getElementById("product-list");
  const chartEl = document.getElementById("categoryChart");

  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();

    // 🧾 แสดงสินค้าทั้งหมด
    data.forEach(product => {
      const card = document.createElement("div");
      card.className = "border border-gray-200 bg-white rounded shadow p-4 hover:shadow-lg transition";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="h-48 object-contain mx-auto mb-4" />
        <h3 class="text-lg font-bold mb-1">${product.title}</h3>
        <p class="text-sm text-gray-500 mb-2">${product.category}</p>
        <p class="text-green-600 font-bold mb-2">$${product.price}</p>
        <p class="text-sm text-gray-600">${product.description.substring(0, 80)}...</p>
      `;

      productList.appendChild(card);
    });

    // 📊 Chart: สินค้าต่อหมวดหมู่
    const grouped = _.groupBy(data, 'category');
    const labels = Object.keys(grouped);
    const counts = labels.map(cat => grouped[cat].length);

    new Chart(chartEl.getContext('2d'), {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: "จำนวนสินค้า",
          data: counts,
          backgroundColor: 'rgba(0, 93, 242, 0.6)',
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 }
          }
        }
      }
    });

  } catch (error) {
    productList.innerHTML = `<p class="text-red-500">❌ โหลดข้อมูลไม่สำเร็จ</p>`;
    console.error(error);
  }
});
