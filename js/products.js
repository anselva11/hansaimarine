/**
 * HANSAI MARINE ENGINEERING
 * Marine Engine Categories & Genuine Components Data
 *
 * NOTE: Strictly adheres to corporate policy — no fabricated horsepower ratings,
 * unverified technical specifications, manufacturer names, or engine models.
 */

export const engineCategories = [
  {
    id: "micro",
    title: "MICRO CLASS ENGINE",
    shortLabel: "Micro Class",
    subtitle: "Compact Marine Propulsion Solutions",
    description:
      "Marine engine solutions for small vessels and compact maritime applications.",
    extendedDescription:
      "Engineered for coastal utility craft, compact service vessels, harbor boats, and auxiliary marine systems requiring dependable propulsion, manageable footprint, and straightforward maintenance access.",
    applications: [
      "Small Utility & Coastal Craft",
      "Harbor Service & Pilot Launches",
      "Compact Auxiliary Marine Units",
      "Inland & Near-Shore Operations"
    ],
    supportHighlights: [
      "Authorized unit supply & consultation",
      "Genuine spare parts availability",
      "Technical installation guidance"
    ],
    image: "assets/images/engine-micro.jpg",
    inquiryCategory: "Micro Class Engine"
  },
  {
    id: "medium",
    title: "MEDIUM CLASS ENGINE",
    shortLabel: "Medium Class",
    subtitle: "Commercial Vessel Propulsion Solutions",
    description:
      "Marine engine solutions for commercial vessels and medium-sized maritime operations.",
    extendedDescription:
      "Designed for continuous-duty commercial operations including harbor tugboats, cargo vessels, passenger ferries, and inter-island maritime transport requiring consistent operational uptime.",
    applications: [
      "Commercial Cargo & Transport Vessels",
      "Harbor & Coastal Tugboats",
      "Inter-Island Ferries & Crew Boats",
      "Medium-Sized Marine Fleets"
    ],
    supportHighlights: [
      "Fleet specification consultation",
      "Scheduled maintenance & inspection",
      "Nationwide regional operational support"
    ],
    image: "assets/images/engine-medium.jpg",
    inquiryCategory: "Medium Class Engine"
  },
  {
    id: "large",
    title: "LARGE CLASS ENGINE",
    shortLabel: "Large Class",
    subtitle: "Heavy-Duty Industrial Propulsion",
    description:
      "Heavy-duty marine engine solutions for large vessels and industrial maritime applications.",
    extendedDescription:
      "Built for demanding heavy marine propulsion, offshore support vessels, ocean-going commercial fleets, shipyard newbuilds, and high-load industrial maritime installations.",
    applications: [
      "Large Commercial & Ocean Vessels",
      "Offshore & Heavy Tug Operations",
      "Shipyard Newbuild Installations",
      "Industrial Maritime Power Systems"
    ],
    supportHighlights: [
      "Principal-backed engineering support",
      "Comprehensive overhaul & inspection",
      "Dedicated spare parts lifecycle supply"
    ],
    image: "assets/images/engine-large.jpg",
    inquiryCategory: "Large Class Engine"
  }
];

export const genuinePartsHighlights = [
  {
    title: "OEM Cylinder & Combustion Components",
    description: "Genuine pistons, cylinder liners, rings, and valve train assemblies sourced through authorized supply channels.",
    icon: "cog"
  },
  {
    title: "Fuel Injection & Air Induction",
    description: "Authorized fuel pumps, injectors, filtration systems, and turbocharger components for reliable engine efficiency.",
    icon: "gauge"
  },
  {
    title: "Cooling, Lubrication & Seal Kits",
    description: "Heat exchanger cores, sea-water pumps, gaskets, and overhaul seal kits built for marine operating environments.",
    icon: "droplets"
  },
  {
    title: "Electrical & Monitoring Instrumentation",
    description: "Marine-grade starters, alternators, sensors, and engine control harnesses for operational safety.",
    icon: "cpu"
  }
];

