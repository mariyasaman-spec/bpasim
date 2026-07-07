// Project Data
const projectsData = [
  {
    id: "shankar",
    client: "Shankar Mahadevan Residence",
    location: "Mumbai",
    description: "A signature private residence execution featuring metallic leaf ceiling detailing, layered cove lighting, fluted wood paneling, and mirror-polished luxury finishes throughout.",
    images: [
      { src: "assets/images/shankar_1.jpg", title: "Formal Living Lounge", desc: "Refined seating layout with a gray tufted Chesterfield sectional sofa, velvet blue armchairs, and a custom green glass-leaf chandelier." },
      { src: "assets/images/shankar_2.jpg", title: "Metallic Leaf Ceiling Detail", desc: "Gold-leaf gilded ceiling recess frame with indirect cove lighting and a custom curved glass chandelier." },
      { src: "assets/images/shankar_3.jpg", title: "Gallery Passage & Mirror Wall", desc: "Metallic bronze fluted wood panels paired with structural mirror accents and overhead crystal chandelier reflection." },
      { src: "assets/images/shankar_4.jpg", title: "Grand Piano Living Room", desc: "Wide view of the main living hall featuring a grand piano, custom gold-finished ceiling trays, and layered premium matte wall coatings." },
      { src: "assets/images/shankar_5.jpg", title: "Double-Height Coffered Ceiling", desc: "Gold-leaf gilded coffered ceiling grids presenting modern white glass fixtures and indirect cove highlights." },
      { src: "assets/images/shankar_6.jpg", title: "Formal Living Lounge (Detail)", desc: "Seating layout detailing the gray Chesterfield sofa, blue velvet armchairs, and matching custom chandeliers." },
      { src: "assets/images/shankar_7.jpg", title: "Lounge with Patterned Flooring", desc: "Cozy corner highlighting a velvet wingback armchair, set over a high-gloss black-and-white geometric marble flooring." },
      { src: "assets/images/shankar_8.jpg", title: "Layered Coffered Ceiling", desc: "Symmetrical wood-paneled ceiling grid finished in gold leafing with an integrated fan and ambient track lights." },
      { src: "assets/images/shankar_9.jpg", title: "Guest Sitting Vignette", desc: "Cozy transition area featuring wainscoting-profile doors, striped loveseat, and mustard-colored velvet armchairs around a circular table." }
    ]
  },
  {
    id: "rajesh",
    client: "Rajesh Chaturvedi Residence — Tahnee Heights, Nepean Sea Road",
    location: "Nepean Sea Road",
    description: "A refined sea-facing residence execution featuring warm walnut veneer paneling, fluted wood feature walls, textured suede-finish headboards with backlit cove detailing, reeded glass shutters, and seamless PU-polished surfaces across bedrooms and lounges.",
    images: [
      { src: "assets/images/rajesh_1.jpg", title: "Classical Panelled Wardrobe", desc: "Precision duco-coated wardrobe doors with custom rectangular profiles and integrated warm wood frame trims." },
      { src: "assets/images/rajesh_2.jpg", title: "Master Bedroom Suite", desc: "Luxury master bedroom featuring a high suede-finish headboard, wood paneled walls, study corner, and custom lighting." },
      { src: "assets/images/rajesh_3.jpg", title: "Backlit Suede Headboard Bedroom", desc: "Detailed perspective of the bed setting, highlighted by warm backlit wood fluting and smooth-coated bedside consoles." },
      { src: "assets/images/rajesh_4.jpg", title: "Full-Height Veneer Wardrobe", desc: "Premium walnut veneer wardrobe with flush handles and matching wood grain flow across panels." },
      { src: "assets/images/rajesh_5.jpg", title: "Bedroom with Fluted Feature Wall", desc: "Side view of wardrobes in matte duco paint paired with chevron veneer highlights." },
      { src: "assets/images/rajesh_6.jpg", title: "Master Bedroom Study", desc: "Detailed close-up of the integrated desk space, styled with a warm leather desktop, burgundy velvet chair, and abstract wall painting." },
      { src: "assets/images/rajesh_7.jpg", title: "Master Bedroom Suite (Wide View)", desc: "Wide view of the master suite highlighting the leather headboard bed, fluted wood accents, floating tables, and geometric area rug." },
      { src: "assets/images/rajesh_8.jpg", title: "Formal Living Lounge", desc: "Cozy reading nook displaying a curved ivory sofa, marble-top coffee table, and fluted walnut wall partition doors." },
      { src: "assets/images/rajesh_9.jpg", title: "Media Wall & Fluted Panelling", desc: "Integrated media wall finished in fluted wainscoting backdrop with indirect LED cove lights and custom veneer columns." },
      { src: "assets/images/rajesh_10.jpg", title: "Guest Bedroom Suite", desc: "Warm and inviting bedroom showing a leather bed, custom backlit display arch niche in rose-gold, and custom wardrobes." },
      { src: "assets/images/rajesh_11.jpg", title: "Veneer Passage & Dressing Corner", desc: "Walnut veneer clad passage transition with indoor greenery, leading into a mirrored dressing area." },
      { src: "assets/images/rajesh_12.jpg", title: "Formal Dining Hall", desc: "Eight-seater marble dining table with burnt-orange velvet barrel chairs, flanked by a full-height fluted walnut feature wall and modern pendant lights." },
      { src: "assets/images/rajesh_13.jpg", title: "Gallery Passage & Cityscape Art", desc: "Marble-floored gallery passage showcasing a vibrant cityscape oil painting, with fluted texture wall accents and recessed downlights." },
      { src: "assets/images/rajesh_14.jpg", title: "Grand Living Room", desc: "Expansive sea-facing living room with blush modular sofa, maroon accent chairs, abstract wall art, and a fluted walnut backdrop with cove lighting." }
    ]
  },
  {
    id: "siyaram",
    client: "Siyaram Group Residence",
    location: "Mumbai",
    description: "A luxurious private residence execution featuring classical wainscoting, textured grasscloth wallcoverings, coffered ceilings with cove lighting, crystal chandeliers, and refined polished marble surfaces throughout.",
    images: [
      { src: "assets/images/siyaram_1.jpg", title: "Fluted Panel Bedroom", desc: "Sleek bedroom layout featuring white duco molded closets, premium drapery, and warm accent lighting." },
      { src: "assets/images/siyaram_2.jpg", title: "Study Nook & Media Console", desc: "Clean study room corner with custom textured wallpaper backdrop, floating desk, and blue accent chair." },
      { src: "assets/images/siyaram_3.jpg", title: "Grand Living & Dining Hall", desc: "Open-concept living room and temple foyer with marble floors, hanging pendants, and custom wooden grid ceilings." },
      { src: "assets/images/siyaram_4.jpg", title: "Marble Entrance Foyer", desc: "Formal entry foyer featuring dark wainscoting wall paneling, a tufted leather bench, and a rich wood main door with gold inlay." },
      { src: "assets/images/siyaram_5.jpg", title: "Elegant Dining Vignette", desc: "Spacious sea-facing dining and living area decorated with dual crystal chandeliers, velvet seating, and high-gloss flooring." },
      { src: "assets/images/siyaram_6.jpg", title: "Fluted Panel Bedroom & Passage", desc: "White duco fluted wall paneling with gold trim accents framing a bedroom headboard area, leading into a mirrored wardrobe passage." },
      { src: "assets/images/siyaram_7.jpg", title: "Geometric Suede Wardrobe Wall", desc: "Full-height grey suede-finished wardrobe panels with geometric cross-hatch detailing and focused track lighting." },
      { src: "assets/images/siyaram_8.jpg", title: "Grand Entrance Lobby", desc: "Opulent entrance lobby with metallic tile feature walls, custom wainscoted main door, tufted bench, glass chandelier, and indoor greenery." },
      { src: "assets/images/siyaram_9.jpg", title: "Sea-Facing Living & Dining Hall", desc: "Panoramic sea-view living and dining hall with dual crystal chandeliers, marble flooring, velvet seating clusters, and floor-to-ceiling glass doors." }
    ]
  },
  {
    id: "bunti",
    client: "Bunti Bhai Residence — Shivaji Park, Dadar",
    location: "Dadar",
    description: "A classical luxury residence execution featuring ornate wall mouldings, coffered ceilings with cove lighting and crystal chandeliers, tree-of-life mural detailing, deep-toned panelled feature walls, brass-inlay marble display units, and refined PU-polished finishes across living, bedrooms, and pooja spaces.",
    images: [
      { src: "assets/images/bunti_1.jpg", title: "Passage Art Wall & Media Console", desc: "Clean transition gallery space featuring a large framed abstract mural painting, wood console table, and warm ceiling paneling." },
      { src: "assets/images/bunti_2.jpg", title: "Peacock Floral Backdrop Bedroom", desc: "Vibrant custom peacock wallpaper accent wall framing a leather headboard bed facing sea views." },
      { src: "assets/images/bunti_3.jpg", title: "Grand Foyer & Tree-of-Life Mural", desc: "Elegant marble foyer showcasing a custom tree-of-life wall carving flanked by olive green armchairs." },
      { src: "assets/images/bunti_4.jpg", title: "Master Bedroom Coffered Ceiling", desc: "Luxury bedroom ceiling detail with intricate coffered trim work, cove lighting, and a walnut finish wall backdrop." },
      { src: "assets/images/bunti_5.jpg", title: "Chesterfield Lounge & Crystal Chandeliers", desc: "Opulent lounge featuring a brown Chesterfield leather sofa, deep green fluted panels, and premium crystal lighting." },
      { src: "assets/images/bunti_6.jpg", title: "Study Room Shelving", desc: "Built-in matte finish bookshelves featuring custom curios, framed by modern wainscoting and dark green chevron wallpaper." },
      { src: "assets/images/bunti_7.jpg", title: "Panelled Passage Vignette", desc: "Detailed close-up of a fluted walnut wood passage partition framing a view of the formal living hall." },
      { src: "assets/images/bunti_8.jpg", title: "Private Reading Lounge", desc: "Luxurious reading lounge featuring a warm backlit display case, gold trim shelves, massage chair, and textured forest-green walls." },
      { src: "assets/images/bunti_9.jpg", title: "Panelled Feature Wall Detail", desc: "Full-height veneer cladding wall in deep olive stain paired with gold leafing trims behind a tufted leather sofa." },
      { src: "assets/images/bunti_10.jpg", title: "Classical Wardrobe & Mirror Wall", desc: "Master bedroom suite wardrobe execution finished in soft matte duco wainscoting, alongside an integrated dressing mirror reflecting bedroom details." },
      { src: "assets/images/bunti_11.jpg", title: "Bedroom Passage & Bookshelves", desc: "Hallway view looking past a white panel wainscoting door into a lit bedroom corridor with custom timber shelves." },
      { src: "assets/images/bunti_12.jpg", title: "Bespoke Display Unit", desc: "Custom geometric relief console cabinet detailed with terracotta and gold finishes, presenting a Buddha sculpture." },
      { src: "assets/images/bunti_13.jpg", title: "Peacock Floral Backdrop Bedroom (Wide View)", desc: "Wide perspective of the guest bedroom showing custom peacock wallpaper, molded closets, and coordinates." },
      { src: "assets/images/bunti_14.jpg", title: "Contemporary Living Room", desc: "Luxury seating nook showing dual custom forest blue armchairs, round marble coffee table, and an accent wall." },
      { src: "assets/images/bunti_15.jpg", title: "Pooja Room & Brass Curio Display", desc: "Built-in fluted timber display unit containing brass curios and ornaments, flanked by a gold leaf mural panel." }
    ]
  },
  {
    id: "thakkar",
    client: "Thakkar's Residence",
    location: "Mumbai",
    description: "A contemporary residence execution featuring custom coffered ceiling grid work with warm cove lighting, playful PlayStation-themed door detailing, bold abstract wallpaper accent walls, integrated study desks with smoked glass cabinets, and precision veneer TV unit paneling.",
    images: [
      { src: "assets/images/thakkar_1.jpg", title: "Master Bedroom with Coffered Ceiling", desc: "Warm-toned bedroom featuring a custom wooden grid ceiling with amber cove lighting, backlit curtain pelmet, and integrated TV unit with study desk." },
      { src: "assets/images/thakkar_2.jpg", title: "PlayStation-Themed Bedroom Door", desc: "Custom veneer bedroom door with 3D PlayStation button symbols in silver finish, paired with a wall-mounted TV and black gloss media console." },
      { src: "assets/images/thakkar_3.jpg", title: "Abstract Wallpaper Accent Bedroom", desc: "Bold black-and-white abstract mural wallpaper behind the bed, accented by a white dome pendant light and layered grey drapery." },
      { src: "assets/images/thakkar_4.jpg", title: "Study Desk & Smoked Glass Cabinet", desc: "Compact integrated study corner with a floating timber desk, houndstooth upholstered chair, and backlit smoked glass overhead cabinet." },
      { src: "assets/images/thakkar_5.jpg", title: "Foyer & Dining Passage", desc: "Open-plan marble-floored foyer with a curved walnut bookshelf divider, fluted pillar partition, and a view through to the dining area with designer ceiling lighting." },
      { src: "assets/images/thakkar_6.jpg", title: "Custom Geometric Main Door", desc: "Backlit geometric-paneled main entrance door with custom 3D circular and semi-circular reliefs, flanked by dark marble cladding and the Thakkar's nameplate." },
      { src: "assets/images/thakkar_7.jpg", title: "Living & Dining Hall (Wide View)", desc: "Panoramic view of the open-plan living-dining area showcasing a sculptural walnut-and-LED ceiling, mirror art feature wall, orange velvet sofas, and marble flooring." },
      { src: "assets/images/thakkar_8.jpg", title: "Living Room & Media Wall", desc: "Living room with burnt-orange sofas, sculptural ceiling with amber LED ribbon, and a backlit gold swirl accent flanking the TV unit." },
      { src: "assets/images/thakkar_9.jpg", title: "Mirror Art Feature Wall", desc: "Textured concrete corner accent wall with geometric mirror art installation, adjacent to the dining area with grey upholstered chairs." }
    ]
  }
];

