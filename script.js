// ==========================================
// FALLBACK DATA (Used automatically if opened without a local server)
// ==========================================
const DEFAULT_NOTES = [
  {
    subject: "Science",
    chapter: "Chapter 01",
    title: "Chemical Reactions and Equations",
    summary: "Covers balancing chemical equations, types of reactions, and everyday oxidation effects.",
    keyPoints: [
      "Combination, decomposition, displacement, and double displacement",
      "Oxidation vs. reduction and redox reaction identification",
      "Corrosion and rancidity prevention in daily life"
    ],
    pdfPath: "notes/science/ch-01.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 02",
    title: "Acids, Bases and Salts",
    summary: "Explains indicators, pH scale applications, strength of acids/bases, and industrial salts.",
    keyPoints: [
      "Reaction of acids and bases with metals, carbonates, and oxides",
      "pH importance in digestion, soil, and tooth decay",
      "Preparation and uses of baking soda, washing soda, and Plaster of Paris"
    ],
    pdfPath: "notes/science/ch-02.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 03",
    title: "Metals and Non-metals",
    summary: "Compares physical and chemical properties, reactivity series, ionic bonding, and metallurgy.",
    keyPoints: [
      "Reactivity series and displacement reactions",
      "Formation and properties of ionic compounds",
      "Extraction of metals (roasting, calcination) and corrosion prevention"
    ],
    pdfPath: "notes/science/ch-03.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 05",
    title: "Life Processes",
    summary: "Details nutrition, respiration, transportation, and excretion in plants and humans.",
    keyPoints: [
      "Autotrophic vs. heterotrophic nutrition and human digestive enzymes",
      "Aerobic vs. anaerobic respiration pathways",
      "Double circulation in the human heart and nephron filtration"
    ],
    pdfPath: "notes/science/ch-05.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 06",
    title: "Control and Coordination",
    summary: "Covers the human nervous system, reflex actions, plant tropisms, and endocrine hormones.",
    keyPoints: [
      "Neuron structure, synapse transmission, and reflex arc",
      "Parts of the human brain (forebrain, midbrain, hindbrain)",
      "Plant hormones (auxin, gibberellin, cytokinin, ABA) and endocrine glands"
    ],
    pdfPath: "notes/science/ch-06.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 07",
    title: "How Do Organisms Reproduce?",
    summary: "Explains asexual modes, sexual reproduction in flowering plants and humans, and reproductive health.",
    keyPoints: [
      "Fission, fragmentation, regeneration, budding, and vegetative propagation",
      "Pollination, double fertilization, and seed formation in plants",
      "Male and female reproductive systems and contraception methods"
    ],
    pdfPath: "notes/science/ch-07.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 08",
    title: "Heredity",
    summary: "Summarizes variation during reproduction, Mendel's laws of inheritance, and sex determination.",
    keyPoints: [
      "Monohybrid (3:1) and dihybrid (9:3:3:1) phenotypic ratios",
      "Dominant vs. recessive traits and independent assortment",
      "XX-XY chromosomal sex determination in humans"
    ],
    pdfPath: "notes/science/ch-08.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 09",
    title: "Light – Reflection and Refraction",
    summary: "Covers spherical mirrors, lens ray diagrams, sign conventions, and optical power formulas.",
    keyPoints: [
      "Mirror formula (1/f = 1/v + 1/u) and magnification",
      "Snell's law of refraction and absolute refractive index",
      "Lens formula (1/f = 1/v - 1/u) and power of a lens in dioptres"
    ],
    pdfPath: "notes/science/ch-09.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 10",
    title: "The Human Eye and the Colourful World",
    summary: "Explains eye defects, prism refraction, dispersion, and atmospheric scattering phenomena.",
    keyPoints: [
      "Myopia, hypermetropia, and presbyopia causes and corrective lenses",
      "Dispersion of white light through a glass prism and rainbow formation",
      "Atmospheric refraction (twinkling stars) and Tyndall scattering (blue sky)"
    ],
    pdfPath: "notes/science/ch-10.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 11",
    title: "Electricity",
    summary: "Covers electric current, Ohm's law, series/parallel circuits, Joule's heating, and power.",
    keyPoints: [
      "Ohm's law (V = IR) and factors affecting resistivity",
      "Equivalent resistance in series vs. parallel combinations",
      "Joule's law of heating (H = I²Rt) and commercial unit of energy (kWh)"
    ],
    pdfPath: "notes/science/ch-11.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 12",
    title: "Magnetic Effects of Electric Current",
    summary: "Details magnetic field patterns, right-hand thumb rule, Fleming's left-hand rule, and domestic circuits.",
    keyPoints: [
      "Field lines around straight conductors, circular loops, and solenoids",
      "Force on a current-carrying conductor (Fleming's Left-Hand Rule)",
      "AC vs. DC, live/neutral/earth wires, overloading, and short-circuiting"
    ],
    pdfPath: "notes/science/ch-12.pdf"
  },
  {
    subject: "Science",
    chapter: "Chapter 13",
    title: "Our Environment",
    summary: "Covers ecosystem components, food chains, the 10% energy law, ozone depletion, and waste management.",
    keyPoints: [
      "Producers, consumers, decomposers, and trophic levels",
      "10% law of energy transfer and biological magnification",
      "Ozone layer formation, CFC impact, and biodegradable vs. non-biodegradable waste"
    ],
    pdfPath: "notes/science/ch-13.pdf"
  },
  {
    subject: "Geography",
    chapter: "Chapter 01",
    title: "Resources and Development",
    summary: "Explains resource classification, sustainable planning, land utilization, and Indian soil types.",
    keyPoints: [
      "Resource planning steps and Rio Earth Summit / Agenda 21",
      "Causes of land degradation and conservation measures",
      "Alluvial, black, red & yellow, laterite, arid, and forest soils"
    ],
    pdfPath: "notes/geography/ch-01.pdf"
  },
  {
    subject: "Geography",
    chapter: "Chapter 02",
    title: "Forest and Wildlife Resources",
    summary: "Covers biodiversity conservation, Indian Wildlife Protection Act, forest categories, and community movements.",
    keyPoints: [
      "Indian Wildlife (Protection) Act of 1972 and Project Tiger",
      "Reserved, Protected, and Unclassed forests distribution",
      "Chipko Movement, Beej Bachao Andolan, and Joint Forest Management (JFM)"
    ],
    pdfPath: "notes/geography/ch-02.pdf"
  },
  {
    subject: "Geography",
    chapter: "Chapter 03",
    title: "Water Resources",
    summary: "Examines water scarcity causes, multipurpose river valley projects, and traditional rainwater harvesting.",
    keyPoints: [
      "Quantitative and qualitative causes of water scarcity",
      "Advantages and ecological drawbacks of large dams",
      "Rooftop rainwater harvesting, tankas, guls/kuls, and bamboo drip irrigation"
    ],
    pdfPath: "notes/geography/ch-03.pdf"
  },
  {
    subject: "Geography",
    chapter: "Chapter 04",
    title: "Agriculture",
    summary: "Details farming types, cropping seasons, major food/cash crops, and institutional agricultural reforms.",
    keyPoints: [
      "Primitive subsistence, intensive subsistence, and commercial farming",
      "Rabi, Kharif, and Zaid cropping seasons with examples",
      "Climatic conditions and regions for rice, wheat, millets, cotton, jute, tea, and coffee"
    ],
    pdfPath: "notes/geography/ch-04.pdf"
  },
  {
    subject: "Geography",
    chapter: "Chapter 05",
    title: "Minerals and Energy Resources",
    summary: "Covers modes of mineral occurrence, major ferrous/non-ferrous belts, and conventional vs. non-conventional energy.",
    keyPoints: [
      "Ferrous (iron ore, manganese) and non-ferrous (copper, bauxite) distribution",
      "Conventional sources: coal, petroleum, natural gas, thermal & hydel power",
      "Non-conventional sources: solar, wind, biogas, tidal, and geothermal energy"
    ],
    pdfPath: "notes/geography/ch-05.pdf"
  },
  {
    subject: "Geography",
    chapter: "Chapter 07",
    title: "Lifelines of National Economy",
    summary: "Summarizes roadways, railways, pipelines, waterways, airways, communication, and international trade.",
    keyPoints: [
      "Golden Quadrilateral, National Highways, State Highways, and Border Roads",
      "Railway network distribution, pipelines, major sea ports, and airways",
      "Role of tourism and balance of trade in India's economy"
    ],
    pdfPath: "notes/geography/ch-07.pdf"
  }
];

