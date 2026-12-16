---
theme: seriph
background: ""
title: ReRead — Campus Used Textbook Marketplace
info: |
  ## ReRead
  Web Programming Group Project — SUNY Westchester Community College
  20-Minute Final Presentation
class: text-center
highlighter: shiki
drawings:
  persist: false
transition: slide-left
mdc: true
---

<div class="mb-4">
  <span class="reread-badge">Web Programming • SUNY WCC</span>
</div>

# <span class="reread-olive">Re</span><span class="reread-accent">Read</span>

### A Campus Marketplace for Secondhand College Textbooks

<div class="mt-6 text-sm opacity-85">
  <strong>Jose Lopez Encalada</strong> &amp; <strong>Gloria Rodriguez Fernandez</strong>
</div>

---

<span class="reread-badge reread-badge-terra mb-3">Overview</span>

# What is <span class="reread-olive">Re</span><span class="reread-accent">Read</span>?

<div class="space-y-4 mt-6">

<div class="reread-card-olive flex items-center gap-4 border-l-4 border-[#66734e]">
  <div class="text-3xl">🔍</div>
  <div>
    <div class="font-bold text-base reread-olive">Search &amp; Filter Used Textbooks</div>
    <div class="text-sm opacity-85">Easily find secondhand college books by subject, title, or price.</div>
  </div>
</div>

<div class="reread-card flex items-center gap-4 border-l-4 border-[#b85d38] bg-[#f6e7df]">
  <div class="text-3xl">🎓</div>
  <div>
    <div class="font-bold text-base reread-accent">Built for WCC Students</div>
    <div class="text-sm opacity-85">A campus-focused marketplace connecting SUNY Westchester Community College students.</div>
  </div>
</div>

<div class="reread-card flex items-center gap-4 border-l-4 border-[#66734e]">
  <div class="text-3xl">💬</div>
  <div>
    <div class="font-bold text-base reread-olive">Chat &amp; Trade Directly</div>
    <div class="text-sm opacity-85">Message the buyer or seller right in the app to agree on and complete the trade.</div>
  </div>
</div>

</div>

---

<span class="reread-badge mb-3">Tech Stack</span>

# Technologies <span class="reread-accent">We Used</span>

<div class="grid grid-cols-3 gap-5 mt-6">

<div class="reread-card-olive border-t-4 border-[#66734e]">
  <div class="text-2xl mb-1">🎨</div>
  <h3 class="font-bold text-base mb-3 reread-olive">Frontend</h3>
  <ul class="text-sm space-y-2 list-disc ml-4">
    <li><strong>React</strong></li>
    <li><strong>React Router</strong></li>
    <li><strong>Vite</strong></li>
    <li><strong>JavaScript</strong></li>
    <li><strong>CSS</strong></li>
  </ul>
</div>

<div class="reread-card border-t-4 border-[#b85d38] bg-[#f6e7df]">
  <div class="text-2xl mb-1">⚙️</div>
  <h3 class="font-bold text-base mb-2 reread-accent">Backend</h3>
  <ul class="text-sm space-y-2 list-disc ml-4 mb-4">
    <li><strong>PHP</strong></li>
  </ul>
  <h3 class="font-bold text-base mb-2 reread-accent">Database</h3>
  <ul class="text-sm space-y-2 list-disc ml-4">
    <li><strong>MariaDB</strong></li>
  </ul>
</div>

<div class="reread-card border-t-4 border-[#66734e]">
  <div class="text-2xl mb-1">🛠️</div>
  <h3 class="font-bold text-base mb-3 reread-olive">Tooling &amp; Workflow</h3>
  <ul class="text-xs space-y-2 list-disc ml-4">
    <li><strong>Git &amp; GitHub</strong> (PRs &amp; branches)</li>
    <li><strong>Visual Studio Code </strong></li>
    <li><strong>Browser DevTools</strong></li>
    <li><strong>Workbench</strong></li>
    <li><strong>Slidev</strong> (for this presentation!)</li>
  </ul>
</div>

</div>

<div class="mt-6 reread-card-olive text-sm text-center font-medium">
  <span class="reread-olive font-bold">React + Vite</span> <span class="mx-2">➔</span> <span class="reread-accent font-bold">PHP</span> <span class="mx-2">➔</span> <span class="reread-olive font-bold">MariaDB</span>
</div>

---

<span class="reread-badge reread-badge-terra mb-3">Workflow</span>

# How We <span class="reread-olive">Worked</span>

<div class="reread-card-olive mt-3 mb-4 text-sm flex items-center gap-3">
  <span class="text-xl">🔀</span>
  <span>We collaborated using <strong>Git &amp; GitHub</strong> — organizing tasks in <strong>GitHub Projects</strong> and reviewing features through <strong>Pull Requests</strong>.</span>
</div>

<div class="grid grid-cols-2 gap-5">
<div class="reread-card border-t-4 border-[#66734e] p-3">
  <div class="font-bold text-sm reread-olive mb-2">Pull Requests (Code Review)</div>
  <img src="/images/github-pr.png" alt="GitHub Pull Request example" class="rounded-lg border border-[#e4dfd2] bg-white w-full h-56 object-contain shadow-sm" />
</div>

<div class="reread-card border-t-4 border-[#b85d38] bg-[#f6e7df] p-3">
  <div class="font-bold text-sm reread-accent mb-2">GitHub Projects (Task Board)</div>
  <img src="/images/github-project.png" alt="GitHub Projects board" class="rounded-lg border border-[#e4dfd2] bg-white w-full h-56 object-contain shadow-sm" />
</div>

</div>

---

<span class="reread-badge reread-badge-olive mb-3">Architecture</span>

# Project <span class="reread-olive">Structure</span>

<div class="grid grid-cols-12 gap-5 mt-3 items-start">

