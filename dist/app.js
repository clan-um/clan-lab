// Navigation and site content
const pages = {
  home: { label: "Home", view: home },
  team: { label: "Team", view: team },
  news: { label: "News", view: newsPage },
  research: { label: "Research", view: research },
  publications: { label: "Publications", view: publications },
  join: { label: "Resource", view: join },
};

let slideIndex = 0;
let publicationPage = 1;

const slides = [
  {
    title: "Our First Lab Dinner",
    description: "The CLAN team gathers for its first lab dinner.",
    image: "assets/clan-lab-dinner.jpg",
    alt: "CLAN team gathering over dinner"
  },
  {
    title: "Welcome, Prof. Jason Ellis!",
    description: "CLAN Lab is delighted to welcome Prof. Jason Ellis.",
    image: "assets/clan-lab-team.jpg",
    alt: "CLAN team group photo"
  }
];

const newsItems = [
  {
    title: "Welcome Prof Jason Ellis",
    description: "",
    date: "2026-11-25",
    photos: [
      {
        src: "assets/news-jason-ellis-group.jpg",
        alt: "Prof. Jason Ellis with the team"
      },
      {
        src: "assets/news-jason-ellis-lecture.jpg",
        alt: "Prof. Jason Ellis giving a lecture on sleep"
      }
    ]
  },
  {
    title: "Active L2 Immersion Is Associated with Glymphatic-Related MRI Markers in Healthy Young Adults: A Cross-Sectional Multimodal Study",
    description: "Ruisi Wang and colleagues published a multimodal study in NeuroImage: Reports examining how second-language immersion relates to glymphatic-related MRI markers in healthy adults.",
    date: "2026-11-16",
    photos: []
  }
];

const researchTopics = [
  {
    title: "Bilingualism, sleep & cognitive health",
    description: "Examines how bilingual experience interacts with sleep quality and insomnia symptoms in executive functioning and cognitive reserve, including whether language experience may buffer some cognitive effects of poor sleep.",
    image: "assets/paper-flanker.png",
    alt: "Flanker task arrows and the timing of a trial",
    caption: "In the Flanker task, participants focus on the middle arrow while surrounding arrows may point in the same or opposite direction. The study compares response times alongside measures of sleep and bilingual experience.",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    papers: [
      [
        "The interplay between bilingualism and sleep quality in modulating executive performance",
        "https://doi.org/10.1017/S1366728925100345"
      ],
      [
        "Bilingualism, sleep, and cognition: An integrative view and open research questions",
        "https://doi.org/10.1016/j.bandl.2024.105507"
      ]
    ]
  },
  {
    title: "Language, action & embodied cognition",
    description: "Studies how language interacts with visual context, bodily action and environmental knowledge, and how embodied, situated representations support language comprehension and production.",
    image: "assets/research-syntactic-choice.svg",
    alt: "Trial sequence: fixation cross, the noun clown, a red dot on the clown's position, then a picture of a policeman kicking a clown, described with an active or a passive sentence",
    caption: "On each trial, speakers read a noun naming the agent or the patient, looked at a red dot placed on one of the characters, then described the picture in one sentence (here, a policeman kicking a clown). Passive sentences were much more likely after a patient prime, while the red dot made no reliable difference.",
    papers: [
      [
        "Lexical and perceptual biases in speakers’ syntactic choices",
        "https://doi.org/10.1080/0163853X.2024.2345540"
      ],
      [
        "TEST: A tropic, embodied, and situated theory of cognition",
        "https://doi.org/10.1111/tops.12024"
      ]
    ]
  },
  {
    title: "Number, time & spatial representation",
    description: "Explores how numbers, time words and other abstract concepts map onto space, and how language, age and physical activity shape these cognitive biases.",
    image: "assets/paper-time-stacked.png",
    alt: "A participant clicks a dot, hears a time word, then marks the middle of a line",
    caption: "Participants clicked a dot, heard a time word such as Monday, then clicked the midpoint of a line. The researchers tracked how the mouse moved towards the line.",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    papers: [
      [
        "Keeping track of time: Horizontal spatial biases for hours, days and months",
        "https://doi.org/10.3758/s13421-023-01508-1"
      ],
      [
        "Age and physical activity modulate the spatial mapping of time-related words",
        "https://doi.org/10.5334/joc.514"
      ],
      [
        "More is better: English language statistics are biased toward addition",
        "https://doi.org/10.1111/cogs.13254"
      ]
    ]
  },
  {
    title: "Insomnia, ageing & the brain",
    description: "Uses neuroimaging and behavioural measures to study how insomnia and ageing affect the brain, from insomnia-related brain markers to age-related changes in the networks that support cognitive flexibility.",
    image: "assets/paper-flexibility.png",
    alt: "Brain maps showing cognitive flexibility findings for three age groups and their overlap",
    caption: "These brain maps summarise where studies found activity during cognitive flexibility tasks in younger, middle-aged and older adults. The bottom row shows areas shared across the three groups.",
    license: "CC BY-NC-ND 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    papers: [
      [
        "Neural-molecular signatures of insomnia: Insights from signed differential mapping and gene expression analysis",
        "https://doi.org/10.1016/j.neuroimage.2026.121926"
      ],
      [
        "Altered neurofluid dynamics markers in middle-aged and older women with insomnia",
        "https://doi.org/10.1002/jmri.70417"
      ],
      [
        "Aging-related changes in cognitive flexibility: fMRI meta-analysis",
        "https://doi.org/10.1186/s12993-025-00301-1"
      ]
    ]
  }
];

