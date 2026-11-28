/*
  CHEMAERO TRADE - product catalogue (single source of truth)
  Edit this file to add / remove products. The website and the Excel catalogue both read from it.
  Prices are intentionally NOT stored here: chemical rates change daily, so every product is "Get today's rate".
  Fields: n = name, cas = CAS number, g = grades, p = packing, u = unit, s = typical Gujarat sourcing, b = buyer industries
*/
window.CHEMAERO = {
  contact: {
    company: 'Chemaero Technologies',
    email: 'chemaerotech@gmail.com',
    phone: '+91 94007 37424',
    whatsapp: '919400737424',
    linkedIn: 'https://www.linkedin.com/company/chemaero-technologies/',
    instagram: 'https://www.instagram.com/chemaero_technologies'
  },

  locations: [
    'Thiruvananthapuram', 'Kollam', 'Kochi (Ernakulam)', 'Thrissur', 'Kozhikode', 'Other Kerala',
    'Ahmedabad', 'Vadodara', 'Surat', 'Bharuch', 'Ankleshwar', 'Dahej', 'Vapi', 'Valsad', 'Rajkot',
    'Morbi', 'Jamnagar', 'Bhavnagar', 'Kutch (Kandla / Mundra)', 'Gandhinagar', 'Mehsana',
    'Mumbai', 'Pune', 'Delhi NCR', 'Hyderabad', 'Chennai', 'Kolkata', 'Other (PAN India)'
  ],

  categories: [
    {
      id: 'bulk', img: '1780882899461-0b158f457b44', name: 'Bulk & Basic Chemicals', short: 'Bulk Chemicals', color: '#1f7aff',
      blurb: 'Acids, alkalis and chlor-alkali products in tanker and bag loads.',
      products: [
        { n: 'Caustic Soda Lye (48-50%)', cas: '1310-73-2', g: 'Membrane grade', p: 'Road tanker', u: 'MT', s: 'GACL Vadodara/Dahej, Epigral (ex-Meghmani Finechem) Dahej', b: 'Textile, Soap & Detergent, Alumina, Pulp & Paper' },
        { n: 'Caustic Soda Flakes', cas: '1310-73-2', g: '98% min', p: '50 kg HDPE bag', u: 'MT', s: 'GACL, Epigral Dahej, Kandla imports', b: 'Textile, Water treatment, Chemicals' },
        { n: 'Soda Ash (Light / Dense)', cas: '497-19-8', g: 'Light, Dense', p: '50 kg bag, jumbo bag', u: 'MT', s: 'Tata Chemicals Mithapur, GHCL Sutrapada, Nirma Bhavnagar', b: 'Glass, Detergent, Silicates, Ceramics' },
        { n: 'Sodium Bicarbonate', cas: '144-55-8', g: 'Tech, Food, Pharma', p: '25/50 kg bag', u: 'MT', s: 'Tata Chemicals Mithapur, GHCL', b: 'Food, Pharma, Leather, Fire extinguisher' },
        { n: 'Hydrochloric Acid (30-33%)', cas: '7647-01-0', g: 'Commercial', p: 'Rubber-lined tanker, carboy', u: 'MT', s: 'Chlor-alkali units at Vadodara, Dahej, Bharuch', b: 'Steel pickling, Dyes, Water treatment' },
        { n: 'Sulphuric Acid (98%)', cas: '7664-93-9', g: 'Commercial, Battery', p: 'MS tanker', u: 'MT', s: 'GSFC Vadodara, Dahej smelter by-product', b: 'Fertilizer, Dyes, Detergent (LABSA)' },
        { n: 'Nitric Acid', cas: '7697-37-2', g: '60%, 98%', p: 'SS tanker, carboy', u: 'MT', s: 'GNFC Bharuch', b: 'Explosives (licensed), Dyes, Pharma' },
        { n: 'Phosphoric Acid', cas: '7664-38-2', g: 'Tech 85%, Food', p: 'Carboy, IBC, tanker', u: 'MT', s: 'GSFC, Kandla imports', b: 'Fertilizer, Metal treatment, Food' },
        { n: 'Hydrogen Peroxide', cas: '7722-84-1', g: '35%, 50%', p: '35 kg can, tanker', u: 'MT', s: 'GACL Vadodara', b: 'Textile bleaching, Paper, Pharma' },
        { n: 'Liquid Chlorine', cas: '7782-50-5', g: 'Tonner', p: '900 kg tonner', u: 'MT', s: 'Chlor-alkali units in Gujarat', b: 'Water treatment, PVC, Pharma' },
        { n: 'Calcium Chloride', cas: '10043-52-4', g: 'Flakes 74%, Powder', p: '25/50 kg bag', u: 'MT', s: 'Saurashtra soda-ash belt', b: 'Oil drilling, Dust control, Food' }
      ]
    },
    {
      id: 'solvents', img: '1790655570706-fd0b13a315f1', name: 'Solvents & Petrochemicals', short: 'Solvents', color: '#00b3a4',
      blurb: 'Refinery and imported solvents delivered in drums, ISO tanks and road tankers.',
      products: [
        { n: 'Methanol', cas: '67-56-1', g: 'AA grade 99.85%', p: 'Tanker, 160 kg drum', u: 'MT', s: 'GNFC Bharuch, Kandla imports', b: 'Formaldehyde, Pharma, Biodiesel' },
        { n: 'Toluene', cas: '108-88-3', g: 'Nitration, Commercial', p: 'Tanker, 175 kg drum', u: 'MT', s: 'Reliance Jamnagar, IOCL Koyali', b: 'Paints, Pharma, Adhesives' },
        { n: 'Mixed Xylene', cas: '1330-20-7', g: 'Commercial', p: 'Tanker, drum', u: 'MT', s: 'Reliance, IOCL Koyali', b: 'Paints, Pesticides, Printing ink' },
        { n: 'Acetone', cas: '67-64-1', g: '99.5% min', p: 'Tanker, 160 kg drum', u: 'MT', s: 'Deepak Phenolics Dahej, imports', b: 'Pharma, Paints, Adhesives' },
        { n: 'Isopropyl Alcohol (IPA)', cas: '67-63-0', g: 'Tech, IP grade', p: 'Tanker, 160 kg drum', u: 'MT', s: 'Deepak Phenolics Dahej, imports', b: 'Pharma, Sanitizer, Electronics' },
        { n: 'Phenol', cas: '108-95-2', g: '99.9%', p: 'Heated tanker, drum', u: 'MT', s: 'Deepak Phenolics Dahej', b: 'Resins, Laminates, Pharma' },
        { n: 'Ethyl Acetate', cas: '141-78-6', g: '99.5%', p: 'Tanker, 180 kg drum', u: 'MT', s: 'Indian producers, Kandla imports', b: 'Flexible packaging inks, Pharma' },
        { n: 'Methyl Ethyl Ketone (MEK)', cas: '78-93-3', g: '99.5%', p: '165 kg drum', u: 'MT', s: 'Kandla / Mundra imports', b: 'PU adhesives, Coatings' },
        { n: 'Methylene Dichloride (MDC)', cas: '75-09-2', g: '99.9%', p: '250 kg drum, tanker', u: 'MT', s: 'GACL, Gujarat Fluorochemicals', b: 'Pharma extraction, Foam blowing' },
        { n: 'n-Hexane / Food Grade Hexane', cas: '110-54-3', g: 'Food, Tech', p: 'Tanker, drum', u: 'MT', s: 'Reliance, IOCL Koyali', b: 'Edible oil extraction, Pharma' },
        { n: 'Acetic Acid (Glacial)', cas: '64-19-7', g: '99.8%', p: 'SS tanker, 215 kg drum', u: 'MT', s: 'GNFC Bharuch, imports', b: 'PTA, VAM, Ethyl acetate, Textile' },
        { n: 'Mono Ethylene Glycol (MEG)', cas: '107-21-1', g: 'Fibre grade', p: 'Tanker, 230 kg drum', u: 'MT', s: 'Reliance Hazira/Dahej, imports', b: 'Polyester, Coolants, Resins' }
      ]
    },
    {
      id: 'polymers', img: '1751629663077-67876b0fb818', name: 'Polymers & Plastics', short: 'Polymers', color: '#7b5cff',
      blurb: 'Prime polymer grades from domestic producers and importers for pipes, film and moulding.',
      products: [
        { n: 'PVC Resin (Suspension)', cas: '9002-86-2', g: 'K-67, K-57', p: '25 kg bag', u: 'MT', s: 'Reliance Hazira/Dahej, imports', b: 'Pipes & fittings, Profiles, Cables' },
        { n: 'HDPE Granules', cas: '9002-88-4', g: 'Blow, Pipe, Film, Raffia', p: '25 kg bag', u: 'MT', s: 'Reliance, OPaL Dahej', b: 'Pipes, Bottles, Woven sacks' },
        { n: 'LLDPE Granules', cas: '9002-88-4', g: 'Film, Rotomoulding', p: '25 kg bag', u: 'MT', s: 'Reliance, OPaL Dahej', b: 'Packaging film, Water tanks' },
        { n: 'LDPE Granules', cas: '9002-88-4', g: 'Film, Lamination', p: '25 kg bag', u: 'MT', s: 'Reliance, imports', b: 'Milk pouches, Lamination' },
        { n: 'Polypropylene (PP) Homopolymer', cas: '9003-07-0', g: 'Raffia, Injection, BOPP', p: '25 kg bag', u: 'MT', s: 'Reliance Jamnagar, OPaL Dahej', b: 'Woven sacks, Furniture, Packaging' },
        { n: 'PP Copolymer', cas: '9010-79-1', g: 'Impact copolymer', p: '25 kg bag', u: 'MT', s: 'Reliance, OPaL Dahej', b: 'Automotive, Battery cases, Crates' },
        { n: 'PET Chips (Bottle Grade)', cas: '25038-59-9', g: 'IV 0.80', p: '1 MT jumbo bag', u: 'MT', s: 'Reliance, imports', b: 'Bottles, Sheets, Strapping' },
        { n: 'ABS', cas: '9003-56-9', g: 'General, High-gloss', p: '25 kg bag', u: 'MT', s: 'INEOS Styrolution Vadodara, imports', b: 'Appliances, Automotive' },
        { n: 'Polystyrene (GPPS / HIPS)', cas: '9003-53-6', g: 'GPPS, HIPS', p: '25 kg bag', u: 'MT', s: 'INEOS Styrolution Vadodara, imports', b: 'Packaging, Appliances, Disposables' },
        { n: 'EVA', cas: '24937-78-8', g: 'VA 18%, 28%', p: '25 kg bag', u: 'MT', s: 'Kandla / Mundra imports', b: 'Footwear, Solar encapsulant, Hot-melt' },
        { n: 'DOP Plasticizer', cas: '117-81-7', g: 'Commercial', p: '200 kg drum, tanker', u: 'MT', s: 'Gujarat plasticizer units, imports', b: 'PVC compounds, Cables, Leather cloth' }
      ]
    },
    {
      id: 'agro', img: '1656407410275-e63e689bcd90', name: 'Agrochemicals & Fertilizer Inputs', short: 'Agrochemicals', color: '#2fa84f',
      blurb: 'Fertilizer chemicals and crop-protection technicals for formulators.',
      products: [
        { n: 'Urea (Technical Grade)', cas: '57-13-6', g: 'Technical 46% N', p: '50 kg bag', u: 'MT', s: 'GSFC, GNFC, KRIBHCO Hazira', b: 'Resins (UF), Adblue, Industrial' },
        { n: 'Sulphur (Granular / Powder)', cas: '7704-34-9', g: '99.5%', p: '50 kg bag, bulk', u: 'MT', s: 'Reliance Jamnagar, Nayara Vadinar', b: 'Fertilizer, Sulphuric acid, Rubber' },
        { n: 'Zinc Sulphate', cas: '7446-20-0', g: 'Mono 33%, Hepta 21%', p: '25/50 kg bag', u: 'MT', s: 'Gujarat micronutrient units', b: 'Fertilizer, Animal feed' },
        { n: 'Diammonium Phosphate (DAP) Tech', cas: '7783-28-0', g: 'Technical', p: '50 kg bag', u: 'MT', s: 'GSFC, IFFCO Kandla', b: 'Fire retardant, Fermentation' },
        { n: 'Potassium Nitrate', cas: '7757-79-1', g: 'Tech, Fertilizer', p: '25 kg bag', u: 'MT', s: 'Imports via Kandla', b: 'Water-soluble fertilizer, Glass' },
        { n: 'Copper Oxychloride', cas: '1332-65-6', g: '50% WP technical', p: '25 kg bag', u: 'MT', s: 'Ankleshwar / Vapi formulators', b: 'Fungicide formulation' },
        { n: 'Mancozeb Technical', cas: '8018-01-7', g: '85% technical', p: '25 kg bag', u: 'MT', s: 'Gujarat agrochem units', b: 'Fungicide formulation' },
        { n: 'Glyphosate Technical', cas: '1071-83-6', g: '95% technical', p: '25 kg bag', u: 'MT', s: 'Gujarat agrochem units, imports', b: 'Herbicide formulation' },
        { n: '2,4-D Acid / Salts', cas: '94-75-7', g: 'Technical', p: '25 kg bag', u: 'MT', s: 'Gujarat agrochem units', b: 'Herbicide formulation' }
      ]
    },
    {
      id: 'dyes', img: '1770999131111-590d9eaadcdb', name: 'Dyes, Pigments & Intermediates', short: 'Dyes & Pigments', color: '#e8505b',
      blurb: 'Straight from the Ahmedabad-Vapi-Ankleshwar dye belt, the largest in India.',
      products: [
        { n: 'Reactive Dyes', cas: 'Various', g: 'HE, ME, Vinyl sulphone types', p: '25 kg drum / bag', u: 'Kg', s: 'Ahmedabad (Vatva, Naroda), Vapi', b: 'Cotton textile processing' },
        { n: 'Disperse Dyes', cas: 'Various', g: 'E, SE, S types', p: '25 kg drum', u: 'Kg', s: 'Ahmedabad, Ankleshwar, Vapi', b: 'Polyester processing (Surat)' },
        { n: 'Phthalocyanine Blue Pigment', cas: '147-14-8', g: 'Alpha, Beta', p: '25 kg bag', u: 'Kg', s: 'Ahmedabad, Vapi pigment units', b: 'Inks, Paints, Plastics' },
        { n: 'Titanium Dioxide', cas: '13463-67-7', g: 'Rutile, Anatase', p: '25 kg bag', u: 'MT', s: 'Kandla / Mundra imports', b: 'Paints, Plastics, Paper' },
        { n: 'Carbon Black', cas: '1333-86-4', g: 'N330, N220, Specialty', p: '25 kg bag, jumbo', u: 'MT', s: 'PCBL Mundra, imports', b: 'Tyres, Rubber goods, Masterbatch' },
        { n: 'H-Acid', cas: '90-20-0', g: '80% min', p: '25 kg bag', u: 'MT', s: 'Ankleshwar, Vapi, Ahmedabad', b: 'Reactive & acid dye makers' },
        { n: 'Vinyl Sulphone Ester', cas: '2494-89-5', g: '90% min', p: '25 kg bag', u: 'MT', s: 'Ahmedabad, Ankleshwar', b: 'Reactive dye makers' },
        { n: 'Beta Naphthol', cas: '135-19-3', g: '99%', p: '25 kg bag', u: 'MT', s: 'Gujarat intermediate units, imports', b: 'Pigments, Dyes, Rubber chemicals' },
        { n: 'Para Nitro Aniline', cas: '100-01-6', g: '99%', p: '25/50 kg bag', u: 'MT', s: 'Gujarat intermediate units', b: 'Dyes, Antioxidants, Pharma' }
      ]
    },
    {
      id: 'water', img: '1533163238111-4a7ced54f2e4', name: 'Water Treatment Chemicals', short: 'Water Treatment', color: '#0aa2e8',
      blurb: 'Coagulants and disinfectants for municipal, ETP and industrial water.',
      products: [
        { n: 'Poly Aluminium Chloride (PAC)', cas: '1327-41-9', g: 'Liquid 10-18%, Powder 30%', p: '25 kg bag, tanker', u: 'MT', s: 'GACL, Gujarat PAC units', b: 'Municipal water, ETPs, Paper' },
        { n: 'Aluminium Sulphate (Alum)', cas: '10043-01-3', g: 'Ferric / Non-ferric', p: '50 kg bag', u: 'MT', s: 'Gujarat alum units', b: 'Water treatment, Paper' },
        { n: 'Ferric Chloride', cas: '7705-08-0', g: 'Liquid 40%', p: 'Tanker, carboy', u: 'MT', s: 'Gujarat chemical units', b: 'ETP, PCB etching' },
        { n: 'Sodium Hypochlorite', cas: '7681-52-9', g: '10-12% available Cl', p: 'Tanker, carboy', u: 'MT', s: 'Chlor-alkali units', b: 'Disinfection, Textile bleaching' },
        { n: 'Bleaching Powder', cas: '7778-54-3', g: '32-35% available Cl', p: '25 kg bag', u: 'MT', s: 'Gujarat producers', b: 'Municipal water, Sanitation' },
        { n: 'Polyelectrolyte (Anionic / Cationic)', cas: '9003-05-8', g: 'Powder, Emulsion', p: '25 kg bag', u: 'Kg', s: 'Gujarat producers, imports', b: 'ETP sludge dewatering, Mining' }
      ]
    },
    {
      id: 'petro', img: '1786532852011-443cba5dc9fe', name: 'Bitumen, Lubricants & Fuels', short: 'Bitumen & Fuels', color: '#f28c28',
      blurb: 'Road bitumen, base oils, waxes and industrial fuels from Gujarat refineries and ports.',
      products: [
        { n: 'Bitumen VG-30', cas: '8052-42-4', g: 'IS 73 VG-30', p: 'Bulk tanker, 150 kg drum', u: 'MT', s: 'IOCL Koyali, Mundra / Kandla imports', b: 'Road contractors, NHAI projects' },
        { n: 'Bitumen VG-40', cas: '8052-42-4', g: 'IS 73 VG-40', p: 'Bulk tanker, drum', u: 'MT', s: 'IOCL Koyali, imports', b: 'Highways, Heavy-traffic roads' },
        { n: 'Bitumen Emulsion (RS / SS)', cas: '8052-42-4', g: 'RS-1, SS-1', p: '200 L drum', u: 'MT', s: 'Gujarat emulsion plants', b: 'Road maintenance, Tack coat' },
        { n: 'Base Oil SN 150 / SN 500', cas: '64742-54-7', g: 'Group I / II', p: 'Tanker, 210 L drum', u: 'KL', s: 'Kandla / Mundra imports', b: 'Lubricant blenders' },
        { n: 'Paraffin Wax', cas: '8002-74-2', g: 'Fully / Semi refined', p: '25 kg slab carton', u: 'MT', s: 'Kandla imports, Ankleshwar', b: 'Candles, Packaging, Rubber' },
        { n: 'Furnace Oil (FO)', cas: '68476-33-5', g: 'IS 1593', p: 'Tanker', u: 'KL', s: 'IOCL Koyali, Reliance, Nayara', b: 'Boilers, Ceramics, Furnaces' },
        { n: 'Light Diesel Oil (LDO)', cas: '68476-34-6', g: 'IS 15770', p: 'Tanker', u: 'KL', s: 'Gujarat refineries', b: 'Industrial burners, DG sets' },
        { n: 'Petroleum Coke', cas: '64741-79-3', g: 'Fuel grade', p: 'Bulk truck', u: 'MT', s: 'Reliance Jamnagar, Nayara Vadinar', b: 'Cement, Lime kilns' },
        { n: 'Imported Steam Coal', cas: '—', g: 'Indonesian, SA (GAR 4200-6000)', p: 'Bulk truck / rake', u: 'MT', s: 'Mundra, Kandla, Navlakhi ports', b: 'Ceramics (Morbi), Textile boilers, Brick kilns' }
      ]
    }
  ],

  // Buyer industries / clusters shown on the site
  clusters: [
    { name: 'Ankleshwar & Panoli', type: 'Chemical, dye & pharma GIDC', buys: 'Solvents, acids, intermediates' },
    { name: 'Dahej PCPIR (Bharuch)', type: 'Petrochemical & specialty chemicals', buys: 'Bulk chemicals, solvents' },
    { name: 'Vapi & Sarigam', type: 'Dyes, pigments, paper, pharma', buys: 'Intermediates, acids, caustic' },
    { name: 'Vatva, Naroda & Odhav (Ahmedabad)', type: 'Dyes, pharma, engineering', buys: 'Dye intermediates, solvents' },
    { name: 'Vadodara, Nandesari & Halol', type: 'Chemicals, polymers, auto', buys: 'Polymers, solvents, carbon black' },
    { name: 'Surat, Sachin & Palsana', type: 'Polyester textile processing', buys: 'Disperse dyes, caustic, H2O2' },
    { name: 'Morbi', type: 'Ceramic tiles & sanitaryware', buys: 'Coal, pet coke, chemicals for glaze' },
    { name: 'Rajkot & Jamnagar', type: 'Engineering, brass, refinery', buys: 'Acids, lubricants, fuels' }
  ]
};
