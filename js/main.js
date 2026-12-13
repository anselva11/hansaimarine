/**
 * HANSAI MARINE ENGINEERING
 * Shared Layout Components (Sticky Navigation, Mobile Menu, Footer),
 * Interactive Operational Network Map, Gallery Lightbox, and Contact Form Handler.
 */

import { HANSAI_CONFIG } from "./config.js";
import { initAnimations, animateMobileDrawer, animateModalOpen } from "./animations.js";
import { initPartnerCarousel, initPartnerDirectory } from "./partners.js";
import { initProductsPage } from "./products.js";

const NAV_ITEMS = [
  { label: "Home", href: "index.html", page: "home" },
  { label: "About Us", href: "about.html", page: "about" },
  { label: "Products", href: "products.html", page: "products" },
  { label: "Distributors", href: "distributors.html", page: "distributors" },
  { label: "Services", href: "services.html", page: "services" },
  { label: "Locations", href: "locations.html", page: "locations" },
  { label: "Gallery", href: "gallery.html", page: "gallery" },
  { label: "Contact", href: "contact.html", page: "contact" }
];

function getCurrentPageKey() {
  const explicit = document.body.dataset.page;
  if (explicit) return explicit;
  const file = window.location.pathname.split("/").pop() || "index.html";
  if (file === "" || file === "index.html") return "home";
  return file.replace(".html", "");
}

function renderHeader() {
  const headerMount = document.getElementById("site-header");
  if (!headerMount) return;

  const activePage = getCurrentPageKey();

  const desktopLinks = NAV_ITEMS.map((item) => {
    const isActive = item.page === activePage;
    return `
      <a
        href="${item.href}"
        class="nav-link text-[13.5px] font-semibold tracking-wide transition-colors ${
          isActive ? "text-[#145DA0] is-active" : "text-[#082B59] hover:text-[#145DA0]"
        }"
      >
        ${item.label}
      </a>
    `;
  }).join("");

  const mobileLinks = NAV_ITEMS.map((item) => {
    const isActive = item.page === activePage;
    return `
      <a
        href="${item.href}"
        class="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
          isActive
            ? "bg-[#EAF3FC] text-[#145DA0]"
            : "text-[#082B59] hover:bg-[#F4F7FA]"
        }"
      >
        <span>${item.label}</span>
        <i data-lucide="chevron-right" class="w-4 h-4 opacity-60"></i>
      </a>
    `;
  }).join("");

  headerMount.innerHTML = `
    <div id="page-scroll-progress" class="page-transition-bar w-full" style="transform: scaleX(0)"></div>
    <header id="main-navbar" class="site-header fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-md border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Left: Official HANSAI Logo -->
          <a href="index.html" class="flex items-center flex-shrink-0 focus:outline-none" aria-label="HANSAI MARINE ENGINEERING Home">
            <img
              src="assets/logos/hansai-logo-original.png"
              alt="HANSAI MARINE ENGINEERING"
              class="h-11 sm:h-12 w-auto object-contain mix-blend-multiply"
            />
          </a>

          <!-- Right: Desktop Navigation + CTA -->
          <div class="hidden xl:flex items-center gap-7">
            <nav class="flex items-center gap-6" aria-label="Main Navigation">
              ${desktopLinks}
            </nav>
            <a
              href="contact.html#quotation"
              class="inline-flex items-center gap-2 bg-[#082B59] hover:bg-[#145DA0] text-white text-xs font-bold tracking-wider uppercase px-5 py-3 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <span>REQUEST A QUOTATION</span>
              <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>

          <!-- Tablet / Mobile CTA + Hamburger Button -->
          <div class="flex xl:hidden items-center gap-3">
            <a
              href="contact.html#quotation"
              class="hidden sm:inline-flex items-center gap-1.5 bg-[#082B59] hover:bg-[#145DA0] text-white text-[11px] font-bold tracking-wider uppercase px-4 py-2.5 rounded-lg transition-colors"
            >
              <span>REQUEST A QUOTATION</span>
            </a>
            <button
              id="mobile-menu-toggle"
              type="button"
              aria-label="Toggle Navigation Menu"
              aria-expanded="false"
              class="inline-flex flex-col items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-[#082B59] hover:bg-[#EAF3FC] transition-colors focus:outline-none"
            >
              <span id="hamburger-line-1" class="block w-5 h-0.5 bg-[#082B59] transition-transform duration-300 origin-center"></span>
              <span id="hamburger-line-2" class="block w-5 h-0.5 bg-[#082B59] my-1.5 transition-opacity duration-200"></span>
              <span id="hamburger-line-3" class="block w-5 h-0.5 bg-[#082B59] transition-transform duration-300 origin-center"></span>
            </button>
          </div>
        </div>
      </div>

      <!-- Animated Mobile Navigation Drawer -->
      <div id="mobile-menu-drawer" class="hidden xl:hidden bg-white border-t border-slate-200 shadow-xl">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-1.5">
          ${mobileLinks}
          <div class="pt-4 mt-3 border-t border-slate-100">
            <a
              href="contact.html#quotation"
              class="flex items-center justify-center gap-2 w-full bg-[#082B59] hover:bg-[#145DA0] text-white text-xs font-bold tracking-wider uppercase px-5 py-3.5 rounded-lg transition-colors"
            >
              <span>REQUEST A QUOTATION</span>
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </div>
    </header>
    <!-- Spacer for fixed header -->
    <div class="h-20"></div>
  `;

  // Sticky scroll shadow behavior
  const navbar = document.getElementById("main-navbar");
  const updateScrollState = () => {
    if (!navbar) return;
    if (window.scrollY > 12) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  };
  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });

  // Animated Hamburger Menu Toggle
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-menu-drawer");
  const l1 = document.getElementById("hamburger-line-1");
  const l2 = document.getElementById("hamburger-line-2");
  const l3 = document.getElementById("hamburger-line-3");

  let isOpen = false;
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", async () => {
      isOpen = !isOpen;
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        l1.style.transform = "translateY(8px) rotate(45deg)";
        l2.style.opacity = "0";
        l3.style.transform = "translateY(-8px) rotate(-45deg)";
      } else {
        l1.style.transform = "";
        l2.style.opacity = "1";
        l3.style.transform = "";
      }
      await animateMobileDrawer(drawer, isOpen);
    });
  }
}