// These selected records also appear when Crossref is unavailable.
const selectedPublications = [
  {
    date: "2026",
    title: "Active L2 immersion is associated with glymphatic-related MRI markers in healthy young adults: A cross-sectional multimodal study",
    venue: "NeuroImage: Reports",
    doi: "10.1016/j.ynirp.2026.100435"
  },
  {
    date: "2026",
    title: "Neural-molecular signatures of insomnia: Insights from signed differential mapping and gene expression analysis",
    venue: "NeuroImage",
    doi: "10.1016/j.neuroimage.2026.121926"
  },
  {
    date: "2026",
    title: "Altered neurofluid dynamics markers in middle-aged and older women with insomnia: A multiparametric MR neuroimaging study",
    venue: "Journal of Magnetic Resonance Imaging",
    doi: "10.1002/jmri.70417"
  },
  {
    date: "2026",
    title: "The interplay between bilingualism and sleep quality in modulating executive performance",
    venue: "Bilingualism: Language and Cognition",
    doi: "10.1017/S1366728925100345"
  },
  {
    date: "2026",
    title: "Age and physical activity modulate the spatial mapping of time-related words",
    venue: "Journal of Cognition",
    doi: "10.5334/joc.514"
  },
  {
    date: "2025",
    title: "Aging-related changes in cognitive flexibility: fMRI meta-analysis",
    venue: "Behavioral Brain Functions",
    doi: "10.1186/s12993-025-00301-1"
  },
  {
    date: "2025",
    title: "Cognitive flexibility and cognitive demands: An eye tracking investigation",
    venue: "ETRA 2025",
    doi: "10.1145/3715669.3726824"
  },
  {
    date: "2025",
    title: "Bilingualism, sleep, and cognition: An integrative view and open research questions",
    venue: "Brain and Language",
    doi: "10.1016/j.bandl.2024.105507"
  },
  {
    date: "2024",
    title: "Keeping track of time: Horizontal spatial biases for hours, days and months",
    venue: "Memory & Cognition",
    doi: "10.3758/s13421-023-01508-1"
  },
  {
    date: "2023",
    title: "More is better: English language statistics are biased toward addition",
    venue: "Cognitive Science",
    doi: "10.1111/cogs.13254"
  },
  {
    date: "2014",
    title: "TEST: A tropic, embodied, and situated theory of cognition",
    venue: "Topics in Cognitive Science",
    doi: "10.1111/tops.12024"
  }
];

function pageHeader(section, title = "", description = "", className = "") {
  return `<div class="page-head ${className}">
    <div class="eyebrow">CLAN LAB / ${section}</div>
    <h1>${title}</h1>
    ${description ? `<p>${description}</p>` : ""}
  </div>`;
}

