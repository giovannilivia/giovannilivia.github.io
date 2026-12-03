const GAMES = [
  // Nintendo DS
  {
    title: "Diddy Kong Racing DS",
    console: "Nintendo DS",
    category: "Spinoff",
    year: 2007,
    sales: 1.5,
    image: "DKRDS_NA_box_art.jpg.webp"
  },
  {
    title: "Mario vs. Donkey Kong: Mini-Land Mayhem!",
    console: "Nintendo DS",
    category: "Spinoff",
    year: 2010,
    sales: 2.38,
    image: "MvsDKMLM.jpg.webp"
  },
  {
    title: "Mario & Luigi: Bowser's Inside Story",
    console: "Nintendo DS",
    category: "Spinoff",
    year: 2009,
    sales: 4.56,
    image: "Bowsersinsidestorycover.jpg.webp"
  },
  {
    title: "Mario & Luigi: Partners in Time",
    console: "Nintendo DS",
    category: "Spinoff",
    year: 2005,
    sales: 1.73,
    image: "MarioLuigiPartnersTimeBox.jpg.webp"
  },
  {
    title: "New Super Mario Bros.",
    console: "Nintendo DS",
    category: "Mainline",
    year: 2006,
    sales: 30.8,
    image: "New_Super_Mario_Bros_box.png.webp"
  },
  {
    title: "Super Mario 64 DS",
    console: "Nintendo DS",
    category: "Mainline",
    year: 2004,
    sales: 11.06,
    image: "Sm64ds.jpg"
  },
  {
    title: "Yoshi's Island DS",
    console: "Nintendo DS",
    category: "Yoshi",
    year: 2006,
    sales: 2.91,
    image: "YI2boxart.jpg"
  },

  // Wii
  {
    title: "Donkey Kong Country Returns",
    console: "Wii",
    category: "Donkey Kong",
    year: 2010,
    sales: 6.53,
    image: "DKCRBoxart.jpg"
  },
  {
    title: "Mario & Sonic at the London 2012 Olympic Games",
    console: "Wii",
    category: "Other",
    year: 2011,
    sales: 2.4,
    image: "MASATLOG_Cover.png"
  },
  {
    title: "Mario & Sonic at the Olympic Winter Games",
    console: "Wii",
    category: "Other",
    year: 2009,
    sales: 3.74,
    image: "MSWG_UScover.jpg"
  },
  {
    title: "Mario Kart Wii",
    console: "Wii",
    category: "Mario Kart",
    year: 2008,
    sales: 37.38,
    image: "Mkwii.jpg"
  },
  {
    title: "Mario Party 9",
    console: "Wii",
    category: "Mario Party",
    year: 2012,
    sales: 3.11,
    image: "MP9Boxart.jpg"
  },
  {
    title: "Mario Sports Mix",
    console: "Wii",
    category: "Other",
    year: 2010,
    sales: 1.54,
    image: "MSM-NAboxart.png"
  },
  {
    title: "Mario Strikers Charged",
    console: "Wii",
    category: "Other",
    year: 2007,
    sales: 1.77,
    image: "USCover_MSCF.jpg"
  },
  {
    title: "New Super Mario Bros. Wii",
    console: "Wii",
    category: "Mainline",
    year: 2009,
    sales: 30.32,
    image: "NSMBW_NA_Box_Art.jpg"
  },
  {
    title: "Super Mario All-Stars Limited Edition",
    console: "Wii",
    category: "Mainline",
    year: 2010,
    sales: 2.24,
    image: "Cover_SMA25A.jpg"
  },
  {
    title: "Super Mario Galaxy",
    console: "Wii",
    category: "Mainline",
    year: 2007,
    sales: 12.8,
    image: "Super_Mario_Galaxy_NA_Box_Art.jpg"
  },
  {
    title: "Super Mario Galaxy 2",
    console: "Wii",
    category: "Mainline",
    year: 2010,
    sales: 7.41,
    image: "Smg2boxart.png"
  },
  {
    title: "Super Paper Mario",
    console: "Wii",
    category: "Spinoff",
    year: 2007,
    sales: 4.23,
    image: "SuperPaperMarioBoxart.jpg"
  },
  {
    title: "Super Smash Bros. Brawl",
    console: "Wii",
    category: "Super Smash Bros.",
    year: 2008,
    sales: 13.32,
    image: "SSBB_Cover.jpeg"
  },
  {
    title: "Wario Land: Shake It!",
    console: "Wii",
    category: "Wario",
    year: 2008,
    sales: 1.0,
    image: "WarioLandShakeIt.jpg"
  },

  // Nintendo 3DS
  {
    title: "Donkey Kong Country Returns 3D",
    console: "Nintendo 3DS",
    category: "Donkey Kong",
    year: 2013,
    sales: 1.52,
    image: "DKCR3Dboxcover.png"
  },
  {
    title: "Luigi's Mansion: Dark Moon",
    console: "Nintendo 3DS",
    category: "Luigi",
    year: 2013,
    sales: 6.48,
    image: "LM_Dark_Moon_box_art.jpg"
  },
  {
    title: "Mario & Luigi: Dream Team",
    console: "Nintendo 3DS",
    category: "Spinoff",
    year: 2013,
    sales: 2.08,
    image: "Box_NA_-_Mario_&_Luigi_Dream_Team.png"
  },
  {
    title: "Mario Kart 7",
    console: "Nintendo 3DS",
    category: "Mario Kart",
    year: 2011,
    sales: 18.99,
    image: "Mario-Kart-7-Box-Art.jpg"
  },
  {
    title: "Mario Party: Island Tour",
    console: "Nintendo 3DS",
    category: "Mario Party",
    year: 2013,
    sales: 2.95,
    image: "Box_NA_-_Mario_Party_Island_Tour.png"
  },
  {
    title: "Mario Party: Star Rush",
    console: "Nintendo 3DS",
    category: "Mario Party",
    year: 2016,
    sales: 0.9,
    image: "NA_MPSR_boxart.jpg"
  },
  {
    title: "New Super Mario Bros. 2",
    console: "Nintendo 3DS",
    category: "Mainline",
    year: 2012,
    sales: 13.42,
    image: "NSMB2_NA_box_cover.png"
  },
  {
    title: "Super Mario 3D Land",
    console: "Nintendo 3DS",
    category: "Mainline",
    year: 2011,
    sales: 12.87,
    image: "SM3DL_UScover.png"
  },
  {
    title: "Super Mario Maker for Nintendo 3DS",
    console: "Nintendo 3DS",
    category: "Spinoff",
    year: 2016,
    sales: 3.17,
    image: "SuperMarioMaker3DSBoxArt.jpg"
  },
  {
    title: "Super Smash Bros. for Nintendo 3DS",
    console: "Nintendo 3DS",
    category: "Super Smash Bros.",
    year: 2014,
    sales: 9.63,
    image: "Super_Smash_Bros_for_Nintendo_3DS_US_final_boxart.jpg"
  },
  {
    title: "Ultimate NES Remix",
    console: "Nintendo 3DS",
    category: "Other",
    year: 2014,
    sales: 0.5,
    image: "Ultimate-NES-Remix-NA-boxart.png"
  },
  {
    title: "Yoshi's New Island",
    console: "Nintendo 3DS",
    category: "Yoshi",
    year: 2014,
    sales: 2.06,
    image: "Yniboxart.jpg"
  },

  // Wii U
  {
    title: "Captain Toad: Treasure Tracker",
    console: "Wii U",
    category: "Spinoff",
    year: 2014,
    sales: 1.58,
    image: "Captain_Toad_Treasure_Tracker_US_box_final.jpg"
  },
  {
    title: "Donkey Kong Country: Tropical Freeze",
    console: "Wii U",
    category: "Donkey Kong",
    year: 2014,
    sales: 2.01,
    image: "DKC-TF_box.jpeg"
  },
  {
    title: "Mario & Sonic at the Sochi 2014 Olympic Winter Games",
    console: "Wii U",
    category: "Other",
    year: 2013,
    sales: 0.8,
    image: "M&S2014_Wii_U_Boxart.jpg"
  },
  {
    title: "Mario Kart 8",
    console: "Wii U",
    category: "Mario Kart",
    year: 2014,
    sales: 8.46,
    image: "MK8_cover.jpg"
  },
  {
    title: "Mario Party 10",
    console: "Wii U",
    category: "Mario Party",
    year: 2015,
    sales: 2.27,
    image: "Mario_Party_10_box.png"
  },
  {
    title: "New Super Luigi U",
    console: "Wii U",
    category: "Luigi",
    year: 2013,
    sales: 3.07,
    image: "NSLU_NA_Box_Art.png"
  },
  {
    title: "New Super Mario Bros. U",
    console: "Wii U",
    category: "Mainline",
    year: 2012,
    sales: 5.8,
    image: "NSMBU_boxcover.png"
  },
  {
    title: "Nintendo Land",
    console: "Wii U",
    category: "Other",
    year: 2012,
    sales: 5.21,
    image: "Nintendoland_boxcover.png"
  },
  {
    title: "Super Mario 3D World",
    console: "Wii U",
    category: "Mainline",
    year: 2013,
    sales: 5.89,
    image: "Box_NA_-_Super_Mario_3D_World.png"
  },
  {
    title: "Super Mario Maker",
    console: "Wii U",
    category: "Spinoff",
    year: 2015,
    sales: 4.02,
    image: "Super_Mario_Maker_Wii_U_NA_Boxart.jpg"
  },
  {
    title: "Super Smash Bros. for Wii U",
    console: "Wii U",
    category: "Super Smash Bros.",
    year: 2014,
    sales: 5.38,
    image: "SSBWiiU_NA_Boxart.png"
  },
  {
    title: "Yoshi's Wooly World",
    console: "Wii U",
    category: "Yoshi",
    year: 2015,
    sales: 1.57,
    image: "YWW_NA_Boxart.png"
  },

  // Nintendo Switch
  {
    title: "Luigi's Mansion 3",
    console: "Nintendo Switch",
    category: "Luigi",
    year: 2019,
    sales: 14.25,
    image: "Luigi's_Mansion_3_Boxart.jpg"
  },
  {
    title: "Mario + Rabbids Kingdom Battle",
    console: "Nintendo Switch",
    category: "Spinoff",
    year: 2017,
    sales: 10.0,
    image: "MarioRabbidsCover.jpg"
  },
  {
    title: "Mario Kart 8 Deluxe",
    console: "Nintendo Switch",
    category: "Mario Kart",
    year: 2017,
    sales: 62.9,
    image: "MK8_Deluxe_-_Box_NA.png"
  },
  {
    title: "Mario Party Superstars",
    console: "Nintendo Switch",
    category: "Mario Party",
    year: 2021,
    sales: 12.89,
    image: "Mario_Party_Superstars_North_American_box_art.jpg"
  },
  {
    title: "Paper Mario: The Origami King",
    console: "Nintendo Switch",
    category: "Spinoff",
    year: 2020,
    sales: 3.34,
    image: "Paper_Mario_The_Origami_King_Boxart.png"
  },
  {
    title: "Super Mario 3D All-Stars",
    console: "Nintendo Switch",
    category: "Mainline",
    year: 2020,
    sales: 9.07,
    image: "Box_NA-Super_Mario_3D_All-Stars.png"
  },
  {
    title: "Super Mario 3D World + Bowser's Fury",
    console: "Nintendo Switch",
    category: "Mainline",
    year: 2021,
    sales: 13.47,
    image: "SM3DWBF_Box_NA_Final.png"
  },
  {
    title: "Super Mario Bros. 35",
    console: "Nintendo Switch",
    category: "Mainline",
    year: 2020,
    sales: 0.0,
    image: "1920px-Logo-Super_Mario_Bros_35.png.webp"
  },
  {
    title: "Super Mario Bros. Wonder",
    console: "Nintendo Switch",
    category: "Mainline",
    year: 2023,
    sales: 13.44,
    image: "SMBW_box_NA.png"
  },
  {
    title: "Super Mario Galaxy + Super Mario Galaxy 2",
    console: "Nintendo Switch",
    category: "Mainline",
    year: 2025,
    sales: 2.0,
    image: "Super_Mario_Galaxy_+_Super_Mario_Galaxy_2_US_box_art.jpg"
  },
  {
    title: "Super Mario Maker 2",
    console: "Nintendo Switch",
    category: "Spinoff",
    year: 2019,
    sales: 2.42,
    image: "SMM2_Box_Art.png"
  },
  {
    title: "Super Mario Odyssey",
    console: "Nintendo Switch",
    category: "Mainline",
    year: 2017,
    sales: 28.5,
    image: "SuperMarioOdyssey_-_NA_boxart.jpg"
  },
  {
    title: "Super Mario Party Jamboree",
    console: "Nintendo Switch",
    category: "Mario Party",
    year: 2024,
    sales: 5.0,
    image: "Super_Mario_Party_Jamboree_Box_NA.jpg"
  },
  {
    title: "Super Mario RPG",
    console: "Nintendo Switch",
    category: "Spinoff",
    year: 2023,
    sales: 3.31,
    image: "SMRPG_Switch_box.png"
  },
  {
    title: "Super Smash Bros. Ultimate",
    console: "Nintendo Switch",
    category: "Super Smash Bros.",
    year: 2018,
    sales: 34.66,
    image: "SSB_Ultimate_box_art.png"
  },
  {
    title: "Yoshi's Crafted World",
    console: "Nintendo Switch",
    category: "Yoshi",
    year: 2019,
    sales: 3.35,
    image: "Yoshi_Craft_World_-_Box_NA.png"
  },

  // Nintendo Switch 2
  {
    title: "Donkey Kong Bananza",
    console: "Nintendo Switch 2",
    category: "Donkey Kong",
    year: 2025,
    sales: 2.5,
    image: "Donkey_Kong_Bananza_Final_Box_Art.png"
  },
  {
    title: "Mario Kart World",
    console: "Nintendo Switch 2",
    category: "Mario Kart",
    year: 2025,
    sales: 4.0,
    image: "Mario_Kart_World_Box_NA.png"
  },
  {
    title: "Mario Tennis Fever",
    console: "Nintendo Switch 2",
    category: "Other",
    year: 2026,
    sales: 1.0,
    image: "OfficalMTFCover.jpg"
  }
];

