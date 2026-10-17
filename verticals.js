/*
  CHEMAERO - category pages (one entry per page). Strict JSON inside, so the build tool can read it.
  After editing page text or photos here, double-click "Rebuild website pages.bat" (CHEMAERO BUSINESS folder).
  Products added here show on the site right away; page texts and photos need the rebuild.
  Photos ("img"): an Unsplash photo id (free licence, loaded from images.unsplash.com) or your own photo,
  e.g. put cement.jpg in an "images" folder next to this file and write "img": "images/cement.jpg".
  Each page has a big photo ("img" under the page) and each category tab has a small one.
  Product fields: n = name, t = standard / grade tag, g = grade or spec, p = packing, u = unit, s = typical source (internal, not shown), b = used for
  Chemical products stay in data.js (page "chemicals").
*/
window.CHEMAERO_VERTICALS = {
  "chemicals": {
    "file": "index.html",
    "name": "Industrial Chemicals",
    "short": "Chemicals",
    "color": "#1f6fff",
    "icon": "flask",
    "img": "1578776349090-de61da00ff1a",
    "blurb": "Bulk chemicals, solvents, polymers, dyes and water-treatment chemicals.",
    "title": "Chemaero | B2B Chemicals, Construction, Food & Industrial Raw Materials",
    "description": "Chemaero is a B2B raw-material platform. Buy chemicals, construction materials, interior materials, metals, auto spare parts, bitumen and food supplies at today's rates, delivered to your site.",
    "eyebrow": "Sourced across India · Delivered to your site",
    "h1": "India's raw-material sourcing desk, built for Kerala.",
    "lead": "Chemicals, construction and interior materials, metals, spare parts, bitumen and food supplies at today's rates. We buy directly from producers across India, including Gujarat's chemical belt, and deliver to your site.",
    "searchHint": "Search Methanol, Cement, Plywood, TMT, Rice...",
    "chips": ["Methanol", "PVC Resin (Suspension)", "Caustic Soda Flakes", "Bitumen VG-30", "Toluene", "Soda Ash (Light / Dense)"],
    "ticker": ["Methanol", "PVC Resin (Suspension)", "Caustic Soda Lye (48-50%)", "Toluene", "Bitumen VG-30", "HDPE Granules", "Soda Ash (Light / Dense)", "Acetone", "Polypropylene (PP) Homopolymer", "Sulphuric Acid (98%)", "Petroleum Coke", "Titanium Dioxide"],
    "rfq": { "product": "Caustic Soda Lye 48%", "detail": "25 MT · Delivery: Thiruvananthapuram", "note": "3 suppliers quoting" },
    "tiles": [["Procurement", "Raw materials from verified producers and importers, with COA and tax invoice on every load."], ["Flexible payment", "Advance, LC or credit terms for established buyers, arranged with our banking partners."], ["Market intelligence", "Daily rate updates on WhatsApp for the products you buy, so you buy at the right time."]],
    "catEyebrow": "Industrial chemicals",
    "catTitle": "Raw materials for every process plant",
    "stats": [[67, "chemical products listed"], [7, "product categories"], [8, "Gujarat chemical clusters"], [28, "states we deliver to"]],
    "hubEyebrow": "Our Gujarat network",
    "hubTitle": "Close to the producers, close to the buyers",
    "hubSub": "Gujarat makes a large share of India's chemicals. We work across its main industrial clusters as both a buying and a supply partner.",
    "whyTitle": "One accountable partner instead of ten brokers",
    "whyText": "Chemaero Technologies is a trading company based in Thiruvananthapuram with a sourcing network in Gujarat and across India. We handle the price, quality and paperwork, so your purchase team only needs one phone call.",
    "checks": ["Quotes from several sources on every enquiry", "COA, MSDS and tax invoice with every dispatch", "Tanker, drum, bag and jumbo-bag logistics handled", "Dedicated account manager on WhatsApp"],
    "buyers": [["Textiles", "Dyeing & processing", "TX", "#1f6fff"], ["Pharma", "APIs & formulations", "PH", "#7b5cff"], ["Paints & Inks", "Coatings, adhesives", "PI", "#e8505b"], ["Plastics", "Pipes, film, moulding", "PL", "#00b3a4"], ["Agro", "Fertilizer & crop care", "AG", "#2fa84f"], ["Infra", "Roads & construction", "IN", "#f28c28"], ["Ceramics", "Tiles & sanitaryware", "CR", "#0c2552"], ["Water", "ETPs & municipal", "WT", "#0aa2e8"], ["Detergents", "Soaps & cleaners", "DT", "#c2410c"]],
    "exploreTitle": "Chemicals, polymers, agro inputs and fuels",
    "bandTitle": "Are you a manufacturer or importer?",
    "bandText": "List your products on Chemaero and reach buyers across India.",
    "labels": { "g": "Grade", "p": "Packing", "b": "Used in" },
    "notesHint": "Grade, packing, delivery date",
    "qtyHint": "e.g. 20 MT / month",
    "waText": "Hello Chemaero, I want to enquire about chemicals."
  },

  "construction": {
    "file": "construction.html",
    "name": "Construction Materials",
    "short": "Construction",
    "color": "#f28c28",
    "icon": "building",
    "img": "1599707254554-027aeb4deacd",
    "blurb": "Cement, TMT steel, M-sand, blocks, ready-mix concrete and waterproofing.",
    "title": "Construction Materials Supplier | Cement, TMT, M-Sand, Blocks | Chemaero",
    "description": "Buy cement, TMT steel, M-sand, aggregates, AAC blocks, ready-mix concrete, waterproofing and roofing materials for real-estate and building projects in Kerala, at today's rates.",
    "eyebrow": "For builders, contractors & real-estate projects",
    "h1": "Construction materials for your site, at today's rate.",
    "lead": "Cement, TMT steel, M-sand, aggregates, blocks, ready-mix concrete and waterproofing. One order, one invoice and delivery to your site in Trivandrum and across Kerala.",
    "searchHint": "Search cement, TMT bars, M-sand, AAC blocks...",
    "chips": ["OPC 53 Grade Cement", "TMT Bars Fe 500D", "M-Sand (Manufactured Sand)", "AAC Blocks", "Ready-Mix Concrete M25", "Coarse Aggregate 20 mm"],
    "ticker": ["OPC 53 Grade Cement", "PPC Cement", "TMT Bars Fe 500D", "M-Sand (Manufactured Sand)", "P-Sand (Plastering Sand)", "Coarse Aggregate 20 mm", "AAC Blocks", "Solid Concrete Blocks", "Ready-Mix Concrete M25", "Binding Wire"],
    "rfq": { "product": "TMT Bars Fe 500D, 12 mm", "detail": "18 MT · Delivery: Kazhakuttam", "note": "4 mills quoting" },
    "tiles": [["One-stop site supply", "Cement, steel, sand, blocks and finishing chemicals on one purchase order."], ["Credit for builders", "Running credit for repeat project buyers, against PO and site verification."], ["Scheduled deliveries", "Material arrives by floor and stage, so your site never waits and never overflows."]],
    "catEyebrow": "Construction raw materials",
    "catTitle": "From foundation to finishing",
    "stats": [[35, "construction products"], [6, "material categories"], [14, "Kerala districts served"], [24, "hour quote turnaround"]],
    "hubEyebrow": "Where we source",
    "hubTitle": "Straight from plants and quarries",
    "hubSub": "We buy from cement plants, steel mills, quarries and block makers across South India, so you get mill rates instead of retail counter rates.",
    "hubs": [
      { "name": "Cement plants, Tamil Nadu & Andhra", "type": "Ariyalur, Dalavoi, Kurnool belt", "buys": "OPC, PPC, PSC cement" },
      { "name": "Malabar Cements, Palakkad", "type": "Kerala's own cement producer", "buys": "OPC & PPC cement" },
      { "name": "Steel mills, Karnataka & Tamil Nadu", "type": "Primary and secondary TMT mills", "buys": "TMT bars, structural steel" },
      { "name": "Kanjikode industrial belt, Palakkad", "type": "Kerala steel re-rolling mills", "buys": "TMT bars, binding wire" },
      { "name": "Quarries, Trivandrum & Kollam", "type": "Licensed crusher units", "buys": "M-sand, P-sand, aggregates" },
      { "name": "Block & paver plants, South Kerala", "type": "AAC and concrete block makers", "buys": "AAC blocks, solid blocks, pavers" },
      { "name": "Morbi, Gujarat", "type": "India's tile & roofing capital", "buys": "Tiles, roofing sheets" },
      { "name": "Construction chemical makers", "type": "National brands & regional makers", "buys": "Waterproofing, admixtures, tile adhesive" }
    ],
    "whyTitle": "Your site's purchase department, on call",
    "whyText": "Builders lose money on idle labour and price jumps. We lock rates for your project, plan deliveries by stage and give you one invoice for everything from cement to waterproofing.",
    "checks": ["Mill and plant rates, not retail counter rates", "Test certificates for cement and TMT on request", "Delivery by stage, with weighbridge slips", "Single GST invoice for mixed materials"],
    "buyers": [["Builders", "Apartments & villas", "BL", "#f28c28"], ["Contractors", "Civil & government works", "CT", "#c2410c"], ["Real estate", "Developers & landowners", "RE", "#0c2552"], ["Individual homes", "House construction", "IH", "#1f6fff"], ["Institutions", "Schools, hospitals, churches", "IS", "#7b5cff"], ["Industrial sheds", "Factories & warehouses", "IN", "#00b3a4"], ["Architects", "Specified materials", "AR", "#e8505b"], ["Govt projects", "PWD & LSGD works", "GP", "#2fa84f"], ["Precast units", "Block & pipe makers", "PC", "#0aa2e8"]],
    "exploreTitle": "Cement, steel, sand, blocks and more",
    "bandTitle": "Are you a cement dealer, steel mill or quarry?",
    "bandText": "Supply through Chemaero and reach builders and contractors across Kerala.",
    "labels": { "g": "Specification", "p": "Packing / form", "b": "Used for" },
    "notesHint": "Site location, delivery schedule, brand preference",
    "qtyHint": "e.g. 500 bags / 15 MT",
    "waText": "Hello Chemaero, I need construction materials for my site.",
    "categories": [
      { "id": "cement", "img": "1773394089934-3e29f2a3d6a9", "name": "Cement", "short": "Cement", "color": "#6b7280", "blurb": "Popular cement types by the bag or truck. Bulk cement, specialty cement, fly ash and GGBS are on the Cement page.", "products": [
        { "n": "OPC 53 Grade Cement", "t": "IS 269", "g": "53 grade", "p": "50 kg bag", "u": "Bag", "s": "Tamil Nadu / Andhra plants, Malabar Cements", "b": "RCC slabs, columns, beams" },
        { "n": "OPC 43 Grade Cement", "t": "IS 269", "g": "43 grade", "p": "50 kg bag", "u": "Bag", "s": "South India plants", "b": "General masonry, plastering" },
        { "n": "PPC Cement", "t": "IS 1489-1", "g": "Fly-ash based", "p": "50 kg bag", "u": "Bag", "s": "South India plants", "b": "Foundations, plastering, masonry" },
        { "n": "PSC Cement", "t": "IS 455", "g": "Slag cement", "p": "50 kg bag", "u": "Bag", "s": "Steel-belt cement plants", "b": "Marine & coastal works, mass concrete" },
        { "n": "White Cement", "t": "IS 8042", "g": "Grey-free white", "p": "1 kg to 50 kg bag", "u": "Bag", "s": "National brands", "b": "Tile grouting, decorative finishes" }
      ] },
      { "id": "steel", "img": "1761479867761-7a8b11f54449", "name": "TMT & Structural Steel", "short": "Steel", "color": "#1f6fff", "blurb": "TMT rebars, structural sections and binding wire from primary and secondary mills.", "products": [
        { "n": "TMT Bars Fe 500D", "t": "IS 1786", "g": "8 mm to 32 mm", "p": "Bundles", "u": "MT", "s": "Karnataka / TN primary mills, Kanjikode mills", "b": "RCC reinforcement" },
        { "n": "TMT Bars Fe 550D", "t": "IS 1786", "g": "8 mm to 32 mm", "p": "Bundles", "u": "MT", "s": "Primary mills", "b": "High-rise and heavy structures" },
        { "n": "Structural Steel (Angles, Channels, Beams)", "t": "IS 2062", "g": "E250 / E350", "p": "6 m / 12 m lengths", "u": "MT", "s": "Primary mills, stockyards", "b": "Sheds, trusses, frames" },
        { "n": "MS Pipes & Hollow Sections", "t": "IS 1161 / IS 4923", "g": "Round, square, rectangular", "p": "6 m lengths", "u": "MT", "s": "Tube mills", "b": "Gates, railings, roofing frames" },
        { "n": "Binding Wire", "t": "18 / 20 gauge", "g": "Annealed GI / black", "p": "25 kg coil", "u": "Kg", "s": "Wire drawing units", "b": "Tying reinforcement" }
      ] },
      { "id": "aggregates", "img": "1657199926989-04cae721c772", "name": "Sand & Aggregates", "short": "Sand & Aggregates", "color": "#a16207", "blurb": "Washed M-sand, P-sand and graded aggregates from licensed quarries.", "products": [
        { "n": "M-Sand (Manufactured Sand)", "t": "IS 383", "g": "Zone II, washed", "p": "Tipper load", "u": "CFT", "s": "Licensed crushers, Trivandrum / Kollam", "b": "Concrete, masonry" },
        { "n": "P-Sand (Plastering Sand)", "t": "IS 1542", "g": "Fine, washed", "p": "Tipper load", "u": "CFT", "s": "Licensed crushers", "b": "Wall plastering" },
        { "n": "Coarse Aggregate 20 mm", "t": "IS 383", "g": "20 mm graded", "p": "Tipper load", "u": "CFT", "s": "Licensed crushers", "b": "RCC concrete" },
        { "n": "Coarse Aggregate 12 mm / 6 mm", "t": "IS 383", "g": "12 mm, 6 mm chips", "p": "Tipper load", "u": "CFT", "s": "Licensed crushers", "b": "Thin slabs, precast, flooring base" },
        { "n": "GSB / Quarry Dust", "t": "MoRTH 400", "g": "Graded granular", "p": "Tipper load", "u": "CFT", "s": "Licensed crushers", "b": "Sub-base, filling, levelling" }
      ] },
      { "id": "blocks", "img": "1787262738000-a8fd6d5ce0fb", "name": "Blocks, Bricks & Concrete", "short": "Blocks & Concrete", "color": "#e8505b", "blurb": "Walling materials and ready-mix concrete delivered by transit mixer.", "products": [
        { "n": "AAC Blocks", "t": "IS 2185-3", "g": "600x200x100-200 mm", "p": "Pallets", "u": "Cu.m", "s": "AAC plants, South India", "b": "Lightweight walls, high-rise" },
        { "n": "Solid Concrete Blocks", "t": "IS 2185-1", "g": "4, 6, 8 inch", "p": "Loose / pallet", "u": "Piece", "s": "Local block makers", "b": "Load-bearing and partition walls" },
        { "n": "Fly Ash Bricks", "t": "IS 12894", "g": "Class 7.5 / 10", "p": "Loose / pallet", "u": "Piece", "s": "Fly-ash brick units", "b": "Walls, compound walls" },
        { "n": "Interlocking Paver Blocks", "t": "IS 15658", "g": "60 / 80 mm, M30-M40", "p": "Pallets", "u": "Sq.ft", "s": "Paver plants", "b": "Driveways, yards, walkways" },
        { "n": "Ready-Mix Concrete M25", "t": "IS 4926", "g": "M20 to M40 available", "p": "Transit mixer", "u": "Cu.m", "s": "RMC plants, Trivandrum", "b": "Slabs, foundations, columns" }
      ] },
      { "id": "chem", "img": "1674485169641-bcb2bf6f1df9", "name": "Waterproofing & Construction Chemicals", "short": "Waterproofing", "color": "#00b3a4", "blurb": "Admixtures, waterproofing, tile adhesives and putty for durable buildings.", "products": [
        { "n": "Integral Waterproofing Compound", "t": "IS 2645", "g": "Liquid / powder", "p": "1 L to 200 L, bags", "u": "Kg", "s": "Construction chemical makers", "b": "Concrete and plaster waterproofing" },
        { "n": "Concrete Superplasticizer", "t": "IS 9103", "g": "PCE / SNF based", "p": "20 L to 250 L drum", "u": "Kg", "s": "Construction chemical makers", "b": "High-strength, pumpable concrete" },
        { "n": "Cementitious Waterproof Coating", "t": "2-component", "g": "Flexible / rigid", "p": "Kit", "u": "Kg", "s": "Construction chemical makers", "b": "Terraces, bathrooms, water tanks" },
        { "n": "Tile Adhesive", "t": "IS 15477", "g": "Type 1 to Type 4", "p": "20 kg bag", "u": "Bag", "s": "Construction chemical makers", "b": "Floor and wall tiling" },
        { "n": "Wall Putty", "t": "White cement based", "g": "Interior / exterior", "p": "20 / 40 kg bag", "u": "Bag", "s": "Paint & putty makers", "b": "Smooth wall finish before paint" }
      ] },
      { "id": "roof", "img": "1518736346281-76873166a64a", "name": "Roofing, Pipes & Electrical Rough-in", "short": "Roofing & Pipes", "color": "#7b5cff", "blurb": "Roofing sheets and tiles, plumbing pipes and electrical conduits for the build stage.", "products": [
        { "n": "Colour-Coated Roofing Sheets", "t": "IS 14246", "g": "0.40 to 0.50 mm", "p": "Cut to length", "u": "Sq.ft", "s": "Coil coaters, South India", "b": "Roofing, sheds, carports" },
        { "n": "Clay Roofing Tiles (Mangalore pattern)", "t": "IS 654", "g": "Class AA / A", "p": "Loose", "u": "Piece", "s": "Kerala & Karnataka tile works", "b": "Traditional Kerala roofs" },
        { "n": "UPVC Pipes & Fittings", "t": "IS 4985", "g": "Class 2 to 4", "p": "6 m lengths", "u": "Piece", "s": "Pipe manufacturers", "b": "Water supply, drainage" },
        { "n": "CPVC Pipes & Fittings", "t": "IS 15778", "g": "SDR 11 / 13.5", "p": "3 m lengths", "u": "Piece", "s": "Pipe manufacturers", "b": "Hot and cold water lines" },
        { "n": "PVC Electrical Conduits", "t": "IS 9537", "g": "Light / medium / heavy", "p": "3 m lengths", "u": "Piece", "s": "Conduit manufacturers", "b": "Concealed wiring" },
        { "n": "House Wires (FR / FRLS)", "t": "IS 694", "g": "1 to 6 sq.mm", "p": "90 m coil", "u": "Coil", "s": "Cable manufacturers", "b": "Building wiring" }
      ] }
    ]
  },

  "cement": {
    "file": "cement.html",
    "name": "Cement",
    "short": "Cement",
    "color": "#6b7280",
    "icon": "bag",
    "img": "1785282160542-da16558772b8",
    "blurb": "OPC, PPC, PSC, PCC, white and specialty cement, bulk supply, fly ash and GGBS.",
    "title": "Cement Supplier Kerala | OPC 53, PPC, PSC, Bulk Cement, Fly Ash, GGBS | Chemaero",
    "description": "Buy OPC 53, OPC 43, PPC, PSC, PCC, white cement and specialty cement in bags or bulk, plus fly ash, GGBS and clinker, at plant-linked rates delivered across Kerala.",
    "eyebrow": "For builders, dealers, RMC plants & precast units",
    "h1": "Cement by the bag, truck or bulker, at plant-linked rates.",
    "lead": "All common cement types from plants across South India: OPC, PPC, PSC, PCC, white and specialty cement. Bulk cement, fly ash and GGBS for RMC and precast plants, delivered to your site or plant in Kerala.",
    "searchHint": "Search OPC 53, PPC, white cement, fly ash, GGBS...",
    "chips": ["OPC 53 Grade Cement", "PPC Cement", "PSC Cement", "Bulk OPC 53 (Bulker)", "Fly Ash", "GGBS"],
    "ticker": ["OPC 53 Grade Cement", "OPC 43 Grade Cement", "PPC Cement", "PSC Cement", "Portland Composite Cement (PCC)", "White Cement", "Bulk OPC 53 (Bulker)", "Fly Ash", "GGBS", "Cement Clinker"],
    "rfq": { "product": "PPC Cement, 50 kg bags", "detail": "1,200 bags · Delivery: Neyyattinkara", "note": "4 plants quoting" },
    "tiles": [["Plant-linked rates", "We compare offers from several plants and dealers on every order."], ["Bags, jumbo bags or bulk", "50 kg bags for sites, 1 MT jumbo bags or bulkers for RMC and precast plants."], ["Fresh stock", "Cement dispatched close to its manufacture date, with the test certificate on request."]],
    "catEyebrow": "Cement range",
    "catTitle": "Every cement your project needs",
    "stats": [],
    "hubEyebrow": "Where we source",
    "hubTitle": "South India's cement belts",
    "hubSub": "Most of Kerala's cement comes from plants in Tamil Nadu, Andhra Pradesh and Karnataka. We buy from these belts, plus fly ash and GGBS from power and steel plants.",
    "hubs": [
      { "name": "Ariyalur & Dalavoi, Tamil Nadu", "type": "Limestone-rich cement belt", "buys": "OPC, PPC" },
      { "name": "Kurnool & Nandyal, Andhra Pradesh", "type": "One of India's largest cement clusters", "buys": "OPC, PPC, bulk cement" },
      { "name": "Kadapa & Yerraguntla, Andhra Pradesh", "type": "Large integrated plants", "buys": "OPC, PPC, clinker" },
      { "name": "Kalaburagi, Karnataka", "type": "North Karnataka cement belt", "buys": "OPC, PPC" },
      { "name": "Walayar, Palakkad", "type": "Malabar Cements, Kerala's own plant", "buys": "OPC, PPC" },
      { "name": "Grinding units & port terminals, Kerala", "type": "Kochi and coastal units", "buys": "PPC, PSC, bulk cement" },
      { "name": "Thermal power plants, Tamil Nadu", "type": "Mettur, Tuticorin, Neyveli", "buys": "Fly ash" },
      { "name": "Steel plants, Karnataka & Tamil Nadu", "type": "Blast-furnace slag", "buys": "GGBS, PSC" }
    ],
    "whyTitle": "Cement without the dealer-chain markup",
    "whyText": "Cement prices change every few weeks and differ by brand and plant. We track plant prices, compare offers and deliver fresh stock straight to your site or batching plant.",
    "checks": ["Several brands and plants compared per order", "Fresh stock, manufacture date on every bag", "Test certificate on request", "Bag, jumbo-bag and bulker deliveries"],
    "buyers": [["Builders", "Apartments & villas", "BL", "#6b7280"], ["Contractors", "Civil & govt works", "CT", "#f28c28"], ["RMC plants", "Ready-mix concrete", "RM", "#1f6fff"], ["Precast units", "Blocks, pavers, pipes", "PC", "#0c2552"], ["Cement dealers", "Retail counters", "DL", "#2fa84f"], ["Individual homes", "House construction", "IH", "#7b5cff"], ["Infra projects", "Bridges, roads, ports", "IP", "#e8505b"], ["Institutions", "Schools, hospitals", "IS", "#00b3a4"], ["Govt works", "PWD & LSGD", "GW", "#a16207"]],
    "exploreTitle": "Cement types, bulk supply and cementitious materials",
    "bandTitle": "Are you a cement plant, grinding unit or dealer?",
    "bandText": "Supply through Chemaero and reach builders, RMC plants and contractors across Kerala.",
    "labels": { "g": "Type / strength", "p": "Packing", "b": "Best for" },
    "notesHint": "Cement type, brand preference, bags or bulk, site location, delivery date",
    "qtyHint": "e.g. 1,000 bags / 50 MT",
    "waText": "Hello Chemaero, I need cement.",
    "categories": [
      { "id": "grey", "img": "1773394089934-3e29f2a3d6a9", "name": "Grey Cement (by type)", "short": "Grey Cement", "color": "#6b7280", "blurb": "Ordinary Portland and blended cements for every kind of construction.", "products": [
        { "n": "OPC 53 Grade Cement", "t": "IS 269", "g": "53 MPa at 28 days", "p": "50 kg bag", "u": "Bag", "s": "TN / AP / Karnataka plants, Malabar Cements", "b": "RCC slabs, columns, beams, high-strength concrete" },
        { "n": "OPC 43 Grade Cement", "t": "IS 269", "g": "43 MPa at 28 days", "p": "50 kg bag", "u": "Bag", "s": "South India plants", "b": "General masonry, plastering" },
        { "n": "PPC Cement", "t": "IS 1489-1", "g": "Fly-ash based", "p": "50 kg bag", "u": "Bag", "s": "South India plants", "b": "Foundations, plastering, masonry, mass concrete" },
        { "n": "PSC Cement", "t": "IS 455", "g": "Slag based", "p": "50 kg bag", "u": "Bag", "s": "Steel-belt plants", "b": "Coastal and marine works, foundations" },
        { "n": "Portland Composite Cement (PCC)", "t": "IS 16415", "g": "Fly ash + slag blend", "p": "50 kg bag", "u": "Bag", "s": "South India plants", "b": "General construction, durable concrete" },
        { "n": "OPC 53-S (Sleeper Grade)", "t": "IRS T-40", "g": "High early strength", "p": "50 kg bag / bulk", "u": "MT", "s": "Approved plants", "b": "Railway sleepers, precast" }
      ] },
      { "id": "special", "img": "1533628635777-112b2239b1c7", "name": "White & Specialty Cement", "short": "White & Specialty", "color": "#0aa2e8", "blurb": "Cements for finishes, aggressive soils and special structures.", "products": [
        { "n": "White Cement", "t": "IS 8042", "g": "High whiteness", "p": "1 kg to 50 kg bag", "u": "Bag", "s": "National white-cement plants", "b": "Tile grouting, decorative finishes, terrazzo" },
        { "n": "Sulphate Resisting Cement (SRC)", "t": "IS 12330", "g": "Low C3A", "p": "50 kg bag", "u": "Bag", "s": "Selected plants", "b": "Coastal areas, sewage works, sulphate soils" },
        { "n": "Rapid Hardening Cement", "t": "IS 8041", "g": "High early strength", "p": "50 kg bag", "u": "Bag", "s": "Selected plants", "b": "Repairs, early de-shuttering, precast" },
        { "n": "Low Heat Cement", "t": "IS 12600", "g": "Low heat of hydration", "p": "50 kg bag / bulk", "u": "MT", "s": "Selected plants", "b": "Dams, thick rafts, mass concrete" },
        { "n": "Hydrophobic Cement", "t": "IS 8043", "g": "Water repellent", "p": "50 kg bag", "u": "Bag", "s": "Selected plants", "b": "Storage in humid climates, basements" }
      ] },
      { "id": "bulk", "img": "1588494251642-1333faa472e4", "name": "Bulk & Jumbo-Bag Cement", "short": "Bulk Cement", "color": "#1f6fff", "blurb": "Loose cement for RMC, precast and large projects, delivered by bulker.", "products": [
        { "n": "Bulk OPC 53 (Bulker)", "t": "IS 269", "g": "53 grade, loose", "p": "Bulker 20-30 MT", "u": "MT", "s": "Plants and bulk terminals", "b": "RMC plants, batching plants, large sites" },
        { "n": "Bulk PPC (Bulker)", "t": "IS 1489-1", "g": "Loose", "p": "Bulker 20-30 MT", "u": "MT", "s": "Plants and bulk terminals", "b": "RMC plants, mass concrete" },
        { "n": "Bulk PSC / GGBS Blend (Bulker)", "t": "IS 455", "g": "Loose", "p": "Bulker", "u": "MT", "s": "Slag-cement plants", "b": "Marine and infrastructure concrete" },
        { "n": "Cement in Jumbo Bags", "t": "OPC / PPC", "g": "1 MT jumbo bag", "p": "1 MT FIBC", "u": "MT", "s": "Plants", "b": "Precast yards, sites without silos" }
      ] },
      { "id": "scm", "img": "1593095948071-474c5cc2989d", "name": "Fly Ash, GGBS & Cement Raw Materials", "short": "Fly Ash & GGBS", "color": "#a16207", "blurb": "Supplementary materials for RMC, precast and cement grinding units.", "products": [
        { "n": "Fly Ash", "t": "IS 3812", "g": "Class F, dry", "p": "Bulker / jumbo bag", "u": "MT", "s": "Thermal power plants, Tamil Nadu", "b": "RMC, fly ash bricks, PPC grinding" },
        { "n": "GGBS", "t": "IS 16714", "g": "Ground granulated blast-furnace slag", "p": "Bulker / jumbo bag", "u": "MT", "s": "Steel plants, slag grinding units", "b": "RMC, marine concrete, PSC grinding" },
        { "n": "Micro Silica (Silica Fume)", "t": "IS 15388", "g": "Densified, 85%+ SiO2", "p": "25 kg bag / jumbo bag", "u": "MT", "s": "Importers, ferro-alloy plants", "b": "High-performance concrete, repairs" },
        { "n": "Cement Clinker", "t": "OPC clinker", "g": "Grey clinker", "p": "Bulk truck / vessel", "u": "MT", "s": "Integrated cement plants", "b": "Cement grinding units" },
        { "n": "Gypsum (Mineral / Phospho)", "t": "IS 1290", "g": "Set regulator grade", "p": "Bulk truck", "u": "MT", "s": "Fertilizer plants, imports", "b": "Cement grinding, plaster" }
      ] },
      { "id": "mortar", "img": "1533738630286-f1f4a61705f8", "name": "Cement-Based Products", "short": "Mortars & Grouts", "color": "#00b3a4", "blurb": "Ready-to-use mixes that save time and wastage on site.", "products": [
        { "n": "Ready Plaster (Dry-Mix Mortar)", "t": "Cement + graded sand", "g": "Internal / external", "p": "40 kg bag", "u": "Bag", "s": "Dry-mix plants", "b": "Wall plastering without site mixing" },
        { "n": "Block Jointing Mortar", "t": "Polymer modified", "g": "Thin-bed 3 mm", "p": "40 kg bag", "u": "Bag", "s": "Dry-mix plants", "b": "AAC and concrete block laying" },
        { "n": "Non-Shrink Cementitious Grout", "t": "Free-flow", "g": "Medium / high strength", "p": "25 kg bag", "u": "Bag", "s": "Construction chemical makers", "b": "Machine bases, bolt pockets, repairs" },
        { "n": "Ready-Mix Concrete M30", "t": "IS 4926", "g": "M20 to M40 on order", "p": "Transit mixer", "u": "Cu.m", "s": "RMC plants, Trivandrum", "b": "Slabs, columns, foundations" }
      ] }
    ]
  },

  "interiors": {
    "file": "interiors.html",
    "name": "Interior Materials",
    "short": "Interiors",
    "color": "#7b5cff",
    "icon": "sofa",
    "img": "1724582586529-62622e50c0b3",
    "blurb": "Plywood, laminates, tiles, granite, paints, hardware and false ceiling.",
    "title": "Interior Materials Supplier | Plywood, Laminates, Tiles, Paint | Chemaero",
    "description": "Buy plywood, MDF, laminates, vitrified tiles, granite, paints, hardware, glass and false-ceiling materials for homes, offices and interior projects in Kerala.",
    "eyebrow": "For interior designers, carpenters & home owners",
    "h1": "Everything that goes inside a building, in one order.",
    "lead": "Plywood from Perumbavoor, tiles from Morbi, granite, paints, hardware and false ceiling. Bulk rates for interior projects, delivered to your site.",
    "searchHint": "Search plywood, laminates, tiles, granite...",
    "chips": ["BWP Marine Plywood", "Decorative Laminates", "Vitrified Floor Tiles", "Granite Slabs", "Interior Emulsion Paint", "Gypsum Board"],
    "ticker": ["BWP Marine Plywood", "MR Commercial Plywood", "MDF Board", "Decorative Laminates", "Vitrified Floor Tiles", "Granite Slabs", "Interior Emulsion Paint", "Gypsum Board", "Toughened Glass"],
    "rfq": { "product": "BWP Plywood 18 mm", "detail": "120 sheets · Delivery: Kowdiar", "note": "3 factories quoting" },
    "tiles": [["Project pricing", "Factory and distributor rates for full-home and office interior projects."], ["Matched materials", "Plywood, laminate, edge band and hardware that fit together, ordered once."], ["Site delivery", "Sheets and tiles delivered to the floor, with breakage replacement."]],
    "catEyebrow": "Interior raw materials",
    "catTitle": "Boards, surfaces, finishes and fittings",
    "stats": [[34, "interior products"], [6, "material categories"], [8, "sourcing hubs"], [24, "hour quote turnaround"]],
    "hubEyebrow": "Where we source",
    "hubTitle": "From India's interior manufacturing hubs",
    "hubSub": "Kerala's own Perumbavoor plywood cluster is next door. Tiles, granite and sanitaryware come from the hubs that make most of India's supply.",
    "hubs": [
      { "name": "Perumbavoor, Ernakulam", "type": "Kerala's plywood and veneer cluster", "buys": "Plywood, block board, veneers" },
      { "name": "Morbi, Gujarat", "type": "India's vitrified tile capital", "buys": "Floor and wall tiles" },
      { "name": "Thangadh & Morbi, Gujarat", "type": "Sanitaryware cluster", "buys": "WCs, wash basins" },
      { "name": "Krishnagiri & South India quarries", "type": "Granite processing", "buys": "Granite slabs" },
      { "name": "Kishangarh, Rajasthan", "type": "Marble market", "buys": "Marble, stone" },
      { "name": "Yamunanagar, Haryana", "type": "Plywood & board hub", "buys": "Plywood, MDF, particle board" },
      { "name": "Paint plants, South India", "type": "National paint brands", "buys": "Emulsions, primers, enamels" },
      { "name": "Aligarh & Rajkot", "type": "Hardware clusters", "buys": "Hinges, handles, locks" }
    ],
    "whyTitle": "Fewer shop visits, better rates",
    "whyText": "Interior projects stall when ten small shops each deliver late. We consolidate your bill of materials, get bulk rates from factories and distributors, and deliver in one schedule.",
    "checks": ["Genuine ISI-marked boards and tiles", "Exact sheet and box counts from your drawings", "One invoice for boards, tiles, paint and hardware", "Breakage and short-supply replaced fast"],
    "buyers": [["Interior designers", "Homes & offices", "ID", "#7b5cff"], ["Carpenters", "Modular furniture", "CP", "#a16207"], ["Builders", "Finishing stage", "BL", "#f28c28"], ["Home owners", "Renovation", "HO", "#1f6fff"], ["Offices", "Fit-outs", "OF", "#0c2552"], ["Hotels & resorts", "Rooms & lobbies", "HR", "#e8505b"], ["Retail shops", "Showroom fit-outs", "RS", "#00b3a4"], ["Hospitals", "Clean-room finishes", "HP", "#2fa84f"], ["Furniture units", "Factory supply", "FU", "#0aa2e8"]],
    "exploreTitle": "Boards, tiles, paints, hardware and more",
    "bandTitle": "Are you a plywood factory, tile maker or distributor?",
    "bandText": "Supply through Chemaero and reach interior projects across Kerala.",
    "labels": { "g": "Specification", "p": "Size / packing", "b": "Used for" },
    "notesHint": "Brand, thickness, colour / design code, site location",
    "qtyHint": "e.g. 80 sheets / 2,000 sq.ft",
    "waText": "Hello Chemaero, I need interior materials for a project.",
    "categories": [
      { "id": "boards", "img": "1700973408133-b45276ec8feb", "name": "Plywood & Boards", "short": "Plywood & Boards", "color": "#a16207", "blurb": "Plywood, block board, MDF and particle board for furniture and modular work.", "products": [
        { "n": "BWP Marine Plywood", "t": "IS 710", "g": "6 to 25 mm", "p": "8x4 ft sheets", "u": "Sq.ft", "s": "Perumbavoor, Yamunanagar", "b": "Kitchens, bathrooms, wet areas" },
        { "n": "MR Commercial Plywood", "t": "IS 303", "g": "6 to 19 mm", "p": "8x4 ft sheets", "u": "Sq.ft", "s": "Perumbavoor", "b": "Wardrobes, dry furniture" },
        { "n": "Block Board", "t": "IS 1659", "g": "19 / 25 mm", "p": "8x4 ft sheets", "u": "Sq.ft", "s": "Perumbavoor", "b": "Doors, long shelves" },
        { "n": "MDF Board", "t": "IS 12406", "g": "2.5 to 25 mm", "p": "8x4 ft sheets", "u": "Sheet", "s": "Board plants", "b": "CNC work, panels, furniture" },
        { "n": "Pre-laminated Particle Board", "t": "IS 3087", "g": "18 mm", "p": "8x4 ft sheets", "u": "Sheet", "s": "Board plants", "b": "Office and budget furniture" },
        { "n": "HDHMR Board", "t": "High-density, moisture resistant", "g": "6 to 25 mm", "p": "8x4 ft sheets", "u": "Sheet", "s": "Board plants", "b": "Modular kitchens, shutters" }
      ] },
      { "id": "surfaces", "img": "1762978902169-e5789f7b56b8", "name": "Laminates, Veneers & Panels", "short": "Laminates & Panels", "color": "#7b5cff", "blurb": "Decorative surfaces and wall panels to finish your boards and walls.", "products": [
        { "n": "Decorative Laminates", "t": "IS 2046", "g": "0.8 / 1.0 mm", "p": "8x4 ft sheets", "u": "Sheet", "s": "Laminate makers", "b": "Furniture surfaces" },
        { "n": "Natural Wood Veneer", "t": "Teak, oak, walnut", "g": "0.5 mm on base", "p": "8x4 ft sheets", "u": "Sheet", "s": "Veneer units, Perumbavoor", "b": "Premium furniture, panelling" },
        { "n": "PVC Edge Banding", "t": "Matched to laminate", "g": "0.8 / 2 mm", "p": "Rolls", "u": "Metre", "s": "Edge band makers", "b": "Board edge finishing" },
        { "n": "WPC / PVC Wall Panels", "t": "Fluted / flat", "g": "8 to 12 mm", "p": "Panels", "u": "Sq.ft", "s": "Panel manufacturers", "b": "Feature walls, wet areas" },
        { "n": "Acrylic Sheets (high gloss)", "t": "Solid colours", "g": "1 to 1.5 mm", "p": "8x4 ft sheets", "u": "Sheet", "s": "Sheet makers", "b": "Kitchen shutters" }
      ] },
      { "id": "floor", "img": "1706629503571-c165023a7792", "name": "Tiles, Granite & Flooring", "short": "Tiles & Flooring", "color": "#0c2552", "blurb": "Floor and wall tiles, natural stone and modern flooring.", "products": [
        { "n": "Vitrified Floor Tiles", "t": "IS 15622", "g": "600x600, 800x800, 600x1200 mm", "p": "Box", "u": "Sq.ft", "s": "Morbi, Gujarat", "b": "Living and commercial floors" },
        { "n": "Ceramic Wall Tiles", "t": "IS 15622", "g": "300x450, 300x600 mm", "p": "Box", "u": "Sq.ft", "s": "Morbi, Gujarat", "b": "Kitchens, bathrooms" },
        { "n": "Granite Slabs", "t": "Polished / flamed", "g": "16 to 20 mm", "p": "Slabs", "u": "Sq.ft", "s": "Krishnagiri, Andhra quarries", "b": "Kitchen tops, floors, steps" },
        { "n": "Marble", "t": "Indian & imported", "g": "16 to 18 mm", "p": "Slabs", "u": "Sq.ft", "s": "Kishangarh, Rajasthan", "b": "Premium flooring" },
        { "n": "SPC / Vinyl Flooring", "t": "Click-lock planks", "g": "4 to 6 mm", "p": "Box", "u": "Sq.ft", "s": "Importers, Indian makers", "b": "Offices, bedrooms, quick fit-outs" }
      ] },
      { "id": "paint", "img": "1542238060-646c7ed65622", "name": "Paints & Finishes", "short": "Paints", "color": "#e8505b", "blurb": "Interior and exterior paints, primers, putty and wood finishes.", "products": [
        { "n": "Interior Emulsion Paint", "t": "IS 15489", "g": "Economy to luxury", "p": "1 L to 20 L", "u": "Litre", "s": "National paint brands", "b": "Interior walls and ceilings" },
        { "n": "Exterior Emulsion Paint", "t": "Weather-proof", "g": "Standard / premium", "p": "1 L to 20 L", "u": "Litre", "s": "National paint brands", "b": "Exterior walls" },
        { "n": "Wall Primer", "t": "Water / solvent based", "g": "Interior / exterior", "p": "1 L to 20 L", "u": "Litre", "s": "National paint brands", "b": "Base coat before paint" },
        { "n": "Synthetic Enamel", "t": "IS 2932", "g": "Gloss / satin", "p": "1 L to 20 L", "u": "Litre", "s": "National paint brands", "b": "Doors, grills, metal" },
        { "n": "PU / Melamine Wood Finish", "t": "2-component", "g": "Matt / gloss", "p": "1 L to 20 L kits", "u": "Litre", "s": "Wood-finish makers", "b": "Furniture and wood polish" }
      ] },
      { "id": "ceiling", "img": "1637665637343-d497d345ed2f", "name": "Glass, Aluminium & False Ceiling", "short": "Glass & Ceiling", "color": "#0aa2e8", "blurb": "Glass, aluminium sections and gypsum ceiling systems.", "products": [
        { "n": "Toughened Glass", "t": "IS 2553", "g": "5 to 12 mm", "p": "Cut to size", "u": "Sq.ft", "s": "Glass processors", "b": "Partitions, shower cubicles, railings" },
        { "n": "Clear Float Glass", "t": "IS 2835", "g": "4 to 12 mm", "p": "Sheets", "u": "Sq.ft", "s": "Float glass makers", "b": "Windows, cabinets" },
        { "n": "Aluminium Window & Partition Sections", "t": "IS 733", "g": "Powder-coated / anodised", "p": "12 ft lengths", "u": "Kg", "s": "Extruders, South India", "b": "Windows, partitions" },
        { "n": "Gypsum Board", "t": "IS 2095", "g": "9.5 / 12.5 mm", "p": "6x4 ft boards", "u": "Board", "s": "Gypsum board makers", "b": "False ceilings, dry walls" },
        { "n": "GI Ceiling Channels & Sections", "t": "Galvanised steel", "g": "Ceiling / perimeter / intermediate", "p": "Bundles", "u": "Piece", "s": "Channel makers", "b": "False ceiling framing" }
      ] },
      { "id": "fittings", "img": "1595428774862-a79ab68dbabb", "name": "Hardware, Sanitary & Lighting", "short": "Hardware & Fittings", "color": "#2fa84f", "blurb": "Furniture hardware, sanitaryware, bath fittings and lighting.", "products": [
        { "n": "Soft-Close Hinges", "t": "Auto / soft close", "g": "0, 8, 16 mm crank", "p": "Pairs / box", "u": "Piece", "s": "Hardware makers", "b": "Cabinet shutters" },
        { "n": "Telescopic Drawer Channels", "t": "Ball-bearing / soft close", "g": "12 to 24 inch", "p": "Pairs", "u": "Pair", "s": "Hardware makers", "b": "Drawers" },
        { "n": "Sanitaryware (WC, Wash Basin)", "t": "IS 2556", "g": "Floor / wall mounted", "p": "Carton", "u": "Piece", "s": "Morbi / Thangadh", "b": "Bathrooms" },
        { "n": "CP Bath Fittings", "t": "Brass / stainless", "g": "Taps, mixers, showers", "p": "Carton", "u": "Piece", "s": "Fitting makers", "b": "Bathrooms, kitchens" },
        { "n": "LED Panel & Downlights", "t": "BIS registered", "g": "6 to 24 W", "p": "Carton", "u": "Piece", "s": "Lighting makers", "b": "False-ceiling lighting" },
        { "n": "Modular Switches & Sockets", "t": "IS 3854", "g": "6 A / 16 A", "p": "Box", "u": "Piece", "s": "Electrical brands", "b": "All rooms" }
      ] }
    ]
  },

  "manufacturing": {
    "file": "manufacturing.html",
    "name": "Manufacturing Materials",
    "short": "Manufacturing",
    "color": "#0c2552",
    "icon": "gear",
    "img": "1496247749665-49cf5b1022e9",
    "blurb": "Steel coils, aluminium, copper, natural rubber, packaging and consumables.",
    "title": "Raw Materials for Manufacturing | Steel, Aluminium, Copper, Rubber | Chemaero",
    "description": "Buy HR and CR coils, stainless steel, aluminium ingots, copper, zinc, natural rubber, packaging and industrial consumables for manufacturing units, at today's rates.",
    "eyebrow": "For factories, fabricators & MSMEs",
    "h1": "Metals and raw materials that keep your line running.",
    "lead": "Steel coils and plates, aluminium, copper, zinc, natural rubber, packaging and shop-floor consumables. Mill-linked prices and scheduled supply for manufacturers.",
    "searchHint": "Search HR coil, aluminium ingot, copper, rubber...",
    "chips": ["HR Coil / Sheet", "Aluminium Ingot (IE07 99.70%)", "Copper Cathode", "Stainless Steel 304 Sheet", "Natural Rubber RSS-4", "Corrugated Boxes"],
    "ticker": ["Aluminium Ingot (IE07 99.70%)", "HR Coil / Sheet", "CR Coil / Sheet", "GP / GI Coil", "Stainless Steel 304 Sheet", "Copper Cathode", "Zinc Ingot (SHG)", "Natural Rubber RSS-4", "Brass Rods"],
    "rfq": { "product": "HR Coil 3 mm, IS 2062", "detail": "40 MT · Delivery: Coimbatore", "note": "3 service centres quoting" },
    "tiles": [["Mill-linked pricing", "Prices tracked against producer price lists and LME / MCX moves."], ["Cut to your size", "Coils slit and sheets cut at service centres, ready for your press."], ["Working capital", "Credit terms for regular buyers, so cash isn't stuck in inventory."]],
    "catEyebrow": "Manufacturing raw materials",
    "catTitle": "Metals, rubber, packaging and consumables",
    "stats": [[30, "manufacturing products"], [5, "material categories"], [8, "sourcing hubs"], [24, "hour quote turnaround"]],
    "hubEyebrow": "Where we source",
    "hubTitle": "Producers and service centres across India",
    "hubSub": "We buy from primary producers and authorised service centres, with mill test certificates on every lot.",
    "hubs": [
      { "name": "Steel plants, Karnataka & Odisha", "type": "Primary integrated steel", "buys": "HR, CR, GP coils and plates" },
      { "name": "Chennai & Coimbatore service centres", "type": "Slitting and cut-to-length", "buys": "Cut sheets, slit coils" },
      { "name": "Aluminium smelters, Odisha & Chhattisgarh", "type": "Primary aluminium", "buys": "Ingots, billets, wire rod" },
      { "name": "Copper refineries, Gujarat & Tamil Nadu", "type": "Primary copper", "buys": "Cathodes, wire rod" },
      { "name": "Zinc smelters, Rajasthan", "type": "Primary zinc", "buys": "SHG zinc ingots" },
      { "name": "Jamnagar, Gujarat", "type": "Brass parts cluster", "buys": "Brass rods, sections" },
      { "name": "Kottayam & Central Kerala", "type": "India's natural rubber belt", "buys": "RSS sheets, ISNR, latex" },
      { "name": "Packaging units, South India", "type": "Corrugation, woven sacks, films", "buys": "Boxes, sacks, stretch film" }
    ],
    "whyTitle": "Raw-material security for small and mid-size factories",
    "whyText": "MSMEs pay more because they buy small and buy late. We pool demand, buy from producers and service centres, and deliver on a schedule, so you get better rates without holding stock.",
    "checks": ["Mill test certificate with every metal lot", "Rates linked to producer price lists and LME / MCX", "Cut-to-size and slitting arranged", "Monthly supply contracts available"],
    "buyers": [["Fabricators", "Structures & sheds", "FB", "#0c2552"], ["Auto components", "Pressing & machining", "AC", "#1f6fff"], ["Electrical", "Cables & panels", "EL", "#f28c28"], ["Pumps & motors", "Coimbatore belt", "PM", "#00b3a4"], ["Rubber goods", "Footwear, mats, tyres", "RB", "#2fa84f"], ["Appliances", "Consumer durables", "AP", "#7b5cff"], ["Furniture", "Steel furniture", "FN", "#a16207"], ["Packaging users", "Food & FMCG", "PK", "#e8505b"], ["Foundries", "Castings", "FD", "#0aa2e8"]],
    "exploreTitle": "Steel, non-ferrous metals, rubber and packaging",
    "bandTitle": "Are you a mill, service centre or rubber dealer?",
    "bandText": "Supply through Chemaero and reach manufacturers across South India.",
    "labels": { "g": "Grade / size", "p": "Form / packing", "b": "Used for" },
    "notesHint": "Grade, thickness x width, cut length, test certificate needed",
    "qtyHint": "e.g. 25 MT / month",
    "waText": "Hello Chemaero, I need raw materials for manufacturing.",
    "categories": [
      { "id": "steel", "img": "1697698532634-ea59b636ccea", "name": "Steel Coils, Sheets & Plates", "short": "Steel", "color": "#1f6fff", "blurb": "Flat steel from primary producers, cut to your size.", "products": [
        { "n": "HR Coil / Sheet", "t": "IS 2062", "g": "1.6 to 25 mm, E250/E350", "p": "Coil / cut sheet", "u": "MT", "s": "Primary steel plants, service centres", "b": "Fabrication, structures, pipes" },
        { "n": "CR Coil / Sheet", "t": "IS 513", "g": "0.4 to 3 mm, CR1-CR4", "p": "Coil / cut sheet", "u": "MT", "s": "Primary steel plants", "b": "Pressing, panels, furniture" },
        { "n": "GP / GI Coil", "t": "IS 277", "g": "0.3 to 2 mm, 120-275 GSM", "p": "Coil / sheet", "u": "MT", "s": "Primary steel plants", "b": "Ducting, panels, roofing" },
        { "n": "MS Plates", "t": "IS 2062", "g": "5 to 100 mm", "p": "Plates", "u": "MT", "s": "Primary steel plants", "b": "Heavy fabrication, machine bases" },
        { "n": "Stainless Steel 304 Sheet", "t": "ASTM A240 / IS 6911", "g": "0.5 to 6 mm, 2B / BA / No.4", "p": "Coil / sheet", "u": "Kg", "s": "SS producers, service centres", "b": "Food equipment, kitchens, pharma" },
        { "n": "Stainless Steel 316 Sheet", "t": "ASTM A240", "g": "0.5 to 6 mm", "p": "Sheet", "u": "Kg", "s": "SS producers", "b": "Marine, chemical equipment" },
        { "n": "MS ERW Pipes & Tubes", "t": "IS 1239 / IS 3589", "g": "15 to 300 NB", "p": "6 m lengths", "u": "MT", "s": "Tube mills", "b": "Plumbing, structures, fencing" }
      ] },
      { "id": "nonferrous", "img": "1761507320645-b11a00bfcc34", "name": "Aluminium, Copper, Zinc & Brass", "short": "Non-ferrous", "color": "#f28c28", "blurb": "Primary non-ferrous metals, priced against LME / MCX.", "products": [
        { "n": "Aluminium Ingot (IE07 99.70%)", "t": "IE07 / P1020", "g": "99.70% min", "p": "Bundles", "u": "Kg", "s": "Primary aluminium smelters", "b": "Die casting, alloys, foundries" },
        { "n": "Aluminium Sheets & Coils", "t": "IS 737", "g": "1050, 1100, 3003, 5052", "p": "Coil / sheet", "u": "Kg", "s": "Rolling mills", "b": "Panels, utensils, fabrication" },
        { "n": "Aluminium Extrusions", "t": "IS 733", "g": "6063 / 6061", "p": "Lengths", "u": "Kg", "s": "Extruders", "b": "Frames, heat sinks, profiles" },
        { "n": "Copper Cathode", "t": "LME Grade A", "g": "99.99%", "p": "Bundles", "u": "Kg", "s": "Copper refineries", "b": "Wire rod, alloys" },
        { "n": "Copper Wire Rod (8 mm)", "t": "ETP grade", "g": "8 mm", "p": "Coils", "u": "Kg", "s": "Copper refineries", "b": "Cables, winding wires" },
        { "n": "Zinc Ingot (SHG)", "t": "IS 209", "g": "99.995%", "p": "Bundles", "u": "Kg", "s": "Zinc smelters", "b": "Galvanising, die casting" },
        { "n": "Brass Rods", "t": "IS 319", "g": "6 to 100 mm", "p": "Lengths", "u": "Kg", "s": "Jamnagar brass units", "b": "Fittings, fasteners, valves" }
      ] },
      { "id": "rubber", "img": "1679321750826-34c10afa2b7d", "name": "Rubber & Polymers", "short": "Rubber", "color": "#2fa84f", "blurb": "Natural rubber from Kerala and synthetic rubber for rubber-goods makers.", "products": [
        { "n": "Natural Rubber RSS-4", "t": "Rubber Board grade", "g": "Ribbed smoked sheet", "p": "Bales / sheets", "u": "Kg", "s": "Kottayam & Central Kerala dealers", "b": "Tyres, rubber goods, footwear" },
        { "n": "ISNR-20 Block Rubber", "t": "Indian Standard Natural Rubber", "g": "ISNR 20", "p": "33.3 kg bales", "u": "Kg", "s": "Kerala block rubber factories", "b": "Tyres, belting" },
        { "n": "Centrifuged Latex (60% DRC)", "t": "60% DRC", "g": "HA / LA", "p": "Drums", "u": "Kg", "s": "Kerala latex centrifuging units", "b": "Gloves, foam, adhesives" },
        { "n": "SBR 1502 (Synthetic Rubber)", "t": "SBR 1502", "g": "Emulsion SBR", "p": "35 kg bales", "u": "Kg", "s": "Synthetic rubber producers, imports", "b": "Tyres, footwear, belts" },
        { "n": "Colour & Additive Masterbatch", "t": "PE / PP carrier", "g": "Custom shades", "p": "25 kg bag", "u": "Kg", "s": "Masterbatch makers", "b": "Plastic moulding, film" }
      ] },
      { "id": "packaging", "img": "1587293852726-70cdb56c2866", "name": "Industrial Packaging", "short": "Packaging", "color": "#e8505b", "blurb": "Boxes, sacks, films and tapes for dispatch.", "products": [
        { "n": "Corrugated Boxes", "t": "3 / 5 / 7 ply", "g": "Printed / plain", "p": "Bundles", "u": "Piece", "s": "Corrugation units", "b": "Product dispatch" },
        { "n": "HDPE / PP Woven Sacks", "t": "Laminated / unlaminated", "g": "25 / 50 kg", "p": "Bales", "u": "Piece", "s": "Woven sack units", "b": "Cement, fertilizer, grain, chemicals" },
        { "n": "Stretch Wrap Film", "t": "LLDPE", "g": "20 to 25 micron", "p": "Rolls", "u": "Kg", "s": "Film makers", "b": "Pallet wrapping" },
        { "n": "BOPP Packing Tape", "t": "Transparent / printed", "g": "48 / 72 mm", "p": "Cartons", "u": "Roll", "s": "Tape makers", "b": "Carton sealing" },
        { "n": "Kraft Paper Rolls", "t": "80 to 200 GSM", "g": "Natural / bleached", "p": "Reels", "u": "Kg", "s": "Paper mills", "b": "Wrapping, corrugation" }
      ] },
      { "id": "consumables", "img": "1504328345606-18bbc8c9d7d1", "name": "Industrial Consumables", "short": "Consumables", "color": "#0aa2e8", "blurb": "Welding, gases, lubricants and abrasives for the shop floor.", "products": [
        { "n": "Welding Electrodes (E6013 / E7018)", "t": "IS 814", "g": "2.5 to 4 mm", "p": "Packets / cartons", "u": "Kg", "s": "Electrode makers", "b": "Fabrication, repair" },
        { "n": "MIG Welding Wire (ER70S-6)", "t": "AWS A5.18", "g": "0.8 to 1.2 mm", "p": "15 kg spool", "u": "Kg", "s": "Wire makers", "b": "MIG welding" },
        { "n": "Industrial Oxygen Cylinders", "t": "IS 309", "g": "99.5%", "p": "7 cu.m cylinder", "u": "Cylinder", "s": "Gas plants and refillers", "b": "Cutting, welding" },
        { "n": "Industrial Lubricants & Hydraulic Oil", "t": "ISO VG 32 / 46 / 68", "g": "Hydraulic, gear, cutting oils", "p": "20 L / 210 L", "u": "Litre", "s": "Lubricant brands", "b": "Machines, hydraulics" },
        { "n": "Abrasive Cutting & Grinding Wheels", "t": "Depressed centre / flat", "g": "4 to 14 inch", "p": "Boxes", "u": "Piece", "s": "Abrasive makers", "b": "Cutting, grinding" },
        { "n": "Fasteners (Bolts, Nuts, Screws)", "t": "IS 1367", "g": "Grade 4.6 / 8.8, M6 to M30", "p": "Boxes / kg", "u": "Kg", "s": "Fastener makers", "b": "Assembly, structures" }
      ] }
    ]
  },

  "autoparts": {
    "file": "auto-parts.html",
    "name": "Car Spare Parts",
    "short": "Auto Parts",
    "color": "#e8505b",
    "icon": "car",
    "img": "1771340012319-0b4fca008b54",
    "blurb": "Filters, brakes, oils, batteries, clutch, suspension and tyres.",
    "title": "Car Spare Parts Wholesale | Filters, Brakes, Oils, Batteries | Chemaero",
    "description": "Wholesale car spare parts for garages, workshops, fleet and taxi operators in Kerala: filters, brake pads, engine oil, batteries, clutch kits, suspension and tyres.",
    "eyebrow": "For garages, workshops, fleets & spare-parts shops",
    "h1": "Car spare parts at wholesale rates, delivered to your workshop.",
    "lead": "Service parts, brakes, oils, batteries, clutch, suspension and tyres for popular cars and SUVs. Tell us the vehicle and part, and we source genuine and quality aftermarket parts at bulk rates.",
    "searchHint": "Search brake pads, oil filter, engine oil, battery...",
    "chips": ["Engine Oil 5W-30 (Synthetic)", "Oil Filter", "Front Brake Pads", "Car Battery (35-65 Ah)", "Clutch Kit (3-piece)", "Shock Absorbers"],
    "ticker": ["Engine Oil 5W-30 (Synthetic)", "Engine Oil 15W-40 (Diesel)", "Oil Filter", "Air Filter", "Front Brake Pads", "Car Battery (35-65 Ah)", "Clutch Kit (3-piece)", "Coolant (Ready to Use)"],
    "rfq": { "product": "Front Brake Pads, hatchbacks", "detail": "60 sets · Delivery: Pappanamcode", "note": "3 distributors quoting" },
    "tiles": [["Right part, first time", "Share vehicle model, year or part number. We confirm fitment before dispatch."], ["Genuine & quality aftermarket", "Parts bought from authorised distributors, with invoices and warranty where offered."], ["Workshop credit", "Running credit for regular garages and fleet operators."]],
    "catEyebrow": "Car spare parts",
    "catTitle": "Service, repair and wear parts",
    "stats": [[35, "part categories listed"], [6, "part groups"], [7, "sourcing hubs"], [24, "hour quote turnaround"]],
    "steps": [["Share the vehicle", "Send make, model, year, fuel type and the part, or a photo of the old part."], ["Fitment check", "We match the part number and confirm fitment."], ["Quote", "You get prices for genuine and aftermarket options."], ["Pay", "Pay by UPI, bank transfer or agreed credit terms."], ["Delivered", "Parts delivered to your workshop with a GST invoice."]],
    "hubEyebrow": "Where we source",
    "hubTitle": "From India's auto-parts manufacturing belts",
    "hubSub": "India makes most of its spare parts in a few clusters. We buy through authorised distributors and wholesale markets there.",
    "hubs": [
      { "name": "Chennai, Tamil Nadu", "type": "Auto-component manufacturing hub", "buys": "Brakes, clutches, electricals" },
      { "name": "Kashmere Gate, Delhi", "type": "India's largest spare-parts market", "buys": "All aftermarket parts" },
      { "name": "Pune & Chakan, Maharashtra", "type": "OEM and component plants", "buys": "Engine and suspension parts" },
      { "name": "Gurugram & Manesar, Haryana", "type": "Passenger car component belt", "buys": "Filters, electricals, body parts" },
      { "name": "Bengaluru & Hosur", "type": "Component manufacturers", "buys": "Bearings, belts, electricals" },
      { "name": "Coimbatore, Tamil Nadu", "type": "Pumps and auto-component cluster", "buys": "Pumps, castings" },
      { "name": "Kochi distributors", "type": "Kerala regional stockists", "buys": "Fast-moving service parts" }
    ],
    "whyTitle": "Fewer trips to the parts market",
    "whyText": "Workshops lose hours sending mechanics to collect parts. We stock-check with distributors, confirm fitment and deliver, so your bays keep working.",
    "checks": ["Fitment confirmed by part number", "Genuine and aftermarket options, clearly labelled", "GST invoice with every order", "Credit for regular workshops and fleets"],
    "buyers": [["Garages", "Independent workshops", "GR", "#e8505b"], ["Multi-brand service", "Car service chains", "MB", "#1f6fff"], ["Taxi operators", "Fleet maintenance", "TX", "#f28c28"], ["Fleet owners", "Company vehicles", "FL", "#0c2552"], ["Spare-parts shops", "Retail resale", "SP", "#7b5cff"], ["Driving schools", "Training fleets", "DS", "#00b3a4"], ["Rental cars", "Self-drive fleets", "RC", "#2fa84f"], ["Body shops", "Accident repair", "BS", "#a16207"], ["Used-car dealers", "Refurbishment", "UC", "#0aa2e8"]],
    "exploreTitle": "Service parts, brakes, oils and more",
    "bandTitle": "Are you a parts distributor or manufacturer?",
    "bandText": "Supply through Chemaero and reach workshops and fleets across Kerala.",
    "labels": { "g": "Fits / spec", "p": "Pack", "b": "Used for" },
    "notesHint": "Vehicle make, model, year, fuel type, part number (or send a photo on WhatsApp)",
    "qtyHint": "e.g. 20 sets",
    "waText": "Hello Chemaero, I need car spare parts.",
    "categories": [
      { "id": "service", "img": "1527383418406-f85a3b146499", "name": "Filters & Service Parts", "short": "Service Parts", "color": "#1f6fff", "blurb": "Everything for a periodic service.", "products": [
        { "n": "Oil Filter", "t": "Spin-on / cartridge", "g": "Most cars and SUVs", "p": "Single / carton", "u": "Piece", "s": "Authorised distributors", "b": "Every oil change" },
        { "n": "Air Filter", "t": "Panel / round", "g": "Most cars and SUVs", "p": "Single / carton", "u": "Piece", "s": "Authorised distributors", "b": "Engine air intake" },
        { "n": "Fuel Filter (Diesel / Petrol)", "t": "Inline / cartridge", "g": "Most cars and SUVs", "p": "Single / carton", "u": "Piece", "s": "Authorised distributors", "b": "Fuel system service" },
        { "n": "Cabin AC Filter", "t": "Standard / carbon", "g": "Most cars and SUVs", "p": "Single / carton", "u": "Piece", "s": "Authorised distributors", "b": "AC air quality" },
        { "n": "Spark Plugs", "t": "Copper / iridium", "g": "Petrol cars", "p": "Single / set of 4", "u": "Piece", "s": "Authorised distributors", "b": "Ignition" },
        { "n": "Timing Belt Kit", "t": "Belt + tensioner", "g": "Model specific", "p": "Kit", "u": "Kit", "s": "Authorised distributors", "b": "Engine timing service" }
      ] },
      { "id": "brakes", "img": "1696494561430-de087dd0bd69", "name": "Brakes & Clutch", "short": "Brakes & Clutch", "color": "#e8505b", "blurb": "Brake and clutch wear parts for cars and light commercial vehicles.", "products": [
        { "n": "Front Brake Pads", "t": "Semi-metallic / ceramic", "g": "Model specific", "p": "Set (4 pads)", "u": "Set", "s": "Authorised distributors", "b": "Disc brakes" },
        { "n": "Rear Brake Shoes", "t": "Drum brake", "g": "Model specific", "p": "Set", "u": "Set", "s": "Authorised distributors", "b": "Drum brakes" },
        { "n": "Brake Discs / Rotors", "t": "Solid / ventilated", "g": "Model specific", "p": "Pair", "u": "Pair", "s": "Authorised distributors", "b": "Disc replacement" },
        { "n": "Brake Fluid DOT 4", "t": "DOT 4", "g": "Synthetic", "p": "500 ml / 1 L", "u": "Litre", "s": "Lubricant brands", "b": "Brake hydraulics" },
        { "n": "Clutch Kit (3-piece)", "t": "Plate + cover + bearing", "g": "Model specific", "p": "Kit", "u": "Kit", "s": "Authorised distributors", "b": "Clutch replacement" }
      ] },
      { "id": "oils", "img": "1487754180451-c456f719a1fc", "name": "Engine Oils & Fluids", "short": "Oils & Fluids", "color": "#f28c28", "blurb": "Engine oils, gear oils and coolants in workshop packs.", "products": [
        { "n": "Engine Oil 5W-30 (Synthetic)", "t": "API SN / SP", "g": "Petrol & diesel cars", "p": "1 L / 3.5 L / 20 L / 210 L", "u": "Litre", "s": "Lubricant brands' distributors", "b": "Modern petrol & diesel engines" },
        { "n": "Engine Oil 15W-40 (Diesel)", "t": "API CI-4 / CK-4", "g": "Diesel cars, LCVs", "p": "1 L / 7.5 L / 20 L / 210 L", "u": "Litre", "s": "Lubricant brands' distributors", "b": "Diesel engines" },
        { "n": "Engine Oil 10W-40 (Semi-synthetic)", "t": "API SN", "g": "Petrol cars", "p": "1 L / 3.5 L / 20 L", "u": "Litre", "s": "Lubricant brands' distributors", "b": "Older petrol engines" },
        { "n": "Gear Oil 75W-90", "t": "API GL-4 / GL-5", "g": "Manual gearboxes", "p": "1 L / 20 L", "u": "Litre", "s": "Lubricant brands' distributors", "b": "Gearbox, differential" },
        { "n": "Coolant (Ready to Use)", "t": "Ethylene glycol based", "g": "Pink / green / blue", "p": "1 L / 5 L / 20 L", "u": "Litre", "s": "Lubricant brands' distributors", "b": "Radiator top-up and flush" },
        { "n": "ATF / CVT Fluid", "t": "Dexron / CVT spec", "g": "Automatic gearboxes", "p": "1 L / 4 L / 20 L", "u": "Litre", "s": "Lubricant brands' distributors", "b": "Automatic transmission" }
      ] },
      { "id": "electrical", "img": "1676337167752-2062c6ca7366", "name": "Batteries & Electricals", "short": "Electricals", "color": "#7b5cff", "blurb": "Batteries, lighting, wipers and starting system parts.", "products": [
        { "n": "Car Battery (35-65 Ah)", "t": "Maintenance-free", "g": "Hatchback to SUV", "p": "Single", "u": "Piece", "s": "Battery brands' distributors", "b": "Starting & electricals" },
        { "n": "Headlight & Tail-light Bulbs", "t": "H4 / H7 / LED", "g": "Model specific", "p": "Single / pair", "u": "Piece", "s": "Authorised distributors", "b": "Lighting" },
        { "n": "Wiper Blades", "t": "Frame / frameless", "g": "12 to 26 inch", "p": "Pair", "u": "Pair", "s": "Authorised distributors", "b": "Monsoon readiness" },
        { "n": "Starter Motor & Alternator (Reman / New)", "t": "Model specific", "g": "12 V", "p": "Single", "u": "Piece", "s": "Auto-electrical distributors", "b": "Starting and charging" },
        { "n": "Horns & Relays", "t": "12 V", "g": "Universal / model specific", "p": "Pair", "u": "Piece", "s": "Authorised distributors", "b": "Electrical repair" }
      ] },
      { "id": "suspension", "img": "1760836395716-7dd00b71311a", "name": "Suspension, Steering & Bearings", "short": "Suspension", "color": "#00b3a4", "blurb": "Ride and handling parts for Kerala's roads.", "products": [
        { "n": "Shock Absorbers", "t": "Gas / hydraulic", "g": "Front & rear, model specific", "p": "Single / pair", "u": "Piece", "s": "Authorised distributors", "b": "Ride comfort, safety" },
        { "n": "Suspension Arm & Bushes", "t": "Lower arm, link bushes", "g": "Model specific", "p": "Single", "u": "Piece", "s": "Authorised distributors", "b": "Suspension repair" },
        { "n": "Tie Rod Ends & Ball Joints", "t": "Steering", "g": "Model specific", "p": "Single", "u": "Piece", "s": "Authorised distributors", "b": "Steering repair" },
        { "n": "Wheel Bearings & Hub Assemblies", "t": "Ball / taper", "g": "Model specific", "p": "Single", "u": "Piece", "s": "Bearing distributors", "b": "Wheel noise repair" },
        { "n": "CV Joint / Drive Shaft", "t": "Outer / inner", "g": "Model specific", "p": "Single", "u": "Piece", "s": "Authorised distributors", "b": "Front-wheel drive repair" }
      ] },
      { "id": "tyres", "img": "1760836395760-9831facb4754", "name": "Tyres & Tubes", "short": "Tyres", "color": "#0c2552", "blurb": "Car, SUV and LCV tyres in common sizes.", "products": [
        { "n": "Car Tyres (Radial, Tubeless)", "t": "13 to 16 inch", "g": "Common hatchback & sedan sizes", "p": "Single", "u": "Piece", "s": "Tyre brands' distributors", "b": "Cars" },
        { "n": "SUV Tyres (Radial, Tubeless)", "t": "15 to 18 inch", "g": "H/T and A/T patterns", "p": "Single", "u": "Piece", "s": "Tyre brands' distributors", "b": "SUVs, MUVs" },
        { "n": "LCV Tyres", "t": "Radial / bias", "g": "Pickups, small trucks", "p": "Single", "u": "Piece", "s": "Tyre brands' distributors", "b": "Light commercial vehicles" },
        { "n": "Tyre Tubes & Flaps", "t": "Butyl", "g": "Common sizes", "p": "Single", "u": "Piece", "s": "Tyre brands' distributors", "b": "Tube-type tyres" }
      ] }
    ]
  },

  "roads": {
    "file": "bitumen-roads.html",
    "name": "Bitumen & Road Construction",
    "short": "Bitumen & Roads",
    "color": "#111827",
    "icon": "road",
    "img": "1772852311587-329719989e2b",
    "blurb": "Bitumen VG grades, CRMB, PMB, emulsions, aggregates and road safety items.",
    "title": "Bitumen Supplier Kerala | VG-30, VG-40, CRMB, PMB, Emulsion | Chemaero",
    "description": "Buy bitumen VG-10, VG-30, VG-40, CRMB, PMB, natural-rubber modified bitumen, emulsions, road aggregates, geosynthetics and road safety materials for road projects in Kerala.",
    "eyebrow": "For road contractors, PWD & LSGD projects",
    "h1": "Bitumen and road materials, from refinery to hot-mix plant.",
    "lead": "VG-grade bitumen, modified bitumen, emulsions, aggregates, geosynthetics and road-marking materials. Bulk tanker and drum supply from Kochi, Mangaluru and Chennai refineries and import terminals.",
    "searchHint": "Search VG-30, CRMB, emulsion, WMM...",
    "chips": ["Bitumen VG-30 (Bulk)", "Bitumen VG-40", "CRMB-60", "PMB-40", "Bitumen Emulsion RS-1", "Wet Mix Macadam (WMM)"],
    "ticker": ["Bitumen VG-30 (Bulk)", "Bitumen VG-30 (Drum)", "Bitumen VG-40", "Bitumen VG-10", "CRMB-60", "PMB-40", "Natural Rubber Modified Bitumen (NRMB)", "Bitumen Emulsion RS-1", "Bitumen Emulsion SS-1"],
    "rfq": { "product": "Bitumen VG-30, bulk", "detail": "2 tankers · Delivery: Attingal hot-mix plant", "note": "Refinery + importer quotes" },
    "tiles": [["Refinery-linked rates", "Prices follow refinery price revisions, so you know when to stock up."], ["Bulk & drum supply", "Heated tankers to your hot-mix plant, or drums for small works."], ["Test certificates", "Batch test reports for VG grade, CRMB and PMB with every load."]],
    "catEyebrow": "Bitumen & road materials",
    "catTitle": "Everything for a road, layer by layer",
    "stats": [[30, "road products listed"], [5, "material categories"], [7, "refineries & terminals"], [14, "Kerala districts served"]],
    "hubEyebrow": "Where we source",
    "hubTitle": "Refineries, terminals and quarries",
    "hubSub": "Kerala is close to three refineries. We also buy from import terminals when imported bitumen is cheaper.",
    "hubs": [
      { "name": "BPCL Kochi Refinery", "type": "Nearest refinery to Trivandrum", "buys": "VG-30, NRMB, bulk bitumen" },
      { "name": "MRPL, Mangaluru", "type": "West-coast refinery", "buys": "VG-grade bitumen" },
      { "name": "CPCL, Chennai", "type": "East-coast refinery", "buys": "VG-grade bitumen" },
      { "name": "IOCL Koyali, Gujarat", "type": "Large bitumen producer", "buys": "VG-30, VG-40, CRMB" },
      { "name": "Import terminals (Mundra, Kandla, Karwar)", "type": "Imported bulk & drum bitumen", "buys": "VG-30, VG-40" },
      { "name": "Modified bitumen plants, South India", "type": "CRMB / PMB / emulsion makers", "buys": "CRMB, PMB, emulsions" },
      { "name": "Quarries, Trivandrum & Kollam", "type": "Licensed crusher units", "buys": "WMM, GSB, chips" }
    ],
    "whyTitle": "A dependable bitumen desk for contractors",
    "whyText": "Bitumen prices move with refinery revisions, and a late tanker stops your paver. We watch revisions, compare refinery and import offers, and schedule tankers to your hot-mix plant.",
    "checks": ["Refinery and import offers compared on every order", "Batch test certificate with every load", "Heated-tanker logistics to your plant", "Rate alerts before refinery price revisions"],
    "buyers": [["Road contractors", "NH, PWD, LSGD works", "RC", "#111827"], ["Hot-mix plants", "Asphalt production", "HM", "#f28c28"], ["Panchayats", "Local road works", "PN", "#2fa84f"], ["Builders", "Internal roads", "BL", "#1f6fff"], ["Industrial parks", "Yard paving", "IP", "#7b5cff"], ["Airports & ports", "Apron & yard", "AP", "#0c2552"], ["Waterproofing", "Roof & tank works", "WP", "#00b3a4"], ["Road safety", "Marking contractors", "RS", "#e8505b"], ["Maintenance", "Pothole repair", "MT", "#a16207"]],
    "exploreTitle": "Bitumen, aggregates and road safety",
    "bandTitle": "Are you a bitumen importer or modified-bitumen plant?",
    "bandText": "Supply through Chemaero and reach road contractors across Kerala.",
    "labels": { "g": "Grade / spec", "p": "Packing", "b": "Used for" },
    "notesHint": "Grade, bulk or drum, hot-mix plant location, project / work order",
    "qtyHint": "e.g. 2 tankers / 100 drums",
    "waText": "Hello Chemaero, I need bitumen / road materials.",
    "categories": [
      { "id": "vg", "img": "1773118330236-d812832b5b71", "name": "Paving Bitumen (VG Grades)", "short": "VG Bitumen", "color": "#111827", "blurb": "Viscosity-grade bitumen for bituminous concrete and macadam.", "products": [
        { "n": "Bitumen VG-30 (Bulk)", "t": "IS 73", "g": "VG-30", "p": "Heated bulk tanker", "u": "MT", "s": "BPCL Kochi, MRPL, CPCL, import terminals", "b": "DBM, BC, most Kerala roads" },
        { "n": "Bitumen VG-30 (Drum)", "t": "IS 73", "g": "VG-30", "p": "150-180 kg drum", "u": "MT", "s": "Refineries, importers", "b": "Small works, patching, waterproofing" },
        { "n": "Bitumen VG-40", "t": "IS 73", "g": "VG-40", "p": "Bulk tanker / drum", "u": "MT", "s": "Refineries, importers", "b": "Heavy-traffic highways, junctions" },
        { "n": "Bitumen VG-10", "t": "IS 73", "g": "VG-10", "p": "Bulk tanker / drum", "u": "MT", "s": "Refineries", "b": "Spraying, cold regions, emulsions" },
        { "n": "Bitumen 85/25 & 90/15 (Industrial)", "t": "IS 702", "g": "Blown / oxidised", "p": "Bags / drums", "u": "Kg", "s": "Blown-bitumen plants", "b": "Waterproofing, roofing felts" }
      ] },
      { "id": "modified", "img": "1595734939818-f4e0d44957df", "name": "Modified Bitumen", "short": "Modified", "color": "#7b5cff", "blurb": "Rubber and polymer modified bitumen for longer-lasting roads.", "products": [
        { "n": "CRMB-55", "t": "IS 15462", "g": "Crumb rubber modified", "p": "Bulk / drum", "u": "MT", "s": "Modified bitumen plants", "b": "Wearing course, moderate climate" },
        { "n": "CRMB-60", "t": "IS 15462", "g": "Crumb rubber modified", "p": "Bulk / drum", "u": "MT", "s": "Modified bitumen plants", "b": "Wearing course, hot climate" },
        { "n": "PMB-40", "t": "IS 15462", "g": "Polymer modified", "p": "Bulk / drum", "u": "MT", "s": "Modified bitumen plants", "b": "Highways, heavy traffic" },
        { "n": "PMB-70", "t": "IS 15462", "g": "Polymer modified", "p": "Bulk / drum", "u": "MT", "s": "Modified bitumen plants", "b": "Moderate traffic" },
        { "n": "Natural Rubber Modified Bitumen (NRMB)", "t": "IRC SP 53", "g": "Natural rubber latex modified", "p": "Bulk / drum", "u": "MT", "s": "Kerala NRMB plants", "b": "Kerala PWD roads, monsoon-resistant" }
      ] },
      { "id": "emulsion", "img": "1706712637075-f47fb47548f2", "name": "Emulsions, Primers & Cold Mix", "short": "Emulsions", "color": "#00b3a4", "blurb": "For tack coat, prime coat, surface dressing and pothole repair.", "products": [
        { "n": "Bitumen Emulsion RS-1", "t": "IS 8887", "g": "Rapid setting", "p": "200 L drum / tanker", "u": "MT", "s": "Emulsion plants", "b": "Tack coat, surface dressing" },
        { "n": "Bitumen Emulsion SS-1", "t": "IS 8887", "g": "Slow setting", "p": "200 L drum / tanker", "u": "MT", "s": "Emulsion plants", "b": "Prime coat, slurry seal" },
        { "n": "Bitumen Emulsion MS", "t": "IS 8887", "g": "Medium setting", "p": "200 L drum", "u": "MT", "s": "Emulsion plants", "b": "Premix carpet, cold mix" },
        { "n": "Ready Cold Mix (Pothole Repair)", "t": "IRC SP 100", "g": "Bagged, ready to use", "p": "25 kg bag", "u": "Bag", "s": "Cold-mix makers", "b": "Monsoon pothole repair" },
        { "n": "Anti-stripping Agent", "t": "Amine based", "g": "0.5-1% dosage", "p": "200 kg drum", "u": "Kg", "s": "Additive makers", "b": "Better aggregate bonding in wet weather" }
      ] },
      { "id": "agg", "img": "1531134428421-397218356f00", "name": "Road Aggregates & Base Materials", "short": "Aggregates", "color": "#a16207", "blurb": "Graded aggregates for every layer below the bitumen.", "products": [
        { "n": "Granular Sub-Base (GSB)", "t": "MoRTH 400", "g": "Grading I to VI", "p": "Tipper", "u": "MT", "s": "Licensed crushers", "b": "Sub-base layer" },
        { "n": "Wet Mix Macadam (WMM)", "t": "MoRTH 406", "g": "Plant-mixed", "p": "Tipper", "u": "MT", "s": "WMM plants", "b": "Base layer" },
        { "n": "Stone Chips 6 / 10 / 13 / 20 mm", "t": "IS 383", "g": "Graded, washed", "p": "Tipper", "u": "MT", "s": "Licensed crushers", "b": "BC, DBM, surface dressing" },
        { "n": "Stone Dust / Filler", "t": "MoRTH 500", "g": "Crusher dust", "p": "Tipper", "u": "MT", "s": "Licensed crushers", "b": "Asphalt mix filler" },
        { "n": "Hydrated Lime / Cement Filler", "t": "IS 712", "g": "Fine powder", "p": "25-50 kg bag", "u": "Bag", "s": "Lime makers", "b": "Anti-stripping filler" }
      ] },
      { "id": "safety", "img": "1725520471010-8ce475dafb62", "name": "Geosynthetics & Road Safety", "short": "Geo & Safety", "color": "#e8505b", "blurb": "Ground stabilisation, drainage and road furniture.", "products": [
        { "n": "Woven / Non-woven Geotextile", "t": "MoRTH 700", "g": "100-400 GSM", "p": "Rolls", "u": "Sq.m", "s": "Geosynthetic makers", "b": "Separation, drainage, soft soil" },
        { "n": "Geogrid / Geocell", "t": "PP / HDPE", "g": "Biaxial / uniaxial, cell", "p": "Rolls / panels", "u": "Sq.m", "s": "Geosynthetic makers", "b": "Slope and base reinforcement" },
        { "n": "Thermoplastic Road Marking Paint", "t": "MoRTH 803", "g": "White / yellow, glass beads", "p": "25 kg bag", "u": "Kg", "s": "Road-marking makers", "b": "Lane and zebra markings" },
        { "n": "Road Studs & Delineators", "t": "Reflective", "g": "Aluminium / plastic", "p": "Cartons", "u": "Piece", "s": "Road-safety makers", "b": "Night visibility" },
        { "n": "W-Beam Metal Crash Barrier", "t": "MoRTH 810", "g": "Galvanised, 3 mm", "p": "4 m sections", "u": "Running m", "s": "Crash-barrier fabricators", "b": "Highway safety" }
      ] }
    ]
  },

  "food": {
    "file": "food-supply.html",
    "name": "Food, Vegetables, Fruits & Cereals",
    "short": "Food Supply",
    "color": "#2fa84f",
    "icon": "leaf",
    "img": "1488459716781-31db52582fe9",
    "blurb": "Rice, pulses, oils, spices, fresh vegetables, fruits and dry fruits in bulk.",
    "title": "Bulk Food Supply Kerala | Rice, Vegetables, Fruits, Spices | Chemaero",
    "description": "Bulk supply of rice, cereals, pulses, edible oils, spices, fresh vegetables, fruits, cashew and dry fruits for hotels, caterers, hospitals and institutions in Kerala.",
    "eyebrow": "For hotels, caterers, hospitals & institutions",
    "h1": "Kitchen supplies in bulk, from farm and mandi to your store room.",
    "lead": "Rice, atta, pulses, edible oils, spices, fresh vegetables, fruits and dry fruits. Sourced from Kerala's farms and the mandis of Tamil Nadu, Karnataka and beyond, delivered on your schedule.",
    "searchHint": "Search Matta rice, onion, coconut oil, pepper...",
    "chips": ["Kerala Matta Rice", "Onion", "Coconut Oil", "Black Pepper", "Nendran Banana", "Cashew Kernels W320"],
    "ticker": ["Kerala Matta Rice", "Ponni Rice", "Sona Masoori Rice", "Toor Dal", "Coconut Oil", "Palmolein Oil", "Onion", "Potato", "Tomato", "Nendran Banana", "Black Pepper", "Cardamom"],
    "rfq": { "product": "Onion, medium size", "detail": "2 MT / week · Delivery: Medical College area", "note": "2 mandi traders quoting" },
    "tiles": [["Mandi rates, not retail", "We buy at wholesale markets and from farmer groups, then pass the savings to you."], ["Scheduled delivery", "Daily, alternate-day or weekly drops timed to your kitchen."], ["Quality you can see", "Sorted and graded produce, with replacements for anything below spec."]],
    "catEyebrow": "Food & agri supply",
    "catTitle": "Grains, pulses, oils, spices and fresh produce",
    "stats": [[40, "food products listed"], [7, "product categories"], [9, "sourcing hubs"], [7, "days a week delivery"]],
    "steps": [["Share your list", "Send your weekly or monthly requirement, or a sample bill."], ["Rate card", "We quote mandi-linked rates and fix them weekly or monthly."], ["Order", "Confirm by WhatsApp. Standing orders repeat automatically."], ["Pay", "UPI, bank transfer or monthly billing for institutions."], ["Delivered fresh", "Delivered to your store room on your schedule, with a GST bill where applicable."]],
    "hubEyebrow": "Where we source",
    "hubTitle": "Kerala farms and South India's big mandis",
    "hubSub": "Kerala buys most of its vegetables from Tamil Nadu and Karnataka. We buy where the produce is grown and sold in bulk.",
    "hubs": [
      { "name": "Oddanchatram & Mettupalayam, Tamil Nadu", "type": "Large vegetable markets supplying Kerala", "buys": "Vegetables" },
      { "name": "Kolar & Madanapalle", "type": "Tomato markets", "buys": "Tomato" },
      { "name": "Nashik & Karnataka onion belt", "type": "Onion markets", "buys": "Onion, grapes" },
      { "name": "Palakkad, Kerala", "type": "Kerala's rice bowl", "buys": "Matta rice, paddy" },
      { "name": "Idukki & Wayanad", "type": "Spice hills", "buys": "Pepper, cardamom, coffee" },
      { "name": "Vazhakulam, Ernakulam", "type": "Pineapple hub", "buys": "Pineapple" },
      { "name": "Kollam", "type": "India's cashew capital", "buys": "Cashew kernels" },
      { "name": "Erode & Guntur", "type": "Spice markets", "buys": "Turmeric, chilli" },
      { "name": "Himachal & Kashmir", "type": "Apple orchards", "buys": "Apples" }
    ],
    "whyTitle": "One supplier for the whole kitchen",
    "whyText": "Kitchens juggle a rice dealer, a vegetable vendor, an oil agent and a spice shop. We combine them into one rate card, one delivery schedule and one monthly bill.",
    "checks": ["Mandi-linked weekly rate card", "Graded produce, replaced if below spec", "Standing orders for daily essentials", "Monthly billing for institutions"],
    "buyers": [["Hotels", "Restaurants & resorts", "HT", "#2fa84f"], ["Caterers", "Events & weddings", "CT", "#f28c28"], ["Hospitals", "Patient kitchens", "HP", "#1f6fff"], ["Hostels", "Colleges & PGs", "HS", "#7b5cff"], ["Schools", "Mid-day meals", "SC", "#0aa2e8"], ["Supermarkets", "Retail shelves", "SM", "#e8505b"], ["Bakeries", "Flour, sugar, oils", "BK", "#a16207"], ["Cloud kitchens", "Delivery brands", "CK", "#0c2552"], ["Canteens", "Factories & offices", "CN", "#00b3a4"]],
    "exploreTitle": "Rice, pulses, oils, spices and fresh produce",
    "bandTitle": "Are you a farmer group, mill or wholesale trader?",
    "bandText": "Sell through Chemaero and reach hotels, hospitals and institutions across Kerala.",
    "labels": { "g": "Variety / grade", "p": "Packing", "b": "Best for" },
    "notesHint": "Variety, size / grade, delivery days and time, kitchen location",
    "qtyHint": "e.g. 500 kg / week",
    "waText": "Hello Chemaero, I need bulk food supplies.",
    "categories": [
      { "id": "rice", "img": "1586201375761-83865001e31c", "name": "Rice & Cereals", "short": "Rice & Cereals", "color": "#a16207", "blurb": "Kerala and South Indian rice varieties, wheat products and millets.", "products": [
        { "n": "Kerala Matta Rice", "t": "Palakkadan Matta (GI)", "g": "Boiled, long / round", "p": "25 / 50 kg bag", "u": "Kg", "s": "Palakkad mills", "b": "Kerala meals" },
        { "n": "Ponni Rice", "t": "Boiled / raw", "g": "Old / new crop", "p": "25 kg bag", "u": "Kg", "s": "Tamil Nadu mills", "b": "Daily meals, biryani base" },
        { "n": "Sona Masoori Rice", "t": "Raw", "g": "Steam / regular", "p": "25 kg bag", "u": "Kg", "s": "Andhra / Karnataka mills", "b": "Daily meals" },
        { "n": "Jaya Rice", "t": "Boiled", "g": "Standard", "p": "25 / 50 kg bag", "u": "Kg", "s": "Andhra mills", "b": "Bulk catering" },
        { "n": "Basmati Rice", "t": "1121 / traditional", "g": "Sella / steam", "p": "25 kg bag", "u": "Kg", "s": "Punjab / Haryana mills", "b": "Biryani, fried rice" },
        { "n": "Wheat Atta", "t": "Chakki fresh", "g": "MP / sharbati", "p": "10 / 25 / 50 kg bag", "u": "Kg", "s": "Flour mills", "b": "Chapati, parotta" },
        { "n": "Maida & Rava (Sooji)", "t": "Roller-mill", "g": "Bombay / fine rava", "p": "25 / 50 kg bag", "u": "Kg", "s": "Roller flour mills", "b": "Parotta, bakery, upma" },
        { "n": "Ragi & Millets", "t": "Whole / flour", "g": "Ragi, bajra, jowar", "p": "25 kg bag", "u": "Kg", "s": "Karnataka / TN", "b": "Healthy menus, hospitals" }
      ] },
      { "id": "pulses", "img": "1612869538502-b5baa439abd7", "name": "Pulses & Dals", "short": "Pulses", "color": "#f28c28", "blurb": "Cleaned and sorted pulses for daily cooking.", "products": [
        { "n": "Toor Dal", "t": "Unpolished / polished", "g": "Bold / medium", "p": "25 / 50 kg bag", "u": "Kg", "s": "Maharashtra / Karnataka dal mills", "b": "Sambar, dal" },
        { "n": "Urad Dal", "t": "Whole / split", "g": "Gota / split", "p": "25 / 50 kg bag", "u": "Kg", "s": "Dal mills", "b": "Idli, dosa batter" },
        { "n": "Moong Dal & Green Gram", "t": "Whole / split", "g": "Bold", "p": "25 / 50 kg bag", "u": "Kg", "s": "Dal mills", "b": "Payasam, curries" },
        { "n": "Chana Dal & Kabuli Chana", "t": "Split / whole", "g": "Desi / kabuli", "p": "25 / 50 kg bag", "u": "Kg", "s": "Dal mills", "b": "Curries, snacks" },
        { "n": "Green Peas & Rajma", "t": "Dry", "g": "Bold", "p": "25 kg bag", "u": "Kg", "s": "Dal mills", "b": "Curries" }
      ] },
      { "id": "oils", "img": "1474979266404-7eaacbcd87c5", "name": "Edible Oils, Sugar & Jaggery", "short": "Oils & Sugar", "color": "#0aa2e8", "blurb": "Cooking oils in tins and pouches, sugar and jaggery.", "products": [
        { "n": "Coconut Oil", "t": "Agmark / FSSAI", "g": "Filtered", "p": "15 L / 15 kg tin, 1 L pouch", "u": "Kg", "s": "Kerala & Kangeyam mills", "b": "Kerala cooking, frying" },
        { "n": "Sunflower Oil", "t": "Refined", "g": "Single refined", "p": "15 L tin, 1 L pouch", "u": "Litre", "s": "Refineries", "b": "Daily cooking" },
        { "n": "Palmolein Oil", "t": "Refined", "g": "Super olein", "p": "15 kg tin", "u": "Kg", "s": "Refineries", "b": "Deep frying, bulk catering" },
        { "n": "Groundnut Oil", "t": "Filtered / refined", "g": "Cold-pressed / refined", "p": "15 L tin", "u": "Litre", "s": "Gujarat / TN mills", "b": "Cooking, frying" },
        { "n": "Sugar (M-30)", "t": "M-30 / S-30", "g": "Crystal", "p": "50 kg bag", "u": "Kg", "s": "Sugar mills", "b": "Tea, payasam, bakery" },
        { "n": "Marayur Jaggery", "t": "GI tagged", "g": "Block", "p": "10 / 30 kg", "u": "Kg", "s": "Marayur, Idukki", "b": "Payasam, sweets" }
      ] },
      { "id": "spices", "img": "1596040033229-a9821ebd058d", "name": "Spices & Masala", "short": "Spices", "color": "#e8505b", "blurb": "Whole and ground spices from Kerala's hills and India's spice markets.", "products": [
        { "n": "Black Pepper", "t": "Garbled (MG-1)", "g": "Bold, 550 g/L", "p": "25 / 50 kg bag", "u": "Kg", "s": "Idukki / Wayanad", "b": "Cooking, export-grade" },
        { "n": "Cardamom", "t": "Graded", "g": "6 to 8 mm bold", "p": "Bulk bags", "u": "Kg", "s": "Idukki auctions", "b": "Biryani, payasam, tea" },
        { "n": "Turmeric (Whole / Powder)", "t": "Erode / Salem", "g": "Finger / powder", "p": "25 kg bag", "u": "Kg", "s": "Erode market", "b": "Daily cooking" },
        { "n": "Red Chilli (Whole / Powder)", "t": "Guntur / Byadgi", "g": "Teja / Byadgi", "p": "25 kg bag", "u": "Kg", "s": "Guntur / Byadgi markets", "b": "Curries, masala" },
        { "n": "Coriander (Seed / Powder)", "t": "Rajasthan / MP", "g": "Eagle / badami", "p": "25 kg bag", "u": "Kg", "s": "Ramganj Mandi", "b": "Curries" },
        { "n": "Ready Masala Mixes", "t": "Sambar, fish, meat, garam", "g": "Branded / bulk", "p": "1 kg / 5 kg packs", "u": "Kg", "s": "Masala makers", "b": "Commercial kitchens" }
      ] },
      { "id": "veg", "img": "1579113800032-c38bd7635818", "name": "Fresh Vegetables", "short": "Vegetables", "color": "#2fa84f", "blurb": "Daily fresh vegetables, sorted and graded for kitchens.", "products": [
        { "n": "Onion", "t": "Nashik / Karnataka", "g": "Medium / large", "p": "50 kg mesh bag", "u": "Kg", "s": "Nashik, Karnataka markets", "b": "Every kitchen, daily" },
        { "n": "Potato", "t": "Agra / Hassan", "g": "Medium", "p": "50 kg bag", "u": "Kg", "s": "UP / Karnataka", "b": "Curries, fries" },
        { "n": "Tomato", "t": "Hybrid / country", "g": "Firm, medium", "p": "25 kg crate", "u": "Kg", "s": "Kolar, Madanapalle", "b": "Daily cooking" },
        { "n": "Green Chilli, Ginger & Garlic", "t": "Fresh", "g": "Graded", "p": "Crates / bags", "u": "Kg", "s": "TN / Karnataka markets", "b": "Daily cooking" },
        { "n": "Kerala Vegetables (Plantain, Yam, Drumstick, Beans)", "t": "Seasonal", "g": "Graded", "p": "Crates / bags", "u": "Kg", "s": "Oddanchatram, Mettupalayam, local farms", "b": "Sadya, avial, curries" },
        { "n": "Cabbage, Carrot & Beetroot", "t": "Ooty / hills", "g": "Medium", "p": "Bags / crates", "u": "Kg", "s": "Ooty, Mettupalayam", "b": "Thoran, salads" }
      ] },
      { "id": "fruit", "img": "1603833665858-e61d17a86224", "name": "Fresh Fruits", "short": "Fruits", "color": "#f59e0b", "blurb": "Seasonal and year-round fruits for hotels, hospitals and retail.", "products": [
        { "n": "Nendran Banana", "t": "Kerala Nendran", "g": "Ripe / raw", "p": "Bunches / kg", "u": "Kg", "s": "Kerala & TN farms", "b": "Snacks, chips, breakfast" },
        { "n": "Pineapple", "t": "Vazhakulam (GI)", "g": "1-2 kg fruit", "p": "Crates", "u": "Kg", "s": "Vazhakulam", "b": "Juices, desserts" },
        { "n": "Apple", "t": "Shimla / Kashmir", "g": "Medium / large", "p": "Box (18-20 kg)", "u": "Box", "s": "Himachal, Kashmir", "b": "Hospitals, retail" },
        { "n": "Mango", "t": "Seasonal", "g": "Alphonso, Banganapalli, Neelam", "p": "Crates", "u": "Kg", "s": "Krishnagiri, Andhra", "b": "Desserts, juice" },
        { "n": "Orange & Mosambi", "t": "Nagpur / Andhra", "g": "Medium", "p": "Crates", "u": "Kg", "s": "Nagpur, Andhra", "b": "Juice counters" },
        { "n": "Grapes & Watermelon", "t": "Seasonal", "g": "Graded", "p": "Crates / loose", "u": "Kg", "s": "Nashik, Karnataka", "b": "Buffets, juice" }
      ] },
      { "id": "dry", "img": "1726771517475-e7acdd34cd8a", "name": "Cashew & Dry Fruits", "short": "Dry Fruits", "color": "#0c2552", "blurb": "Kollam cashews and dry fruits for sweets and hampers.", "products": [
        { "n": "Cashew Kernels W320", "t": "AFI grade", "g": "W320 whole", "p": "10 kg tin / vacuum pack", "u": "Kg", "s": "Kollam processors", "b": "Sweets, biryani, retail" },
        { "n": "Cashew Kernels W240", "t": "AFI grade", "g": "W240 whole (larger)", "p": "10 kg tin / vacuum pack", "u": "Kg", "s": "Kollam processors", "b": "Premium retail, gifting" },
        { "n": "Cashew Splits & Pieces", "t": "AFI grade", "g": "JH / LWP / SWP", "p": "10 kg tin", "u": "Kg", "s": "Kollam processors", "b": "Cooking, bakery" },
        { "n": "Raisins", "t": "Golden / black", "g": "Medium", "p": "10 / 25 kg box", "u": "Kg", "s": "Nashik / Sangli", "b": "Payasam, biryani" },
        { "n": "Almonds", "t": "California / Indian", "g": "Medium", "p": "10 / 25 kg box", "u": "Kg", "s": "Importers", "b": "Sweets, retail" }
      ] }
    ]
  }
};
