

//  مخطط المبيعات الشهري 
const ctxSales = document.getElementById('salesChart').getContext('2d');
new Chart(ctxSales, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [{
            label: 'Sales',
            data: [3200, 4100, 3600, 5200, 4700, 6100, 5800],
            backgroundColor: (context) => {
                return context.dataIndex === 3 ? '#6F4E37' : '#f5e9c1';
            },
            borderRadius: 20, 
            borderSkipped: false,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } }, 
        scales: {
            x: { grid: { display: false }, border: { display: false } },
            y: { beginAtZero: true, grid: { color: '#f0f0f0' }, border: { display: false } }
        }
    }
});



//  مخطط توزيع الفئات 
const ctxCategory = document.getElementById('categoryChart').getContext('2d');
new Chart(ctxCategory, {
    type: 'doughnut',
    data: {
        labels: ['Bedroom', 'Kitchen', 'Living Room', 'Sofa & Desktop'],
        datasets: [{
            data: [42, 28, 18, 12],
            backgroundColor: ['#D4AF37', '#6F4E37', '#f5e9c1', '#deb887'],
            borderWidth: 0,
            cutout: '70%' 
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } } 
    }
});







//  البحث عن المنتج
function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.grid');

    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.5s";
        } else {
            card.style.display = "none";
        }
    });
}







//   النافذة المنبثقة
function openModal() {
    document.getElementById('productModal').style.display = 'flex';
    document.getElementById('productModal').style.alignItems = 'center';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// إضافة منتج جديد
document.getElementById('productForm').onsubmit = function(e) {
    e.preventDefault();
    
    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;
    const image = document.getElementById('pImage').value || 'picture/bedroom.jpg';
    const status = document.getElementById('pStatus').value;

    const newCard = document.createElement('div');
    newCard.className = 'grid';
    newCard.innerHTML = `
        <img src="${image}" alt="${name}">
        <div class="contain">
            <h3>${name}</h3>
            <p class="price">${price}$</p>
            <span class="status-tag ${status}">${status === 'available' ? 'Available' : 'Not Available'}</span>
        </div>
    `;

    document.querySelector('.grid-container').appendChild(newCard);
    closeModal();
    this.reset();
};











function changeUserStatus(selectElement) {
    const newStatus = selectElement.value; // 'actives' أو 'inactive'
    const row = selectElement.closest('tr');
    const statusSpan = row.querySelector('.status');
    
   // تحديث النص
    statusSpan.textContent = (newStatus === 'actives') ? 'Active' : 'Inactive';
    statusSpan.className = `status ${newStatus}`;
}

//  البحث عبر الجدول بالكامل
function filterProducts() {
    const filter = document.getElementById('searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('table tbody tr');
    
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(filter) ? '' : 'none';
    });
}