function researchCard(topic, index) {
  const references = topic.papers.map(([title]) =>
    `<li>${title}</li>`
  ).join("");

  const source = topic.sourceUrl
    ? `<a href="${topic.sourceUrl}" target="_blank" rel="noopener noreferrer">${topic.source}</a>`
    : topic.source;
  const license = topic.license
    ? ` · <a href="${topic.licenseUrl}" target="_blank" rel="noopener noreferrer">${topic.license}</a>`
    : "";
  return `<article class="research-card">
    <figure class="research-figure">
      <a class="research-image-link" href="${topic.image}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge image: ${topic.alt}">
        <img class="research-image" src="${topic.image}" alt="${topic.alt}" loading="lazy">
      </a>
      <figcaption>${topic.caption}${topic.source ? `<span class="figure-credit">${source}${license}</span>` : ""}</figcaption>
    </figure>
    <div class="research-copy">
      <span class="number">0${index + 1} / RESEARCH</span>
      <h3>${topic.title}</h3>
      <p>${topic.description}</p>
      <h4>Related papers</h4>
      <ul class="research-papers">${references}</ul>
    </div>
  </article>`;
}

const monthFormatter = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

function newsRow({ title, description, date, photos }) {
  const month = monthFormatter.format(new Date(date));
  const gallery = photos.map(({ src, alt }) => `<img src="${src}" alt="${alt}">`).join("");
  return `<div class="news-row">
    <time class="news-date" datetime="${date}"><span>${month}</span><strong>${date.slice(-2)}</strong></time>
    <div class="news-copy">
      <h3>${title}</h3>
      ${description ? `<p>${description}</p>` : ""}
      ${gallery ? `<div class="news-photos">${gallery}</div>` : ""}
    </div>
  </div>`;
}

function home() {
  const { title, description, image, alt } = slides[slideIndex];
  const progress = ((slideIndex + 1) / slides.length) * 100;

  const heroSection = `
      <section class="hero hero-slide-${slideIndex}" style="--hero-background:url('${image}')">
        <img class="hero-image" src="${image}" alt="${alt}">
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="hero-copy">
          <div class="eyebrow">WELCOME TO CLAN LAB</div>
          <h1>${title}</h1>
          <p>${description}</p>
        </div>
        <div class="hero-bottom">
          <div class="arrows">
            <button id="prev" aria-label="Previous slide">←</button>
            <div
              class="music-progress"
              role="progressbar"
              aria-label="Carousel progress"
              aria-valuemin="1"
              aria-valuemax="${slides.length}"
              aria-valuenow="${slideIndex + 1}"
            >
              <span style="width:${progress}%"></span>
            </div>
            <button id="next" aria-label="Next slide">→</button>
          </div>
          <span class="slide-count">0${slideIndex + 1}<span> / 0${slides.length}</span></span>
        </div>
      </section>
    `;

  const introSection = `
      <section class="intro">
        <div>
          <h2>About the Lab</h2>
        </div>
        <div>
          <p>
            CLAN stands for Cognitive, Language and Neuroscience. It is a laboratory within the Institute of Artificial Intelligence and Brain Sciences (IAIBS) at the University of Macau, with a focus on bilingualism. CLAN was founded in Macau in the summer of 2026 by Professor Andriy Myachykov and his students.
          </p>

          <p>
            The lab’s slogan and current research projects will be added by the Principal Investigator.
          </p>

        </div>
      </section>
    `;

  return heroSection + introSection;
}

function personCard({ name, bio, image, profile }) {
  const photo = `<img src="${image}" alt="${name}">`;
  const portrait = profile
    ? `<a class="portrait profile-link" href="${profile}" target="_blank"
         rel="noopener noreferrer" aria-label="Open professor profile">${photo}</a>`
    : `<div class="portrait profile-link">${photo}</div>`;
  return `<article class="person">${portrait}<h3>${name}</h3><p class="person-bio">${bio}</p></article>`;
}

function team() {
  const principalInvestigator = personCard({
    name: "Prof. Andriy Myachykov",
    profile: "https://ccbs.iaibs.um.edu.mo/professor/prof-andriy-myachykov/",
    image: "assets/andriy-myachykov.jpg",
    bio: "Professor Andriy Myachykov studies the cognitive neuroscience of language comprehension and production, number processing, and embodied knowledge representations. He is also interested in how bilingual language experience relates to cognitive health and cognitive reserve. He earned a PhD in Psychology from the University of Glasgow and an MSc in Psychology from the University of Oregon. His previous roles include academic and research leadership positions at Northumbria University.",
  });
  const phdStudent = personCard({
    name: "PhD Student Name",
    image: "assets/phd-student.jpg",
    bio: "Research interests to be added.",
  });

  return (
    pageHeader("PEOPLE", "", "", "people-page-head") +
    `<section class="page-content people-content">
      <h2 class="group-title">Principal Investigator</h2>
      <div class="grid pi-grid">${principalInvestigator}</div>

      <h2 class="group-title">PhD Students</h2>
      <div class="grid student-grid">${phdStudent}</div>

      <h2 class="group-title">Master's Students</h2>
      <p class="member-note">Master’s student profiles will be added here.</p>

      <h2 class="group-title">Alumni</h2>
      <p>Alumni information to be added.</p>
    </section>`
  );
}

