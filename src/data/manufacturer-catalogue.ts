export type VehicleManufacturer = {
  name: string;
  country: string;
  aliases: string[];
  models: string[];
};

/**
 * Curated starter catalogue for vehicle entry and search.
 * This editorial list is broad, searchable and extensible, but is not exhaustive.
 * It is project-authored rather than imported from an external vehicle dataset.
 */
export const manufacturerCatalogue: VehicleManufacturer[] = [
  { name: "Acura", country: "United States / Japan", aliases: ["Honda Acura"], models: ["Integra", "TLX", "MDX", "RDX", "ZDX"] },
  { name: "Aion", country: "China", aliases: ["GAC Aion", "GAC New Energy"], models: ["Y", "V", "S", "LX", "Hyper GT"] },
  { name: "Alfa Romeo", country: "Italy", aliases: ["Alfa-Romeo"], models: ["Giulia", "Stelvio", "Tonale", "Junior", "4C"] },
  { name: "Alpine", country: "France", aliases: [], models: ["A110", "A290", "A390"] },
  { name: "Aston Martin", country: "United Kingdom", aliases: ["Aston-Martin"], models: ["Vantage", "DB12", "DBX", "Vanquish", "Valhalla"] },
  { name: "Audi", country: "Germany", aliases: [], models: ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "e-tron", "Q4 e-tron"] },
  { name: "Aurus", country: "Russia", aliases: [], models: ["Senat", "Komendant", "Arsenal"] },
  { name: "BAIC", country: "China", aliases: ["Beijing Automotive", "Beijing Auto"], models: ["X35", "X55", "X7", "BJ40", "BJ60"] },
  { name: "Baojun", country: "China", aliases: [], models: ["Yep", "KiWi EV", "510", "530", "310"] },
  { name: "Bentley", country: "United Kingdom", aliases: [], models: ["Continental GT", "Flying Spur", "Bentayga"] },
  { name: "BMW", country: "Germany", aliases: ["Bayerische Motoren Werke"], models: ["1 Series", "2 Series", "3 Series", "4 Series", "5 Series", "7 Series", "X1", "X3", "X5", "X7", "i4", "i5", "i7", "iX"] },
  { name: "Borgward", country: "Germany", aliases: [], models: ["BX5", "BX7", "BX3"] },
  { name: "Brilliance", country: "China", aliases: ["Brilliance Auto"], models: ["V3", "V5", "V7", "H530"] },
  { name: "Bugatti", country: "France", aliases: [], models: ["Chiron", "Divo", "Bolide", "Tourbillon"] },
  { name: "Buick", country: "United States", aliases: [], models: ["Encore", "Envision", "Enclave", "Electra E5"] },
  { name: "BYD", country: "China", aliases: ["Build Your Dreams", "BYD Auto"], models: ["Atto 3", "Dolphin", "Seal", "Han", "Tang", "Song Plus", "Sealion 7", "M6"] },
  { name: "Cadillac", country: "United States", aliases: [], models: ["CT4", "CT5", "Escalade", "XT4", "XT5", "Lyriq", "Optiq"] },
  { name: "Changan", country: "China", aliases: ["Chana"], models: ["Alsvin", "CS35 Plus", "CS55 Plus", "CS75 Plus", "UNI-T", "Deepal S07", "Lumin"] },
  { name: "Chery", country: "China", aliases: ["Chery Automobile"], models: ["Tiggo 4", "Tiggo 7", "Tiggo 8", "Arrizo 5", "Arrizo 8", "Omoda 5", "Jaecoo 7"] },
  { name: "Chevrolet", country: "United States", aliases: ["Chevy"], models: ["Spark", "Onix", "Malibu", "Trailblazer", "Equinox", "Tahoe", "Silverado", "Bolt EV"] },
  { name: "Chrysler", country: "United States", aliases: [], models: ["300", "Pacifica", "Voyager"] },
  { name: "Citroën", country: "France", aliases: ["Citroen"], models: ["C3", "C3 Aircross", "C4", "C5 Aircross", "Berlingo", "Ami"] },
  { name: "Cupra", country: "Spain", aliases: ["SEAT Cupra"], models: ["Born", "Formentor", "Leon", "Tavascan"] },
  { name: "Dacia", country: "Romania", aliases: [], models: ["Sandero", "Duster", "Jogger", "Spring", "Logan"] },
  { name: "Daihatsu", country: "Japan", aliases: [], models: ["Mira", "Move", "Rocky", "Terios", "Xenia", "Gran Max"] },
  { name: "Dodge", country: "United States", aliases: [], models: ["Charger", "Durango", "Hornet", "Challenger"] },
  { name: "Dongfeng", country: "China", aliases: ["Dong Feng", "DFM"], models: ["Aeolus Yixuan", "Forthing T5", "Nano Box", "Rich 6", "Voyah Free"] },
  { name: "DS Automobiles", country: "France", aliases: ["DS", "DS Automobiles"], models: ["DS 3", "DS 4", "DS 7", "DS 9", "N°8"] },
  { name: "FAW", country: "China", aliases: ["First Automotive Works"], models: ["Bestune T77", "Bestune T99", "Jiefang J6", "J6P"] },
  { name: "Ferrari", country: "Italy", aliases: [], models: ["296 GTB", "296 GTS", "Roma", "Purosangue", "SF90 Stradale", "12Cilindri"] },
  { name: "Fiat", country: "Italy", aliases: [], models: ["500", "500e", "Panda", "Tipo", "Doblo", "Fastback"] },
  { name: "Fisker", country: "United States", aliases: [], models: ["Ocean", "Karma"] },
  { name: "Ford", country: "United States", aliases: [], models: ["Fiesta", "Focus", "Mustang", "Escape", "Explorer", "Everest", "Ranger", "F-150", "Transit", "Mustang Mach-E"] },
  { name: "Foton", country: "China", aliases: ["Foton Motor"], models: ["Tunland", "View CS2", "Toano", "Aumark", "Gratour"] },
  { name: "GAC Motor", country: "China", aliases: ["GAC", "Guangzhou Automobile"], models: ["GS3", "GS4", "GS8", "Empow", "Aion Y"] },
  { name: "Geely", country: "China", aliases: ["Geely Auto"], models: ["Coolray", "Atlas", "Monjaro", "Emgrand", "Geometry C", "Galaxy E5"] },
  { name: "Genesis", country: "South Korea", aliases: [], models: ["G70", "G80", "G90", "GV60", "GV70", "GV80"] },
  { name: "GMC", country: "United States", aliases: [], models: ["Terrain", "Acadia", "Yukon", "Sierra", "Hummer EV"] },
  { name: "Great Wall Motors", country: "China", aliases: ["GWM", "Great Wall", "Great Wall Motor"], models: ["Haval H6", "Haval Jolion", "Poer", "Cannon", "Ora 03", "Tank 300", "Tank 500"] },
  { name: "Haval", country: "China", aliases: ["Haval by GWM"], models: ["Jolion", "H6", "H6 GT", "Dargo", "H9", "H7"] },
  { name: "Holden", country: "Australia", aliases: [], models: ["Commodore", "Colorado", "Trax", "Equinox", "Acadia"] },
  { name: "Honda", country: "Japan", aliases: [], models: ["Civic", "Accord", "Fit", "City", "HR-V", "CR-V", "Pilot", "BR-V", "Jazz", "e:Ny1"] },
  { name: "Hongqi", country: "China", aliases: ["Red Flag"], models: ["H5", "H6", "H9", "HS3", "HS5", "E-HS9"] },
  { name: "Hyundai", country: "South Korea", aliases: [], models: ["i10", "i20", "Elantra", "Sonata", "Venue", "Creta", "Tucson", "Santa Fe", "Palisade", "Ioniq 5", "Ioniq 6", "Staria"] },
  { name: "Ineos", country: "United Kingdom", aliases: ["INEOS Automotive"], models: ["Grenadier", "Quartermaster"] },
  { name: "Infiniti", country: "Japan", aliases: ["Nissan Infiniti"], models: ["Q50", "QX50", "QX55", "QX60", "QX80"] },
  { name: "Isuzu", country: "Japan", aliases: [], models: ["D-Max", "MU-X", "N-Series", "F-Series"] },
  { name: "JAC", country: "China", aliases: ["JAC Motors", "Jianghuai"], models: ["JS2", "JS4", "JS6", "T8", "T9", "E-JS4"] },
  { name: "Jaguar", country: "United Kingdom", aliases: [], models: ["XE", "XF", "F-Pace", "E-Pace", "I-Pace", "F-Type"] },
  { name: "Jeep", country: "United States", aliases: [], models: ["Wrangler", "Grand Cherokee", "Compass", "Renegade", "Gladiator", "Avenger"] },
  { name: "Jetour", country: "China", aliases: [], models: ["Dashing", "X70", "X70 Plus", "X90 Plus", "T2"] },
  { name: "KGM", country: "South Korea", aliases: ["KG Mobility", "SsangYong"], models: ["Tivoli", "Korando", "Torres", "Rexton", "Musso"] },
  { name: "Kia", country: "South Korea", aliases: [], models: ["Picanto", "Rio", "Cerato", "K3", "Seltos", "Sportage", "Sorento", "Carnival", "EV3", "EV6", "EV9"] },
  { name: "Koenigsegg", country: "Sweden", aliases: [], models: ["Jesko", "Gemera", "CC850", "Regera"] },
  { name: "Lada", country: "Russia", aliases: ["AvtoVAZ"], models: ["Granta", "Vesta", "Niva Travel", "Niva Legend", "Largus"] },
  { name: "Lamborghini", country: "Italy", aliases: [], models: ["Huracán", "Urus", "Revuelto", "Temerario"] },
  { name: "Lancia", country: "Italy", aliases: [], models: ["Ypsilon", "Delta", "Gamma"] },
  { name: "Land Rover", country: "United Kingdom", aliases: ["Land-Rover"], models: ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Sport", "Range Rover Velar", "Range Rover Evoque"] },
  { name: "Leapmotor", country: "China", aliases: [], models: ["T03", "C10", "C16", "C11"] },
  { name: "Lexus", country: "Japan", aliases: [], models: ["IS", "ES", "LS", "LBX", "UX", "NX", "RX", "GX", "LX", "RZ"] },
  { name: "Li Auto", country: "China", aliases: ["Li Xiang", "Lixiang"], models: ["L6", "L7", "L8", "L9", "Mega"] },
  { name: "Lincoln", country: "United States", aliases: [], models: ["Corsair", "Nautilus", "Aviator", "Navigator"] },
  { name: "Lotus", country: "United Kingdom", aliases: [], models: ["Emira", "Eletre", "Emeya", "Evija"] },
  { name: "Lucid", country: "United States", aliases: ["Lucid Motors"], models: ["Air", "Gravity"] },
  { name: "Mahindra", country: "India", aliases: ["Mahindra & Mahindra"], models: ["XUV 3XO", "XUV 700", "Scorpio-N", "Thar", "Bolero", "BE 6", "XEV 9e"] },
  { name: "Maruti Suzuki", country: "India", aliases: ["Maruti", "Maruti-Suzuki"], models: ["Swift", "Baleno", "Dzire", "Brezza", "Fronx", "Ertiga", "Grand Vitara", "Jimny", "Wagon R"] },
  { name: "Maserati", country: "Italy", aliases: [], models: ["Ghibli", "Quattroporte", "Levante", "Grecale", "GranTurismo", "GranCabrio", "MC20"] },
  { name: "Maxus", country: "China", aliases: ["LDV", "SAIC Maxus"], models: ["D60", "G50", "G90", "T60", "T90", "Deliver 9", "eDeliver 3"] },
  { name: "Mazda", country: "Japan", aliases: [], models: ["Mazda2", "Mazda3", "Mazda6", "CX-3", "CX-5", "CX-60", "CX-80", "BT-50", "MX-5"] },
  { name: "McLaren", country: "United Kingdom", aliases: [], models: ["Artura", "750S", "GTS", "765LT", "Senna"] },
  { name: "Mercedes-Benz", country: "Germany", aliases: ["Mercedes Benz", "Mercedes", "MB"], models: ["A-Class", "C-Class", "E-Class", "S-Class", "GLA", "GLC", "GLE", "GLS", "G-Class", "EQE", "EQS", "Sprinter", "V-Class"] },
  { name: "Mercury", country: "United States", aliases: [], models: ["Grand Marquis", "Mountaineer", "Milan", "Sable"] },
  { name: "MG", country: "United Kingdom / China", aliases: ["Morris Garages", "MG Motor"], models: ["MG3", "MG4", "MG5", "ZS", "HS", "One", "Cyberster", "Extender"] },
  { name: "Mini", country: "United Kingdom / Germany", aliases: ["MINI"], models: ["Cooper", "Countryman", "Clubman", "Aceman", "Convertible"] },
  { name: "Mitsubishi", country: "Japan", aliases: ["Mitsubishi Motors"], models: ["Mirage", "Attrage", "ASX", "Eclipse Cross", "Outlander", "Pajero Sport", "L200", "Xpander"] },
  { name: "Neta", country: "China", aliases: ["Hozon Auto"], models: ["Aya", "X", "S", "GT"] },
  { name: "NIO", country: "China", aliases: [], models: ["ET5", "ET7", "ES6", "ES8", "EL6", "EL7", "EL8", "EC6", "EC7"] },
  { name: "Nissan", country: "Japan", aliases: [], models: ["Micra", "Note", "Almera", "Sentra", "Sylphy", "Altima", "X-Trail", "Qashqai", "Juke", "Patrol", "Navara", "Leaf", "Ariya", "Serena"] },
  { name: "Opel", country: "Germany", aliases: ["Vauxhall Opel"], models: ["Corsa", "Astra", "Mokka", "Crossland", "Grandland", "Combo", "Zafira"] },
  { name: "Pagani", country: "Italy", aliases: [], models: ["Huayra", "Utopia", "Zonda"] },
  { name: "Perodua", country: "Malaysia", aliases: [], models: ["Axia", "Bezza", "Myvi", "Ativa", "Aruz", "Alza"] },
  { name: "Peugeot", country: "France", aliases: [], models: ["208", "2008", "308", "3008", "408", "5008", "Landtrek", "Partner"] },
  { name: "Polestar", country: "Sweden", aliases: [], models: ["Polestar 2", "Polestar 3", "Polestar 4"] },
  { name: "Pontiac", country: "United States", aliases: [], models: ["Firebird", "GTO", "Grand Prix", "Vibe"] },
  { name: "Porsche", country: "Germany", aliases: [], models: ["718", "911", "Taycan", "Panamera", "Macan", "Cayenne"] },
  { name: "Proton", country: "Malaysia", aliases: [], models: ["Saga", "Persona", "Iriz", "X50", "X70", "X90", "S70"] },
  { name: "RAM", country: "United States", aliases: ["Ram Trucks", "Dodge Ram"], models: ["1500", "2500", "3500", "ProMaster"] },
  { name: "Renault", country: "France", aliases: [], models: ["Clio", "Captur", "Megane", "Arkana", "Duster", "Koleos", "Kangoo", "Master", "Zoe", "5 E-Tech"] },
  { name: "Rivian", country: "United States", aliases: [], models: ["R1T", "R1S", "R2", "R3"] },
  { name: "Roewe", country: "China", aliases: ["Roewe Auto"], models: ["i5", "i6", "RX5", "RX9", "D7"] },
  { name: "Rolls-Royce", country: "United Kingdom", aliases: ["Rolls Royce", "RollsRoyce"], models: ["Ghost", "Phantom", "Cullinan", "Spectre", "Dawn", "Wraith"] },
  { name: "Rover", country: "United Kingdom", aliases: [], models: ["75", "45", "25", "Streetwise"] },
  { name: "Saab", country: "Sweden", aliases: [], models: ["9-3", "9-5", "900", "9000"] },
  { name: "SAIC", country: "China", aliases: ["SAIC Motor"], models: ["Roewe RX5", "Roewe D7", "Maxus D90", "Maxus T90"] },
  { name: "Samsung", country: "South Korea", aliases: ["Renault Samsung Motors"], models: ["SM3", "SM5", "SM6", "QM6", "XM3"] },
  { name: "SEAT", country: "Spain", aliases: [], models: ["Ibiza", "Leon", "Arona", "Ateca", "Tarraco"] },
  { name: "Skoda", country: "Czech Republic", aliases: ["Škoda", "Skoda Auto"], models: ["Fabia", "Scala", "Octavia", "Superb", "Kamiq", "Karoq", "Kodiaq", "Enyaq"] },
  { name: "Smart", country: "Germany / China", aliases: ["smart"], models: ["#1", "#3", "ForTwo", "ForFour"] },
  { name: "Subaru", country: "Japan", aliases: [], models: ["Impreza", "Legacy", "Outback", "Forester", "Crosstrek", "Ascent", "WRX", "Solterra"] },
  { name: "Suzuki", country: "Japan", aliases: [], models: ["Swift", "Baleno", "Ciaz", "Fronx", "Vitara", "Jimny", "Ertiga", "XL6", "S-Cross"] },
  { name: "Tata", country: "India", aliases: ["Tata Motors"], models: ["Tiago", "Tigor", "Punch", "Nexon", "Harrier", "Safari", "Curvv", "Nexon EV"] },
  { name: "Tesla", country: "United States", aliases: [], models: ["Model 3", "Model S", "Model X", "Model Y", "Cybertruck", "Roadster"] },
  { name: "Toyota", country: "Japan", aliases: [], models: ["Yaris", "Corolla", "Camry", "Crown", "RAV4", "Harrier", "Highlander", "Land Cruiser", "Prado", "Hilux", "Fortuner", "HiAce", "bZ4X", "Vitz", "Aqua"] },
  { name: "VinFast", country: "Vietnam", aliases: [], models: ["VF 3", "VF 5", "VF 6", "VF 7", "VF 8", "VF 9", "Limo Green"] },
  { name: "Volkswagen", country: "Germany", aliases: ["VW", "Volkswagen Group"], models: ["Polo", "Golf", "Jetta", "Passat", "Tiguan", "Touareg", "T-Cross", "T-Roc", "ID.3", "ID.4", "ID. Buzz", "Amarok", "Transporter"] },
  { name: "Volvo", country: "Sweden", aliases: [], models: ["S60", "S90", "V60", "V90", "XC40", "XC60", "XC90", "EX30", "EX40", "EX90"] },
  { name: "Wuling", country: "China", aliases: ["SGMW", "SAIC-GM-Wuling"], models: ["Hongguang Mini EV", "Air EV", "Bingo", "Almaz", "Cortez"] },
  { name: "XPeng", country: "China", aliases: ["Xpeng", "Xiaopeng Motors"], models: ["G3", "G6", "G9", "P5", "P7", "X9"] },
  { name: "Zeekr", country: "China", aliases: [], models: ["001", "007", "009", "X", "7X"] },
  { name: "Zotye", country: "China", aliases: [], models: ["T300", "T600", "SR9", "E200"] },
  { name: "Agrale", country: "Brazil", aliases: [], models: ["Marruá", "A10000", "A8700"] },
  { name: "Ashok Leyland", country: "India", aliases: [], models: ["Dost", "Partner", "Bada Dost", "Viking", "Urbibus"] },
  { name: "Bajaj", country: "India", aliases: ["Bajaj Auto"], models: ["Qute", "Maxima", "RE", "Chetak"] },
  { name: "CMC", country: "Taiwan", aliases: ["China Motor Corporation"], models: ["Veryca", "Zinger", "J Space"] },
  { name: "Eicher", country: "India", aliases: ["Eicher Motors"], models: ["Pro 2049", "Pro 3015", "Skyline"] },
  { name: "Esemka", country: "Indonesia", aliases: [], models: ["Bima", "Garuda"] },
  { name: "IKCO", country: "Iran", aliases: ["Iran Khodro"], models: ["Tara", "Dena", "Samand", "Runna"] },
  { name: "Karsan", country: "Turkey", aliases: [], models: ["e-JEST", "e-ATAK", "e-ATA"] },
  { name: "Luxgen", country: "Taiwan", aliases: ["LUXGEN"], models: ["U6", "URX", "n7"] },
  { name: "Otokar", country: "Turkey", aliases: [], models: ["Sultan", "Atlas", "Kent", "e-Kent"] },
  { name: "SAIPA", country: "Iran", aliases: ["Saipa"], models: ["Shahin", "Quick", "Saina", "Atlas"] },
  { name: "Thai Rung", country: "Thailand", aliases: ["Thai Rung Union Car"], models: ["TR Transformer", "Adventure Master"] },
  { name: "Tofas", country: "Turkey", aliases: ["Tofaş"], models: ["Egea", "Fiorino", "Doblo"] },
  { name: "Togg", country: "Turkey", aliases: ["Türkiye'nin Otomobili"], models: ["T10X", "T10F"] },
];