const state = {
  console: "All",
  category: "All",
  sort: "title-asc"
};

const consoleFilter = document.getElementById("console-filter");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
const resetBtn = document.getElementById("reset-filters-btn");
const gridEl = document.getElementById("games-grid");
const resultsCountEl = document.getElementById("results-count");
const activeSummaryEl = document.getElementById("active-summary");
const quickConsoleBtns = document.querySelectorAll("#quick-console-toggles button");
const quickCategoryBtns = document.querySelectorAll("[data-quick-category]");

function getFilteredAndSortedGames() {
  const filtered = GAMES.filter((game) => {
    const matchConsole = state.console === "All" || game.console === state.console;
    const matchCategory = state.category === "All" || game.category === state.category;
    return matchConsole && matchCategory;
  });

  return filtered.sort((a, b) => {
    switch (state.sort) {
      case "title-asc":
        return a.title.localeCompare(b.title);
      case "title-desc":
        return b.title.localeCompare(a.title);
      case "year-desc":
        return b.year - a.year || a.title.localeCompare(b.title);
      case "year-asc":
        return a.year - b.year || a.title.localeCompare(b.title);
      case "sales-desc":
        return b.sales - a.sales || a.title.localeCompare(b.title);
      case "sales-asc":
        return a.sales - b.sales || a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });
}

function syncControls() {
  consoleFilter.value = state.console;
  categoryFilter.value = state.category;
  sortSelect.value = state.sort;

  quickConsoleBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.console === state.console);
  });

  const consoleText = state.console === "All" ? "All Consoles" : state.console;
  const categoryText = state.category === "All" ? "All Categories" : state.category;
  activeSummaryEl.textContent = `Console: ${consoleText} • Category: ${categoryText}`;
}

