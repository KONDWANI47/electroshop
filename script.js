// Declare APP_CONFIG and supabaseClient variables before using them
const APP_CONFIG = {
  currency: {
    locale: "en-MW",
    code: "MWK",
  },
  businessHours: {
    days: [
      { open: -1, close: -1 }, // Sunday
      { open: 9, close: 20 }, // Monday
      { open: 9, close: 20 }, // Tuesday
      { open: 9, close: 20 }, // Wednesday
      { open: 9, close: 20 }, // Thursday
      { open: 9, close: 20 }, // Friday
      { open: 9, close: 20 }, // Saturday
    ],
  },
  contact: {
    phone: "265992260985",
  },
}

const supabaseClient = {
  getProducts: async () => {
    // Simulated Supabase product fetch
    return { data: [], error: null }
  },
  getBlogPosts: async () => {
    // Simulated Supabase blog post fetch
    return { data: [], error: null }
  },
  searchProducts: async (query) => {
    // Simulated Supabase product search
    return { data: [], error: null }
  },
  createServiceBooking: async (bookingData) => {
    // Simulated Supabase service booking creation
    return { data: null, error: null }
  },
  createQuoteRequest: async (quoteData) => {
    // Simulated Supabase quote request creation
    return { data: null, error: null }
  },
  createContactMessage: async (contactData) => {
    // Simulated Supabase contact message creation
    return { data: null, error: null }
  },
  subscribeNewsletter: async (email) => {
    // Simulated Supabase newsletter subscription
    return { data: null, error: null }
  },
  trackPageView: async (page, userAgent) => {
    // Simulated Supabase page view tracking
  },
  trackEvent: async (eventType, eventData) => {
    // Simulated Supabase event tracking
  },
  createOrder: async (orderData) => {
    // Simulated Supabase order creation
    return { data: { orderId: `ORDER-${Date.now()}` }, error: null }
  },
}

class CupicsartITShop {
  constructor() {
    this.currentPage = "home"
    this.cart = JSON.parse(localStorage.getItem("cupicsart_cart") || "[]")
    this.products = []
    this.blogPosts = []
    this.currentCategory = "all"
    this.currentSort = "name"
    this.currentPriceRange = "all"
    this.currentStockStatus = "all"
    this.searchTimeout = null
    this.isLoading = false

    // New checkout properties
    this.currentCheckoutStep = 1
    this.checkoutData = {
      deliveryOption: "delivery", // 'delivery' or 'pickup'
      customer: {
        name: "",
        phone: "",
        email: "",
        address: "",
        notes: "",
      },
      paymentMethod: "mobile_money",
      cartItems: [],
      subtotal: 0,
      deliveryFee: 0,
      total: 0,
    }

    this.initializeElements()
    this.bindEvents()
    this.loadData() // Load products and blog posts
    this.showPage("home")
    this.updateCartUI()
    this.updateBusinessStatus()
    this.initializeBackToTop()
    this.trackPageView()
  }

  initializeElements() {
    // Navigation
    this.navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link")
    this.mobileMenuBtn = document.getElementById("mobile-menu-btn")
    this.mobileMenu = document.getElementById("mobile-menu")
    this.mobileMenuClose = document.getElementById("mobile-menu-close")

    // Search
    this.searchInput = document.getElementById("search-input")
    this.searchBtn = document.getElementById("search-btn")
    this.searchSuggestions = document.getElementById("search-suggestions")

    // Cart
    this.cartBtn = document.getElementById("cart-btn")
    this.cartCount = document.getElementById("cart-count")
    this.cartModal = document.getElementById("cart-modal")
    this.cartItems = document.getElementById("cart-items")
    this.cartTotal = document.getElementById("cart-total")
    this.closeCart = document.getElementById("close-cart")
    this.clearCart = document.getElementById("clear-cart")
    this.checkoutBtn = document.getElementById("checkout-btn")

    // Service Modal
    this.serviceModal = document.getElementById("service-modal")
    this.closeService = document.getElementById("close-service")
    this.serviceForm = document.getElementById("service-form")
    this.cancelService = document.getElementById("cancel-service")
    this.confirmService = document.getElementById("confirm-service")
    this.serviceEstimate = document.getElementById("service-estimate")
    this.serviceTypeSelect = document.getElementById("service-type-select")
    this.serviceUrgencySelect = document.getElementById("service-urgency")
    this.serviceLocationSelect = document.getElementById("service-location")

    // Quote Modal
    this.quoteBtn = document.getElementById("quote-btn")
    this.quoteModal = document.getElementById("quote-modal")
    this.closeQuote = document.getElementById("close-quote")
    this.quoteForm = document.getElementById("quote-form")
    this.cancelQuote = document.getElementById("cancel-quote")
    this.submitQuote = document.getElementById("submit-quote")

    // Product Detail Modal
    this.productDetailModal = document.getElementById("product-detail-modal")
    this.closeProductDetail = document.getElementById("close-product-detail")
    this.productDetailContent = document.getElementById("product-detail-content")

    // Blog Modal
    this.blogPostModal = document.getElementById("blog-post-modal")
    this.closeBlogPost = document.getElementById("close-blog-post")
    this.blogPostContent = document.getElementById("blog-post-content")

    // Filters
    this.categoryBtns = document.querySelectorAll(".category-btn")
    this.blogCategoryBtns = document.querySelectorAll(".blog-category-btn")
    this.sortFilter = document.getElementById("sort-filter")
    this.priceFilter = document.getElementById("price-filter")
    this.stockFilter = document.getElementById("stock-filter")

    // Grids
    this.productsGrid = document.getElementById("products-grid")
    this.featuredProductsGrid = document.getElementById("featured-products-grid")
    this.blogPostsGrid = document.getElementById("blog-posts-grid")
    this.latestBlogPosts = document.getElementById("latest-blog-posts")
    this.featuredBlogPost = document.getElementById("featured-blog-post")
    this.loadMoreBtn = document.getElementById("load-more-btn")

    // Forms
    this.contactForm = document.getElementById("contact-form")
    this.newsletterForm = document.getElementById("newsletter-form")

    // Status elements
    this.businessStatus = document.getElementById("business-status")
    this.statusText = document.getElementById("status-text")

    // Loading overlay
    this.loadingOverlay = document.getElementById("loading-overlay")

    // Emergency call
    this.emergencyCall = document.getElementById("emergency-call")

    // New Checkout Elements
    this.checkoutModal = document.getElementById("checkout-modal")
    this.closeCheckout = document.getElementById("close-checkout")
    this.checkoutStepsIndicators = document.querySelectorAll(".checkout-steps .step-indicator")
    this.checkoutStepContents = document.querySelectorAll(".checkout-step-content")
    this.checkoutPrevBtn = document.getElementById("checkout-prev-btn")
    this.checkoutNextBtn = document.getElementById("checkout-next-btn")
    this.placeOrderBtn = document.getElementById("place-order-btn")

    // Step 1 elements
    this.deliveryOptionRadios = document.querySelectorAll('input[name="delivery_option"]')
    this.deliveryDetailsSection = document.getElementById("delivery-details-section")
    this.pickupDetailsSection = document.getElementById("pickup-details-section")
    this.checkoutName = document.getElementById("checkout-name")
    this.checkoutPhone = document.getElementById("checkout-phone")
    this.checkoutEmail = document.getElementById("checkout-email")
    this.checkoutAddress = document.getElementById("checkout-address")
    this.checkoutNotes = document.getElementById("checkout-notes")
    this.pickupName = document.getElementById("pickup-name")
    this.pickupPhone = document.getElementById("pickup-phone")
    this.pickupEmail = document.getElementById("pickup-email")

    // Step 2 elements
    this.paymentMethodRadios = document.querySelectorAll('input[name="payment_method"]')

    // Step 3 elements
    this.checkoutCartItems = document.getElementById("checkout-cart-items")
    this.checkoutSubtotal = document.getElementById("checkout-subtotal")
    this.deliveryFeeRow = document.getElementById("delivery-fee-row")
    this.checkoutDeliveryFee = document.getElementById("checkout-delivery-fee")
    this.checkoutFinalTotal = document.getElementById("checkout-final-total")
    this.summaryName = document.getElementById("summary-name")
    this.summaryPhone = document.getElementById("summary-phone")
    this.summaryEmail = document.getElementById("summary-email")
    this.summaryAddressRow = document.getElementById("summary-address-row")
    this.summaryAddress = document.getElementById("summary-address")
    this.summaryDeliveryOption = document.getElementById("summary-delivery-option")
    this.summaryNotesRow = document.getElementById("summary-notes-row")
    this.summaryNotes = document.getElementById("summary-notes")
    this.summaryPaymentMethod = document.getElementById("summary-payment-method")
  }