function renderFooter() {
  const footerMount = document.getElementById("site-footer");
  if (!footerMount) return;

  const { email, whatsappNumber } = HANSAI_CONFIG.contact;
  const emailHref = email ? `mailto:${email}` : "contact.html#direct-channels";
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(HANSAI_CONFIG.contact.defaultWhatsappMessage)}`
    : "contact.html#direct-channels";
  const whatsappTarget = whatsappNumber ? `target="_blank" rel="noopener noreferrer"` : "";

  footerMount.innerHTML = `
    <footer class="bg-[#041C3B] text-white border-t border-[#145DA0]/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <!-- Brand Column -->
          <div class="lg:col-span-4 space-y-5">
            <a href="index.html" class="inline-block bg-white rounded-lg px-4 py-2.5 shadow-sm">
              <img
                src="assets/logos/hansai-logo-original.png"
                alt="HANSAI MARINE ENGINEERING"
                class="h-10 w-auto object-contain"
              />
            </a>
            <p class="text-sm text-slate-300 leading-relaxed max-w-sm">
              ${HANSAI_CONFIG.footerSummary}
            </p>
            <div class="pt-1 flex items-center gap-2 text-xs text-[#EAF3FC]/80">
              <i data-lucide="map-pin" class="w-4 h-4 text-[#EAF3FC]"></i>
              <span>Headquarters: ${HANSAI_CONFIG.headquarters.label}</span>
            </div>
          </div>

          <!-- Company Column -->
          <div class="lg:col-span-2">
            <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-[#EAF3FC] mb-5">Company</h3>
            <ul class="space-y-3 text-sm text-slate-300">
              <li><a href="about.html" class="hover:text-white transition-colors">About Us</a></li>
              <li><a href="index.html#business-divisions" class="hover:text-white transition-colors">Our Business</a></li>
              <li><a href="services.html" class="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="gallery.html" class="hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>

          <!-- Products Column -->
          <div class="lg:col-span-2">
            <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-[#EAF3FC] mb-5">Products</h3>
            <ul class="space-y-3 text-sm text-slate-300">
              <li><a href="products.html#micro" class="hover:text-white transition-colors">Micro Class Engine</a></li>
              <li><a href="products.html#medium" class="hover:text-white transition-colors">Medium Class Engine</a></li>
              <li><a href="products.html#large" class="hover:text-white transition-colors">Large Class Engine</a></li>
              <li><a href="products.html#components" class="hover:text-white transition-colors">Engine Components</a></li>
            </ul>
          </div>

          <!-- Network Column -->
          <div class="lg:col-span-2">
            <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-[#EAF3FC] mb-5">Network</h3>
            <ul class="space-y-3 text-sm text-slate-300">
              <li><a href="locations.html#jakarta" class="hover:text-white transition-colors">Jakarta</a></li>
              <li><a href="locations.html#marunda" class="hover:text-white transition-colors">Marunda</a></li>
              <li><a href="locations.html#samarinda" class="hover:text-white transition-colors">Samarinda</a></li>
              <li><a href="locations.html#riau" class="hover:text-white transition-colors">Riau</a></li>
              <li><a href="locations.html#batam" class="hover:text-white transition-colors">Batam</a></li>
            </ul>
          </div>

          <!-- Contact Column -->
          <div class="lg:col-span-2">
            <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-[#EAF3FC] mb-5">Contact</h3>
            <ul class="space-y-3 text-sm text-slate-300">
              <li>
                <a href="${emailHref}" class="inline-flex items-center gap-2 hover:text-white transition-colors">
                  <i data-lucide="mail" class="w-4 h-4 text-[#EAF3FC]/80"></i>
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a href="${whatsappHref}" ${whatsappTarget} class="inline-flex items-center gap-2 hover:text-white transition-colors">
                  <i data-lucide="message-circle" class="w-4 h-4 text-[#EAF3FC]/80"></i>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a href="contact.html#quotation" class="inline-flex items-center gap-2 hover:text-white transition-colors">
                  <i data-lucide="file-text" class="w-4 h-4 text-[#EAF3FC]/80"></i>
                  <span>Business Inquiry</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; ${HANSAI_CONFIG.copyrightYear} ${HANSAI_CONFIG.companyName}. All rights reserved.</p>
          <p class="text-slate-400">Authorized Marine Engine Distribution &amp; Engineering Solutions — Indonesia</p>
        </div>
      </div>
    </footer>
  `;
}

/**
 * Interactive Indonesia Operational Network Map & Location Cards
 */
export function initOperationalNetwork() {
  const mapRoot = document.getElementById("indonesia-network-map");
  const detailRoot = document.getElementById("active-location-panel");
  const cardsRoot = document.getElementById("location-selector-cards");
  if (!mapRoot || !detailRoot) return;

  const locations = HANSAI_CONFIG.operationalLocations;
  let activeId = "jakarta";

  const renderMapSVG = () => {
    const markers = locations
      .map((loc) => {
        const isActive = loc.id === activeId;
        const r = loc.isHQ ? 9 : 7;
        const labelOffsetY = loc.id === "marunda" ? 20 : loc.id === "batam" ? -14 : -15;
        const labelOffsetX = loc.id === "marunda" ? 14 : loc.id === "jakarta" ? -14 : 0;
        const anchor = loc.id === "marunda" ? "start" : loc.id === "jakarta" ? "end" : "middle";
        return `
          <g class="map-marker-btn" data-location-id="${loc.id}" role="button" tabindex="0" aria-label="${loc.name} — ${loc.role}">
            <circle cx="${loc.mapCoords.x}" cy="${loc.mapCoords.y}" r="${r + 9}" fill="#145DA0" opacity="${isActive ? "0.28" : "0.14"}" class="${isActive || loc.isHQ ? "map-marker-pulse" : ""}" />
            <circle cx="${loc.mapCoords.x}" cy="${loc.mapCoords.y}" r="${r}" fill="${isActive ? "#082B59" : "#145DA0"}" stroke="#FFFFFF" stroke-width="2.5" />
            ${loc.isHQ ? `<circle cx="${loc.mapCoords.x}" cy="${loc.mapCoords.y}" r="3" fill="#FFFFFF" />` : ""}
            <g transform="translate(${loc.mapCoords.x + labelOffsetX}, ${loc.mapCoords.y + labelOffsetY})">
              <text
                text-anchor="${anchor}"
                fill="${isActive ? "#041C3B" : "#082B59"}"
                font-size="11"
                font-weight="${isActive || loc.isHQ ? "800" : "700"}"
                font-family="Plus Jakarta Sans, Inter, sans-serif"
                letter-spacing="0.06em"
              >
                ${loc.name}${loc.isHQ ? " (HQ)" : ""}
              </text>
            </g>
          </g>
        `;
      })
      .join("");

    // Stylized, accurate Indonesian Archipelago silhouette SVG (Sumatra, Java, Kalimantan, Sulawesi, Maluku, Papua, Lesser Sunda)
    mapRoot.innerHTML = `
      <svg viewBox="0 0 800 360" class="w-full h-auto select-none" aria-label="Interactive Indonesia Operational Network Map">
        <defs>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#EAF3FC" />
            <stop offset="100%" stop-color="#DCEBFA" />
          </linearGradient>
          <pattern id="mapGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#145DA0" stroke-opacity="0.08" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="800" height="360" rx="14" fill="url(#seaGrad)" />
        <rect width="800" height="360" rx="14" fill="url(#mapGrid)" />

        <!-- Maritime Shipping Corridor Lines radiating from Jakarta HQ -->
        <g stroke="#145DA0" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="4 4" fill="none">
          <path d="M 256 274 Q 210 215 146 146" />
          <path d="M 256 274 Q 225 190 184 138" />
          <path d="M 256 274 Q 340 230 424 176" />
          <path d="M 256 274 L 266 270" />
        </g>

        <!-- Indonesian Archipelago Landmasses -->
        <g fill="#FFFFFF" stroke="#145DA0" stroke-opacity="0.35" stroke-width="1.4" stroke-linejoin="round">
          <!-- Sumatra -->
          <path d="M 54 60 L 72 52 L 94 74 L 122 104 L 154 136 L 174 166 L 196 196 L 204 226 L 216 244 L 204 252 L 184 236 L 160 208 L 136 176 L 106 140 L 82 108 L 60 80 Z" />
          <!-- Bangka & Belitung -->
          <path d="M 196 184 L 212 184 L 214 198 L 198 198 Z" />
          <path d="M 222 198 L 234 198 L 234 210 L 222 210 Z" />
          <!-- Riau Islands / Batam -->
          <path d="M 176 132 L 192 132 L 192 144 L 176 144 Z" />
          <!-- Java -->
          <path d="M 218 266 L 260 264 L 310 268 L 352 276 L 372 284 L 368 296 L 330 294 L 284 290 L 234 286 L 216 278 Z" />
          <!-- Bali, Lombok, Sumbawa, Flores, Timor -->
          <path d="M 378 286 L 394 286 L 392 296 L 378 294 Z" />
          <path d="M 402 288 L 420 288 L 418 298 L 402 296 Z" />
          <path d="M 426 288 L 456 288 L 454 298 L 426 296 Z" />
          <path d="M 464 288 L 512 288 L 510 298 L 464 298 Z" />
          <path d="M 520 304 L 560 294 L 566 306 L 524 316 Z" />
          <!-- Kalimantan (Indonesian Borneo portion) -->
          <path d="M 304 152 L 326 132 L 356 124 L 392 110 L 428 118 L 444 138 L 434 176 L 420 206 L 402 224 L 366 226 L 332 222 L 306 206 L 298 180 Z" />
          <!-- Sulawesi -->
          <path d="M 468 144 L 510 132 L 528 144 L 502 162 L 518 178 L 506 208 L 494 224 L 478 220 L 484 196 L 464 194 L 456 218 L 444 212 L 452 174 Z" />
          <!-- Halmahera & Maluku -->
          <path d="M 564 134 L 584 132 L 580 156 L 566 158 Z" />
          <path d="M 560 184 L 594 182 L 596 196 L 562 198 Z" />
          <!-- Papua (Western New Guinea) -->
          <path d="M 622 152 L 656 156 L 674 172 L 716 176 L 748 186 L 748 254 L 718 248 L 686 234 L 660 218 L 636 194 L 620 170 Z" />
        </g>

        <!-- Watermark Label -->
        <text x="24" y="340" fill="#082B59" fill-opacity="0.45" font-size="10" font-weight="700" letter-spacing="0.16em" font-family="Plus Jakarta Sans, sans-serif">
          REPUBLIC OF INDONESIA — MARITIME DISTRIBUTION CORRIDOR
        </text>

        <!-- Location Markers -->
        ${markers}
      </svg>
    `;

    mapRoot.querySelectorAll("[data-location-id]").forEach((el) => {
      const select = () => {
        activeId = el.dataset.locationId;
        updateAll();
      };
      el.addEventListener("click", select);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    });
  };

  const renderDetailPanel = () => {
    const loc = locations.find((l) => l.id === activeId) || locations[0];
    detailRoot.innerHTML = `
      <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="relative h-52 sm:h-60 bg-[#082B59] overflow-hidden">
          <img src="${loc.image}" alt="${loc.name} — ${loc.role}" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#041C3B]/85 via-[#041C3B]/25 to-transparent"></div>
          <div class="absolute top-4 left-4">
            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
              loc.isHQ ? "bg-[#145DA0] text-white" : "bg-white text-[#082B59]"
            }">
              <i data-lucide="${loc.isHQ ? "building-2" : "anchor"}" class="w-3.5 h-3.5"></i>
              <span>${loc.role}</span>
            </span>
          </div>
          <div class="absolute bottom-4 left-5 right-5 text-white">
            <h3 class="text-2xl font-bold tracking-tight">${loc.name}</h3>
            <p class="text-xs text-[#EAF3FC] font-medium">${loc.region}</p>
          </div>
        </div>
        <div class="p-6 space-y-4">
          <p class="text-sm text-slate-600 leading-relaxed">${loc.description}</p>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-[#082B59] mb-2">Operational Scope</h4>
            <ul class="space-y-1.5">
              ${loc.capabilities
                .map(
                  (cap) => `
                <li class="flex items-center gap-2 text-sm text-slate-700">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-[#145DA0] flex-shrink-0"></i>
                  <span>${cap}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <a
              href="contact.html?location=${encodeURIComponent(loc.name)}"
              class="inline-flex items-center gap-2 bg-[#082B59] hover:bg-[#145DA0] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors"
            >
              <span>Contact ${loc.name} Desk</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
            <a href="locations.html#${loc.id}" class="text-xs font-semibold text-[#145DA0] hover:text-[#082B59]">
              Full Network View
            </a>
          </div>
        </div>
      </div>
    `;
  };

  const renderCardsSelector = () => {
    if (!cardsRoot) return;
    cardsRoot.innerHTML = locations
      .map((loc) => {
        const isActive = loc.id === activeId;
        return `
          <button
            type="button"
            data-select-loc="${loc.id}"
            class="text-left p-4 rounded-xl border transition-all duration-200 ${
              isActive
                ? "bg-[#082B59] text-white border-[#082B59] shadow-md"
                : "bg-white text-[#082B59] border-slate-200 hover:border-[#145DA0]/50 hover:bg-[#EAF3FC]/50"
            }"
          >
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-sm font-bold tracking-wide">${loc.name}</span>
              ${
                loc.isHQ
                  ? `<span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      isActive ? "bg-[#145DA0] text-white" : "bg-[#EAF3FC] text-[#082B59]"
                    }">HQ</span>`
                  : ""
              }
            </div>
            <p class="text-xs ${isActive ? "text-[#EAF3FC]" : "text-slate-500"}">${loc.role}</p>
          </button>
        `;
      })
      .join("");

    cardsRoot.querySelectorAll("[data-select-loc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeId = btn.dataset.selectLoc;
        updateAll();
      });
    });
  };

  const updateAll = () => {
    renderMapSVG();
    renderDetailPanel();
    renderCardsSelector();
    if (window.lucide) window.lucide.createIcons();
  };

  updateAll();
}

/**
 * Gallery Filter & Lightbox Modal
 */
export function initGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  const galleryItems = [
    {
      title: "Commercial Ship Engine Room Propulsion",
      category: "Marine Engines",
      image: "assets/images/hero-engine-room.jpg",
      caption: "Large-scale marine propulsion diesel installation inside a commercial vessel engine room."
    },
    {
      title: "Micro Class Marine Engine Unit",
      category: "Marine Engines",
      image: "assets/images/engine-micro.jpg",
      caption: "Compact marine propulsion unit engineered for harbor craft and coastal utility vessels."
    },
    {
      title: "Medium Class Commercial Marine Engine",
      category: "Marine Engines",
      image: "assets/images/engine-medium.jpg",
      caption: "Inline commercial marine diesel engine designed for tugboats, ferries, and transport vessels."
    },
    {
      title: "Large Class Heavy-Duty Marine Engine",
      category: "Marine Engines",
      image: "assets/images/engine-large.jpg",
      caption: "Heavy-duty V-configuration marine propulsion engine staged for industrial vessel applications."
    },
    {
      title: "Precision OEM Engine Components",
      category: "Engine Components",
      image: "assets/images/div-parts.jpg",
      caption: "Genuine marine engine pistons, cylinder liners, turbocharger assemblies, and injection hardware."
    },
    {
      title: "Commercial Offshore & Harbor Tug Vessel",
      category: "Commercial Vessels",
      image: "assets/images/vessel-maritime.jpg",
      caption: "Commercial marine fleet operations serving Indonesia's inter-island maritime corridors."
    },
    {
      title: "Marine Engine Diagnostics & Inspection",
      category: "Marine Engineering",
      image: "assets/images/div-engineering.jpg",
      caption: "HANSAI marine engineering specialists conducting precision inspection and technical diagnostics."
    },
    {
      title: "Port Terminal & Heavy Marine Logistics",
      category: "Industrial Operations",
      image: "assets/images/div-industrial.jpg",
      caption: "Maritime industrial operations, harbor crane handling, and commercial port equipment support."
    },
    {
      title: "HANSAI Corporate Headquarters & Depot",
      category: "Company Activities",
      image: "assets/images/company-hq.jpeg",
      caption: "HANSAI MARINE ENGINEERING headquarters facility, marine engine yard, and logistics warehouse."
    }
  ];

  let activeCategory = "All";
  let currentFiltered = [...galleryItems];
  let lightboxIndex = 0;

  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxCaption = document.getElementById("lightbox-caption");

  const openLightbox = (idx) => {
    if (!lightbox || !currentFiltered[idx]) return;
    lightboxIndex = idx;
    const item = currentFiltered[idx];
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightboxCaption.textContent = item.caption;
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    animateModalOpen(lightbox.querySelector("[data-lightbox-card]"));
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  };

  const stepLightbox = (delta) => {
    if (currentFiltered.length === 0) return;
    openLightbox((lightboxIndex + delta + currentFiltered.length) % currentFiltered.length);
  };

  const renderGrid = () => {
    currentFiltered =
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory);

    grid.innerHTML = currentFiltered
      .map(
        (item, idx) => `
      <figure
        class="group relative bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
        data-gallery-index="${idx}"
      >
        <div class="aspect-[16/10] overflow-hidden bg-[#F4F7FA]">
          <img
            src="${item.image}"
            alt="${item.title}"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-[#041C3B]/85 via-[#041C3B]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
          <div class="text-white">
            <span class="inline-block text-[10px] font-bold uppercase tracking-widest bg-[#145DA0] px-2.5 py-1 rounded mb-2">${item.category}</span>
            <h3 class="text-base font-bold leading-snug">${item.title}</h3>
          </div>
        </div>
        <figcaption class="p-4 flex items-center justify-between gap-3 bg-white">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#145DA0]">${item.category}</span>
            <h3 class="text-sm font-bold text-[#082B59] mt-0.5">${item.title}</h3>
          </div>
          <span class="w-8 h-8 rounded-full bg-[#EAF3FC] text-[#082B59] flex items-center justify-center flex-shrink-0 group-hover:bg-[#082B59] group-hover:text-white transition-colors">
            <i data-lucide="maximize-2" class="w-4 h-4"></i>
          </span>
        </figcaption>
      </figure>
    `
      )
      .join("");

    grid.querySelectorAll("[data-gallery-index]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(Number(el.dataset.galleryIndex)));
    });

    if (window.lucide) window.lucide.createIcons();
  };

  // Filter buttons
  const filterBtns = document.querySelectorAll("[data-gallery-filter]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.galleryFilter;
      filterBtns.forEach((b) => {
        const active = b.dataset.galleryFilter === activeCategory;
        b.classList.toggle("bg-[#082B59]", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("border-[#082B59]", active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("text-[#082B59]", !active);
        b.classList.toggle("border-slate-200", !active);
      });
      renderGrid();
    });
  });

  // Lightbox controls
  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next")?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  renderGrid();
}

/**
 * Contact Page & Quotation Form Integration
 */
export function initContactPage() {
  const form = document.getElementById("hansai-contact-form");
  const emailDisplayEl = document.getElementById("config-email-display");
  const waDisplayEl = document.getElementById("config-whatsapp-display");
  const phoneDisplayEl = document.getElementById("config-phone-display");
  const waActionBtn = document.getElementById("config-whatsapp-btn");
  const emailActionBtn = document.getElementById("config-email-btn");

  const { email, emailDisplay, whatsappNumber, whatsappDisplay, phoneDisplay, formEndpoint, formMethod } =
    HANSAI_CONFIG.contact;

  if (emailDisplayEl) emailDisplayEl.textContent = email || emailDisplay;
  if (waDisplayEl) waDisplayEl.textContent = whatsappNumber ? `+${whatsappNumber}` : whatsappDisplay;
  if (phoneDisplayEl) phoneDisplayEl.textContent = phoneDisplay;

  if (waActionBtn) {
    if (whatsappNumber) {
      waActionBtn.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        HANSAI_CONFIG.contact.defaultWhatsappMessage
      )}`;
      waActionBtn.target = "_blank";
      waActionBtn.rel = "noopener noreferrer";
    } else {
      waActionBtn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("WhatsApp contact number is configurable in js/config.js (HANSAI_CONFIG.contact.whatsappNumber).");
      });
    }
  }

  if (emailActionBtn) {
    if (email) {
      emailActionBtn.href = `mailto:${email}`;
    } else {
      emailActionBtn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Corporate email address is configurable in js/config.js (HANSAI_CONFIG.contact.email).");
      });
    }
  }

  if (!form) return;

  // Pre-fill category & location from URL query params
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("category");
  const locParam = params.get("location");
  const catSelect = document.getElementById("inquiry-category");
  const locSelect = document.getElementById("inquiry-location");

  if (catParam && catSelect) {
    const match = Array.from(catSelect.options).find(
      (opt) => opt.value.toLowerCase() === catParam.toLowerCase()
    );
    if (match) catSelect.value = match.value;
  }
  if (locParam && locSelect) {
    const match = Array.from(locSelect.options).find(
      (opt) => opt.value.toLowerCase() === locParam.toLowerCase()
    );
    if (match) locSelect.value = match.value;
  }

  const statusBox = document.getElementById("contact-form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    if (statusBox) {
      statusBox.className =
        "p-4 rounded-xl bg-[#EAF3FC] border border-[#145DA0]/30 text-[#082B59] text-sm";
      statusBox.classList.remove("hidden");
      statusBox.textContent = "Processing your inquiry...";
    }

    if (formEndpoint) {
      try {
        const res = await fetch(formEndpoint, {
          method: formMethod || "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        if (statusBox) {
          statusBox.innerHTML = `
            <strong>Quotation Request Received.</strong> Thank you, ${payload.fullName || "Partner"}.
            Your inquiry for <strong>${payload.category}</strong> (${payload.location}) has been submitted to our team.
          `;
        }
        form.reset();
      } catch (err) {
        if (statusBox) {
          statusBox.className = "p-4 rounded-xl bg-slate-100 border border-slate-300 text-[#082B59] text-sm";
          statusBox.textContent =
            "Unable to reach the configured submission endpoint. Please verify HANSAI_CONFIG.contact.formEndpoint in js/config.js.";
        }
      }
    } else {
      // Static mode ready for backend or WhatsApp dispatch
      if (statusBox) {
        statusBox.innerHTML = `
          <div class="space-y-2">
            <p class="font-bold text-[#082B59]">Inquiry Prepared (${payload.category} — ${payload.location})</p>
            <p class="text-xs text-slate-700">
              Your quotation form is validated and ready for backend integration. Connect your live API or webhook endpoint in
              <code class="px-1 py-0.5 bg-white rounded border border-slate-200">js/config.js</code> (<code class="px-1 py-0.5 bg-white rounded border border-slate-200">formEndpoint</code>)
              or configure <code class="px-1 py-0.5 bg-white rounded border border-slate-200">whatsappNumber</code> / <code class="px-1 py-0.5 bg-white rounded border border-slate-200">email</code> for direct dispatch.
            </p>
          </div>
        `;
      }
    }
  });
}

/**
 * Bootstrap Shared Components & Page Initializers
 */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initPartnerCarousel();
  initPartnerDirectory();
  initProductsPage();
  initOperationalNetwork();
  initGallery();
  initContactPage();

  if (window.lucide) {
    window.lucide.createIcons();
  }

  initAnimations();
});