function renderGames() {
  syncControls();
  const games = getFilteredAndSortedGames();
  resultsCountEl.textContent = `${games.length} ${games.length === 1 ? "game" : "games"}`;

  if (games.length === 0) {
    gridEl.innerHTML = `<div class="empty-state"><p>No games match the current filter selection.</p></div>`;
    return;
  }

  gridEl.innerHTML = games
    .map((game) => {
      const imgSrc = game.image ? `assets/${game.image}` : "";
      const imageBlock = imgSrc
        ? `<img src="${imgSrc}" alt="${game.title} box art" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'), { className: 'tag', textContent: 'No Cover' }));">`
        : `<span class="tag">No Cover</span>`;

      return `
        <article class="item-card">
          <div class="card-image">${imageBlock}</div>
          <div class="card-info">
            <span class="tag">${game.console} • ${game.category}</span>
            <h2>${game.title}</h2>
            <p>Released: ${game.year} • Sales: ${game.sales.toFixed(2)}M</p>
          </div>
        </article>
      `;
    })
    .join("");
}

consoleFilter.addEventListener("change", (e) => {
  state.console = e.target.value;
  renderGames();
});

categoryFilter.addEventListener("change", (e) => {
  state.category = e.target.value;
  renderGames();
});

sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderGames();
});

quickConsoleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.console = btn.dataset.console;
    renderGames();
  });
});

quickCategoryBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.category = btn.dataset.quickCategory;
    renderGames();
  });
});

resetBtn.addEventListener("click", () => {
  state.console = "All";
  state.category = "All";
  state.sort = "title-asc";
  renderGames();
});

renderGames();