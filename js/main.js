const PREFERENCE_KEY = "preferredCategories";

// --- 1. Hírkategóriák "szótára" (a rövid kód -> magyar név) ---

const CATEGORY_LABELS = {
  belfold: "Belföld",
  kulfold: "Külföld",
  kult: "Kult",
  sport: "Sport"
};


// --- 2. Hírek adatmodellje ---

const newsItems = [
  {
    id: 1,
    title: "Úgy tűnik, nem lesz fehér a karácsony",
    date: "2025-12-01",
    category: "belfold",
    lead: "Borongós idővel indul a december, és hóra se nagyon számíthatunk a következő két hétben.",
    content: `Az <a href="https://idokep.hu" target="_blank">Időkép</a> előrejelzése szerint sokfelé erősen felhős, borongós, szürke, helyenként tartósan párás, ködös idő vár ránk december első napjaiban. Aki a fehér karácsonyban reménykedik, valószínűleg csalódni fog, mivel az elkövetkezendő három hétben nagyjából 5-10 fok között alakul majd a hőmérséklet.`

  },
  {
    id: 2,
    title: "A Netflix megvásárolja a Warner Bros film- és streamingüzletágát",
    date: "2025-11-14",
    category: "kult",
    lead: "72 milliárd dolláros üzletről van szó.",
    content: `
    <p>A Netflix 72 milliárd dollárért vásárolja fel a Warner Bros filmstúdiót és streaming szolgáltatásait, köztük a Max és Discovery+ platformokat. A megállapodással a Netflix történetének legnagyobb akvizíciója valósul meg, ami jelentősen átrendezheti a globális szórakoztatóipari piacot - számolt be a <a href="https://www.bbc.com/news/articles/ce91x2jm5pjo" target="_blank">BBC</a> .
    Szakértők szerint a lépés a Netflix pozícióját tovább erősíti az egyre élesedő streamingversenyben, miközben a Warner Bros számára stabilabb pénzügyi hátteret és nagyobb elérést biztosíthat. A felvásárlást még jóvá kell hagyni a versenyhatóságoknak.</p>  
    `
  },
  {
    id: 3,
    title: "Karácsonyi fényárban úszik a Fehér Ház",
    date: "2025-12-03",
    category: "kulfold",
    lead: "Bemutatták az idei ünnepi dekort, és Melania Trump nem fogta vissza magát.",
    content: `
    <p>„A folyamatos költözés megtanított arra, hogy az otthon nem csak egy fizikai tér, hanem a melegség és a kényelem, amit magamban hordozok, függetlenül a környezettől” – fogalmazott az idei ünnepi dekoráció kapcsán Melania Trump.<br>
    <br>
    A karácsonyi giccsről mindig az aktuális First Lady gondoskodik: ilyenkor ezernyi égő és karácsonyfák egész sora díszíti az elnöki rezidenciát, amiről egy <a href="https://www.youtube.com/watch?v=07HD4UdFDos&t=1s" target="_blank">kisfilm</a> is készült. Mint midnen évben, úgy most sem maradhatott el a Fehér Ház mézeskalácsmása. Meglepő részletességgel készült el az ehető épület, tiszta fehér cukormázzal borítva.</p>  
    <figure>
    <img src="assets/feher_haz.jpg" alt="Fehér Ház karácsonyi dekoráció">
    <figcaption>Forrás: YouTube</figcaption>
    </figure>
  
    `
  },
  {
    id: 4,
    title: "Kikaptunk az írektől, a magyarok nem lesznek ott a vébén",
    date: "2025-11-16",
    category: "sport",
    lead: "Másodperceken múlt a döntetlen, de az utolsó utáni percben Írország belőtte a harmadik gólt. Elúszott pótselejtező.",
    content: `
    <p>Marco Rossi csapata végül Parrott harmadik góljával vesztette el a meccset. Kifejezetten erősen kezdett a magyar csapat az írek elleni vb-selejtezőn: Szoboszlai Dominik több szögletet is rúgott, majd Lukács Dániel talált először a kapuba.<br>
    <br>

    Nem sokkal később Szalai Attila a tizenhatoson belül rúgta meg Ogbenét, amiért jogos büntetőt ítélt meg a bíró. Írország húsz perc után kiegyenlített. A 37. percben ismét Varga Barnabásnak köszönhetően vettük át a vezetést. A második félidőben azonban ismét kiegyenlítettek az írek, ami még mindig esélyt adhatott a pótselejtezős magyar álmoknak.<br> 
    <br>
    A reményt az ötperces hosszabbításon néhány másodperccel túlfutva vesztettük el, amikor Parrott ismét betalált. Ezzel 3-2-re nyertek az írek, a magyarok pedig már biztosan lemaradnak a 2026-os világbajnokságról.</p>  
  `
    },
  {
    id: 5,
    title: "Idén már fizetős lesz a budapesti parkolás a két ünnep között",
    date: "2025-11-15",
    category: "belfold",
    lead: "A korábbi évek gyakorlatával szakítva nem lesz ingyenes a kerületi parkolás karácsonykor",
    content: `
    <p>A Fővárosi Önkormányzat még 2024-ben módosította a parkolási rendeletet, miszerint az idei évtől a december 24. és január 1. közötti munkanapokon is fizetni kell majd a közterületi parkolásért.<br>
    <br>
    Az intézkedés célja, hogy az ünnepek alatti különösen zsúfolt napokon megkönnyítsék a helyben lakók számára a parkolást. Korábban sok panasz érkezett, hogy az ingyenes várakozók hosszú időre elfoglalják a helyeket, ezért alakítottak a szabályozáson. <br>
    <br> 
    „A Fővárosi Közgyűlés még 2024-ben módosította a parkolási rendeletet, így az idei évtől a két ünnep közötti munkanapokon is fizetős a közterületi parkolás” - írta a Fővárosi Önkormányzat a <a href="https://telex.hu/belfold/2025/12/02/budapest-fovaros-karacsony-unnep-ingyenes-parkolas-rendelet-modositas-1" target="_blank">Telex</a> megkeresésére.</p>  
  `
  },
  {
    id: 6,
    title: "Kisorsolták, kik játsszák a 2026-os foci-vb nyitómeccsét",
    date: "2025-12-06",
    category: "sport",
    lead: "Mexikó és Dél-Afrika mérkőznek meg egymással.",
    content: `
    <p>Pénteken Washingtonban tartották a 2026-os labdarúgó világbajnokság csoportkörének sorsolását. Kiderült, hogy a címvédő Argentína az osztrák, az algériai és a jordán válogatottal került össze. A torna június 11-én kezdődik, a nyitómeccset pedig Mexikó és Dél-Afrika játssza Mexikóvárosban.<br>
    <br>
    A sorsolás egyik legjobban várt kérdése az volt, hová kerül a Haaland vezette Norvégia: a norvégok végül a franciákkal és Szenegállal kerültek össze. Anglia és Horvátország egy négyesbe került, míg Németország európai rivális nélkül, a vb-történet legkisebb nemzete, Curaçao ellen kezd. Portugália, Spanyolország, Hollandia és Belgium szintén nem kapott európai csoportellenfelet, bár a spanyoloknak Uruguay jutott.
    `
  },
  {
    id: 7,
    title: "Kóbor fókakölyök sétált be egy új-zélandi bárba",
    date: "2025-11-09",
    category: "kulfold",
    lead: "A hely tulajdonosa először kutyának hitte, majd észrevette, ki néz vele szembe.",
    content: ` 
    A vendégek megpróbálták kiterelni a richmondi kézműves sörözőből, de a fókakölyök a fürdőszobába menekült, majd egy mosogatógép alá bújt - írja a <a href="https://www.theguardian.com/world/2025/dec/05/baby-fur-seal-wanders-into-bar-in-new-zealand" target="_blank">Guardian</a>.
    Végül egy kutyaszállító ládával és egy adag lazaccal sikerült előcsalogatni, a természetvédelmi szakemberek pedig hamar megérkeztek. Mint kiderült, egész nap keresték a csavargó állatot — ez már a negyedik riasztásuk volt aznap.
    `
  },
  {
    id: 8,
    title: "Meghalt Kálloy Molnár Péter ",
    date: "2025-11-08",
    category: "kult",
    lead: "A színész 55 éves volt",
    content: `<p> Kálloy Molnár Péter rövid lefolyású betegségben hunyt el - közölte a család az MTI-vel. A színész, rendező, zenész és drámaíró mindössze 55 éves volt. <br>
    <br>
    Búcsúztatásáról a hozzátartozói később adnak tájékoztatást.</p>
    `
  }
];


