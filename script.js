// Darshan Kannal Portfolio — responsive navigation, scroll reveal and visitor demo.
const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");

menuBtn?.addEventListener("click", () => {
  const opened = navList.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(opened));
  menuBtn.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".nav-list a").forEach(link => {
  link.addEventListener("click", () => {
    navList?.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

// Scroll animations.
const revealItems = document.querySelectorAll(".reveal");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealItems.forEach(item => item.classList.add("visible"));
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

const STORAGE_KEY = "darshanPortfolioVisitorDemo";
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");
const list = document.getElementById("visitorEntries");
const listStatus = document.getElementById("visitorListStatus");

function getSavedVisitors() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Could not read visitor demo entries:", error);
    return [];
  }
}

function renderVisitors() {
  const visitors = getSavedVisitors();
  list.replaceChildren();

  if (visitors.length === 0) {
    listStatus.textContent = "No details submitted yet. Fill in the contact form to add the first demo entry.";
    listStatus.hidden = false;
    return;
  }

  listStatus.textContent = `${visitors.length} submission${visitors.length === 1 ? "" : "s"} received`;
  listStatus.hidden = false;

  visitors.slice().reverse().forEach(visitor => {
    const card = document.createElement("article");
    card.className = "visitor-entry";

    const heading = document.createElement("div");
    heading.className = "visitor-entry-heading";

    const name = document.createElement("h4");
    name.textContent = visitor.name;

    const date = document.createElement("time");
    date.textContent = visitor.date;

    heading.append(name, date);

    const email = document.createElement("p");
    email.className = "visitor-email";
    email.textContent = `Email: ${visitor.email}`;

    const message = document.createElement("p");
    message.className = "visitor-message";
    message.textContent = visitor.message;

    card.append(heading, email, message);
    list.append(card);
  });
}

form?.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    statusText.textContent = "Please fill in your name, valid email and message.";
    return;
  }

  const visitors = getSavedVisitors();
  visitors.push({
    name,
    email,
    message,
    date: new Date().toLocaleString()
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(visitors));
  } catch (error) {
    console.error("Could not save visitor demo entry:", error);
    statusText.textContent = "Browser storage is unavailable. Please enable site storage and try again.";
    return;
  }

  form.reset();
  renderVisitors();
  statusText.textContent = "Submitted successfully! Your details are displayed in the last section.";
  document.getElementById("messages").scrollIntoView({ behavior: "smooth", block: "start" });

  const newest = list.querySelector(".visitor-entry");
  newest?.classList.add("visitor-entry-new");
});

document.getElementById("clearVisitorEntries")?.addEventListener("click", () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    renderVisitors();
    statusText.textContent = "Demo visitor list cleared.";
  } catch (error) {
    listStatus.textContent = "Could not clear browser storage.";
  }
});

// Display previously submitted demo entries when the page is opened again.
renderVisitors();
