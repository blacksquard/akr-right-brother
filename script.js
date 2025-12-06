// Product data matching the images shown
const products = [
  {
    id: 1,
    name: "Inverter",
    category: "solar",
    image: "inverter.webp",
    description: "Tubular inverter battery with 36 months warranty"
  },
  {
    id: 4,
    name: "PVC Electrical Conduit Pipes",
    category: "wires",
    image: "PVC pipes.webp",
    description: "White PVC conduit pipes and fittings for electrical wiring"
  },
  {
    id: 5,
    name: "Fans",
    category: "fans",
    image: "Fan.jpg",
    description: "Modern ceiling fan with integrated LED lighting"
  },
  {
    id: 6,
    name: "Garden Hose Pipes",
    category: "accessories",
    image: "garden pipe.jpeg",
    description: "Multi-colored flexible garden hoses"
  },
  {
    id: 7,
    name: "LED Fairy Lights",
    category: "lights",
    image: "led-decorative.jpeg",
    description: "Multi-colored LED decorative string lights"
  },
  {
    id: 8,
    name: "Hybrid Lights",
    category: "lights",
    image: "Fybros LED - LAMP.jpg",
    description: "240-degree beam angle LED bulbs with superior light output"
  },
  {
    id: 9,
    name: "Child-Proof Outlet Covers",
    category: "accessories",
    image: "safety pin cover.webp",
    description: "Safety covers for electrical outlets"
  },
  {
    id: 10,
    name: "Solar-Powered LED Lights",
    category: "solar",
    image: "solar lights.webp",
    description: "Motion sensor solar LED lights with PIR sensor"
  },
  {
    id: 11,
    name: "Modern Switch",
    category: "switches",
    image: "SWITCHES.jpg",
    description: "Contemporary light switches in various colors and finishes"
  },
  {
    id: 12,
    name: "Wall-Mounted Light Fixtures",
    category: "lights",
    image: "wall lights.jpeg",
    description: "Modern wall-mounted LED light fixtures"
  },
  {
    id: 13,
    name: "Water Diya Lamps",
    category: "lights",
    image: "water DIYA lights.jpeg",
    description: "Traditional clay lamps for decorative lighting"
  },
  {
    id: 14,
    name: "3-Phase Energy Meter",
    category: "accessories",
    image: "enery meter.webp",
    description: "Digital 3-phase 4-wire energy meter P2000-D"
  },
  {
    id: 15,
    name: "USB Small LED Lights",
    category: "lights",
    image: "small usb lights.jpeg",
    description: "Portable USB-powered LED night lights"
  },
  {
    id: 16,
    name: "Wire Strippers & Cutters",
    category: "tools",
    image: "wire cutter.jpg",
    description: "Professional wire strippers and cutting pliers"
  },
  {
    id: 17,
    name: "Electrical Wires",
    category: "wires",
    image: "wire.webp",
    description: "Multi-colored insulated electrical wires"
  },
  {
    id: 18,
    name: "PVC Electrical Tape",
    category: "accessories",
    image: "pvc-electrical-tape.webp",
    description: "Professional-grade electrical insulation tape"
  },
  {
    id: 19,
    name: "Soldering Iron Kit",
    category: "tools",
    image: "soldering iron.jpg",
    description: "Digital temperature-controlled soldering iron with accessories"
  },
  {
    id: 20,
    name: "Electrical Accessories",
    category: "tools",
    image: "electrical-tools-5.avif",
    description: "Professional electrical tools and pliers"
  }
];

