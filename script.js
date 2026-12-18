
// БӨЛҮМДӨРДҮ АЧУУ
const pages = document.querySelectorAll(".page");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

function openPage(pageName) {
  pages.forEach(page => page.classList.remove("active"));

  const target = document.getElementById(pageName);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-page]").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageName);
  });

  nav.classList.remove("open");
}

document.querySelectorAll("[data-page]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openPage(link.dataset.page);
  });
});

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.getElementById("year").textContent = new Date().getFullYear();


// STUDENTSHOP — ТОВАРЛАР
const products = [
  {id:1,name:"Bluetooth кулакчын",category:"audio",icon:"🎧",price:650,description:"Күнүмдүк колдонууга ылайыктуу зымсыз кулакчын."},
  {id:2,name:"Gaming Headset",category:"audio",icon:"🎮",price:1450,description:"Микрофону бар оюн жана онлайн сабак үчүн кулакчын."},
  {id:3,name:"Premium Wireless Headphones",category:"audio",icon:"🎧",price:4200,description:"Сапаттуу үн жана ыңгайлуу дизайн."},
  {id:4,name:"USB зымдуу кулакчын",category:"audio",icon:"🎵",price:350,description:"Жөнөкөй жана жеткиликтүү зымдуу кулакчын."},

  {id:5,name:"Wireless Mouse",category:"computer",icon:"🖱️",price:450,description:"Зымсыз компьютердик чычкан."},
  {id:6,name:"Gaming Mouse RGB",category:"computer",icon:"🖱️",price:950,description:"RGB жарыгы бар оюн чычканы."},
  {id:7,name:"Mechanical Keyboard",category:"computer",icon:"⌨️",price:2800,description:"Программисттер жана оюнчулар үчүн механикалык клавиатура."},
  {id:8,name:"Office Keyboard",category:"computer",icon:"⌨️",price:650,description:"Күнүмдүк ишке ыңгайлуу клавиатура."},
  {id:9,name:"Laptop Stand",category:"computer",icon:"💻",price:850,description:"Ноутбук үчүн ыңгайлуу көтөргүч."},
  {id:10,name:"Laptop Cooling Pad",category:"computer",icon:"❄️",price:1250,description:"Ноутбуктун муздашына жардам берүүчү подставка."},
  {id:11,name:"Web Camera HD",category:"computer",icon:"📷",price:1600,description:"Онлайн сабак жана видеобайланыш үчүн."},
  {id:12,name:"USB Hub",category:"computer",icon:"🔌",price:550,description:"Бир нече USB түзмөктү туташтыруу үчүн."},

  {id:13,name:"USB Flash 32GB",category:"storage",icon:"💾",price:350,description:"Документ жана файлдарды сактоо үчүн."},
  {id:14,name:"USB Flash 64GB",category:"storage",icon:"💾",price:550,description:"Көбүрөөк маалымат сактоо үчүн."},
  {id:15,name:"USB Flash 128GB",category:"storage",icon:"💾",price:950,description:"Чоң көлөмдөгү файлдар үчүн."},
  {id:16,name:"Portable SSD 512GB",category:"storage",icon:"📀",price:4200,description:"Ылдам тышкы маалымат сактагыч."},
  {id:17,name:"Memory Card 64GB",category:"storage",icon:"💳",price:500,description:"Камера жана башка түзмөктөр үчүн."},

  {id:18,name:"Type-C Cable",category:"accessory",icon:"🔌",price:250,description:"USB Type-C кубаттоо кабели."},
  {id:19,name:"Laptop Backpack",category:"accessory",icon:"🎒",price:1650,description:"Ноутбук жана окуу буюмдары үчүн сумка."},
  {id:20,name:"Power Bank 10000mAh",category:"accessory",icon:"🔋",price:1350,description:"Телефонду жолдо кубаттоо үчүн."},
  {id:21,name:"Phone Holder",category:"accessory",icon:"📱",price:300,description:"Телефон үчүн столдук кармагыч."},
  {id:22,name:"Mouse Pad XL",category:"accessory",icon:"🖥️",price:450,description:"Чоң өлчөмдөгү компьютердик килемче."},
  {id:23,name:"HDMI Cable",category:"accessory",icon:"📺",price:350,description:"Монитор жана проекторго туташтыруу үчүн."},

  {id:24,name:"Notebook IT",category:"study",icon:"📓",price:180,description:"IT сабактар үчүн блокнот."},
  {id:25,name:"USB Notebook Set",category:"study",icon:"✏️",price:350,description:"Кеңсе буюмдарынын чакан топтому."},
  {id:26,name:"Programmer Mug",category:"study",icon:"☕",price:400,description:"Программисттер үчүн тематикалык кружка."},
  {id:27,name:"Desk Organizer",category:"study",icon:"🗂️",price:600,description:"Стол үстүндөгү буюмдарды иреттөө үчүн."},
  {id:28,name:"LED Desk Lamp",category:"study",icon:"💡",price:950,description:"Окуу жана иштөө үчүн стол лампасы."}
];

