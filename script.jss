// Global cart array
let cart = [];

// Read note content aloud
function readNote(button) {
  const note = button.parentElement;
  const title = note.querySelector('h3').textContent;
  const paragraphs = note.querySelectorAll('p');
  let content = title + ". ";
  paragraphs.forEach(p => {
    content += p.textContent + ". ";
  });

  const utterance = new SpeechSynthesisUtterance(content);
  utterance.lang = 'en-US';
  window.speechSynthesis.speak(utterance);
}

// Add to Cart function
function addToCart(button) {
  const note = button.parentElement;
  const subject = note.dataset.subject;
  const price = Number(note.dataset.price);

  // Prevent duplicate subjects
  if(cart.some(item => item.subject === subject)) {
    alert(`"${subject}" is already in your cart.`);
    return;
  }

  // Add to cart
  cart.push({ subject, price });

  // Enable Read Content button on the subject
  note.querySelector('button:first-of-type').disabled = false;

  alert(`"${subject}" added to cart!`);

  updateCartUI();
}

// Update cart UI on the page
function updateCartUI() {
  const cartItemsDiv = document.getElementById('cart-items');
  const totalPriceSpan = document.getElementById('total-price');
  const purchaseBtn = document.getElementById('purchase-btn');

  if(cart.length === 0) {
    cartItemsDiv.innerHTML = "Cart is empty";
    totalPriceSpan.textContent = "0";
    purchaseBtn.disabled = true;
    return;
  }

  // Render each cart item with remove button
  cartItemsDiv.innerHTML = '';
  cart.forEach((item, index) => {
    const div = document.createElement('div');
    div.textContent = `${item.subject} - ₹${item.price} `;
    
    const removeBtn = document.createElement('button');
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => {
      removeFromCart(index);
    };
    div.appendChild(removeBtn);
    cartItemsDiv.appendChild(div);
  });

  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalPriceSpan.textContent = total;

  purchaseBtn.disabled = false;
}

// Remove item from cart
function removeFromCart(index) {
  // Enable add to cart and disable read content on removed item
  const removedSubject = cart[index].subject;

  // Re-disable read content button on subject div
  document.querySelectorAll('.note').forEach(note => {
    if(note.dataset.subject === removedSubject) {
      note.querySelector('button:first-of-type').disabled = true;
    }
  });

  cart.splice(index, 1);
  updateCartUI();
}

// Purchase - store purchased subjects and redirect
function purchase() {
  if(cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  // Save to localStorage
  localStorage.setItem('purchasedSubjects', JSON.stringify(cart));

  alert("Purchase successful! Redirecting to your content...");

  // Clear cart after purchase
  cart = [];
  updateCartUI();

  // Redirect to subject content page
  window.location.href = 'subject_content.html';
}

// Initial cart UI update on page load
updateCartUI();