export function initProductsPage() {
  const tabsContainer = document.getElementById("product-category-tabs");
  const listContainer = document.getElementById("product-category-showcase");
  if (!listContainer) return;

  const renderCategories = (activeFilter = "all") => {
    const items =
      activeFilter === "all"
        ? engineCategories
        : engineCategories.filter((c) => c.id === activeFilter);

    listContainer.innerHTML = items
      .map(
        (cat, idx) => `
      <article id="${cat.id}" class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12" data-reveal>
        <div class="lg:col-span-6 relative bg-[#F4F7FA] min-h-[300px] lg:min-h-[420px] overflow-hidden group">
          <img
            src="${cat.image}"
            alt="${cat.title}"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#041C3B]/60 via-transparent to-transparent"></div>
          <div class="absolute bottom-5 left-5 right-5 flex items-center justify-between">
            <span class="bg-[#082B59]/90 backdrop-blur-sm text-white text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded">
              Category 0${idx + 1}
            </span>
            <span class="bg-white/95 text-[#082B59] text-xs font-bold px-3 py-1.5 rounded shadow-sm">
              ${cat.shortLabel}
            </span>
          </div>
        </div>
        <div class="lg:col-span-6 p-8 lg:p-11 flex flex-col justify-between">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#145DA0] mb-2">${cat.subtitle}</p>
            <h2 class="text-2xl sm:text-3xl font-bold text-[#082B59] tracking-tight mb-4">${cat.title}</h2>
            <p class="text-slate-700 font-medium leading-relaxed mb-3">${cat.description}</p>
            <p class="text-sm text-slate-600 leading-relaxed mb-6">${cat.extendedDescription}</p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              <div class="bg-[#F4F7FA] rounded-xl p-4 border border-slate-200/70">
                <h3 class="text-xs font-bold uppercase tracking-wider text-[#082B59] mb-2.5">Maritime Applications</h3>
                <ul class="space-y-1.5 text-sm text-slate-600">
                  ${cat.applications
                    .map(
                      (app) => `
                    <li class="flex items-start gap-2">
                      <i data-lucide="check" class="w-4 h-4 text-[#145DA0] flex-shrink-0 mt-0.5"></i>
                      <span>${app}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>
              <div class="bg-[#EAF3FC]/70 rounded-xl p-4 border border-[#145DA0]/15">
                <h3 class="text-xs font-bold uppercase tracking-wider text-[#082B59] mb-2.5">HANSAI Support Scope</h3>
                <ul class="space-y-1.5 text-sm text-slate-700">
                  ${cat.supportHighlights
                    .map(
                      (hl) => `
                    <li class="flex items-start gap-2">
                      <i data-lucide="shield-check" class="w-4 h-4 text-[#082B59] flex-shrink-0 mt-0.5"></i>
                      <span>${hl}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
            <a
              href="contact.html?category=${encodeURIComponent(cat.inquiryCategory)}"
              class="inline-flex items-center justify-center gap-2 bg-[#082B59] hover:bg-[#145DA0] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm"
            >
              <span>Request Quotation</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
            <a
              href="services.html"
              class="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EAF3FC] text-[#082B59] border border-[#082B59]/25 text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              <span>Engineering &amp; Consultation</span>
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Support hash navigation (#micro, #medium, #large)
  const hash = window.location.hash.replace("#", "");
  const initialFilter = ["micro", "medium", "large"].includes(hash) ? hash : "all";

  if (tabsContainer) {
    const buttons = tabsContainer.querySelectorAll("[data-engine-filter]");
    const setActiveTab = (filter) => {
      buttons.forEach((btn) => {
        const isActive = btn.dataset.engineFilter === filter;
        btn.classList.toggle("bg-[#082B59]", isActive);
        btn.classList.toggle("text-white", isActive);
        btn.classList.toggle("border-[#082B59]", isActive);
        btn.classList.toggle("bg-white", !isActive);
        btn.classList.toggle("text-[#082B59]", !isActive);
        btn.classList.toggle("border-slate-200", !isActive);
      });
      renderCategories(filter);
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => setActiveTab(btn.dataset.engineFilter));
    });

    setActiveTab(initialFilter);
  } else {
    renderCategories("all");
  }
}