function publications() {
  return (
    pageHeader("PUBLICATIONS", "") +
    `<section class="page-content"><div id="pub-list"></div><div id="pub-pagination" class="publication-pagination"></div></section>`
  );
}

// Publication discovery uses the author's ORCID and the publisher's publication date.
const publicationSettings = {
  orcid: "0000-0002-1489-8582",
  publishedSince: "2026-01-01",
  pageSize: 5,
  refreshInterval: 24 * 60 * 60 * 1000,
  retryInterval: 5 * 60 * 1000,
};
const publicationCacheKey =
  `clan.publications.v2.${publicationSettings.orcid}.${publicationSettings.publishedSince}`;
let publicationSnapshot;
let publicationRequestPending = false;
let nextPublicationRetry = 0;

function readPublicationCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(publicationCacheKey));
    if (cached && Number.isFinite(cached.updatedAt) && Array.isArray(cached.papers)
      && cached.papers.every(isPublication)) {
      return cached;
    }
  } catch {
    // The browser may have disabled storage or evicted this entry.
  }
  return { updatedAt: 0, papers: [] };
}

function isPublication(paper) {
  return paper && typeof paper.title === "string" && typeof paper.venue === "string"
    && typeof paper.date === "string" && /^\d{4}(-\d{2}){0,2}$/.test(paper.date)
    && typeof paper.doi === "string" && /^10\.\d{4,9}\/\S+$/i.test(paper.doi);
}

function displayText(values, fallback) {
  // Crossref may supply several titles. Keep the DOI accessible if none is displayable.
  return values?.find(value =>
    typeof value === "string" && value.trim() && !/\p{Script=Han}/u.test(value)
  )?.trim() || fallback;
}

function crossrefPublication(item) {
  if (!["journal-article", "proceedings-article"].includes(item.type)) return null;
  const parts = item.published?.["date-parts"]?.[0];
  if (!Array.isArray(parts)) return null;
  const paper = {
    doi: item.DOI?.trim().toLowerCase(),
    title: displayText(item.title, "View publication"),
    venue: displayText(item["container-title"], ""),
    date: parts.map(part => String(part).padStart(2, "0")).join("-"),
  };
  return isPublication(paper) ? paper : null;
}

