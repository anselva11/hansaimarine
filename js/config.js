/**
 * HANSAI MARINE ENGINEERING
 * Central Corporate Configuration
 *
 * Update this file with verified corporate contact details,
 * official WhatsApp business numbers, and backend form endpoints.
 */

export const HANSAI_CONFIG = {
  companyName: "HANSAI MARINE ENGINEERING",
  tagline: "Authorized Marine Engine Distributor & Engineering Solutions Provider",
  footerSummary: "Your Trusted Partner in Marine Engine Distribution and Engineering Solutions.",
  copyrightYear: new Date().getFullYear(),

  // Verified HQ & Regional Hubs (do not invent street addresses unless verified)
  headquarters: {
    city: "Jakarta",
    country: "Indonesia",
    label: "Jakarta, Indonesia",
    role: "Corporate Headquarters",
    mapQuery: "Jakarta, Indonesia"
  },

  operationalLocations: [
    {
      id: "jakarta",
      name: "JAKARTA",
      role: "Corporate Headquarters",
      region: "Java — Capital & National Coordination Hub",
      description:
        "Serves as the corporate headquarters of HANSAI MARINE ENGINEERING, overseeing national engine distribution strategy, principal partnerships, commercial operations, and enterprise client support across Indonesia.",
      capabilities: [
        "Corporate Governance & Principal Relations",
        "National Distribution & Fleet Quotation Desk",
        "Technical Engineering Coordination"
      ],
      image: "assets/images/company-hq.jpeg",
      isHQ: true,
      mapCoords: { x: 256, y: 274 }
    },
    {
      id: "marunda",
      name: "MARUNDA",
      role: "Operational Office",
      region: "North Jakarta Maritime Corridor",
      description:
        "Strategic port-side operational office supporting marine engine warehousing, heavy logistics staging, spare parts dispatch, and rapid vessel service mobilization in the Greater Jakarta maritime zone.",
      capabilities: [
        "Engine Staging & Logistics Handling",
        "Genuine Spare Parts Fulfillment",
        "Port-Side Technical Mobilization"
      ],
      image: "assets/images/div-industrial.jpg",
      isHQ: false,
      mapCoords: { x: 266, y: 270 }
    },
    {
      id: "samarinda",
      name: "SAMARINDA",
      role: "Regional Operations",
      region: "East Kalimantan Maritime & River Corridor",
      description:
        "Regional operations supporting commercial river transport, tugboats, barges, and industrial marine fleets operating throughout Kalimantan's vital maritime and logistics waterways.",
      capabilities: [
        "Commercial Fleet Engine Support",
        "Regional Spare Parts Availability",
        "Field Inspection & Maintenance"
      ],
      image: "assets/images/vessel-maritime.jpg",
      isHQ: false,
      mapCoords: { x: 424, y: 176 }
    },
    {
      id: "riau",
      name: "RIAU",
      role: "Regional Operations",
      region: "Sumatra East Coast & Malacca Strait",
      description:
        "Regional operations serving coastal commercial shipping, workboats, and industrial maritime operators along Sumatra's eastern waters and major shipping lanes.",
      capabilities: [
        "Coastal & Commercial Vessel Support",
        "Engine Consultation & Parts Supply",
        "On-Site Engineering Assistance"
      ],
      image: "assets/images/div-engineering.jpg",
      isHQ: false,
      mapCoords: { x: 146, y: 146 }
    },
    {
      id: "batam",
      name: "BATAM",
      role: "Regional Operations",
      region: "Riau Islands — Shipyard & Offshore Hub",
      description:
        "Regional operations positioned within Indonesia's premier shipbuilding and maritime industrial hub, supporting shipyards, offshore vessels, and international marine engineering requirements.",
      capabilities: [
        "Shipyard & Newbuild Engine Supply",
        "Heavy Marine Technical Support",
        "Regional After-Sales Coordination"
      ],
      image: "assets/images/hero-engine-room.jpg",
      isHQ: false,
      mapCoords: { x: 184, y: 138 }
    }
  ],

  // Configurable Contact Channels
  // Leave blank ("") until verified corporate contact details are supplied.
  contact: {
    email: "", // Example when ready: "inquiry@company-domain.co.id"
    emailDisplay: "Configure official email in js/config.js",
    whatsappNumber: "", // Digits only with country code, e.g. "6281234567890"
    whatsappDisplay: "Configure official WhatsApp in js/config.js",
    phoneDisplay: "Configure official telephone in js/config.js",
    defaultWhatsappMessage:
      "Hello HANSAI MARINE ENGINEERING team, I would like to request information / quotation regarding your marine engine solutions.",

    // Backend form integration endpoint (e.g., REST API, Formspree, or internal CRM webhook)
    // Set method & endpoint when connecting a live backend.
    formEndpoint: "",
    formMethod: "POST"
  }
};