// Initialize page
document.addEventListener("DOMContentLoaded", function() {
  // Set current year in footer
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function() {
      navLinks.classList.toggle("open");
    });
  }

  // Product search and display
  const productSearch = document.getElementById("product-search");
  const productList = document.getElementById("product-list");

  if (productList) {
    // Display all products initially
    displayProducts(products);

    // Search functionality
    if (productSearch) {
      productSearch.addEventListener("input", function(e) {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === "") {
          // Show all products if search is empty
          displayProducts(products);
          return;
        }
        
        const filteredProducts = products.filter(product => {
          const nameMatch = product.name.toLowerCase().includes(searchTerm);
          const categoryMatch = product.category ? product.category.toLowerCase().includes(searchTerm) : false;
          const descriptionMatch = product.description ? product.description.toLowerCase().includes(searchTerm) : false;
          
          return nameMatch || categoryMatch || descriptionMatch;
        });
        
        displayProducts(filteredProducts);
      });
    }
  }

  // Feedback form handling
  const feedbackForm = document.getElementById("feedback-form");
  const feedbackList = document.getElementById("feedback-list");
  const feedbackReset = document.getElementById("feedback-reset");

  if (feedbackForm) {
    // Load and display existing feedback
    loadFeedback();

    // Handle form submission
    feedbackForm.addEventListener("submit", function(e) {
      e.preventDefault(); // Prevent page refresh
      
      const name = document.getElementById("feedback-name").value.trim();
      const contact = document.getElementById("feedback-contact").value.trim();
      const message = document.getElementById("feedback-message").value.trim();
      const rating = document.getElementById("feedback-rating").value;
      const feedbackId = document.getElementById("feedback-id").value;

      if (!name || !message) {
        alert("Please fill in name and message fields.");
        return;
      }

      const feedback = {
        id: feedbackId || Date.now().toString(),
        name: name,
        contact: contact,
        message: message,
        rating: parseInt(rating),
        date: new Date().toISOString()
      };

      // Get existing feedback from localStorage
      let allFeedback = JSON.parse(localStorage.getItem("feedback") || "[]");
      
      if (feedbackId) {
        // Update existing feedback
        const index = allFeedback.findIndex(f => f.id === feedbackId);
        if (index !== -1) {
          allFeedback[index] = feedback;
        }
      } else {
        // Add new feedback at the beginning
        allFeedback.unshift(feedback);
      }

      // Save to localStorage
      localStorage.setItem("feedback", JSON.stringify(allFeedback));

      // Refresh the feedback list
      loadFeedback();

      // Reset form
      feedbackForm.reset();
      document.getElementById("feedback-id").value = "";
      
      // Show success message
      const submitBtn = document.getElementById("feedback-submit");
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Feedback Submitted!";
      submitBtn.style.backgroundColor = "#22c55e";
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = "";
      }, 2000);
    });

    // Handle reset button
    if (feedbackReset) {
      feedbackReset.addEventListener("click", function() {
        feedbackForm.reset();
        document.getElementById("feedback-id").value = "";
      });
    }
  }

  // Function to load and display feedback
  function loadFeedback() {
    if (!feedbackList) return;

    const allFeedback = JSON.parse(localStorage.getItem("feedback") || "[]");
    
    if (allFeedback.length === 0) {
      feedbackList.innerHTML = `
        <p style="color: #64748b; text-align: center; padding: 2rem;">
          No feedback yet. Be the first to share your experience!
        </p>
      `;
      return;
    }

    feedbackList.innerHTML = allFeedback.map(feedback => {
      const date = new Date(feedback.date);
      const formattedDate = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });

      const stars = "★".repeat(feedback.rating) + "☆".repeat(5 - feedback.rating);

      return `
        <div class="feedback-card">
          <div class="feedback-header">
            <span class="feedback-name">${escapeHtml(feedback.name)}</span>
            <span class="feedback-rating">${stars}</span>
          </div>
          ${feedback.contact ? `<p style="font-size: 0.85rem; color: #6b7280; margin: 0.25rem 0;">${escapeHtml(feedback.contact)}</p>` : ""}
          <p class="feedback-message">${escapeHtml(feedback.message)}</p>
          <p class="feedback-meta">${formattedDate}</p>
          <div class="feedback-actions">
            <button class="btn ghost" onclick="editFeedback('${feedback.id}')" style="font-size: 0.85rem; padding: 0.4rem 0.8rem;">Edit</button>
            <button class="btn ghost" onclick="deleteFeedback('${feedback.id}')" style="font-size: 0.85rem; padding: 0.4rem 0.8rem;">Delete</button>
          </div>
        </div>
      `;
    }).join("");
  }

  // Function to escape HTML to prevent XSS
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Make functions available globally for onclick handlers
  window.editFeedback = function(id) {
    const allFeedback = JSON.parse(localStorage.getItem("feedback") || "[]");
    const feedback = allFeedback.find(f => f.id === id);
    
    if (feedback) {
      document.getElementById("feedback-id").value = feedback.id;
      document.getElementById("feedback-name").value = feedback.name;
      document.getElementById("feedback-contact").value = feedback.contact || "";
      document.getElementById("feedback-message").value = feedback.message;
      document.getElementById("feedback-rating").value = feedback.rating;
      
      document.getElementById("feedback-submit").textContent = "Update Feedback";
      document.getElementById("feedback-form").scrollIntoView({ behavior: "smooth" });
    }
  };

  window.deleteFeedback = function(id) {
    if (confirm("Are you sure you want to delete this feedback?")) {
      let allFeedback = JSON.parse(localStorage.getItem("feedback") || "[]");
      allFeedback = allFeedback.filter(f => f.id !== id);
      localStorage.setItem("feedback", JSON.stringify(allFeedback));
      loadFeedback();
    }
  };
});

// Function to display products
function displayProducts(productsToShow) {
  const productList = document.getElementById("product-list");
  if (!productList) return;

  if (productsToShow.length === 0) {
    productList.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #64748b;">
        <p style="font-size: 1.1rem;">No products found. Try a different search term.</p>
      </div>
    `;
    return;
  }

  productList.innerHTML = productsToShow.map(product => `
    <div class="product-card">
      <div class="product-image-wrapper">
        <img 
          src="${product.image}" 
          alt="${product.name}"
          class="product-image"
          onerror="this.src='AKR.jpeg'; this.alt='Product image not available'"
        />
      </div>
      <h3 class="product-name">${product.name}</h3>
    </div>
  `).join("");
}

