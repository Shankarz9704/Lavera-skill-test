document.addEventListener('DOMContentLoaded', function() {
    
    const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
    const tableBody = document.getElementById('productsTableBody');
    const sumTotalEl = document.getElementById('sumTotalValue');
    const productForm = document.getElementById('productForm');
    
    // Edit Modal Elements
    const editModalEl = document.getElementById('editModal');
    const editModal = new bootstrap.Modal(editModalEl);
    const saveEditBtn = document.getElementById('saveEditBtn');

    // Load products on start
    loadProducts();

    /**
     * Fetch and render products
     */
    function loadProducts() {
        fetch('/api/products')
            .then(response => response.json())
            .then(data => {
                renderTable(data);
            })
            .catch(error => console.error('Error loading products:', error));
    }

    /**
     * Render the table rows and calculate sum
     */
    function renderTable(products) {
        tableBody.innerHTML = '';
        let totalSum = 0;

        products.forEach(product => {
            const totalValue = parseFloat(product.total_value);
            totalSum += totalValue;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${escapeHtml(product.product_name)}</td>
                <td>${product.quantity_in_stock}</td>
                <td>${parseFloat(product.price_per_item).toFixed(2)}</td>
                <td>${product.datetime_submitted}</td>
                <td>${totalValue.toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn" 
                        data-id="${product.id}"
                        data-name="${escapeHtml(product.product_name)}"
                        data-qty="${product.quantity_in_stock}"
                        data-price="${product.price_per_item}">
                        Edit
                    </button>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        sumTotalEl.textContent = totalSum.toFixed(2);

        // Attach event listeners to new edit buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                openEditModal(this.dataset);
            });
        });
    }

    /**
     * Handle Form Submission (Create)
     */
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            product_name: document.getElementById('productName').value,
            quantity_in_stock: document.getElementById('quantityInStock').value,
            price_per_item: document.getElementById('pricePerItem').value
        };

        fetch('/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken
            },
            body: JSON.stringify(formData)
        })
        .then(response => {
            if (!response.ok) throw new Error('Failed to save');
            return response.json();
        })
        .then(data => {
            // Reset form
            productForm.reset();
            // Reload table
            loadProducts();
            alert('Product added successfully!');
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error saving product. Please check inputs.');
        });
    });

    /**
     * Open Edit Modal
     */
    function openEditModal(data) {
        document.getElementById('editProductId').value = data.id;
        document.getElementById('editProductName').value = data.name;
        document.getElementById('editQuantityInStock').value = data.qty;
        document.getElementById('editPricePerItem').value = data.price;
        
        editModal.show();
    }

    /**
     * Handle Edit Save
     */
    saveEditBtn.addEventListener('click', function() {
        const id = document.getElementById('editProductId').value;
        const formData = {
            product_name: document.getElementById('editProductName').value,
            quantity_in_stock: document.getElementById('editQuantityInStock').value,
            price_per_item: document.getElementById('editPricePerItem').value
        };

        fetch(`/products/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken
            },
            body: JSON.stringify(formData)
        })
        .then(response => {
            if (!response.ok) throw new Error('Failed to update');
            return response.json();
        })
        .then(data => {
            editModal.hide();
            loadProducts();
            alert('Product updated successfully!');
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error updating product.');
        });
    });

    /**
     * Input Sanitization helper
     */
    function escapeHtml(text) {
        if (!text) return '';
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
});
