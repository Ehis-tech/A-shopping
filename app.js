 const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })

}


if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}

const cart = document.querySelector(".cart");
const cartClose = document.getElementById("cart-close");

const cartIconDesktop = document.getElementById("cart-icon-desktop");
const cartIconMobile = document.getElementById("cart-icon-mobile");

[cartIconDesktop, cartIconMobile].forEach(icon => {
    if (icon) {
        icon.addEventListener("click", () => {
            cart.classList.add("active");
        });
    }
});

if (cartClose) {
    cartClose.addEventListener("click", () => {
        cart.classList.remove("active");
    });
}

document.addEventListener('DOMContentLoaded', () => {
  const addCartButtons = document.querySelectorAll('.add-cart');
  const cartContent = document.querySelector('.cart-content');
  const cartCountEls = document.querySelectorAll('.cart-item-count');
  const totalPriceEl = document.querySelector('.total-price');

  // Load cart on page load
  loadCart();

  // Event listener for add-to-cart buttons
  addCartButtons.forEach(button => {
    button.addEventListener('click', () => {
      const productBox = button.closest('.product-box');
      const title = productBox.querySelector('.product-title').innerText;
      const price = productBox.querySelector('.price').innerText;
      const imgSrc = productBox.querySelector('img').src;

      const item = { title, price, imgSrc, quantity: 1 };
      addToCart(item);
    });
  });

  function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const index = cart.findIndex(product => product.title === item.title);
    if (index !== -1) {
      cart[index].quantity += 1;
    } else {
      cart.push(item);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
  }

  function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartContent.innerHTML = '';

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
      const cartBox = document.createElement('div');
      cartBox.classList.add('cart-box');
      cartBox.innerHTML = `
        <img src="${item.imgSrc}" class="cart-img">
        <div class="cart-detail">
          <h2 class="cart-product-title">${item.title}</h2>
          <span class="cart-price">${item.price}</span>
          <div class="cart-quantity">
            <button class="decrement" data-index="${index}">-</button>
            <span class="number">${item.quantity}</span>
            <button class="increment" data-index="${index}">+</button>
          </div>
        </div>
        <i class="fa-solid fa-trash-can cart-remove" data-index="${index}"></i>
      `;
      cartContent.appendChild(cartBox);

      total += parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity;
      count += item.quantity;
    });

    // Update total price
    if (totalPriceEl) totalPriceEl.textContent = `N${total}`;

    // Update cart icon counts
    cartCountEls.forEach(el => {
      el.style.visibility = count > 0 ? 'visible' : 'hidden';
      el.innerText = count;
    });

    // Add event listeners for increment, decrement, and remove
    document.querySelectorAll('.increment').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        cart[idx].quantity++;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
      });
    });

    document.querySelectorAll('.decrement').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        if (cart[idx].quantity > 1) {
          cart[idx].quantity--;
        } else {
          cart.splice(idx, 1); // remove if quantity = 1
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
      });
    });

    document.querySelectorAll('.cart-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        cart.splice(idx, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
      });
    });
  }
});

/*LOGIN*/
const signUpButton = document.getElementById("signUpButton");
const signInButton = document.getElementById("signInButton");
const signInForm = document.getElementById("signIn");
const signUpForm = document.getElementById("signUp");

signUpButton.addEventListener("click", function(){
  signInForm.style.display="none";
  signUpForm.style.display="block";
})
signInButton.addEventListener("click", function(){
    signInForm.style.display="block";
  signUpForm.style.display="none";
})



