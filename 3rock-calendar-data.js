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

   Data verified 8 December 2026. The 17 Nov 2026 Industry Advisory was
   re-checked on 22 December 2026.
   Cayman rows only. BVI rows were removed on 8 December 2026 until each
   date has a source link; they are in this file's GitHub history.
   ========================================================================== */

window.TR_CALENDAR_DATA = {

  meta: {
    lastReviewed: "8 December 2026"
  },

  /* --------------------------------------------------------------------------
     1. SOURCES  —  id: { name, url, verified }
     Reference an id from a deadline's "source" field. The "verified" date is
     stamped on every card that uses this source, so update it when you re-check.
     -------------------------------------------------------------------------- */
  sources: {
    ditc:        { name: "Cayman DITC", url: "https://www.ditc.ky", verified: "8 Dec 2026" },
    ditc_nov26:  { name: "Cayman DITC, Industry Advisory 17 Nov 2026", url: "https://www.ditc.ky/wp-content/uploads/Industry-Advisory-Updated-CRS-Registration-Requirements-and-DITC-Portal-Forms.pdf", verified: "22 Dec 2026" },
    ditc_carf:   { name: "Cayman DITC, Industry Advisory 25 Mar 2026", url: "https://www.ditc.ky/wp-content/uploads/Deadline_Extended_for_Registration_Under_Crypto-Asset_Reporting_Framework.pdf", verified: "8 Dec 2026" }
    /* TO ADD A SOURCE, copy a line above. Example:
       bahamas: { name: "Bahamas Competent Authority", url: "https://taxreporting.finance.gov.bs", verified: "1 Jul 2026" }
    */
  },

  /* --------------------------------------------------------------------------
     2. JURISDICTIONS  —  id: "Display label"
     The order here is the order the filter buttons appear in.
     Add a line and a new filter button appears automatically.
     -------------------------------------------------------------------------- */
  jurisdictions: {
    cayman: "Cayman Islands"
    /* TO ADD A JURISDICTION, add a comma after the line above, then a line,
       e.g.:  bvi: "BVI"
       Then add that jurisdiction's deadlines below using  jur: "bvi". */
  },

  /* --------------------------------------------------------------------------
     3. DEADLINES
     Each entry:
       jur      (required)  — a jurisdiction id from the list above
       regime   (required)  — e.g. "CRS", "FATCA", "CARF", "CbC", or "FATCA / CRS"
                              (the regime filter is built from these automatically;
                               separate multiple regimes with " / ")
       source   (required)  — a source id from the sources list above
       title    (required)  — short name of the deadline
       applies  (required)  — one line on who it applies to

       DATE — choose ONE of:
         annual: true, mon: 7, day: 31     -> recurs every year (mon = 1..12)
         annual: false, y: 2026, mon: 7, day: 31  -> a one-off / changed-rule date
         verify: true (no date)            -> shown flagged "verify with CA"

       OPTIONAL:
         note: "..."        — amber note line (use for rule changes / caveats)
         tagChanged: true   — shows a "Changes 2027" badge
         tagNew: true       — shows a "New from 2027" badge
     -------------------------------------------------------------------------- */
  deadlines: [

    /* ---------- CAYMAN ---------- */
    { jur:"cayman", regime:"CRS", source:"ditc_nov26", annual:false, y:2027, mon:1, day:31,
      title:"Cayman Islands PPoC notified; PPoC User Details Form",
      applies:"Every Cayman Financial Institution other than an exempted body. Every PPoC, existing or new, completes the User Details Form with a physical address in the Cayman Islands.",
      note:"Authorising Persons are asked to confirm their contact details on the same form by this date." },

    { jur:"cayman", regime:"FATCA / CRS", source:"ditc_nov26", annual:false, y:2027, mon:1, day:31,
      title:"FI registration (2026 FIs); FI Change Form (2025 FIs)",
      applies:"Entities that became Financial Institutions in 2026 register on the updated CRS & FATCA Registration Form. Entities that became Financial Institutions in 2025 and are already registered file an FI Change Form with the new information." },

    { jur:"cayman", regime:"CARF", source:"ditc_carf", annual:false, y:2027, mon:1, day:31,
      title:"CARF registration",
      applies:"Cayman Reporting Crypto-Asset Service Providers register the required information on the DITC Portal." },

    { jur:"cayman", regime:"CRS", source:"ditc", annual:false, y:2027, mon:6, day:30,
      title:"CRS return, Filing Declaration and Compliance Form — 2026 reporting year",
      applies:"All Cayman Reporting Financial Institutions.",
      note:"New from 2027: the CRS return and the Compliance Form are both due 30 June (previously 31 July and 15 September).",
      tagNew:true },

    { jur:"cayman", regime:"FATCA", source:"ditc", annual:false, y:2027, mon:7, day:31,
      title:"FATCA annual reporting — 2026 reporting year",
      applies:"All Cayman Reporting Financial Institutions. FATCA stays at 31 July." }

    /* ============================================================
       TO ADD A NEW JURISDICTION (example: Bahamas)
       1. Add to "jurisdictions" above:   bahamas: "Bahamas"
       2. Add to "sources" above:         bahamas: { name:"Bahamas Competent Authority", url:"https://taxreporting.finance.gov.bs", verified:"<date you checked>" }
       3. Add deadline entries here, e.g.:
          { jur:"bahamas", regime:"FATCA / CRS", source:"bahamas", annual:true, mon:9, day:30,
            title:"FATCA & CRS reporting", applies:"All Bahamas reporting FIs via the AEOI portal." }
       The "Bahamas" filter button appears on its own. No widget changes needed.
       ============================================================ */
  ]
};