// ==========================================
// UI & FILTERING LOGIC
// ==========================================
const grid = document.getElementById("notes-grid");
const searchBox = document.getElementById("search-box");
const sectionBtns = document.querySelectorAll(".section-btn");
const allBtn = document.getElementById("all-btn");
const activeHeading = document.getElementById("active-heading");
const visibleCount = document.getElementById("visible-count");
const scienceCountEl = document.getElementById("science-count");
const geoCountEl = document.getElementById("geo-count");

let allNotes = [...DEFAULT_NOTES];
let activeSubject = "Science";

async function initApp() {
  // Render immediately with default data so UI never appears blank
  updateCounts();
  renderCards();

  // Attempt to load updated notes.json when hosted over HTTP/HTTPS
  try {
    const response = await fetch("notes.json");
    if (response.ok) {
      const jsonData = await response.json();
      if (Array.isArray(jsonData) && jsonData.length > 0) {
        allNotes = jsonData;
        updateCounts();
        renderCards();
      }
    }
  } catch (_) {
    // Running via file:// - silently keep DEFAULT_NOTES
  }
}

function updateCounts() {
  const sciTotal = allNotes.filter((n) => n.subject === "Science").length;
  const geoTotal = allNotes.filter((n) => n.subject === "Geography").length;

  if (scienceCountEl) scienceCountEl.textContent = `${sciTotal} Chapters • Ch 04 Excluded`;
  if (geoCountEl) geoCountEl.textContent = `${geoTotal} Chapters • Ch 06 Excluded`;
  if (allBtn) allBtn.textContent = `Show All (${allNotes.length})`;
}

