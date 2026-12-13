/**
 * HANSAI MARINE ENGINEERING
 * Authorized Distribution Partners & Engine Manufacturers Registry
 *
 * Manageable JavaScript data structure — add, remove, or update
 * partner companies, logos (assets/partners/), countries, and websites here.
 */

export const distributionPartners = [
  {
    id: "mitsubishi-marine",
    name: "Mitsubishi Marine",
    country: "Japan",
    category: "Marine Engine Manufacturer",
    logo: "assets/partners/mitsubishi-marine.svg",
    website: "https://www.mhi.com/group/mhimme",
    isPlaceholder: false,
    notes: "Heavy marine propulsion, auxiliary power systems, and Mitsubishi marine diesel machinery."
  },
  {
    id: "suzuki-marine",
    name: "Suzuki Marine",
    country: "Japan",
    category: "Marine Engine Manufacturer",
    logo: "assets/partners/suzuki-marine.svg",
    website: "https://www.globalsuzuki.com/marine/",
    isPlaceholder: false,
    notes: "Compact marine propulsion engines engineered for coastal craft, service boats, and utility vessels."
  },
  {
    id: "yanmar",
    name: "Yanmar",
    country: "Japan",
    category: "Marine Engine Manufacturer",
    logo: "assets/partners/yanmar.svg",
    website: "https://www.yanmar.com/marine/",
    isPlaceholder: false,
    notes: "Commercial and marine diesel propulsion solutions for coastal, workboat, and passenger vessels."
  },
  {
    id: "cummins",
    name: "Cummins",
    country: "United States",
    category: "Marine Engine Manufacturer",
    logo: "assets/partners/cummins.svg",
    website: "https://www.cummins.com/engines/marine",
    isPlaceholder: false,
    notes: "Marine propulsion and auxiliary diesel engines supporting commercial tugboats, cargo, and offshore fleets."
  },
  {
    id: "caterpillar-marine",
    name: "Caterpillar Marine",
    country: "United States",
    category: "Marine Engine Manufacturer",
    logo: "assets/partners/caterpillar-marine.svg",
    website: "https://www.cat.com/en_US/by-industry/marine.html",
    isPlaceholder: false,
    notes: "Heavy-duty marine propulsion engines, marine generator sets, and commercial maritime power solutions."
  },
  {
    id: "volvo-penta",
    name: "Volvo Penta",
    country: "Sweden",
    category: "Marine Engine Manufacturer",
    logo: "assets/partners/volvo-penta.svg",
    website: "https://www.volvopenta.com/",
    isPlaceholder: false,
    notes: "Integrated marine propulsion systems and industrial marine engines for commercial and pilot vessels."
  },
  {
    id: "everllence",
    name: "Everllence",
    country: "Germany",
    category: "Marine Engine Manufacturer",
    logo: "assets/partners/everllence.svg",
    website: "https://www.everllence.com/",
    isPlaceholder: false,
    notes: "Large-bore two-stroke and four-stroke marine propulsion and power solutions (formerly MAN Energy Solutions)."
  }
];

/**
 * Helper to render the horizontal infinite partner carousel and filterable partner directory.
 */