const productGrid = document.getElementById("productGrid");
const productSearch = document.getElementById("productSearch");
const shopCount = document.getElementById("shopCount");

let activeCategory = "all";

function formatPrice(price) {
  return price.toLocaleString("en-US") + " сом";
}

function renderProducts() {
  const query = productSearch.value.toLowerCase().trim();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  shopCount.textContent = `${filtered.length} товар табылды`;

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-visual">${product.icon}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-price">${formatPrice(product.price)}</div>
        <button onclick="openProduct(${product.id})">Товарды көрүү →</button>
      </div>
    </article>
  `).join("");

  if (!filtered.length) {
    productGrid.innerHTML = "<p>Бул категорияда товар табылган жок.</p>";
  }
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

productSearch.addEventListener("input", renderProducts);


// ТОВАРДЫН ТОЛУК МААЛЫМАТЫ ЖАНА ЗАКАЗ
const productModal = document.getElementById("productModal");
const modalContent = document.getElementById("modalContent");

function openProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  modalContent.innerHTML = `
    <div class="modal-product-icon">${product.icon}</div>
    <span class="eyebrow">STUDENTSHOP PRODUCT</span>
    <h2>${product.name}</h2>
    <p>${product.description}</p>
    <div class="modal-price">${formatPrice(product.price)}</div>

    <form id="orderForm">
      <label>Аты-жөнүңүз
        <input name="customer" required placeholder="Аты-жөнүңүз">
      </label>
      <label>Телефон номериңиз
        <input name="phone" type="tel" required placeholder="+996 ...">
      </label>
      <label>Саны
        <select name="quantity">
          <option value="1">1 даана</option>
          <option value="2">2 даана</option>
          <option value="3">3 даана</option>
          <option value="4">4 даана</option>
          <option value="5">5 даана</option>
        </select>
      </label>
      <button class="btn primary full" type="submit">Заказ берүү</button>
    </form>
  `;

  productModal.classList.add("open");

  document.getElementById("orderForm").addEventListener("submit", event => {
    event.preventDefault();

    const form = new FormData(event.target);
    const customer = form.get("customer");
    const phone = form.get("phone");
    const quantity = Number(form.get("quantity"));
    const total = product.price * quantity;

    const message =
      `Салам! StudentShop аркылуу заказ бергим келет.%0A` +
      `Товар: ${product.name}%0A` +
      `Саны: ${quantity}%0A` +
      `Жалпы баасы: ${formatPrice(total)}%0A` +
      `Аты-жөнү: ${encodeURIComponent(customer)}%0A` +
      `Телефон: ${encodeURIComponent(phone)}`;

    showToast("Заказ маалыматы даярдалды. WhatsApp номерин туташтыруу керек.");

    // WhatsApp жөнөтүү үчүн төмөнкү саптагы номерди өзүңүздүн номерге алмаштырыңыз.
    // Форматы: 996XXXXXXXXX — плюс белгисиз.
    const whatsappNumber = "";

    if (whatsappNumber) {
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
    }

    productModal.classList.remove("open");
  });
}

document.getElementById("closeModal").addEventListener("click", () => {
  productModal.classList.remove("open");
});

productModal.addEventListener("click", event => {
  if (event.target === productModal) {
    productModal.classList.remove("open");
  }
});


// БАЙЛАНЫШ ФОРМАСЫ
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Форма толтурулду. Реалдуу жөнөтүү үчүн байланыш интеграциясы керек.");
  event.target.reset();
});


// БИЛДИРҮҮ
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}


// БАШТАПКЫ ЖҮКТӨӨ
renderProducts();
