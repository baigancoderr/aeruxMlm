

//////////for nav/////////////
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  // Toggle menu
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // CLOSE menu when any link is clicked
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
});



  /////////////for faq//////////////////
  document.querySelectorAll('.arx-q-box').forEach(button => {
    button.addEventListener('click', () => {
        const currentGroup = button.parentElement;
        
        // Agar pehle se open hai to band karo, warna kholo
        const isOpen = currentGroup.classList.contains('arx-active');
        
        // Saare band karne ke liye (optional)
        document.querySelectorAll('.arx-faq-group').forEach(group => {
            group.classList.remove('arx-active');
        });

        if (!isOpen) {
            currentGroup.classList.add('arx-active');
        }
    });
});