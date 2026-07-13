import fs from 'fs';

async function fetchLocations() {
  // We'll query Wikidata for 50 diverse items that have an image and coordinates.
  // Using different types: monuments (Q4989906), tourist attractions (Q570116), cities (Q515)
  const query = `
    SELECT ?item ?itemLabel ?coord ?image
    WHERE {
      { ?item wdt:P31 wd:Q570116. }
      UNION
      { ?item wdt:P31 wd:Q4989906. }
      UNION
      { ?item wdt:P31 wd:Q515. }
      ?item wdt:P625 ?coord.
      ?item wdt:P18 ?image.
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    LIMIT 100
  `;

  const url = `https://query.wikidata.org/sparql?query=${encodeURIComponent(query)}`;
  
  console.log("Fetching from Wikidata...");
  const response = await fetch(url, {
    headers: {
      'Accept': 'application/sparql-results+json',
      'User-Agent': 'GeoQuestScraper/1.0 (test@example.com)'
    }
  });

  if (!response.ok) {
    console.error("Failed to fetch data:", response.statusText);
    return;
  }

  const data = await response.json();
  const bindings = data.results.bindings;
  
  const locations = [];
  
  // Shuffle array
  bindings.sort(() => 0.5 - Math.random());
  
  let i = 1;
  for (const binding of bindings) {
    if (locations.length >= 40) break;
    
    // Parse POINT(lng lat)
    const coordStr = binding.coord.value;
    const match = coordStr.match(/Point\(([-\d.]+) ([-\d.]+)\)/);
    if (!match) continue;
    
    const lng = parseFloat(match[1]);
    const lat = parseFloat(match[2]);
    
    let imageUrl = binding.image.value;
    // Wikidata image URL format: http://commons.wikimedia.org/wiki/Special:FilePath/Filename.jpg
    // We can add ?width=1200 to get a reasonably sized thumbnail and avoid loading original huge images
    imageUrl = imageUrl.replace("http://", "https://") + "?width=1200";

    const label = binding.itemLabel ? binding.itemLabel.value : "Unknown";
    
    locations.push({
      id: `loc_${i.toString().padStart(3, '0')}`,
      imageUrl: imageUrl,
      lat: lat,
      lng: lng,
      attribution: `Wikimedia Commons / ${label}`
    });
    i++;
  }

  fs.writeFileSync('src/data/locations.json', JSON.stringify(locations, null, 2));
  console.log(`Saved ${locations.length} locations to src/data/locations.json`);
}

fetchLocations().catch(console.error);
