---
theme: seriph
background: ""
title: ReRead — Campus Used Textbook Marketplace
info: |
  ## ReRead
  Web Programming Group Project — SUNY Westchester Community College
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

<div class="mt-8 text-sm opacity-80">
  Built by <strong>Jose Lopez</strong> &amp; <strong>Gloria Rodriguez Fernandez</strong>
</div>

<div class="pt-10">
  <span @click="$slidev.nav.next" class="px-4 py-2 rounded-full cursor-pointer text-sm font-semibold" style="background: #66734e; color: #fcfaf5;">
    Start Presentation <carbon:arrow-right class="inline ml-1"/>
  </span>
</div>

<!--
Welcome! Today we're presenting ReRead, a web application we built to help college students buy and sell secondhand textbooks on campus.
-->

---
layout: two-cols
layoutClass: gap-8
---

<span class="reread-badge reread-badge-terra mb-3">01 • The Problem</span>

# Textbooks Are Expensive & Hard to Exchange

<v-clicks>

- **High cost:** New college textbooks often cost hundreds of dollars per semester.
- **Short lifespan:** Many books are used for just 15 weeks and then sit on a shelf.
- **Fragmented resale:** Students rely on scattered group chats, bulletin boards, or generic marketplaces with no course context.
- **No campus focus:** Generic platforms don't organize listings by **WCC subjects**, edition, or condition.

</v-clicks>

::right::

<div class="mt-12 reread-card-olive">
  <h3 class="font-bold text-lg mb-2 reread-olive">Our Goal</h3>
  <p class="text-sm leading-relaxed">
    Give students a <strong>simple, organized, campus-focused</strong> web platform to list, browse, request, and exchange used textbooks directly with peers.
  </p>
</div>

<div class="mt-4 reread-card">
  <div class="text-xs uppercase tracking-wider opacity-70 mb-1">Target Experience</div>
  <div class="text-sm font-medium">
    Browse by WCC Subject → Inspect Book &amp; Seller → Request &amp; Message → Complete Exchange
  </div>
</div>

---
layout: default
---

<span class="reread-badge mb-3">02 • Solution Overview</span>

# Meet ReRead

A full-stack web application designed around the student textbook lifecycle.

<div class="grid grid-cols-3 gap-5 mt-6">

<div v-click class="reread-card">
  <div class="text-2xl mb-2">📚</div>
  <h3 class="font-bold text-base mb-1">Organized Catalog</h3>
  <p class="text-xs leading-relaxed opacity-85">
    Listings include ISBN-10/13, edition, condition, price, stock, and WCC subject tags so students find the exact book they need.
  </p>
</div>

<div v-click class="reread-card">
  <div class="text-2xl mb-2">🤝</div>
  <h3 class="font-bold text-base mb-1">Request &amp; Approval Flow</h3>
  <p class="text-xs leading-relaxed opacity-85">
    Buyers submit book requests; sellers review, accept, or reject requests right from their profile dashboard.
  </p>
</div>

<div v-click class="reread-card">
  <div class="text-2xl mb-2">💬</div>
  <h3 class="font-bold text-base mb-1">Built-in Messaging</h3>
  <p class="text-xs leading-relaxed opacity-85">
    Direct buyer–seller messaging tied to specific book listings to coordinate campus pickup safely.
  </p>
</div>

</div>

---
layout: default
---

<span class="reread-badge mb-3">03 • Tech Stack</span>

# Architecture & Technologies

<div class="grid grid-cols-2 gap-6 mt-5">

