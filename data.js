const SEED_DATA = {
  cities: {
    italy: {
      id: "italy",
      areaLabel: "Rome, Roma Termini area",
      countryBanner: "Welcome to Italy!",
      name: "Rome, Italy",
      coords: [41.9028, 12.4964],
      emergencyNumbers: { general: "112", police: "113", fire: "115", medical: "118" },
      lastUpdated: "2026-12-04",
      alerts: [
        {
          id: "al-1",
          urgent: true,
          title: "Taxi and luggage scams near Roma Termini",
          zone: "Roma Termini • Within 100 m",
          source: "Official",
          updated: "2026-12-04",
          details: "Use the official taxi rank. Decline help with luggage or tickets that you didn't ask for."
        },
        {
          id: "al-2",
          urgent: false,
          title: "The Bracelet/Rose Scam",
          zone: "Central Squares & Landmarks",
          source: "Official",
          updated: "2026-11-28",
          details: "Vendors tie bracelets or hand roses and aggressively demand payment afterward."
        },
        {
          id: "al-3",
          urgent: false,
          title: "Pickpocket Group Scam",
          zone: "Transit Hubs & Crowded Streets",
          source: "Verified",
          updated: "2026-11-29",
          details: "Watch for fake petitions or intentional bumps used as distractions near bags and pockets."
        }
      ],
      safeHavens: [
        { name: "Polizia di Stato - Termini", type: "Police", dist: "0.2 km", hours: "24/7", updated: "2026-12-01" },
        { name: "U.S. Embassy Rome", type: "Embassy", dist: "0.8 km", hours: "Mon–Fri 08:30–17:00", updated: "2026-12-01" },
        { name: "Policlinico Umberto I", type: "Hospital", dist: "1.1 km", hours: "24/7 Emergency", updated: "2026-12-01" }
      ],
      lodging: [
        { name: "Hotel Termini Safe Stay (Sample)", dist: "0.3 km", note: "24h front desk • Call ahead for availability" },
        { name: "Esquilino Guest House (Sample)", dist: "0.7 km", note: "Verified listing • Call ahead for availability" },
        { name: "Repubblica Residence (Sample)", dist: "1.2 km", note: "Verified listing • Call ahead for availability" }
      ],
      phrases: [
        { en: "I need a doctor.", local: "Ho bisogno di un medico.", phonetic: "Oh bee-ZOH-nyoh dee oon MEH-dee-koh" },
        { en: "Call the police.", local: "Chiami la polizia.", phonetic: "KYAH-mee lah poh-lee-TSEE-ah" },
        { en: "I have a seafood allergy.", local: "Ho un'allergia ai frutti di mare.", phonetic: "Oh oon-ahl-lehr-JEE-ah ee FROOT-tee dee MAH-reh" }
      ]
    },
    france: {
      id: "france",
      areaLabel: "Paris / Border Zone",
      countryBanner: "Welcome to France!",
      name: "Paris, France",
      coords: [48.8566, 2.3522],
      emergencyNumbers: { general: "112", police: "17", fire: "18", medical: "15" },
      lastUpdated: "2026-12-03",
      alerts: [
        {
          id: "al-4",
          urgent: false,
          title: "Clipboard Petition & Ring Drop Scams",
          zone: "Major Stations & Monuments",
          source: "Verified",
          updated: "2026-12-03",
          details: "Keep walking past unverified clipboards or 'found' gold rings near transit exits."
        }
      ],
      safeHavens: [
        { name: "Commissariat Central", type: "Police", dist: "0.5 km", hours: "24/7", updated: "2026-12-02" },
        { name: "Hôpital Hôtel-Dieu", type: "Hospital", dist: "1.0 km", hours: "24/7 Emergency", updated: "2026-12-02" }
      ],
      lodging: [
        { name: "Quartier Safe Hotel (Sample)", dist: "0.6 km", note: "24h desk • Call ahead for availability" },
        { name: "Gare Lodging Option (Sample)", dist: "1.1 km", note: "Verified listing • Call ahead for availability" },
        { name: "Seine Safe Rooms (Sample)", dist: "1.5 km", note: "Verified listing • Call ahead for availability" }
      ],
      phrases: [
        { en: "I need a doctor.", local: "J'ai besoin d'un médecin.", phonetic: "Zhay buh-ZWAHN duhn may-DSAHN" },
        { en: "Call the police.", local: "Appelez la police.", phonetic: "Ah-play lah poh-LEES" }
      ]
    },
    switzerland: {
      id: "switzerland",
      areaLabel: "Geneva, Swiss Border",
      countryBanner: "Welcome to Switzerland!",
      name: "Geneva, Switzerland",
      coords: [46.2044, 6.1432],
      emergencyNumbers: { general: "112", police: "117", fire: "118", medical: "144" },
      lastUpdated: "2026-12-03",
      alerts: [
        {
          id: "al-5",
          urgent: false,
          title: "Border Transit & Station Awareness",
          zone: "Geneva & Cross-Border Routes",
          source: "Official",
          updated: "2026-12-03",
          details: "Keep travel documents accessible when crossing borders and verify local transit fares."
        }
      ],
      safeHavens: [
        { name: "Police Cantonale Genève", type: "Police", dist: "0.7 km", hours: "24/7", updated: "2026-12-02" },
        { name: "Hôpitaux Universitaires (HUG)", type: "Hospital", dist: "1.4 km", hours: "24/7 Emergency", updated: "2026-12-02" },
        { name: "U.S. Mission Geneva", type: "Embassy", dist: "2.1 km", hours: "Mon–Fri 08:30–17:00", updated: "2026-12-02" }
      ],
      lodging: [
        { name: "Geneva Safe Stay (Sample)", dist: "0.5 km", note: "24h desk • Call ahead for availability" },
        { name: "Cornavin Safe Lodging (Sample)", dist: "0.9 km", note: "Verified listing • Call ahead for availability" },
        { name: "Lakefront Safe Rooms (Sample)", dist: "1.6 km", note: "Verified listing • Call ahead for availability" }
      ],
      phrases: [
        { en: "I need a doctor.", local: "Ich brauche einen Arzt.", phonetic: "Ikh BROW-khuh EYE-nen Artst" },
        { en: "Call the police.", local: "Rufen Sie die Polizei.", phonetic: "ROO-fen zee dee poh-lee-TSY" }
      ]
    }
  },
  scenarios: [
    {
      keywords: ["passport", "lost", "stolen"],
      title: "Passport lost or stolen",
      steps: [
        "Get to a safe place. Move somewhere public and calm before anything else.",
        "File a police report. Go to the nearest police station; Safe Havens shows distance and hours.",
        "Contact your embassy. Request an emergency replacement travel document.",
        "Gather supporting documents. Use copies stored in your Document Vault."
      ]
    },
    {
      keywords: ["taxi", "cab", "fare", "scam"],
      title: "Taxi safety",
      steps: [
        "Use official taxi ranks or verified dispatch options rather than unsolicited offers.",
        "Confirm pricing rules or meter use before starting the ride.",
        "Share your temporary location with a trusted contact if traveling alone."
      ]
    },
    {
      keywords: ["accident", "injury", "hospital"],
      title: "After an accident",
      steps: [
        "Move out of traffic if safe to do so and check for injuries.",
        "Call local emergency services (112 in EU/CH) or use Emergency Mode.",
        "Visit the nearest verified hospital or police station listed under Location."
      ]
    }
  ],
  initialReports: [
    {
      id: "R-101",
      city: "italy",
      category: "Scam",
      title: "Fake ticket assistants",
      location: "Rome, Roma Termini area",
      description: "At the train station, someone in an official-looking vest offered to help buy a ticket, then took the cash and ran.",
      anonymous: true,
      status: "Approved",
      timestamp: "2026-12-02 14:15 UTC"
    },
    {
      id: "R-102",
      city: "italy",
      category: "Scam",
      title: "Taxi overcharge",
      location: "Rome, Central District",
      description: "The fare quoted after the ride was much higher than the listed price. Agree on the fare first or use an official rank.",
      anonymous: true,
      status: "Approved",
      timestamp: "2026-12-03 19:05 UTC"
    },
    {
      id: "R-103",
      city: "italy",
      category: "Scam",
      title: "Fake petition scam",
      location: "Rome, Main Square",
      description: "Clipboard groups ask for signatures and pressure passersby into paying money.",
      anonymous: true,
      status: "Pending",
      flags: ["Possible duplicate"],
      corroboration: 2,
      timestamp: "2026-12-04 11:20 UTC"
    }
  ]
};