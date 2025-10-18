// Enhanced Loro Piana Website JavaScript

class LoroPianaApp {
  constructor() {
    this.cart = [];
    this.favorites = [];
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupIntersectionObserver();
    this.setupMobileMenu();
    this.setupScrollEffects();
    this.loadCartFromStorage();
    this.setupNotifications();
  }

  setupEventListeners() {
    // Newsletter subscription
    const subscribeBtn = document.querySelector(".subscribe-btn");
    const emailInput = document.querySelector('input[type="email"]');

    subscribeBtn.addEventListener("click", () => {
      this.handleNewsletterSubscription(emailInput);
    });

    // Product buy buttons
    document.querySelectorAll(".buy-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.handleAddToCart(e);
      });
    });

    // Shop now button
    const shopBtn = document.querySelector(".shop-btn");
    shopBtn.addEventListener("click", () => {
      this.scrollToProducts();
    });

    // Collection buttons
    document.querySelectorAll(".ile").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.handleCollectionFilter(e);
      });
    });

    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });

    // Add loading states to buttons
    this.addLoadingStates();

    // Setup search functionality
    this.setupSearch();
  }

  setupIntersectionObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    // Observe product cards and main sections
    document.querySelectorAll(".product, .primary, .about").forEach((el) => {
      observer.observe(el);
    });
  }

  setupMobileMenu() {
    // Create mobile menu toggle
    const header = document.querySelector("header");
    const menuToggle = document.createElement("button");
    menuToggle.classList.add("mobile-menu-toggle");
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

    const menu = document.querySelector(".menu");
    header.insertBefore(menuToggle, menu);

    menuToggle.addEventListener("click", () => {
      menu.classList.toggle("menu-open");
      const icon = menuToggle.querySelector("i");
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-times");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!header.contains(e.target)) {
        menu.classList.remove("menu-open");
        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  setupScrollEffects() {
    let ticking = false;

    const updateScrollEffect = () => {
      const scrolled = window.pageYOffset;
      const parallax = document.querySelector(".primary");
      const header = document.querySelector("header");

      // Parallax effect for hero section
      if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
      }

      // Header background opacity based on scroll
      if (scrolled > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }

      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffect);
        ticking = true;
      }
    });
  }

  handleNewsletterSubscription(emailInput) {
    const email = emailInput.value.trim();

    if (!this.validateEmail(email)) {
      this.showNotification("Please enter a valid email address", "error");
      return;
    }

    // Simulate API call
    this.showLoading(emailInput.nextElementSibling);

    setTimeout(() => {
      this.hideLoading(emailInput.nextElementSibling);
      this.showNotification(
        "Successfully subscribed to our newsletter!",
        "success"
      );
      emailInput.value = "";
    }, 2000);
  }

  handleAddToCart(e) {
    const productCard = e.target.closest(".product");
    const productName = productCard.querySelector("h3").textContent;
    const productPrice = productCard.querySelector(".price").textContent;
    const productImage = productCard.querySelector("img").src;

    const product = {
      id: Date.now(),
      name: productName,
      price: productPrice,
      image: productImage,
      quantity: 1,
    };

    this.cart.push(product);
    this.saveCartToStorage();
    this.updateCartUI();
    this.showNotification(`${productName} added to cart!`, "success");

    // Add animation to button
    e.target.classList.add("added");
    setTimeout(() => {
      e.target.classList.remove("added");
    }, 1000);
  }

  handleCollectionFilter(e) {
    const collection = e.target.textContent.toLowerCase();
    const products = document.querySelectorAll(".product");

    // Remove active class from all buttons
    document.querySelectorAll(".ile").forEach((btn) => {
      btn.classList.remove("active");
    });

    // Add active class to clicked button
    e.target.classList.add("active");

    // Filter products (simulate filtering)
    products.forEach((product, index) => {
      product.style.opacity = "0.3";
      setTimeout(() => {
        product.style.opacity = "1";
      }, 300 + index * 100);
    });

    this.showNotification(`Showing ${collection} collection`, "info");
  }

  scrollToProducts() {
    const products = document.querySelector(".products");
    products.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  setupSearch() {
    // Create search functionality
    const searchContainer = document.createElement("div");
    searchContainer.classList.add("search-container");
    searchContainer.innerHTML = `
            <input type="text" class="search-input" placeholder="Search products...">
            <i class="fas fa-search search-icon"></i>
        `;

    const menu = document.querySelector(".menu");
    menu.parentNode.insertBefore(searchContainer, menu);

    const searchInput = searchContainer.querySelector(".search-input");
    searchInput.addEventListener("input", (e) => {
      this.performSearch(e.target.value);
    });
  }

  performSearch(query) {
    const products = document.querySelectorAll(".product");
    const searchQuery = query.toLowerCase();

    products.forEach((product) => {
      const productName = product.querySelector("h3").textContent.toLowerCase();
      if (productName.includes(searchQuery) || searchQuery === "") {
        product.style.display = "flex";
        product.classList.add("search-match");
      } else {
        product.style.display = "none";
        product.classList.remove("search-match");
      }
    });
  }

  addLoadingStates() {
    const buttons = document.querySelectorAll("button");
    buttons.forEach((button) => {
      button.addEventListener("click", function (e) {
        if (!this.classList.contains("loading")) {
          this.classList.add("clicked");
          setTimeout(() => {
            this.classList.remove("clicked");
          }, 300);
        }
      });
    });
  }

  showLoading(element) {
    element.classList.add("loading");
    element.disabled = true;
    const originalText = element.textContent;
    element.dataset.originalText = originalText;
    element.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
  }

  hideLoading(element) {
    element.classList.remove("loading");
    element.disabled = false;
    element.textContent = element.dataset.originalText;
  }

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  setupNotifications() {
    // Create notification container
    const notificationContainer = document.createElement("div");
    notificationContainer.classList.add("notification-container");
    document.body.appendChild(notificationContainer);
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.classList.add("notification", type);

    const icon = this.getNotificationIcon(type);
    notification.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;

    const container = document.querySelector(".notification-container");
    container.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add("show"), 100);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  getNotificationIcon(type) {
    switch (type) {
      case "success":
        return "fa-check-circle";
      case "error":
        return "fa-exclamation-circle";
      case "warning":
        return "fa-exclamation-triangle";
      default:
        return "fa-info-circle";
    }
  }

  updateCartUI() {
    // Update cart counter (if exists)
    const cartCounter = document.querySelector(".cart-counter");
    if (cartCounter) {
      cartCounter.textContent = this.cart.length;
    }
  }

  saveCartToStorage() {
    localStorage.setItem("loropiana-cart", JSON.stringify(this.cart));
  }

  loadCartFromStorage() {
    const savedCart = localStorage.getItem("loropiana-cart");
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
      this.updateCartUI();
    }
  }
}

// Enhanced animations and effects
const addEnhancedAnimations = () => {
  // Add hover effects to product images
  document.querySelectorAll(".product img").forEach((img) => {
    img.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05)";
    });

    img.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
    });
  });

  // Add typing effect to main heading
  const heading = document.querySelector(".primary h1");
  if (heading) {
    const text = heading.textContent;
    heading.textContent = "";
    heading.style.borderRight = "3px solid #4a2c20";

    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heading.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        setTimeout(() => {
          heading.style.borderRight = "none";
        }, 1000);
      }
    };

    // Start typing effect after page load
    setTimeout(typeWriter, 1000);
  }
};

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new LoroPianaApp();
  addEnhancedAnimations();

  // Add a subtle page load animation
  document.body.classList.add("loaded");
});

// Add resize handler for responsive behavior
window.addEventListener("resize", () => {
  // Handle any resize-specific logic here
  if (window.innerWidth > 768) {
    const menu = document.querySelector(".menu");
    menu.classList.remove("menu-open");
  }
});
