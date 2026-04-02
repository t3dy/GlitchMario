// GlitchMario — Timeline, Glossary, and NES History
(async function () {
  const resp = await fetch('data.json');
  const DATA = await resp.json();

  // === NES HISTORY DATA (inline) ===
  const NES_HISTORY = [
    { year: "1983", title: "Famicom Launch", desc: "Nintendo releases the Family Computer in Japan with the Ricoh 2A03 CPU+APU chip. Five audio channels. 1.789773 MHz. The sound of a generation begins.", type: "music" },
    { year: "1985", title: "NES Launches in North America", desc: "The Nintendo Entertainment System reaches the US. Koji Kondo's Super Mario Bros. soundtrack becomes the most recognized game music in history.", type: "music" },
    { year: "1986", title: "Metroid and Castlevania", desc: "Two soundtracks that push the APU further: Hirokazu Tanaka's atmospheric Metroid and Kinuyo Yamashita's gothic Castlevania. Both demonstrate that 4 channels can create mood, not just melody.", type: "music" },
    { year: "1987", title: "Contra and Mega Man", desc: "Konami's pre-VRC sound driver reaches maturity with Contra. Capcom debuts Mega Man with Manami Matsumae's energetic compositions. Two different driver architectures, both pushing volume envelope complexity.", type: "music" },
    { year: "1988", title: "VRC6: Extra Channels", desc: "Konami releases Castlevania III in Japan with the VRC6 mapper chip, adding 2 extra pulse channels and a sawtooth wave. The NES gets 8-channel audio — but only in Japan.", type: "music" },
    { year: "1989", title: "FamiTracker Precursors", desc: "Japanese composers begin using custom composition tools to write NES music. The concept of a 'tracker' for NES audio takes shape, presaging FamiTracker by over a decade.", type: "music" },
    { year: "1990", title: "Battletoads: Rare's Audio Engine", desc: "Rare develops an unusually complex sound engine for Battletoads with sweep-unit vibrato, micro-tuning, and atmospheric noise builds. NSF extraction cannot replicate its in-game behavior.", type: "music" },
    { year: "1991", title: "nesdev.org Era Begins", desc: "Early NES hardware documentation starts circulating on BBSes and FTP sites. The APU register map ($4000-$4017) is documented for the first time by the homebrew community.", type: "hack" },
    { year: "1993", title: "iNES Format Created", desc: "Marat Fayzullin creates the iNES ROM format, standardizing how NES ROMs are distributed. The .nes file extension becomes universal. Mapper numbering begins.", type: "emu" },
    { year: "1994", title: "NESticle Released", desc: "Bloodlust Software releases NESticle, the first widely-used NES emulator for DOS/Windows. NES emulation goes mainstream. Accuracy is poor but accessibility is revolutionary.", type: "emu" },
    { year: "1996", title: "NSF Format Created", desc: "Kevin Horton and others define the NES Sound Format (.nsf), allowing NES music to be played outside of game ROMs. The NSF spec isolates the sound driver code from the rest of the game.", type: "music" },
    { year: "1997", title: "NSFPlay and Winamp Plugins", desc: "NSF player plugins bring NES music to media players. For the first time, people can listen to NES soundtracks without running an emulator or owning the cartridge.", type: "music" },
    { year: "1998", title: "Nesdev Wiki Founded", desc: "The Nesdev Wiki begins collecting precise hardware documentation. APU timing, register behavior, and edge cases are meticulously documented by hardware testers.", type: "hack" },
    { year: "2000", title: "FCE Ultra Released", desc: "FCE Ultra becomes the dominant open-source NES emulator. Its codebase serves as a reference implementation for APU behavior for years.", type: "emu" },
    { year: "2002", title: "Blargg's APU Tests", desc: "Blargg (Shay Green) creates comprehensive NES APU test ROMs that verify emulator accuracy at the register level. These tests become the gold standard for APU emulation correctness.", type: "music" },
    { year: "2004", title: "FamiTracker 0.1", desc: "jsr releases the first version of FamiTracker, a Windows tracker for composing NES music. It becomes the dominant tool for the chiptune community, supporting all 5 APU channels plus expansion audio.", type: "music" },
    { year: "2006", title: "Blip_Buffer: Band-Limited Synthesis", desc: "Blargg creates blip_buf, a band-limited audio synthesis library that eliminates aliasing in emulated NES audio. The characteristic 'clean' sound of modern NES emulators traces back to this library.", type: "music" },
    { year: "2008", title: "PowerPak: Flash Cart for Real Hardware", desc: "RetroUSB releases the PowerPak, allowing NSF files and homebrew ROMs to run on original NES hardware. NES music returns to the original DACs it was designed for.", type: "hack" },
    { year: "2010", title: "Nestopia Undead Fork", desc: "The Nestopia emulator is forked as 'Nestopia UE' after the original author abandons the project. Cycle-accurate emulation becomes the community standard.", type: "emu" },
    { year: "2011", title: "FCEUX Debugging Suite", desc: "FCEUX adds a comprehensive debugging suite with PPU viewer, nametable viewer, and hex editor. ROM hackers can now inspect memory in real-time. Disassembly of sound drivers becomes practical.", type: "hack" },
    { year: "2013", title: "NESdev Sound Driver Disassemblies", desc: "Community members begin publishing complete disassemblies of major game sound drivers: Konami, Capcom, Nintendo first-party. The inner workings of classic NES music become readable source code.", type: "music" },
    { year: "2014", title: "NSFe: Extended NSF Format", desc: "The NSFe format extends NSF with metadata: track names, durations, and fade times. No more guessing which song number corresponds to which level.", type: "music" },
    { year: "2016", title: "Mesen Emulator Released", desc: "Sour releases Mesen, a high-accuracy NES emulator with APU trace capture. For the first time, every APU register write can be logged per-frame during actual gameplay. This capability makes GlitchMario possible.", type: "emu" },
    { year: "2018", title: "NESMaker: Visual Game Creation", desc: "NESMaker launches on Kickstarter, allowing visual creation of real NES ROMs. The homebrew scene expands beyond programmers to artists and designers.", type: "hack" },
    { year: "2019", title: "Micro Mages: Modern NES Development", desc: "Morphcat Games releases Micro Mages, a 40KB NES game that pushes the hardware beyond what 1980s developers achieved. Modern understanding of the APU enables more sophisticated sound.", type: "hack" },
    { year: "2020", title: "nesdoug Tutorials", desc: "Doug Fraker publishes comprehensive NES development tutorials covering audio programming. Sound driver architecture becomes accessible to hobbyist developers.", type: "music" },
    { year: "2022", title: "Mesen 2: Multi-System", desc: "Mesen 2 launches with expanded APU debugging, per-register CSV export, and support for multiple systems. The tool that enables frame-level NES audio capture reaches its mature form.", type: "emu" },
    { year: "2024", title: "AI-Assisted ROM Analysis", desc: "Large language models begin assisting with ROM disassembly and sound driver reverse engineering. Pattern recognition across driver families accelerates identification of command formats.", type: "hack" },
    { year: "2025", title: "ReapNES: NES Audio in a DAW", desc: "The ReapNES project creates JSFX synthesizers that emulate the NES APU inside REAPER. For the first time, NES music can be played, edited, and rendered in a professional DAW with CC automation.", type: "music" },
    { year: "2026", title: "GlitchMario: The Pipeline", desc: "Mesen trace capture + mesen_to_midi.py + generate_project.py + ReapNES_Console.jsfx. 50 games, 1,099 MIDIs, 17 blunders, and one Mario overworld theme at 80% fidelity. The glitches were the best part.", type: "music" }
  ];

  // === RENDER CARDS ===
  const container = document.getElementById('cards-container');
  let activeFilter = 'all';
  let activeDay = 'all';

  function renderCards() {
    const events = DATA.events.filter(e => {
      if (activeFilter !== 'all' && e.category !== activeFilter) return false;
      if (activeDay !== 'all' && e.day !== parseInt(activeDay)) return false;
      return true;
    });

    container.innerHTML = events.map(e => `
      <div class="card" data-id="${e.id}">
        <div class="card-stripe stripe-${e.category}"></div>
        <div class="card-header">
          <span class="card-id">#${String(e.id).padStart(3, '0')}</span>
          <span class="card-title">${e.title}</span>
        </div>
        <p class="card-summary">${e.summary.length > 200 ? e.summary.slice(0, 200) + '...' : e.summary}</p>
        <div class="card-meta">
          <span class="card-tag tag-${e.category}">${e.category}</span>
          <span class="card-day">Day ${e.day} &middot; ${e.phase}</span>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', () => openModal(parseInt(card.dataset.id)));
    });
  }

  // === FILTER BUTTONS ===
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderCards();
    });
  });

  document.querySelectorAll('.day-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDay = btn.dataset.day;
      renderCards();
    });
  });

  // === MODAL ===
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');

  function openModal(id) {
    const e = DATA.events.find(ev => ev.id === id);
    if (!e) return;

    const termsHtml = (e.terms || []).map(t =>
      `<span class="modal-term" data-term="${t}">${t}</span>`
    ).join('');

    const docsHtml = (e.docs || []).length > 0
      ? `<h3>Source Documents</h3><ul class="modal-docs">${e.docs.map(d => `<li>${d}</li>`).join('')}</ul>`
      : '';

    modalBody.innerHTML = `
      <h2>#${String(e.id).padStart(3, '0')} &mdash; ${e.title}</h2>
      <span class="card-tag tag-${e.category} modal-cat">${e.category}</span>
      <span class="card-day" style="margin-left:0.5rem">Day ${e.day} &middot; ${e.phase}</span>
      <p class="modal-summary">${e.summary}</p>
      ${termsHtml ? `<h3>Technical Terms</h3><div class="modal-terms">${termsHtml}</div>` : ''}
      ${docsHtml}
    `;

    modal.classList.remove('hidden');

    // Click a term to scroll to glossary
    modalBody.querySelectorAll('.modal-term').forEach(el => {
      el.addEventListener('click', () => {
        modal.classList.add('hidden');
        const input = document.getElementById('glossary-filter');
        input.value = el.dataset.term;
        input.dispatchEvent(new Event('input'));
        document.getElementById('glossary').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-close'))
      modal.classList.add('hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.add('hidden');
  });

  // === GLOSSARY ===
  const glossaryContainer = document.getElementById('glossary-container');
  const glossaryFilter = document.getElementById('glossary-filter');

  function renderGlossary(filter = '') {
    const terms = Object.entries(DATA.glossary)
      .filter(([term]) => term.toLowerCase().includes(filter.toLowerCase()))
      .sort(([a], [b]) => a.toLowerCase().localeCompare(b.toLowerCase()));

    glossaryContainer.innerHTML = terms.map(([term, def]) => `
      <div class="glossary-item">
        <div class="glossary-term">${term}</div>
        <div class="glossary-def">${def}</div>
      </div>
    `).join('');
  }

  glossaryFilter.addEventListener('input', () => renderGlossary(glossaryFilter.value));

  // === NES HISTORY ===
  const historyContainer = document.getElementById('history-timeline');

  historyContainer.innerHTML = NES_HISTORY.map(h => {
    const badgeClass = h.type === 'music' ? 'badge-music' : h.type === 'emu' ? 'badge-emu' : 'badge-hack';
    const badgeLabel = h.type === 'music' ? 'MUSIC' : h.type === 'emu' ? 'EMULATION' : 'ROM HACKING';
    return `
      <div class="history-item ${h.type}">
        <div class="history-year">${h.year}</div>
        <div class="history-line"></div>
        <div class="history-content">
          <h3>${h.title} <span class="history-badge ${badgeClass}">${badgeLabel}</span></h3>
          <p>${h.desc}</p>
        </div>
      </div>
    `;
  }).join('');

  // === INIT ===
  renderCards();
  renderGlossary();
})();
