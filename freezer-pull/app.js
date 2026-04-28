// ═══════════════════════════════════════════
// FREEZER PULL LIST — app.js
// Firebase Firestore realtime sync
// ═══════════════════════════════════════════

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, doc, getDoc, setDoc, onSnapshot, collection
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ──────────────────────────────────────────
// 🔥 FIREBASE CONFIG — Replace with yours!
// ──────────────────────────────────────────
const firebaseConfig = {
  // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD2-x7yW10wUWAN91w3FOyjTTzkwx1D6E0",
  authDomain: "freezer-pull-fce7d.firebaseapp.com",
  databaseURL: "https://freezer-pull-fce7d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "freezer-pull-fce7d",
  storageBucket: "freezer-pull-fce7d.firebasestorage.app",
  messagingSenderId: "24059263842",
  appId: "1:24059263842:web:f2fe9d2b542a267ec78a3b",
  measurementId: "G-EE42WY668L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ──────────────────────────────────────────
// DEFAULT DATA — pull list items & shelf life
// ──────────────────────────────────────────
const DEFAULT_PRODUCTS = [
  { id: "p001", name: "Whittings Fruit And Nut Loaf 460gm", par: 2, notes: "" },
  { id: "p002", name: "Whittings Date And Apricot 460gm", par: 2, notes: "" },
  { id: "p003", name: "Whittings Light Fruit Cake 480gm", par: 2, notes: "" },
  { id: "p004", name: "Papa Joe's Banana Bread Single 100gm", par: 1, notes: "" },
  { id: "p005", name: "Papa Joe's Banana Bread 500gm", par: 2, notes: "" },
  { id: "p006", name: "Happy Cake Loaf Carrot", par: 1, notes: "" },
  { id: "p007", name: "Noshu Iced Carrot Cake 180gm", par: 2, notes: "" },
  { id: "p008", name: "Noshu Fudgy Peanut Brownies 190gm", par: 2, notes: "" },
  { id: "p009", name: "Baker's Oven Lemon Iced Madeira Cake 315gm", par: 2, notes: "" },
  { id: "p010", name: "Baker's Oven Madeira Cake 500gm", par: 2, notes: "" },
  { id: "p011", name: "Greens Lamington Triple Chocolate 4pk", par: 1, notes: "" },
  { id: "p012", name: "Greens Lamington Strawberry And Cream 4pk", par: 1, notes: "" },
  { id: "p013", name: "Baker's Oven Lamington Fingers 350gm", par: 4, notes: "" },
  { id: "p014", name: "Baker's Oven Lamington Jam 350gm", par: 4, notes: "" },
  { id: "p015", name: "Baker's Oven Lamington Cream 350gm", par: 4, notes: "" },
  { id: "p016", name: "Baker's Oven Rollette Choc 250gm", par: 2, notes: "" },
  { id: "p017", name: "Baker's Oven Sponge Roll Choc 400gm", par: 2, notes: "" },
  { id: "p018", name: "Cadbury Rolls Mini Rasp 5pk", par: 2, notes: "" },
  { id: "p019", name: "Cadbury Rolls Mini Choc 5pk", par: 2, notes: "" },
  { id: "p020", name: "Comm Co Double Choc Muffin Gluten Free 160gm", par: 2, notes: "" },
  { id: "p021", name: "Baker's Oven Rollette Jam 250gm", par: 2, notes: "" },
  { id: "p022", name: "Baker's Oven Roll Jam 400gm", par: 2, notes: "" },
  { id: "p023", name: "Mr Kipling Angel Slice 6pk", par: 2, notes: "" },
  { id: "p024", name: "Mr Kipling Lemon Slice 6pk", par: 2, notes: "" },
  { id: "p025", name: "Comm Co Brownies Gluten Free 180gm", par: 2, notes: "" },
  { id: "p026", name: "Comm Co Caramel Slice Gluten Free 180gm", par: 2, notes: "" },
  { id: "p027", name: "Happy Muffin Co Choc Chip 4pk", par: 1, notes: "" },
  { id: "p028", name: "Happy Muffin Co Blueberry 4pk", par: 1, notes: "" },
  { id: "p029", name: "Happy Muffin Co Double Choc Chip Mini 8pk", par: 2, notes: "" },
  { id: "p030", name: "Happy Muffin Co Choc Chip Mini 8pk", par: 2, notes: "" },
  { id: "p031", name: "Happy Muffin Co Blueberry 8pk", par: 1, notes: "" },
  { id: "p032", name: "Country Chef Pavlova 500gm", par: 1, notes: "" },
  { id: "p033", name: "Comm Co Mud Cake Choc", par: 1, notes: "" },
  { id: "p034", name: "Country Chef Cupcake Red Velvet 4pk 240gm", par: 1, notes: "" },
  { id: "p035", name: "Country Chef Cupcake Choc 4pk 288gm", par: 1, notes: "" },
  { id: "p036", name: "Comm Co Fruit Slice Loaf Gluten Free 585gm", par: 1, notes: "" },
  { id: "p037", name: "Marcel's Pancake Happy 6pk 240gm", par: 2, notes: "" },
  { id: "p038", name: "Marcel's Pancake Happy Petit 24pk 200gm", par: 1, notes: "" },
  { id: "p039", name: "Marcel's Buttermilk Pikelets 200gm", par: 2, notes: "" },
  { id: "p040", name: "This Sourdough Co Crumpets 260gm", par: 1, notes: "" },
  { id: "p041", name: "New York Bagel 4pk", par: 2, notes: "" },
  { id: "p042", name: "Glick's Bagel Everything 4pk 360gm", par: 2, notes: "" },
  { id: "p043", name: "Glick's Bagel Plain 4pk 360gm", par: 2, notes: "" },
  { id: "p044", name: "Glick's Bagel Sesame 4pk 360gm", par: 2, notes: "" },
  { id: "p045", name: "Comm Co English Muffin G/F 390gm", par: 1, notes: "" },
  { id: "p046", name: "This Sourdough Co English Muffins 260gm", par: 1, notes: "" },
  { id: "p047", name: "Toscano Croissants 240gm", par: 6, notes: "" },
  { id: "p048", name: "Baker's Oven Croissants 3pk", par: 2, notes: "" },
  { id: "p049", name: "Mill Lane English Style Waffles 6pk 130gm", par: 2, notes: "" },
  { id: "p050", name: "Wattle Valley Waffle 280gm", par: 6, notes: "" },
  { id: "p051", name: "Toscano Waffles 360gm", par: 6, notes: "" },
  { id: "p052", name: "Toscano Brioche Buns 270gm", par: 0, notes: "Whole Box" },
  { id: "p053", name: "Toscano Hot Dog Buns 270gm", par: 6, notes: "" },
  { id: "p054", name: "Toscano Brioche Classic 280gm", par: 4, notes: "" },
  { id: "p055", name: "Bakers Oven Dinner Rolls 6pk", par: 1, notes: "Blue" },
  { id: "p056", name: "Bakery Dujour Brioche Buns 4pk", par: 2, notes: "" },
  { id: "p057", name: "Comm Co Sourdough Baguette", par: 2, notes: "Bag above weigh labeller" },
  { id: "p058", name: "Comm Co Sourdough Rolls 4pk", par: 1, notes: "Thaw in the bag" },
  { id: "p059", name: "Mr Pitta Milk Buns", par: 3, notes: "" },
  { id: "p060", name: "Mill Lane Sourdough White Vienna 680gm", par: 2, notes: "" },
  { id: "p061", name: "Mill Lane Sourdough Multigrain Vienna 680gm", par: 2, notes: "" },
  { id: "p062", name: "Mill Lane Turkish 3pk", par: 6, notes: "" },
  { id: "p063", name: "Mill Lane Ciabatta 3pk", par: 2, notes: "" },
  { id: "p064", name: "Kontos Flatbread Multigrain 5pk 397gm", par: 2, notes: "" },
  { id: "p065", name: "Kontos Pita White 5pk 397gm", par: 2, notes: "" },
  { id: "p066", name: "Mission Souvlaki 320gm", par: 4, notes: "" },
  { id: "p067", name: "Kontos Grilled Panini 255gm", par: 2, notes: "" },
  { id: "p068", name: "Mr Pitta Pita Bread", par: 3, notes: "" },
  { id: "p069", name: "Comm Co Loaf Seeded 585gm", par: 4, notes: "" },
  { id: "p070", name: "Well And Good White Sliced 300gm", par: 2, notes: "" },
  { id: "p071", name: "Well And Good Brioche Buns 225gm", par: 2, notes: "" },
  { id: "p072", name: "Comm Co Chicken Schnitzel 400gm", par: 3, notes: "THAW IN FRIDGE" },
  { id: "p073", name: "Comm Co Butter Chicken 350gm", par: 2, notes: "THAW IN FRIDGE" },
  { id: "p074", name: "Comm Co Chicken Tikka Masala 350gm", par: 2, notes: "THAW IN FRIDGE" },
  { id: "p075", name: "Comm Co Satay Chicken 350gm", par: 2, notes: "THAW IN FRIDGE" },
  { id: "p076", name: "Comm Co Thai Green Curry", par: 2, notes: "THAW IN FRIDGE" },
  { id: "p077", name: "Gerry's Pittes 450gm", par: 0, notes: "Whole Box" },
  { id: "p078", name: "Solo Tiramisu 200gm", par: 4, notes: "THAW IN FRIDGE" },
  { id: "p079", name: "Comm Co Fruit HCB", par: 1, notes: "" },
  { id: "p080", name: "Comm Co Fruitless HCB", par: 1, notes: "" },
  { id: "p081", name: "Comm Co Choc Chip HCB", par: 1, notes: "" },
  { id: "p082", name: "Yarrows Fruit HCB", par: 1, notes: "" },
  { id: "p083", name: "Yarrows Fruitless HCB", par: 1, notes: "" },
];

const DEFAULT_SHELF_LIFE = {
  "p046": 3, "p040": 3, "p057": 3, "p058": 3, "p055": 3,
  "p060": 4, "p061": 4,
  "p056": 5, "p037": 5, "p038": 5, "p039": 5, "p063": 5, "p062": 5, "p048": 5,
  "p031": 7, "p030": 7, "p029": 7, "p027": 7, "p028": 7, "p059": 7, "p068": 7,
  "p043": 8, "p042": 8, "p044": 8, "p041": 8,
  "p035": 9, "p034": 9,
  "p064": 10, "p065": 10, "p045": 10, "p069": 10, "p036": 10, "p006": 10, "p020": 10,
  "p005": 14, "p004": 14, "p033": 14, "p066": 14, "p026": 14, "p025": 14,
  "p072": 15, "p007": 15,
  "p011": 16, "p012": 16, "p073": 16, "p074": 16, "p075": 16, "p076": 16,
  "p070": 18, "p071": 18,
  "p008": 20,
  "p077": 21, "p017": 21, "p022": 21, "p016": 21, "p021": 21, "p014": 21,
  "p013": 21, "p009": 21, "p010": 21, "p001": 21, "p002": 21, "p047": 21,
  "p052": 21, "p053": 21, "p054": 21,
  "p024": 24, "p023": 24,
  "p015": 28, "p067": 28, "p050": 28,
  "p032": 35, "p051": 35,
  "p078": 40,
  "p049": 41,
  "p003": 60, "p018": 63, "p019": 49,
  "p079": 3, "p080": 3, "p081": 3, "p082": 5, "p083": 5,
};

// ──────────────────────────────────────────
// STATE
// ──────────────────────────────────────────
let state = {
  products: [],         // ordered list of product objects
  nightData: {},        // { productId: { qty, status } } — 'green'|'red'|null
  shelfLife: {},        // { productId: days }
  productImages: {},    // { productId: base64String }
};

let editDraft = [];     // temp copy for edit modal
let editDatesDraft = {}; // temp for dates edit modal
let unsubscribe = null;

// ──────────────────────────────────────────
// FIREBASE SYNC
// ──────────────────────────────────────────
const PRODUCTS_DOC = doc(db, "freezerPull", "products");
const NIGHT_DOC    = doc(db, "freezerPull", "nightData");
const SHELF_DOC    = doc(db, "freezerPull", "shelfLife");
const IMAGES_DOC   = doc(db, "freezerPull", "images");

async function initApp() {
  // Load products
  const pSnap = await getDoc(PRODUCTS_DOC);
  state.products = pSnap.exists() ? pSnap.data().list : DEFAULT_PRODUCTS;
  if (!pSnap.exists()) await setDoc(PRODUCTS_DOC, { list: DEFAULT_PRODUCTS });

  // Load shelf life
  const sSnap = await getDoc(SHELF_DOC);
  state.shelfLife = sSnap.exists() ? sSnap.data() : { ...DEFAULT_SHELF_LIFE };
  if (!sSnap.exists()) await setDoc(SHELF_DOC, state.shelfLife);

  // Load images
  const iSnap = await getDoc(IMAGES_DOC);
  state.productImages = iSnap.exists() ? iSnap.data() : {};

  // Realtime listener on night data
  unsubscribe = onSnapshot(NIGHT_DOC, (snap) => {
    state.nightData = snap.exists() ? snap.data() : {};
    renderPullTable();
    renderDatesTable();
  });

  updateHeaderDate();
  renderPullTable();
  renderDatesTable();
}

async function saveNightData() {
  await setDoc(NIGHT_DOC, state.nightData);
}

async function saveProducts() {
  await setDoc(PRODUCTS_DOC, { list: state.products });
}

async function saveShelfLife() {
  await setDoc(SHELF_DOC, state.shelfLife);
}

async function saveImages() {
  await setDoc(IMAGES_DOC, state.productImages);
}

// ──────────────────────────────────────────
// RENDER — PULL LIST PAGE
// ──────────────────────────────────────────
function renderPullTable() {
  const tbody = document.getElementById("pull-tbody");
  tbody.innerHTML = "";

  state.products.forEach((prod, idx) => {
    const nd = state.nightData[prod.id] || { qty: "", status: null };
    const tr = document.createElement("tr");
    tr.dataset.id = prod.id;
    tr.dataset.idx = idx;

    if (nd.status === "green") tr.className = "status-green";
    else if (nd.status === "red") tr.className = "status-red";

    const parText = prod.par > 0 ? prod.par : "Box";

    tr.innerHTML = `
      <td class="col-product"><span class="product-name">${prod.name}</span></td>
      <td class="col-par"><span class="par-display">${parText}</span></td>
      <td class="col-notes">${prod.notes || ""}</td>
      <td class="col-qty">
        <input
          type="number"
          inputmode="numeric"
          pattern="[0-9]*"
          class="qty-input"
          value="${nd.qty || ""}"
          placeholder="0"
          data-id="${prod.id}"
          data-idx="${idx}"
        />
      </td>
      <td class="col-status">
        <div class="status-group">
          <span class="badge ${nd.status === 'green' ? 'badge-green' : 'badge-outline-green'}"
            onclick="setStatus('${prod.id}', 'green')" title="In Stock / Pulled">✓</span>
          <span class="badge ${nd.status === 'red' ? 'badge-red' : 'badge-outline-red'}"
            onclick="setStatus('${prod.id}', 'red')" title="Out of Stock">✗</span>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });

  // Attach qty input events
  tbody.querySelectorAll(".qty-input").forEach(input => {
    input.addEventListener("change", onQtyChange);
    input.addEventListener("keydown", onQtyKeydown);
  });

  document.getElementById("pull-count").textContent = `${state.products.length} items`;
}

function onQtyChange(e) {
  const id = e.target.dataset.id;
  const val = e.target.value;
  if (!state.nightData[id]) state.nightData[id] = { qty: "", status: null };
  state.nightData[id].qty = val;
  saveNightData();
}

function onQtyKeydown(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    const idx = parseInt(e.target.dataset.idx);
    const inputs = document.querySelectorAll(".qty-input");
    if (idx + 1 < inputs.length) {
      inputs[idx + 1].focus();
      inputs[idx + 1].select();
    }
  }
}

window.setStatus = function(id, status) {
  if (!state.nightData[id]) state.nightData[id] = { qty: "", status: null };
  // Toggle off if already set
  state.nightData[id].status = state.nightData[id].status === status ? null : status;
  saveNightData();
};

// ──────────────────────────────────────────
// RENDER — MORNING DATES PAGE
// ──────────────────────────────────────────
function renderDatesTable() {
  const tbody = document.getElementById("dates-tbody");
  tbody.innerHTML = "";

  const today = new Date();
  const pulledItems = state.products.filter(p => {
    const nd = state.nightData[p.id];
    return nd && nd.status === "green";
  });

  const wrapper = document.getElementById("dates-table-wrapper");
  const empty = document.getElementById("dates-empty");

  if (pulledItems.length === 0) {
    wrapper.style.display = "none";
    empty.style.display = "block";
    document.getElementById("dates-count").textContent = "No items pulled yet";
    return;
  }

  wrapper.style.display = "block";
  empty.style.display = "none";
  document.getElementById("dates-count").textContent = `${pulledItems.length} items to label`;

  pulledItems.forEach(prod => {
    const nd = state.nightData[prod.id] || {};
    const days = state.shelfLife[prod.id];
    const hasImage = !!state.productImages[prod.id];

    let useByStr = "—";
    if (days) {
      const useBy = new Date(today);
      useBy.setDate(useBy.getDate() + days - 2); // -2: pulled night before, thaw overnight
      useByStr = formatDate(useBy);
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="col-product"><span class="product-name">${prod.name}</span></td>
      <td class="col-qty" style="text-align:center; font-weight:600; color:var(--ice)">
        ${nd.qty || "—"}
      </td>
      <td class="col-shelflife" style="text-align:center; color:var(--muted)">
        ${days ? days + "d" : "N/A"}
      </td>
      <td class="col-useby"><span class="use-by-chip">${useByStr}</span></td>
      <td class="col-img">
        ${hasImage
          ? `<button class="dates-image-btn" onclick="viewImage('${prod.id}','${prod.name}')">📷 View</button>`
          : `<span style="color:var(--muted); font-size:12px;">—</span>`}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function formatDate(d) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = String(d.getFullYear()).slice(2);
  return `${dd}/${mm}/${yy}`;
}

// ──────────────────────────────────────────
// IMAGE VIEWER
// ──────────────────────────────────────────
window.viewImage = function(id, name) {
  document.getElementById("modal-image-src").src = state.productImages[id];
  document.getElementById("modal-image-label").textContent = name;
  document.getElementById("modal-image").style.display = "flex";
};

window.closeImageViewer = function() {
  document.getElementById("modal-image").style.display = "none";
};

// ──────────────────────────────────────────
// RESET
// ──────────────────────────────────────────
window.confirmReset = function() {
  document.getElementById("modal-reset").style.display = "flex";
};

window.closeReset = function() {
  document.getElementById("modal-reset").style.display = "none";
};

window.doReset = async function() {
  state.nightData = {};
  await saveNightData();
  closeReset();
  showToast("✓ Night reset complete");
};

// ──────────────────────────────────────────
// EDIT PULL LIST MODAL
// ──────────────────────────────────────────
window.openEditMode = function() {
  editDraft = state.products.map(p => ({ ...p }));
  renderEditTable();
  document.getElementById("modal-edit").style.display = "flex";
};

window.closeEditMode = function() {
  document.getElementById("modal-edit").style.display = "none";
};

function renderEditTable() {
  const tbody = document.getElementById("edit-tbody");
  tbody.innerHTML = "";

  editDraft.forEach((prod, idx) => {
    const tr = document.createElement("tr");
    tr.dataset.idx = idx;
    tr.draggable = true;
    tr.innerHTML = `
      <td class="col-drag"><span class="drag-handle" title="Drag to reorder">⠿</span></td>
      <td><input class="edit-field" type="text" value="${prod.name}" data-field="name" data-idx="${idx}" /></td>
      <td class="col-par"><input class="edit-field input-short" type="number" value="${prod.par}" inputmode="numeric" data-field="par" data-idx="${idx}" /></td>
      <td><input class="edit-field" type="text" value="${prod.notes || ''}" data-field="notes" data-idx="${idx}" /></td>
      <td class="col-action"><button class="btn-del" onclick="deleteEditRow(${idx})">✕</button></td>
    `;
    tbody.appendChild(tr);
  });

  // Attach field change handlers
  tbody.querySelectorAll(".edit-field").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.idx);
      const field = e.target.dataset.field;
      editDraft[idx][field] = field === "par" ? parseInt(e.target.value) || 0 : e.target.value;
    });
  });

  // Drag-to-reorder
  addDragReorder(tbody, editDraft, renderEditTable);
}

window.deleteEditRow = function(idx) {
  editDraft.splice(idx, 1);
  renderEditTable();
};

window.addNewProduct = function() {
  const name = document.getElementById("new-product-name").value.trim();
  const par = parseInt(document.getElementById("new-product-par").value) || 0;
  const notes = document.getElementById("new-product-notes").value.trim();
  if (!name) { showToast("⚠ Enter a product name"); return; }
  const id = "p" + Date.now();
  editDraft.push({ id, name, par, notes });
  document.getElementById("new-product-name").value = "";
  document.getElementById("new-product-par").value = "";
  document.getElementById("new-product-notes").value = "";
  renderEditTable();
  showToast("+ Product added to list");
};

window.saveEditMode = async function() {
  state.products = editDraft;
  await saveProducts();
  closeEditMode();
  renderPullTable();
  renderDatesTable();
  showToast("✓ List saved");
};

// ──────────────────────────────────────────
// EDIT DATES MODAL
// ──────────────────────────────────────────
window.openDatesEdit = function() {
  editDatesDraft = { ...state.shelfLife };
  renderDatesEditTable();
  document.getElementById("modal-dates-edit").style.display = "flex";
};

window.closeDatesEdit = function() {
  document.getElementById("modal-dates-edit").style.display = "none";
};

function renderDatesEditTable() {
  const tbody = document.getElementById("dates-edit-tbody");
  tbody.innerHTML = "";

  state.products.forEach(prod => {
    const days = editDatesDraft[prod.id] || "";
    const hasImg = !!state.productImages[prod.id];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="col-product"><span class="product-name">${prod.name}</span></td>
      <td class="col-par">
        <input class="edit-field input-short" type="number" value="${days}" inputmode="numeric"
          data-id="${prod.id}" placeholder="?" />
      </td>
      <td class="col-img">
        ${hasImg
          ? `<img src="${state.productImages[prod.id]}" class="img-thumb" />`
          : `<label class="img-upload-label">
               📷 Upload
               <input type="file" accept="image/*" data-id="${prod.id}" onchange="handleImageUpload(event)" />
             </label>`
        }
      </td>
      <td class="col-action">
        ${hasImg ? `<button class="btn-del" onclick="removeImage('${prod.id}')">✕</button>` : ""}
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll("input[type='number']").forEach(inp => {
    inp.addEventListener("input", (e) => {
      editDatesDraft[e.target.dataset.id] = parseInt(e.target.value) || 0;
    });
  });
}

window.handleImageUpload = function(event) {
  const id = event.target.dataset.id;
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    state.productImages[id] = e.target.result;
    saveImages();
    renderDatesEditTable();
    showToast("📷 Image uploaded");
  };
  reader.readAsDataURL(file);
};

window.removeImage = function(id) {
  delete state.productImages[id];
  saveImages();
  renderDatesEditTable();
  showToast("Image removed");
};

window.saveDatesEdit = async function() {
  state.shelfLife = editDatesDraft;
  await saveShelfLife();
  closeDatesEdit();
  renderDatesTable();
  showToast("✓ Shelf life saved");
};

// ──────────────────────────────────────────
// DRAG-TO-REORDER HELPER
// ──────────────────────────────────────────
function addDragReorder(tbody, arr, rerender) {
  let dragSrc = null;

  tbody.querySelectorAll("tr").forEach((row, i) => {
    row.addEventListener("dragstart", () => {
      dragSrc = i;
      row.classList.add("dragging");
    });
    row.addEventListener("dragend", () => row.classList.remove("dragging"));
    row.addEventListener("dragover", (e) => {
      e.preventDefault();
      tbody.querySelectorAll("tr").forEach(r => r.classList.remove("drag-over"));
      row.classList.add("drag-over");
    });
    row.addEventListener("drop", (e) => {
      e.preventDefault();
      if (dragSrc === null || dragSrc === i) return;
      const moved = arr.splice(dragSrc, 1)[0];
      arr.splice(i, 0, moved);
      rerender();
    });
  });
}

// ──────────────────────────────────────────
// PAGE SWITCHING
// ──────────────────────────────────────────
window.switchPage = function(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");
  document.getElementById("tab-" + page).classList.add("active");
  if (page === "dates") renderDatesTable();
};

// ──────────────────────────────────────────
// UTILITIES
// ──────────────────────────────────────────
function updateHeaderDate() {
  const d = new Date();
  const options = { weekday: "short", day: "numeric", month: "short" };
  document.getElementById("header-date").textContent = d.toLocaleDateString("en-AU", options);
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.display = "none"; }, 2500);
}

// ──────────────────────────────────────────
// BOOT
// ──────────────────────────────────────────
initApp().catch(err => {
  console.error("Firebase init error:", err);
  // Fallback to local state if Firebase not configured
  state.products = DEFAULT_PRODUCTS;
  state.shelfLife = { ...DEFAULT_SHELF_LIFE };
  renderPullTable();
  renderDatesTable();
  updateHeaderDate();
  showToast("⚠ Running offline — Firebase not configured");
});