<div class="reread-card">
  <h3 class="font-bold text-base mb-3 reread-olive">Frontend (SPA)</h3>
  <ul class="text-sm space-y-2">
    <li><strong>React 19</strong> + <strong>Vite 6</strong> for fast development and bundling</li>
    <li><strong>React Router v7</strong> for client-side routing (<code>/</code>, <code>/books/:id</code>, <code>/profile</code>, <code>/users/:id</code>)</li>
    <li><strong>Custom CSS</strong> with a warm paper, olive &amp; terracotta editorial palette</li>
    <li><strong>Vite Proxy</strong> forwarding <code>/api/*</code> to the PHP backend</li>
  </ul>
</div>

<div class="reread-card">
  <h3 class="font-bold text-base mb-3 reread-accent">Backend &amp; Database</h3>
  <ul class="text-sm space-y-2">
    <li><strong>PHP (Strict Types)</strong> JSON REST-style API endpoints</li>
    <li><strong>MySQL</strong> hosted on WCC Tophat via <strong>PDO</strong> (<code>utf8mb4</code>)</li>
    <li><strong>Session-based Auth</strong> with <code>password_hash</code> / <code>password_verify</code></li>
    <li><strong>Environment Config</strong> via <code>env.php</code> &amp; <code>.env</code></li>
  </ul>
</div>

</div>

<div class="mt-5 reread-card-olive text-xs flex items-center justify-between">
  <span><strong>Dev Flow:</strong> SSH Tunnel (<code>13306 → 3306</code>) → PHP Built-in Server (<code>:8000</code>) → Vite Dev Server</span>
  <span class="font-semibold reread-olive">Clean separation of concerns</span>
</div>

---
layout: default
---

<span class="reread-badge mb-3">04 • System Architecture</span>

# How Frontend, API & Database Connect

```mermaid
flowchart LR
  U["Student Browser"] --> R["React 19 + React Router"]
  R -->|"fetch /api/* (credentials: include)"| P["PHP API Endpoints"]
  P -->|"PDO Prepared Statements"| DB[("MySQL Database\n(WCC Tophat)")]

  subgraph API["api/ Endpoints"]
    A1["login.php / register.php"]
    A2["books.php"]
    A3["book_requests.php"]
    A4["messages.php"]
    A5["profile.php / seller.php"]
  end

  P --- API
```

<div class="mt-4 text-xs opacity-80 text-center">
  Every database query uses PDO prepared statements and server-side session checks (<code>$_SESSION['user_id']</code>) for protected actions.
</div>

---
layout: two-cols
layoutClass: gap-6
---

<span class="reread-badge mb-3">05 • Core Features</span>

# Student & Seller Experience

<v-clicks>

- **Browse & Filter (`Home`):** Search textbooks and filter across WCC academic subjects.
- **Book Details (`BookDetail`):** View ISBN-13/10, edition, publisher, condition, stock, and seller link.
- **Seller Profiles (`SellerProfile`):** View a seller's bio, university, and active listings.
- **Profile Dashboard (`Profile`):**
  - `MyPurchases` & `MySales`
  - `BookRequests` (Accept / Reject)
  - `Messages` (Conversation threads)
  - `ProfileSettings` (Bio & notifications)

</v-clicks>

::right::

<div class="mt-10 reread-card">
  <div class="text-xs uppercase tracking-wider opacity-70 mb-2">API Endpoints</div>

| Endpoint | Responsibility |
| :--- | :--- |
| `books.php` | Catalog, details, purchases &amp; sales |
| `book_requests.php` | Create, accept &amp; reject requests |
| `messages.php` | Buyer–seller chat threads |
| `profile.php` | Authenticated user settings |
| `seller.php` | Public seller info &amp; listings |
| `login.php` / `register.php` | Session auth &amp; registration |

</div>

---
layout: default
---

<span class="reread-badge reread-badge-terra mb-3">06 • Security & Data Integrity</span>

# Engineering Practices Applied

<div class="grid grid-cols-2 gap-5 mt-6">

<div v-click class="reread-card">
  <h3 class="font-bold text-sm mb-2 reread-olive">Authentication &amp; Sessions</h3>
  <p class="text-xs leading-relaxed opacity-85">
    Passwords are hashed with PHP's <code>password_hash()</code> and verified with <code>password_verify()</code>. Protected endpoints validate <code>$_SESSION['user_id']</code> and return HTTP <code>401</code> when unauthenticated.
  </p>
</div>

<div v-click class="reread-card">
  <h3 class="font-bold text-sm mb-2 reread-olive">SQL Injection Prevention</h3>
  <p class="text-xs leading-relaxed opacity-85">
    All database queries use PDO prepared statements with bound parameters and strict integer validation (<code>filter_var(..., FILTER_VALIDATE_INT)</code>).
  </p>
</div>

<div v-click class="reread-card">
  <h3 class="font-bold text-sm mb-2 reread-accent">Input &amp; Method Validation</h3>
  <p class="text-xs leading-relaxed opacity-85">
    Endpoints enforce HTTP methods (<code>GET</code>, <code>POST</code>, <code>PATCH</code>), validate email formats and password length (8+ chars), and return structured JSON errors.
  </p>
</div>

<div v-click class="reread-card">
  <h3 class="font-bold text-sm mb-2 reread-accent">Environment Separation</h3>
  <p class="text-xs leading-relaxed opacity-85">
    Database credentials live in <code>api/.env</code> (excluded from Git), with <code>api/.env.example</code> documenting the required configuration.
  </p>
</div>

</div>

---
layout: default
---

<span class="reread-badge mb-3">07 • Future Roadmap</span>

# What's Next for ReRead?

<div class="grid grid-cols-3 gap-5 mt-8">

<div v-click class="reread-card">
  <div class="text-lg font-bold reread-olive mb-2">1. ISBN Auto-Fill</div>
  <p class="text-xs leading-relaxed opacity-85">
    Fetch book title, author, edition, and cover image automatically when a student enters an ISBN.
  </p>
</div>

<div v-click class="reread-card">
  <div class="text-lg font-bold reread-olive mb-2">2. Campus Verification</div>
  <p class="text-xs leading-relaxed opacity-85">
    Restrict or badge accounts with verified <code>.edu</code> college email addresses for extra trust.
  </p>
</div>

<div v-click class="reread-card">
  <div class="text-lg font-bold reread-olive mb-2">3. Image Uploads</div>
  <p class="text-xs leading-relaxed opacity-85">
    Allow sellers to upload photos of the actual book condition directly from their phone.
  </p>
</div>

</div>

---
layout: center
class: text-center
---

# Thank You!

### Questions &amp; Live Demo

<div class="mt-6 reread-card inline-block text-left text-sm">
  <div><strong>Project:</strong> ReRead — Secondhand College Textbook Marketplace</div>
  <div><strong>Team:</strong> Jose Lopez &amp; Gloria Rodriguez Fernandez</div>
  <div><strong>Stack:</strong> React 19 • Vite • React Router • PHP • MySQL</div>
</div>

<div class="mt-8 text-xs opacity-70">
  Built with Slidev • SUNY Westchester Community College
</div>