export function createPartnerCardHTML(partner, variant = "carousel") {
  const badgeColor =
    partner.category === "Marine Engine Manufacturer"
      ? "bg-[#EAF3FC] text-[#082B59] border-[#145DA0]/20"
      : "bg-[#F4F7FA] text-[#145DA0] border-[#145DA0]/15";

  const statusTag = partner.isPlaceholder
    ? `<span class="inline-flex items-center gap-1 text-[11px] font-medium text-[#145DA0] bg-[#EAF3FC] px-2 py-0.5 rounded">Editable Slot</span>`
    : `<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#082B59] bg-[#EAF3FC] px-2.5 py-0.5 rounded">Authorized Principal</span>`;

  const websiteAction = partner.website
    ? `<a href="${escapeHtml(partner.website)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#145DA0] hover:text-[#082B59] transition-colors">
         <span>Official Website</span>
         <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
       </a>`
    : `<span class="text-xs text-slate-400 font-medium">Website URL via partners.js</span>`;

  if (variant === "carousel") {
    return `
      <article class="partner-card flex-shrink-0 w-[290px] sm:w-[310px] bg-white border border-slate-200/90 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-[#145DA0]/40 transition-all duration-300 flex flex-col justify-between group">
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded border ${badgeColor}">
              ${escapeHtml(partner.category)}
            </span>
          </div>
          <div class="h-24 w-full bg-white border border-slate-200/75 rounded-lg flex items-center justify-center px-6 py-4 mb-5 overflow-hidden">
            <img
              src="${escapeHtml(partner.logo)}"
              alt="${escapeHtml(partner.name)} official logo"
              class="max-h-12 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <h3 class="text-lg font-bold text-[#082B59] leading-snug mb-1.5 group-hover:text-[#145DA0] transition-colors">
            ${escapeHtml(partner.name)}
          </h3>
          <p class="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <i data-lucide="globe" class="w-3.5 h-3.5 text-[#145DA0]"></i>
            <span>${escapeHtml(partner.country)}</span>
          </p>
        </div>
        <div class="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
          ${websiteAction}
          <span class="text-[10.5px] font-semibold tracking-wider text-slate-400 uppercase">HANSAI PARTNER</span>
        </div>
      </article>
    `;
  }

  // Full grid directory card
  return `
    <article class="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-xl hover:border-[#145DA0]/40 transition-all duration-300 flex flex-col justify-between group" data-reveal>
      <div>
        <div class="flex items-center justify-between gap-2 mb-5">
          <span class="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded border ${badgeColor}">
            ${escapeHtml(partner.category)}
          </span>
          ${statusTag}
        </div>
        <div class="h-28 w-full bg-white border border-slate-200/80 rounded-lg flex items-center justify-center px-7 py-5 mb-5">
          <img
            src="${escapeHtml(partner.logo)}"
            alt="${escapeHtml(partner.name)} official logo"
            class="max-h-14 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <h3 class="text-lg font-bold text-[#082B59] mb-2 group-hover:text-[#145DA0] transition-colors">
          ${escapeHtml(partner.name)}
        </h3>
        <div class="flex items-center gap-2 text-sm text-slate-600 mb-3">
          <i data-lucide="map-pin" class="w-4 h-4 text-[#145DA0]"></i>
          <span>Origin: <strong class="font-semibold text-[#082B59]">${escapeHtml(partner.country)}</strong></span>
        </div>
        <p class="text-sm text-slate-600 leading-relaxed">
          ${escapeHtml(partner.notes || "Authorized principal & marine engineering supply partner.")}
        </p>
      </div>
      <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        ${websiteAction}
        <a href="contact.html?category=Distribution%20Partnership" class="text-xs font-semibold text-[#082B59] hover:text-[#145DA0] inline-flex items-center gap-1">
          <span>Inquire</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    </article>
  `;
}

export function initPartnerCarousel(trackId = "partner-carousel-track") {
  const track = document.getElementById(trackId);
  if (!track) return;

  const cardsHTML = distributionPartners.map((p) => createPartnerCardHTML(p, "carousel")).join("");
  // Duplicate once for seamless infinite horizontal marquee
  track.innerHTML = cardsHTML + cardsHTML;
}

export function initPartnerDirectory(gridId = "partner-directory-grid", filterSelector = "[data-partner-filter]") {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  const render = (category = "All") => {
    const filtered =
      category === "All"
        ? distributionPartners
        : distributionPartners.filter((p) => p.category === category);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p class="text-[#082B59] font-semibold">No partners currently listed in this category.</p>
          <p class="text-sm text-slate-500 mt-1">Manage partner entries inside <code class="px-1.5 py-0.5 bg-[#EAF3FC] rounded text-[#082B59]">js/partners.js</code>.</p>
        </div>`;
    } else {
      grid.innerHTML = filtered.map((p) => createPartnerCardHTML(p, "grid")).join("");
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  render("All");

  const filterButtons = document.querySelectorAll(filterSelector);
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("bg-[#082B59]", "text-white", "border-[#082B59]");
        b.classList.add("bg-white", "text-[#082B59]", "border-slate-200");
      });
      btn.classList.remove("bg-white", "text-[#082B59]", "border-slate-200");
      btn.classList.add("bg-[#082B59]", "text-white", "border-[#082B59]");
      render(btn.dataset.partnerFilter || "All");
    });
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