// --- 3. Segédfüggvény: dátum formázása magyarosabban (egyszerűen) ---

function formatDate(isoDate) {
  // "2025-11-15" -> "2025. 11. 15."
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${year}. ${month}. ${day}.`;
}

// --- 5. Felhasználói preferenciák kezelése (localStorage) ---

function loadPreferences() {
  try {
    const stored = localStorage.getItem(PREFERENCE_KEY);
    if (!stored) {
      // alapértelmezett: minden kategória látszik
      return ["belfold", "kulfold", "kult", "sport"];
    }
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return ["belfold", "kulfold", "kult", "sport"];
  } catch (e) {
    console.error("Nem sikerült betölteni a beállításokat:", e);
    return ["belfold", "kulfold", "kult", "sport"];
  }
}

function savePreferences(categories) {
  try {
    localStorage.setItem(PREFERENCE_KEY, JSON.stringify(categories));
  } catch (e) {
    console.error("Nem sikerült menteni a beállításokat:", e);
  }
}

// --- 4. Hírek kirajzolása a főoldalon ---

function renderNewsList(list) {
  const container = document.getElementById("news-feed");
  if (!container) return;

  // Tisztítsuk ki a konténert
  container.innerHTML = "";

  // Ha nincs hír, placeholder szöveg
  if (!list || list.length === 0) {
    container.innerHTML = `
      <div class="news-placeholder">
        <p>Ehhez a nézethez jelenleg nincs megjeleníthető hír.</p>
      </div>
    `;
    return;
  }

  // Dátum szerint csökkenő sorrend
  const sorted = [...list].sort((a, b) => b.date.localeCompare(a.date));

  sorted.forEach((item) => {
    const article = document.createElement("article");
    article.className = "news-card";

    const categoryLabel = CATEGORY_LABELS[item.category] || item.category;

    // A hír kártya alap HTML-je
    article.innerHTML = `
      <h2 class="news-title">${item.title}</h2>
      <div class="news-meta">
        <span class="news-date">${formatDate(item.date)}</span>
        <span class="news-separator">•</span>
        <span class="news-category">${categoryLabel}</span>
      </div>
      <p class="news-lead">${item.lead}</p>
      <div class="news-content card-content">
        ${item.content || ""}
      </div>
      <button type="button" class="news-read-more">Tovább</button>
    `;

    // Lenyíló / összecsukható rész
    const contentEl = article.querySelector(".news-content");
    const readMoreBtn = article.querySelector(".news-read-more");

    // Kezdetben elrejtjük a teljes cikket
    if (contentEl) {
      contentEl.classList.remove("open");
    }

    // Ha van content, működjön a Tovább/Kevesebb gomb
    if (readMoreBtn && contentEl && item.content) {
      readMoreBtn.addEventListener("click", () => {
        const isOpen = contentEl.classList.toggle("open");
        readMoreBtn.textContent = isOpen ? "Kevesebb" : "Tovább";
      });
    } else if (readMoreBtn && !item.content) {
      // Ha nincs teljes cikk, rejtsük el a gombot
      readMoreBtn.style.display = "none";
    }

    container.appendChild(article);
  });
}

// --- 6. Beállítások oldal inicializálása ---

function initSettingsPage() {
  const form = document.getElementById("settings-form");
  if (!form) return; // nem a beállítások oldalon vagyunk

  const messageEl = document.getElementById("settings-message");
  const checkboxes = Array.from(
    form.querySelectorAll('input[name="category"]')
  );

  // Korábban elmentett beállítások betöltése
  const prefs = loadPreferences();
  checkboxes.forEach(cb => {
    cb.checked = prefs.includes(cb.value);
  });

  // Mentés kezelése
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selected = checkboxes
      .filter(cb => cb.checked)
      .map(cb => cb.value);

    if (selected.length === 0) {
      messageEl.textContent = "Legalább egy rovatot ki kell választanod.";
      messageEl.style.color = "#dc2626"; // piros
      return;
    }

    savePreferences(selected);
    messageEl.textContent = "Beállítások mentve. A címlapod ezekből a rovatokból fog épülni.";
    messageEl.style.color = "#16a34a"; // zöld
  });
}

// ====== OLDALSÓ MENÜ LOGIKÁJA ======

function initSideMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const sideMenu = document.getElementById("side-menu");
  const closeBtn = document.getElementById("side-menu-close");
  const backdrop = document.getElementById("side-menu-backdrop");

  // Ha nincs menüelem, akkor nem ezen az oldalon vagyunk (bár nálad minden oldalon van)
  if (!toggleBtn || !sideMenu || !backdrop) {
    return;
  }

  function openMenu() {
    sideMenu.classList.add("open");
    backdrop.classList.add("open");
  }

  function closeMenu() {
    sideMenu.classList.remove("open");
    backdrop.classList.remove("open");
  }

  toggleBtn.addEventListener("click", () => {
    openMenu();
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      closeMenu();
    });
  }

  // Ha a sötét háttérre kattint, zárjuk
  backdrop.addEventListener("click", () => {
    closeMenu();
  });

  // Esc gomb lenyomására is zárjuk
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

// --- 7. Kapcsolat űrlap inicializálása és validálása ---

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return; // nem a kapcsolat oldalon vagyunk

  const errorsEl = document.getElementById("contact-errors");
  const successEl = document.getElementById("contact-success");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorsEl.innerHTML = "";
    successEl.textContent = "";

    const errors = [];

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const birthyearInput = document.getElementById("birthyear");
    const topicSelect = document.getElementById("topic");
    const messageInput = document.getElementById("message");
    const termsCheckbox = document.getElementById("terms");

    const interestCheckboxes = Array.from(
      form.querySelectorAll('input[name="interest"]')
    );

    // 1. Név: legalább 3 karakter
    const nameValue = nameInput.value.trim();
    if (nameValue.length < 3) {
      errors.push("A név mezőben legalább 3 karaktert adj meg.");
    }

    // 2. E-mail: nem üres, tartalmazza az @ jelet
    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      errors.push("Az e-mail megadása kötelező.");
    } else if (!emailValue.includes("@")) {
      errors.push("Az e-mail formátuma nem tűnik helyesnek.");
    }

    // 3. Születési év: szám 1900 és 2025 között, és legalább 16 éves
    const birthyear = parseInt(birthyearInput.value, 10);
    if (isNaN(birthyear) || birthyear < 1900 || birthyear > 2025) {
      errors.push("Adj meg egy érvényes születési évet 1900 és 2025 között.");
    } else {
      const age = 2025 - birthyear;
      if (age < 16) {
        errors.push("A kapcsolatfelvételhez legalább 16 évesnek kell lenned.");
      }
    }

    // 4. Téma kiválasztása
    if (!topicSelect.value) {
      errors.push("Válassz egy témát a listából.");
    }

    // 5. Legalább egy érdeklődési rovat kiválasztása
    const selectedInterests = interestCheckboxes.filter(cb => cb.checked);
    if (selectedInterests.length === 0) {
      errors.push("Válassz ki legalább egy rovatot, ami érdekel.");
    }

    // 6. Üzenet: legalább 10 karakter
    const messageValue = messageInput.value.trim();
    if (messageValue.length < 10) {
      errors.push("Az üzenet mezőben legalább 10 karaktert írj.");
    }

    // 7. Feltételek elfogadása
    if (!termsCheckbox.checked) {
      errors.push("El kell fogadnod, hogy az üzeneted feldolgozásra kerül.");
    }

    if (errors.length > 0) {
      // Hibák megjelenítése
      errors.forEach((err) => {
        const li = document.createElement("li");
        li.textContent = err;
        errorsEl.appendChild(li);
      });
      return;
    }

    // Ha nincs hiba:
    successEl.textContent = "Köszönjük az üzeneted! (Teszt projekt: az adatokat nem továbbítjuk.)";
    form.reset();
  });
}

// --- 5. Indítás betöltéskor ---

document.addEventListener("DOMContentLoaded", () => {
  const newsContainer = document.getElementById("news-feed");
  const sidebarMsgEl = document.getElementById("sidebar-preferences-message");

  if (newsContainer) {
    const pageCategory = newsContainer.dataset.category;

    if (pageCategory) {
      // Rovatoldal: csak az adott kategória hírei
      const filtered = newsItems.filter(
        (item) => item.category === pageCategory
      );
      renderNewsList(filtered);

    } else {
      // Címlap: személyre szabott mix
      const prefs = loadPreferences();
      const filtered = newsItems.filter((item) =>
        prefs.includes(item.category)
      );
      renderNewsList(filtered);

      // --- Legutóbbi beállítások szöveg frissítése a sidebarban ---
      if (sidebarMsgEl) {
        const stored = localStorage.getItem(PREFERENCE_KEY);

        // csak akkor írjuk át, ha TÉNYLEG van mentett beállítás
        if (stored) {
          try {
            const saved = JSON.parse(stored);

            if (Array.isArray(saved) && saved.length > 0) {
              const labels = saved.map(
                (cat) => CATEGORY_LABELS[cat] || cat
              );
              sidebarMsgEl.textContent =
                "A címlapodon ezekből a rovatokból jelennek meg hírek: " +
                labels.join(", ") +
                ".";
            } else {
              sidebarMsgEl.innerHTML = `
                Még nincs elmentett beállítás. Látogasd meg a
                <a href="settings.html">Beállítások</a> oldalt.
              `;
            }
          } catch (e) {
            console.error("Hibás beállítás a localStorage-ben:", e);
            sidebarMsgEl.innerHTML = `
              Hiba történt a beállítások betöltésekor. Próbáld újra a
              <a href="settings.html">Beállítások</a> oldalon.
            `;
          }
        } else {
          // nincs stored – maradhat az alap szöveg, vagy ezt:
          sidebarMsgEl.innerHTML = `
            Még nincs elmentett beállítás. Látogasd meg a
            <a href="settings.html">Beállítások</a> oldalt.
          `;
        }
      }
    }
  }

  // Beállítások oldal inicializálása (ha ott vagyunk)
  initSettingsPage();

  // Kapcsolat űrlap inicializálása (ha ott vagyunk)
  initContactForm();

  // Oldalsó menü inicializálása
  initSideMenu();
});
