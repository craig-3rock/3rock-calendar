/* ============================================================================
   3Rock Reporting Calendar — DATA FILE
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU EDIT TO MAINTAIN OR SCALE THE CALENDAR.
   The widget reads everything below and builds itself (including the filter
   buttons) automatically. You never touch the widget file again.

   Three sections to edit:
     1. sources       — who you cite, with the date you last verified them
     2. jurisdictions — the list of places (drives the jurisdiction filter)
     3. deadlines     — the actual entries

   GOLDEN RULE: never add a deadline without (a) confirming it on the
   competent authority's own site and (b) recording that under "sources"
   with today's date. See the maintenance guide for the sourcing protocol.

   Data verified 22 December 2026.
   Cayman rows only. BVI rows were removed on 8 December 2026 until each
   date has a source link; they are in this file's GitHub history.
   ========================================================================== */

window.TR_CALENDAR_DATA = {

  meta: {
    lastReviewed: "22 December 2026"
  },

  /* 1. SOURCES  —  id: { name, url, verified }
     Reference an id from a deadline's "source" field. The "verified" date is
     stamped on every card that uses this source, so update it when you re-check. */
  sources: {
    ditc_nov26:  { name: "Cayman DITC, Industry Advisory 17 Nov 2026", url: "https://www.ditc.ky/wp-content/uploads/Industry-Advisory-Updated-CRS-Registration-Requirements-and-DITC-Portal-Forms.pdf", verified: "22 Dec 2026" },
    ditc_jan26:  { name: "Cayman DITC, Industry Advisory 21 Jan 2026", url: "https://www.ditc.ky/wp-content/uploads/Deadline_Extension_PPoC_information_under_the_Amended_CRS.pdf", verified: "22 Dec 2026" },
    ditc_carf:   { name: "Cayman DITC, Industry Advisory 25 Mar 2026", url: "https://www.ditc.ky/wp-content/uploads/Deadline_Extended_for_Registration_Under_Crypto-Asset_Reporting_Framework.pdf", verified: "8 Dec 2026" },
    crs_regs:    { name: "Cayman CRS Regulations, regulation 9", url: "https://gov.ky/documents/35692/0/Tax+Information+Authority+%28International+Tax+Compliance%29+%28Common+Reporting+Standard%29+%28Amendment%29+Regulations%2C+2025.pdf/4f797d1c-5947-f6b2-6a6a-10503a6b5071?t=1764436589139", verified: "22 Dec 2026" },
    carf_regs:   { name: "Cayman CARF Regulations, regulation 9", url: "https://gov.ky/documents/35692/0/Tax+Information+Authority+%28International+Tax+Compliance%29+%28Crypto-Asset+Reporting+Framework%29+Regulations%2C+2025.pdf/cb372061-3a82-ecf4-435c-8840c60ed8dc?t=1764436728218", verified: "22 Dec 2026" },
    fatca_regs:  { name: "Cayman FATCA Regulations", url: "https://www.ditc.ky/fatca/fatca-legislation-resources", verified: "22 Dec 2026" }
  },

  /* 2. JURISDICTIONS  —  id: "Display label"
     The order here is the order the filter buttons appear in.
     TO ADD A JURISDICTION, add a comma after the line below, then a line,
     e.g.:  bvi: "BVI"   Then add its deadlines below using  jur: "bvi". */
  jurisdictions: {
    cayman: "Cayman Islands"
  },

  /* 3. DEADLINES. Each entry:
       jur, regime, source, title, applies  (all required)
       regime: "CRS", "FATCA", "CARF", "CbC"; separate several with " / "
       DATE: annual: true, mon: 7, day: 31            recurs every year
             annual: false, y: 2026, mon: 7, day: 31  one-off or changed rule
       OPTIONAL: note (rule changes, caveats), tagChanged: true, tagNew: true */
  deadlines: [

    { jur:"cayman", regime:"CRS", source:"ditc_nov26", annual:false, y:2027, mon:1, day:31,
      title:"Cayman Islands PPoC notified; PPoC User Details Form",
      applies:"Every Cayman Financial Institution other than an exempted body. Every PPoC, existing or new, completes the User Details Form with a physical address in the Cayman Islands.",
      note:"Authorising Persons are asked to confirm their contact details on the same form by this date." },

    { jur:"cayman", regime:"FATCA / CRS", source:"ditc_nov26", annual:false, y:2027, mon:1, day:31,
      title:"FI registration (new FIs)",
      applies:"Entities that became Financial Institutions in 2026 register on the updated CRS & FATCA Registration Form." },

    { jur:"cayman", regime:"CRS", source:"ditc_jan26", annual:false, y:2027, mon:1, day:31,
      title:"FI Change Form (all registered FIs)",
      applies:"Every Financial Institution already registered on the DITC Portal files an FI Change Form with the new information, including the date the Entity became a Financial Institution." },

    { jur:"cayman", regime:"CARF", source:"ditc_carf", annual:false, y:2027, mon:1, day:31,
      title:"CARF registration",
      applies:"Cayman Reporting Crypto-Asset Service Providers register the required information on the DITC Portal." },

    { jur:"cayman", regime:"CRS", source:"crs_regs", annual:false, y:2027, mon:6, day:30,
      title:"CRS return, Filing Declaration and Compliance Form — 2026 reporting year",
      applies:"All Cayman Reporting Financial Institutions.",
      note:"New from 2027: the CRS return and the Compliance Form are both due 30 June (previously 31 July and 15 September).",
      tagNew:true },

    { jur:"cayman", regime:"CARF", source:"carf_regs", annual:false, y:2027, mon:6, day:30,
      title:"CARF return and declaration — 2026 reporting year",
      applies:"All Cayman Reporting Crypto-Asset Service Providers, including those with a nil return.",
      note:"This is the first CARF reporting deadline.",
      tagNew:true },

    { jur:"cayman", regime:"FATCA", source:"fatca_regs", annual:false, y:2027, mon:7, day:31,
      title:"FATCA annual reporting — 2026 reporting year",
      applies:"All Cayman Reporting Financial Institutions. FATCA stays at 31 July." }

  ]
};
