/* ==========================================================================
   HAFIZ SHAMNAD — PREMIUM PORTFOLIO INTERACTIVITY ENGINE
   ========================================================================== */

(function () {
  "use strict";

  // ── 1. GLOBAL STATE & THEME CONTROLLER ──
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleIcon = document.getElementById("themeToggleIcon");

  const sunSVG = `<circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2"/><line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2"/><line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2"/><line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2"/>`;
  const moonSVG = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor"/>`;

  function initTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      document.body.classList.replace("dark-mode", "light-mode");
      if (themeToggleIcon) themeToggleIcon.innerHTML = moonSVG;
    } else {
      document.body.classList.replace("light-mode", "dark-mode");
      if (themeToggleIcon) themeToggleIcon.innerHTML = sunSVG;
    }
  }

  if (themeToggleBtn && themeToggleIcon) {
    themeToggleBtn.addEventListener("click", () => {
      if (document.body.classList.contains("dark-mode")) {
        document.body.classList.replace("dark-mode", "light-mode");
        themeToggleIcon.innerHTML = moonSVG;
        localStorage.setItem("theme", "light");
      } else {
        document.body.classList.replace("light-mode", "dark-mode");
        themeToggleIcon.innerHTML = sunSVG;
        localStorage.setItem("theme", "dark");
      }
    });
  }

  // ── 2. SINGLE PAGE APPLICATION HASH-ROUTER ──
  const routes = {
    "/": "home-view",
    "/about": "about-view",
    "/projects": "projects-view",
    "/ctf": "ctf-view",
    "/contact": "contact-view"
  };

  const routeTitles = {
    "/": "Hafiz Shamnad — Cybersecurity & DevSecOps Engineer",
    "/about": "About Hafiz Shamnad — Biography & Skill Matrix",
    "/projects": "Projects — Security Toolkits & Case Studies",
    "/ctf": "CTF Arena — Hack The Vault Mini-Game",
    "/contact": "Contact — Get In Touch & Consulting FAQ"
  };

  function handleRoute() {
    const hash = window.location.hash || "#/";
    const route = hash.replace("#", "");
    const viewId = routes[route] || "home-view";

    // Set page title
    document.title = routeTitles[route] || "Hafiz Shamnad";

    // Close project drawer and mobile menu on page transition
    closeProjectDrawer();
    closeMobileDrawer();

    // Toggle view panels
    const views = document.querySelectorAll(".view-panel");
    views.forEach(view => {
      if (view.id === viewId) {
        view.style.display = "block";
        // Force reflow for CSS transition
        view.getBoundingClientRect();
        view.classList.add("active");
      } else {
        view.classList.remove("active");
        view.style.display = "none";
      }
    });

    // Update desktop nav links
    const desktopLinks = document.querySelectorAll(".nav-menu .nav-link");
    desktopLinks.forEach(link => {
      const href = link.getAttribute("href");
      if (href === hash) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Update mobile nav links
    const mobileLinks = document.querySelectorAll(".mobile-drawer .mobile-link");
    mobileLinks.forEach(link => {
      const href = link.getAttribute("href");
      if (href === hash) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Scroll to top of page smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.addEventListener("hashchange", handleRoute);

  // ── 3. ACCESSIBLE MOBILE NAVIGATION DRAWER ──
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function openMobileDrawer() {
    if (hamburgerBtn && mobileDrawer) {
      hamburgerBtn.classList.add("open");
      hamburgerBtn.setAttribute("aria-expanded", "true");
      mobileDrawer.classList.add("open");
      mobileDrawer.setAttribute("aria-hidden", "false");
    }
  }

  function closeMobileDrawer() {
    if (hamburgerBtn && mobileDrawer) {
      hamburgerBtn.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
      mobileDrawer.classList.remove("open");
      mobileDrawer.setAttribute("aria-hidden", "true");
    }
  }

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = hamburgerBtn.classList.contains("open");
      if (isOpen) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    // Close mobile drawer when clicking a link
    const mobileLinks = mobileDrawer.querySelectorAll(".mobile-link");
    mobileLinks.forEach(link => {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  // ── 4. TYPEWRITER EFFECT FOR HERO ──
  const typedTarget = document.getElementById("typedRoles");
  if (typedTarget) {
    const roles = [
      "Cybersecurity Researcher_",
      "DevSecOps Engineer_",
      "Cloud Security Specialist_",
      "Ethical Hacker_",
      "Security Tool Developer_"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeLoop() {
      const currentRole = roles[roleIdx];
      if (!isDeleting) {
        typedTarget.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === currentRole.length) {
          isDeleting = true;
          setTimeout(typeLoop, 2200);
          return;
        }
      } else {
        typedTarget.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      }
      setTimeout(typeLoop, isDeleting ? 30 : 60);
    }
    typeLoop();
  }

  // ── 5. INTERACTIVE NETWORK SYSTEM CANVAS ENGINE ──
  const nodesCanvas = document.getElementById("nodesCanvas");
  let nodesCtx = null;
  let nodesAnimationId = null;

  if (nodesCanvas) {
    nodesCtx = nodesCanvas.getContext("2d");
    let nodes = [];
    const maxNodes = 40;
    const connectionDist = 110;
    let mouse = { x: null, y: null, active: false };

    function resizeCanvas() {
      const rect = nodesCanvas.parentElement.getBoundingClientRect();
      nodesCanvas.width = rect.width;
      nodesCanvas.height = rect.height;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Node {
      constructor(canvasWidth, canvasHeight) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1.5;
        this.baseX = this.x;
        this.baseY = this.y;
      }

      update(canvasWidth, canvasHeight) {
        // Move nodes
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > canvasWidth) this.vx *= -1;
        if (this.y < 0 || this.y > canvasHeight) this.vy *= -1;

        // Mouse interaction (repulsion & lock connections)
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.hypot(dx, dy);
          
          if (distance < 120) {
            const force = (120 - distance) / 120;
            const angle = Math.atan2(dy, dx);
            this.x -= Math.cos(angle) * force * 1.5;
            this.y -= Math.sin(angle) * force * 1.5;
          }
        }
      }

      draw() {
        nodesCtx.beginPath();
        nodesCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        // Emerald dot in dark mode, darker emerald in light mode
        nodesCtx.fillStyle = document.body.classList.contains("dark-mode") ? "#10b981" : "#059669";
        nodesCtx.fill();
      }
    }

    // Initialize nodes
    for (let i = 0; i < maxNodes; i++) {
      nodes.push(new Node(nodesCanvas.width, nodesCanvas.height));
    }

    function animateNodes() {
      nodesCtx.clearRect(0, 0, nodesCanvas.width, nodesCanvas.height);

      const canvasWidth = nodesCanvas.width;
      const canvasHeight = nodesCanvas.height;

      // Draw connection lines
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update(canvasWidth, canvasHeight);
        nodes[i].draw();

        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDist) {
            const alpha = (connectionDist - dist) / connectionDist;
            nodesCtx.beginPath();
            nodesCtx.moveTo(nodes[i].x, nodes[i].y);
            nodesCtx.lineTo(nodes[j].x, nodes[j].y);
            
            const isDark = document.body.classList.contains("dark-mode");
            nodesCtx.strokeStyle = isDark 
              ? `rgba(6, 182, 212, ${alpha * 0.18})` 
              : `rgba(8, 145, 178, ${alpha * 0.12})`;
            nodesCtx.lineWidth = 1;
            nodesCtx.stroke();
          }
        }

        // Draw connections to mouse
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - nodes[i].x;
          const dy = mouse.y - nodes[i].y;
          const dist = Math.hypot(dx, dy);

          if (dist < 130) {
            const alpha = (130 - dist) / 130;
            nodesCtx.beginPath();
            nodesCtx.moveTo(nodes[i].x, nodes[i].y);
            nodesCtx.lineTo(mouse.x, mouse.y);
            nodesCtx.strokeStyle = `rgba(16, 185, 129, ${alpha * 0.25})`;
            nodesCtx.lineWidth = 1;
            nodesCtx.stroke();
          }
        }
      }

      nodesAnimationId = requestAnimationFrame(animateNodes);
    }

    nodesCanvas.addEventListener("mousemove", (e) => {
      const rect = nodesCanvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });

    nodesCanvas.addEventListener("mouseleave", () => {
      mouse.active = false;
      mouse.x = null;
      mouse.y = null;
    });

    animateNodes();
  }

  // ── 6. INTERACTIVE TIMELINE Milestones ──
  const timelineMilestones = document.getElementById("timelineMilestones");
  const timelineDetailCard = document.getElementById("timelineDetailCard");

  const timelineDetails = [
    {
      role: "Cybersecurity Intern",
      meta: "Maharashtra, India · 2024",
      bullets: [
        "Conducted vulnerability assessments and penetration testing to identify and mitigate infrastructure security risks.",
        "Collaborated with a team of 7 professionals to implement robust security controls and enhance system integrity.",
        "Developed and documented cybersecurity policy documentation supporting compliance and risk management.",
        "Analyzed security incidents and provided actionable recommendations to prevent breach vectors."
      ]
    },
    {
      role: "B.Tech — CSE (Cybersecurity)",
      meta: "Rajadhani Institute of Technology, Thiruvananthapuram, IN · 2022 — 2026",
      bullets: [
        "Comprehensive degree program focusing on network security protocols, ethical hacking methodology, secure software architecture, cryptography, and cloud computing principles.",
        "Studied advanced subjects including threat modeling, container security audits, automated pipeline controls, and system penetration mechanisms."
      ]
    }
  ];

  function loadTimelineMilestone(index) {
    const detail = timelineDetails[index];
    const roleElem = document.getElementById("timelineDetailRole");
    const metaElem = document.getElementById("timelineDetailMeta");
    const bulletsElem = document.getElementById("timelineDetailBullets");

    if (roleElem && metaElem && bulletsElem && detail) {
      roleElem.textContent = detail.role;
      metaElem.textContent = detail.meta;
      bulletsElem.innerHTML = detail.bullets.map(b => `<li>${b}</li>`).join("");
    }
  }

  if (timelineMilestones && timelineDetailCard) {
    const milestones = timelineMilestones.querySelectorAll(".timeline-milestone-marker");
    milestones.forEach((marker, index) => {
      marker.addEventListener("click", () => {
        milestones.forEach(m => m.classList.remove("active"));
        marker.classList.add("active");
        loadTimelineMilestone(index);
      });
    });

    // Load first milestone initially
    loadTimelineMilestone(0);
  }

  // ── 7. SECURITY CONTROL CENTER (TAB SYSTEM, TERMINAL & SIMULATOR) ──
  const tabButtons = document.querySelectorAll(".tab-trigger-btn");
  const tabViews = document.querySelectorAll(".tab-view-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      tabViews.forEach(v => v.classList.remove("active"));

      btn.classList.add("active");
      const activeTabId = btn.getAttribute("data-tab");
      const activeView = document.getElementById(activeTabId);
      if (activeView) activeView.classList.add("active");
    });
  });

  // Terminal CLI Shell Logic
  const termInput = document.getElementById("termInput");
  const termBody = document.getElementById("termBody");

  if (termInput && termBody) {
    const shellCommands = {
      help: `Available commands:<br>
      - <span style="color:var(--accent-cyan)">whoami</span>  : Display professional identity profile<br>
      - <span style="color:var(--accent-cyan)">skills</span>  : List core technical capabilities matrix<br>
      - <span style="color:var(--accent-cyan)">projects</span>: List flagship security systems built<br>
      - <span style="color:var(--accent-cyan)">certs</span>   : List professional industry credentials<br>
      - <span style="color:var(--accent-cyan)">scan</span>    : Run a local cybersecurity audit audit check<br>
      - <span style="color:var(--accent-cyan)">clear</span>   : Clear the terminal logs console`,
      
      whoami: `[IDENTITY AUDIT]<br>
      <span style="color:var(--accent-emerald)">Hafiz Shamnad</span> — Cybersecurity Researcher & DevSecOps Engineer.<br>Specialized in Container Security, Cloud Security Infrastructure, and Pentesting.`,
      
      skills: `[CAPABILITIES MATRIX]<br>
      - <span style="color:var(--accent-cyan)">Offensive Security:</span> Pentesting, VA/PT, Metasploit, Burp Suite Professional, Nmap<br>
      - <span style="color:var(--accent-cyan)">DevSecOps:</span> SentinelDock container scan controls, Trivy scans, Docker audits, Bash scripting<br>
      - <span style="color:var(--accent-cyan)">Languages:</span> Python, Java, C, React.js, Flask APIs, SQL`,
      
      projects: `[ENGINEERING ARCHIVES]<br>
      1. <span style="color:var(--accent-emerald)">SentinelDock</span> — Container Security Scan & Audit Controls Tool<br>
      2. <span style="color:var(--accent-emerald)">Project-X</span> — Next-Gen CTF & Security Sandbox Platform<br>
      3. <span style="color:var(--accent-emerald)">TICS (Tronics)</span> — Git-inspired VCS written in C<br>
      4. <span style="color:var(--accent-emerald)">Phishing Detector</span> — AI/ML semantic email threat classifier`,
      
      certs: `[VERIFIED CREDENTIALS]<br>
      - <span style="color:var(--accent-emerald)">CEH v13 AI</span> (EC-Council, 2026)<br>
      - <span style="color:var(--accent-emerald)">Certified Penetration Tester (CPT)</span> (Red Team Hackers Academy, 2025)<br>
      - <span style="color:var(--accent-emerald)">Google Cybersecurity Professional</span> (Google, 2024)`
    };

    termInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const cmd = termInput.value.trim().toLowerCase();
        termInput.value = "";
        if (cmd === "") return;

        // Print input line
        const inputLine = document.createElement("div");
        inputLine.className = "terminal-line-output";
        inputLine.innerHTML = `<span style="color:var(--accent-emerald)">visitor@hafiz-shamnad:~$</span> <span style="color:var(--accent-cyan)">${cmd}</span>`;
        termBody.appendChild(inputLine);

        const respLine = document.createElement("div");
        respLine.className = "terminal-line-output";

        if (cmd === "clear") {
          // Clear and recreate welcome
          termBody.innerHTML = `<div class="terminal-line-output" style="color:var(--accent-emerald)">Welcome to Hafiz Shamnad's Cyber Security Terminal CLI v4.0!</div><div class="terminal-line-output">Type '<span style="color:var(--accent-cyan)">help</span>' to list active terminal commands.</div>`;
          return;
        } else if (cmd === "scan") {
          runLocalScan(respLine);
        } else if (shellCommands[cmd]) {
          respLine.innerHTML = shellCommands[cmd];
          termBody.appendChild(respLine);
        } else {
          respLine.innerHTML = `Command not recognized: '<span style="color:var(--accent-rose)">${cmd}</span>'. Type '<span style="color:var(--accent-cyan)">help</span>' to check commands.`;
          termBody.appendChild(respLine);
        }

        termBody.scrollTop = termBody.scrollHeight;
      }
    });

    function runLocalScan(respLine) {
      termInput.disabled = true;
      respLine.innerHTML = `<span style="color:var(--accent-amber)">[+] Initializing local loopback port diagnostic...</span>`;
      termBody.appendChild(respLine);

      const scanSteps = [
        `[+] Resolving container interfaces on host 127.0.0.1...`,
        `[+] Trivy Scan: auditing SentinelDock images [SECURE]`,
        `[+] Inspecting active certificates: TLS 1.3 matched.`,
        `<span style="color:var(--accent-emerald)">[SUCCESS] Audited localhost. 0 vulnerability alerts detected.</span>`
      ];

      let step = 0;
      const interval = setInterval(() => {
        if (step < scanSteps.length) {
          const stepLine = document.createElement("div");
          stepLine.className = "terminal-line-output";
          stepLine.innerHTML = scanSteps[step];
          termBody.appendChild(stepLine);
          termBody.scrollTop = termBody.scrollHeight;
          step++;
        } else {
          clearInterval(interval);
          termInput.disabled = false;
          termInput.focus();
        }
      }, 700);
    }

    // Quick Command Buttons
    document.querySelectorAll(".quick-cmd-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-cmd");
        if (cmd) {
          termInput.value = cmd;
          termInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        }
      });
    });
  }

  // DevSecOps Auditor Simulator Engine
  const auditStartBtn = document.getElementById("auditStartBtn");
  const auditUrlInput = document.getElementById("auditUrlInput");
  const auditProgressFill = document.getElementById("auditProgressFill");
  const auditLogConsole = document.getElementById("auditLogConsole");
  const auditResultBox = document.getElementById("auditResultBox");

  if (auditStartBtn && auditUrlInput && auditLogConsole) {
    auditStartBtn.addEventListener("click", () => {
      const targetHost = auditUrlInput.value.trim() || "https://secure-api.internal";
      auditStartBtn.disabled = true;
      auditStartBtn.textContent = "Scanning Host...";
      if (auditProgressFill) {
        auditProgressFill.style.width = "0%";
        auditProgressFill.setAttribute("aria-valuenow", "0");
      }
      if (auditResultBox) auditResultBox.style.display = "none";

      auditLogConsole.innerHTML = `<div class="terminal-line-output"><span style="color:var(--accent-cyan)">[INIT]</span> Establishing secure socket query: <b>${targetHost}</b></div>`;

      const auditLogs = [
        { pct: "20%", text: "[+] Resolving target server DNS pointers..." },
        { pct: "40%", text: "[+] Querying container daemon vulnerabilities (Trivy Engine audit)..." },
        { pct: "60%", text: "[+] Inspecting HSTS configuration & certificate SSL suites..." },
        { pct: "85%", text: "[+] Parsing security headers: CSP compliance validated." },
        { pct: "100%", text: "<span style='color:var(--accent-emerald)'>[+] SECURITY AUDIT COMPLETE: Compliance benchmarks satisfied. Zero flaws detected.</span>" }
      ];

      let stepIdx = 0;
      const interval = setInterval(() => {
        if (stepIdx < auditLogs.length) {
          if (auditProgressFill) {
            auditProgressFill.style.width = auditLogs[stepIdx].pct;
            auditProgressFill.setAttribute("aria-valuenow", parseInt(auditLogs[stepIdx].pct));
          }
          const logLine = document.createElement("div");
          logLine.className = "terminal-line-output";
          logLine.innerHTML = auditLogs[stepIdx].text;
          auditLogConsole.appendChild(logLine);
          auditLogConsole.scrollTop = auditLogConsole.scrollHeight;
          stepIdx++;
        } else {
          clearInterval(interval);
          auditStartBtn.disabled = false;
          auditStartBtn.textContent = "Run Security Audit";
          if (auditResultBox) {
            auditResultBox.style.display = "block";
            // Scroll result box into viewport slightly if needed
          }
        }
      }, 750);
    });
  }

  // ── 8. PROJECTS SEARCH & CATEGORY FILTERING ──
  const projectSearchInput = document.getElementById("projectSearchInput");
  const projectFilterBtns = document.querySelectorAll(".projects-filter-btn");
  const projectGrid = document.getElementById("projectsGrid");
  const projectsHeaderStats = document.getElementById("projectsHeaderStats");

  function filterProjects() {
    const activeBtn = document.querySelector(".projects-filter-btn.active");
    const activeFilter = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
    const searchQuery = projectSearchInput ? projectSearchInput.value.trim().toLowerCase() : "";

    let matchCount = 0;
    const projectCards = document.querySelectorAll(".project-showcase-card");

    projectCards.forEach(card => {
      const cardCategory = card.getAttribute("data-category") || "";
      const cardTitle = (card.querySelector(".project-title")?.textContent || "").toLowerCase();
      const cardDesc = (card.querySelector(".project-desc")?.textContent || "").toLowerCase();

      const matchesCategory = activeFilter === "all" || cardCategory === activeFilter;
      const matchesSearch = searchQuery === "" || cardTitle.includes(searchQuery) || cardDesc.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = "flex";
        matchCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (projectsHeaderStats) {
      projectsHeaderStats.textContent = `Showing ${matchCount} Cybersecurity & Development projects`;
    }
  }

  projectFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      projectFilterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterProjects();
    });
  });

  if (projectSearchInput) {
    projectSearchInput.addEventListener("input", filterProjects);
  }

  // ── 9. SLIDE-OUT CASE STUDY DETAIL DRAWER ──
  const projectDrawer = document.getElementById("projectDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");

  const projectDetailsDB = {
    "sentineldock": {
      title: "SentinelDock — Container Security Scanner",
      category: "Cybersecurity · DevSecOps",
      description: "SentinelDock is a container security toolkit designed to integrate Trivy vulnerability scanning, real-time Docker runtime audits, and automated policy verification. It secures development builds before deployment.",
      architecture: "The toolkit automates non-blocking container audits inside GitHub pipelines. It parses image configurations for OS vulnerabilities and applies kernel-level isolation rules to container execution configurations.",
      techStack: ["Python", "Docker API", "Trivy Engine", "Flask API", "Bash CLI"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "project-x": {
      title: "Project-X — Next-Gen CTF Platform",
      category: "Platform · CTF Sandbox",
      description: "A specialized CTF platform engineered to run web security labs. It features sandboxed attack containers, a live dashboard, and automated flag verification.",
      architecture: "Deploying user instances dynamically inside isolated subnets, the system verifies flags cryptographic hashes to block cheating vectors, logging telemetry for analysis.",
      techStack: ["React.js", "Node.js", "Express.js", "Docker Engine", "MongoDB"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "tics": {
      title: "TICS (Tronics) — Minimal C Version Control System",
      category: "Development · Research",
      description: "A lightweight version control architecture written in pure C, designed specifically to track code, IoT hardware logs, and structural CAD metadata.",
      architecture: "Utilizes POSIX file API and custom SHA-256 block hashing functions. It generates commit tree diff files and registers changes in modular local indexing structures.",
      techStack: ["C Language", "POSIX API", "SHA-256 Hashing", "Linux Kernel Core"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "synq": {
      title: "Synq — Collaborative Platform for Builders",
      category: "Development · Production App",
      description: "A collaboration network connecting technology inventors, developers, and startup sponsors, featuring code synchronization rooms and secure chats.",
      architecture: "Constructed with web sockets for real-time channels, SQL transactions support professional connection mappings, and data transmission relies on TLS encryption.",
      techStack: ["React.js", "Express.js", "PostgreSQL", "Socket.io", "TLS Shield"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "phishing-detector": {
      title: "AI Phishing Email Threat Detector",
      category: "Cybersecurity · Artificial Intelligence",
      description: "Machine learning classifier designed to analyze MIME email headers, URL components, and body semantics to identify sophisticated phishing vectors.",
      architecture: "A TF-IDF parsing model tokenizes textual strings, scoring features against Scikit-Learn algorithms, and routes suspicious queries to incident response logs.",
      techStack: ["Python 3.x", "Scikit-Learn", "TF-IDF Vectorizer", "Flask REST API"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "secureballot": {
      title: "SecureBallot — Blockchain Voting",
      category: "Blockchain · Security Audit",
      description: "A decentralized consensus system built to handle digital voting protocols, guaranteeing auditing transparency and immutable ledger ledgers.",
      architecture: "Engineered using Solidity smart contracts to verify identity proofs without compromising anonymized vote records. Smart contracts are verified against Slither frameworks.",
      techStack: ["Solidity Smart Contracts", "Ethereum Ledger", "Web3.js Interface"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "vaultify": {
      title: "Vaultify — Cryptographic Password Manager",
      category: "Cybersecurity · Java App",
      description: "Secure local desktop password manager vault configured with master secret PBKDF2 keys and local database file AES-256 CBC encryption.",
      architecture: "Applies salt derivation keys via Java cryptography providers, storing records inside localized XML databases while enforcing strict RAM overwrite actions on logout.",
      techStack: ["Java Standard", "Swing Desktop UI", "PBKDF2 Salt Derivation", "AES-256 CBC"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "packet-monitor": {
      title: "GUI Network Traffic Analyzer",
      category: "Network Security · Desktop Utility",
      description: "GUI traffic packet inspection tool built to sniff local adapter connections, providing protocol parsing and packet metadata logging.",
      architecture: "Leverages PyShark wrappers to pipe system interfaces, breaking down Ethernet frames, TCP/IP parameters, and DNS records into structured dashboard widgets.",
      techStack: ["Python 3.x", "PyShark Engine", "Tkinter GUI framework", "Wireshark Core"],
      github: "https://github.com/Hafiz-shamnad"
    },
    "url-analyzer": {
      title: "URL Security Handshake Analyzer",
      category: "Web Security · Application",
      description: "Web application configured to perform real-time domain scanning, identifying blacklisted names, invalid SSL parameters, and malicious redirection logic.",
      architecture: "Inspects target domain DNS settings and certificate validation trees. Flask workers parse response headers for CSP/HSTS rules and return rating statistics.",
      techStack: ["React.js Frontend", "Flask backend api", "REST Web Query"],
      github: "https://github.com/Hafiz-shamnad"
    }
  };

  function openProjectDrawer(projectId) {
    const data = projectDetailsDB[projectId];
    if (!data) return;

    // Map DOM elements
    const titleElem = document.getElementById("drawerProjectTitle");
    const catElem = document.getElementById("drawerProjectCategory");
    const descElem = document.getElementById("drawerProjectDescription");
    const archElem = document.getElementById("drawerProjectArchitecture");
    const techElem = document.getElementById("drawerProjectTechStack");
    const githubLink = document.getElementById("drawerGithubLink");

    if (titleElem) titleElem.textContent = data.title;
    if (catElem) catElem.textContent = data.category;
    if (descElem) descElem.textContent = data.description;
    if (archElem) archElem.textContent = data.architecture;
    if (githubLink) githubLink.href = data.github;
    if (techElem) {
      techElem.innerHTML = data.techStack.map(t => `<span class="project-chip-tag">${t}</span>`).join("");
    }

    if (projectDrawer && drawerBackdrop) {
      projectDrawer.classList.add("open");
      projectDrawer.setAttribute("aria-hidden", "false");
      drawerBackdrop.classList.add("open");
      drawerBackdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden"; // Lock page scroll
    }
  }

  function closeProjectDrawer() {
    if (projectDrawer && drawerBackdrop) {
      projectDrawer.classList.remove("open");
      projectDrawer.setAttribute("aria-hidden", "true");
      drawerBackdrop.classList.remove("open");
      drawerBackdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = ""; // Restore page scroll
    }
  }

  // Attach card event listeners
  document.querySelectorAll(".project-showcase-card").forEach(card => {
    card.addEventListener("click", () => {
      const pid = card.getAttribute("data-id");
      if (pid) openProjectDrawer(pid);
    });
  });

  if (drawerCloseBtn && drawerBackdrop) {
    drawerCloseBtn.addEventListener("click", closeProjectDrawer);
    drawerBackdrop.addEventListener("click", closeProjectDrawer);
  }

  // Keyboard navigation: Close drawer with Escape key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectDrawer();
      closeMobileDrawer();
    }
  });

  // ── 10. INTERACTIVE VAULT CTF MINI-GAME ENGINE ──
  const ctfStageNumber = document.getElementById("ctfStageNumber");
  const ctfPromptText = document.getElementById("ctfPromptText");
  const ctfCodeSnippet = document.getElementById("ctfCodeSnippet");
  const ctfAnswerInput = document.getElementById("ctfAnswerInput");
  const ctfSubmitBtn = document.getElementById("ctfSubmitBtn");
  const ctfFeedback = document.getElementById("ctfFeedback");
  const ctfHintBtn = document.getElementById("ctfHintBtn");
  const ctfHintBox = document.getElementById("ctfHintBox");
  const ctfChallengeCard = document.getElementById("ctfChallengeCard");
  const ctfVictoryCard = document.getElementById("ctfVictoryCard");

  if (ctfSubmitBtn && ctfAnswerInput) {
    const ctfPuzzles = [
      {
        stage: 1,
        prompt: "Intercepted Base64 encoded payload. Decode it to reveal the secret access token:",
        snippet: "U0VDUkVUX1RPS0VOXzIwMjY=",
        answer: "SECRET_TOKEN_2026",
        hint: "This payload is standard Base64. Try using browser console command `atob('U0VDUkVUX1RPS0VOXzIwMjY=')`!"
      },
      {
        stage: 2,
        prompt: "Identify the hashing algorithm used for the following 32-character hexadecimal digest:",
        snippet: "5d41402abc4b2a76b9719d911017c592",
        answer: "MD5",
        hint: "Produces a 128-bit (16-byte) hash value, represented as a 32-digit hexadecimal number."
      },
      {
        stage: 3,
        prompt: "Which crucial HTTP security response header prevents Clickjacking attacks by constraining iframe embedding?",
        snippet: "Header Key: X-______-Options",
        answer: "FRAME",
        hint: "The header is `X-Frame-Options` (e.g. DENY or SAMEORIGIN)."
      }
    ];

    let currentStage = 0;

    function renderCTFStage() {
      if (currentStage >= ctfPuzzles.length) {
        if (ctfChallengeCard) ctfChallengeCard.style.display = "none";
        if (ctfVictoryCard) ctfVictoryCard.style.display = "block";
        return;
      }

      const p = ctfPuzzles[currentStage];
      if (ctfStageNumber) ctfStageNumber.textContent = `STAGE ${p.stage} / 3`;
      if (ctfPromptText) ctfPromptText.textContent = p.prompt;
      if (ctfCodeSnippet) ctfCodeSnippet.textContent = p.snippet;
      if (ctfAnswerInput) ctfAnswerInput.value = "";
      if (ctfFeedback) ctfFeedback.innerHTML = "";
      if (ctfHintBox) {
        ctfHintBox.style.display = "none";
        ctfHintBox.textContent = p.hint;
      }
    }

    ctfSubmitBtn.addEventListener("click", () => {
      const answer = ctfAnswerInput.value.trim().toUpperCase();
      const target = ctfPuzzles[currentStage].answer.toUpperCase();

      if (answer === target) {
        if (ctfFeedback) {
          ctfFeedback.innerHTML = `<span style="color:var(--accent-emerald)">✔ ACCESS CONFIRMED! Correct key decoded. Initiating next stage...</span>`;
        }
        currentStage++;
        setTimeout(renderCTFStage, 1300);
      } else {
        if (ctfFeedback) {
          ctfFeedback.innerHTML = `<span style="color:var(--accent-rose)">✖ ACCESS DENIED! Incorrect signature key value. Try again.</span>`;
        }
      }
    });

    if (ctfHintBtn && ctfHintBox) {
      ctfHintBtn.addEventListener("click", () => {
        const isHidden = ctfHintBox.style.display === "none" || ctfHintBox.style.display === "";
        ctfHintBox.style.display = isHidden ? "block" : "none";
      });
    }

    renderCTFStage();
  }

  // ── 11. CONTACT FORM HANDLER & ACCORDION ──
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigator.clipboard.writeText("connectme.hafiz@gmail.com").then(() => {
        copyEmailBtn.textContent = "Copied!";
        copyEmailBtn.style.color = "var(--accent-emerald)";
        copyEmailBtn.style.borderColor = "var(--accent-emerald)";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
          copyEmailBtn.style.color = "";
          copyEmailBtn.style.borderColor = "";
        }, 2000);
      });
    });
  }

  // Contact Form Submission Handler
  const contactForm = document.getElementById("contactForm");
  const formToast = document.getElementById("formToast");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");

  if (contactForm && formToast && contactSubmitBtn) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !email || !message) {
        formToast.style.color = "var(--accent-rose)";
        formToast.textContent = "Please fill in all required (*) fields.";
        return;
      }

      // Simple email validation pattern
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formToast.style.color = "var(--accent-rose)";
        formToast.textContent = "Please enter a valid email address.";
        return;
      }

      // Lock buttons
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = "Transmitting message...";
      formToast.style.color = "var(--accent-cyan)";
      formToast.textContent = "Sending request packets...";

      setTimeout(() => {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = "Transmit Message";
        formToast.style.color = "var(--accent-emerald)";
        formToast.textContent = "✔ Message transmitted! Thank you, Hafiz will respond shortly.";
        contactForm.reset();
      }, 1500);
    });
  }

  // FAQ Accordion Toggles
  const accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach(item => {
    item.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      accordionItems.forEach(i => i.classList.remove("active"));
      if (!isActive) item.classList.add("active");
    });
  });

  // ── 12. INITIALIZATION ──
  window.addEventListener("DOMContentLoaded", () => {
    initTheme();

    // Set initial route pointing to home hash if empty
    if (!window.location.hash) {
      window.location.hash = "#/";
    } else {
      handleRoute();
    }
  });

})();