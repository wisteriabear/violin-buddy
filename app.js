const resources = [
  {
    id: "g-major-scale",
    type: "scale",
    name: "G major scale",
    key: "G major",
    range: "1 octave",
    level: "Beginner",
    notes: ["G3", "A3", "B3", "C4", "D4", "E4", "F#4", "G4"],
    cue: "Listen for a clear, even tone as you cross from the G string to the D string. Keep the second finger high for B natural and F-sharp.",
  },
  {
    id: "d-major-scale",
    type: "scale",
    name: "D major scale",
    key: "D major",
    range: "1 octave",
    level: "Beginner",
    notes: ["D4", "E4", "F#4", "G4", "A4", "B4", "C#5", "D5"],
    cue: "Keep the bow moving steadily through the string crossing. Place the second finger high for F-sharp and C-sharp.",
  },
  {
    id: "a-major-scale",
    type: "scale",
    name: "A major scale",
    key: "A major",
    range: "1 octave",
    level: "Beginner",
    notes: ["A4", "B4", "C#5", "D5", "E5", "F#5", "G#5", "A5"],
    cue: "Let the open A and E strings ring naturally. Keep each finger relaxed and listen for the bright, centered third.",
  },
  {
    id: "g-major-arpeggio",
    type: "arpeggio",
    name: "G major arpeggio",
    key: "G major",
    range: "1 octave",
    level: "Beginner",
    notes: ["G3", "B3", "D4", "G4"],
    cue: "Hear the major triad in three clear steps: root, third, fifth, then octave. Aim for a settled, ringing sound on each note.",
  },
  {
    id: "d-major-arpeggio",
    type: "arpeggio",
    name: "D major arpeggio",
    key: "D major",
    range: "1 octave",
    level: "Beginner",
    notes: ["D4", "F#4", "A4", "D5"],
    cue: "Give the F-sharp a moment of attention: it is the note that gives this arpeggio its major color. Keep the bow changes smooth.",
  },
  {
    id: "a-major-arpeggio",
    type: "arpeggio",
    name: "A major arpeggio",
    key: "A major",
    range: "1 octave",
    level: "Beginner",
    notes: ["A4", "C#5", "E5", "A5"],
    cue: "Let each note speak before moving on. Keep the hand soft as you reach the higher A, and listen for a balanced sound.",
  },
];

const resourceList = document.querySelector("#resource-list");
const resourceDetail = document.querySelector("#resource-detail");
const searchInput = document.querySelector("#search-input");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];

let activeFilter = "all";
let selectedId = "g-major-scale";

function getVisibleResources() {
  const query = searchInput.value.trim().toLowerCase();

  return resources.filter((resource) => {
    const matchesType = activeFilter === "all" || resource.type === activeFilter;
    const matchesQuery = `${resource.name} ${resource.key} ${resource.type} ${resource.level}`
      .toLowerCase()
      .includes(query);

    return matchesType && matchesQuery;
  });
}

function renderDetail(resource) {
  if (!resource) {
    resourceDetail.replaceChildren();
    return;
  }

  const typeLabel = resource.type === "scale" ? "Scale" : "Arpeggio";
  resourceDetail.innerHTML = `
    <div class="detail-topline">
      <span class="detail-type">${typeLabel}</span>
      <span class="detail-level">${resource.level}</span>
    </div>
    <h3>${resource.name}</h3>
    <p class="detail-subtitle">${resource.key} <span aria-hidden="true">·</span> ${resource.range}</p>
    <p class="detail-section-label">Notes, ascending</p>
    <div class="note-sequence" aria-label="Notes ascending">
      ${resource.notes.map((note) => `<span class="note">${note}</span>`).join("")}
    </div>
    <p class="practice-cue"><strong>A little practice tip</strong>${resource.cue}</p>
  `;
}

function renderResources() {
  const visibleResources = getVisibleResources();
  const selectedIsVisible = visibleResources.some((resource) => resource.id === selectedId);

  if (!selectedIsVisible && visibleResources.length > 0) {
    selectedId = visibleResources[0].id;
  }

  resourceList.innerHTML = visibleResources
    .map((resource) => {
      const selected = resource.id === selectedId;
      const symbol = resource.type === "scale" ? "↗" : "⌁";
      const typeLabel = resource.type === "scale" ? "Scale" : "Arpeggio";

      return `
        <button
          class="resource-button${selected ? " is-selected" : ""}"
          type="button"
          data-resource-id="${resource.id}"
          aria-pressed="${selected}"
        >
          <span class="resource-icon${resource.type === "arpeggio" ? " arpeggio" : ""}" aria-hidden="true">${symbol}</span>
          <span class="resource-copy">
            <span class="resource-title">${resource.name}</span>
            <span class="resource-meta"><span>${typeLabel}</span><span aria-hidden="true">·</span><span>${resource.range}</span><span aria-hidden="true">·</span><span>${resource.level}</span></span>
          </span>
          <span class="resource-arrow" aria-hidden="true">›</span>
        </button>
      `;
    })
    .join("");

  resultCount.textContent = `${visibleResources.length} ${visibleResources.length === 1 ? "resource" : "resources"}`;
  emptyState.hidden = visibleResources.length !== 0;
  renderDetail(visibleResources.find((resource) => resource.id === selectedId));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderResources();
  });
});

searchInput.addEventListener("input", renderResources);

resourceList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-resource-id]");
  if (!button) return;

  selectedId = button.dataset.resourceId;
  renderResources();
});

renderResources();
