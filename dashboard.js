// Mock Warehouse Database
let warehouseData = [
    { id: '1', sku: 'ELEC-W01', name: 'Wireless Noise-Canceling Headphones', location: 'A1-B2', quantity: 145 },
    { id: '2', sku: 'HOME-C05', name: 'Ceramic Pour-Over Coffee Maker', location: 'C4-A1', quantity: 12 },
    { id: '3', sku: 'APPA-T99', name: 'Cotton Minimalist T-Shirt (M)', location: 'B2-C1', quantity: 0 },
    { id: '4', sku: 'OFFC-D12', name: 'Ergonomic Desk Chair', location: 'D1-Z9', quantity: 4 },
    { id: '5', sku: 'TECH-K44', name: 'Mechanical Keyboard (Brown Switch)', location: 'A2-B1', quantity: 89 },
];

const LOW_STOCK_THRESHOLD = 15;

// DOM Elements
const dashboardView = document.getElementById('dashboard-view');
const inventoryView = document.getElementById('inventory-view');
const navItems = document.querySelectorAll('.sidebar-nav li');

const kpiTotalSkus = document.getElementById('kpi-total-skus');
const kpiLowStock = document.getElementById('kpi-low-stock');
const dashboardTable = document.getElementById('dashboard-critical-table');
const inventoryTable = document.getElementById('inventory-table-body');
const alertBadge = document.getElementById('alert-badge');

const modal = document.getElementById('item-modal');
const form = document.getElementById('item-form');
const searchInput = document.getElementById('inventory-filter');

// Navigation Logic
window.showView = function(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    // Show target view
    const targetView = document.getElementById(`${viewId}-view`);
    if(targetView) targetView.classList.add('active');
    
    // Update nav styling
    document.querySelectorAll('.sidebar-nav li').forEach(nav => nav.classList.remove('active'));
    const targetLink = document.querySelector(`a[href="#${viewId}"]`);
    if(targetLink) targetLink.parentElement.classList.add('active');

    // View-specific logic
    if(viewId === 'dashboard') updateDashboard();
    if(viewId === 'inventory') renderInventoryTable();
    if(viewId === 'reports') renderCharts();
}

// App Initialization
function init() {
    updateDashboard();
    renderInventoryTable();
    
    form.addEventListener('submit', handleFormSubmit);
    searchInput.addEventListener('input', renderInventoryTable);
}

// Helper: Determine Status
function getStatus(quantity) {
    if (quantity === 0) return { label: 'Out of Stock', class: 'out-of-stock' };
    if (quantity <= LOW_STOCK_THRESHOLD) return { label: 'Low Stock', class: 'low-stock' };
    return { label: 'In Stock', class: 'in-stock' };
}

// Dashboard Logic
function updateDashboard() {
    kpiTotalSkus.textContent = warehouseData.length;
    
    const lowStockItems = warehouseData.filter(item => item.quantity <= LOW_STOCK_THRESHOLD);
    kpiLowStock.textContent = lowStockItems.length;
    alertBadge.textContent = lowStockItems.length;

    // Render Critical Table
    dashboardTable.innerHTML = '';
    
    // Sort by quantity ascending
    const criticalItems = [...lowStockItems].sort((a, b) => a.quantity - b.quantity).slice(0, 5);
    
    if (criticalItems.length === 0) {
        dashboardTable.innerHTML = '<tr><td colspan="4" class="text-muted text-center">No critical stock alerts.</td></tr>';
        return;
    }

    criticalItems.forEach(item => {
        const status = getStatus(item.quantity);
        dashboardTable.innerHTML += `
            <tr>
                <td><span class="sku-tag">${item.sku}</span></td>
                <td><strong>${item.name}</strong></td>
                <td>
                    <span class="status-badge ${status.class}">${item.quantity} units</span>
                </td>
                <td><button class="action-btn" onclick="editItem('${item.id}')">Update</button></td>
            </tr>
        `;
    });
}

