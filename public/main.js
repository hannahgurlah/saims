const state = {
  auth: {
    authenticated: false,
    username: "",
    role: "",
    schoolName: "",
    schoolNames: [],
  },
  teachers: [],
  inventory: [],
  bookCatalog: [],
};

const PROPERTY_CLASSIFICATIONS = {
  "01": {
    name: "Office Supplies",
    subcategories: [
      { code: "10", name: "Desk and Workspace Essentials", uacsCode: "10405020" },
      { code: "20", name: "Paper and Mailing Products", uacsCode: "10405020" },
      { code: "30", name: "Filing and Document Management", uacsCode: "10405020" },
      { code: "40", name: "Office Equipment and Technology", uacsCode: "10405020" },
      { code: "50", name: "Planning and Presentation", uacsCode: "10405020" },
    ],
  },
  "10": {
    name: "Land Assets",
    subcategories: [
      { code: "10", name: "School Site / Titled Lots", uacsCode: "10601010" },
      { code: "20", name: "Donated Land (Pending Title Transfer)", uacsCode: "10601010" },
    ],
  },
  "11": {
    name: "Land Improvements",
    subcategories: [
      { code: "10", name: "School Fences / Perimeter Walls", uacsCode: "10602000" },
      { code: "20", name: "Drainage Systems / Concrete Pathways", uacsCode: "10602000" },
      { code: "30", name: "School Gardens / Greenhouse", uacsCode: "10602000" },
    ],
  },
  "40": {
    name: "Buildings",
    subcategories: [
      { code: "10", name: "Standard School Buildings", uacsCode: "10604020" },
      { code: "20", name: "Laboratories / Tech-Voc Workshops (Computer Labs, Home Economics Buildings)", uacsCode: "10604010" },
      { code: "30", name: "Administrative Offices (Principal's Office, Faculty Rooms)", uacsCode: "10604010" },
      { code: "99", name: "Other Structures (Covered Courts, Gymnasiums, Guardhouses)", uacsCode: "10604990" },
    ],
  },
  "45": {
    name: "General Machinery",
    subcategories: [
      { code: "10", name: "Grass Cutters / Lawn Mowers", uacsCode: "10605010" },
      { code: "20", name: "Generator Sets (Power Backup)", uacsCode: "10605010" },
      { code: "30", name: "Water Pumps / Tank Systems", uacsCode: "10605010" },
    ],
  },
  "51": {
    name: "Office Equipment",
    subcategories: [
      { code: "10", name: "Air Conditioning Units", uacsCode: "10605020" },
      { code: "20", name: "Paper Shredders / Laminating Machines", uacsCode: "10605020" },
      { code: "30", name: "Photocopiers / Mimeographing Equipment", uacsCode: "10605020" },
      { code: "40", name: "Office Electric Fans", uacsCode: "10605020" },
      { code: "50", name: "Other Office Equipment", uacsCode: "10605020" },
    ],
  },
  "50": {
    name: "Information and Communication Technology Equipment",
    subcategories: [
      { code: "10", name: "Desktop Computer Complete Package", uacsCode: "10605030" },
      { code: "20", name: "Computer Printers / Scanners / 3D Printers", uacsCode: "10605030" },
      { code: "30", name: "Laptop / Notebook Computer", uacsCode: "10605030" },
      { code: "40", name: "Tablet Computer", uacsCode: "10605030" },
      { code: "50", name: "Computer Monitor / Smart Display Panels", uacsCode: "10605030" },
      { code: "60", name: "Servers / Network Switches / Routers", uacsCode: "10605030" },
      { code: "70", name: "Uninterruptible Power Supply (UPS)", uacsCode: "10605030" },
      { code: "80", name: "Multimedia Projectors", uacsCode: "10605030" },
    ],
  },
  "46": {
    name: "Agricultural and Forestry Equipment",
    subcategories: [
      { code: "10", name: "Hand Tractors / Power Tillers", uacsCode: "10605040" },
      { code: "20", name: "Garden Tool Sets (Spades, Shovels, Wheelbarrows)", uacsCode: "10605040" },
      { code: "30", name: "Hydroponics / Irrigation Tools [1]", uacsCode: "10605040" },
    ],
  },
  "47": {
    name: "Marine and Fishery Equipment",
    subcategories: [
      { code: "10", name: "Fishing Net Assemblies", uacsCode: "10605050" },
      { code: "20", name: "Outboard Motors (for School Boats)", uacsCode: "10605050" },
      { code: "30", name: "Fish Culture Tanks / Aquaponics Units", uacsCode: "10605050" },
    ],
  },
  "48": {
    name: "Airport Equipment",
    subcategories: [
      { code: "10", name: "Aviation Ground Training Tools", uacsCode: "10605060" },
      { code: "99", name: "Other Airport/Aviation Support Tools", uacsCode: "10605060" },
    ],
  },
  "53": {
    name: "Communication Equipment",
    subcategories: [
      { code: "10", name: "Public Address Systems / Gym Sound Systems", uacsCode: "10605070" },
      { code: "20", name: "Two-Way Handheld Radios (Security Walkie-Talkies)", uacsCode: "10605070" },
      { code: "30", name: "Television Monitors (for Instructional/Classroom Use)", uacsCode: "10605070" },
      { code: "40", name: "Megaphones / Audio Amplifiers", uacsCode: "10605070" },
    ],
  },
  "49": {
    name: "Construction and Heavy Equipment",
    subcategories: [
      { code: "10", name: "Concrete Mixers (Portable)", uacsCode: "10605080" },
      { code: "20", name: "Welding Machines / Heavy Lathes", uacsCode: "10605080" },
    ],
  },
  "57": {
    name: "Disaster Response and Rescue Equipment",
    subcategories: [
      { code: "10", name: "Fire Extinguishers (Heavy-duty/Wall-mounted)", uacsCode: "10605090" },
      { code: "20", name: "Emergency Rescue Kits / Spine Boards / Stretcher Units", uacsCode: "10605090" },
      { code: "30", name: "Emergency Megaphones / Siren Systems", uacsCode: "10605090" },
    ],
  },
  "58": {
    name: "Military, Police and Security Equipment",
    subcategories: [
      { code: "10", name: "CCTV Camera Systems / Digital Video Recorders (DVR)", uacsCode: "10605100" },
      { code: "20", name: "Metal Detectors (Handheld/Walk-through)", uacsCode: "10605100" },
      { code: "30", name: "Training Rifles / Dummy Replicas (for CAT)", uacsCode: "10605100" },
    ],
  },
  "54": {
    name: "Medical and Dental Equipment",
    subcategories: [
      { code: "10", name: "Weighing Scales / Height Chart Scales", uacsCode: "10605110" },
      { code: "20", name: "First Aid Storage Cabinets / Medical Tool Kits", uacsCode: "10605110" },
      { code: "30", name: "Medical Emergency Beds / Wheelchairs (School Clinic)", uacsCode: "10605110" },
      { code: "40", name: "Dental Chairs / Dental Inspection Kits", uacsCode: "10605110" },
    ],
  },
  "59": {
    name: "Printing Equipment",
    subcategories: [
      { code: "10", name: "Heavy-Duty Risograph / Digital Duplicators", uacsCode: "10605120" },
      { code: "20", name: "Paper Cutters (Heavy Industrial)", uacsCode: "10605120" },
      { code: "30", name: "Bookbinding Machines", uacsCode: "10605120" },
    ],
  },
  "60": {
    name: "Sports Equipment",
    subcategories: [
      { code: "10", name: "Basketball Goal Posts / Ring Assemblies", uacsCode: "10605130" },
      { code: "20", name: "Volleyball Net Posts / Referee Chairs", uacsCode: "10605130" },
      { code: "30", name: "Gymnastics Mats / Athletic Training Gear", uacsCode: "10605130" },
      { code: "99", name: "Other Reusable Sports Assets", uacsCode: "10605130" },
    ],
  },
  "61": {
    name: "Technical and Scientific Equipment",
    subcategories: [
      { code: "10", name: "Science Lab Kit Sets (Microscopes, Hotplates)", uacsCode: "10605140" },
      { code: "20", name: "Meteorological Tools (Weather Station Kits for Science High Schools)", uacsCode: "10605140" },
      { code: "30", name: "Engineering/Drafting Tools", uacsCode: "10605140" },
      { code: "40", name: "Musical Instruments (Drum & Lyre Kits, Pianos)", uacsCode: "10605140" },
    ],
  },
  "69": {
    name: "Other Machinery and Equipment",
    subcategories: [
      { code: "99", name: "Miscellaneous Unclassified School Machinery", uacsCode: "10605990" },
      { categoryCode: "70", code: "20", name: "Culinary / Cookery Tools (Heavy Gas Ranges, Ovens for Senior High TVL)", uacsCode: "10605990" },
    ],
  },
  "52": {
    name: "Furniture and Fixtures",
    subcategories: [
      { code: "10", name: "Student Armchairs (Plastic Monobloc / Wood)", uacsCode: "10607010" },
      { code: "20", name: "Teacher Desks / Office Tables / Conference Tables", uacsCode: "10607010" },
      { code: "30", name: "Filing Cabinets (Steel / Lateral)", uacsCode: "10607010" },
      { code: "40", name: "Whiteboards / Blackboards", uacsCode: "10607010" },
      { code: "50", name: "Bookshelves / Library Storage Racks", uacsCode: "10607010" },
      { code: "60", name: "Office Executive Chairs / Clerical Chairs", uacsCode: "10607010" },
    ],
  },
  "55": {
    name: "Books and Instructional Materials",
    subcategories: [
      { code: "10", name: "Standard Textbooks (Per Subject Area)", uacsCode: "10607020" },
      { code: "20", name: "Reference Manuals / Dictionaries / Encyclopedias", uacsCode: "10607020" },
      { code: "30", name: "Multimedia Learning Kits (Educational Flash Drives/DVD modules)", uacsCode: "10607020" },
      { code: "40", name: "Learning Modules", uacsCode: "10607020" },
    ],
  },
};

const LOCATION_CODES = { OSDS: "01", SGOD: "02", CID: "03", ES: "04", HS: "05" };
const ELEMENTARY_SCHOOL_CODES = {
  "Apid Elementary School": "01", "Awihao Elementary School": "02", "Bagakay Elementary School": "03", "Bato Elementary School": "04", "Biga Elementary School": "05", "Bulongan Elementary School": "06", "Bunga Elementary School": "07", "Buswang Elementary School": "08", "Calibasan Elementary School": "09", "Calong-Calong Elementary School": "10", "Cambang-ug Elementary School": "11", "Canlumampao Elementary School": "12", "Cantabaco Elementary School": "13", "Capt. Claudio Elementary School": "14", "Carmen Elementary School": "15", "Don Andres Soriano Elementary School": "16", "Dumlog Elementary School": "17", "Fulgencio Dolino Elementary School": "18", "Gen. Pantaleon del Rosario Elementary School": "19", "Himatugan Elementary School": "20", "Ibo Elementary School": "21", "Jacinta Larosa Elementary School": "22", "Landahan Elementary School": "23", "Loay Elementary School": "24", "Lower Campo 8 Elementary School": "25", "Lower Tubod Elementary School": "26", "Luas Elementary School": "27", "Lubo Elementary School": "28", "Magdugo Elementary School": "29", "Mainggit Elementary School": "30", "Makatol Elementary School": "31", "Malubog Elementary School": "32", "Matab-ang Elementary School": "33", "Media Once Elementary School": "34", "Minolos Elementary School": "35", "New Bucao Elementary School": "36", "North City Central School": "37", "Old Bucao Elementary School": "38", "Pandongbato Elementary School": "39", "Pangamihan Elementary School": "40", "Poog Elementary School": "41", "Putingbato Elementary School": "42", "Sagay Elementary School": "43", "Sam-ang Elementary School": "44", "Sangi Elementary School": "45", "South City Central School": "46", "Subayon Elementary School": "47", "Talavera Elementary School": "48", "Tongkay Elementary School": "49", "Upper Campo 8 Elementary School": "50",
};
const HIGH_SCHOOL_CODES = {
  "Awihao National High School": "01", "Bato National High School": "02", "Bunga National High School": "03", "Cantabaco National High School": "04", "Don Andres Soriano National High School": "05", "Gen. Climaco National High School": "06", "Gen. Pantaleon del Rosario National High School": "07", "Luray II Barangay High School": "08", "Magdugo National High School": "09", "Marcelo and Anunciacion Libre Dolino National High School": "10", "Matab-ang National High School": "11", "Media Once National High School": "12", "Pangamihan National High School": "13", "Pres. Sergio Osmeña Sr. National High School": "14", "Primo and Teresa Cabonita Sigue National High School": "15", "Toledo City Science High School": "16", "Toledo National Vocational School": "17",
};

const navLinks = document.querySelector(".nav-links");

const navIconPaths = {
  "dashboard.html": '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  "teachers.html": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  "inventory-item.html": '<path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="m3 8 9 5 9-5M3 12l9 5 9-5M3 16l9 5 9-5"/>',
  "inventory-list.html": '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  "stock-card.html": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/>',
  "reports.html": '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  "settings.html": '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.09A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.09A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.14.37.36.71.65.98.3.27.68.42 1.08.42H21v4h-.09A1.7 1.7 0 0 0 19.4 15Z"/>',
  "profile.html": '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
};

function createNavIcon(paths) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "nav-icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.innerHTML = paths;
  return svg;
}

if (navLinks) {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  navLinks.querySelectorAll("a").forEach((link) => {
    const iconPaths = navIconPaths[link.getAttribute("href")];
    if (iconPaths && !link.querySelector(".nav-icon")) {
      link.prepend(createNavIcon(iconPaths));
    }
    link.classList.toggle("active", link.getAttribute("href") === currentPage);
  });
}
const loginForm = document.querySelector("#loginForm");
const loginError = document.querySelector("#loginError");

const teacherForm = document.querySelector("#teacherForm");
const teacherSchoolNameInput = document.querySelector("#teacherSchoolName");
const teacherList = document.querySelector("#teacherList");
const teacherTemplate = document.querySelector("#teacherCardTemplate");
const addTeacherModal = document.querySelector("#addTeacherModal");
const openTeacherModalBtn = document.querySelector("#openTeacherModalBtn");
const closeAddTeacherModalBtn = document.querySelector("#closeAddTeacherModalBtn");
const editTeacherModal = document.querySelector("#editTeacherModal");
const editTeacherForm = document.querySelector("#editTeacherForm");
const editTeacherSchoolNameInput = document.querySelector("#editTeacherSchoolName");
const closeTeacherModalBtn = document.querySelector("#closeTeacherModalBtn");

const inventoryForm = document.querySelector("#inventoryForm");
const itemTeacher = document.querySelector("#itemTeacher");
const itemSchoolNameInput = document.querySelector("#itemSchoolName");
const itemOfficeTypeInput = document.querySelector("#itemOfficeType");
const itemLocationCodeInput = document.querySelector("#itemLocationCode");
const itemSchoolCodeInput = document.querySelector("#itemSchoolCode");
const itemQuantityInput = document.querySelector("#itemQuantity");
const itemQuantityPerPropertyCardInput = document.querySelector("#itemQuantityPerPropertyCard");
const itemQuantityPerPhysicalCountInput = document.querySelector("#itemQuantityPerPhysicalCount");
const itemUsableCountInput = document.querySelector("#itemUsableCount");
const itemNonUsableCountInput = document.querySelector("#itemNonUsableCount");
const itemAmountInput = document.querySelector("#itemAmount");
const itemTotalAmountInput = document.querySelector("#itemTotalAmount");
const itemAcquiredType = document.querySelector("#itemAcquiredType");
const itemAcquiredDetailsWrap = document.querySelector("#itemAcquiredDetailsWrap");
const itemAcquiredDetailsLabel = document.querySelector("#itemAcquiredDetailsLabel");
const itemAcquiredDetailsInput = document.querySelector("#itemAcquiredDetails");
const itemCategoryInput = document.querySelector("#itemCategory");
const itemSubcategoryInput = document.querySelector("#itemSubcategory");
const itemBookTitleInput = document.querySelector("#itemBookTitle");
const itemBookTypeInput = document.querySelector("#itemBookType");
const itemGradeLevelInput = document.querySelector("#itemGradeLevel");
const itemSubjectAreaInput = document.querySelector("#itemSubjectArea");
const itemBrandNameInput = document.querySelector("#itemBrandName");
const itemBookAuthorInput = document.querySelector("#itemBookAuthor");
const itemBookPublisherInput = document.querySelector("#itemBookPublisher");
const itemModelNumberInput = document.querySelector("#itemModelNumber");
const itemSerialNumberInput = document.querySelector("#itemSerialNumber");
const itemFormInput = document.querySelector("#itemForm");
const itemBundleItemsWrap = document.querySelector("#itemBundleItemsWrap");
const itemBundleItemLines = document.querySelector("#itemBundleItemLines");
const addBundleItemLineBtn = document.querySelector("#addBundleItemLineBtn");

const filterTeacher = document.querySelector("#filterTeacher");
const filterStatus = document.querySelector("#filterStatus");
const filterCategory = document.querySelector("#filterCategory");
const filterOfficeType = document.querySelector("#filterOfficeType");
const filterItemType = document.querySelector("#filterItemType");
const filterSchool = document.querySelector("#filterSchool");
const searchInput = document.querySelector("#searchInput");
const teacherSearchInput = document.querySelector("#teacherSearchInput");
const inventoryTableWrap = document.querySelector("#inventoryTableWrap");
const downloadCsvBtn = document.querySelector("#downloadCsvBtn");
const downloadTeachersCsvBtn = document.querySelector("#downloadTeachersCsvBtn");
const downloadStockCardCsvBtn = document.querySelector("#downloadStockCardCsvBtn");
const downloadIirupReportBtn = document.querySelector("#downloadIirupReportBtn");
const downloadPpeReportBtn = document.querySelector("#downloadPpeReportBtn");
const downloadInventoryReportBtn = document.querySelector("#downloadInventoryReportBtn");
const downloadSemiExpendableReportBtn = document.querySelector("#downloadSemiExpendableReportBtn");
const stockCardItemTitle = document.querySelector("#stockCardItemTitle");
const stockCardItemSummary = document.querySelector("#stockCardItemSummary");
const stockMovementTableWrap = document.querySelector("#stockMovementTableWrap");

const heroStats = document.querySelector("#heroStats");
const isHomePage = window.location.pathname.endsWith("/index.html") || window.location.pathname === "/" || window.location.pathname.endsWith("index.html");
const isDashboardPage = window.location.pathname.endsWith("/dashboard.html") || window.location.pathname.endsWith("dashboard.html");
const isLoginPage = window.location.pathname.endsWith("/login.html") || window.location.pathname.endsWith("login.html");
const isStockCardPage = window.location.pathname.endsWith("/stock-card.html") || window.location.pathname.endsWith("stock-card.html");
const isInventoryItemPage = window.location.pathname.endsWith("/inventory-item.html") || window.location.pathname.endsWith("inventory-item.html");
const isInventoryListPage = window.location.pathname.endsWith("/inventory-list.html") || window.location.pathname.endsWith("inventory-list.html");
const isStockCardItemPage = window.location.pathname.endsWith("/stock-card-item.html") || window.location.pathname.endsWith("stock-card-item.html");
const isSettingsPage = window.location.pathname.endsWith("/settings.html") || window.location.pathname.endsWith("settings.html");
const isUserSettingsPage = window.location.pathname.endsWith("/user-settings.html") || window.location.pathname.endsWith("user-settings.html");
const isAccountPage = window.location.pathname.split("/").pop() === "profile.html" || isSettingsPage || isUserSettingsPage;
setActiveNavigationLink();
const stockInModal = document.querySelector("#stockInModal");
const stockOutModal = document.querySelector("#stockOutModal");
const stockInForm = document.querySelector("#stockInForm");
const stockOutForm = document.querySelector("#stockOutForm");
const stockOutTeacher = document.querySelector("#stockOutTeacher");
const closeStockInModalBtn = document.querySelector("#closeStockInModalBtn");
const closeStockOutModalBtn = document.querySelector("#closeStockOutModalBtn");
const LISTING_PAGE_SIZE = 15;

const editModal = document.querySelector("#editModal");
const editInventoryForm = document.querySelector("#editInventoryForm");
const editItemTeacher = document.querySelector("#editItemTeacher");
const editItemSchoolNameInput = document.querySelector("#editItemSchoolName");
const editItemOfficeTypeInput = document.querySelector("#editItemOfficeType");
const editItemLocationCodeInput = document.querySelector("#editItemLocationCode");
const editItemSchoolCodeInput = document.querySelector("#editItemSchoolCode");
const closeModalBtn = document.querySelector("#closeModalBtn");
const editItemQuantityInput = document.querySelector("#editItemQuantity");
const editItemQuantityPerPropertyCardInput = document.querySelector("#editItemQuantityPerPropertyCard");
const editItemQuantityPerPhysicalCountInput = document.querySelector("#editItemQuantityPerPhysicalCount");
const editItemUsableCountInput = document.querySelector("#editItemUsableCount");
const editItemNonUsableCountInput = document.querySelector("#editItemNonUsableCount");
const editItemAmountInput = document.querySelector("#editItemAmount");
const editItemTotalAmountInput = document.querySelector("#editItemTotalAmount");
const editItemAcquiredType = document.querySelector("#editItemAcquiredType");
const editItemAcquiredDetailsWrap = document.querySelector("#editItemAcquiredDetailsWrap");
const editItemAcquiredDetailsLabel = document.querySelector("#editItemAcquiredDetailsLabel");
const editItemAcquiredDetailsInput = document.querySelector("#editItemAcquiredDetails");
const editItemCategoryInput = document.querySelector("#editItemCategory");
const editItemSubcategoryInput = document.querySelector("#editItemSubcategory");
const editItemBookTitleInput = document.querySelector("#editItemBookTitle");
const editItemBookTypeInput = document.querySelector("#editItemBookType");
const editItemGradeLevelInput = document.querySelector("#editItemGradeLevel");
const editItemSubjectAreaInput = document.querySelector("#editItemSubjectArea");
const editItemBrandNameInput = document.querySelector("#editItemBrandName");
const editItemBookAuthorInput = document.querySelector("#editItemBookAuthor");
const editItemBookPublisherInput = document.querySelector("#editItemBookPublisher");
const editItemModelNumberInput = document.querySelector("#editItemModelNumber");
const editItemSerialNumberInput = document.querySelector("#editItemSerialNumber");
const editItemFormInput = document.querySelector("#editItemForm");
const editItemBundleItemsWrap = document.querySelector("#editItemBundleItemsWrap");
const editItemBundleItemLines = document.querySelector("#editItemBundleItemLines");
const editAddBundleItemLineBtn = document.querySelector("#editAddBundleItemLineBtn");
let editingItemId = "";
let editingTeacherId = "";
let stockMovementItemId = "";
let stockCardMovements = [];
let currentInventoryPage = 1;
let currentTeacherPage = 1;

