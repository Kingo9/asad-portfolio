const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const projects = [
  [
    "Aforro Backend",
    "Backend",
    "Inventory and order management",
    "Django REST Framework · PostgreSQL · Redis · Celery · Docker",
    "The API connects a searchable product catalog to order management. Product filtering and autocomplete help narrow down the catalog. Celery handles asynchronous work, and the service applies rate limits to requests.",
    "boxes",
    "Aforro_Backend",
  ],
  [
    "TaxBae",
    "AI & vision",
    "Tax and expense planning for India",
    "React Native · Expo",
    "TaxBae brings expense tracking and financial calculators into a mobile app. Users can estimate loan payments and systematic investment plans, review expense analytics and ask tax questions through a chatbot.",
    "receipt",
    "TaxBae-AI_Chartered_Accountant",
  ],
  [
    "School Payments",
    "Backend",
    "School payment and order tracking",
    "NestJS · TypeScript · JWT",
    "The service separates order creation, order status and transaction queries into NestJS modules. It includes registration and login, a JWT guard for protected routes and a webhook controller for incoming payment updates.",
    "landmark",
    "School-payment-app",
  ],
  [
    "ATM Simulator",
    "Java",
    "Educational desktop banking simulator",
    "Java · Swing · JDBC · MySQL",
    "This learning project simulates registration, card and PIN login, deposits and withdrawals. Swing handles user events, while JDBC connects the interface to MySQL transaction records. Withdrawals check the available balance.",
    "banknote",
    "Automated_Teller_Machine",
  ],
  [
    "AI Code Reviewer",
    "AI & vision",
    "Code analysis with Gemini",
    "React · Node.js · Express · Gemini",
    "The React editor highlights code as the user types. An Express service sends code to Gemini for review, and the interface renders the returned feedback as Markdown.",
    "code-xml",
    "Ai-Powered-Code-Reviewer",
  ],
  [
    "URL Shortener",
    "Backend Java",
    "Short links and click tracking",
    "Java · Spring Boot",
    "A Spring service stores a mapping between an original URL and its short code. When a code is resolved, the service retrieves the destination and updates its click count in a database transaction. Demo links are temporary. Allow a minute for the server to wake up.",
    "link",
    "URL_SHORTNER",
    "https://snip-asad.vercel.app/",
  ],
  [
    "Plate Detection",
    "AI & vision",
    "Vehicle plate detection and OCR",
    "Python · YOLO · Florence-2 · TrOCR",
    "The project separates finding a number plate from reading it. Detection uses YOLO or Haar cascades to locate plate regions. The OCR experiments use Florence-2 and TrOCR to extract text from the images.",
    "scan-line",
    "Car-Number-Plates-Detection",
  ],
  [
    "House Rental",
    "Full stack",
    "Rental property listings",
    "MongoDB · Express · React · Node.js",
    "The React client connects to a server with separate routes for authentication, users and property listings. The listing controller supports creating, retrieving, editing and deleting listings.",
    "house",
    "House-Rental-MERN",
  ],
];
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
function waves(index) {
  let lines = "";
  for (let j = 0; j < 26; j++) {
    const y = 20 + j * 6;
    const offset = Math.cos(index * 2 + j * 0.09) * 95;
    lines +=
      '<path d="M-10 ' +
      y +
      " C 100 " +
      (y - offset) +
      " 70 " +
      (90 + j * 0.5) +
      " 195 " +
      (85 + j * 0.45) +
      " S 310 " +
      (y + offset) +
      " 410 " +
      y +
      '"/>';
  }
  return (
    '<svg viewBox="0 0 400 186" preserveAspectRatio="none">' + lines + "</svg>"
  );
}
const cover = (i) =>
  '<div class="cover tone' +
  i +
  '" aria-hidden="true">' +
  waves(i) +
  '<img src="' +
  projects[i][5] +
  '.svg" alt=""></div>';