// Inventory Logic
function renderInventoryTable() {
    const filterText = searchInput.value.toLowerCase();
    
    const filteredData = warehouseData.filter(item => {
        return item.name.toLowerCase().includes(filterText) || item.sku.toLowerCase().includes(filterText);
    });

    inventoryTable.innerHTML = '';
    
    filteredData.forEach(item => {
        const status = getStatus(item.quantity);
        inventoryTable.innerHTML += `
            <tr>
                <td><span class="sku-tag">${item.sku}</span></td>
                <td><strong>${item.name}</strong></td>
                <td>${item.location}</td>
                <td>${item.quantity}</td>
                <td><span class="status-badge ${status.class}">${status.label}</span></td>
                <td>
                    <button class="action-btn" onclick="editItem('${item.id}')">Edit</button>
                    <button class="action-btn delete" onclick="deleteItem('${item.id}')">Del</button>
                </td>
            </tr>
        `;
    });
}

// Form & Modal Logic
window.openAddModal = function() {
    form.reset();
    document.getElementById('form-id').value = '';
    document.getElementById('modal-title').textContent = 'Receive Stock (New Item)';
    modal.classList.add('show');
}

window.closeAddModal = function() {
    modal.classList.remove('show');
}

window.editItem = function(id) {
    const item = warehouseData.find(i => i.id === id);
    if (!item) return;

    document.getElementById('form-id').value = item.id;
    document.getElementById('form-sku').value = item.sku;
    document.getElementById('form-name').value = item.name;
    document.getElementById('form-qty').value = item.quantity;
    document.getElementById('form-loc').value = item.location;

    document.getElementById('modal-title').textContent = 'Update Stock Level';
    modal.classList.add('show');
}

window.deleteItem = function(id) {
    if(confirm('Are you sure you want to remove this item from the warehouse registry?')) {
        warehouseData = warehouseData.filter(i => i.id !== id);
        updateDashboard();
        renderInventoryTable();
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('form-id').value;
    const sku = document.getElementById('form-sku').value;
    const name = document.getElementById('form-name').value;
    const quantity = parseInt(document.getElementById('form-qty').value, 10);
    const location = document.getElementById('form-loc').value;

    if (id) {
        // Edit existing
        const index = warehouseData.findIndex(i => i.id === id);
        if (index !== -1) {
            warehouseData[index] = { id, sku, name, quantity, location };
        }
    } else {
        // Add new
        const newId = Date.now().toString();
        warehouseData.push({ id: newId, sku, name, quantity, location });
    }

    closeAddModal();
    updateDashboard();
    renderInventoryTable();
}

// Run
document.addEventListener('DOMContentLoaded', init);

// Charts Logic
let ordersChartInstance = null;
let inventoryChartInstance = null;

function renderCharts() {
    // Destroy old instances to prevent duplicates
    if (ordersChartInstance) ordersChartInstance.destroy();
    if (inventoryChartInstance) inventoryChartInstance.destroy();

    const ordersCtx = document.getElementById('ordersChart');
    const inventoryCtx = document.getElementById('inventoryChart');
    if (!ordersCtx || !inventoryCtx) return;

    // --- Orders Shipped (Line Chart) ---
    ordersChartInstance = new Chart(ordersCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Orders Shipped',
                data: [85, 112, 98, 140, 156, 72, 45],
                borderColor: '#ff751f',
                backgroundColor: 'rgba(255, 117, 31, 0.08)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#ff751f',
                pointRadius: 5,
                pointHoverRadius: 8,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    ticks: { font: { family: 'Inter' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Inter' } }
                }
            }
        }
    });

    // --- Inventory by Category (Doughnut Chart) ---
    inventoryChartInstance = new Chart(inventoryCtx, {
        type: 'doughnut',
        data: {
            labels: ['Electronics', 'Home Goods', 'Apparel', 'Office', 'Tech Accessories'],
            datasets: [{
                data: [145, 12, 0, 4, 89],
                backgroundColor: [
                    '#ff751f',
                    '#3b82f6',
                    '#ef4444',
                    '#8b5cf6',
                    '#10b981'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle',
                        font: { family: 'Inter', size: 13 }
                    }
                }
            }
        }
    });
}
