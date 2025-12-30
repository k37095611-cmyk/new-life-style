document.addEventListener("DOMContentLoaded", () => {
  // High Contrast Toggle
  const contrastToggle = document.getElementById("contrastToggle")
  const body = document.body

  if (localStorage.getItem("highContrast") === "true") {
    body.classList.add("high-contrast")
  }

  contrastToggle?.addEventListener("click", () => {
    body.classList.toggle("high-contrast")
    localStorage.setItem("highContrast", body.classList.contains("high-contrast"))
  })

  // Reveal on Scroll
  const observerOptions = {
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active")
      }
    })
  }, observerOptions)

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))

  // Form Handling Example
  const contactForm = document.querySelector("form")
  contactForm?.addEventListener("submit", (e) => {
    // If it's the subscription or quote form, we already handle it via inline onclick for simplicity
    // but for any other general forms, we can provide feedback
    if (e.target.closest("aside")) return

    e.preventDefault()
    const button = contactForm.querySelector("button")
    const originalText = button.innerText
    button.innerText = "Sending..."
    button.disabled = true

    setTimeout(() => {
      alert("Thank you! Your message has been sent.")
      button.innerText = originalText
      button.disabled = false
      contactForm.reset()
    }, 1500)
  })

  // Sign-in Popup
  const createSignInPopup = () => {
    // Check if popup has been shown before in this session
    if (sessionStorage.getItem("signinPopupShown") === "true") {
      return
    }

    // Show popup after 5 seconds
    setTimeout(() => {
      // Create popup overlay
      const popupOverlay = document.createElement("div")
      popupOverlay.id = "signinPopup"
      popupOverlay.className = "fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4"

      // Popup content
      popupOverlay.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative">
          <div class="p-8">
            <div class="flex items-center space-x-2 mb-6">
              <div class="w-10 h-10 bg-[#1a4d7a] rounded-full flex items-center justify-center text-white font-bold">G</div>
              <span class="text-2xl font-bold text-[#1a4d7a]">GoldenAge <span class="text-[#d4af37]">Compass</span></span>
            </div>
            
            <h3 class="text-2xl font-bold text-gray-800 mb-4">Welcome to GoldenAge Compass</h3>
            
            <p class="text-gray-600 mb-6">
              Join our community to get personalized recommendations, save your favorite articles, and access exclusive content.
            </p>
            
            <div class="space-y-4">
              <button id="popupSignIn" class="w-full bg-[#1a4d7a] text-white py-3 rounded-lg font-bold hover:bg-[#0f2942] transition duration-200">
                Sign In to Your Account
              </button>
              
              <button id="popupClose" class="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50 transition duration-200">
                Continue as Guest
              </button>
            </div>
            
            <p class="text-sm text-gray-500 mt-6 text-center italic">
              Click anywhere on this popup to be redirected to sign in page
            </p>
          </div>
          
          <!-- Close button for the popup -->
          <button id="popupXClose" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">
            ×
          </button>
        </div>
      `

      // Add popup to the body
      document.body.appendChild(popupOverlay)

      // Mark as shown in this session
      sessionStorage.setItem("signinPopupShown", "true")

      // Handle clicks on the popup overlay (outside content)
      popupOverlay.addEventListener("click", (e) => {
        if (e.target === popupOverlay) {
          // Clicked on the overlay background
          window.location.href = "signin.html"
        }
      })

      // Handle close button click
      const closeBtn = document.getElementById("popupClose")
      closeBtn?.addEventListener("click", () => {
        popupOverlay.remove()
      })

      // Handle X close button click
      const xCloseBtn = document.getElementById("popupXClose")
      xCloseBtn?.addEventListener("click", () => {
        popupOverlay.remove()
      })

      // Handle sign in button click
      const signInBtn = document.getElementById("popupSignIn")
      signInBtn?.addEventListener("click", () => {
        window.location.href = "signin.html"
      })

      // Handle click on the popup content (not buttons) - redirects to signin
      const popupContent = popupOverlay.querySelector("div.bg-white")
      popupContent?.addEventListener("click", (e) => {
        // Only redirect if clicking on the content area, not on buttons
        if (!e.target.closest("button")) {
          window.location.href = "signin.html"
        }
      })
    }, 5000) // 5 seconds delay
  }

  // Initialize the popup
  createSignInPopup()
})
