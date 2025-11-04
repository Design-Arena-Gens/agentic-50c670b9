import './globals.css'

interface Museum {
  name: string;
  country: string;
  city: string;
  notableArtifacts: string[];
  description: string;
  acquisitionPeriod: string;
}

const museums: Museum[] = [
  {
    name: "British Museum",
    country: "United Kingdom",
    city: "London",
    acquisitionPeriod: "1860-1900",
    notableArtifacts: [
      "Admonitions Scroll (seized during Boxer Rebellion, 1900)",
      "Dunhuang manuscripts and paintings (taken by Aurel Stein, 1907)",
      "Old Summer Palace treasures (looted during Second Opium War, 1860)",
      "Bronze vessels from Chinese temples",
      "Tang Dynasty ceramics"
    ],
    description: "Houses approximately 23,000 Chinese objects, many acquired during the Opium Wars and Boxer Rebellion."
  },
  {
    name: "Musée Guimet",
    country: "France",
    city: "Paris",
    acquisitionPeriod: "1860-1920",
    notableArtifacts: [
      "Old Summer Palace bronze animal heads",
      "Dunhuang Buddhist manuscripts and paintings",
      "Imperial court artifacts from the Forbidden City",
      "Ancient jade burial suits",
      "Tang Dynasty Buddhist sculptures"
    ],
    description: "Contains over 20,000 Chinese artifacts, with significant collections from military expeditions and colonial acquisitions."
  },
  {
    name: "Victoria and Albert Museum",
    country: "United Kingdom",
    city: "London",
    acquisitionPeriod: "1860-1910",
    notableArtifacts: [
      "Old Summer Palace porcelain and jade",
      "Imperial Chinese textiles and robes",
      "Qing Dynasty court furniture",
      "Ming Dynasty cloisonné",
      "Buddhist temple sculptures"
    ],
    description: "Holds extensive Chinese collections acquired through colonial trade and military campaigns."
  },
  {
    name: "Musée du Louvre",
    country: "France",
    city: "Paris",
    acquisitionPeriod: "1860-1920",
    notableArtifacts: [
      "Old Summer Palace treasures",
      "Ancient Chinese bronzes",
      "Imperial jade carvings",
      "Buddhist temple artifacts",
      "Ancient Chinese ceramics"
    ],
    description: "Features significant Chinese collections obtained during French colonial expeditions."
  },
  {
    name: "Museum für Asiatische Kunst",
    country: "Germany",
    city: "Berlin",
    acquisitionPeriod: "1900-1920",
    notableArtifacts: [
      "Boxer Rebellion spoils",
      "Dunhuang cave paintings and manuscripts",
      "Buddhist temple sculptures",
      "Ancient Chinese bronzes",
      "Tang Dynasty ceramics"
    ],
    description: "Contains artifacts acquired during German colonial presence in China and expeditions to Dunhuang."
  },
  {
    name: "Royal Ontario Museum",
    country: "Canada",
    city: "Toronto",
    acquisitionPeriod: "1900-1930",
    notableArtifacts: [
      "Temple of Heaven architectural elements",
      "Buddhist cave temple murals",
      "Ming Dynasty tomb artifacts",
      "Imperial court objects",
      "Ancient bronzes and jades"
    ],
    description: "Acquired Chinese collections through purchases from dealers who obtained items during periods of instability in China."
  },
  {
    name: "Rijksmuseum",
    country: "Netherlands",
    city: "Amsterdam",
    acquisitionPeriod: "1860-1920",
    notableArtifacts: [
      "Chinese export porcelain",
      "Imperial court artifacts",
      "Buddhist sculptures",
      "Ancient Chinese paintings",
      "Qing Dynasty decorative arts"
    ],
    description: "Houses Chinese objects acquired through Dutch colonial networks in East Asia."
  },
  {
    name: "Metropolitan Museum of Art",
    country: "United States",
    city: "New York",
    acquisitionPeriod: "1900-1940",
    notableArtifacts: [
      "Old Summer Palace artifacts",
      "Dunhuang cave murals",
      "Chinese Buddhist temple sculptures",
      "Ancient Chinese bronzes",
      "Imperial court paintings"
    ],
    description: "Extensive Chinese collections purchased from dealers during China's turbulent early 20th century period."
  },
  {
    name: "Ethnological Museum of Berlin",
    country: "Germany",
    city: "Berlin",
    acquisitionPeriod: "1900-1920",
    notableArtifacts: [
      "Boxer Rebellion cultural objects",
      "Ethnic minority artifacts from colonial expeditions",
      "Buddhist temple items",
      "Ancient ritual bronzes"
    ],
    description: "Collections obtained during German military and scientific expeditions in China."
  },
  {
    name: "Château de Fontainebleau",
    country: "France",
    city: "Fontainebleau",
    acquisitionPeriod: "1860-1870",
    notableArtifacts: [
      "Old Summer Palace treasures gifted to Napoleon III",
      "Imperial Chinese porcelain",
      "Jade carvings",
      "Qing Dynasty court objects"
    ],
    description: "Direct recipient of looted treasures from the 1860 destruction of the Old Summer Palace."
  },
  {
    name: "Världskulturmuseet",
    country: "Sweden",
    city: "Gothenburg",
    acquisitionPeriod: "1900-1930",
    notableArtifacts: [
      "Chinese Buddhist artifacts",
      "Ancient ceramics",
      "Temple sculptures",
      "Ethnographic collections from China"
    ],
    description: "Swedish collections from early 20th century expeditions and colonial-era acquisitions."
  },
  {
    name: "National Museum of Denmark",
    country: "Denmark",
    city: "Copenhagen",
    acquisitionPeriod: "1900-1920",
    notableArtifacts: [
      "Chinese archaeological objects",
      "Buddhist temple items",
      "Ancient bronzes",
      "Qing Dynasty artifacts"
    ],
    description: "Collections from Danish diplomatic and commercial presence in China during colonial period."
  }
];

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>European Museums: Chinese Cultural Artifacts (1860-1940)</h1>
        <p className="subtitle">
          Documentation of Chinese cultural heritage removed during the Opium Wars, Boxer Rebellion,
          and colonial expeditions of the 19th-20th centuries
        </p>
      </header>

      <div className="context-section">
        <h2>Historical Context</h2>
        <p>
          During the 19th and early 20th centuries, numerous Chinese cultural artifacts were removed
          from China during military conflicts, colonial expeditions, and periods of political instability.
          Key events include:
        </p>
        <ul>
          <li><strong>Second Opium War (1856-1860)</strong>: Looting of the Old Summer Palace (Yuanmingyuan) by British and French forces</li>
          <li><strong>Boxer Rebellion (1900)</strong>: Eight-Nation Alliance troops seized artifacts during the occupation of Beijing</li>
          <li><strong>Archaeological Expeditions (1900-1920s)</strong>: Removal of manuscripts, paintings, and sculptures from Dunhuang caves and other sites</li>
          <li><strong>Political Instability (1911-1949)</strong>: Sale and removal of artifacts during China's Republican period and civil conflicts</li>
        </ul>
      </div>

      <div className="museums-grid">
        {museums.map((museum, index) => (
          <div key={index} className="museum-card">
            <div className="museum-header">
              <h2>{museum.name}</h2>
              <p className="location">{museum.city}, {museum.country}</p>
            </div>
            <div className="museum-body">
              <p className="period"><strong>Acquisition Period:</strong> {museum.acquisitionPeriod}</p>
              <p className="description">{museum.description}</p>
              <div className="artifacts">
                <h3>Notable Artifacts:</h3>
                <ul>
                  {museum.notableArtifacts.map((artifact, i) => (
                    <li key={i}>{artifact}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>
          <strong>Note:</strong> This information is compiled for educational and historical documentation purposes.
          Many of these institutions have acknowledged the colonial origins of their collections, and discussions
          continue regarding the repatriation of cultural artifacts.
        </p>
      </footer>
    </div>
  );
}