let currentProject = projectsData[0];
let currentImageIndex = 0;

// DOM Elements
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("nav-toggle");
const mobileNavOverlay = document.getElementById("mobile-nav-overlay");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-item a");
const tabContainer = document.getElementById("portfolio-tabs");
const projectDesc = document.getElementById("project-desc");
const galleryGrid = document.getElementById("gallery-grid");

// Modal Elements
const lightbox = document.getElementById("lightbox");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");

// Contact Form Elements
const contactForm = document.getElementById("contact-form");
const toastContainer = document.getElementById("toast-container");

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile Nav Toggle
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    mobileNavOverlay.classList.toggle("active");
    document.body.classList.toggle("overflow-hidden");
  });
}

// Close Mobile Nav on Link Click
mobileNavLinks.forEach(link => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    mobileNavOverlay.classList.remove("active");
    document.body.classList.remove("overflow-hidden");
  });
});

// Load Tabs
function initTabs() {
  tabContainer.innerHTML = "";
  projectsData.forEach((project, idx) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.className = `portfolio-tab ${idx === 0 ? "active" : ""}`;
    button.textContent = project.client.split(" Residence")[0].split(" Corporate")[0]; // Shorten name for tab readability
    button.dataset.id = project.id;
    button.addEventListener("click", (e) => {
      document.querySelectorAll(".portfolio-tab").forEach(t => t.classList.remove("active"));
      button.classList.add("active");
      selectProject(project.id);
    });
    li.appendChild(button);
    tabContainer.appendChild(li);
  });
}

