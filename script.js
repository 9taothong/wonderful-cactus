/* Wonderful Cactus: language switch, mobile menu, filters, scroll reveal, contact form */

// ===== Translations =====
// English text is read from index.html, so only Thai needs to be listed here.
// To change wording: edit English in index.html, Thai below (same key as data-i18n).
const TH = {
  "nav.collection": "คอลเลกชัน",
  "nav.order": "วิธีสั่งซื้อ",
  "nav.care": "วิธีดูแล",
  "nav.about": "เกี่ยวกับเรา",
  "nav.faq": "คำถามที่พบบ่อย",
  "nav.contact": "ติดต่อเรา",

  "hero.eyebrow": "ต้นไม้เล็ก ๆ ความสุขใหญ่ ๆ",
  "hero.title": 'เติม<span class="rainbow">สีสัน</span>ให้บ้านของคุณ',
  "hero.lead": "แอสโตรไฟตัมและยิมโนคาไลเซียมคัดพิเศษในกระถางสีสดใส น่ารัก ดูแลง่าย พร้อมเติมความสดชื่นให้ทุกมุมของบ้านและที่ทำงาน",
  "hero.cta1": "ดูคอลเลกชัน",
  "hero.cta2": "คุยกับเรา",

  "strip.1": "คัดด้วยมือทุกต้น",
  "strip.2": "กระถางหลากสี",
  "strip.3": "แพ็กอย่างดี ปลอดภัย",
  "strip.4": "ให้คำแนะนำการดูแลอย่างเป็นกันเอง",

  "col.eyebrow": "คอลเลกชันของเรา",
  "col.title": "ค้นหาเพื่อนหนามที่ใช่สำหรับคุณ",
  "col.lead": "เราปลูกสองตระกูลที่เรารัก: แอสโตรไฟตัมทรงดาว และยิมโนคาไลเซียมที่ออกดอกง่าย",
  "col.note": "รูปภาพแสดงลักษณะของแต่ละสายพันธุ์ ทุกต้นมีเอกลักษณ์ไม่ซ้ำกัน ทักขอดูรูปต้นจริงที่คุณจะได้รับทาง LINE ได้เลย",
  "filter.all": "ทั้งหมด",
  "filter.astro": "แอสโตรไฟตัม",
  "filter.gymno": "ยิมโนคาไลเซียม",
  "filter.easy": "เหมาะสำหรับมือใหม่",

  // Astrophytum
  "p1.name": "แอสทีเรียส (ดาวทะเล)",
  "p1.desc": "ทรงโดมแบนไร้หนาม มี 8 พูนุ่ม ๆ และจุดขนสีขาวเรียงสวย ออกดอกใหญ่สีเหลืองครีมใจกลางสีแดง",
  "p2.name": "ซุปเปอร์คาบูโตะ",
  "p2.desc": "แอสทีเรียสสายพันธุ์จากญี่ปุ่น ผิวปกคลุมด้วยลายจุดสีขาวหนาแน่นเหมือนหิมะ แต่ละต้นมีลายไม่ซ้ำกัน",
  "p3.name": "มายริโอ (หมวกบิชอป)",
  "p3.desc": "ส่วนใหญ่มี 5 พูเป็นสันคม ผิวมีจุดสีเงินละเอียด ไม่มีหนาม ทรงเหมือนหมวกบิชอป ออกดอกสีเหลืองบนยอด",
  "p4.name": "ออร์นาทัม",
  "p4.desc": "แอสโตรที่สูงที่สุด พูมีแถบลายสีเงินและหนามสีทอง เมื่อโตขึ้นจะเป็นทรงกระบอกสูงสง่า",
  "p5.name": "คาปริคอร์น (เขาแพะ)",
  "p5.desc": "ผิวลายจุดสีขาว ห่อด้วยหนามยาวโค้งงอเหมือนเขาแพะ ดอกสีเหลืองใจกลางสีแดง",

  // Gymnocalycium
  "p6.name": "ยิมโนหัวสี",
  "p6.desc": "ยอดสีแดง ส้ม ชมพู หรือเหลืองสด เสียบบนตอสีเขียว ชอบแสงสว่างแต่ควรเลี่ยงแดดจัดช่วงบ่าย",
  "p7.name": "ยิมโน มิฮาโนวิชิ",
  "p7.desc": "ทรงกลมเล็กมีลายแถบ ออกดอกง่าย บ่อยครั้งบานพร้อมกันหลายดอก เหมาะเป็นยิมโนต้นแรก",
  "p8.name": "ยิมโน บาลเดียนัม",
  "p8.desc": "ทรงกลมกะทัดรัดสีเขียวเข้ม โดดเด่นด้วยดอกสีแดงไวน์ ออกดอกตั้งแต่ต้นยังเล็ก",
  "p9.name": "ยิมโน แซกลิโอนิส",
  "p9.desc": "ต้นใหญ่ที่สุดในตระกูล หนามโค้งสีน้ำตาลแดง ออกดอกสีขาวถึงชมพูอ่อนรอบยอด",
  "p10.name": "ยิมโน ฮอร์สติไอ",
  "p10.desc": "ทรงกลมสีเขียวสดเป็นมันเงา ดอกใหญ่สีชมพูถึงม่วงอ่อน ดูแลง่ายและออกดอกเร็ว",

  // TODO: fill in the [bracketed] and X placeholders (same as index.html)
  "order.eyebrow": "สั่งซื้อง่าย ๆ",
  "order.title": "วิธีสั่งซื้อ",
  "order.lead": "4 ขั้นตอนง่าย ๆ จากสวนของเราถึงหน้าบ้านคุณ",
  "order.1.t": "เลือกแคคตัส",
  "order.1.d": "ดูคอลเลกชันของเรา แล้วจดชื่อต้นที่คุณชอบไว้",
  "order.2.t": "ทักเราทาง LINE",
  "order.2.d": "ส่งชื่อต้นที่ต้องการมาให้เรา เราจะแจ้งราคา สินค้าที่มี และค่าจัดส่ง",
  "order.3.t": "ชำระเงิน",
  "order.3.d": "ชำระเงินผ่าน [ช่องทางชำระเงิน] แล้วส่งสลิปให้เรา",
  "order.4.t": "รอรับแคคตัส",
  "order.4.d": "เราแพ็กอย่างดีและจัดส่งภายใน [X] วัน",
  "order.area.t": "พื้นที่จัดส่ง",
  "order.area.d": "[พื้นที่จัดส่ง]",
  "order.ship.t": "ค่าจัดส่ง",
  "order.ship.d": "฿XX ผ่าน [ชื่อขนส่ง]",
  "order.time.t": "ระยะเวลาจัดส่ง",
  "order.time.d": "X–X วัน",
  "order.pay.t": "การชำระเงิน",
  "order.pay.d": "[โอนผ่านธนาคาร / พร้อมเพย์]",

  "care.eyebrow": "ดูแลง่ายนิดเดียว",
  "care.title": "4 ขั้นตอนง่าย ๆ ให้แคคตัสมีความสุข",
  "care.1.t": "แสงแดดเยอะ ๆ",
  "care.1.d": "วางไว้ใกล้หน้าต่างที่สว่าง แคคตัสส่วนใหญ่ชอบแดดอย่างน้อยวันละ 4 ชั่วโมง",
  "care.2.t": "รดน้ำน้อยดีกว่ามาก",
  "care.2.d": "รดน้ำเมื่อดินแห้งสนิทเท่านั้น ช่วงหน้าฝนให้รดน้อยลงอีก",
  "care.3.t": "ดินโปร่ง ระบายน้ำดี",
  "care.3.d": "ใช้ดินผสมสำหรับแคคตัสที่ระบายน้ำได้เร็ว รากจะได้ไม่แช่น้ำ",
  "care.4.t": "กระถางต้องมีรู",
  "care.4.d": "รูระบายน้ำช่วยให้น้ำส่วนเกินไหลออก แคคตัสจึงแข็งแรง",

  "about.eyebrow": "เรื่องราวของเรา",
  "about.title": "ปลูกด้วยใจ แบ่งปันด้วยความสุข",
  "about.p1": "Wonderful Cactus เริ่มต้นจากคอลเลกชันเล็ก ๆ และความรักที่มีต่อแคคตัสสองตระกูลที่ทั้งแข็งแกร่งและสวยงาม คือแอสโตรไฟตัมและยิมโนคาไลเซียม วันนี้เราคัดแคคตัสทุกต้นด้วยตัวเอง และจับคู่กับกระถางสีสดใส",
  "about.p2": "ไม่ว่านี่จะเป็นต้นไม้ต้นแรกของคุณ หรือคุณกำลังสะสมคอลเลกชัน เราพร้อมช่วยคุณเลือกต้นที่ใช่และดูแลให้เติบโตอย่างสวยงาม",

  // TODO: fill in the [bracketed] and X placeholders (same as index.html)
  "faq.eyebrow": "เรื่องน่ารู้",
  "faq.title": "คำถามที่พบบ่อย",
  "faq.1.q": "ถ้าแคคตัสเสียหายระหว่างขนส่งทำอย่างไร?",
  "faq.1.a": "ถ่ายรูปกล่องพัสดุและต้นไม้ส่งให้เราภายใน [X] วันหลังได้รับสินค้า แล้วเราจะ [ส่งต้นใหม่ให้ / คืนเงินให้]",
  "faq.2.q": "ชำระเงินได้อย่างไร?",
  "faq.2.a": "เรารับชำระผ่าน [ช่องทางชำระเงิน] ส่งสลิปให้เราทาง LINE แล้วเราจะยืนยันคำสั่งซื้อให้",
  "faq.3.q": "ต้นไม้มีขนาดเท่าไร?",
  "faq.3.a": "แคคตัสส่วนใหญ่ของเราสูงประมาณ [X–X] ซม. รวมกระถาง แต่ละต้นไม่เหมือนกัน ทักขอดูรูปก่อนซื้อได้เลย",
  "faq.4.q": "แคคตัสปลอดภัยกับสัตว์เลี้ยงและเด็กไหม?",
  "faq.4.a": "แคคตัสส่วนใหญ่ไม่มีพิษ แต่หนามอาจทำให้บาดเจ็บได้ ควรวางไว้บนชั้นที่สัตว์เลี้ยงและเด็กเล็กเอื้อมไม่ถึง",
  "faq.5.q": "รับทำของขวัญหรือสั่งจำนวนมากไหม?",
  "faq.5.a": "รับแน่นอน! บอกเราว่าเป็นโอกาสอะไรและต้องการกี่ต้น แล้วเราจะ [รายละเอียดการห่อของขวัญ / ส่วนลดสั่งจำนวนมาก]",

  "contact.eyebrow": "ทักทายเราได้เลย",
  "contact.title": "พร้อมพาแคคตัสกลับบ้านหรือยัง?",
  "contact.lead": "ส่งข้อความหาเรา แล้วเราจะช่วยเลือกแคคตัสที่เหมาะกับคุณ แจ้งราคา และจัดการเรื่องการจัดส่งให้",
  "contact.line": "LINE: @your-line-id",
  "contact.fb": "Facebook: Wonderful Cactus",
  "contact.phone": "โทร: 0XX-XXX-XXXX",

  "form.name": "ชื่อของคุณ",
  "form.contact": "เบอร์โทรหรือ LINE ID",
  "form.message": "ข้อความ",
  "form.send": "ส่งข้อความ",

  "footer.rights": "สงวนลิขสิทธิ์",
  "footer.top": "กลับขึ้นด้านบน ↑",
  "footer.credits": "เครดิตภาพ",

  "fab.line": "แชทผ่าน LINE",
};

