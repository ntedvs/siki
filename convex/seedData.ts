// Seed content for the UI clone. `html` strings are trusted, hand-authored
// markup rendered verbatim by the article renderer. Internal links use the
// form <a href="/wiki/Slug">…</a> and are intercepted by the client router.

type SeedArticle = {
  slug: string
  title: string
  subtitle?: string
  lead: string
  blocks: Array<{
    level?: number
    id?: string
    heading?: string
    html?: string
  }>
  infobox?: {
    title: string
    image?: string
    caption?: string
    rows: Array<{ section?: string; label?: string; value?: string }>
  }
  categories: string[]
  lastModified: string
}

const link = (slug: string, text?: string) =>
  `<a href="/wiki/${slug}">${text ?? slug.replace(/_/g, " ")}</a>`

export const SEED_ARTICLES: SeedArticle[] = [
  {
    slug: "Earth",
    title: "Earth",
    lead:
      `<p><b>Earth</b> is the third ${link("Planet", "planet")} from the ${link("Sun")} and the only ${link("Astronomical_object", "astronomical object")} known to harbor ${link("Life", "life")}. This is enabled by Earth being an ${link("Ocean_world", "ocean world")}, the only one in the ${link("Solar_System", "Solar System")} sustaining ${link("Liquid_water", "liquid surface water")}. Almost all of Earth's water is contained in its global ocean, covering 70.8% of Earth's ${link("Crust_(geology)", "crust")}. The remaining 29.2% of Earth's crust is land, most of which is located in the form of continental landmasses within Earth's land hemisphere.</p>` +
      `<p>Earth's land hosts a wide array of ${link("Ecosystem", "ecosystems")}, supported by an ${link("Atmosphere_of_Earth", "atmosphere")} rich in oxygen. Most of Earth's polar regions are covered in ice. Earth's outer layer is divided into several rigid ${link("Plate_tectonics", "tectonic plates")} that migrate across the surface over many millions of years, while its interior remains active with a solid iron inner core, a liquid outer core that generates Earth's ${link("Magnetic_field", "magnetic field")}, and a ${link("Mantle_(geology)", "mantle")} of slowly flowing rock.</p>`,
    blocks: [
      { level: 2, id: "Etymology", heading: "Etymology" },
      {
        html: `<p>The ${link("Modern_English", "Modern English")} word <i>Earth</i> developed, via Middle English, from an Old English noun most often spelled <i>eorðe</i>. It has cognates in every Germanic language, and their ancestral root has been reconstructed as <i>*erþō</i>. In its earliest attestation, the word <i>eorðe</i> was already being used to translate the many senses of Latin <i>terra</i> and Greek <i>gē</i>: the ground, its soil, dry land, the human world, the surface of the world (including the sea), and the globe itself.</p>`,
      },
      { level: 2, id: "Natural_history", heading: "Natural history" },
      {
        level: 3,
        id: "Formation",
        heading: "Formation",
      },
      {
        html: `<p>The oldest material found in the Solar System is dated to 4.5682<sup>+0.0002</sup><sub>−0.0004</sub> billion years ago (Gya). By 4.54±0.04 Gya the primordial Earth had formed. The bodies in the Solar System formed and evolved with the Sun. In theory, a ${link("Solar_nebula", "solar nebula")} partitions a volume out of a ${link("Molecular_cloud", "molecular cloud")} by gravitational collapse, which begins to spin and flatten into a circumstellar disk, and then the planets grow out of that disk with the Sun.</p>`,
      },
      {
        html: `<p>A nebula contains gas, ice grains, and dust (including primordial ${link("Nuclide", "nuclides")}). According to ${link("Nebular_hypothesis", "nebular theory")}, ${link("Planetesimal", "planetesimals")} formed by accretion, with the primordial Earth being estimated as likely taking anywhere from 70 to 100 million years to form.</p>`,
      },
      { level: 2, id: "Physical_characteristics", heading: "Physical characteristics" },
      {
        level: 3,
        id: "Shape",
        heading: "Shape",
      },
      {
        html: `<p>Earth has a rounded shape, through ${link("Hydrostatic_equilibrium", "hydrostatic equilibrium")}, with an average diameter of 12,742 kilometres (7,918 mi), making it the fifth largest planetary sized and largest terrestrial object of the Solar System.</p>` +
          `<p>Due to Earth's rotation it has the shape of an ${link("Ellipsoid", "ellipsoid")}, bulging at its ${link("Equator", "Equator")}; its diameter is 43 kilometres (27 mi) longer there than at its poles.</p>`,
      },
      { level: 2, id: "See_also", heading: "See also" },
      {
        html: `<ul><li>${link("Solar_System")}</li><li>${link("Sun")}</li><li>${link("Wikipedia", "Wikipedia")}</li></ul>`,
      },
    ],
    infobox: {
      title: "Earth",
      image: "🌍",
      caption:
        "Earth seen from space, the Blue Marble (2002). The Americas are visible.",
      rows: [
        { section: "Orbital characteristics" },
        { label: "Aphelion", value: "152,097,597 km" },
        { label: "Perihelion", value: "147,098,450 km" },
        { label: "Orbital period", value: "365.256 days" },
        { label: "Average orbital speed", value: "29.7827 km/s" },
        { section: "Physical characteristics" },
        { label: "Mean radius", value: "6,371.0 km" },
        { label: "Equatorial radius", value: "6,378.137 km" },
        { label: "Mass", value: "5.972168×10²⁴ kg" },
        { label: "Surface area", value: "510,072,000 km²" },
        { section: "Atmosphere" },
        { label: "Surface pressure", value: "101.325 kPa (at sea level)" },
        {
          label: "Composition by volume",
          value: "78.08% nitrogen, 20.95% oxygen, 0.93% argon",
        },
      ],
    },
    categories: ["Earth", "Planets of the Solar System", "Terrestrial planets"],
    lastModified: "28 May 2026, at 14:32 (UTC)",
  },
  {
    slug: "Sun",
    title: "Sun",
    lead:
      `<p>The <b>Sun</b> is the ${link("Star", "star")} at the centre of the ${link("Solar_System")}. It is a massive, nearly perfect sphere of hot ${link("Plasma_(physics)", "plasma")}, heated to incandescence by ${link("Nuclear_fusion", "nuclear fusion")} reactions in its core, radiating the energy from its surface mainly as visible light and ${link("Infrared", "infrared")} radiation with 10% at ${link("Ultraviolet", "ultraviolet")} energies. It is by far the most important source of energy for life on ${link("Earth")}.</p>`,
    blocks: [
      { level: 2, id: "Characteristics", heading: "Characteristics" },
      {
        html: `<p>The Sun is a ${link("G-type_main-sequence_star", "G-type main-sequence star")} that constitutes about 99.86% of the mass of the Solar System. Its diameter is about 1.39 million kilometres (864,000 miles), or 109 times that of Earth. Its mass is about 330,000 times that of Earth, comprising about 99.86% of the total mass of the Solar System.</p>`,
      },
      { level: 2, id: "See_also", heading: "See also" },
      { html: `<ul><li>${link("Earth")}</li><li>${link("Solar_System")}</li></ul>` },
    ],
    infobox: {
      title: "Sun",
      image: "☀️",
      caption: "The Sun viewed in visible light",
      rows: [
        { section: "Observation data" },
        { label: "Mean distance from Earth", value: "1 AU ≈ 1.496×10⁸ km" },
        { label: "Apparent magnitude (V)", value: "−26.74" },
        { section: "Physical characteristics" },
        { label: "Equatorial radius", value: "695,700 km" },
        { label: "Mass", value: "1.9885×10³⁰ kg" },
        { label: "Surface temperature", value: "5,772 K" },
      ],
    },
    categories: ["Sun", "Stars", "Solar System"],
    lastModified: "21 May 2026, at 09:11 (UTC)",
  },
  {
    slug: "Solar_System",
    title: "Solar System",
    lead:
      `<p>The <b>Solar System</b> is the ${link("Gravity", "gravitationally")} bound system of the ${link("Sun")} and the objects that orbit it. It formed about 4.6 billion years ago when a dense region of a ${link("Molecular_cloud", "molecular cloud")} collapsed, forming the Sun and a ${link("Protoplanetary_disk", "protoplanetary disc")}. The largest objects that orbit the Sun are the eight planets, including ${link("Earth")}.</p>`,
    blocks: [
      { level: 2, id: "Structure", heading: "Structure and composition" },
      {
        html: `<p>The principal component of the Solar System is the Sun, which contains 99.86% of the system's known mass and dominates it gravitationally. The Sun's four largest orbiting bodies, the ${link("Giant_planet", "giant planets")}, account for 99% of the remaining mass, with ${link("Jupiter")} and ${link("Saturn")} together comprising more than 90%.</p>`,
      },
      { level: 2, id: "See_also", heading: "See also" },
      { html: `<ul><li>${link("Sun")}</li><li>${link("Earth")}</li></ul>` },
    ],
    categories: ["Solar System", "Planetary science"],
    lastModified: "30 May 2026, at 18:05 (UTC)",
  },
  {
    slug: "Wikipedia",
    title: "Wikipedia",
    lead:
      `<p><b>Wikipedia</b> is a free-content ${link("Online_encyclopedia", "online encyclopedia")} that is written and maintained by a community of volunteers, known as Wikipedians, through open ${link("Collaborative_editing", "collaboration")} and the ${link("Wiki", "wiki")}-based editing system MediaWiki. Wikipedia is the largest and most-read reference work in history.</p>`,
    blocks: [
      { level: 2, id: "History", heading: "History" },
      {
        html: `<p>Wikipedia was launched by ${link("Jimmy_Wales", "Jimmy Wales")} and ${link("Larry_Sanger", "Larry Sanger")} on January 15, 2001. Sanger coined its name as a ${link("Blend_word", "blend")} of <i>wiki</i> and <i>encyclopedia</i>. Wales was influenced by the "spontaneous order" ideas associated with ${link("Friedrich_Hayek", "Friedrich Hayek")}.</p>`,
      },
      { level: 2, id: "See_also", heading: "See also" },
      { html: `<ul><li>${link("Earth")}</li></ul>` },
    ],
    infobox: {
      title: "Wikipedia",
      image: "🌐",
      caption: "The logo of Wikipedia, a globe of puzzle pieces",
      rows: [
        { label: "Type of site", value: "Online encyclopedia" },
        { label: "Available in", value: "Over 340 languages" },
        { label: "Launched", value: "January 15, 2001" },
        { label: "Current status", value: "Active" },
      ],
    },
    categories: ["Wikipedia", "Online encyclopedias", "Internet properties"],
    lastModified: "31 May 2026, at 02:48 (UTC)",
  },
]