// Select Project
function selectProject(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;
  
  currentProject = project;
  projectDesc.textContent = project.description;
  
  // Fade out gallery, render, fade in
  galleryGrid.style.opacity = 0;
  setTimeout(() => {
    renderGallery(project);
    galleryGrid.style.opacity = 1;
  }, 300);
}

// Render Gallery
function renderGallery(project) {
  galleryGrid.innerHTML = "";
  project.images.forEach((img, idx) => {
    const item = document.createElement("div");
    item.className = "portfolio-item";
    item.dataset.index = idx;
    item.addEventListener("click", () => openLightbox(idx));
    
    item.innerHTML = `
      <div class="portfolio-image-wrapper">
        <img class="portfolio-image" src="${img.src}" alt="${img.title}" loading="lazy">
      </div>
      <div class="portfolio-overlay">
        <h4 class="portfolio-item-title">${img.title}</h4>
        <span class="portfolio-item-category">${project.location}</span>
      </div>
    `;
    galleryGrid.appendChild(item);
  });
}

// Lightbox Logic
function openLightbox(index) {
  currentImageIndex = index;
  updateLightboxContent();
  lightbox.classList.add("active");
  document.body.classList.add("overflow-hidden");
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.classList.remove("overflow-hidden");
}

function updateLightboxContent() {
  const image = currentProject.images[currentImageIndex];
  modalImg.style.opacity = 0;
  setTimeout(() => {
    modalImg.src = image.src;
    modalImg.alt = image.title;
    modalTitle.textContent = image.title;
    modalDesc.textContent = image.desc || `${currentProject.client} — Precision execution.`;
    modalImg.style.opacity = 1;
  }, 200);
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % currentProject.images.length;
  updateLightboxContent();
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + currentProject.images.length) % currentProject.images.length;
  updateLightboxContent();
}

// Event Listeners for Lightbox
if (modalClose) modalClose.addEventListener("click", closeLightbox);
if (modalNext) modalNext.addEventListener("click", nextImage);
if (modalPrev) modalPrev.addEventListener("click", prevImage);

// Lightbox keyboard navigation
window.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
});

// Toast System
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add("show"), 50);
  
  // Remove after duration
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// Form Submission handling
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Extract values
    const name = document.getElementById("name").value.strip || document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const details = document.getElementById("details").value;
    
    if (!name || !email) {
      showToast("Please fill in the required fields.");
      return;
    }
    
    // Simulate submission success
    showToast(`Thank you, ${name}! Your inquiry has been sent successfully.`);
    contactForm.reset();
  });
}

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderGallery(currentProject);
});