function setActiveNavigationLink() {
  if (!navLinks) {
    return;
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const stockCardPages = new Set(["stock-card.html", "stock-card-item.html"]);

  navLinks.querySelectorAll("a").forEach((link) => {
    const linkedPage = link.getAttribute("href") || "";
    const isActive = linkedPage === currentPage || (["personnel-profile.html", "personnel-new.html", "personnel-edit.html"].includes(currentPage) && linkedPage === "teachers.html") || (stockCardPages.has(currentPage) && linkedPage === "stock-card.html");
    link.classList.toggle("active", isActive);
    link.setAttribute("aria-label", link.textContent.trim());
    link.setAttribute("title", link.textContent.trim());
  });
}

document.querySelector("#teacherOfficeType")?.addEventListener("change", () => updateTeacherOfficeTypeUI());

if (teacherForm) {
  teacherForm.addEventListener("submit", handleTeacherSubmit);
}

if (openTeacherModalBtn) {
  // Add Personnel is a normal link to its dedicated page.
}

if (closeAddTeacherModalBtn) {
  closeAddTeacherModalBtn.addEventListener("click", closeAddTeacherModal);
}

if (addTeacherModal) {
  addTeacherModal.addEventListener("click", handleAddTeacherModalBackdropClick);
}

if (teacherList) {
  teacherList.addEventListener("click", handleTeacherListClick);
}

if (editTeacherForm) {
  editTeacherForm.addEventListener("submit", handleEditTeacherSubmit);
}

if (closeTeacherModalBtn) {
  closeTeacherModalBtn.addEventListener("click", closeTeacherModal);
}

if (editTeacherModal) {
  editTeacherModal.addEventListener("click", handleTeacherModalBackdropClick);
}

if (inventoryForm) {
  inventoryForm.addEventListener("submit", handleInventorySubmit);
}

if (itemSchoolNameInput) {
  itemSchoolNameInput.addEventListener("input", renderTeacherSelects);
  itemSchoolNameInput.addEventListener("change", renderTeacherSelects);
  itemSchoolNameInput.addEventListener("change", () => updateSchoolCode(""));
}
if (itemOfficeTypeInput) itemOfficeTypeInput.addEventListener("change", () => updateOfficeTypeUI(""));
document.querySelector("#itemSeriesNumber")?.addEventListener("input", () => updatePropertyNumber(""));
document.querySelector("#itemYearAcquired")?.addEventListener("input", () => updatePropertyNumber(""));
document.querySelector("#itemYearAcquired")?.addEventListener("change", () => updatePropertyNumber(""));

if (itemQuantityInput) {
  itemQuantityInput.addEventListener("input", updateCreateTotalAmount);
}

if (itemQuantityPerPropertyCardInput) {
  itemQuantityPerPropertyCardInput.addEventListener("input", () => {});
}

if (itemQuantityPerPhysicalCountInput) {
  itemQuantityPerPhysicalCountInput.addEventListener("input", () => {});
}

if (itemUsableCountInput) {
  itemUsableCountInput.addEventListener("input", validateCreateUsabilityBreakdown);
}

if (itemNonUsableCountInput) {
  itemNonUsableCountInput.addEventListener("input", validateCreateUsabilityBreakdown);
}

if (itemAmountInput) {
  itemAmountInput.addEventListener("input", updateCreateTotalAmount);
}

if (itemAcquiredType) {
  itemAcquiredType.addEventListener("change", () => updateAcquiredDetailsUI(""));
}

if (itemFormInput) {
  itemFormInput.addEventListener("change", () => updateBundleItemsUI(""));
}

if (addBundleItemLineBtn) {
  addBundleItemLineBtn.addEventListener("click", () => addBundleItemLine(""));
}

if (editAddBundleItemLineBtn) {
  editAddBundleItemLineBtn.addEventListener("click", () => addBundleItemLine("edit"));
}

if (itemBundleItemLines) {
  itemBundleItemLines.addEventListener("click", (event) => handleBundleItemLineClick(event, ""));
}

if (editItemBundleItemLines) {
  editItemBundleItemLines.addEventListener("click", (event) => handleBundleItemLineClick(event, "edit"));
}

if (itemCategoryInput) {
  itemCategoryInput.addEventListener("change", () => {
    updateBookFieldsUI("");
    updateSubcategoryUI("");
    updateEquipmentFieldsUI("");
  });
}

if (itemBookTitleInput) {
  itemBookTitleInput.addEventListener("change", () => applyBookCatalogMatch(""));
}

if (editItemBookTitleInput) {
  editItemBookTitleInput.addEventListener("change", () => applyBookCatalogMatch("edit"));
}

if (itemSubcategoryInput) {
  itemSubcategoryInput.addEventListener("change", () => {
    applyPropertyClassification("");
    updateBookFieldsUI("");
    updateEquipmentFieldsUI("");
  });
}

if (inventoryTableWrap) {
  inventoryTableWrap.addEventListener("click", handleInventoryTableClick);
}

if (editInventoryForm) {
  editInventoryForm.addEventListener("submit", handleEditInventorySubmit);
}

if (editItemSchoolNameInput) {
  editItemSchoolNameInput.addEventListener("input", renderTeacherSelects);
  editItemSchoolNameInput.addEventListener("change", renderTeacherSelects);
  editItemSchoolNameInput.addEventListener("change", () => updateSchoolCode("edit"));
}
if (editItemOfficeTypeInput) editItemOfficeTypeInput.addEventListener("change", () => updateOfficeTypeUI("edit"));
document.querySelector("#editItemSeriesNumber")?.addEventListener("input", () => updatePropertyNumber("edit"));
document.querySelector("#editItemYearAcquired")?.addEventListener("input", () => updatePropertyNumber("edit"));
document.querySelector("#editItemYearAcquired")?.addEventListener("change", () => updatePropertyNumber("edit"));

if (editItemQuantityInput) {
  editItemQuantityInput.addEventListener("input", updateEditTotalAmount);
}

if (editItemQuantityPerPropertyCardInput) {
  editItemQuantityPerPropertyCardInput.addEventListener("input", () => {});
}

if (editItemQuantityPerPhysicalCountInput) {
  editItemQuantityPerPhysicalCountInput.addEventListener("input", () => {});
}

if (editItemUsableCountInput) {
  editItemUsableCountInput.addEventListener("input", validateEditUsabilityBreakdown);
}

if (editItemNonUsableCountInput) {
  editItemNonUsableCountInput.addEventListener("input", validateEditUsabilityBreakdown);
}

if (editItemAmountInput) {
  editItemAmountInput.addEventListener("input", updateEditTotalAmount);
}

if (editItemAcquiredType) {
  editItemAcquiredType.addEventListener("change", () => updateAcquiredDetailsUI("edit"));
}

if (editItemFormInput) {
  editItemFormInput.addEventListener("change", () => updateBundleItemsUI("edit"));
}

if (editItemCategoryInput) {
  editItemCategoryInput.addEventListener("change", () => {
    updateBookFieldsUI("edit");
    updateSubcategoryUI("edit");
    updateEquipmentFieldsUI("edit");
  });
}

if (editItemSubcategoryInput) {
  editItemSubcategoryInput.addEventListener("change", () => {
    applyPropertyClassification("edit");
    updateBookFieldsUI("edit");
    updateEquipmentFieldsUI("edit");
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeEditModal);
}

if (editModal) {
  editModal.addEventListener("click", handleModalBackdropClick);
}

if (stockInForm) {
  stockInForm.addEventListener("submit", handleStockInSubmit);
}

if (stockOutForm) {
  stockOutForm.addEventListener("submit", handleStockOutSubmit);
}

if (closeStockInModalBtn) {
  closeStockInModalBtn.addEventListener("click", closeStockInModal);
}

if (closeStockOutModalBtn) {
  closeStockOutModalBtn.addEventListener("click", closeStockOutModal);
}

if (stockInModal) {
  stockInModal.addEventListener("click", handleStockInModalBackdropClick);
}

if (stockOutModal) {
  stockOutModal.addEventListener("click", handleStockOutModalBackdropClick);
}

if (filterTeacher) {
  filterTeacher.addEventListener("change", handleInventoryFilterChange);
}

if (filterStatus) {
  filterStatus.addEventListener("change", handleInventoryFilterChange);
}
if (filterCategory) filterCategory.addEventListener("change", handleInventoryFilterChange);
if (filterOfficeType) filterOfficeType.addEventListener("change", handleOfficeFilterChange);

if (filterItemType) {
  filterItemType.addEventListener("change", handleInventoryFilterChange);
}

if (filterSchool) {
  filterSchool.addEventListener("change", handleSchoolFilterChange);
}

if (searchInput) {
  searchInput.addEventListener("input", handleInventoryFilterChange);
}

if (teacherSearchInput) {
  teacherSearchInput.addEventListener("input", handleTeacherFilterChange);
}

if (downloadCsvBtn) {
  downloadCsvBtn.addEventListener("click", downloadInventoryCsv);
}

if (downloadTeachersCsvBtn) {
  downloadTeachersCsvBtn.addEventListener("click", downloadTeachersCsv);
}

if (downloadStockCardCsvBtn) {
  downloadStockCardCsvBtn.addEventListener("click", downloadStockCardCsv);
}

if (downloadPpeReportBtn) {
  downloadPpeReportBtn.addEventListener("click", downloadPpeReportCsv);
}

if (downloadIirupReportBtn) {
  downloadIirupReportBtn.addEventListener("click", downloadIirupReportCsv);
}

if (downloadInventoryReportBtn) {
  downloadInventoryReportBtn.addEventListener("click", downloadInventoryReportCsv);
}

if (downloadSemiExpendableReportBtn) {
  downloadSemiExpendableReportBtn.addEventListener("click", downloadSemiExpendableReportCsv);
}

if (loginForm) {
  loginForm.addEventListener("submit", handleLoginSubmit);
}

renderCategoryOptions();
reorderAddInventoryFields();
initializeApp();

async function initializeApp() {
  try {
    await refreshSession();

    if (isLoginPage) {
      if (state.auth.authenticated) {
        window.location.replace(getPostLoginDestination());
      }
      return;
    }

    if (isHomePage) {
      if (state.auth.authenticated) {
        window.location.replace("dashboard.html");
      }
      return;
    }

    if (!state.auth.authenticated) {
      redirectToLogin();
      return;
    }

    renderAuthNav();
    renderAccountPage();
    if (isAccountPage) {
      if (isSettingsPage) await initializeUsersPage();
      if (isUserSettingsPage) await initializeUserSettingsPage();
      return;
    }
    await refreshData();
    initializePersonnelFormPage();
    if (isDashboardPage) await initializeUsersPage();
  } catch (error) {
    console.error(error);
    renderErrorState("Unable to load data from the database.");
  }
}

const SCHOOL_ASSIGNMENTS = [...Object.keys(ELEMENTARY_SCHOOL_CODES), ...Object.keys(HIGH_SCHOOL_CODES)];
const USER_ASSIGNMENTS = {
  manager: ["OSDS", "SGOD", "CID", "Elementary Schools", "High Schools"],
  supervisor: ["OSDS", "SGOD", "CID", ...SCHOOL_ASSIGNMENTS],
  staff: SCHOOL_ASSIGNMENTS,
};

function getAssignedSchools() {
  return [...new Set([...(state.auth.schoolNames || []), state.auth.schoolName].filter(Boolean))];
}

function hasAssignedScope() {
  return ["manager", "supervisor", "staff"].includes(state.auth.role) && getAssignedSchools().length > 0;
}

function showUserMessage(id, message, isError = false) { const el = document.getElementById(id); if (!el) return; el.textContent = message; el.classList.remove("hidden"); el.classList.toggle("error", isError); }

async function initializeUsersPage() {
  const body = document.querySelector("#usersTableBody"); if (!body) return;
  const headerRow = body.closest("table")?.querySelector("thead tr");
  if (headerRow && !headerRow.querySelector('[data-user-email-heading]')) {
    const emailHeading = document.createElement("th");
    emailHeading.dataset.userEmailHeading = "true";
    emailHeading.textContent = "Email";
    headerRow.children[1]?.after(emailHeading);
  }
  const dashboardPanel = document.querySelector("#dashboardUsersPanel");
  if (state.auth.role !== "admin") { if (!dashboardPanel) body.innerHTML = '<tr><td colspan="7" class="empty-state">Administrator access is required.</td></tr>'; return; }
  if (dashboardPanel) { dashboardPanel.hidden = false; dashboardPanel.classList.remove("hidden"); }
  try { const users = await apiFetch("/api/users"); document.querySelector("#userCount").textContent = `${users.length} ${users.length === 1 ? "user" : "users"}`;
    body.innerHTML = users.length ? users.map((u) => `<tr><td><strong>${escapeHtml([u.lastName, u.firstName, u.middleName].filter(Boolean).join(", ") || "—")}</strong></td><td>${escapeHtml(u.username)}</td><td>${escapeHtml(u.email || "—")}</td><td><span class="role-badge role-${escapeHtml(u.role)}">${escapeHtml(u.role)}</span></td><td>${escapeHtml(u.role === "admin" ? "All offices and schools" : (u.assignments || [u.assignment]).filter(Boolean).join(", ") || "—")}</td><td><span class="status-badge user-status-${escapeHtml(u.status)}">${escapeHtml(u.status)}</span></td><td><div class="user-actions"><a class="primary-btn table-action-btn" href="user-settings.html?id=${encodeURIComponent(u.id)}">Edit</a><button class="ghost-btn table-delete-btn" type="button" data-user-delete="${escapeHtml(u.id)}" data-username="${escapeHtml(u.username)}">Delete</button></div></td></tr>`).join("") : '<tr><td colspan="7" class="empty-state">No registered users found.</td></tr>';
    body.querySelectorAll("[data-user-delete]").forEach((button) => button.addEventListener("click", async () => { if (!window.confirm(`Delete user “${button.dataset.username}”? This cannot be undone.`)) return; try { await apiFetch(`/api/users/${encodeURIComponent(button.dataset.userDelete)}`, { method: "DELETE" }); await initializeUsersPage(); } catch (error) { showUserMessage("usersMessage", error.message, true); } }));
  } catch (error) { body.innerHTML = '<tr><td colspan="7" class="empty-state">Unable to load registered users.</td></tr>'; }
}

function updateUserAssignmentOptions(selected = "", selectedAssignments = []) {
  const role = document.querySelector("#userRole")?.value;
  const wrap = document.querySelector("#userAssignmentWrap");
  const select = document.querySelector("#userAssignment");
  const summary = document.querySelector("#roleSummary");
  if (!wrap || !select) return;
  wrap.hidden = role === "admin";
  select.required = role !== "admin";
  const options = USER_ASSIGNMENTS[role] || [];
  select.innerHTML = '<option value="">Select assignment</option>' + options.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
  if (selected && !options.includes(selected)) select.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(selected)}">${escapeHtml(selected)}</option>`);
  select.value = selected;
  let staffAssignments = document.querySelector("#staffAssignments");
  if (!staffAssignments) {
    select.insertAdjacentHTML("afterend", '<div id="staffAssignments" class="staff-assignments"></div>');
    staffAssignments = document.querySelector("#staffAssignments");
  }
  const isStaff = role === "staff";
  select.hidden = isStaff;
  select.required = !isStaff && role !== "admin";
  staffAssignments.hidden = !isStaff;
  if (isStaff) {
    const current = selectedAssignments.length ? selectedAssignments : selected ? [selected] : [];
    staffAssignments.innerHTML = [0, 1, 2].map((index) => `<label>School ${index + 1}${index ? " (optional)" : ""}<select data-staff-assignment="${index}" ${index ? "" : "required"}><option value="">Select school</option>${options.map((value) => `<option value="${escapeHtml(value)}" ${current[index] === value ? "selected" : ""}>${escapeHtml(value)}</option>`).join("")}</select></label>`).join("");
  }
  staffAssignments.querySelectorAll("select").forEach((field) => { field.disabled = !isStaff; });
  summary.textContent = role === "admin"
    ? "Admins can manage all offices and schools."
    : role === "manager"
      ? "Managers can manage one specific office and its sub-offices or schools."
      : role === "supervisor"
        ? "Supervisors are School Heads who can manage one assigned school or office only."
        : "Staff can manage up to three assigned schools.";
}

async function initializeUserSettingsPage() {
  const form = document.querySelector("#userSettingsForm"); if (!form) return;
  const roleSelect = document.querySelector("#userRole");
  if (roleSelect && !roleSelect.querySelector('option[value="supervisor"]')) {
    roleSelect.querySelector('option[value="staff"]')?.insertAdjacentHTML("beforebegin", '<option value="supervisor">Supervisor (School Head)</option>');
  }
  if (state.auth.role !== "admin") { form.innerHTML = '<div class="empty-state">Administrator access is required.</div>'; return; }
  const middleNameInput = document.querySelector("#userMiddleName");
  if (middleNameInput && !document.querySelector("#userEmail")) {
    middleNameInput.closest("label")?.insertAdjacentHTML("afterend", '<label class="field-wide user-email-field">Email address<input id="userEmail" type="email" autocomplete="email" placeholder="name@example.com" required><small>A welcome notification will be sent when the account is created.</small></label>');
  }
  const id = new URLSearchParams(window.location.search).get("id"); const isCreating = !id;
  const passwordWrap = document.querySelector("#userPasswordWrap"); const passwordInput = document.querySelector("#userPassword");
  passwordWrap.hidden = !isCreating; passwordInput.required = isCreating;
  if (isCreating) {
    document.querySelector("#userSettingsTitle").textContent = "Add User";
    document.querySelector("#userSettingsIntro").textContent = "Create a registered SAiMS user and assign their access coverage.";
    document.querySelector("#userSubmitButton").textContent = "Create user";
    document.querySelector("#userRole").value = "staff"; updateUserAssignmentOptions();
  } else {
    try { const u = await apiFetch(`/api/users/${encodeURIComponent(id)}`); document.querySelector("#userUsername").value=u.username; document.querySelector("#userLastName").value=u.lastName; document.querySelector("#userFirstName").value=u.firstName; document.querySelector("#userMiddleName").value=u.middleName; document.querySelector("#userEmail").value=u.email || ""; document.querySelector("#userRole").value=u.role; document.querySelector("#userStatus").value=u.status; updateUserAssignmentOptions(u.assignment, u.assignments || []); }
    catch(error) { showUserMessage("userSettingsMessage", "Unable to load this user.", true); return; }
  }
  document.querySelector("#userRole").addEventListener("change", () => updateUserAssignmentOptions());
  form.addEventListener("submit", async (event) => { event.preventDefault(); const assignments = [...document.querySelectorAll("[data-staff-assignment]")].map((field) => field.value).filter(Boolean); if (new Set(assignments).size !== assignments.length) { showUserMessage("userSettingsMessage", "Each staff school assignment must be different.", true); return; } const payload = { username:document.querySelector("#userUsername").value.trim(), password:passwordInput.value, lastName:document.querySelector("#userLastName").value.trim(), firstName:document.querySelector("#userFirstName").value.trim(), middleName:document.querySelector("#userMiddleName").value.trim(), email:document.querySelector("#userEmail").value.trim(), role:document.querySelector("#userRole").value, status:document.querySelector("#userStatus").value, assignment:document.querySelector("#userAssignment").value, assignments }; try { const savedUser = await apiFetch(isCreating ? "/api/users" : `/api/users/${encodeURIComponent(id)}`, { method:isCreating ? "POST" : "PUT", body:JSON.stringify(payload) }); if (isCreating) window.alert(savedUser.notificationSent ? "User created and notification email sent." : `User created, but the notification email was not sent. ${savedUser.notificationMessage || ""}`.trim()); window.location.href="settings.html"; } catch(error) { showUserMessage("userSettingsMessage", error.message, true); } });
}

async function refreshSession() {
  const session = await apiFetch("/api/auth/session");
  state.auth = {
    authenticated: Boolean(session && session.authenticated),
    username: session && session.username ? session.username : "",
    role: session && session.role ? session.role : "",
    schoolName: session && session.schoolName ? session.schoolName : "",
    schoolNames: session && Array.isArray(session.schoolNames) ? session.schoolNames : [],
  };
}

async function refreshData() {
  const [teachers, inventory, bookCatalog] = await Promise.all([
    apiFetch("/api/teachers"),
    apiFetch("/api/inventory"),
    apiFetch("/api/books"),
  ]);

  state.teachers = teachers;
  state.inventory = inventory;
  state.bookCatalog = bookCatalog;

  if (isStockCardItemPage) {
    await refreshStockCardItemHistory();
  }

  render();
}

async function apiFetch(path, options = {}) {
  const response = await fetch(path, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Authentication required");
    }

    const rawMessage = await response.text();
    let message = rawMessage;
    try { message = JSON.parse(rawMessage).error || rawMessage; } catch (error) { /* Plain-text response. */ }
    throw new Error(message || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function render() {
  renderAuthNav();
  renderAccessMode();
  renderStats();
  updateOfficeTypeUI("");
  renderSchoolAutocomplete();
  renderTeacherSelects();
  renderSchoolFilter();
  renderCategoryFilter();
  renderTeachers();
  renderInventory();
  renderStockCardItemPage();
  updateCreateTotalAmount();
  updateAcquiredDetailsUI("");
  updateSchoolFieldVisibility();
  renderBookAutocomplete();
  renderRequestedInventoryItem();
  renderPersonnelProfile();
  renderReportsPage();
}

function renderRequestedInventoryItem() {
  if (!isInventoryItemPage || !editModal?.classList.contains("hidden")) return;
  const itemId = new URLSearchParams(window.location.search).get("id");
  if (itemId && state.inventory.some((item) => item.id === itemId)) {
    document.body.classList.add("inventory-detail-page");
    if (closeModalBtn) closeModalBtn.textContent = "Back to Inventory List";
    openEditModal(itemId);
    const deleteViewedItemBtn = document.querySelector("#deleteViewedItemBtn");
    if (deleteViewedItemBtn && state.auth.authenticated) {
      deleteViewedItemBtn.dataset.itemId = itemId;
      deleteViewedItemBtn.classList.remove("hidden");
      deleteViewedItemBtn.onclick = handleInventoryTableClick;
    }
  }
}

function renderAccessMode() {
  toggleReadOnlyNotice(
    teacherList ? teacherList.parentElement : null,
    !state.auth.authenticated,
    "Viewing only. Log in to add, edit, or remove personnel records.",
  );
  toggleReadOnlyNotice(
    inventoryForm ? inventoryForm.parentElement : null,
    !state.auth.authenticated,
    "Viewing only. Log in to add or update inventory records.",
  );
  toggleReadOnlyNotice(
    inventoryTableWrap ? inventoryTableWrap.parentElement : null,
    !state.auth.authenticated,
    isStockCardPage
      ? "Viewing only. Log in to edit items or record stock in and stock out."
      : "Viewing only. Log in to edit or delete inventory records.",
  );

  if (openTeacherModalBtn) {
    openTeacherModalBtn.hidden = !state.auth.authenticated;
  }

  setFormInteractive(inventoryForm, state.auth.authenticated);
}

function toggleReadOnlyNotice(container, shouldShow, message) {
  if (!container) {
    return;
  }

  let notice = container.querySelector("[data-auth-readonly-note]");

  if (!shouldShow) {
    if (notice) {
      notice.remove();
    }
    return;
  }

  if (!notice) {
    notice = document.createElement("div");
    notice.className = "auth-readonly-note";
    notice.dataset.authReadonlyNote = "true";
    container.insertBefore(notice, container.firstChild);
  }

  notice.textContent = message;
}

function setFormInteractive(form, isInteractive) {
  if (!form) {
    return;
  }

  form.classList.toggle("form-readonly", !isInteractive);

  form.querySelectorAll("input, select, textarea, button").forEach((field) => {
    field.disabled = !isInteractive;
  });
}

function renderAuthNav() {
  if (!navLinks) {
    return;
  }

  const topNav = document.querySelector(".top-nav");
  const existingSlot = document.querySelector(".nav-auth-slot");

  if (existingSlot) {
    existingSlot.remove();
  }

  if (!topNav || !topNav.parentElement) {
    return;
  }

  if (isLoginPage && !state.auth.authenticated) {
    return;
  }

  const slot = document.createElement("div");
  slot.className = "nav-auth-slot";

  if (state.auth.authenticated) {
    const settingsLink = document.createElement("a");
    settingsLink.href = "settings.html";
    settingsLink.textContent = "Settings";
    settingsLink.prepend(createNavIcon(navIconPaths["settings.html"]));

    const accountActions = document.createElement("div");
    accountActions.className = "nav-account-actions";

    const profileLink = document.createElement("a");
    profileLink.href = "profile.html";
    profileLink.textContent = "Profile";
    profileLink.prepend(createNavIcon(navIconPaths["profile.html"]));

    const logoutButton = document.createElement("button");
    logoutButton.className = "ghost-btn nav-logout-btn";
    logoutButton.type = "button";
    logoutButton.textContent = "Logout";
    logoutButton.prepend(createNavIcon('<path d="M10 17l5-5-5-5M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/>'));
    logoutButton.addEventListener("click", handleLogoutClick);

    const currentPage = window.location.pathname.split("/").pop();
    settingsLink.classList.toggle("active", currentPage === "settings.html");
    profileLink.classList.toggle("active", currentPage === "profile.html");
    accountActions.append(profileLink, logoutButton);
    slot.append(settingsLink, accountActions);
  } else {
    const loginLink = document.createElement("a");
    loginLink.href = "login.html";
    loginLink.textContent = "Login";
    loginLink.prepend(createNavIcon('<path d="m14 8 4 4-4 4M18 12H7"/><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/>'));

    if (isLoginPage) {
      loginLink.className = "active";
    }

    slot.append(loginLink);
  }

  topNav.append(slot);
}

function renderAccountPage() {
  const username = document.querySelector("#profileUsername");
  const role = document.querySelector("#profileRole");
  const school = document.querySelector("#profileSchool");
  const settingsUsername = document.querySelector("#settingsUsername");

  if (username) username.textContent = state.auth.username || "—";
  if (role) role.textContent = state.auth.role ? state.auth.role[0].toUpperCase() + state.auth.role.slice(1) : "—";
  if (school) school.textContent = state.auth.schoolName || "All schools";
  if (settingsUsername) settingsUsername.textContent = state.auth.username || "—";
}

async function handleLoginSubmit(event) {
  event.preventDefault();

  const username = document.querySelector("#loginUsername").value.trim();
  const password = document.querySelector("#loginPassword").value;

  try {
    hideLoginError();
    await apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    await refreshSession();
    window.location.replace(getPostLoginDestination());
  } catch (error) {
    console.error(error);
    showLoginError("Invalid username or password.");
  }
}

async function handleLogoutClick() {
  try {
    await apiFetch("/api/auth/logout", {
      method: "POST",
    });
  } catch (error) {
    console.error(error);
  }

  state.auth = {
    authenticated: false,
    username: "",
    role: "",
    schoolName: "",
  };
  window.location.replace("index.html");
}

function redirectToLogin() {
  const next = `${window.location.pathname}${window.location.search || ""}`;
  window.location.replace(`login.html?next=${encodeURIComponent(next)}`);
}

function getPostLoginDestination() {
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next || next === "/" || next.endsWith("/index.html") || next === "index.html" || next.includes("login.html")) {
    return "dashboard.html";
  }
  return next;
}

function showLoginError(message) {
  if (!loginError) {
    return;
  }

  loginError.textContent = message;
  loginError.classList.remove("hidden");
}

function hideLoginError() {
  if (!loginError) {
    return;
  }

  loginError.textContent = "";
  loginError.classList.add("hidden");
}

function renderStats() {
  if (!heroStats) {
    return;
  }

  const ppeCount = state.inventory.filter((item) => item.assetType === "PPE").length;
  const nonConsumableCount = state.inventory.filter((item) => item.assetType === "Not Expandable").length;
  const semiExpendableCount = state.inventory.filter((item) => item.assetType === "Semi-Expandable").length;

  heroStats.innerHTML = [
    statMarkup(state.teachers.length, "Personnel"),
    statMarkup(state.inventory.length, "Items"),
    statMarkup(ppeCount, "PPE"),
    statMarkup(nonConsumableCount, "Non Consumables"),
    statMarkup(semiExpendableCount, "Semi-Expendable"),
  ].join("");
}

function renderTeacherSelects() {
  const allTeacherOptions = state.teachers
    .map((teacher) => `<option value="${teacher.id}">${escapeHtml(getTeacherDisplayName(teacher))}</option>`)
    .join("");

  if (itemTeacher) {
    const selectedTeacher = itemTeacher.value;
    const schoolName = itemSchoolNameInput ? itemSchoolNameInput.value.trim() : "";
    const teacherOptions = buildTeacherOptionsForSchool(schoolName);
    itemTeacher.innerHTML = `<option value="">Unassigned</option>${teacherOptions}`;

    if (selectedTeacher && state.teachers.some((teacher) => teacher.id === selectedTeacher && (!schoolName || teacher.schoolName === schoolName))) {
      itemTeacher.value = selectedTeacher;
    }
  }

  if (editItemTeacher) {
    const selectedEditTeacher = editItemTeacher.value;
    const schoolName = editItemSchoolNameInput ? editItemSchoolNameInput.value.trim() : "";
    const teacherOptions = buildTeacherOptionsForSchool(schoolName);
    editItemTeacher.innerHTML = `<option value="">Unassigned</option>${teacherOptions}`;

    if (selectedEditTeacher === "" || state.teachers.some((teacher) => teacher.id === selectedEditTeacher && (!schoolName || teacher.schoolName === schoolName))) {
      editItemTeacher.value = selectedEditTeacher;
    }
  }

  if (filterTeacher) {
    const selectedFilter = filterTeacher.value;
    filterTeacher.innerHTML = `<option value="All">All Personnel</option>${allTeacherOptions}`;

    if (selectedFilter === "All" || state.teachers.some((teacher) => teacher.id === selectedFilter)) {
      filterTeacher.value = selectedFilter;
    }
  }

  if (stockOutTeacher) {
    const selectedStockOutTeacher = stockOutTeacher.value;
    stockOutTeacher.innerHTML = `<option value="">Select personnel</option>${allTeacherOptions}`;

    if (selectedStockOutTeacher && state.teachers.some((teacher) => teacher.id === selectedStockOutTeacher)) {
      stockOutTeacher.value = selectedStockOutTeacher;
    }
  }
}

function buildTeacherOptionsForSchool(schoolName) {
  return state.teachers
    .filter((teacher) => !schoolName || teacher.schoolName === schoolName)
    .map((teacher) => `<option value="${teacher.id}">${escapeHtml(getTeacherDisplayName(teacher))}</option>`)
    .join("");
}

function getSchoolNames() {
  if (hasAssignedScope()) {
    return getAssignedSchools();
  }

  return [...new Set([
    "Landahan Elementary School",
    ...state.teachers.map((teacher) => teacher.schoolName),
    ...state.inventory.map((item) => item.schoolName),
  ].filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function renderSchoolAutocomplete() {
  const schoolInputs = [
    teacherSchoolNameInput,
    editTeacherSchoolNameInput,
    itemSchoolNameInput,
    editItemSchoolNameInput,
  ].filter(Boolean);

  if (!schoolInputs.length) {
    return;
  }

  const schoolNames = getSchoolNames();
  let dataList = document.querySelector("#schoolNameOptions");

  if (!dataList) {
    dataList = document.createElement("datalist");
    dataList.id = "schoolNameOptions";
    document.body.append(dataList);
  }

  dataList.innerHTML = schoolNames
    .map((schoolName) => `<option value="${escapeHtml(schoolName)}"></option>`)
    .join("");

  schoolInputs.forEach((input) => {
    const assignedSchools = getAssignedSchools();
    const selectedSchool = hasAssignedScope() && assignedSchools.length === 1
      ? assignedSchools[0]
      : input.value || "";

    if (input.tagName === "SELECT") {
      const officeType = input === itemSchoolNameInput ? itemOfficeTypeInput?.value : input === editItemSchoolNameInput ? editItemOfficeTypeInput?.value : input === teacherSchoolNameInput ? document.querySelector("#teacherOfficeType")?.value : input === editTeacherSchoolNameInput ? document.querySelector("#editTeacherOfficeType")?.value : "";
      const availableSchools = ["ES", "HS"].includes(officeType) ? getSchoolsForOfficeType(officeType, schoolNames) : schoolNames;
      input.innerHTML = [
        '<option value="">Select school</option>',
        ...availableSchools.map((schoolName) => `<option value="${escapeHtml(schoolName)}">${escapeHtml(schoolName)}</option>`),
      ].join("");
      input.value = availableSchools.includes(selectedSchool) ? selectedSchool : "";
      input.disabled = hasAssignedScope() && assignedSchools.length === 1;
      return;
    }

    input.setAttribute("list", "schoolNameOptions");
    input.value = selectedSchool;
    input.readOnly = hasAssignedScope() && assignedSchools.length === 1;
  });
}

function inferOfficeType(name) {
  if (/elementary school/i.test(name || "")) return "ES";
  if (/high school/i.test(name || "")) return "HS";
  return ["OSDS", "SGOD", "CID"].includes(name) ? name : "";
}

function getSchoolsForOfficeType(type, names = getSchoolNames()) {
  const schools = Object.keys(type === "ES" ? ELEMENTARY_SCHOOL_CODES : HIGH_SCHOOL_CODES);
  return hasAssignedScope() ? schools.filter((school) => names.includes(school)) : schools;
}

function updateTeacherOfficeTypeUI(prefix = "") {
  const office = document.querySelector(prefix === "edit" ? "#editTeacherOfficeType" : "#teacherOfficeType");
  const school = prefix === "edit" ? editTeacherSchoolNameInput : teacherSchoolNameInput;
  if (!office || !school) return;
  if (hasAssignedScope() && getAssignedSchools().length === 1) {
    office.value = inferOfficeType(getAssignedSchools()[0]);
  }
  const showSchool = ["ES", "HS"].includes(office.value);
  const label = school.closest("label");
  label.classList.toggle("hidden", !showSchool);
  label.hidden = !showSchool;
  school.required = showSchool;
  if (!showSchool) school.value = "";
  renderSchoolAutocomplete();
}

function updateOfficeTypeUI(prefix) {
  const office = prefix === "edit" ? editItemOfficeTypeInput : itemOfficeTypeInput;
  const school = prefix === "edit" ? editItemSchoolNameInput : itemSchoolNameInput;
  if (!office || !school) return;
  if (hasAssignedScope() && getAssignedSchools().length === 1) office.value = inferOfficeType(getAssignedSchools()[0]);
  const showSchool = ["ES", "HS"].includes(office.value);
  const schoolWrap = school.closest("label");
  schoolWrap?.classList.toggle("hidden", !showSchool);
  if (schoolWrap) schoolWrap.hidden = !showSchool;
  const locationCode = prefix === "edit" ? editItemLocationCodeInput : itemLocationCodeInput;
  const schoolCode = prefix === "edit" ? editItemSchoolCodeInput : itemSchoolCodeInput;
  locationCode.value = LOCATION_CODES[office.value] || "";
  schoolCode.closest("label")?.classList.toggle("hidden", !showSchool);
  school.required = showSchool;
  schoolCode.required = showSchool;
  if (!showSchool) school.value = "";
  renderSchoolAutocomplete();
  updateSchoolCode(prefix);
  renderTeacherSelects();
}

function updateSchoolCode(prefix) {
  const office = prefix === "edit" ? editItemOfficeTypeInput : itemOfficeTypeInput;
  const school = prefix === "edit" ? editItemSchoolNameInput : itemSchoolNameInput;
  const code = prefix === "edit" ? editItemSchoolCodeInput : itemSchoolCodeInput;
  const mapping = office?.value === "ES" ? ELEMENTARY_SCHOOL_CODES : office?.value === "HS" ? HIGH_SCHOOL_CODES : {};
  if (code) code.value = mapping[school?.value] || "";
  updatePropertyNumber(prefix);
}

function getInventoryOfficeLocation(prefix) {
  const office = prefix === "edit" ? editItemOfficeTypeInput : itemOfficeTypeInput;
  const school = prefix === "edit" ? editItemSchoolNameInput : itemSchoolNameInput;
  return ["ES", "HS"].includes(office?.value) ? school?.value.trim() || "" : office?.value || "";
}

function renderSchoolFilter() {
  if (!filterSchool) {
    return;
  }

  const selectedSchool = filterSchool.value;
  const officeType = filterOfficeType?.value;
  const wrap = filterSchool.closest("label");
  const showSchool = ["ES", "HS"].includes(officeType);
  const showSchoolFilter = showSchool || (isInventoryListPage && officeType === "All");
  if (filterOfficeType) {
    wrap?.classList.toggle("hidden", !showSchoolFilter);
    if (wrap) wrap.hidden = !showSchoolFilter;
    if (!showSchoolFilter) {
      filterSchool.innerHTML = '<option value="All">All Schools</option>';
      return;
    }
  }
  const schoolNames = showSchool ? getSchoolsForOfficeType(officeType) : getSchoolNames();
  const schoolOptions = schoolNames
    .map((schoolName) => `<option value="${escapeHtml(schoolName)}">${escapeHtml(schoolName)}</option>`)
    .join("");

  filterSchool.innerHTML = `<option value="All">All Schools</option>${schoolOptions}`;

  if (hasAssignedScope()) {
    const assignedSchools = getAssignedSchools().filter((school) => schoolNames.includes(school));
    filterSchool.value = assignedSchools.includes(selectedSchool) ? selectedSchool : assignedSchools.length === 1 ? assignedSchools[0] : "All";
    filterSchool.disabled = assignedSchools.length === 1;
    return;
  }

  filterSchool.disabled = false;

  if (selectedSchool === "All" || schoolNames.includes(selectedSchool)) {
    filterSchool.value = selectedSchool;
  }
}

function renderCategoryFilter() {
  if (!filterCategory) return;
  const selected = filterCategory.value;
  const categories = Object.values(PROPERTY_CLASSIFICATIONS).map((classification) => classification.name).sort((a, b) => a.localeCompare(b));
  filterCategory.innerHTML = ['<option value="All">All Categories</option>', ...categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)].join("");
  if (categories.includes(selected)) filterCategory.value = selected;
}

async function handleTeacherSubmit(event) {
  event.preventDefault();

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  const teacher = collectTeacherFormData("");

  try {
    const saved = await apiFetch("/api/teachers", {
      method: "POST",
      body: JSON.stringify(teacher),
    });

    window.location.href = `personnel-profile.html?id=${encodeURIComponent(saved.id)}`;
    return;
  } catch (error) {
    console.error(error);
    document.querySelector("#personnelFormMessage").textContent = error.message || "Unable to save personnel.";
  }
}

function renderTeachers() {
  if (!teacherList || !teacherTemplate) {
    return;
  }

  teacherList.innerHTML = "";

  const filteredTeachers = getFilteredTeachers();
  const totalPages = Math.max(1, Math.ceil(filteredTeachers.length / LISTING_PAGE_SIZE));
  currentTeacherPage = Math.min(currentTeacherPage, totalPages);

  if (!filteredTeachers.length) {
    teacherList.innerHTML = `<div class="empty-state">No personnel yet. Add one to start tagging inventory items.</div>`;
    return;
  }

  const paginatedTeachers = filteredTeachers.slice((currentTeacherPage - 1) * LISTING_PAGE_SIZE, currentTeacherPage * LISTING_PAGE_SIZE);

  paginatedTeachers.forEach((teacher) => {
    const card = teacherTemplate.content.cloneNode(true);
    const assignedCount = state.inventory.filter((item) => item.teacherId === teacher.id).length;
    const actions = card.querySelector(".teacher-actions");

    card.querySelector("h3").textContent = getTeacherDisplayName(teacher);
    card.querySelector(".teacher-meta").textContent = [
      teacher.department,
      teacher.currentPosition || "",
      teacher.schoolName || "",
      teacher.gender || "",
      teacher.civilStatus || "",
      teacher.email || "No email provided",
    ]
      .filter(Boolean)
      .join(" • ");
    card.querySelector(".pill").textContent = `${assignedCount} assigned`;
    card.querySelector("[data-action='view-teacher']").href = `personnel-profile.html?id=${encodeURIComponent(teacher.id)}`;
    card.querySelector("[data-action='edit-teacher']").href = `personnel-edit.html?id=${encodeURIComponent(teacher.id)}`;
    card.querySelector("[data-action='delete-teacher']").dataset.teacherId = teacher.id;

    if (!state.auth.authenticated && actions) {
      actions.innerHTML = `<span class="notes">Login required to make changes.</span>`;
    }

    teacherList.append(card);
  });

  teacherList.insertAdjacentHTML(
    "beforeend",
    `<div class="pagination-bar">
      <button class="ghost-btn pagination-btn" type="button" data-action="teacher-page-prev" ${currentTeacherPage === 1 ? "disabled" : ""}>Previous</button>
      <span class="notes">Page ${currentTeacherPage} of ${totalPages}</span>
      <button class="ghost-btn pagination-btn" type="button" data-action="teacher-page-next" ${currentTeacherPage === totalPages ? "disabled" : ""}>Next</button>
    </div>`,
  );
}

async function handleTeacherListClick(event) {
  const prevPageButton = event.target.closest("[data-action='teacher-page-prev']");
  const nextPageButton = event.target.closest("[data-action='teacher-page-next']");
  const editButton = event.target.closest("[data-action='edit-teacher']");
  const deleteButton = event.target.closest("[data-action='delete-teacher']");

  if (prevPageButton) {
    currentTeacherPage = Math.max(1, currentTeacherPage - 1);
    renderTeachers();
    return;
  }

  if (nextPageButton) {
    const totalPages = Math.max(1, Math.ceil(getFilteredTeachers().length / LISTING_PAGE_SIZE));
    currentTeacherPage = Math.min(totalPages, currentTeacherPage + 1);
    renderTeachers();
    return;
  }

  if (editButton) {
    if (!state.auth.authenticated) {
      showAuthRequiredMessage();
      return;
    }
    return;
  }

  if (!deleteButton) {
    return;
  }

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  openDeleteTeacherModal(deleteButton.dataset.teacherId);
}

async function handleEditTeacherSubmit(event) {
  event.preventDefault();

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  if (!editingTeacherId) {
    closeTeacherModal();
    return;
  }

  try {
    await apiFetch(`/api/teachers/${editingTeacherId}`, {
      method: "PUT",
      body: JSON.stringify(collectTeacherFormData("edit")),
    });

    window.location.href = `personnel-profile.html?id=${encodeURIComponent(editingTeacherId)}`;
  } catch (error) {
    console.error(error);
    document.querySelector("#personnelFormMessage").textContent = error.message || "Unable to update personnel.";
  }
}

async function handleInventorySubmit(event) {
  event.preventDefault();

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  const teacherId = itemTeacher ? itemTeacher.value : "";
  const selectedStatus = document.querySelector("#itemStatus").value;

  const item = {
    name: document.querySelector("#itemName").value.trim(),
    itemForm: itemFormInput.value,
    bundleItems: getBundleItemsValue(""),
    category: getSelectedCategoryName(""),
    subcategory: itemSubcategoryInput.value,
    categoryCode: document.querySelector("#itemCategoryCode").value,
    subcategoryCode: document.querySelector("#itemSubcategoryCode").value,
    description: document.querySelector("#itemDescription").value.trim(),
    dateReceived: document.querySelector("#itemDateReceived").value,
    yearAcquired: Number(document.querySelector("#itemYearAcquired").value),
    officeType: itemOfficeTypeInput.value,
    locationCode: itemLocationCodeInput.value,
    schoolCode: itemSchoolCodeInput.value,
    brandName: document.querySelector("#itemBrandName").value.trim(),
    modelNumber: itemModelNumberInput.value.trim(),
    serialNumber: itemSerialNumberInput.value.trim(),
    bookTitle: document.querySelector("#itemBookTitle").value.trim(),
    bookType: itemBookTypeInput.value,
    gradeLevel: itemGradeLevelInput.value,
    subjectArea: itemSubjectAreaInput.value,
    bookAuthor: itemBookAuthorInput.value.trim(),
    bookPublisher: document.querySelector("#itemBookPublisher").value.trim(),
    schoolName: getInventoryOfficeLocation(""),
    assetTag: document.querySelector("#itemTag").value.trim(),
    quantity: Number(document.querySelector("#itemQuantity").value),
    quantityPerPropertyCard: Number(document.querySelector("#itemQuantityPerPropertyCard").value),
    quantityPerPhysicalCount: Number(document.querySelector("#itemQuantityPerPhysicalCount").value),
    usableCount: Number(document.querySelector("#itemUsableCount").value),
    nonUsableCount: Number(document.querySelector("#itemNonUsableCount").value),
    unitOfMeasurement: document.querySelector("#itemUnit").value.trim(),
    amount: Number(document.querySelector("#itemAmount").value),
    uacsCode: document.querySelector("#itemUacsCode").value.trim(),
    fundClusterCode: document.querySelector("#itemFundClusterCode").value.trim(),
    icsNumberSource: document.querySelector("#itemIcsNumberSource").value.trim(),
    icsNumberDistribute: document.querySelector("#itemIcsNumberDistribute").value.trim(),
    referenceNumber: document.querySelector("#itemReferenceNumber").value.trim(),
    assetType: document.querySelector("#itemAssetType").value,
    acquisitionType: document.querySelector("#itemAcquiredType").value,
    acquiredType: toLegacyAcquiredType(document.querySelector("#itemAcquiredType").value),
    acquiredDetails: getAcquiredDetailsValue(""),
    location: document.querySelector("#itemLocation").value.trim(),
    propertyCondition: selectedStatus,
    status: getStatusForAssignment(mapPropertyConditionToStatus(selectedStatus), teacherId),
    teacherId,
    assignedDate: normalizeAssignedDate(document.querySelector("#itemAssignedDate").value, teacherId),
    notes: document.querySelector("#itemNotes").value.trim(),
    lossesEntries: getAdjustmentEntriesValue("", "losses"),
    disposedEntries: getAdjustmentEntriesValue("", "disposed"),
    calamityEntries: getAdjustmentEntriesValue("", "calamity"),
    salesEntries: getAdjustmentEntriesValue("", "sales"),
  };

  try {
    if (!validateUsabilityBreakdown("", true)) {
      return;
    }

    await apiFetch("/api/inventory", {
      method: "POST",
      body: JSON.stringify(item),
    });

    inventoryForm.reset();
    document.querySelector("#itemQuantity").value = 1;
    document.querySelector("#itemQuantityPerPropertyCard").value = 0;
    document.querySelector("#itemQuantityPerPhysicalCount").value = 0;
    document.querySelector("#itemUsableCount").value = 0;
    document.querySelector("#itemNonUsableCount").value = 0;
    document.querySelector("#itemUnit").value = "";
    document.querySelector("#itemSchoolName").value = "";
    updateOfficeTypeUI("");
    document.querySelector("#itemAssetType").value = "PPE";
    itemFormInput.value = "Single";
    updateBundleItemsUI("");
    updateBookFieldsUI("");
    updateEquipmentFieldsUI("");
    updateSubcategoryUI("");
    document.querySelector("#itemAcquiredType").value = "Purchase";
    document.querySelector("#itemStatus").value = "Working/Available";
    updateCreateTotalAmount();
    validateCreateUsabilityBreakdown();
    updateAcquiredDetailsUI("");
    resetAdjustmentEntries("");
    await refreshData();
  } catch (error) {
    console.error(error);
    window.alert(error.message || "Unable to save inventory item.");
  }
}

function renderInventory() {
  if (!inventoryTableWrap) {
    return;
  }

  let filteredItems = getFilteredInventoryItems();
  if (isInventoryListPage) filteredItems = filteredItems.filter((item) => Number(item.quantityPerPhysicalCount) !== 0);
  const shouldPaginateInventory = isInventoryListPage || isStockCardPage;
  const totalPages = shouldPaginateInventory ? Math.max(1, Math.ceil(filteredItems.length / LISTING_PAGE_SIZE)) : 1;

  if (isInventoryListPage) {
    currentInventoryPage = Math.min(currentInventoryPage, totalPages);
  } else {
    currentInventoryPage = 1;
  }

  if (!filteredItems.length) {
    inventoryTableWrap.innerHTML = `<div class="empty-state">${
      isStockCardPage
        ? "No consumable items match the current filters."
        : isInventoryItemPage
          ? "No PPE or semi-expendable items match the current filters."
          : "No inventory items match the current filters."
    }</div>`;
    return;
  }

  const paginatedItems = shouldPaginateInventory
    ? filteredItems.slice((currentInventoryPage - 1) * LISTING_PAGE_SIZE, currentInventoryPage * LISTING_PAGE_SIZE)
    : filteredItems;

  if (isInventoryListPage) {
    renderInventoryListingTable(paginatedItems, totalPages);
    return;
  }

  inventoryTableWrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Asset</th>
          <th>Property Number</th>
          <th>Category</th>
          ${isStockCardPage ? "<th>Description</th>" : ""}
          ${isStockCardPage ? "<th>Unit of Measurement</th>" : ""}
          ${isStockCardPage ? "<th>Remaining Quantity</th>" : ""}
          <th>Price per Item</th>
          ${isStockCardPage ? "<th>Status</th>" : ""}
          ${isStockCardPage ? "" : "<th>Assigned Personnel</th>"}
          ${isStockCardPage ? "" : "<th>Quantity per Physical Count</th>"}
          <th>Location</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${paginatedItems
          .map((item) => {
            const teacher = state.teachers.find((entry) => entry.id === item.teacherId);

            return `
              <tr>
                <td>
                  ${isStockCardPage ? `<a class="item-link" href="stock-card-item.html?id=${encodeURIComponent(item.id)}"><strong>${escapeHtml(item.name)}</strong></a>` : `<strong>${escapeHtml(item.name)}</strong>`}<br>
                  ${isStockCardPage ? `<span class="notes">${escapeHtml(item.category)}</span><br>` : ""}
                  <span class="notes">${escapeHtml(item.description || "No description")}</span>
                </td>
                <td>${escapeHtml(item.assetTag)}</td>
                <td>${escapeHtml(item.category)}${item.subcategory ? `<br><span class="notes">${escapeHtml(item.subcategory)}</span>` : ""}${!isStockCardPage ? `<br><span class="notes">Codes: ${escapeHtml(item.categoryCode || "-")}-${escapeHtml(item.subcategoryCode || "-")}</span><br><span class="notes">UACS: ${escapeHtml(item.uacsCode || "-")}</span>` : ""}</td>
                ${isStockCardPage ? `<td>${escapeHtml(item.description || "No description")}</td>` : ""}
                ${isStockCardPage ? `<td>${escapeHtml(item.unitOfMeasurement || "unit")}</td>` : ""}
                ${isStockCardPage ? `<td><strong>${item.quantity}</strong></td>` : ""}
                <td>
                  ${
                    isStockCardPage
                      ? `<span class="notes">${formatCurrency(item.amount)}</span>`
                      : `<span class="notes">School: ${escapeHtml(item.schoolName || "-")}</span><br>
                  <span class="notes">Date Received: ${escapeHtml(item.dateReceived || "-")}</span><br>
                  <span class="notes">Brand Name: ${escapeHtml(item.brandName || "-")}</span><br>
                  <span class="notes">Model: ${escapeHtml(item.modelNumber || "-")}</span><br>
                  <span class="notes">Serial Number: ${escapeHtml(item.serialNumber || "-")}</span><br>
                  <span class="notes">Book Title: ${escapeHtml(item.bookTitle || "-")}</span><br>
                  <span class="notes">Book Author: ${escapeHtml(item.bookAuthor || "-")}</span><br>
                  <span class="notes">Book Publisher: ${escapeHtml(item.bookPublisher || "-")}</span><br>
                  <span class="notes">Item Type: ${escapeHtml(item.itemForm || "Single")}</span><br>
                  ${item.itemForm === "Bundle/Package" ? `<span class="notes">Bundle Items:</span><ul class="notes">${getBundleItems(item.bundleItems).map((bundleItem) => `<li>${bundleItem.quantity} × ${escapeHtml(bundleItem.name)}</li>`).join("")}</ul>` : ""}
                  <span class="notes">Property Classification: ${escapeHtml(formatItemTypeLabel(item.assetType || "-"))}</span><br>
                  <span class="notes">Acquisition Type: ${escapeHtml(item.acquisitionType || normalizeAcquisitionType(item.acquiredType))}</span><br>
                  <span class="notes">Property Status: ${escapeHtml(item.propertyCondition || getPropertyConditionFromStatus(item.status))}</span><br>
                  <span class="notes">Acquired Details: ${escapeHtml(item.acquiredDetails || "-")}</span><br>
                  <span class="notes">${formatCurrency(item.amount)}</span><br>
                  <span class="notes">Total amount: ${formatCurrency(getInventoryTotalAmount(item))}</span><br>
                  <span class="notes">Fund Cluster: ${escapeHtml(item.fundClusterCode || "-")}</span><br>
                  <span class="notes">ICS Number (Source): ${escapeHtml(item.icsNumberSource || "-")}</span><br>
                  <span class="notes">ICS Number (Distribute): ${escapeHtml(item.icsNumberDistribute || "-")}</span><br>
                  <span class="notes">Reference Number: ${escapeHtml(item.referenceNumber || "-")}</span>`
                  }
                </td>
                ${isStockCardPage ? `<td><span class="status-badge status-${item.status}">${escapeHtml(formatStatusLabel(item.status))}</span></td>` : ""}
                ${isStockCardPage ? "" : `<td>${teacher ? `${escapeHtml(getTeacherDisplayName(teacher))}<br><span class="notes">${escapeHtml(teacher.currentPosition || teacher.department || "")}</span>` : "Unassigned"}</td>`}
                ${isStockCardPage ? "" : `<td>${item.quantityPerPhysicalCount ?? 0}</td>`}
                <td>${escapeHtml(item.location)}</td>
                <td>
                  <div class="table-actions">
                    ${isInventoryListPage ? `<a class="primary-btn table-action-btn" data-action="edit-view" href="inventory-item.html?id=${encodeURIComponent(item.id)}">View</a>` : ""}
                    ${
                      state.auth.authenticated
                        ? isInventoryListPage ? "" : `
                          ${
                            isStockCardPage
                              ? `<button class="primary-btn table-action-btn" type="button" data-action="stock-in-item" data-item-id="${item.id}">Stock In</button>
                    <button class="primary-btn table-action-btn" type="button" data-action="stock-out-item" data-item-id="${item.id}">Stock Out</button>`
                              : ""
                          }
                          <button class="primary-btn table-action-btn" type="button" data-action="edit-item" data-item-id="${item.id}">Edit</button>
                          <button class="ghost-btn table-delete-btn" type="button" data-action="delete-item" data-item-id="${item.id}">Delete</button>
                        `
                        : `<span class="notes">Login required to make changes.</span>`
                    }
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
    ${
      shouldPaginateInventory
        ? `<div class="pagination-bar">
      <button class="ghost-btn pagination-btn" type="button" data-action="inventory-page-prev" ${currentInventoryPage === 1 ? "disabled" : ""}>Previous</button>
      <span class="notes">Page ${currentInventoryPage} of ${totalPages}</span>
      <button class="ghost-btn pagination-btn" type="button" data-action="inventory-page-next" ${currentInventoryPage === totalPages ? "disabled" : ""}>Next</button>
    </div>`
        : ""
    }
  `;
}

function formatOfficeTypeLabel(officeType) {
  if (officeType === "HS") return "High School";
  if (officeType === "ES") return "Elementary School";
  return officeType || "";
}

function renderInventoryListingTable(items, totalPages) {
  const isAdmin = state.auth.role === "admin";
  inventoryTableWrap.innerHTML = `
    <table>
      <thead><tr><th>Item</th><th>Details</th><th>Physical Count</th><th>Assignment</th><th>Actions</th></tr></thead>
      <tbody>${items.map((item) => {
        const teacher = state.teachers.find((entry) => entry.id === item.teacherId);
        const officeType = item.officeType || inferOfficeType(item.schoolName);
        const showSchool = ["ES", "HS"].includes(officeType);
        const assignmentLocation = renderListingField("Location", item.location);
        const adminOfficeFields = isAdmin
          ? `${renderListingField("Type of Office", formatOfficeTypeLabel(officeType))}${showSchool ? renderListingField("School", item.schoolName) : ""}`
          : "";
        return `<tr>
          <td><strong>${escapeHtml(item.name)}</strong><br>
            ${renderListingField("Book Title", item.bookTitle)}
            ${renderListingField("Category", item.category)}
            ${renderListingField("Sub-Category", item.subcategory)}
            ${renderListingField("Property Number", item.assetTag)}
            ${renderListingField("Type of Item", item.assetType ? formatItemTypeLabel(item.assetType) : "")}
          </td>
          <td>${renderListingField("Description", item.description)}
            ${renderListingField("Brand", item.brandName)}
            ${renderListingField("Serial Number", item.serialNumber)}
            ${renderListingField("Model", item.modelNumber)}
            ${renderListingField("Book Author", item.bookAuthor)}
          </td>
          <td><strong>${Number(item.quantityPerPhysicalCount)}</strong>${item.unitOfMeasurement ? `<br><span class="notes">${escapeHtml(item.unitOfMeasurement)}</span>` : ""}</td>
          <td>${teacher ? `${escapeHtml(getTeacherDisplayName(teacher))}<br>` : ""}${adminOfficeFields}${assignmentLocation}</td>
          <td><div class="table-actions"><a class="primary-btn table-action-btn" data-action="edit-view" href="inventory-item.html?id=${encodeURIComponent(item.id)}">View</a></div></td>
        </tr>`;
      }).join("")}</tbody>
    </table>
    <div class="pagination-bar">
      <button class="ghost-btn pagination-btn" type="button" data-action="inventory-page-prev" ${currentInventoryPage === 1 ? "disabled" : ""}>Previous</button>
      <span class="notes">Page ${currentInventoryPage} of ${totalPages}</span>
      <button class="ghost-btn pagination-btn" type="button" data-action="inventory-page-next" ${currentInventoryPage === totalPages ? "disabled" : ""}>Next</button>
    </div>`;
}

function renderListingField(label, value) {
  const text = String(value || "").trim();
  return text ? `<span class="notes">${escapeHtml(label)}: ${escapeHtml(text)}</span><br>` : "";
}

function getFilteredInventoryItems() {
  const teacherFilterValue = filterTeacher ? filterTeacher.value : "All";
  const statusFilterValue = filterStatus ? filterStatus.value : "All";
  const categoryFilterValue = filterCategory ? filterCategory.value : "All";
  const officeFilterValue = filterOfficeType ? filterOfficeType.value : "All";
  const itemTypeFilterValue = filterItemType ? filterItemType.value : "All";
  const schoolFilterValue = filterSchool ? filterSchool.value : "All";
  const searchValue = searchInput ? searchInput.value.trim().toLowerCase() : "";

  return state.inventory.filter((item) => {
    const stockCardMatch = !isStockCardPage || item.assetType === "Not Expandable";
    const inventoryItemMatch = !isInventoryItemPage || item.assetType !== "Not Expandable";
    const teacherMatch = teacherFilterValue === "All" || item.teacherId === teacherFilterValue;
    const statusMatch = statusFilterValue === "All" || item.status === statusFilterValue;
    const categoryMatch = categoryFilterValue === "All" || item.category === categoryFilterValue;
    const officeMatch = officeFilterValue === "All" || item.officeType === officeFilterValue;
    const itemTypeMatch = itemTypeFilterValue === "All" || item.assetType === itemTypeFilterValue;
    const schoolMatch = schoolFilterValue === "All" || item.schoolName === schoolFilterValue;
    const searchMatch =
      !searchValue ||
      [
        item.name,
        item.itemForm,
        item.bundleItems,
        item.category,
        item.subcategory,
        item.categoryCode,
        item.subcategoryCode,
        item.description,
        item.dateReceived,
        item.brandName,
        item.modelNumber,
        item.serialNumber,
        item.bookTitle,
        item.bookAuthor,
        item.bookPublisher,
        item.assetTag,
        item.location,
        item.schoolName,
        item.notes,
        item.unitOfMeasurement,
        item.uacsCode,
        item.fundClusterCode,
        item.assetType,
        item.acquiredType,
        item.acquiredDetails,
        item.amount,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchValue);

    return stockCardMatch && inventoryItemMatch && teacherMatch && statusMatch && categoryMatch && officeMatch && itemTypeMatch && schoolMatch && searchMatch;
  });
}

function downloadInventoryCsv() {
  if (!isInventoryListPage) {
    return;
  }

  const filteredItems = getFilteredInventoryItems();

  if (!filteredItems.length) {
    window.alert("There are no inventory items to export.");
    return;
  }

  const rows = [
    [
      "Item Name",
      "Item Type",
      "Items Included in Bundle/Package",
      "Category",
      "Sub-Category",
      "Category Code",
      "Sub-Category Code",
      "Description",
      "Date Received",
      "Brand Name",
      "Model",
      "Serial Number",
      "Book Title",
      "Book Author",
      "Book Publisher",
      "School Name",
      "Property Number",
      "Quantity",
      "Quantity per Property Card",
      "Quantity per Physical Count",
      "No. of Usable",
      "No. of Non-usable",
      "Unit of Measurement",
      "Price per Item",
      "Total Amount",
      "UACS Code",
      "Fund Cluster Code",
      "ICS Number (Source)",
      "ICS Number (Distribute)",
      "Reference Number",
      "Type of Item",
      "Acquired",
      "Acquired Details",
      "Status",
      "Assigned Personnel",
      "Date Assigned",
      "Location",
      "Notes",
    ],
    ...filteredItems.map((item) => {
      const teacher = state.teachers.find((entry) => entry.id === item.teacherId);

      return [
        item.name,
        item.itemForm || "Single",
        item.bundleItems || "",
      item.category,
      item.subcategory || "",
      item.categoryCode || "",
      item.subcategoryCode || "",
      item.description || "",
        item.dateReceived || "",
      item.brandName || "",
      item.modelNumber || "",
      item.serialNumber || "",
      item.bookTitle || "",
      item.bookAuthor || "",
      item.bookPublisher || "",
        item.schoolName || "",
        item.assetTag,
        item.quantity,
        item.quantityPerPropertyCard ?? 0,
        item.quantityPerPhysicalCount ?? 0,
        item.usableCount ?? 0,
        item.nonUsableCount ?? 0,
        item.unitOfMeasurement || "",
        Number(item.amount) || 0,
        getInventoryTotalAmount(item),
        item.uacsCode || "",
        item.fundClusterCode || "",
        item.icsNumberSource || "",
        item.icsNumberDistribute || "",
        item.referenceNumber || "",
        formatItemTypeLabel(item.assetType || ""),
        item.acquiredType || "",
        item.acquiredDetails || "",
        formatStatusLabel(item.status),
        teacher ? getTeacherDisplayName(teacher) : "",
        item.assignedDate || "",
        item.location || "",
        item.notes || "",
      ];
    }),
  ];

  const csv = rows.map((row) => row.map(escapeCsvValue).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `inventory-listing-${todayISO()}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function downloadTeachersCsv() {
  if (!state.teachers.length) {
    window.alert("There are no personnel records to export.");
    return;
  }

  const rows = [
    [
      "Last Name",
      "First Name",
      "Middle Name",
      "Suffix Name",
      "School Name",
      "Department",
      "Current Position",
      "Email",
      "Date of Birth",
      "Date Hired in Toledo City Division",
      "Date Hired in Government",
      "GSIS Number",
      "PhilHealth Number",
      "TIN Number",
      "Pag-IBIG Number",
      "SSS Number",
      "Civil Status",
      "Gender",
    ],
    ...state.teachers.map((teacher) => [
      teacher.lastName || "",
      teacher.firstName || "",
      teacher.middleName || "",
      teacher.suffixName || "",
      teacher.schoolName || "",
      teacher.department || "",
      teacher.currentPosition || "",
      teacher.email || "",
      teacher.dateOfBirth || "",
      teacher.dateHiredToledo || "",
      teacher.dateHiredGovernment || "",
      teacher.gsisNumber || "",
      teacher.philhealthNumber || "",
      teacher.tinNumber || "",
      teacher.pagibigNumber || "",
      teacher.sssNumber || "",
      teacher.civilStatus || "",
      teacher.gender || "",
    ]),
  ];

  downloadCsvFile(rows, `personnel-list-${todayISO()}.csv`);
}

function downloadStockCardCsv() {
  if (!isStockCardPage) {
    return;
  }

  const filteredItems = getFilteredInventoryItems();

  if (!filteredItems.length) {
    window.alert("There are no consumable items to export.");
    return;
  }

  const rows = [
    [
      "Item Name",
      "Category",
      "Sub-Category",
      "Category Code",
      "Sub-Category Code",
      "Description",
      "Date Received",
      "Brand Name",
      "Model",
      "Serial Number",
      "Book Title",
      "Book Author",
      "Book Publisher",
      "School Name",
      "Property Number",
      "Unit of Measurement",
      "Remaining Quantity",
      "Price per Item",
      "Status",
      "Location",
    ],
    ...filteredItems.map((item) => [
      item.name,
      item.category,
      item.subcategory || "",
      item.categoryCode || "",
      item.subcategoryCode || "",
      item.description || "",
      item.dateReceived || "",
      item.brandName || "",
      item.modelNumber || "",
      item.serialNumber || "",
      item.bookTitle || "",
      item.bookAuthor || "",
      item.bookPublisher || "",
      item.schoolName || "",
      item.assetTag,
      item.unitOfMeasurement || "",
      item.quantity,
      Number(item.amount) || 0,
      formatStatusLabel(item.status),
      item.location || "",
    ]),
  ];

  downloadCsvFile(rows, `stock-card-${todayISO()}.csv`);
}

function downloadPpeReportCsv() {
  const ppeItems = state.inventory.filter((item) => item.assetType === "PPE");

  if (!ppeItems.length) {
    window.alert("There are no PPE items to export.");
    return;
  }

  const rows = [
    [
      "Item Name",
      "Category",
      "Sub-Category",
      "Category Code",
      "Sub-Category Code",
      "Description",
      "Date Received",
      "Brand Name",
      "Model",
      "Serial Number",
      "Book Title",
      "Book Author",
      "Book Publisher",
      "School Name",
      "Property Number",
      "Quantity",
      "Quantity per Property Card",
      "Quantity per Physical Count",
      "No. of Usable",
      "No. of Non-usable",
      "Unit of Measurement",
      "Price per Item",
      "Total Amount",
      "UACS Code",
      "Fund Cluster Code",
      "ICS Number (Source)",
      "ICS Number (Distribute)",
      "Reference Number",
      "Acquired",
      "Acquired Details",
      "Status",
      "Assigned Personnel",
      "Current Position",
      "Location",
      "Notes",
    ],
    ...ppeItems.map((item) => {
      const teacher = state.teachers.find((entry) => entry.id === item.teacherId);

      return [
        item.name,
      item.category,
      item.subcategory || "",
      item.categoryCode || "",
      item.subcategoryCode || "",
      item.description || "",
        item.dateReceived || "",
      item.brandName || "",
      item.modelNumber || "",
      item.serialNumber || "",
      item.bookTitle || "",
      item.bookAuthor || "",
      item.bookPublisher || "",
        item.schoolName || "",
        item.assetTag,
        item.quantity,
        item.quantityPerPropertyCard ?? 0,
        item.quantityPerPhysicalCount ?? 0,
        item.usableCount ?? 0,
        item.nonUsableCount ?? 0,
        item.unitOfMeasurement || "",
        Number(item.amount) || 0,
        getInventoryTotalAmount(item),
        item.uacsCode || "",
        item.fundClusterCode || "",
        item.icsNumberSource || "",
        item.icsNumberDistribute || "",
        item.referenceNumber || "",
        item.acquiredType || "",
        item.acquiredDetails || "",
        formatStatusLabel(item.status),
        teacher ? getTeacherDisplayName(teacher) : "",
        teacher ? teacher.currentPosition || "" : "",
        item.location || "",
        item.notes || "",
      ];
    }),
  ];

  downloadCsvFile(rows, `ppe-physical-count-report-${todayISO()}.csv`);
}

function downloadIirupReportCsv() {
  const unserviceableItems = state.inventory.filter((item) => Number(item.nonUsableCount) > 0);

  if (!unserviceableItems.length) {
    window.alert("There are no unserviceable property items to export.");
    return;
  }

  const rows = [
    [
      "Item Name",
      "Category",
      "Sub-Category",
      "Category Code",
      "Sub-Category Code",
      "Description",
      "Date Received",
      "School Name",
      "Property Number",
      "Asset Type",
      "No. of Non-usable",
      "Unit of Measurement",
      "Price per Item",
      "Total Value of Unserviceable Property",
      "UACS Code",
      "Fund Cluster Code",
      "Status",
      "Assigned Personnel",
      "Location",
      "Notes",
    ],
    ...unserviceableItems.map((item) => {
      const teacher = state.teachers.find((entry) => entry.id === item.teacherId);
      const nonUsableCount = Number(item.nonUsableCount) || 0;

      return [
        item.name,
      item.category,
      item.subcategory || "",
      item.categoryCode || "",
      item.subcategoryCode || "",
      item.description || "",
        item.dateReceived || "",
        item.schoolName || "",
        item.assetTag,
        formatItemTypeLabel(item.assetType),
        nonUsableCount,
        item.unitOfMeasurement || "",
        Number(item.amount) || 0,
        nonUsableCount * (Number(item.amount) || 0),
        item.uacsCode || "",
        item.fundClusterCode || "",
        formatStatusLabel(item.status),
        teacher ? getTeacherDisplayName(teacher) : "",
        item.location || "",
        item.notes || "",
      ];
    }),
  ];

  downloadCsvFile(rows, `iirup-report-${todayISO()}.csv`);
}

function downloadInventoryReportCsv() {
  const inventoryItems = state.inventory.filter((item) => item.assetType === "Not Expandable");

  if (!inventoryItems.length) {
    window.alert("There are no inventory items to export.");
    return;
  }

  const rows = [
    [
      "Item Name",
      "Category",
      "Sub-Category",
      "Category Code",
      "Sub-Category Code",
      "Description",
      "Date Received",
      "Brand Name",
      "Model",
      "Serial Number",
      "Book Title",
      "Book Author",
      "Book Publisher",
      "School Name",
      "Property Number",
      "Quantity",
      "Quantity per Physical Count",
      "No. of Usable",
      "No. of Non-usable",
      "Unit of Measurement",
      "Price per Item",
      "Total Amount",
      "UACS Code",
      "Fund Cluster Code",
      "Reference Number",
      "Status",
      "Assigned Personnel",
      "Current Position",
      "Location",
      "Notes",
    ],
    ...inventoryItems.map((item) => {
      const teacher = state.teachers.find((entry) => entry.id === item.teacherId);

      return [
        item.name,
      item.category,
      item.subcategory || "",
      item.categoryCode || "",
      item.subcategoryCode || "",
      item.description || "",
        item.dateReceived || "",
      item.brandName || "",
      item.modelNumber || "",
      item.serialNumber || "",
      item.bookTitle || "",
      item.bookAuthor || "",
      item.bookPublisher || "",
        item.schoolName || "",
        item.assetTag,
        item.quantity,
        item.quantityPerPhysicalCount ?? 0,
        item.usableCount ?? 0,
        item.nonUsableCount ?? 0,
        item.unitOfMeasurement || "",
        Number(item.amount) || 0,
        getInventoryTotalAmount(item),
        item.uacsCode || "",
        item.fundClusterCode || "",
        item.referenceNumber || "",
        formatStatusLabel(item.status),
        teacher ? getTeacherDisplayName(teacher) : "",
        teacher ? teacher.currentPosition || "" : "",
        item.location || "",
        item.notes || "",
      ];
    }),
  ];

  downloadCsvFile(rows, `rpci-report-${todayISO()}.csv`);
}

function downloadSemiExpendableReportCsv() {
  const semiExpendableItems = state.inventory.filter((item) => item.assetType === "Semi-Expandable");

  if (!semiExpendableItems.length) {
    window.alert("There are no Semi-Expendable items to export.");
    return;
  }

  const rows = [
    [
      "Item Name",
      "Category",
      "Description",
      "Date Received",
      "Brand Name",
      "Model",
      "Serial Number",
      "Book Title",
      "Book Author",
      "Book Publisher",
      "School Name",
      "Property Number",
      "Quantity",
      "Quantity per Property Card",
      "Quantity per Physical Count",
      "No. of Usable",
      "No. of Non-usable",
      "Unit of Measurement",
      "Price per Item",
      "Total Amount",
      "UACS Code",
      "Fund Cluster Code",
      "ICS Number (Source)",
      "ICS Number (Distribute)",
      "Reference Number",
      "Acquired",
      "Acquired Details",
      "Status",
      "Assigned Personnel",
      "Current Position",
      "Location",
      "Notes",
    ],
    ...semiExpendableItems.map((item) => {
      const teacher = state.teachers.find((entry) => entry.id === item.teacherId);

      return [
        item.name,
        item.category,
        item.description || "",
        item.dateReceived || "",
      item.brandName || "",
      item.modelNumber || "",
      item.serialNumber || "",
      item.bookTitle || "",
      item.bookAuthor || "",
      item.bookPublisher || "",
        item.schoolName || "",
        item.assetTag,
        item.quantity,
        item.quantityPerPropertyCard ?? 0,
        item.quantityPerPhysicalCount ?? 0,
        item.usableCount ?? 0,
        item.nonUsableCount ?? 0,
        item.unitOfMeasurement || "",
        Number(item.amount) || 0,
        getInventoryTotalAmount(item),
        item.uacsCode || "",
        item.fundClusterCode || "",
        item.icsNumberSource || "",
        item.icsNumberDistribute || "",
        item.referenceNumber || "",
        item.acquiredType || "",
        item.acquiredDetails || "",
        formatStatusLabel(item.status),
        teacher ? getTeacherDisplayName(teacher) : "",
        teacher ? teacher.currentPosition || "" : "",
        item.location || "",
        item.notes || "",
      ];
    }),
  ];

  downloadCsvFile(rows, `rpcsp-report-${todayISO()}.csv`);
}

function downloadCsvFile(rows, filename) {
  const csv = rows.map((row) => row.map(escapeCsvValue).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function handleInventoryFilterChange() {
  currentInventoryPage = 1;
  renderInventory();
}

function handleOfficeFilterChange() {
  if (filterSchool) filterSchool.value = "All";
  renderSchoolFilter();
  handleInventoryFilterChange();
  handleTeacherFilterChange();
}

function handleTeacherFilterChange() {
  currentTeacherPage = 1;
  renderTeachers();
}

function handleSchoolFilterChange() {
  currentInventoryPage = 1;
  currentTeacherPage = 1;
  renderTeachers();
  renderInventory();
}

function getFilteredTeachers() {
  const officeFilterValue = filterOfficeType ? filterOfficeType.value : "All";
  const schoolFilterValue = filterSchool ? filterSchool.value : "All";
  const searchValue = teacherSearchInput ? teacherSearchInput.value.trim().toLowerCase() : "";

  return state.teachers.filter((teacher) => {
    const officeType = Object.prototype.hasOwnProperty.call(ELEMENTARY_SCHOOL_CODES, teacher.schoolName) ? "ES"
      : Object.prototype.hasOwnProperty.call(HIGH_SCHOOL_CODES, teacher.schoolName) ? "HS"
      : inferOfficeType(teacher.schoolName);
    const officeMatch = officeFilterValue === "All" || officeType === officeFilterValue;
    const schoolMatch = schoolFilterValue === "All" || teacher.schoolName === schoolFilterValue;
    const searchMatch =
      !searchValue ||
      [
        teacher.lastName,
        teacher.firstName,
        teacher.middleName,
        teacher.suffixName,
        teacher.schoolName,
        teacher.department,
        teacher.currentPosition,
        teacher.email,
        teacher.gender,
        teacher.civilStatus,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchValue);

    return officeMatch && schoolMatch && searchMatch;
  });
}

async function handleInventoryTableClick(event) {
  const prevPageButton = event.target.closest("[data-action='inventory-page-prev']");
  const nextPageButton = event.target.closest("[data-action='inventory-page-next']");
  const stockInButton = event.target.closest("[data-action='stock-in-item']");
  const stockOutButton = event.target.closest("[data-action='stock-out-item']");
  const editButton = event.target.closest("[data-action='edit-item']");
  const deleteButton = event.target.closest("[data-action='delete-item']");

  if (prevPageButton) {
    currentInventoryPage = Math.max(1, currentInventoryPage - 1);
    renderInventory();
    return;
  }

  if (nextPageButton) {
    const pageItems = getFilteredInventoryItems().filter((item) => !isInventoryListPage || Number(item.quantityPerPhysicalCount) !== 0);
    const totalPages = Math.max(1, Math.ceil(pageItems.length / LISTING_PAGE_SIZE));
    currentInventoryPage = Math.min(totalPages, currentInventoryPage + 1);
    renderInventory();
    return;
  }

  if (stockInButton) {
    if (!state.auth.authenticated) {
      showAuthRequiredMessage();
      return;
    }
    openStockInModal(stockInButton.dataset.itemId);
    return;
  }

  if (stockOutButton) {
    if (!state.auth.authenticated) {
      showAuthRequiredMessage();
      return;
    }
    openStockOutModal(stockOutButton.dataset.itemId);
    return;
  }

  if (editButton) {
    if (!state.auth.authenticated) {
      showAuthRequiredMessage();
      return;
    }
    openEditModal(editButton.dataset.itemId);
    return;
  }

  if (!deleteButton) {
    return;
  }

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  const itemId = deleteButton.dataset.itemId;
  const item = state.inventory.find((entry) => entry.id === itemId);

  if (!item) {
    return;
  }

  if (!window.confirm(`Delete "${item.name}" from the inventory list?`)) {
    return;
  }

  try {
    await apiFetch(`/api/inventory/${itemId}`, { method: "DELETE" });
    if (document.body.classList.contains("inventory-detail-page")) {
      window.location.replace("inventory-list.html");
      return;
    }
    await refreshData();
  } catch (error) {
    console.error(error);
    window.alert("Unable to delete inventory item.");
  }
}

function openEditModal(itemId) {
  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  if (!editModal || !editInventoryForm || !editItemTeacher) {
    return;
  }

  const item = state.inventory.find((entry) => entry.id === itemId);

  if (!item) {
    return;
  }

  editingItemId = item.id;
  document.querySelector("#editItemName").value = item.name;
  editItemFormInput.value = item.itemForm || "Single";
  renderBundleItemLines("edit", getBundleItems(item.bundleItems));
  updateBundleItemsUI("edit");
  document.querySelector("#editItemCategory").value = getCategoryCodeForItem(item);
  updateSubcategoryUI("edit", item.subcategory || "");
  document.querySelector("#editItemCategoryCode").value = item.categoryCode || "";
  document.querySelector("#editItemSubcategoryCode").value = item.subcategoryCode || "";
  document.querySelector("#editItemDescription").value = item.description || "";
  document.querySelector("#editItemDateReceived").value = item.dateReceived || "";
  document.querySelector("#editItemYearAcquired").value = item.yearAcquired || "";
  editItemOfficeTypeInput.value = item.officeType || inferOfficeType(item.schoolName);
  updateOfficeTypeUI("edit");
  editItemLocationCodeInput.value = item.locationCode || LOCATION_CODES[editItemOfficeTypeInput.value] || "";
  document.querySelector("#editItemBrandName").value = item.brandName || "";
  editItemModelNumberInput.value = item.modelNumber || "";
  editItemSerialNumberInput.value = item.serialNumber || "";
  document.querySelector("#editItemBookTitle").value = item.bookTitle || "";
  editItemBookTypeInput.value = item.bookType || "";
  editItemGradeLevelInput.value = item.gradeLevel || "";
  renderSubjectAreaOptions();
  editItemSubjectAreaInput.value = item.subjectArea || "";
  editItemBookAuthorInput.value = item.bookAuthor || "";
  document.querySelector("#editItemBookPublisher").value = item.bookPublisher || "";
  updateBookFieldsUI("edit");
  updateEquipmentFieldsUI("edit");
  document.querySelector("#editItemSchoolName").value = ["ES", "HS"].includes(editItemOfficeTypeInput.value) ? item.schoolName || "" : "";
  updateSchoolCode("edit");
  renderTeacherSelects();
  const editSeriesInput = document.querySelector("#editItemSeriesNumber");
  if (editSeriesInput) {
    editSeriesInput.value = extractSeriesNumberFromPropertyNumber(item.assetTag, {
      categoryCode: document.querySelector("#editItemCategoryCode").value,
      subcategoryCode: document.querySelector("#editItemSubcategoryCode").value,
      locationCode: editItemLocationCodeInput.value,
      schoolCode: ["ES", "HS"].includes(editItemOfficeTypeInput.value) ? editItemSchoolCodeInput.value : "",
      yearAcquired: document.querySelector("#editItemYearAcquired").value,
    });
  }
  document.querySelector("#editItemTag").value = item.assetTag;
  document.querySelector("#editItemQuantity").value = item.quantity;
  document.querySelector("#editItemQuantityPerPropertyCard").value = item.quantityPerPropertyCard ?? 0;
  document.querySelector("#editItemQuantityPerPhysicalCount").value = item.quantityPerPhysicalCount ?? 0;
  document.querySelector("#editItemUsableCount").value = item.usableCount ?? 0;
  document.querySelector("#editItemNonUsableCount").value = item.nonUsableCount ?? 0;
  document.querySelector("#editItemUnit").value = item.unitOfMeasurement || "";
  document.querySelector("#editItemAmount").value = item.amount ?? "";
  updateEditTotalAmount();
  validateEditUsabilityBreakdown();
  document.querySelector("#editItemUacsCode").value = item.uacsCode || "";
  document.querySelector("#editItemFundClusterCode").value = item.fundClusterCode || "";
  document.querySelector("#editItemIcsNumberSource").value = item.icsNumberSource || "";
  document.querySelector("#editItemIcsNumberDistribute").value = item.icsNumberDistribute || "";
  document.querySelector("#editItemReferenceNumber").value = item.referenceNumber || "";
  document.querySelector("#editItemAssetType").value = item.assetType || "PPE";
  document.querySelector("#editItemAcquiredType").value = item.acquisitionType || normalizeAcquisitionType(item.acquiredType);
  document.querySelector("#editItemAcquiredDetails").value = item.acquiredDetails || "";
  updateAcquiredDetailsUI("edit");
  document.querySelector("#editItemLocation").value = item.location;
  document.querySelector("#editItemStatus").value = item.propertyCondition || getPropertyConditionFromStatus(item.status);
  editItemTeacher.value = item.teacherId || "";
  document.querySelector("#editItemAssignedDate").value = item.assignedDate || "";
  document.querySelector("#editItemNotes").value = item.notes || "";
  renderAdjustmentEntries("edit", item);
  editModal.classList.remove("hidden");
}

async function handleEditInventorySubmit(event) {
  event.preventDefault();

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  const item = state.inventory.find((entry) => entry.id === editingItemId);

  if (!item) {
    closeEditModal();
    return;
  }

  const teacherId = editItemTeacher.value;
  const updatedItem = {
    name: document.querySelector("#editItemName").value.trim(),
    itemForm: editItemFormInput.value,
    bundleItems: getBundleItemsValue("edit"),
    category: getSelectedCategoryName("edit"),
    subcategory: editItemSubcategoryInput.value,
    categoryCode: document.querySelector("#editItemCategoryCode").value,
    subcategoryCode: document.querySelector("#editItemSubcategoryCode").value,
    description: document.querySelector("#editItemDescription").value.trim(),
    dateReceived: document.querySelector("#editItemDateReceived").value,
    yearAcquired: Number(document.querySelector("#editItemYearAcquired").value),
    officeType: editItemOfficeTypeInput.value,
    locationCode: editItemLocationCodeInput.value,
    schoolCode: editItemSchoolCodeInput.value,
    brandName: document.querySelector("#editItemBrandName").value.trim(),
    modelNumber: editItemModelNumberInput.value.trim(),
    serialNumber: editItemSerialNumberInput.value.trim(),
    bookTitle: document.querySelector("#editItemBookTitle").value.trim(),
    bookType: editItemBookTypeInput.value,
    gradeLevel: editItemGradeLevelInput.value,
    subjectArea: editItemSubjectAreaInput.value,
    bookAuthor: editItemBookAuthorInput.value.trim(),
    bookPublisher: document.querySelector("#editItemBookPublisher").value.trim(),
    schoolName: getInventoryOfficeLocation("edit"),
    assetTag: document.querySelector("#editItemTag").value.trim(),
    quantity: Math.max(1, Number(document.querySelector("#editItemQuantity").value) || 1),
    quantityPerPropertyCard: Math.max(0, Number(document.querySelector("#editItemQuantityPerPropertyCard").value) || 0),
    quantityPerPhysicalCount: Math.max(0, Number(document.querySelector("#editItemQuantityPerPhysicalCount").value) || 0),
    usableCount: Math.max(0, Number(document.querySelector("#editItemUsableCount").value) || 0),
    nonUsableCount: Math.max(0, Number(document.querySelector("#editItemNonUsableCount").value) || 0),
    unitOfMeasurement: document.querySelector("#editItemUnit").value.trim(),
    amount: Math.max(0, Number(document.querySelector("#editItemAmount").value) || 0),
    uacsCode: document.querySelector("#editItemUacsCode").value.trim(),
    fundClusterCode: document.querySelector("#editItemFundClusterCode").value.trim(),
    icsNumberSource: document.querySelector("#editItemIcsNumberSource").value.trim(),
    icsNumberDistribute: document.querySelector("#editItemIcsNumberDistribute").value.trim(),
    referenceNumber: document.querySelector("#editItemReferenceNumber").value.trim(),
    assetType: document.querySelector("#editItemAssetType").value,
    acquisitionType: document.querySelector("#editItemAcquiredType").value,
    acquiredType: toLegacyAcquiredType(document.querySelector("#editItemAcquiredType").value),
    acquiredDetails: getAcquiredDetailsValue("edit"),
    location: document.querySelector("#editItemLocation").value.trim(),
    propertyCondition: document.querySelector("#editItemStatus").value,
    status: getStatusForAssignment(mapPropertyConditionToStatus(document.querySelector("#editItemStatus").value), teacherId),
    teacherId,
    assignedDate: normalizeAssignedDate(document.querySelector("#editItemAssignedDate").value, teacherId),
    notes: document.querySelector("#editItemNotes").value.trim(),
    lossesEntries: getAdjustmentEntriesValue("edit", "losses"),
    disposedEntries: getAdjustmentEntriesValue("edit", "disposed"),
    calamityEntries: getAdjustmentEntriesValue("edit", "calamity"),
    salesEntries: getAdjustmentEntriesValue("edit", "sales"),
  };

  try {
    if (!validateUsabilityBreakdown("edit", true)) {
      return;
    }

    await apiFetch(`/api/inventory/${editingItemId}`, {
      method: "PUT",
      body: JSON.stringify(updatedItem),
    });

    if (document.body.classList.contains("inventory-detail-page")) {
      window.location.replace("inventory-list.html");
      return;
    }

    closeEditModal();
    await refreshData();
  } catch (error) {
    console.error(error);
    window.alert(error.message || "Unable to update inventory item.");
  }
}

function closeEditModal() {
  if (document.body.classList.contains("inventory-detail-page")) {
    window.location.href = "inventory-list.html";
    return;
  }
  if (!editModal || !editInventoryForm) {
    return;
  }

  editingItemId = "";
  editInventoryForm.reset();
  updateEditTotalAmount();
  validateEditUsabilityBreakdown();
  updateAcquiredDetailsUI("edit");
  editModal.classList.add("hidden");
}

function handleModalBackdropClick(event) {
  if (document.body.classList.contains("inventory-detail-page")) return;
  if (event.target === editModal) {
    closeEditModal();
  }
}

function openStockInModal(itemId) {
  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  if (!stockInModal || !stockInForm) {
    return;
  }

  const item = state.inventory.find((entry) => entry.id === itemId);

  if (!item) {
    return;
  }

  stockMovementItemId = item.id;
  document.querySelector("#stockInItemName").textContent = `${item.name} (${item.assetTag})`;
  document.querySelector("#stockInQuantity").value = 1;
  document.querySelector("#stockInDate").value = todayISO();
  document.querySelector("#stockInRemarks").value = "";
  stockInModal.classList.remove("hidden");
}

function closeStockInModal() {
  if (!stockInModal || !stockInForm) {
    return;
  }

  stockMovementItemId = "";
  stockInForm.reset();
  stockInModal.classList.add("hidden");
}

function openStockOutModal(itemId) {
  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  if (!stockOutModal || !stockOutForm) {
    return;
  }

  const item = state.inventory.find((entry) => entry.id === itemId);

  if (!item) {
    return;
  }

  stockMovementItemId = item.id;
  document.querySelector("#stockOutItemName").textContent = `${item.name} (${item.assetTag})`;
  document.querySelector("#stockOutQuantity").value = 1;
  document.querySelector("#stockOutQuantity").max = Math.max(0, Number(item.usableCount) || 0);
  if (stockOutTeacher) {
    stockOutTeacher.value = "";
  }
  document.querySelector("#stockOutDate").value = todayISO();
  document.querySelector("#stockOutRemarks").value = "";
  stockOutModal.classList.remove("hidden");
}

function closeStockOutModal() {
  if (!stockOutModal || !stockOutForm) {
    return;
  }

  stockMovementItemId = "";
  stockOutForm.reset();
  stockOutModal.classList.add("hidden");
}

async function handleStockInSubmit(event) {
  event.preventDefault();

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  const item = state.inventory.find((entry) => entry.id === stockMovementItemId);

  if (!item) {
    closeStockInModal();
    return;
  }

  const quantityToAdd = Math.max(1, Number(document.querySelector("#stockInQuantity").value) || 0);
  const movementDate = document.querySelector("#stockInDate").value || todayISO();
  const remarks = document.querySelector("#stockInRemarks").value.trim();

  try {
    await apiFetch(`/api/inventory/${item.id}/movements`, {
      method: "POST",
      body: JSON.stringify({
        movementType: "in",
        quantity: quantityToAdd,
        movementDate,
        remarks,
      }),
    });

    closeStockInModal();
    await refreshData();
  } catch (error) {
    console.error(error);
    window.alert("Unable to save stock in.");
  }
}

async function handleStockOutSubmit(event) {
  event.preventDefault();

  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  const item = state.inventory.find((entry) => entry.id === stockMovementItemId);

  if (!item) {
    closeStockOutModal();
    return;
  }

  const quantityToDeduct = Math.max(1, Number(document.querySelector("#stockOutQuantity").value) || 0);

  if (quantityToDeduct > (Number(item.usableCount) || 0)) {
    window.alert("Stock out quantity cannot be greater than the current usable quantity.");
    return;
  }

  if (quantityToDeduct >= (Number(item.quantity) || 0)) {
    window.alert("Stock out quantity must leave at least 1 item in stock.");
    return;
  }

  const movementDate = document.querySelector("#stockOutDate").value || todayISO();
  const remarks = document.querySelector("#stockOutRemarks").value.trim();
  const personnelId = stockOutTeacher?.value || "";
  const personnel = state.teachers.find((entry) => entry.id === personnelId);

  if (!personnel) {
    window.alert("Please select the personnel for this stock out.");
    return;
  }

  try {
    await apiFetch(`/api/inventory/${item.id}/movements`, {
      method: "POST",
      body: JSON.stringify({
        movementType: "out",
        quantity: quantityToDeduct,
        movementDate,
        remarks,
        personnelName: getTeacherDisplayName(personnel),
      }),
    });

    closeStockOutModal();
    await refreshData();
  } catch (error) {
    console.error(error);
    window.alert("Unable to save stock out.");
  }
}

function handleTeacherModalBackdropClick(event) {
  if (event.target === editTeacherModal) {
    closeTeacherModal();
  }
}

function renderErrorState(message) {
  const profileMessage = document.querySelector("#personnelProfileMessage");
  if (profileMessage) profileMessage.textContent = message;
  const formMessage = document.querySelector("#personnelFormMessage");
  if (formMessage) formMessage.textContent = message;
  if (heroStats) {
    heroStats.innerHTML = `<div class="empty-state">${escapeHtml(message)}</div>`;
  }

  if (teacherList) {
    teacherList.innerHTML = `<div class="empty-state">${escapeHtml(message)}</div>`;
  }

  if (inventoryTableWrap) {
    inventoryTableWrap.innerHTML = `<div class="empty-state">${escapeHtml(message)}</div>`;
  }
}

function collectTeacherFormData(prefix) {
  const get = (id) => document.querySelector(`#${prefix ? `${prefix}Teacher` : "teacher"}${id}`);

  return {
    lastName: get("LastName").value.trim(),
    firstName: get("FirstName").value.trim(),
    middleName: get("MiddleName").value.trim(),
    suffixName: get("SuffixName").value.trim(),
    schoolName: !["ES", "HS"].includes(get("OfficeType").value)
      ? get("OfficeType").value
      : get("SchoolName").value.trim(),
    department: get("Department").value.trim(),
    currentPosition: get("CurrentPosition").value,
    email: get("Email").value.trim(),
    dateOfBirth: get("DateOfBirth").value,
    dateHiredToledo: get("DateHiredToledo").value,
    dateHiredGovernment: get("DateHiredGovernment").value,
    gsisNumber: get("GsisNumber").value.trim(),
    philhealthNumber: get("PhilhealthNumber").value.trim(),
    tinNumber: get("TinNumber").value.trim(),
    pagibigNumber: get("PagibigNumber").value.trim(),
    sssNumber: get("SssNumber").value.trim(),
    civilStatus: get("CivilStatus").value,
    gender: get("Gender").value,
  };
}

function statMarkup(value, label) {
  return `<div class="stat-block"><strong>${value}</strong><span>${label}</span></div>`;
}

function getStatusForAssignment(currentStatus, teacherId) {
  if (teacherId) {
    return currentStatus === "Available" ? "Assigned" : currentStatus;
  }

  return currentStatus === "Assigned" ? "Available" : currentStatus;
}

function normalizeAssignedDate(currentAssignedDate, teacherId) {
  if (teacherId) {
    return currentAssignedDate || todayISO();
  }

  return "";
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function formatAssignedDate(assignedDate) {
  if (!assignedDate) {
    return "Not assigned yet";
  }

  return new Date(`${assignedDate}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(Number(amount) || 0);
}

function getInventoryTotalAmount(item) {
  return (Number(item.quantity) || 0) * (Number(item.amount) || 0);
}

function calculateTotalAmount(quantity, amount) {
  return (Number(quantity) || 0) * (Number(amount) || 0);
}

function updateCreateTotalAmount() {
  if (!itemTotalAmountInput) {
    return;
  }

  itemTotalAmountInput.value = calculateTotalAmount(itemQuantityInput?.value, itemAmountInput?.value).toFixed(2);
}

function updateEditTotalAmount() {
  if (!editItemTotalAmountInput) {
    return;
  }

  editItemTotalAmountInput.value = calculateTotalAmount(editItemQuantityInput?.value, editItemAmountInput?.value).toFixed(2);
}

function validateCreateUsabilityBreakdown() {
  return validateUsabilityBreakdown("");
}

function validateEditUsabilityBreakdown() {
  return validateUsabilityBreakdown("edit");
}

function validateUsabilityBreakdown(prefix, showAlert = false) {
  const quantityInput = prefix === "edit" ? editItemQuantityInput : itemQuantityInput;
  const usableInput = prefix === "edit" ? editItemUsableCountInput : itemUsableCountInput;
  const nonUsableInput = prefix === "edit" ? editItemNonUsableCountInput : itemNonUsableCountInput;

  if (!quantityInput || !usableInput || !nonUsableInput) {
    return true;
  }

  const quantity = Number(quantityInput.value) || 0;
  const usable = Number(usableInput.value) || 0;
  const nonUsable = Number(nonUsableInput.value) || 0;
  const isValid = usable + nonUsable === quantity;
  const message = "No. of Usable plus No. of Non-usable must equal Quantity.";

  usableInput.setCustomValidity(isValid ? "" : message);
  nonUsableInput.setCustomValidity(isValid ? "" : message);

  if (!isValid && showAlert) {
    window.alert(message);
  }

  return isValid;
}

function getBundleItems(value) {
  if (Array.isArray(value)) {
    return value;
  }

  try {
    const parsed = JSON.parse(value || "[]");
    if (Array.isArray(parsed)) {
      return parsed
        .map((item) => ({
          name: String(item.name || "").trim(),
          quantity: Math.max(1, Number(item.quantity) || 1),
          price: Math.max(0, Number(item.price) || 0),
        }))
        .filter((item) => item.name);
    }
  } catch {
    // Older bundle records used one item per line.
  }

  return String(value || "")
    .split("\n")
    .map((name) => ({ name: name.trim(), quantity: 1, price: 0 }))
    .filter((item) => item.name);
}

function getBundleItemsValue(prefix) {
  const typeSelect = prefix === "edit" ? editItemFormInput : itemFormInput;
  const lines = prefix === "edit" ? editItemBundleItemLines : itemBundleItemLines;

  if (typeSelect?.value !== "Bundle/Package" || !lines) {
    return "";
  }

  const items = [...lines.querySelectorAll(".bundle-item-line")].map((line) => ({
    name: line.querySelector('[data-bundle-field="name"]').value.trim(),
    quantity: Math.max(1, Number(line.querySelector('[data-bundle-field="quantity"]').value) || 1),
    price: Math.max(0, Number(line.querySelector('[data-bundle-field="price"]').value) || 0),
  }));

  return JSON.stringify(items);
}

function updateBundleItemsUI(prefix) {
  const typeSelect = prefix === "edit" ? editItemFormInput : itemFormInput;
  const wrap = prefix === "edit" ? editItemBundleItemsWrap : itemBundleItemsWrap;
  const lines = prefix === "edit" ? editItemBundleItemLines : itemBundleItemLines;

  if (!typeSelect || !wrap || !lines) {
    return;
  }

  const isBundle = typeSelect.value === "Bundle/Package";
  wrap.classList.toggle("hidden", !isBundle);

  if (!isBundle) {
    lines.innerHTML = "";
    return;
  }

  if (!lines.children.length) {
    addBundleItemLine(prefix);
  }
}

function addBundleItemLine(prefix, item = { name: "", quantity: 1, price: 0 }) {
  const lines = prefix === "edit" ? editItemBundleItemLines : itemBundleItemLines;
  if (!lines) {
    return;
  }

  const line = document.createElement("div");
  line.className = "bundle-item-line";
  line.innerHTML = `
    <label>
      <span>Item Name</span>
      <input type="text" data-bundle-field="name" value="${escapeHtmlAttribute(item.name || "")}" required>
    </label>
    <label>
      <span>Qty</span>
      <input type="number" data-bundle-field="quantity" min="1" value="${Math.max(1, Number(item.quantity) || 1)}" required>
    </label>
    <label>
      <span>Unit Price</span>
      <input type="number" data-bundle-field="price" min="0" step="0.01" value="${Math.max(0, Number(item.price) || 0)}" required>
    </label>
    <button class="ghost-btn" type="button" data-action="remove-bundle-item">Remove</button>
  `;
  lines.append(line);
}

function renderBundleItemLines(prefix, items) {
  const lines = prefix === "edit" ? editItemBundleItemLines : itemBundleItemLines;
  if (!lines) {
    return;
  }

  lines.innerHTML = "";
  items.forEach((item) => addBundleItemLine(prefix, item));
}

function handleBundleItemLineClick(event, prefix) {
  const removeButton = event.target.closest('[data-action="remove-bundle-item"]');
  if (!removeButton) {
    return;
  }

  const lines = prefix === "edit" ? editItemBundleItemLines : itemBundleItemLines;
  removeButton.closest(".bundle-item-line")?.remove();

  if (lines && !lines.children.length) {
    addBundleItemLine(prefix);
  }
}

function updateBookFieldsUI(prefix) {
  const categoryInput = prefix === "edit" ? editItemCategoryInput : itemCategoryInput;
  const subcategoryInput = prefix === "edit" ? editItemSubcategoryInput : itemSubcategoryInput;
  const titleInput = prefix === "edit" ? editItemBookTitleInput : itemBookTitleInput;
  const typeInput = prefix === "edit" ? editItemBookTypeInput : itemBookTypeInput;
  const gradeInput = prefix === "edit" ? editItemGradeLevelInput : itemGradeLevelInput;
  const subjectInput = prefix === "edit" ? editItemSubjectAreaInput : itemSubjectAreaInput;
  const authorInput = prefix === "edit" ? editItemBookAuthorInput : itemBookAuthorInput;
  const publisherInput = prefix === "edit" ? editItemBookPublisherInput : itemBookPublisherInput;
  const selectedSubcategory = subcategoryInput?.value || "";
  const isBooksCategory = categoryInput?.value === "55";
  const isStandardTextbook = isBooksCategory && selectedSubcategory.startsWith("Standard Textbooks");
  const isReferenceMaterial = isBooksCategory && selectedSubcategory.startsWith("Reference Manuals");

  [
    [titleInput, isStandardTextbook || isReferenceMaterial],
    [typeInput, isStandardTextbook],
    [gradeInput, isStandardTextbook],
    [subjectInput, isStandardTextbook],
    [authorInput, isStandardTextbook],
    [publisherInput, isStandardTextbook || isReferenceMaterial],
  ].forEach(([input, isVisible]) => {
    if (!input) {
      return;
    }

    input.closest("label")?.classList.toggle("hidden", !isVisible);
    input.required = Boolean(isVisible);

    if (!isVisible) {
      input.value = "";
    }
  });
}

function renderBookAutocomplete() {
  const fields = [
    ["bookTitleOptions", "title", [itemBookTitleInput, editItemBookTitleInput]],
    ["bookAuthorOptions", "authors", [itemBookAuthorInput, editItemBookAuthorInput]],
    ["bookPublisherOptions", "publisher", [itemBookPublisherInput, editItemBookPublisherInput]],
  ];

  fields.forEach(([listId, property, inputs]) => {
    let dataList = document.querySelector(`#${listId}`);

    if (!dataList) {
      dataList = document.createElement("datalist");
      dataList.id = listId;
      document.body.append(dataList);
    }

    const values = [...new Set(state.bookCatalog.map((book) => String(book[property] || "").trim()).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b));
    dataList.innerHTML = values.map((value) => `<option value="${escapeHtml(value)}"></option>`).join("");
    inputs.filter(Boolean).forEach((input) => input.setAttribute("list", listId));
  });

  renderSubjectAreaOptions();
}

function renderSubjectAreaOptions() {
  const fallbackSubjects = ["Araling Panlipunan", "Edukasyon Pantahanan at Pangkabuhayan", "English", "Filipino", "Good Manners and Right Conduct (GMRC)", "Health", "Language", "Makabansa", "Mathematics", "Musics and Arts", "Physical Education", "Reading and Literacy", "Science", "Technology and Livelihood Education", "Values Education"];
  const catalogSubjects = state.bookCatalog.map((book) => String(book.subjects || "").trim()).filter(Boolean);
  const subjects = [...new Set([...fallbackSubjects, ...catalogSubjects])].sort((a, b) => a.localeCompare(b));

  [itemSubjectAreaInput, editItemSubjectAreaInput].filter(Boolean).forEach((select) => {
    const currentValue = select.value;
    select.innerHTML = ['<option value="">Select subject area</option>', ...subjects.map((subject) => `<option value="${escapeHtmlAttribute(subject)}">${escapeHtml(subject)}</option>`)].join("");
    if (subjects.includes(currentValue)) select.value = currentValue;
  });
}

function applyBookCatalogMatch(prefix) {
  const titleInput = prefix === "edit" ? editItemBookTitleInput : itemBookTitleInput;
  const authorInput = prefix === "edit" ? editItemBookAuthorInput : itemBookAuthorInput;
  const publisherInput = prefix === "edit" ? editItemBookPublisherInput : itemBookPublisherInput;
  const selectedTitle = titleInput?.value.trim().toLowerCase();

  if (!selectedTitle) {
    return;
  }

  const matches = state.bookCatalog.filter((book) => book.title.trim().toLowerCase() === selectedTitle);
  const authorMatch = matches.find((book) => book.authors?.trim());
  const publisherMatch = matches.find((book) => book.publisher?.trim());

  if (authorInput && !authorInput.value.trim() && authorMatch) {
    authorInput.value = authorMatch.authors.trim();
  }

  if (publisherInput && !publisherInput.value.trim() && publisherMatch) {
    publisherInput.value = publisherMatch.publisher.trim();
  }
}

function updateEquipmentFieldsUI(prefix) {
  const categoryInput = prefix === "edit" ? editItemCategoryInput : itemCategoryInput;
  const inputs = prefix === "edit"
    ? [editItemBrandNameInput, editItemModelNumberInput, editItemSerialNumberInput]
    : [itemBrandNameInput, itemModelNumberInput, itemSerialNumberInput];
  const isEquipmentCategory = ["50", "51", "53", "54", "57", "59", "61", "69"].includes(categoryInput?.value);

  inputs.forEach((input) => {
    if (!input) {
      return;
    }

    input.closest("label")?.classList.toggle("hidden", !isEquipmentCategory);
    input.required = isEquipmentCategory;

    if (!isEquipmentCategory) {
      input.value = "";
    }
  });
}

function renderCategoryOptions() {
  const options = [
    '<option value="">Select category</option>',
    ...Object.entries(PROPERTY_CLASSIFICATIONS).map(([code, classification]) =>
      `<option value="${code}">${escapeHtml(classification.name)}</option>`),
  ].join("");

  [itemCategoryInput, editItemCategoryInput].filter(Boolean).forEach((input) => {
    input.innerHTML = options;
  });
}

function reorderAddInventoryFields() {
  const grid = inventoryForm?.querySelector(".input-grid");
  const orderedFieldIds = [
    "itemOfficeType", "itemLocationCode", "itemSchoolName", "itemSchoolCode", "itemName", "itemDescription", "itemYearAcquired", "itemDateReceived", "itemCategory", "itemSubcategory",
    "itemBookTitle", "itemBookType", "itemGradeLevel", "itemSubjectArea", "itemBookAuthor", "itemBookPublisher", "itemBrandName", "itemModelNumber", "itemSerialNumber",
    "itemCategoryCode", "itemSubcategoryCode", "itemUacsCode", "itemSeriesNumber", "itemTag",
    "itemForm", "itemBundleItemsWrap", "itemAmount", "itemAssetType", "itemFundClusterCode", "itemUnit",
    "itemAcquiredType", "itemAcquiredDetails", "itemReferenceNumber",
    "itemQuantity", "itemTotalAmount", "itemQuantityPerPropertyCard", "itemQuantityPerPhysicalCount",
    "itemUsableCount", "itemNonUsableCount", "itemIcsNumberSource", "itemIcsNumberDistribute",
    "itemTeacher", "itemAssignedDate", "itemLocation", "itemStatus", "itemAdjustmentsWrap", "itemNotes",
  ];

  if (!grid) {
    return;
  }

  orderedFieldIds.forEach((id) => {
    const element = document.querySelector(`#${id}`);
    const field = element?.matches("label, .bundle-items-editor, .adjustments-editor") ? element : element?.closest("label");
    if (field) {
      grid.append(field);
    }
  });
}

function toLegacyAcquiredType(acquisitionType) {
  if (acquisitionType === "Purchase") {
    return "Purchase";
  }

  if (acquisitionType === "Donation") {
    return "Donated";
  }

  return "Not Applicable";
}

function normalizeAcquisitionType(acquiredType) {
  return acquiredType === "Donated" ? "Donation" : acquiredType === "Purchase" ? "Purchase" : "Provision/Issuance";
}

function mapPropertyConditionToStatus(condition) {
  if (condition === "For Maintenance/Repair") {
    return "Maintenance";
  }

  if (condition === "Not Usable") {
    return "Retired";
  }

  return "Available";
}

function getPropertyConditionFromStatus(status) {
  if (status === "Maintenance") {
    return "For Maintenance/Repair";
  }

  if (status === "Retired") {
    return "Not Usable";
  }

  return "Working/Available";
}

function getSelectedCategoryName(prefix) {
  const categoryInput = prefix === "edit" ? editItemCategoryInput : itemCategoryInput;
  return PROPERTY_CLASSIFICATIONS[categoryInput?.value]?.name || "";
}

function getCategoryCodeForItem(item) {
  if (item.categoryCode && PROPERTY_CLASSIFICATIONS[item.categoryCode]) {
    return item.categoryCode;
  }

  return Object.entries(PROPERTY_CLASSIFICATIONS)
    .find(([, classification]) => classification.name === item.category)?.[0] || "";
}

function updateSubcategoryUI(prefix, selectedSubcategory = "") {
  const categoryInput = prefix === "edit" ? editItemCategoryInput : itemCategoryInput;
  const subcategoryInput = prefix === "edit" ? editItemSubcategoryInput : itemSubcategoryInput;
  const classification = PROPERTY_CLASSIFICATIONS[categoryInput?.value];

  if (!subcategoryInput) {
    return;
  }

  if (!classification) {
    subcategoryInput.innerHTML = '<option value="">No mapped sub-categories</option>';
    subcategoryInput.disabled = true;
    subcategoryInput.required = false;
    clearPropertyClassification(prefix);
    return;
  }

  subcategoryInput.innerHTML = [
    '<option value="">Select sub-category</option>',
    ...classification.subcategories.map((subcategory) =>
      `<option value="${escapeHtml(subcategory.name)}">${escapeHtml(subcategory.name)}</option>`),
  ].join("");
  subcategoryInput.disabled = false;
  subcategoryInput.required = true;

  if (classification.subcategories.some((subcategory) => subcategory.name === selectedSubcategory)) {
    subcategoryInput.value = selectedSubcategory;
  }

  applyPropertyClassification(prefix);
}

function applyPropertyClassification(prefix) {
  const idPrefix = prefix === "edit" ? "editItem" : "item";
  const categoryInput = prefix === "edit" ? editItemCategoryInput : itemCategoryInput;
  const subcategoryInput = prefix === "edit" ? editItemSubcategoryInput : itemSubcategoryInput;
  const categoryCodeInput = document.querySelector(`#${idPrefix}CategoryCode`);
  const subcategoryCodeInput = document.querySelector(`#${idPrefix}SubcategoryCode`);
  const uacsInput = document.querySelector(`#${idPrefix}UacsCode`);
  const classification = PROPERTY_CLASSIFICATIONS[categoryInput?.value];
  const subcategory = classification?.subcategories.find((entry) => entry.name === subcategoryInput?.value);

  const effectiveCategoryCode = subcategory?.categoryCode || categoryInput?.value || "";
  categoryCodeInput.value = effectiveCategoryCode;
  subcategoryCodeInput.value = subcategory?.code || "";

  updatePropertyNumber(prefix);

  if (!classification || !subcategory) {
    return;
  }

  uacsInput.value = subcategory.uacsCode;
}

function clearPropertyClassification(prefix) {
  const idPrefix = prefix === "edit" ? "editItem" : "item";
  document.querySelector(`#${idPrefix}CategoryCode`).value = "";
  document.querySelector(`#${idPrefix}SubcategoryCode`).value = "";
  updatePropertyNumber(prefix);
}

function updatePropertyNumber(prefix) {
  const idPrefix = prefix === "edit" ? "editItem" : "item";
  const categoryCode = document.querySelector(`#${idPrefix}CategoryCode`)?.value.trim() || "";
  const subcategoryCode = document.querySelector(`#${idPrefix}SubcategoryCode`)?.value.trim() || "";
  const officeType = (prefix === "edit" ? editItemOfficeTypeInput : itemOfficeTypeInput)?.value.trim() || "";
  const locationCode = (prefix === "edit" ? editItemLocationCodeInput : itemLocationCodeInput)?.value.trim() || "";
  const schoolCode = (prefix === "edit" ? editItemSchoolCodeInput : itemSchoolCodeInput)?.value.trim() || "";
  const series = document.querySelector(`#${idPrefix}SeriesNumber`)?.value.trim() || "";
  const yearAcquired = document.querySelector(`#${idPrefix}YearAcquired`)?.value.trim() || "";
  const propertyNumberInput = document.querySelector(`#${idPrefix}Tag`);
  if (!propertyNumberInput) {
    return;
  }

  const includeSchoolCode = ["ES", "HS"].includes(officeType) && Boolean(schoolCode);
  propertyNumberInput.value = [
    categoryCode,
    subcategoryCode,
    locationCode,
    ...(includeSchoolCode ? [schoolCode] : []),
    series,
    yearAcquired,
  ].filter(Boolean).join("-");
}

function extractSeriesNumberFromPropertyNumber(assetTag, { categoryCode, subcategoryCode, locationCode, schoolCode, yearAcquired }) {
  const segments = String(assetTag || "").split("-").map((part) => part.trim()).filter(Boolean);
  if (!segments.length) {
    return "";
  }

  const leadingCodes = [categoryCode, subcategoryCode, locationCode, schoolCode]
    .map((code) => String(code || "").trim())
    .filter(Boolean);

  let startIndex = 0;
  for (const code of leadingCodes) {
    if (segments[startIndex] === code) {
      startIndex += 1;
    } else {
      break;
    }
  }

  let endIndex = segments.length;
  const yearText = String(yearAcquired || "").trim();
  if (yearText && endIndex > startIndex && segments[endIndex - 1] === yearText) {
    endIndex -= 1;
  }

  return segments.slice(startIndex, endIndex).join("-");
}

function updateSchoolFieldVisibility() {
  const isAdmin = state.auth.role === "admin";

  [
    [document.querySelector("#itemSchoolNameWrap"), itemSchoolNameInput],
    [editItemSchoolNameInput?.closest("label"), editItemSchoolNameInput],
  ].forEach(([wrap, input]) => {
    if (!wrap || !input) {
      return;
    }

    wrap.classList.toggle("hidden", !isAdmin);
  });
}

function updateAcquiredDetailsUI(prefix) {
  const typeSelect = prefix === "edit" ? editItemAcquiredType : itemAcquiredType;
  const wrap = prefix === "edit" ? editItemAcquiredDetailsWrap : itemAcquiredDetailsWrap;
  const label = prefix === "edit" ? editItemAcquiredDetailsLabel : itemAcquiredDetailsLabel;
  const input = prefix === "edit" ? editItemAcquiredDetailsInput : itemAcquiredDetailsInput;

  if (!typeSelect || !wrap || !label || !input) {
    return;
  }

  const selected = typeSelect.value;

  if (selected === "Purchase") {
    wrap.hidden = false;
    label.textContent = "Store/Establishment Purchased";
    input.placeholder = "Enter store or establishment";
    input.required = true;
    return;
  }

  if (selected === "Donation") {
    wrap.hidden = false;
    label.textContent = "Donated By";
    input.placeholder = "Enter donor name";
    input.required = true;
    return;
  }

  wrap.hidden = true;
  input.value = "";
  input.required = false;
}

function getAcquiredDetailsValue(prefix) {
  const type = prefix === "edit" ? editItemAcquiredType?.value : itemAcquiredType?.value;
  const input = prefix === "edit" ? editItemAcquiredDetailsInput : itemAcquiredDetailsInput;

  if (!input || type === "Not Applicable") {
    return "";
  }

  return input.value.trim();
}

function getAcquiredDetailsText(type, details) {
  if (type === "Purchase") {
    return `Purchased from: ${details}`;
  }

  if (type === "Donation" || type === "Donated") {
    return `Donated by: ${details}`;
  }

  return details;
}

function getTeacherDisplayName(teacher) {
  if (teacher.name) {
    return teacher.name;
  }

  const suffix = teacher.suffixName ? ` ${teacher.suffixName}` : "";
  const middle = teacher.middleName ? ` ${teacher.middleName}` : "";

  return `${teacher.lastName || ""}, ${teacher.firstName || ""}${middle}${suffix}`.replace(/^,\s*/, "").trim();
}

function formatItemTypeLabel(type) {
  if (type === "PPE") {
    return "Property, Plant, and Equipment (PPE)";
  }

  if (type === "Semi-Expandable") {
    return "Semi-Expendable Property";
  }

  if (type === "Not Expandable") {
    return "Consumables/Non Property Items";
  }

  return type;
}

function formatStatusLabel(status) {
  if (status === "Retired") {
    return "For Repair / Not Working";
  }

  return status;
}

function initializePersonnelFormPage() {
  const page = document.querySelector("#personnelFormPage");
  if (!page) return;
  if (page.dataset.mode === "new") {
    updateTeacherOfficeTypeUI();
    return;
  }
  const teacherId = new URLSearchParams(window.location.search).get("id");
  const teacher = state.teachers.find((entry) => entry.id === teacherId);
  if (!teacher) {
    editTeacherForm.hidden = true;
    document.querySelector("#personnelFormMessage").textContent = "Personnel not found or outside your permitted office or school.";
    return;
  }
  const back = document.querySelector("#personnelFormBack");
  back.href = `personnel-profile.html?id=${encodeURIComponent(teacher.id)}`;
  back.textContent = "Back to Profile";
  editingTeacherId = teacher.id;
  document.querySelector("#editTeacherLastName").value = teacher.lastName || "";
  document.querySelector("#editTeacherFirstName").value = teacher.firstName || "";
  document.querySelector("#editTeacherMiddleName").value = teacher.middleName || "";
  document.querySelector("#editTeacherSuffixName").value = teacher.suffixName || "";
  document.querySelector("#editTeacherOfficeType").value = Object.prototype.hasOwnProperty.call(ELEMENTARY_SCHOOL_CODES, teacher.schoolName) ? "ES"
    : Object.prototype.hasOwnProperty.call(HIGH_SCHOOL_CODES, teacher.schoolName) ? "HS" : inferOfficeType(teacher.schoolName);
  updateTeacherOfficeTypeUI("edit");
  document.querySelector("#editTeacherSchoolName").value = teacher.schoolName || "";
  document.querySelector("#editTeacherDepartment").value = teacher.department || "";
  document.querySelector("#editTeacherCurrentPosition").value = teacher.currentPosition || "Principal I";
  document.querySelector("#editTeacherEmail").value = teacher.email || "";
  document.querySelector("#editTeacherDateOfBirth").value = teacher.dateOfBirth || "";
  document.querySelector("#editTeacherDateHiredToledo").value = teacher.dateHiredToledo || "";
  document.querySelector("#editTeacherDateHiredGovernment").value = teacher.dateHiredGovernment || "";
  document.querySelector("#editTeacherGsisNumber").value = teacher.gsisNumber || "";
  document.querySelector("#editTeacherPhilhealthNumber").value = teacher.philhealthNumber || "";
  document.querySelector("#editTeacherTinNumber").value = teacher.tinNumber || "";
  document.querySelector("#editTeacherPagibigNumber").value = teacher.pagibigNumber || "";
  document.querySelector("#editTeacherSssNumber").value = teacher.sssNumber || "";
  document.querySelector("#editTeacherCivilStatus").value = teacher.civilStatus || "Single";
  document.querySelector("#editTeacherGender").value = teacher.gender || "Female";
}

function openAddTeacherModal() {
  if (!state.auth.authenticated) {
    showAuthRequiredMessage();
    return;
  }

  if (!addTeacherModal || !teacherForm) {
    return;
  }

  teacherForm.reset();
  updateTeacherOfficeTypeUI();
  document.querySelector("#teacherCurrentPosition").value = "Principal I";
  document.querySelector("#teacherCivilStatus").value = "Single";
  document.querySelector("#teacherGender").value = "Female";
  addTeacherModal.classList.remove("hidden");
}

function closeAddTeacherModal() {
  if (!addTeacherModal || !teacherForm) {
    return;
  }

  teacherForm.reset();
  updateTeacherOfficeTypeUI();
  document.querySelector("#teacherCurrentPosition").value = "Principal I";
  document.querySelector("#teacherCivilStatus").value = "Single";
  document.querySelector("#teacherGender").value = "Female";
  addTeacherModal.classList.add("hidden");
}

function closeTeacherModal() {
  if (!editTeacherModal || !editTeacherForm) {
    return;
  }

  editingTeacherId = "";
  editTeacherForm.reset();
  editTeacherModal.classList.add("hidden");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtmlAttribute(value) {
  return escapeHtml(value).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function escapeCsvValue(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

function showAuthRequiredMessage() {
  window.alert("Please log in first to add, edit, or delete records.");
}

function handleAddTeacherModalBackdropClick(event) {
  if (event.target === addTeacherModal) {
    closeAddTeacherModal();
  }
}

async function refreshStockCardItemHistory() {
  const itemId = getSelectedStockCardItemId();

  if (!itemId) {
    stockCardMovements = [];
    return;
  }

  try {
    stockCardMovements = await apiFetch(`/api/inventory/${itemId}/movements`);
  } catch (error) {
    console.error(error);
    stockCardMovements = [];
  }
}

function renderStockCardItemPage() {
  if (!isStockCardItemPage || !stockCardItemTitle || !stockCardItemSummary || !stockMovementTableWrap) {
    return;
  }

  const itemId = getSelectedStockCardItemId();
  const item = state.inventory.find((entry) => entry.id === itemId && entry.assetType === "Not Expandable");

  if (!item) {
    stockCardItemTitle.textContent = "Consumable item not found";
    stockCardItemSummary.innerHTML = `<div class="empty-state">The requested consumable item could not be found.</div>`;
    stockMovementTableWrap.innerHTML = `<div class="empty-state">No stock movement history available.</div>`;
    return;
  }

  stockCardItemTitle.textContent = item.name;
  stockCardItemSummary.innerHTML = `
    <article class="teacher-card">
      <div>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="teacher-meta">
          ${escapeHtml(item.category)} • ${escapeHtml(item.description || "No description")}<br>
          Property Number: ${escapeHtml(item.assetTag)} • Remaining Quantity: ${item.quantity} ${escapeHtml(item.unitOfMeasurement || "unit")}<br>
          Price per Item: ${formatCurrency(item.amount)} • Location: ${escapeHtml(item.location || "-")}
        </p>
      </div>
      <div class="teacher-side">
        <span class="pill">${item.quantity} ${escapeHtml(item.unitOfMeasurement || "unit")} left</span>
      </div>
    </article>
  `;

  if (!stockCardMovements.length) {
    stockMovementTableWrap.innerHTML = `<div class="empty-state">No stock in or stock out history yet.</div>`;
    return;
  }

  stockMovementTableWrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Movement</th>
          <th>Quantity</th>
          <th>Personnel</th>
          <th>Remarks</th>
        </tr>
      </thead>
      <tbody>
        ${stockCardMovements
          .map((movement) => `
            <tr>
              <td>${escapeHtml(formatAssignedDate(movement.movementDate))}</td>
              <td>${escapeHtml(movement.movementType === "in" ? "Stock In" : "Stock Out")}</td>
              <td>${movement.quantity}</td>
              <td>${escapeHtml(movement.personnelName || "-")}</td>
              <td>${escapeHtml(movement.remarks || "-")}</td>
            </tr>
          `)
          .join("")}
      </tbody>
    </table>
  `;
}

function getSelectedStockCardItemId() {
  return new URLSearchParams(window.location.search).get("id") || "";
}

function handleStockInModalBackdropClick(event) {
  if (event.target === stockInModal) {
    closeStockInModal();
  }
}

function handleStockOutModalBackdropClick(event) {
  if (event.target === stockOutModal) {
    closeStockOutModal();
  }
}

let deletingTeacherId = null;
let deletingTeacherBusy = false;
const deleteTeacherModal = document.querySelector("#deleteTeacherModal");
const deleteTeacherForm = document.querySelector("#deleteTeacherForm");

function closeDeleteTeacherModal() {
  if (deletingTeacherBusy) return;
  deleteTeacherModal?.classList.add("hidden");
  deletingTeacherId = null;
}

function openDeleteTeacherModal(teacherId) {
  const teacher = state.teachers.find((entry) => entry.id === teacherId);
  if (!teacher || !deleteTeacherModal) return;
  deletingTeacherId = teacherId;
  const assignedCount = state.inventory.filter((item) => item.teacherId === teacherId).length;
  const candidates = state.teachers.filter((entry) => entry.id !== teacherId && entry.schoolName === teacher.schoolName);
  const select = document.querySelector("#replacementTeacherId");
  select.innerHTML = '<option value="">Select personnel</option>' + candidates.map((entry) =>
    `<option value="${escapeHtml(entry.id)}">${escapeHtml(getTeacherDisplayName(entry))}</option>`).join("");
  select.required = assignedCount > 0;
  document.querySelector("#replacementTeacherLabel").hidden = assignedCount === 0;
  document.querySelector("#deleteTeacherSummary").textContent = assignedCount
    ? `${getTeacherDisplayName(teacher)} has ${assignedCount} assigned inventory record(s). Choose personnel in the same office or school to receive all assigned items before this record is removed.`
    : `Remove ${getTeacherDisplayName(teacher)}? This personnel has no assigned items.`;
  document.querySelector("#deleteTeacherMessage").textContent = assignedCount && !candidates.length
    ? "Add another personnel in the same office or school before removing this record." : "";
  const button = document.querySelector("#confirmDeleteTeacherBtn");
  button.disabled = assignedCount > 0 && !candidates.length;
  button.textContent = assignedCount ? "Transfer Items and Remove Personnel" : "Remove Personnel";
  deleteTeacherModal.classList.remove("hidden");
  (assignedCount && candidates.length ? select : document.querySelector("#closeDeleteTeacherModalBtn")).focus();
}

document.querySelector("#closeDeleteTeacherModalBtn")?.addEventListener("click", closeDeleteTeacherModal);
deleteTeacherModal?.addEventListener("click", (event) => {
  if (event.target === deleteTeacherModal) closeDeleteTeacherModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDeleteTeacherModal();
});
deleteTeacherForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!deletingTeacherId || deletingTeacherBusy) return;
  const button = document.querySelector("#confirmDeleteTeacherBtn");
  deletingTeacherBusy = true;
  button.disabled = true;
  document.querySelector("#deleteTeacherMessage").textContent = "";
  try {
    await apiFetch(`/api/teachers/${encodeURIComponent(deletingTeacherId)}`, {
      method: "DELETE",
      body: JSON.stringify({ replacementTeacherId: document.querySelector("#replacementTeacherId").value || null }),
    });
    deletingTeacherBusy = false;
    const removedTeacherId = deletingTeacherId;
    closeDeleteTeacherModal();
    state.teachers = state.teachers.filter((teacher) => teacher.id !== removedTeacherId);
    renderTeachers();
    try { await refreshData(); }
    catch (error) { window.alert("Personnel removed successfully. Reload the page to refresh the item assignments."); }
  } catch (error) {
    document.querySelector("#deleteTeacherMessage").textContent = error.message || "Unable to remove personnel. Please try again.";
  } finally {
    deletingTeacherBusy = false;
    button.disabled = false;
  }
});

const profileTeacherId = new URLSearchParams(window.location.search).get("id");
let profileTransferBusy = false;
const personnelProfilePage = document.querySelector("#personnelProfilePage");

function renderPersonnelProfile() {
  if (!personnelProfilePage) return;
  const teacher = state.teachers.find((entry) => entry.id === profileTeacherId);
  if (!teacher) {
    document.querySelector("#personnelProfileTitle").textContent = "Personnel Not Found";
    document.querySelector("#personnelProfileMessage").textContent = profileTeacherId
      ? "This personnel was removed or is outside your permitted office or school."
      : "Select a personnel from the Personnel listing to view their profile.";
    document.querySelector("#personnelProfileDetails").innerHTML = "";
    document.querySelector("#personnelAssignedItems").innerHTML = "";
    return;
  }
  const message = document.querySelector("#personnelProfileMessage");
  if (message.textContent === "Loading personnel profile…") message.textContent = "";
  document.title = `${getTeacherDisplayName(teacher)} | Personnel Profile | SAiMS`;
  const editLink = document.querySelector("#editPersonnelProfileLink");
  editLink.href = `personnel-edit.html?id=${encodeURIComponent(teacher.id)}`;
  editLink.classList.toggle("hidden", !state.auth.authenticated);
  document.querySelector("#personnelProfileTitle").textContent = getTeacherDisplayName(teacher);
  document.querySelector("#personnelProfileAvatar").textContent = [teacher.firstName, teacher.lastName].filter(Boolean).map((part) => part.trim().charAt(0)).join("").toUpperCase() || "P";
  document.querySelector("#personnelProfileRole").textContent = [teacher.currentPosition, teacher.department].filter(Boolean).join(" · ") || "Personnel";
  document.querySelector("#personnelProfileOffice").textContent = teacher.schoolName || "No office or school recorded";
  const details = [
    ["Office / School", teacher.schoolName], ["Department", teacher.department],
    ["Position", teacher.currentPosition], ["Email", teacher.email],
    ["Gender", teacher.gender], ["Civil Status", teacher.civilStatus],
    ["Date Hired in Toledo", teacher.dateHiredToledo], ["Date Hired in Government", teacher.dateHiredGovernment],
  ];
  document.querySelector("#personnelProfileDetails").innerHTML = details.map(([label, value]) =>
    `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value || "—")}</dd></div>`).join("");
  const items = state.inventory.filter((item) => item.teacherId === teacher.id);
  const candidates = state.teachers.filter((entry) => entry.id !== teacher.id && entry.schoolName === teacher.schoolName);
  document.querySelector("#profileAssignedCount").textContent = items.length.toLocaleString();
  document.querySelector("#profileTotalQuantity").textContent = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0).toLocaleString();
  document.querySelector("#profileCategoryCount").textContent = new Set(items.map((item) => item.category).filter(Boolean)).size.toLocaleString();
  document.querySelector("#personnelAssignedHeading").textContent = `Assigned items (${items.length})`;
  const wrap = document.querySelector("#personnelAssignedItems");
  if (!items.length) {
    wrap.innerHTML = '<div class="profile-empty"><span aria-hidden="true">□</span><h3>No assigned items yet</h3><p>Items assigned to this personnel will appear here.</p></div>';
    filterPersonnelProfileItems();
    return;
  }
  const options = candidates.map((entry) => `<option value="${escapeHtml(entry.id)}">${escapeHtml(getTeacherDisplayName(entry))}</option>`).join("");
  wrap.innerHTML = `<table class="profile-items-table"><thead><tr><th scope="col">Item / Property no.</th><th scope="col">Quantity</th><th scope="col">Status</th><th scope="col">Assigned</th><th scope="col">Transfer</th></tr></thead><tbody>${items.map((item, index) =>
    `<tr data-profile-item-search="${escapeHtmlAttribute([item.name, item.assetTag, item.status].filter(Boolean).join(" ").toLowerCase())}"><td><a class="profile-item-name" href="inventory-item.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name || "—")}</a><span class="profile-property-number">${escapeHtml(item.assetTag || "No property number")}</span></td><td class="profile-quantity">${escapeHtml(String(item.quantity ?? 0))}<small>${escapeHtml(item.unitOfMeasurement || "units")}</small></td><td><span class="profile-status">${escapeHtml(item.status || "—")}</span></td><td class="profile-date">${escapeHtml(item.assignedDate || "—")}</td><td>${!state.auth.authenticated
      ? '<span class="notes">Log in to transfer items.</span>'
      : !candidates.length ? '<span class="notes">Add another personnel in the same office or school to transfer.</span>'
      : `<form data-transfer-item="${escapeHtml(item.id)}" class="profile-transfer-form"><label for="profileRecipient${index}" class="profile-transfer-label">Transfer to</label><select id="profileRecipient${index}" name="replacementTeacherId" required><option value="">Select personnel</option>${options}</select><button class="ghost-btn" type="submit">Transfer Item</button></form>`}</td></tr>`
  ).join("")}</tbody></table>`;
  filterPersonnelProfileItems();
}

document.querySelector("#personnelAssignedItems")?.addEventListener("submit", async (event) => {
  const form = event.target.closest("[data-transfer-item]");
  if (!form) return;
  event.preventDefault();
  if (profileTransferBusy || !state.auth.authenticated) return;
  const recipientId = form.elements.replacementTeacherId.value;
  const recipient = state.teachers.find((entry) => entry.id === recipientId);
  const item = state.inventory.find((entry) => entry.id === form.dataset.transferItem);
  if (!recipient || !item) return;
  if (!window.confirm(`Transfer ${item.name} (${item.assetTag || "no property number"}) to ${getTeacherDisplayName(recipient)}? This transfers the entire inventory record.`)) return;
  profileTransferBusy = true;
  personnelProfilePage.querySelectorAll("button, select").forEach((field) => { field.disabled = true; });
  const message = document.querySelector("#personnelProfileMessage");
  message.textContent = "Transferring item…";
  try {
    await apiFetch(`/api/inventory/${encodeURIComponent(item.id)}/transfer`, {
      method: "POST",
      body: JSON.stringify({ sourceTeacherId: profileTeacherId, replacementTeacherId: recipientId }),
    });
    // Reflect the saved transfer even if refreshing unrelated data fails.
    item.teacherId = recipientId;
    renderPersonnelProfile();
    message.textContent = `Item transferred to ${getTeacherDisplayName(recipient)}.`;
    try { await refreshData(); renderPersonnelProfile(); }
    catch (error) { message.textContent += " Reload the page to refresh all records."; }
  } catch (error) {
    message.textContent = error.message || "Unable to transfer item.";
  } finally {
    profileTransferBusy = false;
    personnelProfilePage.querySelectorAll("button, select").forEach((field) => { field.disabled = false; });
  }
});

document.querySelector("#editTeacherOfficeType")?.addEventListener("change", () => updateTeacherOfficeTypeUI("edit"));

function filterPersonnelProfileItems() {
  const input = document.querySelector("#profileItemSearch");
  if (!input) return;
  const query = input.value.trim().toLowerCase();
  const rows = [...document.querySelectorAll("[data-profile-item-search]")];
  let visible = 0;
  rows.forEach((row) => {
    const matches = !query || row.dataset.profileItemSearch.includes(query);
    row.hidden = !matches;
    if (matches) visible++;
  });
  document.querySelector("#profileSearchCount").textContent = query ? `${visible} of ${rows.length} records` : `${rows.length} records`;
  document.querySelector("#profileNoSearchResults").hidden = !rows.length || visible > 0;
}

document.querySelector("#profileItemSearch")?.addEventListener("input", filterPersonnelProfileItems);

let activeCoaReportType = "";

const COA_FORM_META = {
  iirup: {
    appendix: "Appendix 74",
    title: "INVENTORY AND INSPECTION REPORT OF UNSERVICEABLE PROPERTY",
    subtitle: "(Unserviceable Property, Plant and Equipment / Semi-Expendable Property)",
    kicker: "Unserviceable Property • Appendix 74",
  },
  rpcppe: {
    appendix: "Appendix 73",
    title: "REPORT ON THE PHYSICAL COUNT OF PROPERTY, PLANT AND EQUIPMENT",
    subtitle: "(Type of Property, Plant and Equipment)",
    kicker: "PPE • Appendix 73",
  },
  rpci: {
    appendix: "Appendix 66",
    title: "REPORT ON THE PHYSICAL COUNT OF INVENTORIES",
    subtitle: "(Type of Inventory Item)",
    kicker: "Inventories • Appendix 66",
  },
  rpcsp: {
    appendix: "Annex A.8",
    title: "REPORT ON THE PHYSICAL COUNT OF SEMI-EXPENDABLE PROPERTY",
    subtitle: "(Type of Semi-Expendable Property)",
    kicker: "Semi-Expendable • Annex A.8",
  },
};

function renderReportsPage() {
  const reportSchoolFilter = document.querySelector("#reportSchoolFilter");
  const reportAccountableOfficer = document.querySelector("#reportAccountableOfficer");
  const reportAsAtDate = document.querySelector("#reportAsAtDate");
  if (!reportSchoolFilter || !reportAccountableOfficer) return;

  if (reportAsAtDate && !reportAsAtDate.value) {
    reportAsAtDate.value = todayISO();
  }

  const currentSchool = reportSchoolFilter.value;
  const schoolNames = getSchoolNames();
  reportSchoolFilter.innerHTML = [
    ...(hasAssignedScope() && schoolNames.length === 1 ? [] : ['<option value="All">All Offices / Schools</option>']),
    ...schoolNames.map((name) => `<option value="${escapeHtmlAttribute(name)}">${escapeHtml(name)}</option>`),
  ].join("");
  if (hasAssignedScope() && schoolNames.length === 1) {
    reportSchoolFilter.value = schoolNames[0];
    reportSchoolFilter.disabled = true;
  } else if (currentSchool && [...reportSchoolFilter.options].some((opt) => opt.value === currentSchool)) {
    reportSchoolFilter.value = currentSchool;
  }

  const currentOfficer = reportAccountableOfficer.value;
  const filteredOfficers = state.teachers.filter((teacher) => {
    const selectedSchool = reportSchoolFilter.value;
    return !selectedSchool || selectedSchool === "All" || teacher.schoolName === selectedSchool;
  });
  reportAccountableOfficer.innerHTML = [
    '<option value="">Select accountable officer (optional)</option>',
    ...filteredOfficers.map((teacher) => `<option value="${escapeHtmlAttribute(teacher.id)}">${escapeHtml(getTeacherDisplayName(teacher))}</option>`),
  ].join("");
  if (currentOfficer && filteredOfficers.some((teacher) => teacher.id === currentOfficer)) {
    reportAccountableOfficer.value = currentOfficer;
  }

  if (activeCoaReportType) {
    renderCoaReportForm(activeCoaReportType, false);
  }
}

function getCoaReportItems(reportType) {
  const selectedSchool = document.querySelector("#reportSchoolFilter")?.value || "All";
  const fundClusterFilter = (document.querySelector("#reportFundCluster")?.value || "").trim().toLowerCase();

  return state.inventory.filter((item) => {
    const schoolMatch = selectedSchool === "All" || item.schoolName === selectedSchool;
    const fundMatch = !fundClusterFilter || String(item.fundClusterCode || "").toLowerCase().includes(fundClusterFilter);
    if (!schoolMatch || !fundMatch) return false;

    if (reportType === "iirup") return Number(item.nonUsableCount) > 0;
    if (reportType === "rpcppe") return item.assetType === "PPE";
    if (reportType === "rpci") return item.assetType === "Not Expandable";
    if (reportType === "rpcsp") return item.assetType === "Semi-Expandable";
    return false;
  });
}

function formatCoaDate(isoDate) {
  if (!isoDate) return "________________________";
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatCoaNumber(value) {
  return new Intl.NumberFormat("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);
}

function renderCoaReportForm(reportType, shouldScroll = true) {
  const previewSection = document.querySelector("#coaReportPreviewSection");
  const sheet = document.querySelector("#coaReportSheet");
  const meta = COA_FORM_META[reportType];
  if (!previewSection || !sheet || !meta) return;

  const items = getCoaReportItems(reportType);
  if (!items.length && shouldScroll) {
    window.alert("There are no matching items for this COA report with the selected filters.");
    return;
  }

  activeCoaReportType = reportType;
  document.querySelector("#coaPreviewKicker").textContent = meta.kicker;
  document.querySelector("#coaPreviewTitle").textContent = meta.title;

  const selectedSchool = document.querySelector("#reportSchoolFilter")?.value || "All";
  const entityName = selectedSchool === "All" ? "Department of Education - Division of Toledo City" : selectedSchool;
  const asAtDate = formatCoaDate(document.querySelector("#reportAsAtDate")?.value || todayISO());
  const fundClusterInput = (document.querySelector("#reportFundCluster")?.value || "").trim();
  const detectedFundClusters = [...new Set(items.map((item) => item.fundClusterCode).filter(Boolean))];
  const fundCluster = fundClusterInput || detectedFundClusters.join(", ") || "____________";

  const officerId = document.querySelector("#reportAccountableOfficer")?.value || "";
  const officer = state.teachers.find((entry) => entry.id === officerId);
  const officerName = officer ? getTeacherDisplayName(officer) : "(Name of Accountable Officer)";
  const officerDesignation = officer?.currentPosition || "(Official Designation)";
  const assumptionDate = formatCoaDate(document.querySelector("#reportAssumptionDate")?.value || officer?.dateHiredToledo || "");

  const certifiedBy = (document.querySelector("#reportCertifiedBy")?.value || "").trim();
  const approvedBy = (document.querySelector("#reportApprovedBy")?.value || "").trim();
  const verifiedBy = (document.querySelector("#reportVerifiedBy")?.value || "").trim();

  if (reportType === "iirup") {
    let totalCostSum = 0;
    const rowsHtml = items.length
      ? items.map((item) => {
          const qty = Number(item.nonUsableCount) || 0;
          const unitCost = Number(item.amount) || 0;
          const totalCost = qty * unitCost;
          totalCostSum += totalCost;
          const particulars = [item.name, item.description, item.brandName, item.modelNumber].filter(Boolean).join(" — ");
          const remarks = [formatStatusLabel(item.status), item.location, item.notes].filter(Boolean).join(" • ");
          return `<tr>
            <td class="coa-center">${escapeHtml(item.dateReceived || item.yearAcquired || "—")}</td>
            <td>${escapeHtml(particulars || "—")}</td>
            <td class="coa-center">${escapeHtml(item.assetTag || "—")}</td>
            <td class="coa-center">${qty}</td>
            <td class="coa-num">${formatCoaNumber(unitCost)}</td>
            <td class="coa-num">${formatCoaNumber(totalCost)}</td>
            <td class="coa-num">—</td>
            <td class="coa-num">—</td>
            <td class="coa-num">${formatCoaNumber(totalCost)}</td>
            <td>${escapeHtml(remarks || "Unserviceable")}</td>
            <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
          </tr>`;
        }).join("")
      : `<tr><td colspan="18" class="coa-center">No unserviceable items found for the selected filters.</td></tr>`;

    sheet.innerHTML = `
      <div class="coa-appendix-label">${escapeHtml(meta.appendix)}</div>
      <div class="coa-form-header">
        <h3>${escapeHtml(meta.title)}</h3>
        <p class="coa-form-as-at">As at ${escapeHtml(asAtDate)}</p>
      </div>
      <div class="coa-meta-row">
        <span><strong>Entity Name:</strong> <span class="coa-underline">${escapeHtml(entityName)}</span></span>
        <span><strong>Fund Cluster:</strong> <span class="coa-underline">${escapeHtml(fundCluster)}</span></span>
      </div>
      <p class="coa-meta-line">
        <span class="coa-underline">${escapeHtml(officerName)}</span>,
        <span class="coa-underline">${escapeHtml(officerDesignation)}</span>,
        <span class="coa-underline">${escapeHtml(entityName)}</span>
      </p>
      <table class="coa-table">
        <thead>
          <tr>
            <th colspan="10">INVENTORY</th>
            <th colspan="8">INSPECTION and DISPOSAL</th>
          </tr>
          <tr>
            <th rowspan="2">Date Acquired</th>
            <th rowspan="2">Particulars / Articles</th>
            <th rowspan="2">Property No.</th>
            <th rowspan="2">Qty</th>
            <th rowspan="2">Unit Cost</th>
            <th rowspan="2">Total Cost</th>
            <th rowspan="2">Accumulated Depreciation</th>
            <th rowspan="2">Accumulated Impairment Losses</th>
            <th rowspan="2">Carrying Amount</th>
            <th rowspan="2">Remarks</th>
            <th colspan="5">DISPOSAL</th>
            <th rowspan="2">Appraised Value</th>
            <th colspan="2">RECORD OF SALES</th>
          </tr>
          <tr>
            <th>Sale</th>
            <th>Transfer</th>
            <th>Destruction</th>
            <th>Others</th>
            <th>Total</th>
            <th>OR No.</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="coa-total-row">
            <td colspan="5" class="coa-num">TOTAL</td>
            <td class="coa-num">₱${formatCoaNumber(totalCostSum)}</td>
            <td class="coa-num">—</td>
            <td class="coa-num">—</td>
            <td class="coa-num">₱${formatCoaNumber(totalCostSum)}</td>
            <td colspan="9"></td>
          </tr>
        </tbody>
      </table>
      <div class="coa-signatories coa-signatories-iirup">
        <div class="coa-signatory-box">
          <p class="coa-signatory-cert">I HEREBY request inspection and disposition, pursuant to Section 79 of PD 1445, of the property enumerated above.</p>
          <p class="coa-signatory-label">Requested by:</p>
          <div class="coa-signature-line">
            <div class="coa-signature-name">${escapeHtml(officer ? officerName : "")}</div>
            <div class="coa-signature-role">Signature over Printed Name of Accountable Officer</div>
          </div>
          <p class="coa-signatory-label">Approved by:</p>
          <div class="coa-signature-line">
            <div class="coa-signature-name">${escapeHtml(approvedBy)}</div>
            <div class="coa-signature-role">Signature over Printed Name of Authorized Official</div>
          </div>
        </div>
        <div class="coa-signatory-box">
          <p class="coa-signatory-cert">I CERTIFY that I have inspected each and every article enumerated in this report, and that the disposition made thereof was, in my judgment, the best for the public interest.</p>
          <p class="coa-signatory-label">Inspected by:</p>
          <div class="coa-signature-line">
            <div class="coa-signature-name">${escapeHtml(certifiedBy)}</div>
            <div class="coa-signature-role">Signature over Printed Name of Inspection Officer</div>
          </div>
          <p class="coa-signatory-label">Witness to Disposition:</p>
          <div class="coa-signature-line">
            <div class="coa-signature-name">${escapeHtml(verifiedBy)}</div>
            <div class="coa-signature-role">Signature over Printed Name of Witness / COA Representative</div>
          </div>
        </div>
      </div>
    `;
  } else {
    const isRpcppe = reportType === "rpcppe";
    const numberHeader = isRpcppe ? "PROPERTY NUMBER" : reportType === "rpci" ? "Stock Number" : "Semi-expendable Property No.";
    const cardHeader = isRpcppe ? "QUANTITY per PROPERTY CARD" : "Balance Per Card (Quantity)";
    const countHeader = isRpcppe ? "QUANTITY per PHYSICAL COUNT" : "On Hand Per Count (Quantity)";

    let totalValueSum = 0;
    let totalCardQty = 0;
    let totalCountQty = 0;
    let totalDiffQty = 0;
    let totalDiffVal = 0;

    const rowsHtml = items.length
      ? items.map((item) => {
          const unitValue = Number(item.amount) || 0;
          const cardQty = Number(item.quantityPerPropertyCard) || 0;
          const countQty = Number(item.quantityPerPhysicalCount ?? item.quantity) || 0;
          const diffQty = countQty - cardQty;
          const diffVal = diffQty * unitValue;
          totalValueSum += countQty * unitValue;
          totalCardQty += cardQty;
          totalCountQty += countQty;
          totalDiffQty += diffQty;
          totalDiffVal += diffVal;

          const desc = [item.description, item.brandName, item.modelNumber, item.serialNumber, item.bookTitle].filter(Boolean).join(" • ");
          const remarks = [formatStatusLabel(item.status), item.location, item.notes].filter(Boolean).join(" — ");
          return `<tr>
            <td><strong>${escapeHtml(item.name || "—")}</strong>${item.category ? `<br><small>${escapeHtml(item.category)}</small>` : ""}</td>
            <td>${escapeHtml(desc || "—")}</td>
            <td class="coa-center">${escapeHtml(item.assetTag || "—")}</td>
            <td class="coa-center">${escapeHtml(item.unitOfMeasurement || "unit")}</td>
            <td class="coa-num">${formatCoaNumber(unitValue)}</td>
            <td class="coa-center">${cardQty}</td>
            <td class="coa-center">${countQty}</td>
            <td class="coa-center">${diffQty}</td>
            <td class="coa-num">${formatCoaNumber(diffVal)}</td>
            <td>${escapeHtml(remarks || "—")}</td>
          </tr>`;
        }).join("")
      : `<tr><td colspan="10" class="coa-center">No matching items found for the selected filters.</td></tr>`;

    sheet.innerHTML = `
      <div class="coa-appendix-label">${escapeHtml(meta.appendix)}</div>
      <div class="coa-form-header">
        <h3>${escapeHtml(meta.title)}</h3>
        <p class="coa-form-subtitle">${escapeHtml(meta.subtitle)}</p>
        <p class="coa-form-as-at">As at ${escapeHtml(asAtDate)}</p>
      </div>
      <div class="coa-meta-row">
        <span><strong>Fund Cluster:</strong> <span class="coa-underline">${escapeHtml(fundCluster)}</span></span>
        <span><strong>Entity Name:</strong> <span class="coa-underline">${escapeHtml(entityName)}</span></span>
      </div>
      <p class="coa-meta-line">
        For which <span class="coa-underline">${escapeHtml(officerName)}</span>,
        <span class="coa-underline">${escapeHtml(officerDesignation)}</span>,
        <span class="coa-underline">${escapeHtml(entityName)}</span> is accountable, having assumed such accountability on
        <span class="coa-underline">${escapeHtml(assumptionDate)}</span>.
      </p>
      <table class="coa-table">
        <thead>
          <tr>
            <th rowspan="2">${isRpcppe ? "ARTICLE" : "Article"}</th>
            <th rowspan="2">${isRpcppe ? "DESCRIPTION" : "Description"}</th>
            <th rowspan="2">${numberHeader}</th>
            <th rowspan="2">${isRpcppe ? "UNIT OF MEASURE" : "Unit of Measure"}</th>
            <th rowspan="2">${isRpcppe ? "UNIT VALUE" : "Unit Value"}</th>
            <th rowspan="2">${cardHeader}</th>
            <th rowspan="2">${countHeader}</th>
            <th colspan="2">${isRpcppe ? "SHORTAGE/OVERAGE" : "Shortage/Overage"}</th>
            <th rowspan="2">${isRpcppe ? "REMARKS" : "Remarks"}</th>
          </tr>
          <tr>
            <th>Quantity</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="coa-total-row">
            <td colspan="4" class="coa-num">TOTAL (Physical Count Value)</td>
            <td class="coa-num">₱${formatCoaNumber(totalValueSum)}</td>
            <td class="coa-center">${totalCardQty}</td>
            <td class="coa-center">${totalCountQty}</td>
            <td class="coa-center">${totalDiffQty}</td>
            <td class="coa-num">₱${formatCoaNumber(totalDiffVal)}</td>
            <td>${items.length} item(s)</td>
          </tr>
        </tbody>
      </table>
      <div class="coa-signatories">
        <div class="coa-signatory-box">
          <p class="coa-signatory-label">Certified Correct by:</p>
          <div class="coa-signature-line">
            <div class="coa-signature-name">${escapeHtml(certifiedBy)}</div>
            <div class="coa-signature-role">Signature over Printed Name of Inventory Committee Chair and Members</div>
          </div>
        </div>
        <div class="coa-signatory-box">
          <p class="coa-signatory-label">Approved by:</p>
          <div class="coa-signature-line">
            <div class="coa-signature-name">${escapeHtml(approvedBy)}</div>
            <div class="coa-signature-role">Signature over Printed Name of Head of Agency/Entity or Authorized Representative</div>
          </div>
        </div>
        <div class="coa-signatory-box">
          <p class="coa-signatory-label">Verified by:</p>
          <div class="coa-signature-line">
            <div class="coa-signature-name">${escapeHtml(verifiedBy)}</div>
            <div class="coa-signature-role">Signature over Printed Name of COA Representative</div>
          </div>
        </div>
      </div>
    `;
  }

  previewSection.classList.remove("hidden");
  if (shouldScroll) {
    previewSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

document.querySelector("#generateIirupFormBtn")?.addEventListener("click", () => renderCoaReportForm("iirup"));
document.querySelector("#generatePpeFormBtn")?.addEventListener("click", () => renderCoaReportForm("rpcppe"));
document.querySelector("#generateInventoryFormBtn")?.addEventListener("click", () => renderCoaReportForm("rpci"));
document.querySelector("#generateSemiExpendableFormBtn")?.addEventListener("click", () => renderCoaReportForm("rpcsp"));

document.querySelector("#printCoaReportBtn")?.addEventListener("click", () => window.print());
document.querySelector("#closeCoaPreviewBtn")?.addEventListener("click", () => {
  activeCoaReportType = "";
  document.querySelector("#coaReportPreviewSection")?.classList.add("hidden");
});
document.querySelector("#exportActiveCoaCsvBtn")?.addEventListener("click", () => {
  if (activeCoaReportType === "iirup") downloadIirupReportCsv();
  else if (activeCoaReportType === "rpcppe") downloadPpeReportCsv();
  else if (activeCoaReportType === "rpci") downloadInventoryReportCsv();
  else if (activeCoaReportType === "rpcsp") downloadSemiExpendableReportCsv();
});

[
  "#reportSchoolFilter",
  "#reportAsAtDate",
  "#reportFundCluster",
  "#reportAccountableOfficer",
  "#reportCertifiedBy",
  "#reportApprovedBy",
  "#reportVerifiedBy",
  "#reportAssumptionDate",
].forEach((selector) => {
  const el = document.querySelector(selector);
  if (!el) return;
  const eventName = el.tagName === "SELECT" || el.type === "date" ? "change" : "input";
  el.addEventListener(eventName, () => {
    if (selector === "#reportSchoolFilter") renderReportsPage();
    else if (activeCoaReportType) renderCoaReportForm(activeCoaReportType, false);
  });
});

const ADJUSTMENT_TYPES = ["losses", "disposed", "calamity", "sales"];

function getAdjustmentContainer(prefix) {
  return document.querySelector(prefix === "edit" ? "#editItemAdjustmentsWrap" : "#itemAdjustmentsWrap");
}

function parseAdjustmentEntries(value) {
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value || "[]");
    if (Array.isArray(parsed)) {
      return parsed
        .map((entry) => ({
          quantity: Math.max(1, Number(entry.quantity) || 1),
          date: String(entry.date || "").trim(),
          calamityType: String(entry.calamityType || "").trim(),
          typhoonName: String(entry.typhoonName || "").trim(),
        }))
        .filter((entry) => entry.quantity > 0 || entry.date);
    }
  } catch {
    // Ignore invalid JSON.
  }
  return [];
}

function updateAdjustmentBadge(prefix, type) {
  const container = getAdjustmentContainer(prefix);
  if (!container) return;
  const lines = container.querySelector(`[data-adj-lines="${type}"]`);
  const badge = container.querySelector(`[data-adj-badge="${type}"]`);
  if (!lines || !badge) return;
  const totalQty = [...lines.querySelectorAll(".adjustment-line")].reduce((sum, line) => {
    return sum + (Number(line.querySelector('[data-adj-field="quantity"]')?.value) || 0);
  }, 0);
  badge.textContent = String(totalQty);
}

function updateCalamityRowUI(line) {
  const typeSelect = line?.querySelector('[data-adj-field="calamityType"]');
  const typhoonWrap = line?.querySelector(".calamity-typhoon-wrap");
  const typhoonInput = line?.querySelector('[data-adj-field="typhoonName"]');
  if (!typeSelect || !typhoonWrap || !typhoonInput) return;

  const isTyphoon = typeSelect.value === "Typhoon";
  typhoonWrap.classList.toggle("hidden", !isTyphoon);
  typhoonInput.required = isTyphoon;
  if (!isTyphoon) {
    typhoonInput.value = "";
  }
}

function addAdjustmentLine(prefix, type, entry = { quantity: 1, date: todayISO(), calamityType: "", typhoonName: "" }) {
  const container = getAdjustmentContainer(prefix);
  const lines = container?.querySelector(`[data-adj-lines="${type}"]`);
  if (!lines) return;

  const isCalamity = type === "calamity";
  const calamityType = String(entry.calamityType || "");
  const isTyphoon = calamityType === "Typhoon";
  const line = document.createElement("div");
  line.className = isCalamity ? "adjustment-line adjustment-line-calamity" : "adjustment-line";
  line.innerHTML = `
    <label>
      <span>Quantity</span>
      <input type="number" data-adj-field="quantity" min="1" value="${Math.max(1, Number(entry.quantity) || 1)}" required>
    </label>
    <label>
      <span>Date</span>
      <input type="date" data-adj-field="date" value="${escapeHtmlAttribute(entry.date || todayISO())}" required>
    </label>
    ${isCalamity ? `
    <label>
      <span>Type of Calamity</span>
      <select data-adj-field="calamityType" required>
        <option value="">Select calamity type</option>
        <option value="Fire"${calamityType === "Fire" ? " selected" : ""}>Fire</option>
        <option value="Typhoon"${calamityType === "Typhoon" ? " selected" : ""}>Typhoon</option>
        <option value="Landslide"${calamityType === "Landslide" ? " selected" : ""}>Landslide</option>
        <option value="Earthquake"${calamityType === "Earthquake" ? " selected" : ""}>Earthquake</option>
      </select>
    </label>
    <label class="calamity-typhoon-wrap${isTyphoon ? "" : " hidden"}">
      <span>Name of Typhoon</span>
      <input type="text" data-adj-field="typhoonName" placeholder="Enter typhoon name" value="${escapeHtmlAttribute(entry.typhoonName || "")}"${isTyphoon ? " required" : ""}>
    </label>
    ` : ""}
    <button type="button" class="ghost-btn" data-action="remove-adjustment-entry" data-adj-type="${escapeHtmlAttribute(type)}" data-adj-prefix="${escapeHtmlAttribute(prefix)}">Remove</button>
  `;
  lines.append(line);
  if (isCalamity) {
    updateCalamityRowUI(line);
  }
  updateAdjustmentBadge(prefix, type);
}

function toggleAdjustmentCategory(prefix, type) {
  const container = getAdjustmentContainer(prefix);
  if (!container) return;
  const button = container.querySelector(`.adjustment-toggle-btn[data-adj-type="${type}"]`);
  const panel = container.querySelector(`[data-adj-panel="${type}"]`);
  const lines = container.querySelector(`[data-adj-lines="${type}"]`);
  if (!button || !panel || !lines) return;

  const willOpen = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !willOpen);
  button.classList.toggle("is-active", willOpen);
  if (willOpen && !lines.children.length) {
    addAdjustmentLine(prefix, type);
  }
}

function getAdjustmentEntriesValue(prefix, type) {
  const container = getAdjustmentContainer(prefix);
  const lines = container?.querySelector(`[data-adj-lines="${type}"]`);
  if (!lines) return "";
  const entries = [...lines.querySelectorAll(".adjustment-line")]
    .map((line) => {
      const base = {
        quantity: Math.max(1, Number(line.querySelector('[data-adj-field="quantity"]')?.value) || 0),
        date: String(line.querySelector('[data-adj-field="date"]')?.value || "").trim(),
      };
      if (type === "calamity") {
        const calamityType = String(line.querySelector('[data-adj-field="calamityType"]')?.value || "").trim();
        const typhoonName = String(line.querySelector('[data-adj-field="typhoonName"]')?.value || "").trim();
        base.calamityType = calamityType;
        if (calamityType === "Typhoon") {
          base.typhoonName = typhoonName;
        }
      }
      return base;
    })
    .filter((entry) => entry.quantity > 0 && entry.date);
  return entries.length ? JSON.stringify(entries) : "";
}

function renderAdjustmentEntries(prefix, item) {
  const container = getAdjustmentContainer(prefix);
  if (!container) return;
  const fieldMap = {
    losses: item.lossesEntries,
    disposed: item.disposedEntries,
    calamity: item.calamityEntries,
    sales: item.salesEntries,
  };
  ADJUSTMENT_TYPES.forEach((type) => {
    const lines = container.querySelector(`[data-adj-lines="${type}"]`);
    const panel = container.querySelector(`[data-adj-panel="${type}"]`);
    const button = container.querySelector(`.adjustment-toggle-btn[data-adj-type="${type}"]`);
    if (!lines || !panel || !button) return;
    lines.innerHTML = "";
    const entries = parseAdjustmentEntries(fieldMap[type]);
    entries.forEach((entry) => addAdjustmentLine(prefix, type, entry));
    const hasEntries = entries.length > 0;
    panel.classList.toggle("hidden", !hasEntries);
    button.classList.toggle("is-active", hasEntries);
    updateAdjustmentBadge(prefix, type);
  });
}

function resetAdjustmentEntries(prefix) {
  renderAdjustmentEntries(prefix, { lossesEntries: "", disposedEntries: "", calamityEntries: "", salesEntries: "" });
}

["", "edit"].forEach((prefix) => {
  const container = getAdjustmentContainer(prefix);
  if (!container) return;
  container.addEventListener("click", (event) => {
    const toggleBtn = event.target.closest(".adjustment-toggle-btn");
    if (toggleBtn) {
      toggleAdjustmentCategory(prefix, toggleBtn.dataset.adjType);
      return;
    }
    const addBtn = event.target.closest(".adjustment-add-btn");
    if (addBtn) {
      addAdjustmentLine(prefix, addBtn.dataset.adjAdd);
      return;
    }
    const removeBtn = event.target.closest('[data-action="remove-adjustment-entry"]');
    if (removeBtn) {
      const type = removeBtn.dataset.adjType;
      removeBtn.closest(".adjustment-line")?.remove();
      updateAdjustmentBadge(prefix, type);
      const lines = container.querySelector(`[data-adj-lines="${type}"]`);
      if (lines && !lines.children.length) {
        container.querySelector(`[data-adj-panel="${type}"]`)?.classList.add("hidden");
        container.querySelector(`.adjustment-toggle-btn[data-adj-type="${type}"]`)?.classList.remove("is-active");
      }
    }
  });
  container.addEventListener("change", (event) => {
    if (event.target.matches('[data-adj-field="calamityType"]')) {
      updateCalamityRowUI(event.target.closest(".adjustment-line"));
    }
  });
  container.addEventListener("input", (event) => {
    const line = event.target.closest(".adjustment-line");
    const panel = line?.closest("[data-adj-panel]");
    if (panel) updateAdjustmentBadge(prefix, panel.dataset.adjPanel);
  });
});