// Messages that only appear from JavaScript (not in the HTML)
const MESSAGES = {
  en: {
    "form.error": "Please fill in every field.",
    // The form is not connected to anything yet: be honest with visitors until it is.
    "form.preview": "Thanks! This form is a preview and is not connected yet, so nothing was sent. Please contact us on LINE for now.",
  },
  th: {
    "form.error": "กรุณากรอกข้อมูลให้ครบทุกช่อง",
    "form.preview": "ขอบคุณ! แบบฟอร์มนี้ยังเป็นตัวอย่างและยังไม่ได้เชื่อมต่อระบบ ข้อความจึงยังไม่ถูกส่ง กรุณาติดต่อเราทาง LINE ไปก่อน",
  },
};

const STORAGE_KEY = "wc-lang";
const i18nEls = document.querySelectorAll("[data-i18n]");
const EN = {};
i18nEls.forEach((el) => { EN[el.dataset.i18n] ??= el.innerHTML; });

let currentLang = "en";

function t(key) {
  return MESSAGES[currentLang][key];
}

function setLanguage(lang) {
  currentLang = lang === "th" ? "th" : "en";
  const dict = currentLang === "th" ? TH : EN;

  i18nEls.forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text !== undefined) el.innerHTML = text;
  });

  document.documentElement.lang = currentLang;
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
  });

  // Re-translate a visible form message, if any
  const note = document.querySelector(".form-note");
  if (note.dataset.key) note.textContent = t(note.dataset.key);

  try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* storage blocked: fine */ }
}

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
  } catch (e) { /* ignore */ }
  return (navigator.language || "").toLowerCase().startsWith("th") ? "th" : "en";
}

document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// ===== Mobile menu =====
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuBtn.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
}

menuBtn.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!open));
  navLinks.classList.toggle("is-open", !open);
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

// ===== Collection filters =====
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.classList.toggle("is-active", c === chip));
    cards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !show);
      if (show) card.classList.add("is-visible");
    });
  });
});

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// ===== Contact form =====
// TODO: connect to a real service (e.g. Formspree or Google Forms)
const form = document.querySelector(".contact-form");
const note = form.querySelector(".form-note");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("input, textarea").forEach((field) => {
    const empty = !field.value.trim();
    field.classList.toggle("is-invalid", empty);
    if (empty) ok = false;
  });

  note.dataset.key = ok ? "form.preview" : "form.error";
  note.classList.toggle("is-error", !ok);
  note.textContent = t(note.dataset.key);
  if (ok) form.reset();
});

// ===== Start =====
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage(initialLanguage());
