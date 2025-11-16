(function () {
  function includesAll(haystack, needleCsv) {
    if (!needleCsv) return true;
    const needles = needleCsv
      .toLowerCase()
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return needles.every((n) => haystack.includes(n));
  }

  // Buddies filters
  const bInterests = document.getElementById("buddy-interests");
  const bLang = document.getElementById("buddy-language");
  const bAvail = document.getElementById("buddy-availability");
  const bProgram = document.getElementById("buddy-program");
  const bCards = document.getElementById("buddy-cards");
  function filterBuddies() {
    if (!bCards) return;
    const cards = Array.from(bCards.querySelectorAll(".card"));
    const interests = (bInterests?.value || "").toLowerCase();
    const lang = (bLang?.value || "").toLowerCase();
    const avail = (bAvail?.value || "").toLowerCase();
    const prog = (bProgram?.value || "").toLowerCase();
    cards.forEach((c) => {
      const okInterests = includesAll(c.dataset.interests || "", interests);
      const okLang = includesAll(c.dataset.languages || "", lang);
      const okBio = (c.dataset.bio || "").includes(avail) || !avail;
      const okProg = (c.textContent || "").toLowerCase().includes(prog);
      c.style.display = okInterests && okLang && okBio && okProg ? "" : "none";
    });
  }
  [bInterests, bLang, bAvail, bProgram].forEach(
    (el) => el && el.addEventListener("input", filterBuddies)
  );
  filterBuddies();

  // Events filters
  const eCat = document.getElementById("event-category");
  const eDate = document.getElementById("event-date");
  const eLoc = document.getElementById("event-location");
  const eLang = document.getElementById("event-language");
  const eCards = document.getElementById("event-cards");
  function filterEvents() {
    if (!eCards) return;
    const cards = Array.from(eCards.querySelectorAll(".card"));
    const cat = (eCat?.value || "").toLowerCase();
    const date = eDate?.value || "";
    const loc = (eLoc?.value || "").toLowerCase();
    const lang = (eLang?.value || "").toLowerCase();
    cards.forEach((c) => {
      const okCat = !cat || (c.dataset.category || "") === cat;
      const okDate = !date || (c.dataset.date || "") === date;
      const okLoc = (c.dataset.place || "").includes(loc);
      const okLang = includesAll(c.dataset.languages || "", lang);
      c.style.display = okCat && okDate && okLoc && okLang ? "" : "none";
    });
  }
  [eCat, eDate, eLoc, eLang].forEach(
    (el) => el && el.addEventListener("input", filterEvents)
  );
  filterEvents();
})();