function setActiveSection(subject) {
  activeSubject = subject;

  sectionBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.subject === subject);
  });
  if (allBtn) allBtn.classList.toggle("active", subject === "All");

  if (activeHeading) {
    activeHeading.textContent = subject === "All" ? "All Subject Chapters" : `${subject} Chapters`;
  }

  renderCards();
}

function renderCards() {
  if (!grid) return;
  const query = (searchBox ? searchBox.value : "").trim().toLowerCase();

  const filtered = allNotes.filter((note) => {
    const matchesSubject = activeSubject === "All" || note.subject === activeSubject;
    const haystack = [
      note.subject,
      note.chapter,
      note.title,
      note.summary,
      ...(note.keyPoints || [])
    ]
      .join(" ")
      .toLowerCase();

    return matchesSubject && haystack.includes(query);
  });

  if (visibleCount) {
    visibleCount.textContent = `${filtered.length} ${filtered.length === 1 ? "Chapter" : "Chapters"}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty">No chapters match your search. Try another keyword!</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (note, index) => `
        <article
          class="card"
          data-subject="${note.subject}"
          style="animation-delay: ${Math.min(index * 45, 450)}ms"
        >
          <div>
            <div class="card-top">
              <span class="badge">${note.subject}</span>
              <span class="chapter-num">${note.chapter}</span>
            </div>
            <h3>${note.title}</h3>
            <p class="summary">${note.summary}</p>
            <ul class="points">
              ${(note.keyPoints || []).map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
          </div>
          <div class="actions">
            <a class="btn btn-primary" href="${note.pdfPath}" target="_blank" rel="noopener">View PDF</a>
            <a class="btn btn-secondary" href="${note.pdfPath}" download>Download</a>
          </div>
        </article>
      `
    )
    .join("");
}

sectionBtns.forEach((btn) => {
  btn.addEventListener("click", () => setActiveSection(btn.dataset.subject));
});

if (allBtn) {
  allBtn.addEventListener("click", () => setActiveSection("All"));
}

if (searchBox) {
  searchBox.addEventListener("input", renderCards);
}

initApp();

// ==========================================
// INTERACTIVE PARTICLE BACKGROUND (Mobile-Scaled)
// ==========================================
const canvas = document.getElementById("bg-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  const mouse = { x: null, y: null, radius: 130 };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  function getThemeColors() {
    if (activeSubject === "Geography") return ["#34d399", "#2dd4bf", "#a3e635"];
    if (activeSubject === "All") return ["#a855f7", "#38bdf8", "#34d399", "#f472b6"];
    return ["#38bdf8", "#818cf8", "#22d3ee"];
  }

  function initParticles() {
    const isMobile = window.innerWidth < 640;
    const maxParticles = isMobile ? 32 : 75;
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 16000), maxParticles);
    const colors = getThemeColors();
    particles = [];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1
      });
    }
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  function animateBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const colors = getThemeColors();
    const linkDist = window.innerWidth < 640 ? 95 : 125;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const color = colors[i % colors.length];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 1.3;
          p.y += (dy / dist) * force * 1.3;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < linkDist) {
          ctx.beginPath();
          ctx.strokeStyle =
            activeSubject === "Geography"
              ? `rgba(52, 211, 153, ${(1 - dist / linkDist) * 0.22})`
              : `rgba(56, 189, 248, ${(1 - dist / linkDist) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animateBackground);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animateBackground();
}