async function fetchPublications() {
  const batchSize = 100;
  const params = new URLSearchParams({
    filter: `orcid:${publicationSettings.orcid},from-pub-date:${publicationSettings.publishedSince}`,
    select: "DOI,title,container-title,published,type",
    rows: String(batchSize),
    cursor: "*",
  });
  const papers = [];
  for (;;) {
    const response = await fetch(`https://api.crossref.org/works?${params}`, {
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Crossref returned HTTP ${response.status}`);
    const { message } = await response.json();
    for (const item of message.items) {
      const paper = crossrefPublication(item);
      if (paper) papers.push(paper);
    }
    if (message.items.length < batchSize) return papers;
    if (!message["next-cursor"]) throw new Error("Crossref returned an incomplete result");
    params.set("cursor", message["next-cursor"]);
  }
}

async function refreshPublications() {
  const now = Date.now();
  if (publicationRequestPending || now < nextPublicationRetry
    || now - publicationSnapshot.updatedAt < publicationSettings.refreshInterval) return;

  publicationRequestPending = true;
  try {
    const papers = await fetchPublications();
    publicationSnapshot = { updatedAt: Date.now(), papers };
    try {
      localStorage.setItem(publicationCacheKey, JSON.stringify(publicationSnapshot));
    } catch {
      // Keep using the in-memory snapshot for this visit.
    }
  } catch (error) {
    nextPublicationRetry = Date.now() + publicationSettings.retryInterval;
    console.warn("Publication sync failed. Showing previously available records.", error);
    return;
  } finally {
    publicationRequestPending = false;
  }
  renderPublicationList();
}

function mergedPublications() {
  const byDoi = new Map(publicationSnapshot.papers.map(paper => [paper.doi, paper]));
  for (const selected of selectedPublications) {
    const doi = selected.doi.toLowerCase();
    const date = byDoi.get(doi)?.date || selected.date;
    byDoi.set(doi, { ...selected, date });
  }
  return Array.from(byDoi.values()).sort((a, b) => b.date.localeCompare(a.date));
}

function publicationCard(paper) {
  const article = document.createElement("article");
  article.className = "publication";

  const year = document.createElement("span");
  year.className = "number";
  year.textContent = paper.date.slice(0, 4);

  const link = document.createElement("a");
  link.href = "https://doi.org/" + paper.doi;
  link.textContent = paper.title;
  const heading = document.createElement("h3");
  heading.append(link);

  const venue = document.createElement("p");
  venue.textContent = paper.venue;
  const details = document.createElement("div");
  details.append(heading, venue);
  article.append(year, details);
  return article;
}

function renderPagination(pager, pageCount) {
  function button(label, page, disabled = false, current = false) {
    const el = document.createElement("button");
    el.type = "button";
    el.textContent = label;
    el.dataset.page = String(page);
    el.disabled = disabled;
    if (current) {
      el.className = "active";
      el.setAttribute("aria-current", "page");
    }
    el.onclick = () => {
      publicationPage = page;
      renderPublications();
    };
    return el;
  }

  pager.replaceChildren(button("Previous", publicationPage - 1, publicationPage === 1));
  for (let page = 1; page <= pageCount; page++) {
    pager.append(button(String(page), page, false, page === publicationPage));
  }
  pager.append(button("Next", publicationPage + 1, publicationPage === pageCount));
}

function renderPublicationList() {
  const list = document.getElementById("pub-list");
  if (!list) return; // The visitor may have navigated away during the request.

  const papers = mergedPublications();
  const { pageSize } = publicationSettings;
  const pageCount = Math.max(1, Math.ceil(papers.length / pageSize));
  publicationPage = Math.min(publicationPage, pageCount);
  const start = (publicationPage - 1) * pageSize;
  list.replaceChildren(...papers.slice(start, start + pageSize).map(publicationCard));
  renderPagination(document.getElementById("pub-pagination"), pageCount);
}

function renderPublications() {
  publicationSnapshot ??= readPublicationCache();
  renderPublicationList();
  void refreshPublications();
}

function research() {
  return (
    pageHeader("RESEARCH") +
    `<section class="page-content">
      <p class="research-intro">
        At CLAN, we study how everyday experience shapes language and cognition. We ask how the actions
        we see influence the words we choose, and why people associate numbers and time with positions
        in space. Through behavioural studies and brain imaging, we also explore how bilingual experience,
        sleep and ageing relate to our ability to focus attention and switch between tasks.
      </p>
      <div class="grid research-grid">${researchTopics.map(researchCard).join("")}</div>
    </section>`
  );
}

function join() {
  return (
    pageHeader("Resource", "") +
    `<section class="page-content resource-page">
      <div class="resource-section">
        <h2>Public Resources</h2>
        <button class="resource-card" id="resource-open" type="button">
          <img src="assets/clan-logo.jpg" alt="CLAN Lab resource pack">
          <span class="resource-card-copy">
            <strong>CLAN Lab Resource Pack</strong>
            <span>Open the pack to request access.</span>
          </span>
          <span class="resource-card-icon" aria-hidden="true">↓</span>
        </button>

        <form class="resource-access-form" id="resource-access-form" hidden>
          <label for="resource-code">Enter the access code provided by the lab</label>
          <div class="resource-email-row">
            <input id="resource-code" name="code" type="password" autocomplete="off" required>
            <button type="submit">Verify and download</button>
          </div>
          <p class="resource-access-status" id="resource-access-status" aria-live="polite"></p>
          <small>The code is checked on the server and is not stored in the website code.</small>
        </form>

      </div>
    </section>`
  );
}

function newsPage(index) {
  const item = newsItems[index];
  if (!item) {
    return pageHeader("NEWS") + `<section class="page-content">${newsItems.map(newsRow).join("")}</section>`;
  }
  return pageHeader("NEWS", item.title, "Example update · Date TBC") + `
    <section class="page-content"><div class="article">
      <div class="notice">CLAN: Cognitive, Language and Neuroscience Lab</div>
      <p>${item.description}</p>
      <p>The final article can include text, event photographs, a gallery and related links. Replace this example with actual lab materials.</p>
      <a class="text-link" href="#news">Back to news ↗</a>
    </div></section>`;
}

const supabaseConfig = window.CLAN_SUPABASE_CONFIG || {};
const supabaseReady =
  Boolean(supabaseConfig.url && supabaseConfig.publishableKey) &&
  !supabaseConfig.url.includes("YOUR_") &&
  !supabaseConfig.publishableKey.includes("YOUR_");

function bindResourceForm() {
  const openResourceButton = document.querySelector("#resource-open");
  const accessForm = document.querySelector("#resource-access-form");
  const codeInput = document.querySelector("#resource-code");
  const accessStatus = document.querySelector("#resource-access-status");

  openResourceButton.onclick = () => {
    accessForm.hidden = false;
    codeInput.focus();
  };

  accessForm.onsubmit = async (event) => {
    event.preventDefault();
    const code = codeInput.value.trim();

    if (!supabaseReady) {
      accessStatus.textContent = "Supabase is not configured. Add the project URL and publishable key first.";
      return;
    }

    const submitButton = accessForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    accessStatus.textContent = "Verifying…";

    try {
      const response = await fetch(
        `${supabaseConfig.url}/functions/v1/hyper-api`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supabaseConfig.publishableKey,
          },
          body: JSON.stringify({ code }),
        },
      );
      const result = await response.json();

      if (!response.ok || !result.signedUrl) {
        accessStatus.textContent = response.status === 401
          ? "The access code is incorrect."
          : "Could not verify right now. Please try again later.";
        return;
      }

      accessStatus.textContent = "Verified. Your download is starting…";
      location.assign(result.signedUrl);
    } catch {
      accessStatus.textContent = "Could not connect to the verification service. Please try again.";
    } finally {
      submitButton.disabled = false;
    }
  };

  codeInput.oninput = () => {
    accessStatus.textContent = "";
  };
}

function render() {
  const resourceRequested = new URLSearchParams(location.search).get("resource") === "1";
  const hash = location.hash.slice(1);
  const newsDetail = /^news-([0-9]+)$/.exec(hash);
  let page = resourceRequested && !hash ? "join" : "home";
  if (newsDetail) page = "news";
  if (Object.hasOwn(pages, hash)) page = hash;

  const nav = document.querySelector("#nav");
  nav.innerHTML = Object.entries(pages).map(([id, { label }]) => {
    const attributes = id === page ? 'class="active" aria-current="page"' : "";
    return `<a href="#${id}" ${attributes}>${label}</a>`;
  }).join("");
  nav.classList.remove("open");
  document.querySelector("#menu").setAttribute("aria-expanded", "false");
  document.title = `CLAN Lab · ${pages[page].label}`;
  document.querySelector("#main").innerHTML = page === "news" && newsDetail
    ? newsPage(Number(newsDetail[1]))
    : pages[page].view();

  if (page === "join") bindResourceForm();
  if (page === "publications") renderPublications();
  if (page === "home") {
    document.querySelector("#prev").onclick = () => changeSlide(-1);
    document.querySelector("#next").onclick = () => changeSlide(1);
  }
}

function changeSlide(step) {
  slideIndex = (slideIndex + step + slides.length) % slides.length;
  render();
}

document.documentElement.lang = "en";
document.querySelector("footer").innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">
        <strong class="footer-logo">
          CLAN Lab
          <span>Cognitive, Language and Neuroscience</span>
        </strong>
        <img class="footer-illustration" src="assets/clan-footer-illustration.jpg" alt="CLAN illustration: three friendly shapes in coral, blue and purple standing together above the word CLAN">
      </div>
      <div class="footer-address">
        <h3>Connect with us</h3>
        <address>
          Room 1004, Building N21<br>
          University of Macau<br>
          Avenida da Universidade, Taipa<br>
          Macau SAR, China
        </address>
        <p class="footer-address-zh">澳门特别行政区氹仔大学大马路<br>澳门大学 N21-1004</p>
      </div>
    </div>
    <div class="copyright">
      © 2026 CLAN Lab
    </div>
  `;

document.querySelector("#menu").onclick = () => {
  const open = document.querySelector("#nav").classList.toggle("open");
  document.querySelector("#menu").setAttribute("aria-expanded", String(open));
};
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
});
render();