<div class="col-span-5 reread-card border-t-4 border-[#66734e] p-3.5">
  <div class="font-bold text-xs reread-olive mb-2">Repository Layout</div>
  <pre class="text-[10.5px] leading-tight font-mono bg-[#faf8f3] p-2.5 rounded border border-[#e4dfd2]">ReRead/
├── .gitignore
├── api/
│   ├── db.php &amp; env.php
│   ├── books.php / book_requests.php
│   ├── login.php / register.php / ...
│   ├── profile.php / seller.php
│   ├── messages.php / upload_cover.php
│   └── index.php
├── client/
│   ├── index.html &amp; vite.config.js
│   ├── package.json
│   └── src/
│       ├── App.jsx &amp; main.jsx
│       ├── components/ (Navbar, BookCard, ...)
│       ├── pages/ (Home, BookDetail, ...)
│       ├── services/api.js
│       ├── constants/subjects.js
│       └── styles/ (global.css, ...)
└── images/ (book covers)</pre>
</div>

<div class="col-span-7 flex flex-col gap-4">

<div class="reread-card border-t-4 border-[#b85d38] bg-[#f6e7df] p-5">
  <h3 class="font-bold text-base mb-3 reread-accent">📁 Single Repo</h3>
  <ul class="text-sm space-y-3 list-disc ml-4">
    <li><strong><code>api/</code> (PHP + MariaDB):</strong> REST endpoints returning JSON (auth, books, requests, messages, profile, image uploads) + <code>.env</code> / PDO connection.</li>
    <li><strong><code>client/</code> (React + Vite):</strong> SPA frontend with a Vite dev proxy forwarding <code>/api</code> requests to PHP.</li>
    <li><strong><code>images/</code>:</strong> Stores uploaded textbook cover photos.</li>
  </ul>
</div>

<div class="reread-card-olive text-sm flex items-center gap-3 p-3.5">
  <span class="text-xl">💡</span>
  <span>Clean structure = faster collaboration.</span>
</div>

</div>

</div>

---

<span class="reread-badge reread-badge-terra mb-3">Challenges</span>

# Challenges <span class="reread-accent">We Faced</span>

<div class="grid grid-cols-3 gap-5 mt-6">

<div v-click="1" class="reread-card-olive border-t-4 border-[#66734e]">
  <h3 class="font-bold text-base mb-3 reread-olive">Jose 👨🏽‍💻</h3>
  <ul class="text-sm space-y-2.5 list-disc ml-4">
    <li><strong>Version Control &amp; Team Collaboration (GitHub):</strong> First time using Git &amp; PRs.</li>
    <li><strong>Development vs. Production Build Pipeline</strong></li>
    <li><strong>Database Transactions</strong></li>
    <li><strong>Input Validation</strong></li>
  </ul>
</div>

<div v-click="2" class="reread-card border-t-4 border-[#b85d38] bg-[#f6e7df]">
  <h3 class="font-bold text-base mb-3 reread-accent">Gloria 👩🏽‍💻</h3>
  <ul class="text-sm space-y-2.5 list-disc ml-4">
    <li><strong>Tophat &amp; Remote DB:</strong> Deploying to WCC Tophat and connecting to the database from home without a local DB.</li>
    <li><strong>PHP:</strong> Never used it before (I don't love it 😅) </li>
    <li><strong>Perfectionist:</strong> Hard to let go, though Jose adapted really well!</li>
  </ul>
</div>

<div v-click="3" class="reread-card border-t-4 border-[#66734e] flex flex-col">
  <h3 class="font-bold text-base mb-3 reread-olive">As a Team 🤝🏽</h3>
  <div class="flex-1 flex flex-col items-center justify-center">
    <img src="/images/team-challenge.jpg" alt="Team challenge" class="w-28 h-28 rounded-full object-cover border-2 border-[#66734e] shadow-sm" />
    <div v-click="4" class="mt-3 text-xs font-bold reread-accent bg-[#f6e7df] px-3 py-1.5 rounded-full border border-[#b85d38]">
      We're joking, we love you ❤️
    </div>
  </div>
</div>

</div>

---

<span class="reread-badge mb-3">Future</span>

# If We Had <span class="reread-olive">One Additional Month...</span>

<div class="grid grid-cols-3 gap-5 mt-8">

<div v-click="1" class="reread-card-olive border-t-4 border-[#66734e]">
  <div class="text-3xl mb-2">💳</div>
  <div class="text-base font-bold reread-olive mb-2">In-App Payments</div>
  <p class="text-sm leading-relaxed opacity-85">
    Add online payment integration directly on our website for safer and easier purchases.
  </p>
</div>

<div v-click="2" class="reread-card border-t-4 border-[#b85d38] bg-[#f6e7df]">
  <div class="text-3xl mb-2">🌍</div>
  <div class="text-base font-bold reread-accent mb-2">Beyond WCC</div>
  <p class="text-sm leading-relaxed opacity-85">
    Expand the platform so students and readers outside the community college can also buy and sell.
  </p>
</div>

<div v-click="3" class="reread-card border-t-4 border-[#66734e]">
  <div class="text-3xl mb-2">📚</div>
  <div class="text-base font-bold reread-olive mb-2">New Book Sections</div>
  <p class="text-sm leading-relaxed opacity-85">
    Add categories for general reading books, fiction, and children's books.
  </p>
</div>

</div>

---

<div class="h-full flex flex-col items-center justify-center text-center">

# <span class="reread-olive">Thank You!</span> ✨

<h3 class="mt-2 text-xl font-semibold reread-accent">Any questions?</h3>

<div class="mt-5 flex justify-center">
  <img src="/images/dog-questions.png" alt="Any questions?" class="h-25 object-contain drop-shadow-md" />
</div>

</div>
