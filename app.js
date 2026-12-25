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
  {
    id: "a-string-first-third-shift",
    type: "shift",
    name: "A string: first to third position",
    string: "A string",
    key: "",
    range: "1st to 3rd position",
    level: "Beginner",
    notes: ["B4", "D5", "D5", "B4"],
    cue: "Play B with first finger in first position, then glide that same finger up to D in third position. Keep the thumb loose, pause on arrival, then shift back.",
  },
  {
    id: "d-string-first-third-shift",
    type: "shift",
    name: "D string: first to third position",
    string: "D string",
    key: "",
    range: "1st to 3rd position",
    level: "Beginner",
    notes: ["E4", "G4", "G4", "E4"],
    cue: "Use first finger for both E in first position and G in third position. Let the finger slide lightly along the string, then check G against the open G string.",
  },
  {
    id: "g-string-first-third-shift",
    type: "shift",
    name: "G string: first to third position",
    string: "G string",
    key: "",
    range: "1st to 3rd position",
    level: "Beginner",
    notes: ["A3", "C4", "C4", "A3"],
    cue: "Start with first finger on A, travel to C in third position, and return without squeezing. Keep the bow slow and even so you can hear the landing pitch.",
  },
  {
    id: "open-string-fifths",
    type: "double-stop",
    name: "Open-string fifths",
    key: "",
    range: "Open strings",
    level: "Beginner",
    noteGroups: [["G3", "D4"], ["D4", "A4"], ["A4", "E5"], ["D4", "A4"], ["G3", "D4"]],
    cue: "Play each pair together with a slow bow, keeping the bow in contact with both neighboring strings. Use a light touch and listen for the two notes to ring cleanly.",
  },
  {
    id: "first-finger-fourths",
    type: "double-stop",
    name: "First-finger fourths",
    key: "",
    range: "First position",
    level: "Beginner",
    noteGroups: [["E4", "A4"], ["B4", "E5"], ["E4", "A4"]],
    cue: "Play E on the D string with first finger alongside the open A, then B on the A string with first finger alongside the open E. Place the finger first, then draw the bow across both strings.",
  },
  {
    id: "g-d-string-thirds",
    type: "double-stop",
    name: "G and D string thirds",
    key: "",
    range: "First position",
    level: "Beginner",
    noteGroups: [["B3", "D4"], ["C4", "E4"], ["D4", "F#4"], ["C4", "E4"], ["B3", "D4"]],
    cue: "On the G and D strings, play B with the second finger and open D, then C with the third finger and E with the first, then D with the fourth finger and F-sharp with the second. Set both fingers before bowing and listen for each third to settle in tune.",
  },
  {
    id: "open-a-e-string-crossings",
    type: "bowing",
    name: "Open-string A–E crossings",
    string: "Open A and E strings",
    key: "",
    range: "Repeated pattern",
    level: "Beginner",
    notes: ["A4", "E5", "A4", "E5", "A4", "E5", "A4", "E5"],
    detailSequenceLabel: "Crossing pattern, repeat",
    detailNoteLabel: "Open-string notes",
    detailNoteAriaLabel: "Open-string crossing pattern",
    cue: "Play a long series of fast open-string crossings, A-E-A-E, at a steady tempo. Suzuki taught this because it isolates the movement into its simplest form. Move between strings with small, economical circles of the bow arm and flexible fingers.",
  },
  {
    id: "eight-notes-per-bow",
    type: "bowing",
    name: "Eight notes per bow",
    key: "G major",
    range: "1 octave · 8 notes per bow",
    level: "Beginner",
    notes: ["G3", "A3", "B3", "C4", "D4", "E4", "F#4", "G4"],
    detailSequenceLabel: "Scale notes, ascending",
    detailNoteLabel: "Notes in order",
    detailNoteAriaLabel: "Scale notes ascending",
    cue: "Play a scale with eight notes in one bow. Stop the bow after each note so you can see how much bow each note used. This builds bow distribution.",
  },
  {
    id: "dotted-rhythm-g-major",
    type: "bowing",
    name: "Dotted-rhythm G major scale",
    key: "G major",
    range: "1 octave · dotted eighth–sixteenth",
    level: "Beginner",
    notes: ["G3", "A3", "B3", "C4", "D4", "E4", "F#4", "G4"],
    rhythm: "Dotted eighth–sixteenth (long–short), repeated through the scale.",
    timeSignature: "4/4",
    rhythmDurations: ["dotted-eighth", "sixteenth", "dotted-eighth", "sixteenth", "dotted-eighth", "sixteenth", "dotted-eighth", "sixteenth"],
    detailSequenceLabel: "Scale pitches, ascending",
    detailNoteLabel: "Notes in order",
    detailNoteAriaLabel: "Scale pitches ascending",
    cue: "Play the scale with a dotted rhythm. It's an easy way to train bow control without awkward bowings.",
  },
  {
    id: "first-position-half-steps",
    type: "left-hand",
    name: "First-position half steps",
    string: "D string",
    key: "",
    range: "First position",
    level: "Beginner",
    notes: ["Eb4", "E4", "F4", "F#4", "G4", "G#4", "A4"],
    detailSequenceLabel: "Chromatic finger pattern",
    detailNoteLabel: "Half-step sequence",
    detailNoteAriaLabel: "Ascending half-step notes",
    cue: "Stay in first position on the D string. Play E-flat, E, F, F-sharp, G, G-sharp, and A, moving up by one half step each time. Keep the hand frame relaxed and listen for each neighboring pitch.",
  },
  {
    id: "d-string-finger-taps",
    type: "left-hand",
    name: "Finger taps while bowing",
    string: "D string",
    key: "",
    range: "Fingers 1–4",
    level: "Beginner",
    notes: ["E4", "F#4", "G4", "A4", "A4", "G4", "F#4", "E4"],
    detailSequenceLabel: "Finger pattern, up and back",
    detailNoteLabel: "D-string notes",
    detailNoteAriaLabel: "D-string finger tap notes",
    cue: "Bow a steady D-string pattern as you drop and release fingers one through four in turn. Keep the bow moving through each tap; use light, springy fingers and a relaxed hand.",
  },
  {
    id: "vibrato-light-pressure",
    type: "vibrato",
    name: "Light-pressure tone drill",
    string: "D string",
    key: "",
    range: "Third finger, first position",
    level: "Beginner",
    notes: ["G4"],
    detailSequenceLabel: "Starting note",
    detailNoteLabel: "D-string pitch",
    detailNoteAriaLabel: "Starting pitch G4",
    cue: "Play a steady G with your third finger on the D string. Slowly reduce finger pressure until the note almost buzzes, then press only slightly harder until the tone is clean again. This helps reduce tension.",
  },
  {
    id: "vibrato-smooth-shift",
    type: "vibrato",
    name: "Smooth third-finger slide",
    string: "D string",
    key: "",
    range: "Third finger",
    level: "Beginner",
    notes: ["G4"],
    motion: "G4 → slide up the fingerboard several inches → return to G4",
    detailSequenceLabel: "Starting note",
    detailNoteLabel: "D-string pitch",
    detailNoteAriaLabel: "Starting pitch G4",
    cue: "Place your third finger on the D string and slowly slide it up the fingerboard several inches, then slide back. Keep the finger and thumb loose so the hand moves without sticking.",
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

function notePitchPosition(noteName) {
  const match = noteName.match(/^([A-G])([#b]?)(\d)$/);
  if (!match) return null;

  const [, letter, , octave] = match;
  const letterIndex = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 }[letter];
  const diatonicIndex = (Number(octave) + 1) * 7 + letterIndex;
  const e4Index = 5 * 7 + 2;

  return { letter, accidental: match[2], y: 102 - (diatonicIndex - e4Index) * 6 };
}

function keySignature(key) {
  if (key === "G major") return ["F#"];
  if (key === "D major") return ["F#", "C#"];
  if (key === "A major") return ["F#", "C#", "G#"];
  return [];
}

function sharpPositions(key) {
  const signaturePositions = {
    "F#": 54,
    "C#": 66,
    "G#": 42,
  };

  return keySignature(key).map((sharp, index) => ({
    symbol: sharp,
    x: 82 + index * 11,
    y: signaturePositions[sharp],
  }));
}

function renderNotation(resource) {
  const noteGroups = resource.noteGroups || resource.notes.map((note) => [note]);
  const positionedGroups = noteGroups.map((group) => group.map(notePitchPosition));
  const count = positionedGroups.length;
  const width = 460;
  const firstX = count >= 6 ? resource.timeSignature ? 137 : 118 : 140;
  const spacing = count >= 6 ? (438 - firstX - 20) / (count - 1) : 64;
  const staffLeft = 42;
  const staffRight = 438;
  const staffLines = [54, 66, 78, 90, 102];

  const keyAccidentals = sharpPositions(resource.key)
    .map(({ y, x }) => `<text class="svg-sharp" x="${x}" y="${y + 4}" aria-hidden="true">♯</text>`)
    .join("");

  const noteMarkup = positionedGroups
    .map((group, index) => {
      const x = firstX + index * spacing;
      const ys = group.map(({ y }) => y);
      const topY = Math.min(...ys);
      const bottomY = Math.max(...ys);
      const stemUp = (topY + bottomY) / 2 > 66;
      const stemX = stemUp ? x + 7 : x - 7;
      const stemStartY = stemUp ? bottomY : topY;
      const stemEndY = stemUp ? stemStartY - 32 : stemStartY + 32;
      const duration = resource.rhythmDurations?.[index];
      const ledgerMarkup = group.flatMap(({ y }) => {
        const lines = [];
        if (y > 102) {
          for (let ledgerY = 114; ledgerY <= y + 1; ledgerY += 12) {
            lines.push(`<line class="svg-ledger" x1="${x - 11}" x2="${x + 11}" y1="${ledgerY}" y2="${ledgerY}" />`);
          }
        }
        if (y < 54) {
          for (let ledgerY = 42; ledgerY >= y - 1; ledgerY -= 12) {
            lines.push(`<line class="svg-ledger" x1="${x - 11}" x2="${x + 11}" y1="${ledgerY}" y2="${ledgerY}" />`);
          }
        }
        return lines;
      }).join("");
      const noteheads = group
        .map(({ y }) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5.5" transform="rotate(-18 ${x} ${y})" />`)
        .join("");
      const localAccidentals = group
        .filter(({ letter, accidental }) => accidental && !keySignature(resource.key).includes(`${letter}${accidental}`))
        .map(({ accidental, y }) => `<text class="svg-sharp" x="${x - 16}" y="${y + 4}" aria-hidden="true">${accidental === "#" ? "♯" : "♭"}</text>`)
        .join("");
      const flagCount = duration === "sixteenth" ? 2 : duration === "eighth" || duration === "dotted-eighth" ? 1 : 0;
      const flags = Array.from({ length: flagCount }, (_, flagIndex) => {
        const offset = flagIndex * (stemUp ? 9 : -9);
        const direction = stemUp ? 1 : -1;
        const startY = stemEndY + offset;
        return `<path class="svg-flag" d="M ${stemX} ${startY} c 17 ${5 * direction} 15 ${15 * direction} 9 ${21 * direction}" />`;
      }).join("");
      const dot = duration === "dotted-eighth"
        ? `<circle class="svg-dot" cx="${x + 13}" cy="${topY - 2}" r="2" />`
        : "";

      return `
        <g class="svg-note">
          ${ledgerMarkup}
          ${localAccidentals}
          ${noteheads}
          <line class="svg-stem" x1="${stemX}" y1="${stemStartY}" x2="${stemX}" y2="${stemEndY}" />
          ${flags}
          ${dot}
        </g>
      `;
    })
    .join("");

  return `
    <svg class="staff-notation" viewBox="0 0 ${width} 156" role="img" aria-label="${resource.name} in treble clef">
      <g class="svg-staff">
        ${staffLines.map((y) => `<line x1="${staffLeft}" x2="${staffRight}" y1="${y}" y2="${y}" />`).join("")}
        <text class="svg-clef" x="49" y="101" aria-hidden="true">𝄞</text>
        ${keyAccidentals}
        ${resource.timeSignature ? `<text class="svg-time-signature" x="105" y="68">${resource.timeSignature[0]}</text><text class="svg-time-signature" x="105" y="86">${resource.timeSignature[2]}</text>` : ""}
        ${resource.timeSignature ? `<line class="svg-barline" x1="434" x2="434" y1="54" y2="102" />` : ""}
        ${noteMarkup}
      </g>
    </svg>
  `;
}

function getVisibleResources() {
  const query = searchInput.value.trim().toLowerCase();

  return resources.filter((resource) => {
    const matchesType = activeFilter === "all" || resource.type === activeFilter;
    const matchesQuery = `${resource.name} ${resource.key} ${resource.range} ${resource.string || ""} ${resource.type} ${resource.level}`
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

  const typeLabels = { scale: "Scale", arpeggio: "Arpeggio", shift: "Shifting", "double-stop": "Double stop", bowing: "Bowing", "left-hand": "Left hand", vibrato: "Vibrato prep" };
  const typeLabel = typeLabels[resource.type];
  const subtitle = resource.subtitle || (resource.key
    ? `${resource.key} · ${resource.range}`
    : resource.string
      ? `${resource.string} · ${resource.range}`
      : resource.range);
  const shiftPath = resource.type === "shift"
    ? [
      `1st position: ${resource.notes[0]}`,
      `3rd position: ${resource.notes[1]}`,
      `Return: ${resource.notes[0]}`,
    ]
    : [];
  resourceDetail.innerHTML = `
    <div class="detail-topline">
      <span class="detail-type">${typeLabel}</span>
      <span class="detail-level">${resource.level}</span>
    </div>
    <h3>${resource.name}</h3>
    <p class="detail-subtitle">${subtitle}</p>
    <p class="detail-section-label">${resource.detailSequenceLabel || (resource.type === "shift" ? "Notes, in order" : resource.type === "double-stop" ? "Notes played together" : resource.type === "bowing" ? "Crossing pattern, repeat" : "Notes, ascending")}</p>
    <div class="notation-card">
      ${renderNotation(resource)}
    </div>
    ${resource.rhythm || resource.motion ? `<p class="practice-rhythm"><strong>${resource.motion ? "Movement" : "Rhythm"}</strong>${resource.motion || resource.rhythm}</p>` : ""}
    <p class="detail-section-label note-names-label">${resource.detailNoteLabel || (resource.type === "shift" ? "Shift path" : resource.type === "double-stop" ? "Double-stop pairs" : "Note names")}</p>
    <div class="note-sequence" aria-label="${resource.detailNoteAriaLabel || (resource.type === "shift" ? "Position shift path" : resource.type === "double-stop" ? "Double-stop note pairs" : "Notes ascending")}">
      ${resource.type === "shift"
        ? shiftPath.map((step, index) => `${index ? '<span class="shift-arrow" aria-hidden="true">→</span>' : ""}<span class="note">${step}</span>`).join("")
        : resource.type === "double-stop"
          ? resource.noteGroups.map((pair) => `<span class="note">${pair.join(" + ")}</span>`).join("")
        : resource.notes.map((note) => `<span class="note">${note}</span>`).join("")}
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
      const symbols = { scale: "↗", arpeggio: "⌁", shift: "⇄", "double-stop": "♫", bowing: "↔", "left-hand": "⌘", vibrato: "〰" };
      const typeLabels = { scale: "Scale", arpeggio: "Arpeggio", shift: "Shifting", "double-stop": "Double stop", bowing: "Bowing", "left-hand": "Left hand", vibrato: "Vibrato prep" };
      const symbol = symbols[resource.type];
      const typeLabel = typeLabels[resource.type];

      return `
        <button
          class="resource-button${selected ? " is-selected" : ""}"
          type="button"
          data-resource-id="${resource.id}"
          aria-pressed="${selected}"
        >
          <span class="resource-icon${resource.type === "arpeggio" ? " arpeggio" : ""}${resource.type === "shift" ? " shift" : ""}${resource.type === "double-stop" ? " double-stop" : ""}${resource.type === "bowing" ? " bowing" : ""}${resource.type === "left-hand" ? " left-hand" : ""}${resource.type === "vibrato" ? " vibrato" : ""}" aria-hidden="true">${symbol}</span>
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
