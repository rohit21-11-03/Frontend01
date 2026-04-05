document.addEventListener("DOMContentLoaded", () => {

  // Schedule Pickup Button
  const scheduleBtn = document.querySelector('.btn-primary');

  if(scheduleBtn){
    scheduleBtn.addEventListener('click', () => {
      alert("Pickup Scheduled Successfully!");
    });
  }

  // Track Order Button
  const trackBtn = document.querySelector('.btn-outline');

  if(trackBtn){
    trackBtn.addEventListener('click', () => {
      alert("Tracking feature coming soon!");
    });
  }

  // Modal Elements
  const loginModal = document.getElementById('loginModal');
  const loginBtn = document.querySelector('.login-btn');
  const closeBtn = document.querySelector('.close-btn');

  if(loginBtn){
    loginBtn.addEventListener('click', (e) => {
      e.preventDefault();
      loginModal.style.display = 'block';
    });
  }

  if(closeBtn){
    closeBtn.addEventListener('click', () => {
      loginModal.style.display = 'none';
    });
  }

  // Close when clicking outside modal
  window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
      loginModal.style.display = 'none';
    }
  });

  // Login Form
  const loginForm = document.getElementById('loginForm');

  if(loginForm){
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      if(email && password){
        alert("Login Successful!");
        loginModal.style.display = "none";
      } else {
        alert("Please enter email and password");
      }
    });
  }

});