  bindEvents() {
    // Navigation
    this.navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const page = e.target.closest("[data-page]")?.dataset.page
        if (page) this.showPage(page)
      })
    })

    // Mobile menu
    this.mobileMenuBtn?.addEventListener("click", () => this.toggleMobileMenu())
    this.mobileMenuClose?.addEventListener("click", () => this.toggleMobileMenu())
    this.mobileMenu?.addEventListener("click", (e) => {
      if (e.target === this.mobileMenu) this.toggleMobileMenu()
    })

    // Search
    this.searchInput?.addEventListener("input", (e) => this.handleSearch(e.target.value))
    this.searchBtn?.addEventListener("click", () => this.performSearch())
    this.searchInput?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.performSearch()
    })

    // Cart
    this.cartBtn?.addEventListener("click", () => this.openCart())
    this.closeCart?.addEventListener("click", () => this.closeModal("cart-modal"))
    this.clearCart?.addEventListener("click", () => this.clearCartItems())
    this.checkoutBtn?.addEventListener("click", () => this.openCheckoutModal())

    // Service Modal
    this.closeService?.addEventListener("click", () => this.closeModal("service-modal"))
    this.cancelService?.addEventListener("click", () => this.closeModal("service-modal"))
    this.confirmService?.addEventListener("click", () => this.submitServiceBooking())
    this.serviceTypeSelect?.addEventListener("change", () => this.updateServiceEstimate())
    this.serviceUrgencySelect?.addEventListener("change", () => this.updateServiceEstimate())
    this.serviceLocationSelect?.addEventListener("change", () => this.updateServiceEstimate())

    // Quote Modal
    this.quoteBtn?.addEventListener("click", () => this.openModal("quote-modal"))
    this.closeQuote?.addEventListener("click", () => this.closeModal("quote-modal"))
    this.cancelQuote?.addEventListener("click", () => this.closeModal("quote-modal"))
    this.submitQuote?.addEventListener("click", () => this.submitQuoteRequest())

    // Product Detail Modal
    this.closeProductDetail?.addEventListener("click", () => this.closeModal("product-detail-modal"))

    // Blog Modal
    this.closeBlogPost?.addEventListener("click", () => this.closeModal("blog-post-modal"))

    // Category buttons
    this.categoryBtns?.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.categoryBtns.forEach((b) => b.classList.remove("active"))
        e.target.classList.add("active")
        this.filterByCategory(e.target.dataset.category)
      })
    })

    // Blog category buttons
    this.blogCategoryBtns?.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.blogCategoryBtns.forEach((b) => b.classList.remove("active"))
        e.target.classList.add("active")
        this.filterBlogByCategory(e.target.dataset.category)
      })
    })

    // Filters
    this.sortFilter?.addEventListener("change", (e) => {
      this.currentSort = e.target.value
      this.applyFilters()
    })
    this.priceFilter?.addEventListener("change", (e) => {
      this.currentPriceRange = e.target.value
      this.applyFilters()
    })
    this.stockFilter?.addEventListener("change", (e) => {
      this.currentStockStatus = e.target.value
      this.applyFilters()
    })

    // Load more
    this.loadMoreBtn?.addEventListener("click", () => this.showNotification("No more products to load.", "info"))

    // Contact Form
    this.contactForm?.addEventListener("submit", (e) => this.submitContactForm(e))

    // Newsletter Form
    this.newsletterForm?.addEventListener("submit", (e) => this.submitNewsletterForm(e))

    // Emergency call
    this.emergencyCall?.addEventListener("click", () => {
      window.location.href = `tel:${APP_CONFIG.contact.phone}`
    })

    // FAQ items
    document.querySelectorAll(".faq-question").forEach((question) => {
      question.addEventListener("click", () => {
        const faqItem = question.parentElement
        const answer = faqItem.querySelector(".faq-answer")
        const icon = question.querySelector("i")

        faqItem.classList.toggle("active")
        if (faqItem.classList.contains("active")) {
          answer.style.maxHeight = answer.scrollHeight + "px"
          icon.style.transform = "rotate(180deg)"
        } else {
          answer.style.maxHeight = "0"
          icon.style.transform = "rotate(0deg)"
        }
      })
    })

    // Close modals on outside click
    window.addEventListener("click", (e) => {
      if (e.target.classList.contains("modal")) {
        this.closeModal(e.target.id)
      }
    })

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.closeAllModals()
    })

    // Scroll events
    window.addEventListener("scroll", () => {
      this.handleScroll()
    })

    // Update business status every minute
    setInterval(() => this.updateBusinessStatus(), 60000)

    // Checkout Modal
    this.closeCheckout?.addEventListener("click", () => this.closeModal("checkout-modal"))
    this.checkoutPrevBtn?.addEventListener("click", () => this.prevCheckoutStep())
    this.checkoutNextBtn?.addEventListener("click", () => this.nextCheckoutStep())
    this.placeOrderBtn?.addEventListener("click", () => this.submitOrder())

    this.deliveryOptionRadios.forEach((radio) => {
      radio.addEventListener("change", (e) => this.toggleDeliveryOption(e.target.value))
    })
    this.paymentMethodRadios.forEach((radio) => {
      radio.addEventListener("change", (e) => (this.checkoutData.paymentMethod = e.target.value))
    })
  }

  // --- Data Loading and Management ---
  async loadData() {
    this.showLoading(true)
    try {
      // Try to load from Supabase first
      const { data: supabaseProducts, error: productsError } = await supabaseClient.getProducts()
      if (!productsError && supabaseProducts.length > 0) {
        this.products = supabaseProducts
      } else {
        console.warn("Supabase products not available, falling back to local data:", productsError?.message)
        this.products = this.getLocalProducts()
      }

      const { data: supabasePosts, error: postsError } = await supabaseClient.getBlogPosts()
      if (!postsError && supabasePosts.length > 0) {
        this.blogPosts = supabasePosts
      } else {
        console.warn("Supabase blog posts not available, falling back to local data:", postsError?.message)
        this.blogPosts = this.getLocalBlogPosts()
      }

      this.displayProducts()
      this.loadFeaturedProducts()
      this.displayBlogPosts()
      this.loadLatestBlogPosts()
      this.loadFeaturedBlogPost()
    } catch (error) {
      console.error("Error loading data:", error)
      this.products = this.getLocalProducts()
      this.blogPosts = this.getLocalBlogPosts()
      this.displayProducts()
      this.loadFeaturedProducts()
      this.displayBlogPosts()
      this.loadLatestBlogPosts()
      this.loadFeaturedBlogPost()
    } finally {
      this.showLoading(false)
    }
  }

  getLocalProducts() {
    return [
      // Storage
      {
        id: "prod1",
        name: "Kingston A400 240GB SSD",
        image: "ssd.jpg",
        category: "storage",
        price: 35000,
        description:
          "Boost your system's performance with this reliable Kingston A400 SSD. Faster boot-ups, shutdowns, and application loading.",
        specs: { Capacity: "240GB", Interface: "SATA Rev. 3.0", Read: "500MB/s", Write: "350MB/s" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod2",
        name: "Samsung 870 EVO 500GB SSD",
        image: "Samsung 870 EVO 500GB SSD.jpg",
        category: "storage",
        price: 80000,
        description: "High-performance SSD for everyday computing. Exceptional reliability and speed.",
        specs: { Capacity: "500GB", Interface: "SATA III", Read: "560MB/s", Write: "530MB/s" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod25",
        name: "Crucial MX500 1TB SSD",
        image: "Crucial MX500 1TB SSD.jpg",
        category: "storage",
        price: 190000,
        description: "Reliable and fast 1TB SSD for significant storage upgrade.",
        specs: { Capacity: "1TB", Interface: "SATA III", Read: "560MB/s", Write: "510MB/s" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod3",
        name: "WD Blue 1TB HDD",
        image: "WD Blue 1TB HDD.jpg",
        category: "storage",
        price: 50000,
        description: "Reliable internal hard drive for desktops. Ideal for storing large files, games, and media.",
        specs: { Capacity: "1TB", Interface: "SATA III", RPM: "7200", Cache: "64MB" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod4",
        name: "Seagate Barracuda 2TB HDD",
        image: "Seagate Barracuda 2TB HDD.jpg",
        category: "storage",
        price: 85000,
        description: "Expand your storage with this high-capacity 2TB internal hard drive.",
        specs: { Capacity: "2TB", Interface: "SATA III", RPM: "7200", Cache: "256MB" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod5",
        name: "SanDisk Ultra 128GB USB 3.0 Flash Drive",
        image: "SanDisk Ultra 128GB USB 3.0 Flash Drive.jpg",
        category: "storage",
        price: 40000,
        description: "Fast USB 3.0 flash drive for quick file transfers.",
        specs: { Capacity: "128GB", Interface: "USB 3.0", Read: "130MB/s" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      // Networking
      {
        id: "prod6",
        name: "TP-Link Archer C6 AC1200 Router",
        image: "TP-Link Archer C6 AC1200 Router.jpg",
        category: "networking",
        price: 45000,
        description: "Dual-band Wi-Fi router for fast and reliable home network.",
        specs: { Speed: "1200Mbps", Bands: "Dual-Band", Ports: "4x LAN, 1x WAN" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod7",
        name: "D-Link DGS-1008A 8-Port Gigabit Switch",
        image: "D-Link DGS-1008A 8-Port Gigabit Switch.jpg",
        category: "networking",
        price: 28000,
        description: "Expand your wired network with this unmanaged 8-port Gigabit switch.",
        specs: { Ports: "8x Gigabit Ethernet", Type: "Unmanaged", Features: "Plug & Play" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod8",
        name: "Cat6 Ethernet Cable (10m)",
        image: "Cat6 Ethernet Cable (10m).jpg",
        category: "networking",
        price: 8000,
        description: "High-speed Cat6 Ethernet cable for reliable network connections. Perfect for home or office use.",
        specs: { Length: "10m", Type: "Cat6", Connector: "RJ45", Speed: "1Gbps" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod9",
        name: "TP-Link TL-WN823N USB Wi-Fi Adapter",
        image: "TP-Link TL-WN823N USB Wi-Fi Adapter.jpg",
        category: "networking",
        price: 12000,
        description: "Compact USB Wi-Fi adapter for desktops and laptops. Get fast wireless internet connectivity.",
        specs: { Interface: "USB 2.0", Speed: "300Mbps", Standard: "802.11n", Security: "WPA/WPA2" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      // Tools & Testers
      {
        id: "prod10",
        name: "RJ45 Crimping Tool Kit",
        image: "RJ45 Crimping Tool Kit.jpg",
        category: "tools",
        price: 15000,
        description:
          "Essential tool kit for network cable installation. Includes crimper, cable tester, and wire stripper.",
        specs: { Includes: "Crimper, Tester, Stripper", Compatibility: "RJ45, RJ11", Material: "Steel" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod11",
        name: "Network Cable Tester",
        image: "Network Cable Tester.jpg", // Using adapter placeholder
        category: "tools",
        price: 9000,
        description: "Quickly test Ethernet and telephone cables for continuity and wiring faults.",
        specs: { Compatibility: "RJ45, RJ11", Power: "9V Battery" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod12",
        name: "Precision Screwdriver Set (32-in-1)",
        image: "Precision Screwdriver Set (32-in-1).jpg", // Using adapter placeholder
        category: "tools",
        price: 7500, 
        description: "Versatile screwdriver set for repairing electronics, laptops, and smartphones.",
        specs: { Bits: "32 types", Material: "Chrome Vanadium Steel", Handle: "Non-slip" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod26",
        name: "Anti-Static Wrist Strap",
        image: "Anti-Static Wrist Strap.jpg", // Placeholder
        category: "tools",
        price: 3000,
        description: "Protect sensitive electronics from static discharge during repairs.",
        specs: { Type: "Adjustable", Resistance: "1M Ohm" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod27",
        name: "Thermal Paste (Arctic MX-4)",
        image: "Thermal Paste (Arctic MX-4).jpg", // Placeholder
        category: "tools",
        price: 8000,
        description: "High-performance thermal compound for CPU/GPU cooling.",
        specs: { Weight: "4g", Conductivity: "8.5 W/mK" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      // PC Components
      {
        id: "prod13",
        name: "Corsair Vengeance LPX 8GB DDR4 RAM",
        image: "Corsair Vengeance LPX 8GB DDR4 RAM.jpg", // Placeholder
        category: "components",
        price: 45000,
        description:
          "Upgrade your PC's memory with this 8GB DDR4 RAM module. Enhance multitasking and system responsiveness.",
        specs: { Capacity: "8GB", Type: "DDR4", Speed: "3200MHz", FormFactor: "DIMM" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod14",
        name: "Intel Core i5-12400F Processor",
        image: "Intel Core i5-12400F Processor.jpg", // Placeholder
        category: "components",
        price: 250000,
        description: "Powerful 12th Gen Intel processor for gaming and productivity.",
        specs: { Cores: "6", Threads: "12", BaseClock: "2.5 GHz", MaxBoost: "4.4 GHz" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod15",
        name: "NVIDIA GeForce RTX 3060 Graphics Card",
        image: "NVIDIA GeForce RTX 3060 Graphics Card.jpg", // Placeholder
        category: "Graphics Card",
        price: 600000,
        description: "Experience stunning visuals and high frame rates with this powerful GPU.",
        specs: { VRAM: "12GB GDDR6", Interface: "PCIe 4.0", Outputs: "HDMI, DisplayPort" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod16",
        name: "ASUS Prime B660M-A Motherboard",
        image: "ASUS Prime B660M-A Motherboard.jpg", // Placeholder
        category: "components",
        price: 180000,
        description: "Micro-ATX motherboard supporting 12th Gen Intel CPUs.",
        specs: { Socket: "LGA1700", RAMSlots: "4x DDR4", FormFactor: "Micro-ATX" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod17",
        name: "Corsair RM750e 750W Power Supply",
        image: "Corsair RM750e 750W Power Supply.jpg", // Placeholder
        category: "components",
        price: 120000,
        description: "Fully modular 750W power supply for reliable system power.",
        specs: { Wattage: "750W", Efficiency: "80 Plus Gold", FormFactor: "ATX" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod28",
        name: "Focusrite Scarlett 2i2 Audio Interface",
        image: "Focusrite Scarlett 2i2 Audio Interface.jpg", // Placeholder
        category: "components", // Categorizing under components for now, could be 'audio'
        price: 110000,
        description: "2-in, 2-out USB audio interface for studio music production.",
        specs: { Inputs: "2x XLR/TRS Combo", Outputs: "2x TRS", Connectivity: "USB-C" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      // Peripherals
      {
        id: "prod18",
        name: "Logitech K120 USB Keyboard",
        image: "Logitech K120 USB Keyboard.jpg",
        category: "peripherals",
        price: 10000,
        description: "Durable and comfortable full-size USB keyboard for everyday use.",
        specs: { Connection: "USB", Layout: "Full-size", Features: "Spill-resistant" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod19",
        name: "Logitech M185 Wireless Mouse",
        image: "Logitech M185 Wireless Mouse.jpg",
        category: "peripherals",
        price: 8000,
        description: "Compact and reliable wireless mouse for laptops and desktops.",
        specs: { Connection: "Wireless (USB Receiver)", DPI: "1000", Battery: "AA" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod20",
        name: "Dell 24-inch Full HD Monitor",
        image: "Dell 24-inch Full HD Monitor.jpg",
        category: "peripherals",
        price: 150000,
        description: "Vibrant 24-inch Full HD monitor for work and entertainment.",
        specs: { Size: "24-inch", Resolution: "1920x1080", Panel: "IPS", RefreshRate: "75Hz" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod21",
        name: "Logitech C920s HD Pro Webcam",
        image: "Logitech C920s HD Pro Webcam.jpg",
        category: "peripherals",
        price: 60000,
        description: "Full HD 1080p webcam with privacy shutter for video calls and streaming.",
        specs: { Resolution: "1080p", FrameRate: "30fps", Features: "Autofocus, Stereo Mic" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      // Printers
      {
        id: "prod22",
        name: "HP LaserJet Pro M15w Printer",
        image: "HP LaserJet Pro M15w Printer.jpg",
        category: "printers",
        price: 120000,
        description: "Compact wireless monochrome laser printer for home and small office.",
        specs: { Type: "Laser", Connectivity: "Wi-Fi, USB", Functions: "Print Only", Speed: "19 ppm" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod23",
        name: "Epson EcoTank L3250 Inkjet Printer",
        image: "Epson EcoTank L3250 Inkjet Printer.jpg",
        category: "printers",
        price: 180000,
        description: "All-in-one inkjet printer with refillable ink tanks for ultra-low cost printing.",
        specs: { Type: "Inkjet", Connectivity: "Wi-Fi, USB", Functions: "Print, Scan, Copy", Features: "EcoTank" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod29",
        name: "Canon PIXMA G3420 Inkjet Printer",
        image: "Canon PIXMA G3420 Inkjet Printer.jpg",
        category: "printers",
        price: 170000,
        description: "Wireless MegaTank All-in-One printer for high-volume, low-cost printing.",
        specs: { Type: "Inkjet", Connectivity: "Wi-Fi, USB", Functions: "Print, Scan, Copy", Features: "MegaTank" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod24",
        name: "HP 65XL Black Ink Cartridge",
        image: "HP 65XL Black Ink Cartridge.jpg", // Placeholder
        category: "accessories", // Categorizing ink as accessory
        price: 18000,
        description: "Original HP 65XL high-yield black ink cartridge.",
        specs: { Color: "Black", Yield: "Up to 300 pages", Compatibility: "HP DeskJet 2600/3700 series" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      // New: Audio  USB
      {
        id: "prod30",
        name: "Sony WH-1000XM5 Noise Cancelling Headphones",
        image: "Sony WH-1000XM5 Noise Cancelling Headphones.jpg",
        category: "audio",
        price: 130000,
        description: "Industry-leading noise cancellation with exceptional sound quality.",
        specs: { Type: "Over-ear", Connectivity: "Bluetooth 5.2", BatteryLife: "30 hours" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
       {
        id: "prod41",
        name: "Oraimo",
        image: "Oraimo.jpg",
        category: "audio",
        price: 70000,
        description: "Industry-leading noise cancellation with exceptional sound quality.",
        specs: { Type: "Over-ear", Connectivity: "Bluetooth 5.2", BatteryLife: "6hour ++" },
        stockStatus: "in-stock",
        isFeatured: true,
      },


        {
        id: "prod100",
        name: "Oraimo new Brand",
        image: "Oraimo new Brand.jpg",
        category: "audio",
        price: 75000,
        description: "Industry-leading noise cancellation with exceptional sound quality.",
        specs: { Type: "Over-ear", Connectivity: "Bluetooth 5.2", BatteryLife: "6hour ++" },
        stockStatus: "in-stock",
        isFeatured: true,
      },



      {
        id: "prod31",
        name: "JBL Flip 6 Portable Bluetooth Speaker",
        image: "JBL Flip 6 Portable Bluetooth Speaker.jpg",
        category: "audio",
        price: 70000,
        description: "Powerful sound with deep bass, IP67 waterproof and dustproof.",
        specs: { Connectivity: "Bluetooth 5.1", BatteryLife: "12 hours", Waterproof: "IP67" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
      {
        id: "prod32",
        name: "KRK Rokit 5 G4 Studio Monitor (Single)",
        image: "KRK Rokit 5 G4 Studio Monitor (Single).jpg",
        category: "audio",
        price: 180000,
        description: "Professional 5-inch powered studio monitor for accurate audio reproduction.",
        specs: { Size: "5-inch", Type: "Active", FrequencyResponse: "43Hz - 40kHz" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod33",
        name: "Apple AirPods Pro (2nd Gen)",
        image: "Apple AirPods Pro (2nd Gen).jpg",
        category: "audio",
        price: 280000,
        description: "Active Noise Cancellation and Adaptive Transparency for immersive sound.",
        specs: { Type: "In-ear", Connectivity: "Bluetooth", BatteryLife: "6 hours (earbuds)" },
        stockStatus: "in-stock",
        isFeatured: false,
      },
       {
        id: "prod107",
        name: "1 in all USB cable",
        image: "1 in all USB cable.jpg",
        category: "USB",
        price: 10000,
        description: "Data transfer usb, faster charger cables.",
        specs: { Type: "1 in all", Connectivity: "wired" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      {
        id: "prod108",
        name: "USB Adaptor",
        image: "USB Adaptor.jpg",
        category: "USB adaptor",
        price: 10000,
        description: "faster charger adaptor.",
        specs: { Type: "USB", Connectivity: "wired" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

            {
        id: "prod108",
        name: "USB Cables",
        image: "USB Cables.jpg",
        category: "USB cables",
        price: 10000,
        description: "faster charger cables.",
        specs: { Type: "C, B,", Connectivity: "wired" },
        stockStatus: "in-stock",
        isFeatured: false,
      },



      

      // New: Software
      {
        id: "prod34",
        name: "Microsoft Windows 11 Pro (Digital License)",
        image: "Microsoft Windows 11 Pro (Digital License).jpg",
        category: "software",
        price: 50000,
        description: "The latest Windows operating system for professionals and businesses.",
        specs: { Version: "Pro", License: "Digital", Architecture: "64-bit" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod35",
        name: "Microsoft Windows 11 Home (Digital License)",
        image: "Microsoft Windows 11 Home (Digital License).jpg",
        category: "software",
        price: 25000,
        description: "Familiar and easy-to-use Windows operating system for home users.",
        specs: { Version: "Home", License: "Digital", Architecture: "64-bit" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

      // New: TVs & Phone
      {
        id: "prod36",
        name: "Samsung 55-inch AU8000 4K Smart TV",
        image: "Samsung 55-inch AU8000 4K Smart TV.jpg",
        category: "tvs",
        price: 650000,
        description: "Vibrant 4K UHD picture with smart TV features for endless entertainment.",
        specs: { Size: "55-inch", Resolution: "4K UHD", SmartTV: "Yes", Panel: "LED" },
        stockStatus: "in-stock",
        isFeatured: true,
      },
      {
        id: "prod37",
        name: "LG 65-inch C2 Series OLED 4K Smart TV",
        image: "LG 65-inch C2 Series OLED 4K Smart TV.jpg",
        category: "tvs",
        price: 1500000,
        description: "Stunning OLED display with perfect blacks and incredible contrast.",
        specs: { Size: "65-inch", Resolution: "4K UHD", SmartTV: "webOS", Panel: "OLED" },
        stockStatus: "in-stock",
        isFeatured: false,
      },


            {
        id: "prod40",
        name: "Redmi 9",
        image: "Redmi 9.jpg",
        category: "phones",
        price: 170000,
       description: "Launched 2023, Media Tek Helio G80 proccessor good for gaming, 50MP Triple Cameras.",
        specs: { Size: "6.53-inch", Resolution: "1080x2340", SmartPHONE: "AbOS", Panel: "5020mAh" },
        stockStatus: "in-stock",
        isFeatured: false,
      },

        {
        id: "prod102",
        name: "Redmi 10",
        image: "Redmi 10.jpg",
        category: "phones",
        price: 230000,
        description: "Launched 2021, Media Tek Halio, GG88.",
        specs: { Size: "6.5-inch", Resolution: "GG3P", Smartphone: "webOS", Panel: "50MP AI squad-camera" },
        stockStatus: "in-stock",
        isFeatured: false,
      },


        {
        id: "prod103",
        name: "Redmi 11",
        image: "Redmi 11.jpg",
        category: "phones",
        price: 290000,
        description: "Launched 2022 september, Media Tek Helio G99 proccessor, it good for gaming, 50MP Triple Cameras.",
        specs: { Size: "6.58-inch", Resolution: "IP52", Smartphone: "AOS", Panel: "GGP"},
        stockStatus: "in-stock",
        isFeatured: false,
      },


      {
        id: "prod104",
        name: "Redmi 12",
        image: "Redmi 12.jpg",
        category: "phones",
        price: 250000,
        description: "Launched 2023, Media Tek Helio G88 proccessor, 50MP Triple Cameras.",
        Battery: "5000mAh with 18w fast charge",
        specs: { Size: "6.59-inch", Resolution: "MTHG88", Smartphone: "AOS", Panel: "FHD+90HZ Display" },
        stockStatus: "in-stock",
        isFeatured: false,
      },




        {
        id: "prod105",
        name: "Iphone 16",
        image: "Iphone.jpg",
        category: "phones",
        price: 1700000,
        description: "Released in 2025, dual 12 MP Cameras & IP68 water resistance",
        specs: { Size: "6.1-inch", Resolution: "Liquid display", Smartphone: "IOS", Panel: "AI3 Bionic chip"},
        stockStatus: "in-stock",
        isFeatured: false,
      },

        {
        id: "prod106",
        name: "Iphone 11",
        image: "Iphone 11.jpg",
        category: "phones",
        price: 1000000,
        description: "Released in 2019, dual 12 MP Cameras & IP68 water resistance",
        specs: { Size: "6.1-inch", Resolution: "Liquid display", Smartphone: "IOS", Panel: "AI3 Bionic chip"},
        stockStatus: "in-stock",
        isFeatured: true,
        tag: "kondwani",
      },



      //ear buds
      {
      id: "prod101",
      name: "oraimo",
      image: "Oraimo.jpg",
      category: "earbuds",
      price: "10000",
      description: "Very strong and sound Oraimo earbuds with fair price",
      specs: "industry standards, standard colors",
      stockStatus: "in-stock",
      isFeatured: true,


      },
    ]
  }

  getLocalBlogPosts() {
    return [
      {
        id: 1,
        title: "How We Saved a Local Business from Complete Data Loss",
        slug: "saved-business-data-loss",
        category: "success-stories",
        image: "Data recovery.jpg",
        date: "2024-07-20",
        likes: 15,
        comments: 3,
        excerpt:
          "When Malawi Trading Company's server crashed, they thought they had lost 5 years of customer data. Here's how we recovered everything and implemented a backup system.",
        content: `
          <p>It was a Tuesday morning when I received one of the most urgent calls in my career. The manager of Malawi Trading Company was in panic - their main server had crashed, and they couldn't access any of their customer data, inventory records, or financial information from the past 5 years.</p>
          
          <h3>The Crisis</h3>
          <p>The company's hard drive had suffered a mechanical failure, and their last backup was from 6 months ago. They were facing the possibility of losing critical business data that could potentially shut down their operations.</p>
          
          <h3>Our Approach</h3>
          <p>I immediately drove to their office with my data recovery equipment. After assessing the situation, I determined that while the drive had mechanical issues, the data platters were still intact. This gave us hope for a successful recovery.</p>
          
          <h3>The Recovery Process</h3>
          <p>Using specialized data recovery software and techniques, I was able to create a sector-by-sector image of the failing drive. The process took 18 hours, but we successfully recovered 99.7% of their data, including all customer records and financial information.</p>
          
          <h3>Prevention for the Future</h3>
          <p>After the recovery, I implemented a comprehensive backup strategy including:</p>
          <ul>
            <li>Daily automated backups to cloud storage</li>
            <li>Weekly local backup verification</li>
            <li>Off-site storage for critical data</li>
          </ul>
          <p>This incident highlighted the importance of robust backup solutions. Malawi Trading Company is now operating smoothly with peace of mind, knowing their data is secure.</p>
        `,
      },
      {
        id: 2,
        title: "5 Essential Tech Tips for a Faster Computer",
        slug: "5-tech-tips-faster-computer",
        category: "tech-tips",
        image: "5 tips.jpg",
        date: "2024-07-15",
        likes: 22,
        comments: 5,
        excerpt:
          "Is your computer running slow? Here are 5 simple yet effective tips from our experts to speed up your PC without spending a fortune.",
        content: `
          <p>A slow computer can be incredibly frustrating. Before you consider buying a new one, try these expert tips to boost your current machine's performance:</p>
          <ol>
            <li><strong>Clean Up Your Hard Drive:</strong> Delete unnecessary files, empty your recycle bin, and uninstall programs you no longer use.</li>
            <li><strong>Limit Startup Programs:</strong> Many applications launch automatically when you start your computer, slowing down boot times. Disable unnecessary ones from Task Manager.</li>
            <li><strong>Run Disk Cleanup and Defragment:</strong> These built-in tools can help optimize your storage. (For SSDs, defragmentation is not needed).</li>
            <li><strong>Upgrade RAM:</strong> If you frequently multitask or use demanding applications, more RAM can significantly improve responsiveness.</li>
            <li><strong>Install an SSD:</strong> Replacing your old HDD with a Solid State Drive is the single most impactful upgrade for overall speed.</li>
          </ol>
          <p>If these tips don't help, feel free to contact us for a professional diagnosis!</p>
        `,
      },
      {
        id: 3,
        title: "Understanding Network Cables: Cat5e vs. Cat6 vs. Cat7",
        slug: "understanding-network-cables",
        category: "tutorials",
        image: "Network cables.jpg",
        date: "2024-07-10",
        likes: 10,
        comments: 2,
        excerpt:
          "Choosing the right network cable is crucial for optimal internet speed. Learn the differences between Cat5e, Cat6, and Cat7 cables.",
        content: `
          <p>Network cables, often called Ethernet cables, are essential for wired internet connections. But with so many types, which one should you choose?</p>
          
          <h3>Cat5e (Category 5e)</h3>
          <ul>
            <li><strong>Speed:</strong> Up to 1 Gigabit per second (Gbps)</li>
            <li><strong>Bandwidth:</strong> 100 MHz</li>
            <li><strong>Use:</strong> Common for home networks, sufficient for most broadband connections.</li>
          </ul>
          
          <h3>Cat6 (Category 6)</h3>
          <ul>
            <li><strong>Speed:</strong> Up to 10 Gbps (for shorter distances, up to 55 meters)</li>
            <li><strong>Bandwidth:</strong> 250 MHz</li>
            <li><strong>Use:</strong> Better for offices, gaming, and future-proofing. Reduces crosstalk.</li>
          </ul>
          
          <h3>Cat7 (Category 7)</h3>
          <ul>
            <li><strong>Speed:</strong> Up to 10 Gbps</li>
            <li><strong>Bandwidth:</strong> 600 MHz</li>
            <li><strong>Use:</strong> Designed for high-speed Ethernet over longer distances. Often shielded to reduce interference.</li>
          </ul>
          <p>For most home users, Cat5e or Cat6 is perfectly adequate. For professional setups or very high-speed requirements, Cat6a or Cat7 might be considered.</p>
        `,
      },
      {
        id: 4,
        title: "Cupicsart IT Solutions: Our Commitment to Customer Satisfaction",
        slug: "commitment-to-customer-satisfaction",
        category: "company-news",
        image: "logo.jpg",
        date: "2024-07-01",
        likes: 8,
        comments: 1,
        excerpt:
          "At Cupicsart IT Solutions, our customers are at the heart of everything we do. Learn about our dedication to providing top-notch service and support.",
        content: `
          <p>Since our founding in 2020, Cupicsart IT Solutions has been driven by a singular mission: to provide unparalleled IT services and hardware solutions with a focus on customer satisfaction.</p>
          
          <h3>Our Pillars of Service:</h3>
          <ul>
            <li><strong>Expertise:</strong> Our technicians are highly trained and continuously updated on the latest technologies.</li>
            <li><strong>Transparency:</strong> We believe in clear communication and honest pricing. No hidden fees, ever.</li>
            <li><strong>Speed & Efficiency:</strong> We understand that your time is valuable, so we strive for quick turnarounds without compromising quality.</li>
            <li><strong>Reliability:</strong> All our repairs and products come with a warranty, giving you peace of mind.</li>
            <li><strong>Personalized Support:</strong> We listen to your needs and offer tailored solutions, whether you're an individual or a large business.</li>
          </ul>
          <p>We are constantly working to improve our services and appreciate your trust in us. Your feedback helps us grow!</p>
        `,
      },
    ]
  }

  // --- UI Rendering ---
  formatCurrency(amount) {
    return new Intl.NumberFormat(APP_CONFIG.currency.locale, {
      style: "currency",
      currency: APP_CONFIG.currency.code,
      minimumFractionDigits: 0, // Malawi Kwacha typically doesn't use decimals
      maximumFractionDigits: 0,
    }).format(amount)
  }

  displayProducts() {
    const filteredProducts = this.products
      .filter((product) => {
        const categoryMatch = this.currentCategory === "all" || product.category === this.currentCategory
        const stockMatch = this.currentStockStatus === "all" || product.stockStatus === this.currentStockStatus
        const priceMatch =
          this.currentPriceRange === "all" ||
          (() => {
            const [min, max] = this.currentPriceRange.split("-").map(Number)
            if (this.currentPriceRange.endsWith("+")) {
              return product.price >= min
            }
            return product.price >= min && product.price <= max
          })()
        return categoryMatch && stockMatch && priceMatch
      })
      .sort((a, b) => {
        if (this.currentSort === "name") {
          return a.name.localeCompare(b.name)
        } else if (this.currentSort === "price-low") {
          return a.price - b.price
        } else if (this.currentSort === "price-high") {
          return b.price - a.price
        } else if (this.currentSort === "newest") {
          // Assuming products have a 'createdAt' or similar for newest
          return 0 // Placeholder, implement if date available
        } else if (this.currentSort === "popular") {
          // Placeholder, implement if popularity metric available
          return 0
        }
        return 0
      })

    if (this.productsGrid) {
      this.productsGrid.innerHTML = ""
      if (filteredProducts.length === 0) {
        this.productsGrid.innerHTML = `
          <div class="no-products">
            <i class="fas fa-box-open"></i>
            <h3>No products found matching your criteria.</h3>
            <p>Try adjusting your filters or search terms.</p>
          </div>
        `
      } else {
        filteredProducts.forEach((product) => {
          this.productsGrid.innerHTML += this.createProductCard(product)
        })
      }
    }
  }

  createProductCard(product) {
    const stockBadge = product.stockStatus === "in-stock" ? "in-stock" : "out-of-stock"
    const stockText = product.stockStatus === "in-stock" ? "In Stock" : "Out of Stock"
    const featuredBadge = product.isFeatured ? `<span class="featured-badge">Featured</span>` : ""

    return `
      <div class="product-card" onclick="shop.openProductDetailModal('${product.id}')">
        <div class="product-image-container">
          <img src="${product.image}" alt="${product.name}" class="product-image">
          <span class="product-badge ${stockBadge}">${stockText}</span>
          ${featuredBadge}
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description.substring(0, 80)}...</p>
          <div class="product-price">${this.formatCurrency(product.price)}</div>
          <div class="product-actions">
            <button class="btn-primary" onclick="event.stopPropagation(); shop.addToCart('${product.id}')">
              <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
            <button class="btn-secondary" onclick="event.stopPropagation(); shop.showNotification('Product added to wishlist!', 'info')">
              <i class="fas fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `
  }

  loadFeaturedProducts() {
    if (this.featuredProductsGrid) {
      this.featuredProductsGrid.innerHTML = ""
      const featured = this.products.filter((p) => p.isFeatured).slice(0, 4) // Show up to 4 featured
      featured.forEach((product) => {
        this.featuredProductsGrid.innerHTML += this.createProductCard(product)
      })
    }
  }

  displayBlogPosts() {
    const filteredPosts = this.blogPosts.filter((post) => {
      return this.currentBlogCategory === "all" || post.category === this.currentBlogCategory
    })

    if (this.blogPostsGrid) {
      this.blogPostsGrid.innerHTML = ""
      filteredPosts.forEach((post) => {
        this.blogPostsGrid.innerHTML += this.createBlogPostCard(post)
      })
    }
  }

  createBlogPostCard(post) {
    return `
      <div class="blog-post-card" onclick="shop.openBlogPostModal('${post.slug}')">
        <img src="${post.image}" alt="${post.title}" class="blog-post-image">
        <div class="blog-post-content">
          <div class="blog-post-meta">
            <span class="blog-post-category">${post.category}</span>
            <span><i class="fas fa-calendar-alt"></i> ${new Date(post.date).toLocaleDateString()}</span>
          </div>
          <h3 class="blog-post-title">${post.title}</h3>
          <p class="blog-post-excerpt">${post.excerpt}</p>
          <div class="blog-post-footer">
            <div class="blog-post-likes">
              <i class="fas fa-heart"></i> ${post.likes} Likes
            </div>
            <div class="blog-post-comments">
              <i class="fas fa-comment"></i> ${post.comments} Comments
            </div>
          </div>
        </div>
      </div>
    `
  }

  loadLatestBlogPosts() {
    if (this.latestBlogPosts) {
      this.latestBlogPosts.innerHTML = ""
      const latest = this.blogPosts.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3)
      latest.forEach((post) => {
        this.latestBlogPosts.innerHTML += this.createBlogPostCard(post)
      })
    }
  }

  loadFeaturedBlogPost() {
    if (this.featuredBlogPost) {
      const featured = this.blogPosts.find((post) => post.id === 1) || this.blogPosts[0] // Use first as fallback
      if (featured) {
        this.featuredBlogPost.innerHTML = `
          <div class="featured-post-content">
            <img src="${featured.image}" alt="${featured.title}" class="blog-post-image">
            <div class="blog-post-info">
              <div class="blog-post-meta">
                <span class="blog-post-category">${featured.category}</span>
                <span><i class="fas fa-calendar-alt"></i> ${new Date(featured.date).toLocaleDateString()}</span>
              </div>
              <h2 class="blog-post-title">${featured.title}</h2>
              <p class="blog-post-excerpt">${featured.excerpt}</p>
              <button class="btn-primary" onclick="shop.openBlogPostModal('${featured.slug}')">
                Read More <i class="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        `
      }
    }
  }

  // --- Navigation & Page Management ---
  showPage(pageId) {
    document.querySelectorAll(".page").forEach((page) => {
      page.classList.remove("active")
    })
    document.getElementById(`${pageId}-page`)?.classList.add("active")

    this.navLinks.forEach((link) => link.classList.remove("active"))
    document.querySelector(`.nav-link[data-page="${pageId}"]`)?.classList.add("active")
    document.querySelector(`.mobile-nav-link[data-page="${pageId}"]`)?.classList.add("active")

    this.currentPage = pageId
    this.toggleMobileMenu(false) // Close mobile menu on navigation
    window.scrollTo({ top: 0, behavior: "smooth" })
    this.trackPageView(pageId)
  }

  toggleMobileMenu(forceState = null) {
    if (forceState !== null) {
      this.mobileMenu.classList.toggle("active", forceState)
    } else {
      this.mobileMenu.classList.toggle("active")
    }
  }

  showProductCategory(category) {
    this.showPage("products")
    this.currentCategory = category
    this.categoryBtns.forEach((btn) => {
      if (btn.dataset.category === category) {
        btn.classList.add("active")
      } else {
        btn.classList.remove("active")
      }
    })
    this.applyFilters()
  }

  showService(serviceId) {
    this.showPage("services")
    setTimeout(() => {
      const serviceSection = document.getElementById(`${serviceId}-section`)
      if (serviceSection) {
        serviceSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 100) // Small delay to allow page to render
  }

  // --- Search Functionality ---
  handleSearch(query) {
    clearTimeout(this.searchTimeout)
    if (query.length < 2) {
      this.searchSuggestions.style.display = "none"
      this.searchSuggestions.innerHTML = ""
      return
    }

    this.searchTimeout = setTimeout(async () => {
      let results = []
      // Try Supabase search first
      const { data, error } = await supabaseClient.searchProducts(query)
      if (!error && data.length > 0) {
        results = data
      } else {
        // Fallback to local search
        results = this.products.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase()),
        )
      }

      this.searchSuggestions.innerHTML = ""
      if (results.length > 0) {
        results.slice(0, 5).forEach((product) => {
          const suggestionDiv = document.createElement("div")
          suggestionDiv.classList.add("search-suggestion")
          suggestionDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="suggestion-info">
              <div class="suggestion-name">${product.name}</div>
              <div class="suggestion-price">${this.formatCurrency(product.price)}</div>
            </div>
          `
          suggestionDiv.addEventListener("click", () => {
            this.openProductDetailModal(product.id)
            this.searchSuggestions.style.display = "none"
            this.searchInput.value = ""
          })
          this.searchSuggestions.appendChild(suggestionDiv)
        })
        this.searchSuggestions.style.display = "block"
      } else {
        this.searchSuggestions.style.display = "none"
      }
    }, 300)
  }

  performSearch() {
    const query = this.searchInput.value.trim()
    if (query) {
      this.showPage("products")
      this.currentCategory = "all" // Reset category filter
      this.searchInput.value = "" // Clear search input
      this.searchSuggestions.style.display = "none"
      this.applyFilters() // Re-apply filters to show all products
      this.showNotification(`Searching for "${query}"... (Actual search not implemented)`, "info")
    }
  }

  // --- Cart Functionality ---
  openCart() {
    this.renderCartItems()
    this.openModal("cart-modal")
  }

  addToCart(productId) {
    const product = this.products.find((p) => p.id === productId)
    if (!product) {
      this.showNotification("Product not found!", "error")
      return
    }

    const existingItem = this.cart.find((item) => item.id === productId)
    if (existingItem) {
      existingItem.quantity++
    } else {
      this.cart.push({ ...product, quantity: 1 })
    }

    this.saveCart()
    this.updateCartUI()
    this.showNotification(`${product.name} added to cart!`, "success")
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter((item) => item.id !== productId)
    this.saveCart()
    this.updateCartUI()
    this.renderCartItems() // Re-render cart modal if open
    this.showNotification("Item removed from cart.", "info")
  }

  updateQuantity(productId, change) {
    const item = this.cart.find((i) => i.id === productId)
    if (item) {
      item.quantity += change
      if (item.quantity <= 0) {
        this.removeFromCart(productId)
      } else {
        this.saveCart()
        this.updateCartUI()
        this.renderCartItems()
      }
    }
  }

  clearCartItems() {
    this.cart = []
    this.saveCart()
    this.updateCartUI()
    this.renderCartItems()
    this.showNotification("Cart cleared.", "info")
  }

  saveCart() {
    localStorage.setItem("cupicsart_cart", JSON.stringify(this.cart))
  }

  updateCartUI() {
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    if (this.cartCount) this.cartCount.textContent = totalItems.toString()
    if (this.cartTotal) this.cartTotal.textContent = this.formatCurrency(totalPrice)
  }

  renderCartItems() {
    if (!this.cartItems) return

    this.cartItems.innerHTML = ""
    if (this.cart.length === 0) {
      this.cartItems.innerHTML = `
        <div class="empty-cart">
          <i class="fas fa-shopping-cart"></i>
          <p>Your cart is empty</p>
          <button class="btn-primary" onclick="shop.closeModal('cart-modal'); shop.showPage('products')">
            Start Shopping
          </button>
        </div>
      `
    } else {
      this.cart.forEach((item) => {
        this.cartItems.innerHTML += `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-details">
                <span>${this.formatCurrency(item.price)} each</span>
              </div>
            </div>
            <div class="cart-item-controls">
              <div class="quantity-controls">
                <button class="qty-btn" onclick="shop.updateQuantity('${item.id}', -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="shop.updateQuantity('${item.id}', 1)">+</button>
              </div>
              <div class="cart-item-price">${this.formatCurrency(item.price * item.quantity)}</div>
              <button class="cart-item-remove" onclick="shop.removeFromCart('${item.id}')">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        `
      })
    }
  }

  // --- Modal Management ---
  openModal(modalId) {
    document.getElementById(modalId)?.classList.add("active")
  }

  closeModal(modalId) {
    document.getElementById(modalId)?.classList.remove("active")
  }

  closeAllModals() {
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.classList.remove("active")
    })
  }

  // --- Forms & Submissions ---
  async submitServiceBooking() {
    const name = document.getElementById("service-customer-name").value
    const phone = document.getElementById("service-customer-phone").value
    const email = document.getElementById("service-customer-email").value
    const serviceType = this.serviceTypeSelect.value
    const urgency = this.serviceUrgencySelect.value
    const description = document.getElementById("service-description").value
    const location = this.serviceLocationSelect.value
    const preferredDate = document.getElementById("preferred-date").value

    if (!name || !phone || !serviceType || !urgency || !description) {
      this.showNotification("Please fill in all required fields for service booking.", "error")
      return
    }

    const bookingData = {
      customer_name: name,
      customer_phone: phone,
      customer_email: email,
      service_type: serviceType,
      urgency_level: urgency,
      description: description,
      service_location: location,
      preferred_date: preferredDate,
      estimated_cost: Number.parseFloat(
        this.serviceEstimate.textContent.replace(APP_CONFIG.currency.code, "").replace(/,/g, ""),
      ),
    }

    this.showLoading(true)
    const { data, error } = await supabaseClient.createServiceBooking(bookingData)
    this.showLoading(false)

    if (error) {
      this.showNotification(`Error booking service: ${error.message}`, "error")
    } else {
      this.showNotification("Service booked successfully! We will contact you shortly.", "success")
      this.serviceForm.reset()
      this.closeModal("service-modal")
    }
  }

  updateServiceEstimate() {
    let baseCost = 50000 // Default for computer repair
    const serviceType = this.serviceTypeSelect.value
    const urgency = this.serviceUrgencySelect.value
    const location = this.serviceLocationSelect.value

    switch (serviceType) {
      case "computer-repair":
        baseCost = 50000
        break
      case "printer-repair":
        baseCost = 30000
        break
      case "network-setup":
        baseCost = 75000
        break
      case "data-recovery":
        baseCost = 100000
        break
      case "software-support":
        baseCost = 40000
        break
      case "remote-support":
        baseCost = 75000
        break
      case "on-site":
        baseCost = 100000
        break
      default:
        baseCost = 50000
    }

    let urgencyCost = 0
    if (urgency === "urgent") urgencyCost = 25000
    if (urgency === "emergency") urgencyCost = 50000

    let locationCost = 0
    if (location === "pickup") locationCost = 20000
    if (location === "on-site") locationCost = 50000

    const totalEstimate = baseCost + urgencyCost + locationCost
    if (this.serviceEstimate) this.serviceEstimate.textContent = this.formatCurrency(totalEstimate)
  }

  async submitQuoteRequest() {
    const service = document.getElementById("quote-service").value
    const details = document.getElementById("quote-details").value
    const name = document.getElementById("quote-name").value
    const phone = document.getElementById("quote-phone").value
    const email = document.getElementById("quote-email").value

    if (!service || !details || !name || !phone) {
      this.showNotification("Please fill in all required fields for the quote request.", "error")
      return
    }

    const quoteData = {
      service_product: service,
      details: details,
      customer_name: name,
      customer_phone: phone,
      customer_email: email,
    }

    this.showLoading(true)
    const { data, error } = await supabaseClient.createQuoteRequest(quoteData)
    this.showLoading(false)

    if (error) {
      this.showNotification(`Error requesting quote: ${error.message}`, "error")
    } else {
      this.showNotification("Quote request submitted successfully! We will get back to you soon.", "success")
      this.quoteForm.reset()
      this.closeModal("quote-modal")
    }
  }

  async submitContactForm(e) {
    e.preventDefault()
    const name = document.getElementById("contact-name").value
    const phone = document.getElementById("contact-phone").value
    const email = document.getElementById("contact-email").value
    const serviceType = document.getElementById("service-type").value
    const urgency = document.getElementById("urgency").value
    const message = document.getElementById("contact-message").value

    if (!name || !phone || !email || !message) {
      this.showNotification("Please fill in all required fields for the contact form.", "error")
      return
    }

    const contactData = {
      name,
      phone,
      email,
      service_type: serviceType,
      urgency_level: urgency,
      message,
    }

    this.showLoading(true)
    const { data, error } = await supabaseClient.createContactMessage(contactData)
    this.showLoading(false)

    if (error) {
      this.showNotification(`Error sending message: ${error.message}`, "error")
    } else {
      this.showNotification("Your message has been sent successfully! We will respond shortly.", "success")
      this.contactForm.reset()
    }
  }

  async submitNewsletterForm(e) {
    e.preventDefault()
    const email = document.getElementById("newsletter-email").value

    if (!email) {
      this.showNotification("Please enter your email address.", "error")
      return
    }

    this.showLoading(true)
    const { data, error } = await supabaseClient.subscribeNewsletter(email)
    this.showLoading(false)

    if (error) {
      if (error.code === "23505") {
        this.showNotification("You are already subscribed to our newsletter!", "info")
      } else {
        this.showNotification(`Error subscribing: ${error.message}`, "error")
      }
    } else {
      this.showNotification("Thank you for subscribing to our newsletter!", "success")
      this.newsletterForm.reset()
    }
  }

  // --- Product Filtering & Sorting ---
  filterByCategory(category) {
    this.currentCategory = category
    this.applyFilters()
  }

  sortProducts(sortType) {
    this.currentSort = sortType
    this.applyFilters()
  }

  applyFilters() {
    this.displayProducts() // Re-render products with current filters
  }

  filterBlogByCategory(category) {
    this.currentBlogCategory = category
    this.displayBlogPosts()
  }

  // --- Modals for Details ---
  openProductDetailModal(productId) {
    const product = this.products.find((p) => p.id === productId)
    if (!product) {
      this.showNotification("Product details not found.", "error")
      return
    }

    if (this.productDetailContent) {
      const stockBadgeClass = product.stockStatus === "in-stock" ? "in-stock" : "out-of-stock"
      const stockBadgeText = product.stockStatus === "in-stock" ? "In Stock" : "Out of Stock"
      const featuredBadge = product.isFeatured ? `<span class="badge featured">Featured</span>` : ""

      let specsHtml = ""
      if (product.specs) {
        specsHtml = `
          <h3>Specifications</h3>
          <div class="specs-grid">
        `
        for (const [key, value] of Object.entries(product.specs)) {
          specsHtml += `
            <div class="spec-row">
              <span class="spec-label">${key}:</span>
              <span class="spec-value">${value}</span>
            </div>
          `
        }
        specsHtml += `</div>`
      }

      this.productDetailContent.innerHTML = `
        <div class="product-detail-grid">
          <div class="product-detail-image-section">
            <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            <div class="product-badges">
              <span class="badge stock ${stockBadgeClass}">${stockBadgeText}</span>
              ${featuredBadge}
            </div>
          </div>
          <div class="product-detail-info">
            <div class="product-detail-category">${product.category}</div>
            <h2 class="product-detail-name">${product.name}</h2>
            <div class="product-detail-price">${this.formatCurrency(product.price)}</div>
            <p class="product-detail-description">${product.description}</p>
            <div class="product-specifications">
              ${specsHtml}
            </div>
            <div class="product-detail-actions">
              <button class="btn-primary" onclick="shop.addToCart('${product.id}'); shop.closeModal('product-detail-modal')">
                <i class="fas fa-cart-plus"></i> Add to Cart
              </button>
              <button class="btn-secondary" onclick="shop.showNotification('Product added to wishlist!', 'info')">
                <i class="fas fa-heart"></i> Wishlist
              </button>
            </div>
          </div>
        </div>
      `
      this.openModal("product-detail-modal")
    }
  }

  openBlogPostModal(postSlug) {
    const post = this.blogPosts.find((p) => p.slug === postSlug)
    if (!post) {
      this.showNotification("Blog post not found.", "error")
      return
    }

    if (this.blogPostContent) {
      this.blogPostContent.innerHTML = `
        <div class="blog-post-full">
          <div class="blog-post-full-header">
            <h2 class="blog-post-full-title">${post.title}</h2>
            <div class="blog-post-full-meta">
              <span class="blog-post-category">${post.category}</span>
              <span><i class="fas fa-calendar-alt"></i> ${new Date(post.date).toLocaleDateString()}</span>
            </div>
          </div>
          <img src="${post.image}" alt="${post.title}" class="blog-post-full-image">
          <div class="blog-post-full-content">
            ${post.content}
          </div>
          <div class="blog-post-actions">
            <button class="blog-post-like-btn" onclick="shop.showNotification('Like functionality not implemented.', 'info')">
              <i class="fas fa-heart"></i> Like (${post.likes})
            </button>
            <div class="blog-post-share">
              <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}" target="_blank" class="share-btn" aria-label="Share on Facebook">
                <i class="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}" target="_blank" class="share-btn" aria-label="Share on Twitter">
                <i class="fab fa-twitter"></i>
              </a>
              <a href="https://wa.me/?text=${encodeURIComponent(post.title + " " + window.location.href)}" target="_blank" class="share-btn" aria-label="Share on WhatsApp">
                <i class="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
          <div class="comments-section">
            <div class="comments-header">
              <h3>Comments (${post.comments})</h3>
              <button class="btn-secondary" onclick="shop.showNotification('Add comment functionality not implemented.', 'info')">Add Comment</button>
          </div>
          <div class="comments-list">
            <!-- Dummy comments -->
            <div class="comment">
              <div class="comment-header">
                <span class="comment-author">John Doe</span>
                <span class="comment-date">July 21, 2024</span>
              </div>
              <div class="comment-content">
                <p>Great article! Very helpful tips for speeding up my old laptop.</p>
              </div>
            </div>
            <div class="comment">
              <div class="comment-header">
                <span class="comment-author">Jane Smith</span>
                <span class="comment-date">July 22, 2024</span>
              </div>
              <div class="comment-content">
                <p>I always wondered about the different network cables. This cleared it up!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
      this.openModal("blog-post-modal")
    }
  }

  // --- Checkout Functionality ---
  openCheckoutModal() {
    if (this.cart.length === 0) {
      this.showNotification("Your cart is empty. Please add products before checking out.", "info")
      return
    }
    this.closeModal("cart-modal") // Close cart modal if open
    this.currentCheckoutStep = 1
    this.checkoutData.cartItems = this.cart // Copy current cart items
    this.renderCheckoutStep(this.currentCheckoutStep)
    this.openModal("checkout-modal")
    this.toggleDeliveryOption(this.checkoutData.deliveryOption) // Initialize delivery option display
  }

  renderCheckoutStep(step) {
    this.checkoutStepsIndicators.forEach((indicator) => indicator.classList.remove("active"))
    this.checkoutStepContents.forEach((content) => (content.style.display = "none"))

    document.querySelector(`.step-indicator[data-step="${step}"]`)?.classList.add("active")
    document.querySelector(`.checkout-step-content[data-step-content="${step}"]`).style.display = "block"

    // Update button visibility
    this.checkoutPrevBtn.style.display = step === 1 ? "none" : "inline-flex"
    this.checkoutNextBtn.style.display = step === 3 ? "none" : "inline-flex"
    this.placeOrderBtn.style.display = step === 3 ? "inline-flex" : "none"

    if (step === 3) {
      this.updateCheckoutSummary()
    }
  }

  toggleDeliveryOption(option) {
    this.checkoutData.deliveryOption = option
    if (option === "delivery") {
      this.deliveryDetailsSection.style.display = "block"
      this.pickupDetailsSection.style.display = "none"
      this.checkoutAddress.setAttribute("required", "true")
      this.checkoutName.setAttribute("required", "true")
      this.checkoutPhone.setAttribute("required", "true")
      this.pickupName.removeAttribute("required")
      this.pickupPhone.removeAttribute("required")
    } else {
      this.deliveryDetailsSection.style.display = "none"
      this.pickupDetailsSection.style.display = "block"
      this.checkoutAddress.removeAttribute("required")
      this.checkoutName.removeAttribute("required")
      this.checkoutPhone.removeAttribute("required")
      this.pickupName.setAttribute("required", "true")
      this.pickupPhone.setAttribute("required", "true")
    }
    this.updateCheckoutTotals()
  }

  updateCheckoutTotals() {
    const subtotal = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    let deliveryFee = 0
    if (this.checkoutData.deliveryOption === "delivery") {
      deliveryFee = 15000 // Example delivery fee
    }
    const total = subtotal + deliveryFee

    this.checkoutData.subtotal = subtotal
    this.checkoutData.deliveryFee = deliveryFee
    this.checkoutData.total = total

    if (this.checkoutSubtotal) this.checkoutSubtotal.textContent = this.formatCurrency(subtotal)
    if (this.checkoutDeliveryFee) this.checkoutDeliveryFee.textContent = this.formatCurrency(deliveryFee)
    if (this.checkoutFinalTotal) this.checkoutFinalTotal.textContent = this.formatCurrency(total)

    if (this.deliveryFeeRow) {
      this.deliveryFeeRow.style.display = deliveryFee > 0 ? "flex" : "none"
    }
  }

  validateStep(step) {
    if (step === 1) {
      if (this.checkoutData.deliveryOption === "delivery") {
        const name = this.checkoutName.value.trim()
        const phone = this.checkoutPhone.value.trim()
        const address = this.checkoutAddress.value.trim()
        if (!name || !phone || !address) {
          this.showNotification("Please fill in all required shipping details.", "error")
          return false
        }
        this.checkoutData.customer.name = name
        this.checkoutData.customer.phone = phone
        this.checkoutData.customer.email = this.checkoutEmail.value.trim()
        this.checkoutData.customer.address = address
        this.checkoutData.customer.notes = this.checkoutNotes.value.trim()
      } else {
        const name = this.pickupName.value.trim()
        const phone = this.pickupPhone.value.trim()
        if (!name || !phone) {
          this.showNotification("Please fill in your name and phone for pickup.", "error")
          return false
        }
        this.checkoutData.customer.name = name
        this.checkoutData.customer.phone = phone
        this.checkoutData.customer.email = this.pickupEmail.value.trim()
        this.checkoutData.customer.address = "Pickup at Shop" // Indicate pickup
        this.checkoutData.customer.notes = "" // No notes for pickup
      }
    } else if (step === 2) {
      // Payment method is already updated via radio button change listener
      // No specific validation needed here for now, as all options are valid
    }
    return true
  }

  nextCheckoutStep() {
    if (!this.validateStep(this.currentCheckoutStep)) {
      return
    }
    if (this.currentCheckoutStep < 3) {
      this.currentCheckoutStep++
      this.renderCheckoutStep(this.currentCheckoutStep)
    }
  }

  prevCheckoutStep() {
    if (this.currentCheckoutStep > 1) {
      this.currentCheckoutStep--
      this.renderCheckoutStep(this.currentCheckoutStep)
    }
  }

  updateCheckoutSummary() {
    // Update cart items in summary
    if (this.checkoutCartItems) {
      this.checkoutCartItems.innerHTML = ""
      this.checkoutData.cartItems.forEach((item) => {
        this.checkoutCartItems.innerHTML += `
          <li>
            <span>${item.name} (x${item.quantity})</span>
            <span>${this.formatCurrency(item.price * item.quantity)}</span>
          </li>
        `
      })
    }

    // Update totals
    this.updateCheckoutTotals()

    // Update customer info
    if (this.summaryName) this.summaryName.textContent = this.checkoutData.customer.name
    if (this.summaryPhone) this.summaryPhone.textContent = this.checkoutData.customer.phone
    if (this.summaryEmail) this.summaryEmail.textContent = this.checkoutData.customer.email || "N/A"

    if (this.checkoutData.deliveryOption === "delivery") {
      this.summaryAddressRow.style.display = "flex"
      if (this.summaryAddress) this.summaryAddress.textContent = this.checkoutData.customer.address
      if (this.summaryDeliveryOption) this.summaryDeliveryOption.textContent = "Delivery to Address"
      if (this.summaryNotesRow) {
        this.summaryNotesRow.style.display = this.checkoutData.customer.notes ? "flex" : "none"
        if (this.summaryNotes) this.summaryNotes.textContent = this.checkoutData.customer.notes
      }
    } else {
      this.summaryAddressRow.style.display = "none"
      if (this.summaryDeliveryOption) this.summaryDeliveryOption.textContent = "Pickup at Shop"
      if (this.summaryNotesRow) this.summaryNotesRow.style.display = "none"
    }

    // Update payment method
    let paymentMethodText = ""
    switch (this.checkoutData.paymentMethod) {
      case "mobile_money":
        paymentMethodText = "Mobile Money (Airtel Money / TNM Mpamba)"
        break
      case "bank_transfer":
        paymentMethodText = "Bank Transfer"
        break
      case "cash_on_delivery":
        paymentMethodText = "Cash on Delivery/Pickup"
        break
      default:
        paymentMethodText = "Not selected"
    }
    if (this.summaryPaymentMethod) this.summaryPaymentMethod.textContent = paymentMethodText
  }

  async submitOrder() {
    this.showLoading(true)
    const orderData = {
      ...this.checkoutData,
      orderDate: new Date().toISOString(),
      status: "pending", // Initial status
    }

    const { data, error } = await supabaseClient.createOrder(orderData)
    this.showLoading(false)

    if (error) {
      this.showNotification(`Error placing order: ${error.message}`, "error")
    } else {
      this.showNotification("Order placed successfully! We will contact you shortly.", "success", 5000)
      this.clearCartItems() // Clear cart after successful order
      this.closeModal("checkout-modal")
      this.showPage("home") // Redirect to home or an order confirmation page
     }
  }

  // --- Utility Functions ---
  showLoading(show) {
    if (this.loadingOverlay) {
      this.loadingOverlay.style.display = show ? "flex" : "none"
    }
  }

  showNotification(message, type = "info", duration = 3000) {
    const notification = document.createElement("div")
    notification.classList.add("notification", type)
    notification.innerHTML = `<i class="fas fa-info-circle"></i> ${message}` // Default icon

    if (type === "success") notification.querySelector("i").className = "fas fa-check-circle"
    if (type === "error") notification.querySelector("i").className = "fas fa-times-circle"
    if (type === "warning") notification.querySelector("i").className = "fas fa-exclamation-triangle"

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease forwards"
      notification.addEventListener("animationend", () => {
        notification.remove()
      })
    }, duration)
  }

  updateBusinessStatus() {
    const now = new Date()
    const dayOfWeek = now.getDay() // 0 for Sunday, 1 for Monday, etc.
    const currentHour = now.getHours()

    const todayHours = APP_CONFIG.businessHours.days[dayOfWeek]

    if (this.businessStatus && this.statusText) {
      if (todayHours.open === -1) {
        this.businessStatus.classList.remove("open")
        this.businessStatus.classList.add("closed")
        this.statusText.textContent = "Closed Today"
      } else if (currentHour >= todayHours.open && currentHour < todayHours.close) {
        this.businessStatus.classList.remove("closed")
        this.businessStatus.classList.add("open")
        this.statusText.textContent = "Open Now"
      } else {
        this.businessStatus.classList.remove("open")
        this.businessStatus.classList.add("closed")
        this.statusText.textContent = "Closed"
      }
    }
  }

  // --- Analytics (Placeholder) ---
  trackPageView(page) {
    // In a real application, you'd send this to an analytics service
    console.log(`Page View: ${page}`)
    // Example using Supabase analytics (if configured)
    // supabaseClient.trackPageView(page, navigator.userAgent);
  }

  trackEvent(eventType, eventData = {}) {
    console.log(`Event: ${eventType}`, eventData)
    // supabaseClient.trackEvent(eventType, eventData);
  }

  // --- Back to Top Functionality ---
  initializeBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top')
    const headerMain = document.querySelector('.header-main')
    const mainNav = document.querySelector('.main-nav')
    let lastScrollTop = 0
    
    if (backToTopBtn || headerMain || mainNav) {
      // Show/hide back to top button and navigation sections based on scroll position
      window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop
        
        // Back to top button logic
        if (backToTopBtn) {
          if (currentScroll > 300) {
            backToTopBtn.classList.add('show')
          } else {
            backToTopBtn.classList.remove('show')
          }
        }
        
        // Navigation sections hide/show logic
        if ((headerMain || mainNav) && currentScroll > 100) {
          if (currentScroll > lastScrollTop) {
            // Scrolling down - hide navigation sections
            if (headerMain) headerMain.classList.add('header-nav-hidden')
            if (mainNav) mainNav.classList.add('header-nav-hidden')
          } else {
            // Scrolling up - show navigation sections
            if (headerMain) headerMain.classList.remove('header-nav-hidden')
            if (mainNav) mainNav.classList.remove('header-nav-hidden')
          }
        } else if (currentScroll <= 100) {
          // Always show navigation when near top
          if (headerMain) headerMain.classList.remove('header-nav-hidden')
          if (mainNav) mainNav.classList.remove('header-nav-hidden')
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll
      })
    }
  }
}

// Global function for back to top (accessible from HTML onclick)
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