function demoLink(i) {
  const link = document.createElement("a");
  link.href = projects[i][7];
  link.className = "snip-link";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Make a Long Story Short ↗";
  return link;
}
const sheet = $("dialog");
let current;
function show(i) {
  current = i;
  const [name, type, desc, stack, story] = projects[i];
  $("article").innerHTML =
    cover(i) +
    '<h2 id="title">' +
    name +
    "</h2><small>" +
    stack +
    "</small><p>" +
    story +
    "</p>";
  if (projects[i][7]) $("article").append(demoLink(i));
  $("#repo").href = "https://github.com/Kingo9/" + projects[i][6];
  if (!sheet.open) sheet.showModal();
  else {
    $("#title").tabIndex = -1;
    $("#title").focus();
  }
  sheet.scrollTop = 0;
}
$("#close").onclick = () => sheet.close();
sheet.onclick = (e) => {
  if (
    e.target === sheet &&
    (e.clientX < sheet.offsetLeft ||
      e.clientX > sheet.offsetLeft + sheet.offsetWidth ||
      e.clientY < sheet.offsetTop ||
      e.clientY > sheet.offsetTop + sheet.offsetHeight)
  )
    sheet.close();
};
const observer = new IntersectionObserver((entries) =>
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      if (!reduced.matches)
        e.target.animate(
          [
            { opacity: 0, translate: "0 20px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 440, delay: i * 65, fill: "backwards" },
        );
      observer.unobserve(e.target);
    }
  }),
);
projects.forEach(([name, type, desc], i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.setAttribute("aria-haspopup", "dialog");
  card.innerHTML =
    cover(i) +
    '<h3 class="row">' +
    name +
    '<img src="arrow-up-right.svg" alt=""></h3><small>' +
    desc +
    "</small><small>" +
    projects[i][3].split(" · ").slice(0, 2).join(" · ") +
    "</small>";
  card.onclick = () => show(i);
  card.onpointermove = (e) => {
    const box = card.firstChild,
      r = box.getBoundingClientRect();
    box.style.setProperty("--x", e.clientX - r.left + "px");
    box.style.setProperty("--y", e.clientY - r.top + "px");
  };
  if (projects[i][7]) {
    const group = document.createElement("div");
    group.className = "snip-card";
    group.append(card, demoLink(i));
    $("#gallery").append(group);
  } else {
    $("#gallery").append(card);
  }
  observer.observe(card);
});
$("#next").onclick = () => {
  let i = current;
  do {
    i = (i + 1) % projects.length;
  } while (all(".card")[i].hidden);
  show(i);
};
for (const type of ["All", "Backend", "Java", "Full stack", "AI & vision"]) {
  const b = document.createElement("button");
  b.textContent = type;
  b.setAttribute("aria-pressed", type === "All");
  $(".filters").append(b);
  b.onclick = () => {
    const cards = all(".card"),
      rects = cards.map((c) => c.getBoundingClientRect());
    all(".filters button").forEach((el) =>
      el.setAttribute("aria-pressed", el === b),
    );
    cards.forEach(
      (c, i) =>
        (c.hidden =
          type !== "All" &&
          !(
            projects[i][1].includes(type) ||
            (type === "Full stack" && [1, 4].includes(i))
          )),
    );
    $("#results").textContent =
      cards.filter((c) => !c.hidden).length + " projects shown";
    $("#next").hidden = cards.filter((c) => !c.hidden).length < 2;
    if (!reduced.matches)
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect(),
          old = rects[i];
        if (!c.hidden)
          c.animate(
            [
              old.width
                ? {
                    transform:
                      "translate(" +
                      (old.x - r.x) +
                      "px," +
                      (old.y - r.y) +
                      "px)",
                  }
                : { scale: 0.92, opacity: 0 },
              {},
            ],
            { duration: 390, easing: "ease-out" },
          );
      });
  };
}
function update() {
  $("header").classList.toggle("compact", scrollY > 50);
  const ratio = scrollY / (document.documentElement.scrollHeight - innerHeight);
  $("#progress").style.transform = "scaleX(" + ratio + ")";
  const selected = all("main section[id],#skills")
    .filter((s) => s.getBoundingClientRect().top < 150)
    .pop();
  const id =
    selected?.id === "skills" && innerWidth > 740 && location.hash !== "#skills"
      ? "about"
      : selected?.id;
  all("nav a").forEach((a) =>
    a.hash === "#" + (id || "home")
      ? a.setAttribute("aria-current", "location")
      : a.removeAttribute("aria-current"),
  );
}
onhashchange = update;
onscroll = update;
onresize = update;
update();
function toggle(open) {
  $("nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
  $("#menu img").src = open ? "x.svg" : "menu.svg";
}
$("#menu").onclick = () => toggle(!$("nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("open")) {
    toggle(false);
    $("#menu").focus();
  }
});
const email = $("#contact a").textContent;
$("#copy").onclick = async () => {
  const msg = $("#contact small");
  try {
    await navigator.clipboard.writeText(email);
    msg.textContent = "Copied!";
  } catch {
    msg.textContent = "Select the address to copy it.";
  }
  setTimeout(() => (msg.textContent = ""), 2600);
};
$("form").onsubmit = (e) => {
  e.preventDefault();
  const f = e.target.elements,
    alert = $("[role=alert]");
  for (const [el, fix] of [
    [f.sender, "Enter your name."],
    [f.email, "Enter an email like you@example.com."],
    [f.message, "Enter a message before opening your draft."],
  ]) {
    el.removeAttribute("aria-invalid");
    el.removeAttribute("aria-describedby");
    if (!el.value.trim() || !el.validity.valid) {
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("aria-describedby", "error");
      alert.textContent = fix;
      el.focus();
      return;
    }
  }
  alert.textContent = "";
  location.href =
    "mailto:" +
    email +
    "?subject=Portfolio%20inquiry&body=" +
    encodeURIComponent(
      f.message.value + "\n\n" + f.sender.value + "\n" + f.email.value,
    );
};
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("#nav,#menu") && $("#nav").classList.contains("open"))
    toggle(false);
});