export const homepageFeaturedManufacturers = ["Toyota", "Mercedes-Benz", "BMW", "Honda", "BYD", "Porsche"];

export function normalizeCatalogueName(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().replace(/[^a-z0-9]/g, "");
}

export function searchManufacturers(query: string, catalogue = manufacturerCatalogue) {
  const normalizedQuery = normalizeCatalogueName(query);
  if (!normalizedQuery) return catalogue;
  return catalogue.filter((manufacturer) => [manufacturer.name, ...manufacturer.aliases]
    .some((name) => normalizeCatalogueName(name).includes(normalizedQuery)));
}

export function findManufacturer(value: string, catalogue = manufacturerCatalogue) {
  const normalizedValue = normalizeCatalogueName(value);
  return catalogue.find((manufacturer) => [manufacturer.name, ...manufacturer.aliases]
    .some((name) => normalizeCatalogueName(name) === normalizedValue));
}

export function getManufacturerModels(value: string, catalogue = manufacturerCatalogue) {
  return findManufacturer(value, catalogue)?.models ?? [];
}

export function validateManufacturerCatalogue(catalogue = manufacturerCatalogue) {
  const identifiers = new Map<string, string>();
  const errors: string[] = [];
  for (const manufacturer of catalogue) {
    for (const variant of [manufacturer.name, ...manufacturer.aliases]) {
      const key = normalizeCatalogueName(variant);
      const previous = identifiers.get(key);
      if (!key || (previous && previous !== manufacturer.name)) {
        errors.push(`Duplicate or empty manufacturer spelling "${variant}" (${manufacturer.name}${previous ? ` / ${previous}` : ""}).`);
      } else identifiers.set(key, manufacturer.name);
    }
    const modelKeys = new Set<string>();
    for (const model of manufacturer.models) {
      const key = normalizeCatalogueName(model);
      if (!key || modelKeys.has(key)) errors.push(`Duplicate or empty model "${model}" for ${manufacturer.name}.`);
      modelKeys.add(key);
    }
  }
  return errors;
}
