
    // Existing JavaScript for button animations and newsletter
    document.querySelectorAll('.btn-main').forEach(button => {
      button.addEventListener('click', function() {
        if(this.textContent === 'Add to Cart') {
          this.textContent = 'Added!';
          this.style.backgroundColor = '#28a745';
          setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.backgroundColor = '#e94560';
          }, 2000);
        }
      });
    });
    document.querySelector('.footer .btn-main').addEventListener('click', function() {
      const emailInput = document.querySelector('.footer input');
      if(emailInput.value.includes('@')) {
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address');
      }
    });
    // New JavaScript for Add to Cart functionality in modals
    let cartItems = [];
    let cartTotal = 0;
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
      button.addEventListener('click', function() {
        const product = this.getAttribute('data-product');
        const price = parseFloat(this.getAttribute('data-price'));
        const existingItem = cartItems.find(item => item.product === product);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cartItems.push({ product, price, quantity: 1 });
        }
        cartTotal += price;
        updateCart();
      });
    });
    function updateCart() {
      const cartItemsContainer = document.getElementById('cart-items');
      const cartTotalElement = document.getElementById('cart-total');
      cartItemsContainer.innerHTML = '';
      cartItems.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.classList.add('cart-item', 'mb-3');
        cartItemDiv.innerHTML = `
          <h6>${item.product}</h6>
          <p>Quantity: ${item.quantity}</p>
          <p>Price: $${(item.price * item.quantity).toFixed(2)}</p>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
      });
      cartTotalElement.textContent = cartTotal.toFixed(2);
    }
    function downloadImage(url, filename) {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
