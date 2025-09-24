function calculateOrder() {
    const qty = parseInt(document.getElementById('Burgers').value);
    const qtyFries = parseInt(document.getElementById('Fries').value);

    if (isNaN(qty) || qty < 0 || isNaN(qtyFries) || qtyFries < 0) {
        alert('Please enter a valid quantity.');
        return;
    }

    const pricePerBurgers = 4.00;
    const pricePerFries = 2.50;
    const subtotal = (qty * pricePerBurgers) + (qtyFries * pricePerFries);
    const vat = subtotal * 0.05;
    const total = subtotal + vat;

    document.getElementById('subtotalText').innerText = 'Subtotal: $' + subtotal.toFixed(2);
    document.getElementById('vatText').innerText = 'VAT: $' + vat.toFixed(2);
    document.getElementById('totalText').innerText = 'Total: $' + total.toFixed(2);
    document.getElementById('resultCard').style.display = 'block';
}
