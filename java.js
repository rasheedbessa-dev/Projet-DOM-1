document.addEventListener('DOMContentLoaded', function() {
    // Sélectionner tous les produits
    const products = document.querySelectorAll('.list-products > .card-body');
    
    // Fonction pour calculer le prix total
    function updateTotalPrice() {
        let total = 0;
        const remainingProducts = document.querySelectorAll('.list-products > .card-body');
        
        remainingProducts.forEach(product => {
            const unitPriceText = product.querySelector('.unit-price').textContent;
            const unitPrice = parseFloat(unitPriceText.replace('$', '').trim());
            const quantity = parseInt(product.querySelector('.quantity').textContent);
            total += unitPrice * quantity;
        });
        
        document.querySelector('.total').textContent = total + ' $';
    }
    
    // Parcourir chaque produit pour ajouter les événements
    products.forEach(product => {
        const plusBtn = product.querySelector('.fa-plus-circle');
        const minusBtn = product.querySelector('.fa-minus-circle');
        const trashBtn = product.querySelector('.fa-trash-alt');
        const heartBtn = product.querySelector('.fa-heart');
        const quantitySpan = product.querySelector('.quantity');
        
        // Bouton "+" : augmenter la quantité
        plusBtn.addEventListener('click', function() {
            let currentQuantity = parseInt(quantitySpan.textContent);
            quantitySpan.textContent = currentQuantity + 1;
            updateTotalPrice();
        });
        
        // Bouton "-" : diminuer la quantité (minimum 0)
        minusBtn.addEventListener('click', function() {
            let currentQuantity = parseInt(quantitySpan.textContent);
            if (currentQuantity > 0) {
                quantitySpan.textContent = currentQuantity - 1;
                updateTotalPrice();
            }
        });
        
        // Bouton corbeille : supprimer l'article du panier
        trashBtn.addEventListener('click', function() {
            product.remove();
            updateTotalPrice();
        });
        
        // Bouton cœur : aimer/ne plus aimer l'article
        heartBtn.addEventListener('click', function() {
            if (heartBtn.style.color === 'red') {
                heartBtn.style.color = ''; // Retour à la couleur par défaut
            } else {
                heartBtn.style.color = 'red'; // Cœur rouge
            }
        });
    });
    
    // Calculer le prix total initial
    updateTotalPrice();
});