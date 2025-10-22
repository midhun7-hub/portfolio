// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const mobileMenu = document.getElementById("mobileMenu")

mobileMenuBtn.addEventListener("click", () => {
  mobileMenuBtn.classList.toggle("active")
  mobileMenu.classList.toggle("active")
})

// Close mobile menu when a link is clicked
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuBtn.classList.remove("active")
    mobileMenu.classList.remove("active")
  })
})

// Contact Form Submission
const contactForm = document.getElementById("contactForm")
const formMessage = document.getElementById("formMessage")

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value

  if (!name || !email || !message) {
    showMessage("Please fill in all fields", "error")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    showMessage("Please enter a valid email address", "error")
    return
  }

  try {
    // Simulate form submission (replace with actual API call if needed)
    console.log("Form submitted:", { name, email, message })

    showMessage("Message sent successfully! I'll get back to you soon.", "success")
    contactForm.reset()
  } catch (error) {
    showMessage("Failed to send message. Please try again.", "error")
  }
})

function showMessage(text, type) {
  formMessage.textContent = text
  formMessage.className = `form-message ${type}`

  // Auto-hide message after 5 seconds
  setTimeout(() => {
    formMessage.className = "form-message"
  }, 5000)
}
