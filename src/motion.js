const profile = require("./profile.json");
const registered = {
  43476: require("react/jsx-runtime"),
  71645: require("react"),
};
const components = {};
function declare(ids, setup) {
  for (const id of ids) components[id] = setup;
}
function load(id) {
  if (registered[id]) return registered[id];
  if (!components[id]) throw new Error("Module " + id + " is missing");
  const mod = (registered[id] = {});
  components[id]({
    i: load,
    s(list, k = id) {
      let ns = (registered[k] ||= {});
      for (let j = 0; j < list.length;) {
        const name = list[j++],
          flag = list[j++];
        if (flag === 0) ns[name] = list[j++];
        else Object.defineProperty(ns, name, { get: flag, enumerable: true });
      }
    },
  });
  return mod;
}
module.exports = load;

declare([6315, 43559], (e) => {
  let a = profile.person;
  function t() {
    return 4;
  }
  e.s(
    [
      "E",
      0,
      profile.technologies,
      "d",
      0,
      profile.education,
      "g",
      0,
      profile.experience,
      "i",
      0,
      profile.numbers,
      "M",
      0,
      a,
      "h",
      0,
      t,
    ],
    43559,
  );
  let i = t(),
    n =
      [
        "Zero",
        "One",
        "Two",
        "Three",
        "Four",
        "Five",
        "Six",
        "Seven",
        "Eight",
        "Nine",
        "Ten",
      ][i] ?? String(i),
    s = {
      en: {
        "meta.title": "DANISH — Software Engineer & Developer",
        "meta.description":
          "Explore my web, mobile and computer vision projects. I’m Danish Ali, a software engineer in Pakistan.",
        "meta.ogAlt":
          "Hi, I’m DANISH, fullstack developer — the DANISH mascot says hello",
        "work.shot": "Interface concept",
        "nav.home": "Home",
        "nav.work": "Work",
        "nav.talk": "Let’s talk",
        "nav.about": "About",
        "nav.contact": "Contact",
        "nav.projects": "All projects",
        "nav.blog": "Blog",
        "nav.theme": "Switch light or dark mode",
        "nav.sound": "Sounds",
        "nav.music": "Music",

        "a11y.skip": "Skip to content",
        "hero.eyebrow": "Hi, I’m DANISH — a",
        "hero.side": "Backend / Frontend / Ops",
        "hero.hello": "Welcome! I’m Tejo, DANISH’s sidekick.",
        "hero.line1": "Developer",
        "hero.line2": "who ships",
        "hero.line3": "systems.",
        "hero.lead":
          "I build web and mobile apps, from a Flutter community app to a business dashboard.",
        "hero.ctaWork": "See the work",
        "hero.ctaCv": "Download CV",
        "intro.text":
          "I’m Danish Ali, a software engineering graduate from Pakistan. I started building mobile screens at Xpertspot. Since then I’ve worked on a business dashboard, a Flutter app and computer vision demos.",
        "intro.strong":
          "I like building software that makes a complicated task feel simple.",
        "intro.clients": "Tools I use",
        "intro.alt": "DANISH against a blue sky",
        "stat.years": "Years at university",
        "stat.projects": "Selected projects",
        "stat.sso": "Mobile frameworks",
        "work.eyebrow": "Selected work",
        "work.title": "Web, mobile and AI projects I’ve worked on.",
        "work.open": "Read case study",
        "work.prev": "Previous project",
        "work.next": "Next project",
        "work.hint": "Drag, swipe or use the arrow keys",
        "work.carousel": "Projects",
        "work.visit": "Visit site",
        "work.preview": "Live preview",
        "work.private": "Final year project",
        "work.problem": "The problem",
        "work.approach": "What I did",
        "work.stack": "Stack",
        "work.all": "Browse all projects",
        "projects.title": "All Projects",
        "projects.eyebrow": "Archive & Case Studies",
        "projects.lead":
          "Business tools, mobile interfaces and experiments with computer vision.",
        "projects.search": "Search projects...",
        "projects.all": "All",
        "projects.filterAria": "Filter projects by discipline",
        "projects.results": "Showing {n} projects",
        "projects.resultsSingle": "Showing 1 project",
        "projects.emptyTitle": "No matching projects",
        "projects.emptyDesc":
          "No projects found matching your search or filters. Try adjusting your keywords or clearing the filter.",
        "projects.clearFilters": "Clear all filters",
        "projects.backHome": "Back to Home",
        "projects.home": "Home",
        "projects.viewCase": "Case study",
        "projects.totalBadge": "shown here",
        "projects.moreNote":
          "The interface previews illustrate each project. Want to see how a feature works?",
        "projects.moreAsk": "Let’s talk",
        "projects.viewGrid": "Grid",
        "projects.viewTable": "Table",
        "projects.viewMode": "Switch view mode",
        "projects.colProject": "Project",
        "projects.colClient": "Client",
        "projects.colCategory": "Category",
        "projects.colDiscipline": "Discipline",
        "projects.colStack": "Tech Stack",
        "projects.colYear": "Year",
        "about.meta.title": "About DANISH — Software Engineer",
        "about.meta.description":
          "My path from science to software engineering, from my first internship to my final year project.",
        "about.eyebrow": "About",
        "about.title": "About me",
        "about.photoAlt": "DANISH in sunglasses among the clouds",
        "about.lead": "I turn slow work into simple systems.",
        "about.back": "See the work",
        "note.about": "the person behind the code",
        "contactPage.meta.title": "Contact DANISH — Hire a Fullstack Developer",
        "contactPage.meta.description":
          "Talk to DANISH about a website, a web app, an internal system or a remote role. WhatsApp or email, with a reply within 24 hours.",
        "contactPage.eyebrow": "Contact",
        "contactPage.title": "Let’s talk",
        "contactPage.lead": "Tell me what you’re working on.",
        "contactPage.ways": "Ways to reach me",
        "contactPage.waTitle": "WhatsApp",
        "contactPage.waText":
          "The fastest way. Send a short note about the project and a good time to talk.",
        "contactPage.mailTitle": "Email",
        "contactPage.mailText":
          "Better for briefs, files and longer questions. Same reply time.",
        "contactPage.socialTitle": "Elsewhere",
        "contactPage.socialText":
          "Code, writing and the odd behind-the-scenes post.",
        "contactPage.reply": "Reply within 24 hours",
        "contactPage.based": "Based in Pakistan, working worldwide",
        "contactPage.back": "Back to Home",
        "note.contactPage": "yes, I read every message",
        "projects.meta.title": "Projects by DANISH — Fullstack Developer",
        "projects.meta.description":
          "Case studies by DANISH, fullstack developer and software engineer: client systems, internal platforms, AI workflows and open-source tools.",
        "work.close": "Close",
        "work.client": "Client",
        "work.year": "Year",
        "case.meta.suffix": "Case study by DANISH",
        "case.more": "More case studies",
        "case.cta": "Want something like this built?",
        "note.hl": "the numbers I'm proudest of",
        "note.hire": "yes, the one replying is really me",
        "note.how": "fixed price. no surprise invoices.",
        "note.contact": "I read every message myself",
        "note.projects": "every card here, I built",
        "note.services": "sample prices · ask for a quote",
        "note.blog": "a few notes on building for the web",
        "exp.eyebrow": "Experience",
        "hl.eyebrow": "A few numbers",
        "hl.title": "What the work added up to.",
        "hire.eyebrow": "Hire me",
        "hire.title": "Need something built?",
        "hire.lead":
          "You’ll work with me from the first sketch to the final handover. Tell me what your team needs to do, and we can start with the hardest part.",
        "hire.proof": "Like",
        "hire.s1.tag": "Web apps",
        "hire.s1.title": "Internal systems & dashboards",
        "hire.s1.text":
          "Bring user accounts, permissions and day-to-day tasks together in a dashboard built around your team.",
        "hire.s2.tag": "AI & image analysis",
        "hire.s2.title": "Computer vision demos",
        "hire.s2.text":
          "Try a model from a simple web interface and see how its predictions line up with the source image.",
        "hire.s3.tag": "Websites",
        "hire.s3.title": "Portfolio and business sites",
        "hire.s3.text":
          "Invite visitors to explore your work with fast pages, responsive layouts and motion that fits the story.",
        "hire.step1": "Tell me what you need",
        "hire.step2": "You get a fixed quote and timeline",
        "hire.step3": "I build it, with an update every week",
        "hire.step4": "Launch, handover, 3 months of bug fixes",
        "hire.how.1": "From first chat",
        "hire.how.2": "to ",
        "hire.how.em": "launch",
        "hire.how.3": " day.",
        "contact.wa":
          "https://wa.me/923020891417?text=Hi%20DANISH%2C%20I%27d%20like%20to%20discuss%20a%20project.",
        "hire.note":
          "Let’s agree on the scope, budget and timeline before work begins.",
        "hire.services": "See services and prices",
        "nav.services": "Services",
        "blog.title": "Blog",
        "blog.meta.title": "Blog by DANISH: Articles & Guides",
        "blog.eyebrow": "Articles & Guides",
        "blog.open": "Notes on building websites.",
        "blog.lead":
          "Writings on web development, system architecture, performance, and building software in Indonesia.",
        "blog.empty": "No articles published yet.",
        "blog.emptyDesc":
          "Articles are currently being prepared. Check back soon or browse my services.",
        "blog.minRead": "{n} min read",
        "blog.published": "Published",
        "blog.updated": "Updated",
        "blog.toc": "On this page",
        "blog.tags": "Tags",
        "blog.crumbs": "Breadcrumb",

        "blog.related": "Related articles",
        "blog.allPosts": "All articles",
        "blog.back": "Back to blog",
        "blog.cta.title": "Need something like this built?",
        "blog.cta.lead":
          "I design and build fast websites, internal systems, and automation for companies and institutions. Fixed pricing and direct communication.",
        "blog.cta.services": "View services and prices",
        "blog.cta.service": "{service}: scope and prices",
        "blog.servicesTitle": "Want one built?",
        "blog.cta.whatsapp": "Discuss on WhatsApp",
        "blog.read": "Read article",
        "blog.by": "Written by",
        "blog.authorRole": "Software engineer, Pakistan",
        "blog.authorBio":
          "I write practical guides for teams planning their first website, comparing proposals and maintaining a site after launch.",
        "blog.authorMore": "About my services",
        "blog.share": "Share",
        "blog.shareArticle": "Share this article",
        "blog.copyLink": "Copy link",
        "blog.copied": "Link copied",
        "blog.shareMore": "More options",
        "blog.preferred": "Add as a preferred source on Google",
        "blog.preferredLead":
          "Follow DANISH for more articles on planning and building websites.",
        "blog.anchor": "Link to this section",
        "blog.progress": "Reading progress",
        "blog.feed": "RSS feed",
        "blog.backTop": "Back to top",
        "blog.emptyBadge": "In the drafting room",
        "blog.emptyTopics": "Coming up",
        "blog.topic1": "Budgeting for a website in Indonesia",
        "blog.topic2": "How to speed up a landing page for mobile ads",
        "blog.topic3": "Owning your domain, hosting and code",
        "blog.draft": "Draft",
        "blog.emptyProjects": "See the projects",
        "service.articles": "Articles & Guides",
        "service.reading": "Further reading",
        "contact.eyebrow": "Contact",
        "contact.lead":
          "Have a role in mind or a project you’d like to discuss? I’d love to hear from you.",
        "contact.title": "Let's build the next thing.",
        "contact.copy": "Copy email",
        "contact.copied": "Email copied",
        "contact.whatsapp": "Chat on WhatsApp",
        "contact.mail": "Send an email",
        "contact.local": "My local time",
        "footer.built": "DANISH · Software Engineer",
        "footer.landing": "Landing pages",
        "footer.company": "Company websites",
        "home.writing": "From the blog",
        "projects.services": "Need something similar?",
        "strips.servicesLead":
          "Fixed prices, and you talk to the person who builds it.",
        "footer.privacy": "Privacy",
        "privacy.meta.title": "Privacy Policy — DANISH",
        "privacy.meta.description":
          "Privacy and local settings on the DANISH portfolio.",
        "privacy.eyebrow": "Privacy",
        "privacy.title": "Privacy Policy",
        "privacy.lead":
          "How this site remembers your preferences and handles contact links.",
        "privacy.updated": "Last updated: 30 December 2026",
        "note.privacy": "short version: no data sold",
      },
    },
    c = (_locale, pathname = "/") => pathname,
    u = () => "en",
    g = (pathname) => pathname,
    m = "en",
    k = (key) => s.en[key] ?? key,
    b = (e, a) =>
      document.head.querySelector(`meta[name="${e}"]`)?.content ?? a,
    y = (e) => ({
      title: k(b("page-title-key", "meta.title"), e),
      description: k(b("page-desc-key", "meta.description"), e),
      imageAlt: k("meta.ogAlt", e),
    }),
    w = y;
  function S() {
    let a;
    ((function (e = document) {
      let a = (e) => e in s[m] || e in s.en;
      (e.querySelectorAll("[data-i18n]").forEach((e) => {
        let t = e.dataset.i18n;
        t && a(t) && e.textContent !== k(t) && (e.textContent = k(t));
      }),
        e.querySelectorAll("[data-i18n-attr]").forEach((e) => {
          let t = e.dataset.i18nAttr;
          t &&
            t.split(";").forEach((t) => {
              let [i, n] = t.split(":").map((e) => e.trim());
              n &&
                a(n) &&
                e.getAttribute(i) !== k(n) &&
                e.setAttribute(i, k(n));
            });
        }),
        e.querySelectorAll("a[data-locale-href]").forEach((e) => {
          e.href = c(m, e.dataset.localeHref);
        }),
        (document.documentElement.lang = m),
        (function () {
          let e = (e, a, t) =>
              document.head.querySelector(e)?.setAttribute(a, t),
            a = document.querySelector('link[rel="canonical"]'),
            t = new URL(a?.href ?? location.href);
          ((t.pathname = c(m, g(t.pathname))),
            (t.search = ""),
            (t.hash = ""),
            e('link[rel="canonical"]', "href", t.href),
            e('meta[property="og:url"]', "content", t.href));
          let i = w(m);
          for (let [a, t] of ((document.title = i.title),
          [
            ['meta[name="description"]', i.description],
            ['meta[property="og:description"]', i.description],
            ['meta[name="twitter:description"]', i.description],
            ['meta[property="og:title"]', i.title],
            ['meta[name="twitter:title"]', i.title],
            ['meta[property="og:image:alt"]', i.imageAlt],
            ['meta[name="twitter:image:alt"]', i.imageAlt],
          ]))
            e(a, "content", t);
          e('meta[property="og:locale"]', "content", "en_US");
        })());
    })(),
      ((a = new URL(location.href)).pathname = c(m, g(a.pathname))),
      a.searchParams.delete("lang"),
      a.href !== location.href && history.replaceState(history.state, "", a),
      document.dispatchEvent(new CustomEvent("langchange", { detail: m })));
  }
  e.s(
    [
      "K",
      0,
      g,
      "Q",
      0,
      S,

      "l",
      0,
      () => m,
      "V",
      0,
      (e, a) => ({ href: c(e, a), "data-locale-href": a }),
      "M",
      0,
      u,
      "O",
      0,
      (value) =>
        value && typeof value === "object" && "en" in value ? value.en : value,

      "P",
      0,
      (e) => {
        w = e ? (a) => e[a] : y;
      },
      "t",
      0,
      k,
    ],
    6315,
  );
});
declare([11974], (e) => {
  var a = e.i(6315);
  function t(e) {
    let t = (0, a.K)(e.replace(/index\.html$/, "")).replace(/\/?$/, "/");
    return /^\/projects\/[^/]+\/preview\//.test(t) || /\.[a-z0-9]+\/$/i.test(t)
      ? null
      : "/" === t
        ? "home"
        : t.startsWith("/projects/")
          ? "projects"
          : t.startsWith("/services/")
            ? "services"
            : t.startsWith("/blog/")
              ? "blog"
              : "/about/" === t
                ? "about"
                : "/contact/" === t
                  ? "contact"
                  : null;
  }
  let i = null,
    n = null,
    o = null,
    s = !1,
    r = () => {
      s = !0;
    };
  function l(e) {
    return (
      false &&
      e.origin === location.origin &&
      (0, a.M)(e.pathname) === o &&
      null !== t(e.pathname)
    );
  }
  e.s([
    "v",
    0,
    l,
    "R",
    0,
    () => s,
    "b",
    0,
    function (e) {
      let a = new URL(e, location.href);
      l(a) && i
        ? (r(), i(a.pathname + a.search + a.hash))
        : location.assign(a.href);
    },
    "F",
    0,
    r,
    "G",
    0,
    t,
    "k",
    0,
    function (e) {
      let a = new URL(e, location.href);
      n && l(a) && n(a.pathname + a.search);
    },
    "h",
    0,
    function (e) {
      let a = location.hash.startsWith("#project/")
        ? location.hash.slice(9)
        : "";
      a && location.replace(`${e}${encodeURIComponent(a)}/`);
    },
    "S",
    0,
    function (e, a) {
      return (
        (i = (a) => e.push(a)),
        (n = (a) => e.prefetch(a)),
        (o = a),
        () => {
          i = n = o = null;
        }
      );
    },
  ]);
});
declare([7639], (e) => {
  var t = e.i(6315),
    a = e.i(31302),
    i = e.i(43559),
    n = e.i(4084);
  async function o() {
    try {
      (await navigator.clipboard.writeText(i.M.email),
        (0, a.f)((0, t.t)("contact.copied")),
        (0, n.$)("shimmer"),
        (0, n.$)("ding", { volume: 0.7, delay: 0.12 }));
    } catch {
      window.location.href = `mailto:${i.M.email}`;
    }
  }
  e.s([
    "x",
    0,
    o,
    "o",
    0,
    function (e) {
      if (!e) return () => {};
      let a = () => {
        e.textContent = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: i.M.timeZone,
          timeZoneName: "short",
        }).format(new Date());
      };
      a();
      let n = setInterval(a, 3e4);
      return (
        document.addEventListener("langchange", a),
        () => {
          (clearInterval(n), document.removeEventListener("langchange", a));
        }
      );
    },
    "P",
    0,
    function (e) {
      return e
        ? (e.addEventListener("click", o),
          () => e.removeEventListener("click", o))
        : () => {};
    },
  ]);
});

declare([97544, 27094], (e) => {
  e.s(
    [
      "f",
      0,
      function (e = document, { strength: t = 0.28 } = {}) {
        if (
          !matchMedia(
            "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
          ).matches
        )
          return () => {};
        let a = [];
        return (
          e.querySelectorAll("[data-magnetic]").forEach((e) => {
            let i = (a) => {
                let {
                    left: i,
                    top: n,
                    width: o,
                    height: r,
                  } = e.getBoundingClientRect(),
                  s = (a.clientX - i - o / 2) * t,
                  l = (a.clientY - n - r / 2) * t;
                e.style.translate = `${s}px ${l}px`;
              },
              n = () => {
                e.style.translate = "";
              };
            (e.addEventListener("pointermove", i),
              e.addEventListener("pointerleave", n),
              a.push(() => {
                (e.removeEventListener("pointermove", i),
                  e.removeEventListener("pointerleave", n));
              }));
          }),
          () => a.forEach((e) => e())
        );
      },
    ],
    97544,
  );
  var t = e.i(92466);
  let a = (e, t = 100) => Math.round(e * t) / t;
  e.s(
    [
      "f",
      0,
      function () {
        let e;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches)
          return () => {};
        let i = [],
          n = new Set(),
          o = new IntersectionObserver((e) =>
            e.forEach((e) => {
              let t = e.target;
              e.isIntersecting
                ? n.add(t)
                : (n.delete(t), t.style.removeProperty("--lean"));
            }),
          ),
          r = () =>
            document
              .querySelectorAll('[data-split]:not([data-split="scrub"])')
              .forEach((e) => o.observe(e));
        (r(), document.addEventListener("langchange", r));
        let s = 0,
          l = 0,
          u = 0,
          c = (e) => {
            ((l = e),
              n.forEach((t) =>
                t.isConnected
                  ? t.style.setProperty("--lean", String(e))
                  : n.delete(t),
              ));
          },
          d = () => {
            ((u = 0), 0.01 > Math.abs((s *= 0.82)) && (s = 0));
            let e = a(s);
            (e !== l && c(e), s && (u = requestAnimationFrame(d)));
          };
        if (
          (i.push(
            (0, t.V)(({ velocity: t }) => {
              ((s += (Math.max(-1, Math.min(1, t / 50)) - s) * 0.18),
                cancelAnimationFrame(u),
                (u = 0),
                clearTimeout(e),
                (e = setTimeout(d, 80)));
              let i = 0.01 > Math.abs(s) ? 0 : a(s);
              if (i !== l) return () => c(i);
            }),
          ),
          i.push(() => {
            (o.disconnect(),
              clearTimeout(e),
              cancelAnimationFrame(u),
              document.removeEventListener("langchange", r),
              n.forEach((e) => e.style.removeProperty("--lean")));
          }),
          !matchMedia("(hover: hover) and (pointer: fine)").matches)
        )
          return () =>
            i
              .splice(0)
              .reverse()
              .forEach((e) => e());
        let h = null,
          m = () => {
            h &&
              (h.classList.remove("is-tilting"),
              h.style.removeProperty("--tx"),
              h.style.removeProperty("--ty"),
              (h = null));
          },
          p = new AbortController();
        return (
          document.addEventListener(
            "pointermove",
            (e) => {
              if ("mouse" !== e.pointerType) return;
              let t = e.target?.closest(".feature, .card, [data-tilt]") ?? null;
              if ((t !== h && m(), !t || t.closest("[data-no-tilt]"))) return;
              h = t;
              let i = t.getBoundingClientRect();
              (t.style.setProperty(
                "--tx",
                String(a(((e.clientX - i.left) / i.width - 0.5) * 2)),
              ),
                t.style.setProperty(
                  "--ty",
                  String(a(((e.clientY - i.top) / i.height - 0.5) * 2)),
                ),
                t.classList.add("is-tilting"));
            },
            { passive: !0, signal: p.signal },
          ),
          document.documentElement.addEventListener("pointerleave", m, {
            signal: p.signal,
          }),
          i.push(() => {
            (p.abort(), m());
          }),
          () =>
            i
              .splice(0)
              .reverse()
              .forEach((e) => e())
        );
      },
    ],
    27094,
  );
});
declare([85180], (e) => {
  var t = e.i(6315),
    a = e.i(74189),
    i = e.i(67645),
    n = e.i(92466),
    o = e.i(78532),
    r = e.i(4084);
  let s = [0.05, 14, 18],
    l = { 10: "twirl", 20: "shake", 30: "sleepy" };
  e.s([
    "f",
    0,
    function (e, u, c = Promise.resolve()) {
      if (!e || !u || matchMedia("(prefers-reduced-motion: reduce)").matches)
        return () => {};
      let d = u.querySelector("span") ?? u,
        h = [],
        m = 0,
        p = 0,
        g = !1,
        f = !1,
        y = Date.now(),
        k = !1,
        v = 0,
        w = 0,
        b = (e) => {
          let a,
            i = (0, t.O)(e),
            n = i.filter((e) => !h.includes(e)),
            o = (a = n.length ? n : i)[Math.floor(Math.random() * a.length)];
          return (h.push(o), h.length > 8 && h.shift(), o);
        },
        S = () => {
          (clearTimeout(m),
            clearInterval(p),
            (g = !1),
            u.classList.remove("is-on"));
        },
        E = document.createElement("span");
      E.className = "mascot-hello__rest";
      let L = (e, t) => {
          ((E.textContent = e.slice(t)), d.replaceChildren(e.slice(0, t), E));
        },
        T = () => {
          let t =
              /translate\(([-\d.]+)px, ([-\d.]+)px\) scale\(([-\d.]+)\)/.exec(
                e.style.transform,
              ),
            a = parseFloat(e.style.width);
          if (t && a)
            return void (0, i.f)(
              u,
              { x: Number(t[1]), y: Number(t[2]), size: a * Number(t[3]) },
              s,
            );
          let n = e.getBoundingClientRect();
          (0, i.f)(u, { x: n.left, y: n.top, size: n.width }, s);
        },
        A = (e, { force: t = !1, voice: a = !0 } = {}) => {
          if (!e || (g && !t)) return;
          (clearInterval(p), clearTimeout(m));
          let i = 0;
          ((g = !0), (f = a), L(e, i), T());
          let n = u.classList.contains("is-on");
          (u.classList.add("is-on"),
            (w = Date.now()),
            n || (0, r.$)("bubble-pop"));
          let s = Math.min((30 * e.length) / 1e3, 1.8);
          (a && (0, o.e)(e, s),
            (p = setInterval(() => {
              (L(e, (i += 1)),
                i >= e.length &&
                  (clearInterval(p),
                  clearTimeout(m),
                  (m = setTimeout(
                    () => {
                      ((g = !1), u.classList.remove("is-on"));
                    },
                    1800 + 40 * e.length,
                  ))));
            }, 30)));
        },
        x = 0,
        I = () => {
          (clearTimeout(x),
            (x = setTimeout(
              () => {
                if (
                  !g &&
                  !e.classList.contains("is-hello") &&
                  !document.hidden
                ) {
                  let t = (() => {
                    let t;
                    if (Date.now() - y > 25e3 && !k)
                      return ((k = !0), a.f.idle);
                    if (e.classList.contains("is-in-footer"))
                      return a.f.sections.footer ?? a.f.sections.contact;
                    if (!e.classList.contains("is-docked")) return a.f.lines;
                    let i = 0.5 * window.innerHeight;
                    for (let e of document.querySelectorAll(
                      "[data-chatter-section]",
                    )) {
                      let t = e.dataset.chatterSection;
                      if (t && a.f.sections[t]) {
                        let { top: n, bottom: o } = e.getBoundingClientRect();
                        if (n < i && o > i) {
                          let e = document.body.dataset.chatter;
                          if (e && a.f.sections[e] && 0.35 > Math.random())
                            return a.f.sections[e];
                          return a.f.sections[t];
                        }
                      }
                    }
                    for (let e of [
                      "about",
                      "work",
                      "experience",
                      "hire",
                      "contact",
                    ]) {
                      let t = document.getElementById(e);
                      if (t && a.f.sections[e]) {
                        let { top: n, bottom: o } = t.getBoundingClientRect();
                        if (n < i && o > i) return a.f.sections[e];
                      }
                    }
                    let n = document.body.dataset.chatter;
                    if (n && a.f.sections[n])
                      return "dark" ===
                        document.documentElement.dataset.theme &&
                        0.2 > Math.random()
                        ? a.f.dark
                        : a.f.sections[n];
                    if (
                      "dark" === document.documentElement.dataset.theme &&
                      0.4 > Math.random()
                    )
                      return a.f.dark;
                    let o =
                      (t = new Date().getHours()) >= 5 && t < 11
                        ? "morning"
                        : t < 15
                          ? "afternoon"
                          : t < 19
                            ? "evening"
                            : "night";
                    return 0.35 > Math.random() && a.f.time[o]
                      ? a.f.time[o]
                      : a.f.docked;
                  })();
                  t && A(b(t), { voice: !f });
                }
                I();
              },
              7e3 + 5e3 * Math.random(),
            )));
        };
      I();
      let M = (0, n.V)(() =>
          ((y = Date.now()), (k = !1), g && Date.now() - w > 1600)
            ? void S()
            : g
              ? T
              : void 0,
        ),
        j = () => {
          ((y = Date.now()), (k = !1));
        };
      window.addEventListener("pointermove", j, { passive: !0 });
      let C = 0,
        P = 0,
        N = (i) => {
          if (!e.contains(i.target)) return;
          let n = Date.now();
          ((C = n - P < 5e3 ? C + 1 : 1),
            (P = n),
            (y = n),
            (k = !1),
            (0, r.$)(C > 1 ? "boing-high" : "boing", {
              volume: 0.85,
              rate: 0.95 + 0.1 * Math.random(),
            }),
            A(a.f.streak[C] ? (0, t.O)(a.f.streak[C]) : b(a.f.boop), {
              force: !0,
              voice: !1,
            }),
            C >= 30 ? (0, o.V)() : (0, o._)());
          let s = l[C];
          s && e.dispatchEvent(new CustomEvent("tejo:move", { detail: s }));
        };
      document.addEventListener("pointerdown", N);
      let H = (e) => {
        A(e.detail, { force: !0 });
      };
      e.addEventListener("tejo:say", H);
      let $ = 0,
        q = () => {
          document.hidden
            ? ((v = Date.now()), S())
            : v &&
              Date.now() - v > 8e3 &&
              (clearTimeout($),
              ($ = setTimeout(() => A(b(a.f.back), { force: !0 }), 600)));
        };
      return (
        document.addEventListener("visibilitychange", q),
        () => {
          (clearTimeout(m),
            clearInterval(p),
            clearTimeout(x),
            clearTimeout($),
            M(),
            window.removeEventListener("pointermove", j),
            document.removeEventListener("pointerdown", N),
            e.removeEventListener("tejo:say", H),
            document.removeEventListener("visibilitychange", q));
        }
      );
    },
  ]);
});
declare([7040, 67645, 73896, 7246], (e) => {
  e.s(
    [
      "f",
      0,
      function (e = document) {
        let t = [...e.querySelectorAll(".mascot")];
        if (
          !t.length ||
          !matchMedia(
            "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
          ).matches
        )
          return () => {};
        let a = 0,
          i = (e) => {
            (cancelAnimationFrame(a),
              (a = requestAnimationFrame(() =>
                t.forEach((t) => {
                  let {
                      left: a,
                      top: i,
                      width: n,
                      height: o,
                    } = t.getBoundingClientRect(),
                    r = e.clientX - (a + n / 2),
                    s = e.clientY - (i + o / 2),
                    l = Math.hypot(r, s) || 1,
                    u = Math.min(l / 300, 1);
                  (t.style.setProperty(
                    "--lx",
                    `${((r / l) * u * 5).toFixed(2)}%`,
                  ),
                    t.style.setProperty(
                      "--ly",
                      `${((s / l) * u * 5).toFixed(2)}%`,
                    ));
                }),
              )));
          };
        return (
          window.addEventListener("pointermove", i, { passive: !0 }),
          () => {
            (cancelAnimationFrame(a),
              window.removeEventListener("pointermove", i));
          }
        );
      },
    ],
    7040,
  );
  var t = e.i(92466);
  let a = new WeakMap();
  function i(e, { x: t, y: n, size: o }, r = [0.075, 15, 30]) {
    let s = `${Math.min(Math.max(o * r[0], r[1]), r[2]).toFixed(1)}px`,
      l = `${s}|${e.textContent}`,
      u = a.get(e);
    (u && u.key === l) ||
      ((e.style.fontSize = s),
      (u = { key: l, w: e.offsetWidth, h: e.offsetHeight }),
      a.set(e, u));
    let { w: c, h: d } = u,
      h = [
        { left: t + 0.88 * o, top: n + 0.06 * o, tail: "right" },
        { left: t + 0.95 * o - c, top: n - 0.14 * o, tail: "left" },
        { left: t + 0.12 * o - c, top: n + 0.06 * o, tail: "left" },
      ].find((e) => {
        let t;
        return (
          (t = e.left) >= 12 &&
          t + c + 12 <= window.innerWidth &&
          e.top - d >= 60
        );
      }) ?? {
        left: Math.max(12, Math.min(t + 0.5 * o, window.innerWidth - c - 12)),
        top: n + 0.95 * o,
        tail: "below",
      };
    (e.classList.toggle("is-left", "left" === h.tail),
      e.classList.toggle("is-below", "below" === h.tail),
      (e.style.left = `${h.left.toFixed(1)}px`),
      (e.style.top = `${h.top.toFixed(1)}px`));
  }
  e.s(["f", 0, i], 67645);
  var n = e.i(4084),
    o = e.i(11974);
  let r = (e) => Math.min(1, Math.max(0, e)),
    s = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
    l = (e) => 1 + 2.2 * (e - 1) ** 3 + 1.2 * (e - 1) ** 2,
    u = (e, t, a) => e + (t - e) * a,
    c = (e, t, a) => ({
      x: u(e.x, t.x, a),
      y: u(e.y, t.y, a),
      size: u(e.size, t.size, a),
    }),
    d = [
      [-160, "fall-in"],
      [2600, "whoosh"],
      [3640, "land", { volume: 0.6 }],
    ],
    h = (e, t) => ((e + t / 2) / window.innerWidth - 0.5) * 0.8;
  e.s(
    [
      "f",
      0,
      function (e, a, m, p, g = Promise.resolve(), { arrive: f = !1 } = {}) {
        if (!e || !m) return () => {};
        let y = [...document.querySelectorAll(".blueprint, .footer")],
          k = a?.closest(".hero") ?? null,
          v = null,
          w = null,
          b = [],
          S = document.querySelector(".wm"),
          E = (e) => {
            let t = e?.querySelector(".mk-ring");
            if (!t) return null;
            let a = t.parentNode,
              i = a?.transform?.baseVal.consolidate()?.matrix ?? { e: 0, f: 0 },
              n = e.viewBox.baseVal;
            return {
              x: t.cx.baseVal.value + i.e - n.x,
              y: t.cy.baseVal.value + i.f - n.y,
              r: t.r.baseVal.value,
              w: n.width,
            };
          },
          L = E(e.querySelector("svg")),
          T = E(S);
        L && T && S && S.classList.add("has-tejo");
        let A = () => {
            let e;
            (v && w) ||
              (() => {
                let e = m.getBoundingClientRect();
                if (((w = { left: e.left, top: e.top, width: e.width }), a)) {
                  k?.classList.add("is-measuring");
                  let e = a.getBoundingClientRect(),
                    t = k?.getBoundingClientRect(),
                    i = k?.parentElement?.getBoundingClientRect();
                  k?.classList.remove("is-measuring");
                  let n =
                    t && i
                      ? e.top - t.top + i.top + window.scrollY
                      : e.top + window.scrollY;
                  v = { left: e.left + window.scrollX, top: n, width: e.width };
                } else v = { ...w };
                let t = window.scrollY,
                  i = window.scrollX;
                b = y.map((e) => {
                  let a = e.getBoundingClientRect();
                  return {
                    left: a.left + i,
                    right: a.right + i,
                    top: a.top + t,
                    bottom: a.bottom + t,
                  };
                });
              })();
            let t = w,
              i = v,
              n = a
                ? (e = r(window.scrollY / (0.45 * window.innerHeight))) *
                  e *
                  (3 - 2 * e)
                : 1,
              o = {
                x: u(i.left, t.left, n),
                y: u(i.top, t.top, n),
                size: u(i.width, t.width, n),
                t: n,
                f: 0,
              };
            if (!L || !T) return o;
            let l = s(
              r(
                1 -
                  (document.documentElement.scrollHeight -
                    window.innerHeight -
                    window.scrollY) /
                    (0.8 * window.innerHeight),
              ),
            );
            return l > 0
              ? {
                  ...c(
                    o,
                    (() => {
                      if (!S || !T || !L) return { x: 0, y: 0, size: 0 };
                      let e = S.getBoundingClientRect(),
                        t = e.width / T.w,
                        a = (T.r * t) / (L.r / L.w);
                      return {
                        x: e.left + T.x * t - (L.x / L.w) * a,
                        y: e.top + T.y * t - (L.y / L.w) * a,
                        size: a,
                      };
                    })(),
                    l,
                  ),
                  t: n,
                  f: l,
                }
              : o;
          },
          x = ({ x: e, y: t, size: a }) => {
            let i = e + a / 2 + window.scrollX,
              n = t + a / 2 + window.scrollY;
            return b.some(
              (e) => i > e.left && i < e.right && n > e.top && n < e.bottom,
            );
          },
          I = ({ x: t, y: a, size: i, f: n = 0 }, o, r) => {
            v &&
              ((e.style.width = `${v.width}px`),
              (e.style.transform = `translate(${t.toFixed(1)}px, ${a.toFixed(1)}px) scale(${(i / v.width).toFixed(4)})`),
              e.classList.toggle("is-on-paper", !r),
              e.classList.toggle("is-docked", o > 0.98 && n < 0.02),
              e.classList.toggle("is-in-footer", n > 0.6),
              e.classList.add("is-placed"));
          },
          M = null,
          j = () => {
            let e = Math.min(
              Math.max(1.6 * (v ?? { width: 100 }).width, 200),
              0.62 * window.innerWidth,
              0.52 * window.innerHeight,
              520,
            );
            return {
              x: window.innerWidth / 2 - e / 2,
              y: window.innerHeight / 2 - e / 2 + 0.12 * e,
              size: e,
            };
          },
          C = () => {
            let t,
              a = A();
            I(
              (t = M
                ? ((t) => {
                    if (!M) return t;
                    let a = performance.now() - M.start,
                      o = j(),
                      u = { ...o, y: -(1.4 * o.size) },
                      h = a >= 1100 && a < 2600;
                    for (
                      e.classList.toggle("is-hello", h);
                      d[M.beat] && a >= d[M.beat][0];
                    ) {
                      let [, e, t] = d[M.beat++];
                      (0, n.$)(e, t);
                    }
                    if (p) {
                      let e = p.classList.contains("is-on");
                      (p.classList.toggle("is-on", h && a < 2400),
                        !e &&
                          p.classList.contains("is-on") &&
                          (0, n.$)("bubble-pop"),
                        h && i(p, o));
                    }
                    if (a < 1100) return c(u, o, l(r(a / 1100)));
                    if (a < 2600) return o;
                    let m = (a - 1100 - 1500) / 1100;
                    return m < 1 ? c(M.from ?? o, t, s(m)) : ((M = null), t);
                  })(a)
                : a),
              M ? 0 : a.t,
              x(t),
            );
          },
          P = () => {
            ((v = null), (w = null), (b = []), C());
          },
          N = a ? (window.scrollY < 4 ? 0 : null) : 1,
          H = 0,
          $ = 0,
          q = (0, t.V)(() => {
            if (
              (window.scrollY > 4 &&
                (() => {
                  if (!M) return;
                  let e = performance.now() - M.start;
                  if (e >= 2600) return;
                  let t = j();
                  ((M.from =
                    e < 1100
                      ? c({ ...t, y: -(1.4 * t.size) }, t, l(r(e / 1100)))
                      : t),
                    (M.start = performance.now() - 1100 - 1500),
                    (M.beat = 1));
                })(),
              M)
            )
              return;
            let e = A(),
              t = x(e);
            return (
              (({ x: e, size: t, t: a, f: i = 0 }) => {
                let o = H > 0.95 && i <= 0.95;
                (((null !== N &&
                  ((N < 0.03 && a >= 0.03) || (N > 0.97 && a <= 0.97))) ||
                  o) &&
                  performance.now() - $ > 1200 &&
                  (($ = performance.now()),
                  (0, n.$)("whoosh", { volume: 0.55, pan: h(e, t) })),
                  ((null !== N && N <= 0.98 && a > 0.98) ||
                    (H >= 0.02 && i < 0.02)) &&
                    (0, n.$)("land", { volume: 0.35, pan: h(e, t) }),
                  (N = a),
                  (H = i));
              })(e),
              () => I(e, e.t, t)
            );
          });
        window.addEventListener("resize", P);
        let D = new ResizeObserver(P);
        (a && D.observe(a),
          D.observe(document.body),
          document.fonts?.ready.then(P));
        let R = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (
          !a ||
          R ||
          f ||
          (0, o.R)() ||
          !(window.scrollY < 4) ||
          location.hash
        )
          f || e.classList.add("is-entering");
        else {
          ((M = { start: 1 / 0, beat: 0 }),
            g.then(() => {
              M && 1 / 0 === M.start && (M.start = performance.now() + 700);
            }));
          let e = () => {
            (C(), M && requestAnimationFrame(e));
          };
          requestAnimationFrame(e);
        }
        return (
          C(),
          () => {
            ((M = null),
              q(),
              window.removeEventListener("resize", P),
              D.disconnect());
          }
        );
      },
    ],
    73896,
  );
  let m = [
      "hop",
      "twirl",
      "wiggle",
      "juggle",
      "sleepy",
      "wink",
      "shake",
      "stretch",
    ],
    p = ["hop", "wiggle", "wink"],
    g = (e, t) => {
      let a = e.filter((e) => e !== t);
      return a[Math.floor(Math.random() * a.length)];
    },
    f = {
      hop: ["boing", { volume: 0.6 }],
      twirl: ["tejo-flip"],
      wiggle: ["tejo-wiggle"],
      juggle: ["tejo-toss"],
      stretch: ["tejo-yawn"],
      wink: ["ding", { volume: 0.6 }],
    };
  e.s(
    [
      "f",
      0,
      function (e) {
        if (!e || matchMedia("(prefers-reduced-motion: reduce)").matches)
          return () => {};
        let t = null,
          a = null,
          i = 0,
          o = 0,
          r = (a, { force: r = !1 } = {}) => (
            r &&
              t &&
              (e.classList.remove(`is-idle-${t}`), e.offsetWidth, (t = null)),
            !(t || e.classList.contains("is-hello")) &&
              !document.hidden &&
              (clearTimeout(i),
              (t = a),
              e.classList.add(`is-idle-${a}`),
              f[a] && (0, n.$)(f[a][0], f[a][1]),
              "juggle" === a &&
                (clearTimeout(o),
                (o = setTimeout(() => {
                  "juggle" === t && (0, n.$)("tejo-catch");
                }, 770))),
              !0)
          ),
          s = () => {
            (clearTimeout(i),
              (i = setTimeout(
                () => {
                  r(g(m, a)) || s();
                },
                3500 + 4e3 * Math.random(),
              )));
          },
          l = (i) => {
            t &&
              i.animationName === `idle-${t}` &&
              (e.classList.remove(`is-idle-${t}`), (a = t), (t = null), s());
          },
          u = (e) => {
            "mouse" === e.pointerType && r(g(p, a));
          },
          c = () => r("boop", { force: !0 }),
          d = (e) => {
            let t = e.detail;
            m.includes(t) && r(t, { force: !0 });
          },
          h = () => {
            e.matches(":focus-visible") && r("wink");
          };
        (e.addEventListener("animationend", l),
          e.addEventListener("pointerenter", u),
          e.addEventListener("pointerdown", c),
          e.addEventListener("tejo:move", d),
          e.addEventListener("focus", h));
        let y = setTimeout(s, 4500);
        return () => {
          (clearTimeout(i),
            clearTimeout(o),
            clearTimeout(y),
            e.removeEventListener("animationend", l),
            e.removeEventListener("pointerenter", u),
            e.removeEventListener("pointerdown", c),
            e.removeEventListener("tejo:move", d),
            e.removeEventListener("focus", h));
        };
      },
    ],
    7246,
  );
});
declare([2525], (e) => {
  var t = e.i(4084),
    a = e.i(92466);
  let i = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  e.s([
    "f",
    0,
    function (e) {
      if (!e) return () => {};
      let n = [...e.querySelectorAll("[data-mobile-nav-link]")],
        o = e.querySelector("[data-wa-call]"),
        r = e.querySelector("[data-all-work-btn]"),
        s = e.querySelector('[data-nav-target="hero"]'),
        l = e.querySelector('[data-nav-target="contact"]'),
        u = e.dataset.page,
        c = (e) => {
          e &&
            n.forEach((t) => {
              let a = String(t === e);
              t.getAttribute("aria-current") !== a &&
                t.setAttribute("aria-current", a);
            });
        },
        d = () => {
          (0, t.$)("pop", { volume: 0.8 });
        };
      if ((o?.addEventListener("click", d), "home" !== u)) {
        n.forEach((e) =>
          e.setAttribute("aria-current", String(e.dataset.navTarget === u)),
        );
        let e = (e) => {
          "projects" !== u
            ? (0, t.$)("section-sheet", { volume: 0.8 })
            : (e.preventDefault(),
              (0, t.$)("step", { volume: 0.6 }),
              window.scrollTo({ top: 0, behavior: i() }));
        };
        ("projects" === u && r?.setAttribute("aria-current", "page"),
          r?.addEventListener("click", e));
        let a = () => {
          (0, t.$)("section-sheet", { volume: 0.8 });
        };
        return (
          n.forEach((e) => e.addEventListener("click", a)),
          () => {
            (o?.removeEventListener("click", d),
              r?.removeEventListener("click", e),
              n.forEach((e) => e.removeEventListener("click", a)));
          }
        );
      }
      r?.setAttribute("aria-current", "false");
      let h = () => {
        (0, t.$)("section-sheet", { volume: 0.8 });
      };
      r?.addEventListener("click", h);
      let m = {
          hero: s,
          about: s,
          work: s,
          experience: s,
          hire: s,
          contact: l,
        },
        p = [];
      n.forEach((e) => {
        let a = (a) => {
          let n = e.getAttribute("href");
          if (!n || !n.startsWith("#"))
            return void (0, t.$)("section-sheet", { volume: 0.8 });
          let o =
            "#main" === n
              ? document.querySelector("[data-hero]") || document.body
              : document.querySelector(n);
          o &&
            (a.preventDefault(),
            c(e),
            (0, t.$)("section-sheet", { volume: 0.8 }),
            o.scrollIntoView({ behavior: i() }));
        };
        (e.addEventListener("click", a), p.push([e, a]));
      });
      let g = [
          {
            id: "hero",
            el:
              document.querySelector("[data-hero]") ||
              document.querySelector("#main"),
          },
          { id: "about", el: document.querySelector("#about") },
          { id: "work", el: document.querySelector("#work") },
          { id: "experience", el: document.querySelector("#experience") },
          { id: "hire", el: document.querySelector("#hire") },
          { id: "contact", el: document.querySelector("#contact") },
        ].filter((e) => !!e.el),
        f = null,
        y = null;
      return (
        g.length > 0 &&
          ((f = new IntersectionObserver(
            (e) => {
              e.forEach((e) => {
                if (!e.isIntersecting) return;
                let t = g.find((t) => t.el === e.target);
                t && m[t.id] && c(m[t.id]);
              });
            },
            { rootMargin: "-30% 0px -45% 0px" },
          )),
          g.forEach((e) => f?.observe(e.el)),
          (y = (0, a.V)(({ y: e }) => {
            let t =
              window.innerHeight + e >=
              document.documentElement.scrollHeight - 120;
            return () => {
              e < 120 && s ? c(s) : t && l && c(l);
            };
          }))),
        () => {
          (o?.removeEventListener("click", d),
            r?.removeEventListener("click", h),
            p.forEach(([e, t]) => e.removeEventListener("click", t)),
            f?.disconnect(),
            y?.());
        }
      );
    },
  ]);
});
declare([8349, 14759], (e) => {
  var t = e.i(74183);
  let a = "music",
    i = (() => {
      try {
        return "on" === localStorage.getItem(a);
      } catch {
        return !1;
      }
    })(),
    n = null,
    o = null,
    r = !1;
  async function s() {
    if (!o && !r) {
      r = !0;
      try {
        let e = await (0, t.i)();
        if (!e) return;
        n ??= fetch("/assets/audio/music/clouds.mp3")
          .then((e) => e.arrayBuffer())
          .then((t) => new Promise((a, i) => e.decodeAudioData(t, a, i)))
          .catch(() => ((n = null), null));
        let a = await n;
        if (!a || o || !l() || document.hidden) return;
        let { start: i, end: r } = (function (e) {
            let t = e.getChannelData(0),
              a = 0;
            for (; a < t.length && 0.001 >= Math.abs(t[a]);) a += 1;
            let i = Math.min(a / e.sampleRate, Math.max(0, e.duration - 40));
            return { start: i, end: Math.min(i + 40, e.duration) };
          })(a),
          s = e.createBufferSource(),
          u = e.createGain();
        ((s.buffer = a),
          (s.loop = !0),
          (s.loopStart = i),
          (s.loopEnd = r),
          (u.gain.value = 0));
        let c = (0, t.S)("music");
        c &&
          (s.connect(u).connect(c),
          s.start(e.currentTime, i),
          (o = { source: s, fade: u }),
          (0, t.O)(u.gain, 1, 1.5));
      } finally {
        r = !1;
      }
    }
  }
  let l = () => i && (0, t.G)() && !(0, t.y)();
  function u() {
    return l()
      ? o
        ? void (0, t.O)(
            o.fade.gain,
            +!document.hidden,
            document.hidden ? 0.3 : 1.5,
          )
        : s()
      : (function () {
          if (!o) return;
          let { source: e, fade: a } = o;
          ((o = null), (0, t.O)(a.gain, 0, 0.6));
          try {
            e.stop(e.context.currentTime + 0.6 + 0.05);
          } catch {}
        })();
  }
  e.s(
    [
      "f",
      0,
      function (e) {
        let n = (0, t.m)(u);
        if (!e) return n;
        let o = () => e.setAttribute("aria-pressed", String(i)),
          r = () => {
            i = !i;
            try {
              localStorage.setItem(a, i ? "on" : "off");
            } catch {}
            (o(), i && (0, t.y)() ? (0, t.R)(!1) : u());
          };
        return (
          e.addEventListener("click", r),
          o(),
          () => {
            (e.removeEventListener("click", r), n());
          }
        );
      },
    ],
    8349,
  );
  var c = e.i(4084);
  e.s(
    [
      "f",
      0,
      function (e) {
        if ("u" < typeof document) return () => {};
        let t = document.querySelectorAll(
            "h2[data-split][data-reveal], h2 > [data-reveal]:first-child",
          ),
          a = new MutationObserver((e) =>
            e.forEach(({ target: e }) => {
              e.classList.contains("is-in") &&
                (0, c.P)(e, "text-reveal", { volume: 0.8 });
            }),
          );
        t.forEach((e) =>
          a.observe(e, { attributes: !0, attributeFilter: ["class"] }),
        );
        let i = (e) => {
          let t = e.target?.closest?.('a.nav-link[href^="#"]');
          t &&
            document.querySelector(t.hash) &&
            (0, c.$)("section-sheet", { volume: 0.8 });
        };
        return (
          e?.addEventListener("click", i),
          () => {
            (a.disconnect(), e?.removeEventListener("click", i));
          }
        );
      },
    ],
    14759,
  );
});
declare([66624], (e) => {
  var t = e.i(92466);
  e.s([
    "f",
    0,
    function (e, { compactAfter: a = 480 } = {}) {
      if (!e) return () => {};
      let i = e.querySelector("[data-nav-links]"),
        n = i?.querySelector(".nav-pill__cloud") ?? null,
        o = i ? [...i.querySelectorAll("a.nav-link")] : [],
        r = e.querySelector("[data-nav-readout]"),
        s = [...document.querySelectorAll("section[id]")].filter((e) =>
          e.querySelector(".sheet__no"),
        ),
        l = new AbortController(),
        { signal: u } = l,
        c = null,
        d = window.scrollY,
        h = () => {
          let e =
            c ??
            o.find((e) => "true" === e.getAttribute("aria-current")) ??
            null;
          if ((o.forEach((t) => t.classList.toggle("has-cloud", t === e)), n)) {
            if (!e) return void n.style.setProperty("--io", "0");
            (n.style.setProperty("--ix", `${e.offsetLeft}px`),
              n.style.setProperty("--iw", `${e.offsetWidth}px`),
              n.style.setProperty("--io", "1"));
          }
        };
      (o.forEach((e) =>
        e.addEventListener(
          "pointerenter",
          () => {
            ((c = e), h());
          },
          { signal: u },
        ),
      ),
        i?.addEventListener(
          "pointerleave",
          () => {
            ((c = null), h());
          },
          { signal: u },
        ));
      let m = r?.textContent ?? "",
        p = new Set(),
        g = new IntersectionObserver(
          (e) => {
            (e.forEach((e) => {
              if (e.isIntersecting) {
                var t;
                let a, i, n;
                (p.add(e.target),
                  (t = e.target),
                  o.forEach((e) => {
                    e.hash &&
                      e.setAttribute(
                        "aria-current",
                        String(e.getAttribute("href") === `#${t.id}`),
                      );
                  }),
                  (a = t.querySelector(".sheet__no")?.textContent ?? ""),
                  (n = (i =
                    t.querySelector(".sheet__no + span")?.textContent ?? "")
                    ? `${a} — ${i}`
                    : a),
                  r && n && r.textContent !== n && (r.textContent = n),
                  h());
              } else p.delete(e.target);
            }),
              !p.size &&
                s[0] &&
                s[0].getBoundingClientRect().top > 0.45 * window.innerHeight &&
                (o.forEach(
                  (e) => e.hash && e.setAttribute("aria-current", "false"),
                ),
                r && r.textContent !== m && (r.textContent = m),
                h()));
          },
          { rootMargin: "-45% 0px -50% 0px" },
        );
      s.forEach((e) => g.observe(e));
      let f = (t) => {
          (e.classList.toggle("is-scrolled", t > 24),
            e.classList.toggle("is-compact", t > a && t > d),
            (d = t));
        },
        y = (0, t.V)(
          ({ y: e }) =>
            () =>
              f(e),
        );
      return (
        f(window.scrollY),
        document.fonts?.ready.then(() => !u.aborted && h()),
        window.addEventListener("resize", h, { signal: u }),
        document.addEventListener(
          "langchange",
          () => requestAnimationFrame(h),
          { signal: u },
        ),
        h(),
        () => {
          (l.abort(), g.disconnect(), y());
        }
      );
    },
  ]);
});
declare([49019], (e) => {
  let t = (e, t) => e + Math.random() * (t - e);
  e.s([
    "f",
    0,
    function (e = document) {
      let a = matchMedia("(prefers-reduced-motion: reduce)").matches,
        i = [];
      return (
        e.querySelectorAll("[data-night]").forEach((e) => {
          let n,
            o,
            r,
            s,
            l = (function (e) {
              if (e.querySelector(".night")) return e.querySelector(".meteor");
              let a = document.createElement("div");
              ((a.className = "night"),
                a.setAttribute("aria-hidden", "true"),
                (a.innerHTML =
                  '<div class="night__stars night__stars--far"></div><div class="night__stars"></div><div class="night__stars night__stars--near"></div>'));
              let i = window.innerWidth < 760 ? 7 : 14;
              for (let e = 0; e < i; e++) {
                let e = document.createElement("span");
                ((e.className = "firefly"),
                  Object.entries({
                    "--x": `${t(4, 96)}%`,
                    "--y": `${t(48, 92)}%`,
                    "--r": `${t(3, 5.5)}px`,
                    "--g": `${t(2.4, 4.4)}s`,
                    "--w": `${t(10, 20)}s`,
                    "--delay": `${-t(0, 12)}s`,
                    "--dx1": `${t(-50, 50)}px`,
                    "--dy1": `${t(-40, 20)}px`,
                    "--dx2": `${t(-60, 60)}px`,
                    "--dy2": `${t(-60, 10)}px`,
                    "--dx3": `${t(-40, 40)}px`,
                    "--dy3": `${t(-30, 30)}px`,
                  }).forEach(([t, a]) => e.style.setProperty(t, a)),
                  a.append(e));
              }
              let n = document.createElement("span");
              return ((n.className = "meteor"), a.append(n), e.prepend(a), n);
            })(e);
          a ||
            i.push(
              ((n = !1),
              (o = 0),
              (r = () => {
                (n &&
                  "dark" === document.documentElement.dataset.theme &&
                  (l.style.setProperty("--x", `${t(8, 60)}%`),
                  l.style.setProperty("--y", `${t(4, 32)}%`),
                  l.style.setProperty("--a", `${t(12, 34)}deg`),
                  l.style.setProperty("--d", `${t(260, 520)}px`),
                  l.classList.remove("is-flying"),
                  l.offsetWidth,
                  l.classList.add("is-flying")),
                  (o = setTimeout(r, t(5e3, 13e3))));
              }),
              (s = new IntersectionObserver(([e]) => {
                ((n = e.isIntersecting),
                  clearTimeout(o),
                  n && (o = setTimeout(r, t(1200, 4e3))));
              })).observe(e),
              () => {
                (clearTimeout(o), s.disconnect());
              }),
            );
        }),
        () => i.forEach((e) => e())
      );
    },
  ]);
});
declare([61212, 51079], (e) => {
  (e.s(
    [
      "f",
      0,
      function (e = document) {
        let t = new IntersectionObserver(
          (e) =>
            e.forEach((e) => {
              e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
            }),
          { rootMargin: "40% 0px" },
        );
        return (
          e
            .querySelectorAll(
              "[data-pause-offscreen], [data-hero], [data-night], .ocean, [data-studio], .hire__sky, .cloudbank, .cloud-edge, .footer__mark, .flight, .numbers, .work, .cumulus, .logo-belt",
            )
            .forEach((e) => t.observe(e)),
          () => t.disconnect()
        );
      },
    ],
    61212,
  ),
    e.s(
      [
        "f",
        0,
        function () {
          let e = new AbortController(),
            t = [],
            a = () => !e.signal.aborted,
            i = (e) => {
              "function" == typeof e && (a() ? t.push(e) : e());
            },
            n = (e, t) => {
              let n = setTimeout(() => a() && e(), t);
              i(() => clearTimeout(n));
            };
          return {
            signal: e.signal,
            add: i,
            alive: a,
            later: n,
            idle: (e) => {
              let t = () => a() && e();
              if ("requestIdleCallback" in window) {
                let e = requestIdleCallback(t, { timeout: 1500 });
                i(() => cancelIdleCallback(e));
              } else n(t, 200);
            },
            stop: () => {
              a() &&
                (e.abort(),
                t
                  .splice(0)
                  .reverse()
                  .forEach((e) => {
                    try {
                      e();
                    } catch (e) {
                      console.error(e);
                    }
                  }));
            },
          };
        },
      ],
      51079,
    ));
});
declare([65753], (e) => {
  e.s([
    "f",
    0,
    function (e = document) {
      e.querySelectorAll("[data-reveal-group]").forEach((e) => {
        [...e.querySelectorAll("[data-reveal]")].forEach((e, t) =>
          e.style.setProperty("--i", String(t % 8)),
        );
      });
      let t = new IntersectionObserver(
        (e) =>
          e.forEach((e) => {
            e.isIntersecting &&
              (e.target.classList.add("is-in"), t.unobserve(e.target));
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
      );
      return (
        e
          .querySelectorAll("[data-reveal]:not(.is-in)")
          .forEach((e) => t.observe(e)),
        () => t.disconnect()
      );
    },
  ]);
});
declare([78532], (e) => {
  var t = e.i(74183);
  let a = null;
  function i(e, n, o, { type: r = "square", glide: s = 1, gain: l = 1 } = {}) {
    if (!a) return;
    let u = a.createOscillator(),
      c = a.createGain(),
      d = a.createBiquadFilter();
    ((u.type = r),
      u.frequency.setValueAtTime(n, e),
      u.frequency.exponentialRampToValueAtTime(n * s, e + o),
      (d.type = "lowpass"),
      (d.frequency.value = 2600),
      c.gain.setValueAtTime(1e-4, e),
      c.gain.exponentialRampToValueAtTime(0.2 * l, e + 0.012),
      c.gain.exponentialRampToValueAtTime(1e-4, e + o));
    let h = (0, t.S)("voice");
    h && (u.connect(d).connect(c).connect(h), u.start(e), u.stop(e + o + 0.02));
  }
  function n(e) {
    (0, t.T)((t) => {
      e((a = t).currentTime + 0.04);
    });
  }
  function o(e, a = 0.9) {
    n((n) => {
      (0, t.a)(a + 0.3);
      let o = Math.min(
          16,
          Math.max(3, Math.round(e.replace(/\s+/g, "").length / 4)),
        ),
        r = a / o,
        s = 620 + 140 * Math.random();
      for (let t = 0; t < o; t++) {
        let a = e.trim().endsWith("?") && t === o - 1,
          l = Math.min(0.7 * r, 0.045 + 0.035 * Math.random());
        i(
          n + t * r + Math.random() * r * 0.2,
          s * (0.8 + 0.7 * Math.random()),
          l,
          {
            glide: a ? 1.6 : 0.85 + 0.3 * Math.random(),
            gain: 0.8 + 0.3 * Math.random(),
          },
        );
      }
    });
  }
  e.s([
    "e",
    0,
    o,
    "_",
    0,
    function () {
      n((e) => {
        (i(e, 480, 0.16, { type: "triangle", glide: 2.6, gain: 2 }),
          i(e + 0.12, 1100, 0.09, { type: "square", glide: 1.2, gain: 1 }));
      });
    },
    "Z",
    0,
    function (e) {
      if (!e) return () => {};
      let a = () => e.setAttribute("aria-pressed", String(!(0, t.y)())),
        i = () => {
          ((0, t.R)(!(0, t.y)()), (0, t.y)() || o("beep boop"));
        };
      e.addEventListener("click", i);
      let n = (0, t.m)(a);
      return (
        a(),
        () => {
          (e.removeEventListener("click", i), n());
        }
      );
    },
    "V",
    0,
    function () {
      n((e) => {
        (i(e, 700, 0.2, { type: "square", glide: 0.8, gain: 1 }),
          i(e + 0.22, 540, 0.36, { type: "square", glide: 0.7, gain: 1 }));
      });
    },
  ]);
});
declare([37044], (e) => {
  var t = e.i(92466);
  let a = (e) => Math.round(1e3 * e) / 1e3,
    i = (e) => Math.min(1, Math.max(0, e)),
    n = {
      exit: (e, t) => -e / t,
      pin: (e, t, a) => -e / Math.max(t - a, 1),
      default: (e, t, a) => (a - e) / (a + t),
    },
    o = new Set(),
    r = null;
  r = new IntersectionObserver(
    (e) =>
      e.forEach((e) =>
        e.isIntersecting ? o.add(e.target) : o.delete(e.target),
      ),
    { rootMargin: "25% 0px" },
  );
  let s = (e, t) => {
      let { top: o, height: r } = e.getBoundingClientRect();
      return a(i((n[e.dataset.scroll ?? ""] ?? n.default)(o, r, t)));
    },
    l = new WeakMap(),
    u = (e, t, a) => {
      let i = l.get(e);
      (i || ((i = {}), l.set(e, i)),
        i[t] !== a && ((i[t] = a), e.style.setProperty(t, String(a))));
    };
  function c(e = document) {
    r &&
      e.querySelectorAll("[data-scroll]").forEach((e) => {
        (r?.observe(e), u(e, "--p", s(e, window.innerHeight)));
      });
  }
  e.s([
    "c",
    0,
    function () {
      let e = document.documentElement,
        n = [...document.querySelectorAll("[data-scroll-page]")],
        l = [...document.querySelectorAll("[data-scroll-velocity]")],
        d = 0,
        h = (0, t.V)(({ y: t, velocity: r }) => {
          let c = window.innerHeight,
            h = [...o].map((e) => [e, s(e, c)]),
            m = a(i(t / Math.max(e.scrollHeight - c, 1))),
            p = a((d += (Math.max(-1, Math.min(1, r / 40)) - d) * 0.2));
          return () => {
            (h.forEach(([e, t]) => u(e, "--p", t)),
              n.forEach((e) => u(e, "--page", m)),
              l.forEach((e) => u(e, "--velocity", p)));
          };
        });
      return (
        c(),
        () => {
          (h(), o.clear(), r?.disconnect());
        }
      );
    },
    "y",
    0,
    c,
  ]);
});
declare([92466], (e) => {
  function t(e, t, a) {
    return Math.max(e, Math.min(t, a));
  }
  var a = class {
      isRunning = !1;
      value = 0;
      from = 0;
      to = 0;
      currentTime = 0;
      lerp;
      duration;
      easing;
      onUpdate;
      advance(e) {
        if (!this.isRunning) return;
        let a = !1;
        if (this.duration && this.easing) {
          this.currentTime += e;
          let i = t(0, this.currentTime / this.duration, 1),
            n = (a = i >= 1) ? 1 : this.easing(i);
          this.value = this.from + (this.to - this.from) * n;
        } else if (this.lerp) {
          var i, n, o, r;
          ((this.value =
            ((i = this.value),
            (n = this.to),
            (o = 60 * this.lerp),
            (1 - (r = 1 - Math.exp(-o * e))) * i + r * n)),
            Math.round(this.value) === this.to &&
              ((this.value = this.to), (a = !0)));
        } else ((this.value = this.to), (a = !0));
        (a && this.stop(), this.onUpdate?.(this.value, a));
      }
      stop() {
        this.isRunning = !1;
      }
      fromTo(
        e,
        t,
        { lerp: a, duration: i, easing: n, onStart: o, onUpdate: r },
      ) {
        ((this.from = this.value = e),
          (this.to = t),
          (this.lerp = a),
          (this.duration = i),
          (this.easing = n),
          (this.currentTime = 0),
          (this.isRunning = !0),
          o?.(),
          (this.onUpdate = r));
      }
    },
    i = class {
      constructor(e, t, { autoResize: a = !0, debounce: i = 250 } = {}) {
        if (((this.wrapper = e), (this.content = t), a)) {
          var n;
          let e;
          ((this.debouncedResize =
            ((n = this.resize),
            function (...t) {
              let a = this;
              (clearTimeout(e),
                (e = setTimeout(() => {
                  ((e = void 0), n.apply(a, t));
                }, i)));
            })),
            this.wrapper instanceof Window
              ? window.addEventListener("resize", this.debouncedResize, !1)
              : ((this.wrapperResizeObserver = new ResizeObserver(
                  this.debouncedResize,
                )),
                this.wrapperResizeObserver.observe(this.wrapper)),
            (this.contentResizeObserver = new ResizeObserver(
              this.debouncedResize,
            )),
            this.contentResizeObserver.observe(this.content));
        }
        this.resize();
      }
      width = 0;
      height = 0;
      scrollHeight = 0;
      scrollWidth = 0;
      debouncedResize;
      wrapperResizeObserver;
      contentResizeObserver;
      destroy() {
        (this.wrapperResizeObserver?.disconnect(),
          this.contentResizeObserver?.disconnect(),
          this.wrapper === window &&
            this.debouncedResize &&
            window.removeEventListener("resize", this.debouncedResize, !1));
      }
      resize = () => {
        (this.onWrapperResize(), this.onContentResize());
      };
      onWrapperResize = () => {
        this.wrapper instanceof Window
          ? ((this.width = window.innerWidth),
            (this.height = window.innerHeight))
          : ((this.width = this.wrapper.clientWidth),
            (this.height = this.wrapper.clientHeight));
      };
      onContentResize = () => {
        this.wrapper instanceof Window
          ? ((this.scrollHeight = this.content.scrollHeight),
            (this.scrollWidth = this.content.scrollWidth))
          : ((this.scrollHeight = this.wrapper.scrollHeight),
            (this.scrollWidth = this.wrapper.scrollWidth));
      };
      get limit() {
        return {
          x: this.scrollWidth - this.width,
          y: this.scrollHeight - this.height,
        };
      }
    },
    n = class {
      events = {};
      emit(e, ...t) {
        let a = this.events[e] || [];
        for (let e = 0, i = a.length; e < i; e++) a[e]?.(...t);
      }
      on(e, t) {
        return (
          this.events[e]?.push(t) || (this.events[e] = [t]),
          () => {
            this.events[e] = this.events[e]?.filter((e) => t !== e);
          }
        );
      }
      off(e, t) {
        this.events[e] = this.events[e]?.filter((e) => t !== e);
      }
      destroy() {
        this.events = {};
      }
    },
    o = 100 / 6,
    r = { passive: !1 },
    s = class {
      constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
        ((this.element = e),
          (this.options = t),
          window.addEventListener("resize", this.onWindowResize, !1),
          this.onWindowResize(),
          this.element.addEventListener("wheel", this.onWheel, r),
          this.element.addEventListener("touchstart", this.onTouchStart, r),
          this.element.addEventListener("touchmove", this.onTouchMove, r),
          this.element.addEventListener("touchend", this.onTouchEnd, r));
      }
      touchStart = { x: 0, y: 0 };
      lastDelta = { x: 0, y: 0 };
      window = { width: 0, height: 0 };
      emitter = new n();
      on(e, t) {
        return this.emitter.on(e, t);
      }
      destroy() {
        (this.emitter.destroy(),
          window.removeEventListener("resize", this.onWindowResize, !1),
          this.element.removeEventListener("wheel", this.onWheel, r),
          this.element.removeEventListener("touchstart", this.onTouchStart, r),
          this.element.removeEventListener("touchmove", this.onTouchMove, r),
          this.element.removeEventListener("touchend", this.onTouchEnd, r));
      }
      onTouchStart = (e) => {
        let { clientX: t, clientY: a } = e.targetTouches
          ? e.targetTouches[0]
          : e;
        ((this.touchStart.x = t),
          (this.touchStart.y = a),
          (this.lastDelta = { x: 0, y: 0 }),
          this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: e }));
      };
      onTouchMove = (e) => {
        let { clientX: t, clientY: a } = e.targetTouches
            ? e.targetTouches[0]
            : e,
          i = -(t - this.touchStart.x) * this.options.touchMultiplier,
          n = -(a - this.touchStart.y) * this.options.touchMultiplier;
        ((this.touchStart.x = t),
          (this.touchStart.y = a),
          (this.lastDelta = { x: i, y: n }),
          this.emitter.emit("scroll", { deltaX: i, deltaY: n, event: e }));
      };
      onTouchEnd = (e) => {
        this.emitter.emit("scroll", {
          deltaX: this.lastDelta.x,
          deltaY: this.lastDelta.y,
          event: e,
        });
      };
      onWheel = (e) => {
        let { deltaX: t, deltaY: a, deltaMode: i } = e,
          n = 1 === i ? o : 2 === i ? this.window.width : 1,
          r = 1 === i ? o : 2 === i ? this.window.height : 1;
        ((t *= n),
          (a *= r),
          (t *= this.options.wheelMultiplier),
          (a *= this.options.wheelMultiplier),
          this.emitter.emit("scroll", { deltaX: t, deltaY: a, event: e }));
      };
      onWindowResize = () => {
        this.window = { width: window.innerWidth, height: window.innerHeight };
      };
    },
    l = (e) => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
    u = class {
      _isScrolling = !1;
      _isStopped = !1;
      _isLocked = !1;
      _preventNextNativeScrollEvent = !1;
      _resetVelocityTimeout = null;
      __rafID = null;
      isTouching;
      time = 0;
      userData = {};
      lastVelocity = 0;
      velocity = 0;
      direction = 0;
      options;
      targetScroll;
      animatedScroll;
      animate = new a();
      emitter = new n();
      dimensions;
      virtualScroll;
      constructor({
        wrapper: e = window,
        content: t = document.documentElement,
        eventsTarget: a = e,
        smoothWheel: n = !0,
        syncTouch: o = !1,
        syncTouchLerp: r = 0.075,
        touchInertiaExponent: u = 1.7,
        duration: c,
        easing: d,
        lerp: h = 0.1,
        infinite: m = !1,
        orientation: p = "vertical",
        gestureOrientation: g = "horizontal" === p ? "both" : "vertical",
        touchMultiplier: f = 1,
        wheelMultiplier: y = 1,
        autoResize: k = !0,
        prevent: v,
        virtualScroll: w,
        overscroll: b = !0,
        autoRaf: S = !1,
        anchors: E = !1,
        autoToggle: L = !1,
        allowNestedScroll: T = !1,
        __experimental__naiveDimensions: A = !1,
      } = {}) {
        ((window.lenisVersion = "1.3.11"),
          (e && e !== document.documentElement) || (e = window),
          "number" == typeof c && "function" != typeof d
            ? (d = l)
            : "function" == typeof d && "number" != typeof c && (c = 1),
          (this.options = {
            wrapper: e,
            content: t,
            eventsTarget: a,
            smoothWheel: n,
            syncTouch: o,
            syncTouchLerp: r,
            touchInertiaExponent: u,
            duration: c,
            easing: d,
            lerp: h,
            infinite: m,
            gestureOrientation: g,
            orientation: p,
            touchMultiplier: f,
            wheelMultiplier: y,
            autoResize: k,
            prevent: v,
            virtualScroll: w,
            overscroll: b,
            autoRaf: S,
            anchors: E,
            autoToggle: L,
            allowNestedScroll: T,
            __experimental__naiveDimensions: A,
          }),
          (this.dimensions = new i(e, t, { autoResize: k })),
          this.updateClassName(),
          (this.targetScroll = this.animatedScroll = this.actualScroll),
          this.options.wrapper.addEventListener(
            "scroll",
            this.onNativeScroll,
            !1,
          ),
          this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
            capture: !0,
          }),
          this.options.anchors &&
            this.options.wrapper === window &&
            this.options.wrapper.addEventListener("click", this.onClick, !1),
          this.options.wrapper.addEventListener(
            "pointerdown",
            this.onPointerDown,
            !1,
          ),
          (this.virtualScroll = new s(a, {
            touchMultiplier: f,
            wheelMultiplier: y,
          })),
          this.virtualScroll.on("scroll", this.onVirtualScroll),
          this.options.autoToggle &&
            this.rootElement.addEventListener(
              "transitionend",
              this.onTransitionEnd,
              { passive: !0 },
            ),
          this.options.autoRaf &&
            (this.__rafID = requestAnimationFrame(this.raf)));
      }
      destroy() {
        (this.emitter.destroy(),
          this.options.wrapper.removeEventListener(
            "scroll",
            this.onNativeScroll,
            !1,
          ),
          this.options.wrapper.removeEventListener(
            "scrollend",
            this.onScrollEnd,
            { capture: !0 },
          ),
          this.options.wrapper.removeEventListener(
            "pointerdown",
            this.onPointerDown,
            !1,
          ),
          this.options.anchors &&
            this.options.wrapper === window &&
            this.options.wrapper.removeEventListener("click", this.onClick, !1),
          this.virtualScroll.destroy(),
          this.dimensions.destroy(),
          this.cleanUpClassName(),
          this.__rafID && cancelAnimationFrame(this.__rafID));
      }
      on(e, t) {
        return this.emitter.on(e, t);
      }
      off(e, t) {
        return this.emitter.off(e, t);
      }
      onScrollEnd = (e) => {
        e instanceof CustomEvent ||
          ("smooth" !== this.isScrolling && !1 !== this.isScrolling) ||
          e.stopPropagation();
      };
      dispatchScrollendEvent = () => {
        this.options.wrapper.dispatchEvent(
          new CustomEvent("scrollend", {
            bubbles: this.options.wrapper === window,
            detail: { lenisScrollEnd: !0 },
          }),
        );
      };
      onTransitionEnd = (e) => {
        if (e.propertyName.includes("overflow")) {
          let e = this.isHorizontal ? "overflow-x" : "overflow-y";
          ["hidden", "clip"].includes(getComputedStyle(this.rootElement)[e])
            ? this.internalStop()
            : this.internalStart();
        }
      };
      setScroll(e) {
        this.isHorizontal
          ? this.options.wrapper.scrollTo({ left: e, behavior: "instant" })
          : this.options.wrapper.scrollTo({ top: e, behavior: "instant" });
      }
      onClick = (e) => {
        let t = e
          .composedPath()
          .find(
            (e) =>
              e instanceof HTMLAnchorElement &&
              (e.getAttribute("href")?.startsWith("#") ||
                e.getAttribute("href")?.startsWith("/#") ||
                e.getAttribute("href")?.startsWith("./#")),
          );
        if (t) {
          let e = t.getAttribute("href");
          if (e) {
            let t =
                "object" == typeof this.options.anchors && this.options.anchors
                  ? this.options.anchors
                  : void 0,
              a = `#${e.split("#")[1]}`;
            (["#", "/#", "./#", "#top", "/#top", "./#top"].includes(e) &&
              (a = 0),
              this.scrollTo(a, t));
          }
        }
      };
      onPointerDown = (e) => {
        1 === e.button && this.reset();
      };
      onVirtualScroll = (e) => {
        if (
          "function" == typeof this.options.virtualScroll &&
          !1 === this.options.virtualScroll(e)
        )
          return;
        let { deltaX: t, deltaY: a, event: i } = e;
        if (
          (this.emitter.emit("virtual-scroll", {
            deltaX: t,
            deltaY: a,
            event: i,
          }),
          i.ctrlKey || i.lenisStopPropagation)
        )
          return;
        let n = i.type.includes("touch"),
          o = i.type.includes("wheel");
        this.isTouching = "touchstart" === i.type || "touchmove" === i.type;
        let r = 0 === t && 0 === a;
        if (
          this.options.syncTouch &&
          n &&
          "touchstart" === i.type &&
          r &&
          !this.isStopped &&
          !this.isLocked
        )
          return void this.reset();
        let s =
          ("vertical" === this.options.gestureOrientation && 0 === a) ||
          ("horizontal" === this.options.gestureOrientation && 0 === t);
        if (r || s) return;
        let l = i.composedPath();
        l = l.slice(0, l.indexOf(this.rootElement));
        let u = this.options.prevent;
        if (
          l.find(
            (e) =>
              e instanceof HTMLElement &&
              (("function" == typeof u && u?.(e)) ||
                e.hasAttribute?.("data-lenis-prevent") ||
                (n && e.hasAttribute?.("data-lenis-prevent-touch")) ||
                (o && e.hasAttribute?.("data-lenis-prevent-wheel")) ||
                (this.options.allowNestedScroll &&
                  this.checkNestedScroll(e, { deltaX: t, deltaY: a }))),
          )
        )
          return;
        if (this.isStopped || this.isLocked) {
          i.cancelable && i.preventDefault();
          return;
        }
        if (!(
          (this.options.syncTouch && n) ||
          (this.options.smoothWheel && o)
        )) {
          ((this.isScrolling = "native"),
            this.animate.stop(),
            (i.lenisStopPropagation = !0));
          return;
        }
        let c = a;
        ("both" === this.options.gestureOrientation
          ? (c = Math.abs(a) > Math.abs(t) ? a : t)
          : "horizontal" === this.options.gestureOrientation && (c = t),
          (!this.options.overscroll ||
            this.options.infinite ||
            (this.options.wrapper !== window &&
              this.limit > 0 &&
              ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
                (0 === this.animatedScroll && a > 0) ||
                (this.animatedScroll === this.limit && a < 0)))) &&
            (i.lenisStopPropagation = !0),
          i.cancelable && i.preventDefault());
        let d = n && this.options.syncTouch,
          h = n && "touchend" === i.type;
        (h &&
          (c =
            Math.sign(this.velocity) *
            Math.pow(
              Math.abs(this.velocity),
              this.options.touchInertiaExponent,
            )),
          this.scrollTo(this.targetScroll + c, {
            programmatic: !1,
            ...(d
              ? { lerp: h ? this.options.syncTouchLerp : 1 }
              : {
                  lerp: this.options.lerp,
                  duration: this.options.duration,
                  easing: this.options.easing,
                }),
          }));
      };
      resize() {
        (this.dimensions.resize(),
          (this.animatedScroll = this.targetScroll = this.actualScroll),
          this.emit());
      }
      emit() {
        this.emitter.emit("scroll", this);
      }
      onNativeScroll = () => {
        if (
          (null !== this._resetVelocityTimeout &&
            (clearTimeout(this._resetVelocityTimeout),
            (this._resetVelocityTimeout = null)),
          this._preventNextNativeScrollEvent)
        ) {
          this._preventNextNativeScrollEvent = !1;
          return;
        }
        if (!1 === this.isScrolling || "native" === this.isScrolling) {
          let e = this.animatedScroll;
          ((this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.lastVelocity = this.velocity),
            (this.velocity = this.animatedScroll - e),
            (this.direction = Math.sign(this.animatedScroll - e)),
            this.isStopped || (this.isScrolling = "native"),
            this.emit(),
            0 !== this.velocity &&
              (this._resetVelocityTimeout = setTimeout(() => {
                ((this.lastVelocity = this.velocity),
                  (this.velocity = 0),
                  (this.isScrolling = !1),
                  this.emit());
              }, 400)));
        }
      };
      reset() {
        ((this.isLocked = !1),
          (this.isScrolling = !1),
          (this.animatedScroll = this.targetScroll = this.actualScroll),
          (this.lastVelocity = this.velocity = 0),
          this.animate.stop());
      }
      start() {
        if (this.isStopped) {
          if (this.options.autoToggle)
            return void this.rootElement.style.removeProperty("overflow");
          this.internalStart();
        }
      }
      internalStart() {
        this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
      }
      stop() {
        if (!this.isStopped) {
          if (this.options.autoToggle)
            return void this.rootElement.style.setProperty("overflow", "clip");
          this.internalStop();
        }
      }
      internalStop() {
        this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
      }
      raf = (e) => {
        let t = e - (this.time || e);
        ((this.time = e),
          this.animate.advance(0.001 * t),
          this.options.autoRaf &&
            (this.__rafID = requestAnimationFrame(this.raf)));
      };
      scrollTo(
        e,
        {
          offset: a = 0,
          immediate: i = !1,
          lock: n = !1,
          duration: o = this.options.duration,
          easing: r = this.options.easing,
          lerp: s = this.options.lerp,
          onStart: u,
          onComplete: c,
          force: d = !1,
          programmatic: h = !0,
          userData: m,
        } = {},
      ) {
        if ((!this.isStopped && !this.isLocked) || d) {
          if ("string" == typeof e && ["top", "left", "start"].includes(e))
            e = 0;
          else if (
            "string" == typeof e &&
            ["bottom", "right", "end"].includes(e)
          )
            e = this.limit;
          else {
            let t;
            if (
              ("string" == typeof e
                ? (t = document.querySelector(e))
                : e instanceof HTMLElement && e?.nodeType && (t = e),
              t)
            ) {
              if (this.options.wrapper !== window) {
                let e = this.rootElement.getBoundingClientRect();
                a -= this.isHorizontal ? e.left : e.top;
              }
              let i = t.getBoundingClientRect();
              e = (this.isHorizontal ? i.left : i.top) + this.animatedScroll;
            }
          }
          if ("number" == typeof e) {
            if (((e += a), (e = Math.round(e)), this.options.infinite)) {
              if (h) {
                this.targetScroll = this.animatedScroll = this.scroll;
                let t = e - this.animatedScroll;
                t > this.limit / 2
                  ? (e -= this.limit)
                  : t < -this.limit / 2 && (e += this.limit);
              }
            } else e = t(0, e, this.limit);
            if (e === this.targetScroll) {
              (u?.(this), c?.(this));
              return;
            }
            if (((this.userData = m ?? {}), i)) {
              ((this.animatedScroll = this.targetScroll = e),
                this.setScroll(this.scroll),
                this.reset(),
                this.preventNextNativeScrollEvent(),
                this.emit(),
                c?.(this),
                (this.userData = {}),
                requestAnimationFrame(() => {
                  this.dispatchScrollendEvent();
                }));
              return;
            }
            (h || (this.targetScroll = e),
              "number" == typeof o && "function" != typeof r
                ? (r = l)
                : "function" == typeof r && "number" != typeof o && (o = 1),
              this.animate.fromTo(this.animatedScroll, e, {
                duration: o,
                easing: r,
                lerp: s,
                onStart: () => {
                  (n && (this.isLocked = !0),
                    (this.isScrolling = "smooth"),
                    u?.(this));
                },
                onUpdate: (e, t) => {
                  ((this.isScrolling = "smooth"),
                    (this.lastVelocity = this.velocity),
                    (this.velocity = e - this.animatedScroll),
                    (this.direction = Math.sign(this.velocity)),
                    (this.animatedScroll = e),
                    this.setScroll(this.scroll),
                    h && (this.targetScroll = e),
                    t || this.emit(),
                    t &&
                      (this.reset(),
                      this.emit(),
                      c?.(this),
                      (this.userData = {}),
                      requestAnimationFrame(() => {
                        this.dispatchScrollendEvent();
                      }),
                      this.preventNextNativeScrollEvent()));
                },
              }));
          }
        }
      }
      preventNextNativeScrollEvent() {
        ((this._preventNextNativeScrollEvent = !0),
          requestAnimationFrame(() => {
            this._preventNextNativeScrollEvent = !1;
          }));
      }
      checkNestedScroll(e, { deltaX: t, deltaY: a }) {
        let i,
          n,
          o,
          r,
          s,
          l,
          u,
          c,
          d,
          h,
          m,
          p,
          g,
          f,
          y = Date.now(),
          k = (e._lenis ??= {}),
          v = this.options.gestureOrientation;
        if (y - (k.time ?? 0) > 2e3) {
          k.time = Date.now();
          let t = window.getComputedStyle(e);
          k.computedStyle = t;
          let a = t.overflowX,
            d = t.overflowY;
          if (
            ((i = ["auto", "overlay", "scroll"].includes(a)),
            (n = ["auto", "overlay", "scroll"].includes(d)),
            (k.hasOverflowX = i),
            (k.hasOverflowY = n),
            (!i && !n) ||
              ("vertical" === v && !n) ||
              ("horizontal" === v && !i))
          )
            return !1;
          ((s = e.scrollWidth),
            (l = e.scrollHeight),
            (u = e.clientWidth),
            (c = e.clientHeight),
            (o = s > u),
            (r = l > c),
            (k.isScrollableX = o),
            (k.isScrollableY = r),
            (k.scrollWidth = s),
            (k.scrollHeight = l),
            (k.clientWidth = u),
            (k.clientHeight = c));
        } else
          ((o = k.isScrollableX),
            (r = k.isScrollableY),
            (i = k.hasOverflowX),
            (n = k.hasOverflowY),
            (s = k.scrollWidth),
            (l = k.scrollHeight),
            (u = k.clientWidth),
            (c = k.clientHeight));
        if (
          (!i && !n) ||
          (!o && !r) ||
          ("vertical" === v && (!n || !r)) ||
          ("horizontal" === v && (!i || !o)) ||
          ("horizontal" === v
            ? (d = "x")
            : "vertical" === v
              ? (d = "y")
              : (0 !== t && i && o && (d = "x"),
                0 !== a && n && r && (d = "y")),
          !d)
        )
          return !1;
        if ("x" === d)
          ((h = e.scrollLeft), (m = s - u), (p = t), (g = i), (f = o));
        else {
          if ("y" !== d) return !1;
          ((h = e.scrollTop), (m = l - c), (p = a), (g = n), (f = r));
        }
        return (p > 0 ? h < m : h > 0) && g && f;
      }
      get rootElement() {
        return this.options.wrapper === window
          ? document.documentElement
          : this.options.wrapper;
      }
      get limit() {
        return this.options.__experimental__naiveDimensions
          ? this.isHorizontal
            ? this.rootElement.scrollWidth - this.rootElement.clientWidth
            : this.rootElement.scrollHeight - this.rootElement.clientHeight
          : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
      }
      get isHorizontal() {
        return "horizontal" === this.options.orientation;
      }
      get actualScroll() {
        let e = this.options.wrapper;
        return this.isHorizontal
          ? (e.scrollX ?? e.scrollLeft)
          : (e.scrollY ?? e.scrollTop);
      }
      get scroll() {
        var e;
        return this.options.infinite
          ? ((this.animatedScroll % (e = this.limit)) + e) % e
          : this.animatedScroll;
      }
      get progress() {
        return 0 === this.limit ? 1 : this.scroll / this.limit;
      }
      get isScrolling() {
        return this._isScrolling;
      }
      set isScrolling(e) {
        this._isScrolling !== e &&
          ((this._isScrolling = e), this.updateClassName());
      }
      get isStopped() {
        return this._isStopped;
      }
      set isStopped(e) {
        this._isStopped !== e &&
          ((this._isStopped = e), this.updateClassName());
      }
      get isLocked() {
        return this._isLocked;
      }
      set isLocked(e) {
        this._isLocked !== e && ((this._isLocked = e), this.updateClassName());
      }
      get isSmooth() {
        return "smooth" === this.isScrolling;
      }
      get className() {
        let e = "lenis";
        return (
          this.options.autoToggle && (e += " lenis-autoToggle"),
          this.isStopped && (e += " lenis-stopped"),
          this.isLocked && (e += " lenis-locked"),
          this.isScrolling && (e += " lenis-scrolling"),
          "smooth" === this.isScrolling && (e += " lenis-smooth"),
          e
        );
      }
      updateClassName() {
        (this.cleanUpClassName(),
          (this.rootElement.className =
            `${this.rootElement.className} ${this.className}`.trim()));
      }
      cleanUpClassName() {
        this.rootElement.className = this.rootElement.className
          .replace(/lenis(-\w+)?/g, "")
          .trim();
      }
    };
  let c = new Set(),
    d = null,
    h = null,
    m = () => {},
    p = (e) => {
      let t = [];
      (c.forEach((a) => {
        let i = a(e);
        "function" == typeof i && t.push(i);
      }),
        t.forEach((e) => e()));
    },
    g = (e) => {
      if (e.defaultPrevented) return null;
      let t = e.target?.closest?.('a[href^="#"]'),
        a = t?.getAttribute("href");
      return a && "#" !== a
        ? document.getElementById(decodeURIComponent(a.slice(1)))
        : null;
    };
  e.s(
    [
      "u",
      0,
      function ({ offset: e = -88 } = {}) {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          let e = !1,
            t = window.scrollY,
            a = () => {
              let a = window.scrollY,
                i = a - t;
              ((t = a),
                p({ y: a, velocity: i, direction: Math.sign(i) }),
                (e = !1));
            },
            i = () => {
              e || ((e = !0), requestAnimationFrame(a));
            },
            n = (e) => {
              let t = g(e);
              t && (e.preventDefault(), t.scrollIntoView({ behavior: "auto" }));
            };
          return (
            window.addEventListener("scroll", i, { passive: !0 }),
            document.addEventListener("click", n),
            a(),
            () => {
              (window.removeEventListener("scroll", i),
                document.removeEventListener("click", n));
            }
          );
        }
        d = new u({ lerp: 0.085, wheelMultiplier: 0.9 });
        let t = (t) => {
          let a = g(t);
          a && (t.preventDefault(), d?.scrollTo(a, { offset: e }), m());
        };
        (document.addEventListener("click", t),
          d.on("scroll", (e) =>
            p({ y: e.scroll, velocity: e.velocity, direction: e.direction }),
          ));
        let a = (e) => {
          ((h = null),
            d &&
              (d.raf(e),
              "smooth" === d.isScrolling && (h = requestAnimationFrame(a))));
        };
        return (
          (m = () => {
            null === h && d && ((d.time = 0), (h = requestAnimationFrame(a)));
          }),
          d.on("virtual-scroll", () => m()),
          p({ y: window.scrollY, velocity: 0, direction: 0 }),
          () => {
            (document.removeEventListener("click", t),
              null !== h && cancelAnimationFrame(h),
              (h = null),
              (m = () => {}),
              d?.destroy(),
              (d = null));
          }
        );
      },
      "V",
      0,
      (e) => (c.add(e), () => c.delete(e)),
      "i",
      0,
      (e) => {
        d
          ? (d.scrollTo(e), m())
          : window.scrollTo({ top: e, behavior: "auto" });
      },
    ],
    92466,
  );
});
declare([4084, 74183], (e) => {
  let t = "sound",
    a = null,
    i = null,
    n = !1,
    o = 0,
    r = (() => {
      try {
        return "off" === localStorage.getItem(t);
      } catch {
        return !1;
      }
    })(),
    s = new Set(),
    l = (e) => i?.[e],
    u = () => n && !!a,
    c = () => r,
    d = () =>
      n &&
      !r &&
      "u" > typeof document &&
      !document.hidden &&
      !!a &&
      "closed" !== a.state,
    h = (e) => (s.add(e), () => s.delete(e)),
    m = () => s.forEach((e) => e()),
    p = () =>
      new Promise((e) =>
        d() && a
          ? "running" === a.state
            ? e(a)
            : void a.resume().then(
                () => e(d() ? a : null),
                () => e(null),
              )
          : e(null),
      );
  function g(e) {
    d() && a && ("running" === a.state ? e(a) : p().then((t) => t && e(t)));
  }
  function f(e, t, i) {
    if (!a) return;
    let n = a.currentTime;
    ("function" == typeof e.cancelAndHoldAtTime
      ? e.cancelAndHoldAtTime(n)
      : (e.cancelScheduledValues(n), e.setValueAtTime(e.value, n)),
      e.linearRampToValueAtTime(t, n + Math.max(i, 0.01)));
  }
  let y = 0;
  function k(e) {
    if (!i || !a) return;
    let t = i.music.gain,
      n = a.currentTime;
    n + e <= y ||
      (f(t, 0.7, 0.08),
      (y = n + e),
      t.setValueAtTime(0.7, y),
      t.linearRampToValueAtTime(1, y + 0.4));
  }
  let v = !1;
  e.s(
    [
      "S",
      0,
      l,
      "x",
      0,
      d,
      "a",
      0,
      k,
      "O",
      0,
      f,
      "U",
      0,
      function () {
        v ||
          ((v = !0),
          ["click", "keydown", "touchend"].forEach((e) =>
            window.addEventListener(
              e,
              () => {
                (n && a?.state === "running") ||
                  (function () {
                    try {
                      let e, t, o, r;
                      if (
                        (a ||
                          ((e = (a = new (
                            window.AudioContext ?? window.webkitAudioContext
                          )()).createDynamicsCompressor()),
                          (e.threshold.value = -3),
                          (e.knee.value = 0),
                          (e.ratio.value = 20),
                          (e.attack.value = 0.003),
                          (e.release.value = 0.15),
                          e.connect(a.destination),
                          (t = (t, i = e) => {
                            if (!a) throw Error("AudioContext not ready");
                            let n = a.createGain();
                            return ((n.gain.value = t), n.connect(i), n);
                          }),
                          ((o = a.createDynamicsCompressor()).threshold.value =
                            -28),
                          (o.ratio.value = 6),
                          o.connect(t(1.6)),
                          (r = t(1, t(0.22))),
                          (i = { voice: o, sfx: t(0.5), music: r })),
                        !a)
                      )
                        return;
                      a.resume();
                      let s = a.createBufferSource();
                      ((s.buffer = a.createBuffer(1, 1, 22050)),
                        s.connect(a.destination),
                        s.start(0),
                        n || ((n = !0), m()));
                    } catch {}
                  })();
              },
              { passive: !0, capture: !0 },
            ),
          ),
          document.addEventListener("visibilitychange", () => {
            (clearTimeout(o),
              document.hidden
                ? (o = setTimeout(() => {
                    document.hidden && a?.suspend().catch(() => {});
                  }, 400))
                : n && a?.resume().catch(() => {}),
              m());
          }));
      },
      "y",
      0,
      c,
      "G",
      0,
      u,
      "m",
      0,
      h,
      "i",
      0,
      p,
      "R",
      0,
      function (e) {
        r = e;
        try {
          localStorage.setItem(t, r ? "off" : "on");
        } catch {}
        m();
      },
      "T",
      0,
      g,
    ],
    74183,
  );
  let w = "/assets/audio/",
    b = [
      "pen",
      "erase",
      "brush",
      "fall-in",
      "whoosh",
      "land",
      "bubble-pop",
      "boing",
    ],
    S = new Set([
      "brush",
      "fall-in",
      "whoosh",
      "wheel-spin",
      "deck-ratchet",
      "section-sheet",
      "count-up",
      "dive",
      "splash",
    ]),
    E = null,
    L = new Map(),
    T = new Map(),
    A = new WeakMap(),
    x = [];
  function I(e, t) {
    return (
      L.has(e) ||
        L.set(
          e,
          (E ??= fetch(`${w}manifest.json`)
            .then((e) => e.json())
            .then((e) =>
              Object.fromEntries(
                Object.entries({ ...e.sfx, ...e.notes }).map(([e, t]) => [
                  e,
                  w + t.file,
                ]),
              ),
            )
            .catch(() => ({})))
            .then((t) => (t[e] ? fetch(t[e]) : Promise.reject()))
            .then((e) => e.arrayBuffer())
            .then((e) => new Promise((a, i) => t.decodeAudioData(e, a, i)))
            .catch(() => null),
        ),
      L.get(e)
    );
  }
  function M(
    e,
    {
      volume: t = 1,
      pan: a = 0,
      rate: i = 1,
      delay: n = 0,
      length: o = 0,
    } = {},
  ) {
    if (!d()) return null;
    let r = performance.now();
    if (r - (T.get(e) ?? -1 / 0) < 60) return null;
    T.set(e, r);
    let s = {
      amp: null,
      source: null,
      stopped: !1,
      stop(e = 0.2) {
        if (((this.stopped = !0), this.source && this.amp)) {
          f(this.amp.gain, 0, e);
          try {
            this.source.stop(this.source.context.currentTime + e + 0.02);
          } catch {}
        }
      },
    };
    return (
      g((u) =>
        I(e, u).then((c) => {
          let h = (performance.now() - r) / 1e3;
          if (!c || s.stopped || !d() || 1e3 * h > 350) return;
          let m = u.currentTime + Math.max(0, n - h);
          if (
            (x = x.filter(([, e]) => e > m - 5)).filter(
              ([e, t]) => e <= m && t > m,
            ).length >= 8
          )
            return;
          let p = Math.min(
            (function (e) {
              if (!A.has(e)) {
                let t = e.getChannelData(0),
                  a = t.length - 1;
                for (; a > 0 && 0.01 > Math.abs(t[a]);) a -= 1;
                A.set(e, a / e.sampleRate);
              }
              return A.get(e);
            })(c) / i,
            o || 1 / 0,
          );
          x.push([m, m + p]);
          let g = u.createBufferSource(),
            f = u.createGain();
          ((g.buffer = c), (g.playbackRate.value = i), (f.gain.value = t));
          let y = g.connect(f);
          if (a && u.createStereoPanner) {
            let e = u.createStereoPanner();
            ((e.pan.value = a), (y = y.connect(e)));
          }
          let v = l("sfx");
          (v && y.connect(v),
            (g.onended = () => g.disconnect()),
            g.start(m),
            o &&
              (f.gain.setValueAtTime(t, m + o - 0.08),
              f.gain.linearRampToValueAtTime(0, m + o),
              g.stop(m + o + 0.02)),
            Object.assign(s, { source: g, amp: f }),
            S.has(e) && k(m - u.currentTime + Math.min(p, 1.6)));
        }),
      ),
      s
    );
  }
  let j = new WeakMap(),
    C = !1;
  e.s(
    [
      "u",
      0,
      function () {
        if (C) return;
        C = !0;
        let e = !1;
        h(() => {
          e || !u() || c() || ((e = !0), g((e) => b.forEach((t) => I(t, e))));
        });
      },
      "$",
      0,
      M,
      "P",
      0,
      function (e, t, a) {
        if (!e) return null;
        let i = j.get(e);
        return (i || ((i = new Set()), j.set(e, i)), i.has(t))
          ? null
          : (i.add(t), M(t, a));
      },
    ],
    4084,
  );
});
declare([28434], (e) => {
  e.s([
    "f",
    0,
    function (e = document) {
      e.querySelectorAll("[data-split]").forEach((e) => {
        let t = (e.textContent ?? "").trim().replace(/\s+/g, " ");
        if (e.dataset.splitText === t && e.querySelector(".w")) return;
        e.dataset.splitText = t;
        let a = t.split(" ");
        (e.style.setProperty("--wn", String(a.length)),
          e.replaceChildren(
            ...a.flatMap((e, t) => {
              let i = document.createElement("span");
              ((i.className = "w"), i.style.setProperty("--wi", String(t)));
              let n = document.createElement("span");
              return (
                (n.textContent = e),
                i.append(n),
                t < a.length - 1 ? [i, " "] : [i]
              );
            }),
          ));
      });
    },
  ]);
});
declare([89958], (e) => {
  var t = e.i(6315),
    a = e.i(74189),
    i = e.i(11974),
    n = e.i(4084);
  let o = "tejo:guide",
    r = (e) => Math.min(1, Math.max(0, e)),
    s = (e, t, a) => e + (t - e) * a,
    l = (e) => {
      let t = e.querySelector("svg");
      if (!t) return { x: 0, y: 0, size: 0 };
      let a = t.getBoundingClientRect();
      return { x: a.left, y: a.top, size: a.width };
    },
    u = () => {
      let e = (947 * window.innerWidth) / 28;
      return {
        x: window.innerWidth / 2 - (477 / 947) * e,
        y: window.innerHeight / 2 - (474 / 947) * e,
        size: e,
      };
    },
    c = (e, t, a, i) => {
      let n,
        o = e.size * (t.size / e.size) ** a,
        l = (n = r(i(a))) * n * (3 - 2 * n);
      return {
        x:
          s(e.x + (477 / 947) * e.size, t.x + (477 / 947) * t.size, l) -
          (477 / 947) * o,
        y:
          s(e.y + (474 / 947) * e.size, t.y + (474 / 947) * t.size, l) -
          (474 / 947) * o,
        size: o,
      };
    };
  function d(e) {
    let t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    (t.setAttribute("class", "tejo-zoom"),
      t.setAttribute("aria-hidden", "true"),
      t.setAttribute("preserveAspectRatio", "none"));
    let a = e.querySelector("svg > g");
    return (a && t.append(a.cloneNode(!0)), document.body.append(t), t);
  }
  let h = (e, { x: t, y: a, size: i }) => {
      let n = 947 / i;
      e.setAttribute(
        "viewBox",
        `${(-t * n).toFixed(3)} ${(-a * n).toFixed(3)} ${(window.innerWidth * n).toFixed(3)} ${(window.innerHeight * n).toFixed(3)}`,
      );
    },
    m = (e, t) =>
      new Promise((a) => {
        let i = performance.now(),
          n = (o) => {
            let s = r((o - i) / e);
            (t(s), s < 1 ? requestAnimationFrame(n) : a());
          };
        requestAnimationFrame(n);
      });
  async function p(e, t) {
    if ("u" < typeof document || !e) return;
    let a = document.documentElement;
    if (!a.classList.contains("is-tejo-arriving")) return;
    let i = d(e),
      o = u();
    if (
      (h(i, o),
      e.classList.add("is-away"),
      a.classList.remove("is-tejo-arriving"),
      t?.addEventListener("abort", () => i.remove(), { once: !0 }),
      await m(900, (t) =>
        h(
          i,
          c(o, l(e), 1 - (1 - t) ** 3, (e) => (e - 0.35) / 0.65),
        ),
      ),
      i.remove(),
      e.classList.remove("is-away"),
      t?.aborted)
    )
      return;
    let r = l(e);
    (0, n.$)("land", {
      volume: 0.5,
      pan: ((r.x + r.size / 2) / window.innerWidth - 0.5) * 0.8,
    });
  }
  e.s([
    "B",
    0,
    function () {
      try {
        let e = sessionStorage.getItem(o);
        return (sessionStorage.removeItem(o), e);
      } catch {
        return null;
      }
    },
    "m",
    0,
    p,
    "n",
    0,
    function (e) {
      if (!e) return () => {};
      let t = (0, i.G)(location.pathname);
      if (!t) return () => {};
      let a = null,
        r = (r) => {
          let s = r.target?.closest?.("a[href]");
          if (
            !s ||
            r.defaultPrevented ||
            0 !== r.button ||
            r.metaKey ||
            r.ctrlKey ||
            r.shiftKey ||
            r.altKey ||
            s.target ||
            s.hasAttribute("download")
          )
            return;
          let p = new URL(s.href, location.href);
          if (p.origin !== location.origin) return;
          let g = (0, i.G)(p.pathname);
          if (!g || g === t) return;
          try {
            sessionStorage.setItem(o, t);
          } catch {}
          if (
            matchMedia("(prefers-reduced-motion: reduce)").matches ||
            (r.preventDefault(), a)
          )
            return;
          let f = l(e),
            y = d(e);
          ((a = y),
            h(y, f),
            e.classList.add("is-away"),
            document.documentElement.classList.add("is-tejo-leaving"),
            (0, n.$)("whoosh", {
              volume: 0.7,
              pan: ((f.x + f.size / 2) / window.innerWidth - 0.5) * 0.8,
            }),
            m(650, (e) =>
              h(
                y,
                c(f, u(), e * e * e, (e) => e / 0.6),
              ),
            ).then(() => {
              if (a === y) {
                if ((0, i.v)(p)) {
                  let e = document.documentElement;
                  (e.classList.add("is-tejo-arriving", "is-guided"),
                    e.classList.remove("is-tejo-leaving"));
                }
                (0, i.b)(p.href);
              }
            }));
        },
        s = (t) => {
          t.persisted &&
            a &&
            (a.remove(),
            (a = null),
            e.classList.remove("is-away"),
            document.documentElement.classList.remove("is-tejo-leaving"));
        };
      return (
        document.addEventListener("click", r),
        window.addEventListener("pageshow", s),
        () => {
          (document.removeEventListener("click", r),
            window.removeEventListener("pageshow", s),
            a?.remove(),
            (a = null),
            document.documentElement.classList.remove("is-tejo-leaving"));
        }
      );
    },
    "p",
    0,
    (e, t) => {
      e?.dispatchEvent(new CustomEvent("tejo:move", { detail: t }));
    },
    "R",
    0,
    (e, i) => {
      let n, o;
      e?.dispatchEvent(
        new CustomEvent("tejo:say", {
          detail:
            ((n = a.f.guide),
            Array.isArray((o = (0, t.O)(n[i])))
              ? o[Math.floor(Math.random() * o.length)]
              : ""),
        }),
      );
    },
    "o",
    0,
    function (e) {
      let a = (0, t.K)(e.replace(/index\.html$/, "")).replace(/\/?$/, "/");
      return "/services/landing-page/" === a
        ? "atLandingPage"
        : "/services/company-profile/" === a
          ? "atCompanyProfile"
          : "atServices";
    },
  ]);
});
declare([28641], (e) => {
  e.s([
    "f",
    0,
    function (e, t = document) {
      t.querySelectorAll(e).forEach((e) => {
        let t = (
          e.querySelector(".roll__a")?.textContent ??
          e.textContent ??
          ""
        ).trim();
        if (!t || (e.dataset.rolled === t && e.querySelector(".roll__a")))
          return;
        e.dataset.rolled = t;
        let a = document.createElement("span");
        ((a.className = "roll__a"), (a.textContent = t));
        let i = document.createElement("span");
        ((i.className = "roll__b"),
          i.setAttribute("aria-hidden", "true"),
          [...t].forEach((e, t) => {
            let a = document.createElement("span");
            ((a.textContent = " " === e ? " " : e),
              a.style.setProperty("--i", String(t)),
              i.append(a));
          }));
        let n = document.createElement("span");
        ((n.className = "roll"), n.append(a, i), e.replaceChildren(n));
      });
    },
  ]);
});
declare([27751], (e) => {
  e.s([
    "f",
    0,
    function (e) {
      if (!e) return () => {};
      let t = (t) => {
        let a = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!document.startViewTransition || a)
          return void window.theme?.toggle();
        let {
            left: i,
            top: n,
            width: o,
            height: r,
          } = e.getBoundingClientRect(),
          s = t.clientX || i + o / 2,
          l = t.clientY || n + r / 2,
          u = Math.hypot(
            Math.max(s, window.innerWidth - s),
            Math.max(l, window.innerHeight - l),
          );
        document
          .startViewTransition(() => {
            window.theme?.toggle();
          })
          .ready.then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${s}px ${l}px)`,
                  `circle(${u}px at ${s}px ${l}px)`,
                ],
              },
              {
                duration: 700,
                easing: "cubic-bezier(0.76, 0, 0.24, 1)",
                pseudoElement: "::view-transition-new(root)",
              },
            );
          })
          .catch(() => {});
      };
      return (
        e.addEventListener("click", t),
        () => e.removeEventListener("click", t)
      );
    },
  ]);
});
declare([31302], (e) => {
  let t = null,
    a = 0;
  e.s([
    "f",
    0,
    function (e, i = 2200) {
      "u" > typeof document &&
        (t ||
          (((t = document.createElement("div")).className = "toast"),
          t.setAttribute("role", "status")),
        t.isConnected || document.body.append(t),
        (t.textContent = e),
        t.classList.add("is-visible"),
        clearTimeout(a),
        (a = setTimeout(() => t?.classList.remove("is-visible"), i)));
    },
  ]);
});
declare([52935], (e) => {
  var t = e.i(43559),
    a = e.i(4084);
  e.s([
    "f",
    0,
    function (e) {
      let i;
      if (!e) return () => {};
      let n = e.querySelector(".wm"),
        o = e.querySelector("[data-wm-hit]"),
        r = e.querySelector("[data-wm-spread]");
      if (!n) return () => {};
      let s = new IntersectionObserver(
        ([e]) => {
          (n.classList.toggle("is-in", e.isIntersecting),
            e.isIntersecting &&
              (0, a.P)(n, "dive", { volume: 0.8 }) &&
              ((0, a.$)("splash", { volume: 0.8, delay: 0.8 }),
              n.querySelectorAll(".wm__letter").forEach((e, t) =>
                (0, a.$)(`note-${t}`, {
                  volume: 0.7,
                  delay: (t + 1) * 0.07,
                  length: 0.35,
                }),
              ),
              (0, a.$)("dot-pluck", { volume: 0.8, delay: 0.55 }),
              (0, a.$)("line-draw", { volume: 0.8, delay: 0.7 }),
              (0, a.$)("type-1", { delay: 1 })));
        },
        { threshold: 0.35 },
      );
      if ((s.observe(n), !o || !r)) return () => s.disconnect();
      let l = (i = [
        ...t.M.socials,
        { label: "Email", handle: t.M.email, url: `mailto:${t.M.email}` },
      ]).map((e, t) => {
        let a = i.length > 1 ? t / (i.length - 1) : 0.5;
        return { ...e, k: t, deg: -152 + 124 * a, tilt: (a - 0.5) * 10 };
      });
      r.innerHTML = l
        .map(
          (e) => `
    <a class="wm-card" href="${e.url}" ${e.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}
       style="--k:${e.k}; --deg:${e.deg}; --r:${e.tilt.toFixed(1)}deg" tabindex="-1">
      <b>${e.label}</b><small>${e.handle}</small>
    </a>`,
        )
        .join("");
      let u = () => {
          let t = n.dataset.at;
          if (!t) return;
          let [a, i, o, s] = t.split(",").map(Number),
            u = n.getBoundingClientRect(),
            c = e.getBoundingClientRect(),
            d = u.left - c.left + (a / o) * u.width,
            h = u.top - c.top + (i / s) * u.height,
            m = Math.max(1.3 * u.height, 150);
          (r.style.setProperty("--ax", `${d}px`),
            r.style.setProperty("--ay", `${h}px`));
          let p = c.width < 640;
          [...r.children].forEach((e, t) => {
            let a = (l[t].deg * Math.PI) / 180,
              i = e.offsetWidth / 2 + 8,
              n = Math.min(
                Math.max(d + Math.cos(a) * m * (p ? 0.9 : 1.25), i),
                c.width - i,
              );
            (e.style.setProperty("--dx", `${(n - d).toFixed(1)}px`),
              e.style.setProperty(
                "--dy",
                `${(Math.sin(a) * m * (p ? 1.35 : 1)).toFixed(1)}px`,
              ));
          });
        },
        c = 0,
        d = 0,
        h = (e) => {
          (clearTimeout(c),
            e && !r.classList.contains("is-open") && (d = performance.now()),
            e && u(),
            n.classList.toggle("is-at", e),
            r.classList.toggle("is-open", e),
            o.setAttribute("aria-expanded", String(e)),
            [...r.children].forEach((t) =>
              t.setAttribute("tabindex", e ? "0" : "-1"),
            ));
        },
        m = () => {
          (clearTimeout(c), (c = setTimeout(() => h(!1), 280)));
        },
        p = (e) => (t) => {
          "touch" !== t.pointerType && e();
        },
        g = p(() => h(!0)),
        f = p(m),
        y = p(() => clearTimeout(c)),
        k = p(m),
        v = () => {
          performance.now() - d < 450 || h(!r.classList.contains("is-open"));
        },
        w = (e) => {
          ("Enter" === e.key || " " === e.key) &&
            (e.preventDefault(), h(!0), r.querySelector("a")?.focus());
        },
        b = (t) => {
          e.contains(t.relatedTarget) || m();
        },
        S = (e) => {
          if ("Escape" !== e.key) return;
          let t = r.contains(document.activeElement);
          (h(!1), t && o.focus());
        },
        E = (e) => {
          r.classList.contains("is-open") &&
            !r.contains(e.target) &&
            e.target !== o &&
            h(!1);
        },
        L = () => {
          r.classList.contains("is-open") && u();
        };
      return (
        o.addEventListener("pointerenter", g),
        o.addEventListener("pointerleave", f),
        r.addEventListener("pointerenter", y),
        r.addEventListener("pointerleave", k),
        o.addEventListener("click", v),
        o.addEventListener("keydown", w),
        e.addEventListener("focusout", b),
        document.addEventListener("keydown", S),
        document.addEventListener("pointerdown", E),
        window.addEventListener("resize", L),
        () => {
          (s.disconnect(),
            clearTimeout(c),
            o.removeEventListener("pointerenter", g),
            o.removeEventListener("pointerleave", f),
            r.removeEventListener("pointerenter", y),
            r.removeEventListener("pointerleave", k),
            o.removeEventListener("click", v),
            o.removeEventListener("keydown", w),
            e.removeEventListener("focusout", b),
            document.removeEventListener("keydown", S),
            document.removeEventListener("pointerdown", E),
            window.removeEventListener("resize", L));
        }
      );
    },
  ]);
});
declare([74189], (e) => {
  e.s([
    "f",
    0,
    {
      lines: {
        en: [
          "DANISH told me to stand here. That was three hours ago.",
          "I was promised breaks. I have seen no breaks.",
          "Please scroll. My leg is tired. I only have the one.",
          "If you hire him, maybe he'll let me sit down.",
          "I'm not bored. I'm “on standby”. Totally different.",
          "Day 47 of guarding this headline.",
          "He said it was “just for the demo”. In 2024.",
          "Blink twice if he's keeping you here too.",
          "My contract says “mascot”. Not “security guard”.",
          "Fine. I'll keep floating. For you.",
          "Could someone ask him about my raise?",
          "Don't tell DANISH, but it's nicer further down.",
          "I rehearsed this hover for weeks. Please notice.",
          "My packet is heavy. Nobody ever asks what's in it.",
          "Performance review is on Friday. Look busy with me.",
          "I asked for a hammock. He gave me a CSS animation.",
          "Every time you scroll, I get a tiny bonus. Allegedly.",
          "I'm technically a letter. The second “a”. Some respect, please.",
          "Standing still is harder than it looks. The bobbing is on purpose.",
          "He deployed me on a Friday. I've never fully recovered.",
          "I know this headline by heart. Test me.",
          "Legend says if you hire him, I get a weekend.",
          "My therapist says to set boundaries. I live in a div.",
          "This is my good side. They're all my good side.",
          "I'm load-bearing. If I leave, the hero falls over.",
          "Quick, look professional. He's checking the analytics.",
          "I float because the floor is lava. Also because CSS.",
          "I was told to “add personality”. Is this enough personality?",
          "I'm Tejo, by the way. Nobody ever asks.",
          "DANISH's the boss. I'm Tejo. I'm… the staff.",
          "Name's Tejo. Occupation: standing here.",
          "DANISH named me Tejo. I wasn't consulted.",
          "Tejo. Two syllables. Easy to remember, easy to hire.",
        ],
      },
      docked: {
        en: [
          "Promoted to the corner. Still no chair.",
          "I can see everything from up here. Send help.",
          "Click me to go home. Please. I'd like to go home.",
          "Corner office! It's 48 pixels wide.",
          "From up here I supervise. Mostly I float.",
          "Keep scrolling, I'll hold the fort. Tiny fort. It's me.",
          "New job title: Head of Top-Left.",
          "Lost? I'm the way home. That's my whole job now.",
        ],
      },
      sections: {
        projects: {
          en: [
            "The ones I am allowed to show. I dusted every card myself.",
            "Press / to search. I learned that shortcut the hard way.",
            "Open a case study. I wrote none of them, but I approve.",
            "Some of these have a live preview. Go poke the real thing.",
            "This is the archive. I'm the archivist. Unpaid.",
          ],
        },
        case: {
          en: [
            "A closer look at the project. I supervised from the corner.",
            "Scroll down for the numbers. He actually measures things.",
            "Press / up top if you want to jump to another project.",
            "Want something built like this? The services page has the prices.",
          ],
        },
        services: {
          en: [
            "Prices out in the open. Revolutionary, apparently.",
            "No mystery quotes here. Even year two is written down.",
            "You keep the domain and the code. I keep this corner.",
            "50% to start, 50% when you're happy. Simple.",
            "Pick a package or just message him on WhatsApp. I don't take commission.",
          ],
        },
        blog: {
          en: [
            "Notes on building websites. No listicles, I checked.",
            "He writes these between builds. I proofread. Badly.",
            "Pick an article. I'll wait here. I always do.",
            "Reading about websites is fine. Getting one built is better. Just saying.",
          ],
        },
        "blog-article": {
          en: [
            "Take your time. I'm a fast reader, but I'll pretend I'm not.",
            "The table of contents is on the left if you want to skip ahead.",
            "Questions after this? WhatsApp is at the bottom. He answers.",
            "Use the examples to plan your own project.",
          ],
        },
        "services-landing": {
          en: [
            "Built for ad clicks that can't wait five seconds to load.",
            "One page, one job: turn visitors into WhatsApp chats.",
            "2 to 5 working days. Faster than my last vacation, which was never.",
            "The static version sits on a CDN: fast on cheap phones, zero hosting bill.",
            "Running Google or Meta ads? Make sure the page actually loads.",
          ],
        },
        "services-company": {
          en: [
            "A proper home for your company, not a 2018 template.",
            "Bilingual if you need it. Like me, minus the attitude.",
            "Static if it rarely changes, CMS if your team edits every week.",
            "Every account registered in your name. Nobody holds your domain hostage.",
            "2 to 10 pages, structured so buyers and Google both get it.",
          ],
        },
        "svc-proof": {
          en: [
            "Real sites, still live. Go test their speed if you don't trust me.",
            "Click any card to read the full story behind the build.",
            "No stock mockups here. Every screenshot is a shipped system.",
          ],
        },
        "svc-prices": {
          en: [
            "Look at the renewal column too. No surprise bill in year two.",
            "Every package gets a written quote before you pay a cent.",
            "Not sure which tier fits? Hit the WhatsApp button and ask him.",
          ],
        },
        "svc-terms": {
          en: [
            "Three months of fixes. If something breaks, he fixes it free.",
            "50% deposit, 50% on handover. You see the finished site first.",
            "Domain, hosting, repo: all handed over to you when it's done.",
          ],
        },
        "svc-faq": {
          en: [
            "Still got a question not on this list? WhatsApp is free.",
            "Go on, open the accordions. They make a nice little click.",
            "Spoiler: yes, you really own the domain and source code.",
          ],
        },
        footer: {
          en: [
            "Look, I'm the “a” in his name again! Best part of the scroll.",
            "Down in the sea! Don't worry, I'm waterproof.",
            "Try hovering over the A in DANISH.",
            "You scrolled all the way down! Message him so I can take five.",
          ],
        },
        about: {
          en: [
            "That's him. Better in person. Slightly taller.",
            "He started as an intern. I started as a letter.",
            "Read this bit slowly. He'll know if you skimmed.",
          ],
        },
        work: {
          en: [
            "Go on, drag the cards. They like it.",
            "Every one of these projects, I was there. Floating.",
            "Open one. The case studies are the good bit.",
          ],
        },
        hire: {
          en: [
            "Fixed price, written quote within a day. He means it.",
            "Click “See services & prices” if you want the full breakdown.",
            "Four steps from chat to launch. I supervise all four.",
          ],
        },
        experience: {
          en: [
            "His CV. Mine is one line: “stood here”.",
            "All those jobs, and he still has me working weekends.",
            "Every one of these came with a deadline. I watched.",
          ],
        },
        privacy: {
          en: [
            "The fine print, minus the fine print. Short and honest.",
            "Nobody sells your data here. I'd notice.",
            "Cookies, but the boring kind. No crumbs.",
          ],
        },
        "contact-page": {
          en: [
            "WhatsApp, email, socials. Every button here reaches him. I tested them all.",
            "He replies within 24 hours. If he's late, I sit on his keyboard.",
            "Not sure what to write? “Hi, I need a website” is plenty. I asked.",
          ],
        },
        contact: {
          en: [
            "Message him. Please. Then maybe I can clock out.",
            "The @ in his name opens his socials. I checked.",
            "You made it to the end! I'm so proud. And so tired.",
          ],
        },
      },
      time: {
        morning: {
          en: [
            "Morning. I've been here since last night.",
            "Coffee? No? Just me, then.",
          ],
        },
        afternoon: {
          en: [
            "It's lunchtime and I'm still on shift.",
            "Post-lunch slump. Floating at 40%.",
          ],
        },
        evening: {
          en: [
            "Almost home time. For you. Not for me.",
            "Golden hour. I look great in golden hour.",
          ],
        },
        night: {
          en: [
            "It's late. Why are we both still here?",
            "Night shift. The stars are my only coworkers.",
          ],
        },
      },
      dark: {
        en: [
          "Who turned off the sun?",
          "I glow a little in the dark. It's in the contract.",
          "The fireflies are my night-shift coworkers.",
        ],
      },
      boop: {
        en: [
          "Ow. Is this in my job description?",
          "Please, I'm working.",
          "Great. Now I have to file a report.",
          "Okay, that was kind of nice.",
          "Hey! I'm on the clock.",
          "Boop received. Processing…",
          "That's not how you use a mascot.",
          "Again. No, wait. Don't.",
          "Hey! Tejo has feelings too.",
        ],
      },
      streak: {
        5: {
          en: "That's five boops. I'm telling HR.",
        },
        10: {
          en: "Ten boops! A new record. Please stop.",
        },
        15: {
          en: "Fifteen. I'm filing a formal complaint.",
        },
        20: {
          en: "Twenty. You win. I have nothing left.",
        },
        30: {
          en: "Thirty?! That's it. I'm going on strike.",
        },
      },
      themeSpam: {
        3: {
          en: "Are you… testing the light switch?",
        },
        5: {
          en: "Day! Night! Day! I've got jet lag.",
        },
        8: {
          en: "Okay, disco mode unlocked. Happy now?",
        },
        12: {
          en: "I'm going to be sick. Pick one. Please.",
        },
      },

      hover: {
        en: [
          "Yes? Can I help you?",
          "Personal space, please.",
          "Hi! Don't tell him I waved.",
        ],
      },
      idle: {
        en: [
          "Hello? Are you still there?",
          "You went quiet. I'm not scared. You're scared.",
          "If you've fallen asleep: same.",
          "I'll just… keep floating, then.",
        ],
      },
      back: {
        en: [
          "You're back! I didn't move. I can't.",
          "Oh hi! I waited. Obviously.",
          "Welcome back. Nothing happened. Nothing ever happens.",
        ],
      },
      toDark: {
        en: ["Lights out! Finally, a nap.", "Ooh, night shift."],
      },
      toLight: {
        en: ["Aaah, my eyes!", "Good morning, apparently."],
      },
      guide: {
        atAbout: {
          en: [
            "This is the about page. Yes, I'm in it. Briefly.",
            "His whole story, minus the bugs he'd rather forget.",
            "Scroll down for the timeline. I'm not on it. Rude.",
          ],
        },
        atPrivacy: {
          en: [
            "The privacy page. Yes, someone reads these. You!",
            "Everything this site collects, on one page.",
            "Short version: nothing sold, nothing shady.",
          ],
        },
        atContact: {
          en: [
            "WhatsApp is fastest. I checked.",
            "Say hi. He replies within 24 hours. I make sure of it.",
            "Pick a button, any button. They all reach him.",
          ],
        },
        atProjects: {
          en: [
            "Here we are: every project, one room.",
            "Welcome to the archive. Touch everything.",
            "Made it! Search with / if you're in a hurry.",
          ],
        },
        atCase: {
          en: [
            "One of his real builds. Scroll down for the full breakdown.",
            "Here's the case study: problem, build, and actual numbers.",
          ],
        },
        atServices: {
          en: [
            "Welcome! These sample packages give you a starting point.",
            "Here's what DANISH builds—and yes, the prices are actually listed.",
            "Shopping for a website? Everything's written out plainly below.",
          ],
        },
        atLandingPage: {
          en: [
            "Landing pages! Fast on phones and built to turn clicks into chats.",
            "Here's the landing page breakdown: 2–5 days, and the static one has no hosting bill.",
            "Running ads? Let's make sure the page loads before people bounce.",
          ],
        },
        atCompanyProfile: {
          en: [
            "Company websites! Clean, credible, and 100% in your own name.",
            "From 2-page profiles to full bilingual sites—all scoped up front.",
            "Need a proper home for your business? Compare the tiers below.",
          ],
        },
        atBlog: {
          en: [
            "Welcome to the blog. Grab a coffee, I'll hold the page.",
            "The reading room! Quiet please. Except me.",
            "Articles and guides to help you plan a build.",
          ],
        },
        atArticle: {
          en: [
            "Here's the article. Scroll on, I'll keep the table of contents handy.",
            "Good pick. This one's worth the read.",
          ],
        },
        planeTease: {
          en: [
            "Hold still, I almost had it!",
            "It keeps doing laps. Showoff.",
            "One day I'll catch it. Today: no.",
            "That plane owes me rent.",
          ],
        },
        planePoke: {
          en: [
            "Ha! You poked it. Do it again.",
            "Careful, it's paper. And sensitive.",
            "It did a loop! I taught it that.",
          ],
        },
        atHome: {
          en: [
            "Back home! I kept your seat warm.",
            "Home again. Nothing moved. I checked.",
            "Welcome back. Same sky, same me.",
          ],
        },
      },
    },
  ]);
});
declare([89480], (e) => {
  e.s([
    "$",
    0,
    (e, t = document) => t.querySelector(e),
    "Y",
    0,
    (e, t = document) => [...t.querySelectorAll(e)],
  ]);
});
declare([65295], (e) => {
  var a = e.i(43476),
    t = e.i(71645),
    n = e.i(6315),
    i = e.i(83423),
    s = e.i(92466);
  let r = (e) => Math.min(1, Math.max(0, e)),
    o = (e, a, t) => r((e - a) / (t - a)),
    l = [
      {
        name: "--below-far",
        speed: 9,
        damp: 0.75,
        at: (e) => 1 - o(e, 0, 0.88),
      },
      {
        name: "--below-name",
        speed: 14,
        damp: 0.52,
        at: (e) => 1 - o(e, 0.08, 0.86),
      },
      {
        name: "--below-me",
        speed: 11.5,
        damp: 0.5,
        at: (e) => 1 - o(e, 0.16, 0.94),
      },
      {
        name: "--below-near",
        speed: 9.5,
        damp: 0.55,
        at: (e) => 1 - o(e, 0.28, 1),
      },
      { name: "--part", speed: 13, damp: 0.72, at: (e, a) => a / 0.42 },
      {
        name: "--step",
        speed: 10,
        damp: 0.52,
        at: (e, a) => {
          let t;
          return (t = o(a, 0.14, 0.54)) * t * (3 - 2 * t);
        },
      },
      { name: "--say", speed: 11, damp: 0.5, at: (e, a) => o(a, 0.4, 0.56) },
    ];
  var d = e.i(31119),
    c = e.i(64168);
  e.s(
    [
      "AboutHero",
      0,
      function ({ lang: e, home: o = !1 }) {
        let u = (0, i.f)(e),
          p = o ? "h2" : "h1",
          h = (0, t.useRef)(null);
        return (
          (0, t.useEffect)(
            () =>
              h.current
                ? (function (e) {
                    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
                      return () => {};
                    let a = e.querySelector(".depth");
                    if (!a) return () => {};
                    let t = l.map(() => ({ x: 0, v: 0 })),
                      n = 0,
                      i = 0,
                      o = 1,
                      d = 0,
                      c = 0,
                      u = () => {
                        let a = r(-e.getBoundingClientRect().top / o),
                          t = n ? r(a / n) : 1,
                          s = r((a - n - i) / (1 - n - i));
                        return l.map((e) => Math.min(1.1, e.at(t, s)));
                      },
                      p = () =>
                        l.forEach((e, n) =>
                          a.style.setProperty(e.name, t[n].x.toFixed(4)),
                        ),
                      h = () => {
                        let s = getComputedStyle(e);
                        ((n = Number(s.getPropertyValue("--enter")) || 0),
                          (i = Number(s.getPropertyValue("--hold")) || 0),
                          (o = Math.max(1, e.offsetHeight - a.offsetHeight)),
                          u().forEach((e, a) => (t[a] = { x: e, v: 0 })),
                          p());
                      },
                      m = (e) => {
                        let a = Math.min(0.05, Math.max(0.001, (e - c) / 1e3));
                        c = e;
                        let n = !1;
                        (u().forEach((e, i) => {
                          let s = t[i],
                            { speed: r, damp: o } = l[i];
                          for (let t = a; t > 0; t -= 0.008) {
                            let a = Math.min(0.008, t);
                            ((s.v += (r * r * (e - s.x) - 2 * o * r * s.v) * a),
                              (s.x += s.v * a));
                          }
                          4e-4 > Math.abs(e - s.x) && 0.002 > Math.abs(s.v)
                            ? ((s.x = e), (s.v = 0))
                            : (n = !0);
                        }),
                          p(),
                          (d = n ? requestAnimationFrame(m) : 0));
                      };
                    h();
                    let g = new ResizeObserver(h);
                    g.observe(e);
                    let y = (0, s.V)(() => {
                      let { top: a, bottom: t } = e.getBoundingClientRect();
                      d ||
                        t < -200 ||
                        a > 1.2 * window.innerHeight ||
                        ((c = performance.now()),
                        (d = requestAnimationFrame(m)));
                    });
                    return () => {
                      (y(), g.disconnect(), cancelAnimationFrame(d));
                    };
                  })(h.current)
                : void 0,
            [],
          ),
          (0, a.jsxs)("div", {
            ref: h,
            className: o ? "depth-scene depth-scene--home" : "depth-scene",
            "data-scroll": "pin",
            "data-guide-off": o ? "1" : "",
            children: [
              o && (0, a.jsx)(d.S, { at: "top" }),
              o && (0, a.jsx)(d.S, { at: "bottom" }),
              (0, a.jsx)("section", {
                className: "depth",
                "data-night": !0,
                "data-pointer": !0,
                "aria-labelledby": "about-title",
                children: (0, a.jsxs)("div", {
                  className: "blueprint depth__view",
                  children: [
                    (0, a.jsx)("span", {
                      className: "depth__sky",
                      "aria-hidden": "true",
                    }),
                    (0, a.jsx)("span", {
                      className: "depth__sun",
                      "aria-hidden": "true",
                    }),
                    (0, a.jsxs)("div", {
                      "aria-hidden": "true",
                      children: [
                        (0, a.jsx)(c.f, { shape: "e", at: "far-left" }),
                        (0, a.jsx)(c.f, { shape: "a", at: "far-right" }),
                      ],
                    }),
                    (0, a.jsxs)(p, {
                      className: "depth__name",
                      id: "about-title",
                      "aria-label": "DANISH",
                      children: [
                        (0, a.jsx)("span", { children: "DAN" }),
                        " ",
                        (0, a.jsx)("span", { children: "ISH" }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "depth__me",
                      children: (0, a.jsx)("img", {
                        src: "/assets/img/danish-cut.webp",
                        srcSet:
                          "/assets/img/danish-cut-640.webp 640w, /assets/img/danish-cut-1100.webp 1100w, /assets/img/danish-cut.webp 1980w",
                        sizes: "(max-aspect-ratio: 1 / 1) 62svh, 80svh",
                        alt: (0, n.t)("about.photoAlt", u),
                        width: "1980",
                        height: "2208",
                        fetchPriority: o ? void 0 : "high",
                        loading: o ? "lazy" : void 0,
                        decoding: "async",
                      }),
                    }),
                    (0, a.jsxs)("p", {
                      className: "depth__name depth__name--line",
                      "aria-hidden": "true",
                      children: [
                        (0, a.jsx)("span", { children: "DAN" }),
                        " ",
                        (0, a.jsx)("span", { children: "ISH" }),
                      ],
                    }),
                    (0, a.jsxs)("div", {
                      "aria-hidden": "true",
                      children: [
                        (0, a.jsx)(c.f, { shape: "a", at: "near-left" }),
                        (0, a.jsx)(c.f, { shape: "e", at: "near-right" }),
                        (0, a.jsx)(c.f, { shape: "b", at: "near-mid" }),
                        (0, a.jsx)(c.f, { shape: "e", at: "rest-left" }),
                        (0, a.jsx)(c.f, { shape: "b", at: "rest-right" }),
                      ],
                    }),
                    (0, a.jsx)("p", {
                      className: "depth__lead",
                      children: (0, n.t)("about.lead", u),
                    }),
                  ],
                }),
              }),
            ],
          })
        );
      },
    ],
    65295,
  );
});
declare([31119], (e) => {
  var a = e.i(43476),
    t = e.i(64168);
  let n = () =>
    (0, a.jsxs)("div", {
      className: "cloud-deck",
      children: [
        (0, a.jsx)(t.f, {
          at: "deck",
          shape: "b",
          x: -22,
          y: 21,
          w: 74,
          pace: 2,
        }),
        (0, a.jsx)(t.f, {
          at: "deck",
          shape: "a",
          x: 48,
          y: 22,
          w: 78,
          pace: 3,
        }),
        (0, a.jsx)(t.f, {
          at: "deck",
          shape: "b",
          x: 6,
          y: 18,
          w: 88,
          pace: 5,
        }),
        (0, a.jsx)(t.f, {
          at: "deck",
          shape: "a",
          x: -34,
          y: -10,
          w: 86,
          pace: 9,
        }),
        (0, a.jsx)(t.f, {
          at: "deck",
          shape: "b",
          x: 46,
          y: -10,
          w: 88,
          pace: 10,
        }),
        (0, a.jsx)(t.f, {
          at: "deck",
          shape: "b",
          x: 8,
          y: -15,
          w: 84,
          pace: 13,
        }),
      ],
    });
  e.s([
    "Y",
    0,
    n,
    "S",
    0,
    ({ at: e }) =>
      (0, a.jsx)("div", {
        className: `cloud-edge cloud-edge--${e}`,
        "aria-hidden": "true",
        "data-scroll": !0,
        children:
          "top" === e
            ? (0, a.jsx)(n, {})
            : (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(t.f, {
                    at: "edge",
                    shape: "d",
                    x: -10,
                    y: 10,
                    w: 32,
                    pace: 5,
                  }),
                  (0, a.jsx)(t.f, {
                    at: "edge",
                    shape: "e",
                    x: 64,
                    y: 14,
                    w: 50,
                    pace: 7,
                  }),
                  (0, a.jsx)(t.f, {
                    at: "edge",
                    shape: "b",
                    x: 27,
                    y: 12,
                    w: 44,
                    pace: 4,
                  }),
                  (0, a.jsx)(t.f, {
                    at: "edge",
                    shape: "c",
                    x: -12,
                    y: 8,
                    w: 58,
                    pace: 14,
                  }),
                  (0, a.jsx)(t.f, {
                    at: "edge",
                    shape: "a",
                    x: 12,
                    y: 0,
                    w: 40,
                    pace: 18,
                  }),
                  (0, a.jsx)(t.f, {
                    at: "edge",
                    shape: "e",
                    x: 46,
                    y: 2,
                    w: 42,
                    pace: 22,
                  }),
                ],
              }),
      }),
  ]);
});
declare([64168], (e) => {
  var a = e.i(43476),
    t = e.i(38349);
  e.s([
    "f",
    0,
    ({ shape: e, at: n, x: i, y: s, w: r, pace: o }) =>
      (0, a.jsx)("span", {
        className: `cumulus cumulus--${n}`,
        style:
          void 0 === i
            ? void 0
            : (0, t.f)({
                "--w": `${r}vw`,
                left: `${i}vw`,
                bottom: `${s}%`,
                ...(o && { "--pace": o }),
              }),
        children: (0, a.jsx)("img", {
          src: `/assets/img/sky-cloud-${e}.webp`,
          srcSet: `/assets/img/sky-cloud-${e}-700.webp 700w, /assets/img/sky-cloud-${e}.webp 1400w`,
          sizes: "(max-width: 760px) 230px, 60vw",
          alt: "",
          loading: void 0 === i ? void 0 : "lazy",
          decoding: "async",
        }),
      }),
  ]);
});
declare([49374], (e) => {
  var a = e.i(71645),
    t = e.i(89480),
    n = e.i(6315),
    s = e.i(66624),
    r = e.i(2525),
    o = e.i(65753),
    l = e.i(92466),
    d = e.i(37044),
    c = e.i(28434),
    u = e.i(85133),
    p = e.i(97544),
    h = e.i(27094),
    m = e.i(82775),
    g = e.i(59793),
    y = e.i(49019),
    f = e.i(27751),
    b = e.i(28641),
    k = e.i(4084),
    v = e.i(70071),
    w = e.i(78191);
  let x = w.c.length,
    M = (e) => String(e).padStart(2, "0"),
    S = (e) => ((e % x) + x) % x,
    j = 0,
    A = 0,
    L = 0,
    $ = null,
    P = (e) => Math.min(x - 1, Math.max(0, e)),
    _ = null;
  function E(e = !1) {
    let {
      stage: a,
      cards: t,
      infos: n,
      current: i,
      open: s,
    } = _ ||
    (_ = {
      stage: document.querySelector("[data-deck-stage]"),
      cards: [...document.querySelectorAll("[data-deck-card]")],
      infos: [...document.querySelectorAll("[data-deck-info]")],
      current: document.querySelector("[data-deck-current]"),
      open: document.querySelector("[data-deck-open]"),
    });
    if (!a || !t.length) return;
    let { width: r, height: o } = a.getBoundingClientRect(),
      l = (function (e, a) {
        if (matchMedia("(min-width: 900px)").matches) {
          let t = 0.62 * a;
          return { cx: 0.5 * e + 0.82 * t, cy: a / 2, r: t, base: Math.PI };
        }
        let t = Math.max(0.9 * e, 340);
        return { cx: e / 2, cy: 0.42 * a + t, r: t, base: -Math.PI / 2 };
      })(r, o),
      d = !matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    t.forEach((e, a) => {
      let t = S(a - j + x / 2) - x / 2,
        n = Math.abs(t),
        i = l.base + 0.5 * t,
        s = l.cx + Math.cos(i) * l.r - r / 2,
        c = l.cy + Math.sin(i) * l.r - o / 2,
        u = 1 - 0.13 * Math.min(n, 3),
        p = n > 3.4 ? 0 : 1 - (n / 3.4) * 0.85;
      ((e.style.transform = `translate(${s.toFixed(1)}px, ${c.toFixed(1)}px) rotate(${(0.5 * t * 0.55).toFixed(3)}rad) scale(${u.toFixed(3)})`),
        (e.style.opacity = p.toFixed(3)),
        (e.style.filter =
          d && n > 0.05
            ? `blur(${(1.1 * Math.min(n, 3)).toFixed(2)}px)`
            : "none"),
        (e.style.zIndex = String(100 - Math.round(10 * n))),
        (e.style.visibility = p <= 0.001 ? "hidden" : "visible"));
    });
    let c = S(Math.round(j));
    (e || i?.dataset.index !== String(c)) &&
      (i && ((i.dataset.index = String(c)), (i.textContent = M(c + 1))),
      n.forEach((e, a) => {
        (e.classList.toggle("is-active", a === c),
          e.setAttribute("aria-hidden", String(a !== c)));
      }),
      t.forEach((e, a) => e.toggleAttribute("data-active", a === c)),
      s?.setAttribute("href", `projects/${w.c[c].slug}/`));
  }
  function T() {
    cancelAnimationFrame(L);
    let e = matchMedia("(prefers-reduced-motion: reduce)").matches,
      a = () => {
        let t = A - j;
        ((j = e || 0.001 > Math.abs(t) ? A : j + 0.12 * t),
          E(),
          j !== A && (L = requestAnimationFrame(a)));
      };
    L = requestAnimationFrame(a);
  }
  let C = (e, a = !1) => {
      if ($ && !a) return;
      let t = Math.abs(Math.round(e));
      t &&
        (0, k.$)(t > 1 ? "deck-ratchet" : "deck-step", {
          rate: 0.96 + 0.08 * Math.random(),
        });
    },
    I = (e) => {
      if ($) {
        var a;
        let t;
        return void (0, l.i)(
          ((a = P(e)),
          (t = $.getBoundingClientRect()),
          window.scrollY +
            t.top +
            (a / (x - 1)) * (t.height - window.innerHeight)),
        );
      }
      ((A = e), T());
    },
    R = (e) => {
      let a = $ ? P(Math.round(A) + e) : Math.round(A) + e;
      (C(a - Math.round(A)), I(a));
    };
  var F = e.i(89958),
    N = e.i(87331);
  let q = (e) => {
      let a = Math.min(1, Math.max(0, e));
      return a * a * (3 - 2 * a);
    },
    B = (e, a) => (180 * Math.atan2(a, e)) / Math.PI,
    O = (e) => ((((e + 180) % 360) + 360) % 360) - 180;
  var D = e.i(43559);
  let W = (e, a) => `
  <li class="feature feature--${e.tone} tunnel__card" style="--i:${a}">
    <span class="tunnel__no" aria-hidden="true">${String(a + 1).padStart(2, "0")}</span>
    <span class="label">${(0, n.O)(e.label)}</span>
    <span class="feature__big" data-count-up>${e.value}</span>
    <span class="tunnel__text"><strong>${(0, n.O)(e.title)}</strong><span>${(0, n.O)(e.body)}</span></span>
  </li>`,
    H = (e) =>
      `<li><a href="${e.url}" target="_blank" rel="noopener">${e.label}</a></li>`;
  var z = e.i(7639),
    K = e.i(52935),
    Y = e.i(7040),
    U = e.i(73896),
    G = e.i(7246);
  let V = (e) => e.finished.catch(() => {});
  function Q(e) {
    e && (e.style.display = "none");
  }
  var X = e.i(85180),
    Z = e.i(78532),
    J = e.i(74183),
    ee = e.i(8349),
    ea = e.i(14759),
    et = e.i(61212),
    en = e.i(54962),
    ei = e.i(51079),
    es = e.i(11974);
  e.s(
    [
      "HomeController",
      0,
      function () {
        return (
          (0, a.useEffect)(() => {
            (0, es.h)("projects/");
            let e = (0, ei.f)(),
              { signal: a } = e;
            ((0, J.U)(), (0, k.u)());
            let P = (e) =>
                (0, k.P)(e.closest("[data-count-group]") ?? e, "count-up", {
                  volume: 0.8,
                }),
              er = !!(0, F.B)();
            (er || (0, es.R)()) && Q((0, t.$)("[data-loader]"));
            let eo =
                er || (0, es.R)()
                  ? Promise.resolve()
                  : (function (e) {
                      if (!e) return Promise.resolve();
                      if (
                        matchMedia("(prefers-reduced-motion: reduce)").matches
                      )
                        return (Q(e), Promise.resolve());
                      e.style.animation = "none";
                      let a = [
                          ...e.querySelectorAll(".loader__signature mask path"),
                        ],
                        t = e.querySelector(".loader__cover path");
                      if (!t || !a.length) return (Q(e), Promise.resolve());
                      let n = a.map((e) => e.getTotalLength()),
                        i = Math.max(...n);
                      return new Promise((s) => {
                        (async () => {
                          for (let [e, t] of a.entries()) {
                            let a = 0.28 + (0.62 - 0.28) * (n[e] / i),
                              s = (0, k.$)("pen", {
                                volume: 0.8,
                                rate: 0.94 + 0.12 * Math.random(),
                              });
                            (await V(
                              t.animate(
                                [
                                  { strokeDashoffset: "1", opacity: "1" },
                                  { strokeDashoffset: "0", opacity: "1" },
                                ],
                                {
                                  duration: 1e3 * a,
                                  easing:
                                    "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
                                  fill: "forwards",
                                },
                              ),
                            ),
                              s?.stop(0.25));
                          }
                          (await new Promise((e) => setTimeout(e, 350)),
                            (0, k.$)("erase"));
                          let r = a.map((e, a) =>
                            e.animate(
                              [
                                { strokeDashoffset: "0", opacity: "1" },
                                { opacity: "1", offset: 0.9 },
                                { strokeDashoffset: "-1", opacity: "0" },
                              ],
                              {
                                duration: 800,
                                delay: 30 * a,
                                easing: "cubic-bezier(0.65, 0, 0.35, 1)",
                                fill: "forwards",
                              },
                            ),
                          );
                          (await new Promise((e) => setTimeout(e, 350)),
                            s(),
                            (0, k.$)("brush"),
                            await V(
                              t.animate(
                                [
                                  { strokeDashoffset: "0", strokeWidth: "80%" },
                                  { strokeDashoffset: "-1", strokeWidth: "5%" },
                                ],
                                {
                                  duration: 1250,
                                  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
                                  fill: "forwards",
                                },
                              ),
                            ),
                            await Promise.all(r.map(V)),
                            Q(e));
                        })();
                      });
                    })((0, t.$)("[data-loader]")),
              el = () => {},
              ed = () => {};
            function ec() {
              ((0, b.f)(".nav-link, .btn > [data-i18n]"),
                (function () {
                  let e = document.querySelector("[data-deck-cards]"),
                    a = document.querySelector("[data-deck-infos]");
                  if (!e || !a) return;
                  ((e.innerHTML = w.c
                    .map(
                      (e, a) => `
    <button class="deck-card" type="button" data-deck-card="${a}" tabindex="-1" aria-label="${(0, n.O)(e.title)}">
      <span class="shot"><img src="/${e.cover}" srcset="${(0, v.h)(`/${e.cover}`)}" sizes="(min-width: 900px) 30vw, 72vw" alt="${(0, n.t)("work.shot")}: ${(0, n.O)(e.title)} — ${(0, n.O)(e.category)}" draggable="false" loading="lazy" decoding="async" width="1600" height="848"></span>
    </button>`,
                    )
                    .join("")),
                    (a.innerHTML = w.c
                      .map(
                        (e, a) => `
    <article class="deck-info__item" data-deck-info="${a}" aria-hidden="true">
      <p class="label deck-info__meta">${(0, n.O)(e.category)} \xb7 ${e.client} \xb7 ${e.year}</p>
      <h3 class="deck-info__title">${(0, n.O)(e.title)}</h3>
      <p class="deck-info__text">${(0, n.O)(e.summary)}</p>
      <div class="cluster">${e.disciplines.map((e) => `<span class="chip chip--light">${(0, n.O)(w.a[e])}</span>`).join("")}</div>
    </article>`,
                      )
                      .join("")));
                  let t = document.querySelector("[data-deck-total]");
                  (t && (t.textContent = M(x)), (_ = null), E(!0));
                })(),
                (function () {
                  if ("u" < typeof document) return;
                  let e = document.querySelector("[data-highlights]");
                  e && (e.innerHTML = D.i.map(W).join(""));
                  let a = document.querySelector("[data-socials]");
                  a &&
                    (a.innerHTML = [
                      `<li><a href="projects/"><span data-i18n="work.all">${(0, n.O)({ en: "Browse all projects" })}</span></a></li>`,
                      ...D.M.socials.map(H),
                    ].join(""));
                })(),
                (0, c.f)(),
                eo.then(() => {
                  e.alive() && (el(), (el = (0, o.f)()));
                }),
                (0, d.y)(),
                ed(),
                (ed = (0, u.f)(document, { onStart: P })));
            }
            (e.add(() => {
              (el(), ed());
            }),
              (0, n.Q)(),
              document.addEventListener("langchange", ec, { signal: a }),
              e.add((0, l.u)()),
              (0, en.f)(),
              e.add((0, d.c)()),
              (0, d.y)(),
              e.add((0, s.f)((0, t.$)("[data-nav]"))),
              e.add((0, r.f)((0, t.$)("[data-mobile-nav]"))),
              e.add((0, y.f)()),
              e.add(
                (function (e = document) {
                  let a = [];
                  return (
                    e.querySelectorAll("[data-paint-scene]").forEach((e) => {
                      let t = e.querySelector("[data-paint-hold]"),
                        n = e.querySelector(".paint-scene__run");
                      if (!t || !n) return;
                      let i = () =>
                        e.style.setProperty(
                          "--hold-top",
                          `${Math.min(0, window.innerHeight - t.offsetHeight)}px`,
                        );
                      i();
                      let s = new ResizeObserver(i);
                      (s.observe(t), window.addEventListener("resize", i));
                      let r = !1,
                        o = new IntersectionObserver(
                          ([e]) => {
                            r = e.isIntersecting;
                          },
                          { rootMargin: "30% 0px" },
                        );
                      o.observe(e);
                      let d = "",
                        c = (0, l.V)(() => {
                          if (!r) return;
                          let { top: a, height: t } = n.getBoundingClientRect(),
                            i = Math.min(
                              1,
                              Math.max(
                                0,
                                (window.innerHeight - a) /
                                  (t + 1e-4 * window.innerHeight),
                              ),
                            ).toFixed(4);
                          if (i !== d)
                            return () => {
                              ((d = i), e.style.setProperty("--paint", i));
                            };
                        });
                      a.push(() => {
                        (s.disconnect(),
                          o.disconnect(),
                          window.removeEventListener("resize", i),
                          c());
                      });
                    }),
                    () => a.forEach((e) => e())
                  );
                })(),
              ),
              e.add((0, p.f)()),
              e.add((0, h.f)()),
              e.add((0, m.f)()),
              e.add((0, f.f)((0, t.$)("[data-theme-toggle]"))),
              e.add(
                (function (e) {
                  if (!e) return () => {};
                  let a = () => R(-1),
                    t = () => R(1);
                  (e
                    .querySelector("[data-deck-prev]")
                    ?.addEventListener("click", a),
                    e
                      .querySelector("[data-deck-next]")
                      ?.addEventListener("click", t));
                  let n = (e) => {
                    (("ArrowLeft" === e.key || "ArrowUp" === e.key) &&
                      (e.preventDefault(), R(-1)),
                      ("ArrowRight" === e.key || "ArrowDown" === e.key) &&
                        (e.preventDefault(), R(1)));
                  };
                  e.addEventListener("keydown", n);
                  let i = (a) => {
                    let t = a.target.closest("[data-deck-card]");
                    if (!t || t.hasAttribute("data-dragged")) return;
                    let n = Number(t.dataset.deckCard);
                    if (n === S(Math.round(j)))
                      e.querySelector("[data-deck-open]")?.click();
                    else {
                      let e;
                      (C(
                        (e = $
                          ? n - Math.round(A)
                          : S(n - Math.round(A) + x / 2) - x / 2),
                      ),
                        I(Math.round(A) + e));
                    }
                  };
                  e.addEventListener("click", i);
                  let s = e.querySelector("[data-deck-stage]"),
                    r = null,
                    o = (e) => e.preventDefault();
                  s?.addEventListener("dragstart", o);
                  let d = (e) => {
                    0 === e.button &&
                      (e.preventDefault(),
                      cancelAnimationFrame(L),
                      (r = {
                        x: e.clientX,
                        y: e.clientY,
                        pos: j,
                        moved: !1,
                        v: 0,
                        lastX: e.clientX,
                        lastY: e.clientY,
                        lastT: performance.now(),
                      }),
                      s?.setPointerCapture?.(e.pointerId));
                  };
                  s?.addEventListener("pointerdown", d);
                  let c = (e) => {
                    if (!r) return;
                    let a = matchMedia("(min-width: 900px)").matches,
                      t = a ? e.clientY - r.y : r.x - e.clientX;
                    if ((Math.abs(t) > 5 && (r.moved = !0), !r.moved)) return;
                    let n = performance.now(),
                      i = Math.max(n - r.lastT, 1),
                      s = a ? e.clientY - r.lastY : r.lastX - e.clientX;
                    ((r.v = 0.8 * r.v + (s / i) * 0.2),
                      (r.lastX = e.clientX),
                      (r.lastY = e.clientY),
                      (r.lastT = n),
                      (A = j = r.pos + t / 150),
                      E());
                  };
                  s?.addEventListener("pointermove", c);
                  let u = (e) => {
                    if (r) {
                      if (r.moved) {
                        let a = e.target.closest?.("[data-deck-card]");
                        (a?.setAttribute("data-dragged", ""),
                          setTimeout(
                            () => a?.removeAttribute("data-dragged"),
                            0,
                          ));
                        let t = Math.round(j + (260 * r.v) / 150);
                        (C(t - Math.round(r.pos)), I(t));
                      }
                      r = null;
                    }
                  };
                  (s?.addEventListener("pointerup", u),
                    s?.addEventListener("pointercancel", u));
                  let p = 0,
                    h = null,
                    m = (e) => {
                      Math.abs(e.deltaX) <= Math.abs(e.deltaY) ||
                        (e.preventDefault(),
                        cancelAnimationFrame(L),
                        (h ??= Math.round(j)),
                        (A = j += e.deltaX / 210),
                        E(),
                        clearTimeout(p),
                        (p = setTimeout(() => {
                          let e = Math.round(j);
                          (null !== h && C(e - h), (h = null), I(e));
                        }, 120)));
                    };
                  s?.addEventListener("wheel", m, { passive: !1 });
                  let g = (e) =>
                      Math.min(
                        1,
                        Math.max(
                          0,
                          -e.top / Math.max(e.height - window.innerHeight, 1),
                        ),
                      ) *
                      (x - 1),
                    y = -1,
                    f = ($ = matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? null
                      : e.closest("[data-deck-run]"))
                      ? (0, l.V)(() => {
                          let e = $.getBoundingClientRect();
                          if (e.bottom < 0 || e.top > window.innerHeight)
                            return;
                          let a = Math.round((A = g(e)));
                          (-1 !== y && a !== y && C(a - y, !0), (y = a), T());
                        })
                      : () => {};
                  (cancelAnimationFrame(L),
                    (j = A = $ ? g($.getBoundingClientRect()) : 0),
                    (y = $ ? Math.round(A) : -1),
                    (_ = null),
                    E(!0));
                  let b = new ResizeObserver(() => E(!0));
                  s && b.observe(s);
                  let v = new IntersectionObserver(
                    ([a]) => {
                      a.isIntersecting &&
                        (v.disconnect(), (0, k.P)(e, "wheel-spin"));
                    },
                    { threshold: 0.35 },
                  );
                  return (
                    v.observe(s ?? e),
                    () => {
                      (e
                        .querySelector("[data-deck-prev]")
                        ?.removeEventListener("click", a),
                        e
                          .querySelector("[data-deck-next]")
                          ?.removeEventListener("click", t),
                        e.removeEventListener("keydown", n),
                        e.removeEventListener("click", i),
                        s?.removeEventListener("dragstart", o),
                        s?.removeEventListener("pointerdown", d),
                        s?.removeEventListener("pointermove", c),
                        s?.removeEventListener("pointerup", u),
                        s?.removeEventListener("pointercancel", u),
                        s?.removeEventListener("wheel", m),
                        b.disconnect(),
                        v.disconnect(),
                        f(),
                        ($ = null),
                        clearTimeout(p),
                        cancelAnimationFrame(L),
                        (_ = null));
                    }
                  );
                })((0, t.$)("[data-deck]")),
              ),
              e.add(
                (function (e, a, t, n, i) {
                  if (!e || !a) return () => {};
                  let s = e.querySelector("[data-guide-trail]"),
                    r = e.querySelector("[data-guide-plane]"),
                    o = e.querySelector("[data-guide-bank]"),
                    d = e.querySelector("[data-guide-body]");
                  if (!s || !r || !o || !d) return () => {};
                  let c = n?.querySelector(".wm") ?? null,
                    u = c?.querySelector(".wm__letter--at") ?? null,
                    p = i?.querySelector("svg") ?? null,
                    h = i
                      ? i.matches(".mascot")
                        ? i
                        : i.querySelector(".mascot")
                      : null,
                    m = matchMedia("(prefers-reduced-motion: reduce)").matches,
                    g = [],
                    y = [],
                    f = [],
                    b = null,
                    k = 0,
                    v = { x: -1e4, y: -1e4 },
                    w = { x: 0, y: 0 },
                    x = null,
                    M = -1,
                    S = performance.now() - 7e3,
                    j = 0,
                    A = "",
                    L = window.scrollY,
                    $ = !1,
                    P = 0,
                    _ = window.scrollY,
                    E = 0,
                    T = !1,
                    C = 0,
                    I = window.innerHeight,
                    R = null,
                    D = null,
                    W = () => {
                      let e = window.innerWidth,
                        n = window.innerHeight;
                      I = n;
                      let i = a.getBoundingClientRect().top + window.scrollY;
                      ((k = i + n * N.F),
                        (E = document.documentElement.scrollHeight - n),
                        (C = r.offsetHeight),
                        z());
                      let s = i + a.offsetHeight - n * (1 - N.F),
                        o = e * (e < 760 ? 0.3 : 0.36),
                        l = (e) =>
                          e.getBoundingClientRect().top + window.scrollY,
                        d = t.find((e) => (0, N.Z)(e)),
                        c = d && (0, N.Z)(d),
                        u = (b = c
                          ? {
                              in: { x: c.in.x, y: l(d) + c.in.y },
                              out: { x: c.out.x, y: l(d) + c.out.y },
                            }
                          : null)
                          ? [
                              { ...b.in, slope: N.u },
                              { ...b.out, slope: 0 },
                            ]
                          : [];
                      f = t
                        .filter((e) => e !== d)
                        .map((e) => [
                          l(e) + Number(e.dataset.guideOff || 0) * n,
                          l(e) + e.offsetHeight,
                        ]);
                      let p = Math.min(110, 0.09 * e);
                      ((y = [...a.querySelectorAll("h2.heading")].flatMap(
                        (a) => {
                          let t = a.getBoundingClientRect();
                          if (!t.height) return [];
                          let i = 0.7 * n,
                            s = t.top + window.scrollY + t.height / 2 - n * N.F,
                            r = e - t.right > 2.6 * p;
                          return [
                            {
                              el: a,
                              from: s - i / 2,
                              span: i,
                              anchor: r
                                ? t.right + 0.5 * p
                                : Math.max(0.5 * p, t.left - 0.5 * p),
                              side: r ? 1 : -1,
                              r: p,
                            },
                          ];
                        },
                      )),
                        (g = []));
                      let h = 0;
                      for (let a = 0; k + a <= s + 10; a += 10) {
                        let t = k + a,
                          i = t - k,
                          s =
                            0.5 * e +
                            o *
                              (0.72 *
                                Math.sin((i / (2.3 * n)) * Math.PI * 2 + 0.25) +
                                0.28 *
                                  Math.sin(
                                    (i / (0.95 * n)) * Math.PI * 2 + 1.3,
                                  )),
                          r = t;
                        for (let e of y) {
                          let t = (a - e.from) / e.span;
                          if (t <= -0.6 || t >= 1.6) continue;
                          let n = Math.sin(
                            Math.PI * Math.min(1, Math.max(0, (t + 0.6) / 2.2)),
                          );
                          if (((s += (e.anchor - s) * n * n), t > 0 && t < 1)) {
                            let a = 2 * Math.PI * q(t);
                            ((s += e.side * e.r * Math.sin(a)),
                              (r += e.r * (Math.cos(a) - 1) * 1.15));
                          }
                        }
                        for (let a of u) {
                          let i = q(1 - Math.abs(t - a.y) / (1.1 * n)),
                            o = 0.3 * e;
                          ((s +=
                            (a.x +
                              o * Math.tanh((a.slope * (t - a.y)) / o) -
                              s) *
                            i),
                            (r += (t - r) * i));
                        }
                        s = Math.min(e - 24, Math.max(24, s));
                        let l = g[g.length - 1];
                        (l && (h += Math.hypot(s - l.x, r - l.y)),
                          g.push({ y: r, x: s, len: h }));
                      }
                      A = "";
                    },
                    H = () => {
                      let e =
                        /translate\(([-\d.]+)px, ([-\d.]+)px\) scale\(([-\d.]+)\)/.exec(
                          i?.style.transform ?? "",
                        );
                      return e
                        ? { x: Number(e[1]), y: Number(e[2]), s: Number(e[3]) }
                        : null;
                    },
                    z = () => {
                      R = null;
                      let e = H()?.s;
                      if (!p || !i || !e) return;
                      let a = p.getBoundingClientRect(),
                        t = i.getBoundingClientRect();
                      R = {
                        x: (a.left - t.left) / e,
                        y: (a.top - t.top) / e,
                        w: a.width / e,
                        h: a.height / e,
                      };
                    },
                    K = (e) => {
                      let a = g[Math.max(0, e - 1)],
                        t = g[Math.min(g.length - 1, e + 1)];
                      return B(t.x - a.x, t.y - a.y);
                    },
                    Y = () => {
                      (cancelAnimationFrame(j), (j = 0));
                    },
                    U = () => {
                      j ||= requestAnimationFrame(G);
                    },
                    G = (a) => {
                      if (((j = requestAnimationFrame(G)), !g.length))
                        return Y();
                      let t = _,
                        n = I,
                        l = t + n * N.F,
                        W = g.length - 1,
                        U = Math.min(W, Math.max(0, Math.round((l - k) / 10))),
                        V = Math.min(
                          U,
                          Math.max(0, Math.floor((t - k) / 10) - 4),
                        ),
                        Q = null !== b && l >= b.in.y && l < b.out.y,
                        X = U;
                      if (b) {
                        let e = Math.round((b.in.y - k) / 10),
                          a = Math.round((b.out.y - k) / 10);
                        Q
                          ? (X = Math.min(U, e))
                          : l >= b.out.y && (V = Math.min(U, Math.max(V, a)));
                      }
                      let Z = g[U];
                      (t < L - 1 ? ($ = !0) : t > L + 1 && ($ = !1),
                        (L = t),
                        (P += (!!$ - P) * 0.12),
                        0.002 > Math.abs(P - !!$) && (P = +!!$));
                      let J = Z.x,
                        ee = Z.y - t,
                        ea = K(U),
                        et = Math.max(
                          -55,
                          Math.min(
                            55,
                            2.2 *
                              O(K(Math.min(W, U + 4)) - K(Math.max(0, U - 4))),
                          ),
                        ),
                        en = 1,
                        ei = !0,
                        es = p && !m ? 1 - q(t / (0.4 * n)) : 0;
                      if (es > 0 && p) {
                        let e,
                          t =
                            (R || T || z(),
                            (e = H()) && R
                              ? {
                                  left: e.x + R.x * e.s,
                                  top: e.y + R.y * e.s,
                                  width: R.w * e.s,
                                  height: R.h * e.s,
                                }
                              : p.getBoundingClientRect()),
                          n = t.left + t.width / 2,
                          s = t.top + t.height / 2,
                          r = (a / 5200) * Math.PI * 2,
                          o = Math.sin(r),
                          l = n + Math.cos(r) * t.width * 0.78,
                          c = s + o * t.height * 0.3 - 0.06 * t.height,
                          u = B(
                            -Math.sin(r) * t.width * 0.78,
                            Math.cos(r) * t.height * 0.3,
                          );
                        if (
                          ((J += (l - J) * es),
                          (ee += (c - ee) * es),
                          (ea = es > 0.5 ? u : ea),
                          (et = et * (1 - es) + -28 * es),
                          (en = 1 + (0.15 * o - 0.1) * es),
                          (ei = o > 0 || es < 0.5),
                          h && es > 0.5)
                        ) {
                          let e = l - n,
                            a = c - s,
                            t = Math.hypot(e, a) || 1;
                          (h.style.setProperty(
                            "--lx",
                            `${((e / t) * 5).toFixed(2)}%`,
                          ),
                            h.style.setProperty(
                              "--ly",
                              `${((a / t) * 5).toFixed(2)}%`,
                            ));
                        }
                        let m = Math.floor(a / 5200 - 0.25);
                        if (m !== M) {
                          let e;
                          (M >= 0 &&
                            es > 0.9 &&
                            m % 3 == 0 &&
                            !document.hidden &&
                            ((0, F.p)(
                              i,
                              (e = ["hop", "twirl", "wiggle", "shake"])[
                                Math.floor(Math.random() * e.length)
                              ],
                            ),
                            d.classList.remove("is-wobble"),
                            d.offsetWidth,
                            d.classList.add("is-wobble"),
                            a - S > 14e3 &&
                              ((S = a), (0, F.R)(i, "planeTease"))),
                            (M = m));
                        }
                      }
                      let er = 10 * U,
                        eo =
                          y.find(
                            (e) =>
                              er > e.from + 0.15 * e.span &&
                              er < e.from + 0.85 * e.span,
                          )?.el ?? null;
                      eo !== x &&
                        (x?.classList.remove("is-buzzed"),
                        eo?.classList.add("is-buzzed"),
                        (x = eo));
                      let el = u ? q((t - (E - 0.9 * n)) / (0.9 * n)) : 0;
                      if (el > 0 && u) {
                        let e,
                          a =
                            ((T && D) ||
                              (D = { r: u.getBoundingClientRect(), y: _ }),
                            (e = _ - D.y),
                            {
                              left: D.r.left,
                              top: D.r.top - e,
                              width: D.r.width,
                            }),
                          t = q((el - 0.6) / 0.4);
                        en = 1 + 0.5 * t;
                        let n = a.left + 0.74 * a.width,
                          i = a.top - 0.35 * C * en;
                        ((J += (n - J) * el), (ee += (i - ee) * el));
                        let s = B(n - J, i - ee);
                        ((ea = el < 0.98 ? s + O(-145 - s) * t : -145),
                          (et *= 1 - el));
                      }
                      ea += 180 * P * (1 - es) * (1 - el);
                      let ed = J - v.x,
                        ec = ee - v.y,
                        eu = Math.hypot(ed, ec) || 1,
                        ep =
                          es < 0.5 && el < 0.5 && eu < 150
                            ? ((150 - eu) / 150) * 90
                            : 0;
                      ((w.x += ((ed / eu) * ep - w.x) * 0.14),
                        (w.y += ((ec / eu) * ep - w.y) * 0.14),
                        0.05 > Math.abs(w.x) &&
                          0.05 > Math.abs(w.y) &&
                          (w = { x: 0, y: 0 }),
                        (J += w.x),
                        (ee += w.y),
                        (et += Math.max(-40, Math.min(40, 0.6 * w.x))),
                        (T = !1));
                      let eh = `${t}|${P}|${w.x.toFixed(1)},${w.y.toFixed(1)}|${es > 0 ? a : 0}|${el > 0 ? a : 0}|${c?.classList.contains("is-at")}`;
                      if (eh === A) {
                        0 !== es || 0 !== el || P !== +!!$ || w.x || w.y || Y();
                        return;
                      }
                      A = eh;
                      let em = "";
                      for (let e = V; e <= X; e++) {
                        let a = g[e];
                        em += `${e === V ? "M" : "L"}${a.x.toFixed(1)} ${(a.y - t).toFixed(1)}`;
                      }
                      em && !Q && (em += `L${J.toFixed(1)} ${ee.toFixed(1)}`);
                      let eg = el >= 0.9;
                      (s.setAttribute("d", em),
                        (s.style.strokeDashoffset = String(-(g[V]?.len ?? 0))),
                        (s.style.opacity = String((1 - es) * (1 - el))),
                        (r.style.transform = `translate(${J.toFixed(1)}px, ${ee.toFixed(1)}px) scale(${en.toFixed(3)})`),
                        (o.style.transform = `rotate(${ea.toFixed(1)}deg) rotateX(${et.toFixed(1)}deg)`));
                      let ey = f.some(([e, a]) => l > e && l < a);
                      (e.classList.toggle(
                        "is-flying",
                        (es > 0 || l >= k) && !ey,
                      ),
                        e.classList.toggle("is-handed", Q),
                        e.classList.toggle(
                          "is-joining",
                          null !== b && l > b.in.y - 1.6 * n && l < b.out.y,
                        ),
                        e.classList.toggle("is-front", ei),
                        e.classList.toggle("is-cruising", 0 === es && 0 === el),
                        e.classList.toggle("is-landed", eg),
                        c?.classList.toggle("is-landed", eg),
                        e.classList.toggle(
                          "is-door-open",
                          !!c?.classList.contains("is-at"),
                        ));
                    },
                    V = () => {
                      if (d.classList.contains("is-loop")) return;
                      d.classList.add("is-loop");
                      let e = performance.now();
                      window.scrollY < 0.2 * window.innerHeight &&
                        e - S > 7e3 &&
                        ((S = e),
                        (0, F.p)(i, "wink"),
                        (0, F.R)(i, "planePoke"));
                    },
                    Q = (e) => {
                      ("guide-loop" === e.animationName &&
                        d.classList.remove("is-loop"),
                        "guide-wobble" === e.animationName &&
                          d.classList.remove("is-wobble"));
                    },
                    X = (e) => {
                      "mouse" === e.pointerType &&
                        ((v = { x: e.clientX, y: e.clientY }), U());
                    },
                    Z = () => (v = { x: -1e4, y: -1e4 });
                  (r.addEventListener("pointerenter", V),
                    r.addEventListener("click", V),
                    d.addEventListener("animationend", Q),
                    window.addEventListener("pointermove", X, { passive: !0 }),
                    document.documentElement.addEventListener(
                      "pointerleave",
                      Z,
                    ));
                  let J = (0, l.V)(({ y: e }) => {
                      ((_ = e), (T = !0), U());
                    }),
                    ee = () => {
                      (W(), (A = ""), U());
                    },
                    ea = new ResizeObserver(ee);
                  return (
                    ea.observe(a),
                    window.addEventListener("resize", ee),
                    W(),
                    (j = requestAnimationFrame(G)),
                    () => {
                      (cancelAnimationFrame(j),
                        J(),
                        ea.disconnect(),
                        window.removeEventListener("resize", ee),
                        r.removeEventListener("pointerenter", V),
                        r.removeEventListener("click", V),
                        d.removeEventListener("animationend", Q),
                        window.removeEventListener("pointermove", X),
                        document.documentElement.removeEventListener(
                          "pointerleave",
                          Z,
                        ),
                        c?.classList.remove("is-landed"),
                        x?.classList.remove("is-buzzed"));
                    }
                  );
                })(
                  (0, t.$)("[data-guide]"),
                  (0, t.$)("#main"),
                  (0, t.Y)("[data-guide-off]"),
                  (0, t.$)("[data-wordmark]"),
                  (0, t.$)("[data-mascot-fly]"),
                ),
              ),
              e.add((0, z.P)((0, t.$)("[data-copy-email]"))),
              e.add((0, z.o)((0, t.$)("[data-clock]"))),
              e.add((0, K.f)((0, t.$)("[data-wordmark]"))),
              e.add(
                (function (e) {
                  let a = e?.closest("section");
                  if (!e || !a) return () => {};
                  (e.querySelectorAll(".studio__services li").forEach((e) =>
                    e.addEventListener("pointerenter", (e) => {
                      "mouse" === e.pointerType &&
                        (0, k.$)("ui-pop", {
                          volume: 0.45,
                          rate: 0.9 + 0.25 * Math.random(),
                        });
                    }),
                  ),
                    e
                      .querySelector(".studio__window")
                      ?.addEventListener("pointerenter", (e) => {
                        "mouse" === e.pointerType &&
                          (0, k.$)("ui-pop-2", { volume: 0.5 });
                      }));
                  let t = (function (e) {
                    let a = e.querySelector(".studio__window"),
                      t = e.querySelector("[data-studio-view]"),
                      i = t?.querySelector("img");
                    if (!a || !t) return () => {};
                    let s = () => t.classList.add("is-loaded");
                    i?.complete
                      ? s()
                      : i?.addEventListener("load", s, { once: !0 });
                    let r = new ResizeObserver(([e]) =>
                      t.style.setProperty(
                        "--k",
                        (e.contentRect.width / 1440).toFixed(4),
                      ),
                    );
                    r.observe(t);
                    let o = null,
                      l = 0,
                      d = () => {
                        (t.classList.remove("is-live"),
                          o?.remove(),
                          (o = null));
                      },
                      c = () => {
                        (o && o.dataset.lang === (0, n.l)()) ||
                          (d(),
                          ((o = document.createElement("iframe")).dataset.lang =
                            (0, n.l)()),
                          (o.src = `/tools/palette/`),
                          (o.title = "Pixel Palette"),
                          (o.tabIndex = -1),
                          o.setAttribute(
                            "sandbox",
                            "allow-scripts allow-same-origin",
                          ),
                          o.setAttribute(
                            "referrerpolicy",
                            "strict-origin-when-cross-origin",
                          ),
                          o.addEventListener(
                            "load",
                            () => {
                              a.matches(":hover") && t.classList.add("is-live");
                            },
                            { once: !0 },
                          ),
                          t.append(o));
                      };
                    return (
                      a.addEventListener("pointerenter", (e) => {
                        "mouse" === e.pointerType &&
                          (clearTimeout(l),
                          o?.dataset.lang === (0, n.l)()
                            ? t.classList.add("is-live")
                            : (l = setTimeout(c, 250)));
                      }),
                      a.addEventListener("pointerleave", () => {
                        (clearTimeout(l),
                          t.classList.remove("is-live"),
                          (l = setTimeout(d, 700)));
                      }),
                      document.addEventListener("langchange", d),
                      () => {
                        (clearTimeout(l),
                          r.disconnect(),
                          document.removeEventListener("langchange", d));
                      }
                    );
                  })(e);
                  if (
                    !matchMedia(
                      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
                    ).matches
                  )
                    return t;
                  let i = { x: 0, y: 0 },
                    s = { x: 0, y: 0 },
                    r = 0,
                    o = () => {
                      ((s.x += (i.x - s.x) * 0.08),
                        (s.y += (i.y - s.y) * 0.08),
                        e.style.setProperty("--mx", s.x.toFixed(3)),
                        e.style.setProperty("--my", s.y.toFixed(3)),
                        (r =
                          Math.abs(i.x - s.x) + Math.abs(i.y - s.y) > 0.002
                            ? requestAnimationFrame(o)
                            : 0));
                    },
                    l = (e, a) => {
                      ((i = { x: e, y: a }),
                        r || (r = requestAnimationFrame(o)));
                    },
                    d = (a) => {
                      let t = e.getBoundingClientRect(),
                        n = (e) => Math.max(-1, Math.min(1, e));
                      l(
                        n(
                          (a.clientX - (t.left + t.width / 2)) /
                            (0.75 * t.width),
                        ),
                        n(
                          (a.clientY - (t.top + t.height / 2)) /
                            (0.9 * t.height),
                        ),
                      );
                    },
                    c = () => l(0, 0);
                  return (
                    a.addEventListener("pointermove", d, { passive: !0 }),
                    a.addEventListener("pointerleave", c),
                    () => {
                      (t(),
                        cancelAnimationFrame(r),
                        a.removeEventListener("pointermove", d),
                        a.removeEventListener("pointerleave", c));
                    }
                  );
                })((0, t.$)("[data-studio]")),
              ),
              e.add((0, Y.f)()),
              e.add(
                (0, U.f)(
                  (0, t.$)("[data-mascot-fly]"),
                  (0, t.$)("[data-hero-anchor]"),
                  (0, t.$)("[data-mascot-dock]"),
                  (0, t.$)("[data-mascot-hello]"),
                  eo,
                  { arrive: er },
                ),
              ),
              e.add((0, G.f)((0, t.$)("[data-mascot-fly]"))),
              e.add((0, Z.Z)((0, t.$)("[data-sound-toggle]"))),
              e.add((0, ee.f)((0, t.$)("[data-music-toggle]"))),
              e.add((0, ea.f)((0, t.$)("[data-nav]"))),
              e.add(
                (0, X.f)(
                  (0, t.$)("[data-mascot-fly]"),
                  (0, t.$)("[data-mascot-hello]"),
                  eo,
                ),
              ),
              e.add((0, F.n)((0, t.$)("[data-mascot-fly]"))),
              e.add((0, g.f)((0, t.$)("[data-mascot-fly]"))),
              er &&
                (0, F.m)((0, t.$)("[data-mascot-fly]"), a).then(
                  () =>
                    e.alive() &&
                    (0, F.R)((0, t.$)("[data-mascot-fly]"), "atHome"),
                ),
              e.add((0, et.f)()));
            let eu = (0, t.$)("[data-year]");
            return (
              eu && (eu.textContent = String(new Date().getFullYear())),
              ec(),
              e.stop
            );
          }, []),
          null
        );
      },
    ],
    49374,
  );
});
declare([61434], (e) => {
  var a = e.i(43476),
    t = e.i(71645),
    n = e.i(6315),
    i = e.i(38349),
    s = e.i(70071),
    r = e.i(43559),
    o = e.i(78191),
    l = e.i(83423),
    d = e.i(92466),
    c = e.i(87331),
    u = e.i(31119),
    p = e.i(64168);
  let h = { en: "How I got here" },
    m = { en: "Six years, six stops." },
    g = { en: "Scroll or drag to fly" },
    y = { en: "Stops" },
    f = { DANISH: ["business", "shahmeer", "brain"] },
    b = [r.i[0], r.i[2]],
    k = [0, 34, -4, 38, 4, 36, 0],
    v = [
      { shape: "e", x: -14, y: -10, w: 52 },
      { shape: "f", x: 30, y: 62, w: 18 },
      { shape: "b", x: 58, y: -8, w: 54 },
      { shape: "c", x: 104, y: 30, w: 36 },
      { shape: "d", x: 136, y: -16, w: 38 },
      { shape: "f", x: 168, y: 66, w: 16 },
      { shape: "a", x: 196, y: -8, w: 56 },
      { shape: "c", x: 246, y: 26, w: 38 },
      { shape: "e", x: 276, y: -10, w: 54 },
    ],
    w = ["a", "e", "b", "e"],
    x = (e, a, t) => e * ((1 - e) ** 2 * a + e * (3 - 2 * e) - e * (1 - e) * t);
  e.s([
    "Journey",
    0,
    function ({ lang: e, sheet: M }) {
      let S = (0, l.f)(e),
        j = (0, t.useRef)(null),
        A = (e) => (0, n.O)(e, S);
      (0, t.useEffect)(() => {
        if (
          j.current &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return (function (e) {
            let a = e.querySelector(".journey__view"),
              t = e.querySelector(".journey__world"),
              n = e.querySelector(".journey__plane"),
              i = e.querySelector(".journey__sky--far"),
              s = e.querySelector(".journey__sky--near"),
              [r, o] = e.querySelectorAll(".journey__map path"),
              l = [...e.querySelectorAll("[data-stop]")],
              u = [...e.querySelectorAll(".journey__rail button")],
              p = l.length - 1,
              h = document.querySelector(".guide__trail"),
              m = new AbortController(),
              { signal: g } = m,
              y = [],
              f = [],
              b = 1,
              v = 1,
              w = 0,
              M = [],
              S = -1,
              j = null,
              A = () => {
                let n = 1.25 * a.clientWidth,
                  i = a.clientHeight;
                (a.style.setProperty("--leg", `${n}px`),
                  a.style.setProperty("--h", `${i / 100}px`),
                  (y = l.map((e, a) => [a * n, (k[a] * i) / 100])));
                let s = `M${y[0].join(" ")}`;
                f = [0];
                for (let e = 0; e < p; e++)
                  ((s += (function ([e, a], [t, n], i, s, r) {
                    let o = t - e,
                      l = (t, s) =>
                        `${(e + o * t).toFixed(1)} ${(a + (n - a) * t + i * s).toFixed(1)}`;
                    return s
                      ? `C${(e + 0.34 * o).toFixed(1)} ${a} ${l(0.62, 0)} ${l(0.62, 0.24)}C${l(0.62, 0.42)} ${l(0.4, 0.42)} ${l(0.4, 0.24)}C${l(0.4, 0)} ${(t - 0.34 * o).toFixed(1)} ${n} ${t} ${n}`
                      : `C${(e + o * (r ? 0.16 : 0.45)).toFixed(1)} ${(r ? a + (0.16 * o) / c.u : a).toFixed(1)} ${(t - 0.45 * o).toFixed(1)} ${n} ${t} ${n}`;
                  })(y[e], y[e + 1], i, e % 2 == 1, 0 === e)),
                    r.setAttribute("d", s),
                    f.push(r.getTotalLength()));
                let [o, d] = y[p],
                  [u, h] = [
                    o + (c.l.x - 0.5) * a.clientWidth,
                    d + c.l.y * i - t.offsetTop,
                  ];
                ((s += `C${o + (u - o) * 0.6} ${d} ${u} ${d + (h - d) * 0.42} ${u} ${h}`),
                  r.setAttribute("d", s),
                  f.push(r.getTotalLength()),
                  (M = []));
                for (let e = 0; e <= f[p + 1]; e += 13) {
                  let { x: a, y: t } = r.getPointAtLength(e);
                  M.push(`${a.toFixed(1)} ${t.toFixed(1)}`);
                }
                ((v =
                  0.8 *
                    (b = Math.max(
                      1,
                      (e.offsetHeight -
                        i -
                        parseFloat(getComputedStyle(e).paddingBottom)) /
                        (p + 0.8),
                    )) +
                  i * (c.l.y - c.F)),
                  (w = (j =
                    document.querySelector("[data-guide]") &&
                    window.innerWidth >= 760
                      ? (0, c.Z)(e)
                      : null)
                    ? i * c.F - j.in.y
                    : 0));
              },
              L = () => {
                let a = -e.getBoundingClientRect().top,
                  t = a - b * p;
                return t > 0
                  ? p + Math.min(1, t / v)
                  : a >= b
                    ? a / b
                    : Math.max(0, (a + w) / (b + w));
              },
              $ = [0, 0],
              P = (e) => {
                let n = Math.min(p, Math.floor(e)),
                  d = Math.min(1, e - n),
                  h = f[n + 1] - f[n],
                  m = 0 === n && w > 0,
                  g =
                    n === p
                      ? x(d, (0.1 * (f[n] - f[n - 1]) * v) / (b * h), v / h)
                      : x(d, m ? (Math.hypot(1, c.u) * (b + w)) / h : 0.1, 0.1),
                  k = y[Math.min(p, n + 1)],
                  j = m ? x(d, 0, 0.1) : g,
                  A = y[n].map((e, a) => e + (k[a] - e) * j),
                  L = f[n] + (f[n + 1] - f[n]) * g,
                  P = r.getPointAtLength(L),
                  _ = Math.min(p, g < 0.5 ? n : n + 1);
                ((t.style.transform = `translate3d(${(-A[0]).toFixed(1)}px, ${(-A[1]).toFixed(1)}px, 0)`),
                  ($ = [P.x, P.y]),
                  (i.style.transform = `translate3d(${(-(0.3 * A[0])).toFixed(1)}px, 0, 0)`),
                  (s.style.transform = `translate3d(${(-(1.7 * A[0])).toFixed(1)}px, 0, 0)`));
                let E = Math.floor(L / 13),
                  T = Math.max(0, E - Math.ceil((3 * a.clientWidth) / 13));
                (o.setAttribute(
                  "d",
                  `M${M.slice(T, E + 1).join("L")}L${P.x.toFixed(1)} ${P.y.toFixed(1)}`,
                ),
                  (o.style.strokeDashoffset = String(-(13 * T))),
                  a.classList.toggle("is-leaving", e > p + 0.3),
                  _ !== S &&
                    ((S = _),
                    l.forEach((e, a) => e.classList.toggle("is-on", a === _)),
                    u.forEach((e, a) =>
                      a + 1 === _
                        ? e.setAttribute("aria-current", "step")
                        : e.removeAttribute("aria-current"),
                    ),
                    a.classList.toggle("is-away", _ > 0)));
              },
              _ = null,
              E = Math.atan2(1, c.u),
              T = 0,
              C = 0;
            A();
            let I = L();
            P(I);
            let R = 0,
              F = 0,
              N = 0,
              q = () => {
                let { top: a, bottom: t } = e.getBoundingClientRect();
                return t > -200 && a < window.innerHeight + 200;
              },
              B = (i) => {
                let s = L(),
                  r = Math.min(50, Math.max(1, i - F));
                if (((F = i), I !== s)) {
                  N = i;
                  let e = j
                    ? 1 +
                      130 * Math.min(1, Math.max(0, 3 * Math.min(I, p + 1 - I)))
                    : 130;
                  P(
                    (I =
                      5e-4 > Math.abs(s - I)
                        ? s
                        : I + (s - I) * (1 - Math.exp(-r / e))),
                  );
                }
                let o =
                    window.innerHeight * c.F - e.getBoundingClientRect().top,
                  l = null !== j && (o < j.in.y || o >= j.out.y);
                if (
                  (n.classList.toggle("is-elsewhere", l), l && (N = i), j && h)
                ) {
                  let a = t.getBoundingClientRect(),
                    { top: n } = e.getBoundingClientRect(),
                    i = !l && I < 1;
                  h.style.transform = i
                    ? `translate(${(a.left - j.in.x).toFixed(1)}px, ${(a.top - n - j.in.y).toFixed(1)}px)`
                    : "";
                }
                (((e, t) => {
                  let i =
                      ((T = (C = Math.min(
                        1,
                        Math.max(0, C + (t > 1400 ? e / 2600 : -e / 160)),
                      ))
                        ? T + e
                        : 0) /
                        15e3) *
                      2 *
                      Math.PI,
                    s = C * C * (3 - 2 * C),
                    r = $[0] + Math.sin(i) * a.clientWidth * 0.42 * s,
                    o =
                      $[1] +
                      ((1 - Math.cos(i)) * 0.27 + 0.035 * Math.sin(3 * i)) *
                        a.clientHeight *
                        s;
                  if (_) {
                    let a = r - _[0],
                      t = o - _[1];
                    if (Math.hypot(a, t) > 0.25) {
                      let n = Math.atan2(t, a) - E;
                      E +=
                        Math.atan2(Math.sin(n), Math.cos(n)) *
                        (1 - Math.exp(-e / 90));
                    }
                  }
                  ((_ = [r, o]),
                    (n.style.transform = `translate3d(${r.toFixed(1)}px, ${o.toFixed(1)}px, 0) rotate(${E.toFixed(3)}rad)`),
                    n.classList.toggle("is-left", 0 > Math.cos(E)));
                })(r, i - N),
                  (R = q() ? requestAnimationFrame(B) : 0));
              },
              O = () => {
                !R &&
                  q() &&
                  ((F = performance.now()), (R = requestAnimationFrame(B)));
              },
              D = (a) =>
                (0, d.i)(
                  window.scrollY + e.getBoundingClientRect().top + b * a,
                );
            (u.forEach((e, a) =>
              e.addEventListener("click", () => D(a + 1), { signal: g }),
            ),
              t.addEventListener(
                "focusin",
                (e) => {
                  let a = l.findIndex((a) => a.contains(e.target));
                  a >= 0 && a !== S && D(a);
                },
                { signal: g },
              ),
              e.querySelectorAll(".journey__things").forEach((e) => {
                let a = [...e.querySelectorAll(".journey__shot")];
                if (!a.length) return;
                let t = null,
                  n = (a) => {
                    var n;
                    return (
                      a !== t &&
                      void (
                        null === (n = t = a)
                          ? delete e.dataset.open
                          : ((e.dataset.open = ""),
                            e.style.setProperty("--open", String(n))),
                        e
                          .querySelectorAll(".journey__shot")
                          .forEach((e, a) =>
                            e.classList.toggle("is-open", a === n),
                          )
                      )
                    );
                  };
                (e.addEventListener(
                  "pointermove",
                  (t) => {
                    if ("mouse" !== t.pointerType) return;
                    let i = e.getBoundingClientRect();
                    n(
                      Math.min(
                        a.length - 1,
                        Math.max(
                          0,
                          Math.floor(
                            ((t.clientX - i.left) / i.width) * a.length,
                          ),
                        ),
                      ),
                    );
                  },
                  { signal: g },
                ),
                  e.addEventListener("pointerleave", () => n(null), {
                    signal: g,
                  }),
                  e.addEventListener(
                    "focusin",
                    (e) =>
                      e.target.matches(":focus-visible") &&
                      n(a.indexOf(e.target)),
                    { signal: g },
                  ),
                  e.addEventListener("focusout", () => n(null), { signal: g }));
              }));
            let W = null,
              H = !1;
            (a.addEventListener("dragstart", (e) => e.preventDefault(), {
              signal: g,
            }),
              a.addEventListener(
                "pointerdown",
                (e) => {
                  ((H = !1),
                    0 === e.button &&
                      (W = {
                        x: e.clientX,
                        y: window.scrollY,
                        id: e.pointerId,
                      }));
                },
                { signal: g },
              ),
              a.addEventListener(
                "pointermove",
                (e) => {
                  if (!W || e.pointerId !== W.id) return;
                  let t = e.clientX - W.x;
                  (!H && 8 > Math.abs(t)) ||
                    (H || a.setPointerCapture(W.id),
                    (H = !0),
                    a.classList.add("is-dragging"),
                    (0, d.i)(W.y - (t / a.clientWidth) * b * 1.6));
                },
                { signal: g },
              ));
            let z = () => {
              ((W = null), a.classList.remove("is-dragging"));
            };
            (a.addEventListener("pointerup", z, { signal: g }),
              a.addEventListener("pointercancel", z, { signal: g }),
              a.addEventListener(
                "click",
                (e) => {
                  H && (e.preventDefault(), e.stopPropagation(), (H = !1));
                },
                { signal: g, capture: !0 },
              ));
            let K = new ResizeObserver(() => {
              a.clientHeight && (A(), P((I = L())), O());
            });
            K.observe(a);
            let Y = (0, d.V)(O);
            return () => {
              (Y(), cancelAnimationFrame(R), K.disconnect(), m.abort());
            };
          })(j.current);
      }, [S]);
      let L = [
        ...r.d.map((e, a) => ({
          period: e.period,
          title: e.school,
          org: A(e.degree),
          body: "",
          tags: [],
          note: b[a],
          work: [],
          logo: void 0,
        })),
        ...r.g.map((e) => {
          let a,
            t = (f[e.org] ?? []).flatMap(
              (e) => o.c.find((a) => a.slug === e) ?? [],
            );
          return {
            period: A(e.period),
            title: A(e.role),
            org: e.org,
            body: ((a = A(e.body)), a.match(/^.*?\.(?=\s|$)/)?.[0] ?? a),
            tags: e.tags,
            note: void 0,
            work: t,
            logo: t.length ? void 0 : r.E.find((a) => a.name === e.org),
          };
        }),
      ].sort(
        (e, a) => Number(e.period.slice(0, 4)) - Number(a.period.slice(0, 4)),
      );
      return (0, a.jsxs)("section", {
        ref: j,
        className: "journey night-band",
        id: "experience",
        "data-night": !0,
        "data-guide-off": !0,
        "data-tejo-move": "stretch",
        "aria-labelledby": "journey-title",
        style: (0, i.f)({ "--n": L.length }),
        children: [
          M &&
            (0, a.jsx)("div", {
              className: "journey__seam",
              "aria-hidden": "true",
              "data-scroll": !0,
              children: (0, a.jsx)(u.Y, {}),
            }),
          (0, a.jsxs)("div", {
            className: "journey__view",
            "data-pointer": !0,
            children: [
              (0, a.jsx)("div", {
                className: "journey__sky journey__sky--far",
                "aria-hidden": "true",
                children: v.map((e, t) =>
                  (0, a.jsx)(p.f, { at: "far", ...e }, t),
                ),
              }),
              (0, a.jsxs)("div", {
                className: "journey__world",
                children: [
                  (0, a.jsxs)("svg", {
                    className: "journey__map",
                    "aria-hidden": "true",
                    children: [
                      (0, a.jsx)("path", { className: "journey__route" }),
                      (0, a.jsx)("path", { className: "journey__trail" }),
                    ],
                  }),
                  (0, a.jsxs)("header", {
                    className: "journey__head",
                    "data-stop": !0,
                    children: [
                      M &&
                        (0, a.jsxs)("p", {
                          className: "sheet",
                          children: [
                            (0, a.jsx)("span", {
                              className: "sheet__no",
                              children: M,
                            }),
                            (0, a.jsx)("span", {
                              children: (0, n.t)("exp.eyebrow", S),
                            }),
                          ],
                        }),
                      (0, a.jsx)("h2", {
                        className: "page-title",
                        id: "journey-title",
                        children: A(h),
                      }),
                      (0, a.jsx)("p", { children: A(m) }),
                      (0, a.jsx)("p", {
                        className: "label journey__hint",
                        children: A(g),
                      }),
                    ],
                  }),
                  (0, a.jsx)("ol", {
                    className: "journey__stops",
                    role: "list",
                    children: L.map((e, t) =>
                      (0, a.jsxs)(
                        "li",
                        {
                          className: "journey__stop",
                          "data-stop": !0,
                          style: (0, i.f)({ "--i": t + 1, "--alt": k[t + 1] }),
                          children: [
                            (0, a.jsxs)("div", {
                              className: "journey__text",
                              children: [
                                (0, a.jsx)("span", {
                                  className: "label journey__period",
                                  children: e.period,
                                }),
                                (0, a.jsx)("h3", {
                                  className: "journey__title",
                                  children: e.title,
                                }),
                                (0, a.jsx)("p", {
                                  className: "journey__org",
                                  children: e.org,
                                }),
                                e.body &&
                                  (0, a.jsx)("p", {
                                    className: "journey__body",
                                    children: e.body,
                                  }),
                                e.tags.length > 0 &&
                                  !e.logo &&
                                  (0, a.jsx)("p", {
                                    className: "journey__tags",
                                    children: e.tags.join(" / "),
                                  }),
                              ],
                            }),
                            (0, a.jsxs)("div", {
                              className: "journey__things",
                              children: [
                                e.work.map((e, t) =>
                                  (0, a.jsxs)(
                                    "a",
                                    {
                                      className: "journey__shot",
                                      style: (0, i.f)({ "--k": t }),
                                      ...(0, n.V)(S, `/projects/${e.slug}/`),
                                      children: [
                                        (0, a.jsx)("img", {
                                          src: (0, s.H)(`/${e.cover}`),
                                          srcSet: (0, s.h)(`/${e.cover}`),
                                          sizes:
                                            "(min-width: 900px) 32vw, 60vw",
                                          alt: "",
                                          loading: "lazy",
                                          decoding: "async",
                                        }),
                                        (0, a.jsx)("span", {
                                          children: A(e.title),
                                        }),
                                      ],
                                    },
                                    e.slug,
                                  ),
                                ),
                                e.note &&
                                  (0, a.jsxs)("p", {
                                    className: "journey__note",
                                    children: [
                                      (0, a.jsx)("strong", {
                                        children: e.note.value,
                                      }),
                                      (0, a.jsx)("b", {
                                        children: A(e.note.title),
                                      }),
                                      (0, a.jsx)("span", {
                                        children: A(e.note.body),
                                      }),
                                    ],
                                  }),
                                e.logo &&
                                  (0, a.jsxs)("p", {
                                    className: "journey__note",
                                    children: [
                                      (0, a.jsx)("img", {
                                        src: `/${e.logo.logo}`,
                                        alt: "",
                                        width: e.logo.width,
                                        height: e.logo.height,
                                        loading: "lazy",
                                      }),
                                      e.tags.map((e) =>
                                        (0, a.jsx)("b", { children: e }, e),
                                      ),
                                    ],
                                  }),
                                "Aspire Institute" === e.org &&
                                  (0, a.jsx)("div", {
                                    className: "journey__note",
                                    style: {
                                      padding: "12px",
                                      width: "min(100%, 420px)",
                                    },
                                    children: (0, a.jsx)("img", {
                                      src: "/assets/img/aspire-certificate.jpg",
                                      alt: "Aspire Leaders Program Certificate — Danish Ali",
                                      loading: "lazy",
                                      decoding: "async",
                                      style: {
                                        width: "100%",
                                        height: "auto",
                                        marginBottom: 0,
                                        borderRadius: "10px",
                                      },
                                    }),
                                  }),
                              ],
                            }),
                          ],
                        },
                        t,
                      ),
                    ),
                  }),
                  (0, a.jsx)("span", {
                    className: "journey__plane",
                    "aria-hidden": "true",
                    children: (0, a.jsxs)("svg", {
                      viewBox: "0 0 48 32",
                      children: [
                        (0, a.jsx)("path", {
                          className: "guide__wing guide__wing--lo",
                          d: "M46 16 3 28 13 16Z",
                        }),
                        (0, a.jsx)("path", {
                          className: "guide__wing guide__wing--hi",
                          d: "M46 16 3 4 13 16Z",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, a.jsx)("div", {
                className: "journey__sky journey__sky--near",
                "aria-hidden": "true",
                children: L.map((e, t) =>
                  (0, a.jsx)(
                    p.f,
                    {
                      at: "near",
                      shape: w[t % w.length],
                      x: (t + 0.5) * 212.5 + 10,
                      y: t % 2 ? -14 : -6,
                      w: 80,
                    },
                    t,
                  ),
                ),
              }),
              (0, a.jsx)("div", {
                className: "journey__rail",
                role: "group",
                "aria-label": A(y),
                children: L.map((e, t) =>
                  (0, a.jsx)(
                    "button",
                    {
                      type: "button",
                      "aria-label": `${e.period}, ${e.title}`,
                      children:
                        e.period.slice(0, 4) !==
                          (L[t - 1]?.period ?? "").slice(0, 4) &&
                        (0, a.jsx)("span", { children: e.period.slice(0, 4) }),
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
          (0, a.jsx)(u.S, { at: "top" }),
          (0, a.jsx)(u.S, { at: "bottom" }),
        ],
      });
    },
  ]);
});
declare([54962], (e) => {
  let a = new WeakMap(),
    t = !1;
  function n(e) {
    let t = a.get(e);
    return (
      t ||
        ((t = { boxAnim: null, contentAnim: null, closing: !1 }), a.set(e, t)),
      t
    );
  }
  e.s([
    "f",
    0,
    function () {
      "u" < typeof document ||
        ((document.documentElement.dataset.accordionReady = "1"),
        t ||
          ((t = !0),
          document.addEventListener("click", (e) => {
            let a = e.target;
            if (!a || a.closest("a, button")) return;
            let t = a.closest(".accordion__summary");
            if (!t) return;
            let i = t.closest("details.accordion__item");
            !i ||
              window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
              (e.preventDefault(),
              (function (e, a) {
                let t = n(e);
                if (a === (e.open && !t.closing)) return;
                let i = e.querySelector(".accordion__summary");
                if (
                  !i ||
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ) {
                  ((e.open = a), e.classList.toggle("is-open", a));
                  return;
                }
                let s = e.querySelector(".accordion__content"),
                  r = !!(t.boxAnim || t.contentAnim),
                  o = e.getBoundingClientRect().height,
                  l = "1",
                  d = "translateY(0px) scale(1)",
                  c = "blur(0px)";
                if (s && r) {
                  let e = getComputedStyle(s);
                  ((l = e.opacity || "1"),
                    (d =
                      "none" === e.transform
                        ? "translateY(0px) scale(1)"
                        : e.transform),
                    (c = "none" === e.filter ? "blur(0px)" : e.filter));
                }
                if (
                  (t.boxAnim?.cancel(),
                  t.contentAnim?.cancel(),
                  (t.boxAnim = null),
                  (t.contentAnim = null),
                  a)
                ) {
                  ((t.closing = !1),
                    (e.open = !0),
                    e.classList.add("is-open"),
                    e.classList.remove("is-closing"),
                    (e.style.height = "auto"));
                  let a = e.getBoundingClientRect().height;
                  e.style.overflow = "hidden";
                  let n = e.animate(
                    [{ height: `${o}px` }, { height: `${a}px` }],
                    { duration: 440, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
                  );
                  if (((t.boxAnim = n), s)) {
                    let e = r
                      ? { opacity: l, transform: d, filter: c }
                      : {
                          opacity: 0,
                          transform: "translateY(-10px) scale(0.985)",
                          filter: "blur(4px)",
                        };
                    t.contentAnim = s.animate(
                      [
                        e,
                        {
                          opacity: 1,
                          transform: "translateY(0px) scale(1)",
                          filter: "blur(0px)",
                        },
                      ],
                      {
                        duration: 420,
                        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                      },
                    );
                  }
                  n.onfinish = () => {
                    t.boxAnim === n &&
                      ((t.boxAnim = null),
                      (t.contentAnim = null),
                      (e.style.height = ""),
                      (e.style.overflow = ""));
                  };
                } else {
                  ((t.closing = !0),
                    e.classList.add("is-closing"),
                    e.classList.remove("is-open"));
                  let a = i.getBoundingClientRect().height;
                  e.style.overflow = "hidden";
                  let n = e.animate(
                    [{ height: `${o}px` }, { height: `${a}px` }],
                    { duration: 380, easing: "cubic-bezier(0.32, 0.72, 0, 1)" },
                  );
                  if (((t.boxAnim = n), s)) {
                    let e = r
                      ? { opacity: l, transform: d, filter: c }
                      : {
                          opacity: 1,
                          transform: "translateY(0px) scale(1)",
                          filter: "blur(0px)",
                        };
                    t.contentAnim = s.animate(
                      [
                        e,
                        {
                          opacity: 0,
                          transform: "translateY(-8px) scale(0.985)",
                          filter: "blur(3px)",
                        },
                      ],
                      {
                        duration: 280,
                        easing: "cubic-bezier(0.32, 0.72, 0, 1)",
                        fill: "forwards",
                      },
                    );
                  }
                  n.onfinish = () => {
                    t.boxAnim === n &&
                      ((e.open = !1),
                      e.classList.remove("is-closing"),
                      (t.closing = !1),
                      (t.boxAnim = null),
                      t.contentAnim?.cancel(),
                      (t.contentAnim = null),
                      (e.style.height = ""),
                      (e.style.overflow = ""));
                  };
                }
              })(i, !i.open || n(i).closing));
          })));
    },
  ]);
});
declare([85133], (e) => {
  e.s([
    "f",
    0,
    function (e = document, { duration: a = 1400, onStart: t } = {}) {
      let n = matchMedia("(prefers-reduced-motion: reduce)").matches,
        i = new IntersectionObserver(
          (e) =>
            e.forEach((e) => {
              e.isIntersecting &&
                (i.unobserve(e.target),
                ((e) => {
                  let i = (e.textContent ?? "").match(/^(\D*)(\d+)(.*)$/);
                  if (!i || n) return;
                  let [, s, r, o] = i,
                    l = Number(r);
                  t?.(e);
                  let d = performance.now(),
                    c = (t) => {
                      let n = Math.min(1, Math.max(0, (t - d) / a));
                      ((e.textContent =
                        s + Math.round(l * (1 - Math.pow(1 - n, 4))) + o),
                        n < 1 && requestAnimationFrame(c));
                    };
                  requestAnimationFrame(c);
                })(e.target));
            }),
          { threshold: 0.6 },
        );
      return (
        e
          .querySelectorAll("[data-count-up]:not([data-counted])")
          .forEach((e) => {
            ((e.dataset.counted = ""), i.observe(e));
          }),
        () => i.disconnect()
      );
    },
  ]);
});
declare([87331], (e) => {
  let a = { x: 0.955, y: 0.74 };
  e.s([
    "F",
    0,
    0.55,
    "u",
    0,
    2.2,
    "l",
    0,
    a,
    "Z",
    0,
    function (e) {
      let t = e.querySelector(".journey__view"),
        n = e.querySelector(".journey__world");
      if (!t?.clientHeight || !n) return null;
      let i = parseFloat(getComputedStyle(e).paddingBottom);
      return {
        in: { x: 0.5 * t.clientWidth, y: n.offsetTop },
        out: {
          x: t.clientWidth * a.x,
          y: e.offsetHeight - i - t.clientHeight * (1 - a.y),
        },
      };
    },
  ]);
});
declare([82775], (e) => {
  var a = e.i(92466);
  let t = (e, a) => e + Math.random() * (a - e);
  function n(e) {
    let a = (e.textContent ?? "").trim().replace(/\s+/g, " ");
    e.setAttribute("aria-label", a);
    let n = Number(e.dataset.floatAt ?? -1),
      i = e.dataset.floatPhoto,
      s = [],
      r = null,
      o = a.split(" ").map((e, a, o) => {
        let l = document.createElement("span");
        ((l.className = "fw"),
          l.setAttribute("aria-hidden", "true"),
          [...e].forEach((e) => {
            let a = document.createElement("span");
            ((a.className = "fl"), (a.textContent = e), l.append(a));
            let n = Math.min(1, 0.45 + s.length / 40);
            s.push({
              el: a,
              hx: 0,
              hy: 0,
              sx: t(-70, 70) * n,
              sy: t(40, 130) * n * (0.3 > Math.random() ? -1 : 1),
              sr: t(-28, 28),
              nx: 0,
              ny: 0,
              vx: 0,
              vy: 0,
              drawn: "",
            });
          }));
        let d = [l];
        if (i && a === n) {
          (((r = document.createElement("span")).className = "float-photo"),
            r.setAttribute("aria-hidden", "true"));
          let e = document.createElement("img");
          ((e.src = i),
            (e.alt = ""),
            (e.decoding = "async"),
            r.append(e),
            d.push(" ", r));
        }
        return (a < o.length - 1 && d.push(" "), d);
      });
    return (
      e.replaceChildren(...o.flat()),
      e.classList.add("is-floating"),
      { el: e, letters: s, photo: r, settle: 0, visible: !1, left: 0, top: 0 }
    );
  }
  e.s([
    "f",
    0,
    function (e = document) {
      if (
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !matchMedia("(hover: hover) and (pointer: fine)").matches
      )
        return () => {};
      let t = new AbortController(),
        { signal: i } = t,
        s = [],
        r = 0,
        o = -9999,
        l = -9999,
        d = window.innerHeight,
        c = (e) => {
          let a = e.el.getBoundingClientRect();
          ((e.left = a.left), (e.top = a.top));
        },
        u = new IntersectionObserver(
          (e) =>
            e.forEach((e) => {
              let a = s.find((a) => a.el === e.target);
              (a && ((a.visible = e.isIntersecting), a.visible && c(a)),
                e.isIntersecting && g());
            }),
          { rootMargin: "20% 0px" },
        ),
        p = () => {
          ((d = window.innerHeight),
            s.forEach((e) => {
              let a = e.el.getBoundingClientRect();
              ((e.left = a.left), (e.top = a.top));
              let t = 1 - e.settle;
              e.letters.forEach((e) => {
                let n = e.el.getBoundingClientRect();
                ((e.hx = n.left + n.width / 2 - a.left - (e.sx * t + e.nx)),
                  (e.hy = n.top + n.height / 2 - a.top - (e.sy * t + e.ny)));
              });
            }));
        },
        h = () => {
          (u.disconnect(),
            (s = [...e.querySelectorAll("[data-float]")].map(n)).forEach((e) =>
              u.observe(e.el),
            ),
            p(),
            g());
        },
        m = () => {
          r = 0;
          let e = !1;
          (s.forEach((a) => {
            if (!a.visible) return;
            let t = { left: a.left, top: a.top },
              n =
                1 -
                (1 - Math.min(1, Math.max(0, (d - t.top) / (0.26 * d)))) ** 3,
              i = a.settle + (n - a.settle) * 0.12;
            (Math.abs(n - i) > 0.001 && (e = !0),
              (a.settle = 0.001 > Math.abs(n - i) ? n : i));
            let s = 1 - a.settle;
            a.letters.forEach((n) => {
              if (a.settle > 0.85) {
                let e = t.left + n.hx + n.nx - o,
                  a = t.top + n.hy + n.ny - l,
                  i = Math.hypot(e, a);
                if (i < 110 && i > 0.01) {
                  let t = ((110 - i) / 110) * 1.6;
                  ((n.vx += (e / i) * t), (n.vy += (a / i) * t));
                }
              }
              ((n.vx = (n.vx - 0.075 * n.nx) * 0.8),
                (n.vy = (n.vy - 0.075 * n.ny) * 0.8),
                (n.nx += n.vx),
                (n.ny += n.vy),
                Math.abs(n.nx) +
                  Math.abs(n.ny) +
                  Math.abs(n.vx) +
                  Math.abs(n.vy) >
                0.05
                  ? (e = !0)
                  : (n.nx = n.ny = n.vx = n.vy = 0));
              let i = n.sx * s + n.nx,
                r = n.sy * s + n.ny,
                d = n.sr * s + 0.35 * n.nx,
                c =
                  i || r || d
                    ? `translate(${i.toFixed(1)}px, ${r.toFixed(1)}px) rotate(${d.toFixed(1)}deg)`
                    : "";
              c !== n.drawn && ((n.drawn = c), (n.el.style.transform = c));
            });
            let r = String(0.25 + 0.75 * a.settle);
            (a.el.style.getPropertyValue("--fl-o") !== r &&
              a.el.style.setProperty("--fl-o", r),
              a.photo &&
                a.photo.style.setProperty("--settle", a.settle.toFixed(3)));
          }),
            e && g());
        };
      function g() {
        r || (r = requestAnimationFrame(m));
      }
      (document.addEventListener(
        "pointermove",
        (e) => {
          ((o = e.clientX),
            (l = e.clientY),
            s.some((e) => e.visible && e.settle > 0.85) && g());
        },
        { passive: !0, signal: i },
      ),
        document.addEventListener("langchange", h, { signal: i }),
        window.addEventListener("resize", p, { passive: !0, signal: i }));
      let y = new ResizeObserver(() => p());
      (y.observe(document.body),
        document.fonts?.ready.then(() => !i.aborted && p()));
      let f = (0, a.V)(() => {
        (s.forEach((e) => e.visible && c(e)), g());
      });
      return (
        h(),
        () => {
          (t.abort(),
            f(),
            y.disconnect(),
            u.disconnect(),
            cancelAnimationFrame(r));
        }
      );
    },
  ]);
});
declare([59793], (e) => {
  var a = e.i(89958);
  e.s([
    "f",
    0,
    function (e) {
      if (!e || matchMedia("(prefers-reduced-motion: reduce)").matches)
        return () => {};
      let t = new IntersectionObserver(
        (n) =>
          n.forEach((n) => {
            if (!n.isIntersecting) return;
            let i = n.target;
            (t.unobserve(i),
              document.hidden || (0, a.p)(e, i.dataset.tejoMove ?? "hop"));
          }),
        { rootMargin: "-45% 0px -45% 0px" },
      );
      return (
        document
          .querySelectorAll("[data-tejo-move]")
          .forEach((e) => t.observe(e)),
        () => t.disconnect()
      );
    },
  ]);
});
declare([38349], (e) => {
  e.s(["f", 0, (e) => e]);
});
declare([78191], (e) => {
  e.s(["a", 0, profile.disciplines, "c", 0, profile.projects]);
});
declare([70071], (e) => {
  let a = (e) => e.replace(/\.webp$/, "-800.webp");
  e.s(["H", 0, a, "h", 0, (e) => `${a(e)} 800w, ${e} 1600w`]);
});
declare([83423], (e) => {
  var a = e.i(71645),
    t = e.i(6315);
  e.s([
    "f",
    0,
    function (e) {
      let [n, i] = (0, a.useState)(e);
      return (
        (0, a.useEffect)(() => {
          let e = () => i((0, t.l)());
          return (
            document.addEventListener("langchange", e),
            () => document.removeEventListener("langchange", e)
          );
        }, []),
        n
      );
    },
  ]);
});
declare([53327], (a) => {
  var e = a.i(43476),
    n = a.i(71645);
  let i = () => () => {};
  a.s([
    "BodyAttrs",
    0,
    function ({ className: a, chatter: t }) {
      let s = a.split(" "),
        r =
          `document.body.classList.add(...${JSON.stringify(s)});` +
          (t ? `document.body.dataset.chatter=${JSON.stringify(t)};` : "");
      return (
        (0, n.useLayoutEffect)(() => {
          let e = a.split(" ");
          return (
            document.body.classList.add(...e),
            t && (document.body.dataset.chatter = t),
            () => {
              (document.body.classList.remove(...e),
                t &&
                  document.body.dataset.chatter === t &&
                  delete document.body.dataset.chatter);
            }
          );
        }, [a, t]),
        (0, n.useSyncExternalStore)(
          i,
          () => !1,
          () => !0,
        )
          ? (0, e.jsx)("script", { dangerouslySetInnerHTML: { __html: r } })
          : null
      );
    },
  ]);
});
declare([19496], (a) => {
  var e = a.i(43476),
    n = a.i(71645),
    i = a.i(6315),
    t = a.i(43559),
    s = a.i(64765),
    r = a.i(83423),
    o = a.i(7639),
    d = a.i(38349);
  let l = { en: "Or reach me directly" },
    u = {
      en: "Hi DANISH, I'd like to discuss a project.",
    },
    p = { en: "in Pakistan" },
    m = {
      en: "I'm at my desk. Expect a reply today.",
    },
    c = {
      en: "I'm away from my desk. You'll have a reply within 24 hours.",
    },
    h = { en: "For quick questions" },
    g = { en: "Best for a brief and files" },
    k = { en: "Elsewhere" },
    y = "+92 302 0891417",
    b = () =>
      (0, e.jsx)("span", {
        className: "reach__track",
        "aria-hidden": "true",
        children: (0, e.jsx)("span", {
          className: "reach__plane",
          children: (0, e.jsxs)("svg", {
            viewBox: "0 0 48 32",
            children: [
              (0, e.jsx)("path", {
                className: "guide__wing guide__wing--lo",
                d: "M46 16 3 28 13 16Z",
              }),
              (0, e.jsx)("path", {
                className: "guide__wing guide__wing--hi",
                d: "M46 16 3 4 13 16Z",
              }),
            ],
          }),
        }),
      });
  a.s(
    [
      "ContactHere",
      0,
      function ({ lang: a }) {
        let f = (0, r.f)(a),
          w = (a) => (0, i.O)(a, f),
          v = (function () {
            let [a, e] = (0, n.useState)(null);
            return (
              (0, n.useEffect)(() => {
                let a = () => {
                  let a = new Date().toLocaleTimeString("en-GB", {
                      timeZone: t.M.timeZone,
                      hour: "2-digit",
                      minute: "2-digit",
                    }),
                    [n, i] = a.split(":").map(Number);
                  e({ time: a, hour: n + i / 60 });
                };
                a();
                let n = setInterval(a, 1e4);
                return () => clearInterval(n);
              }, []),
              a
            );
          })(),
          A = (0, n.useRef)(null),
          [j, S] = (0, n.useState)(!1);
        (0, n.useEffect)(() => {
          let a = new IntersectionObserver(
            ([e]) => {
              e.isIntersecting && (S(!0), a.disconnect());
            },
            { threshold: 0.35 },
          );
          return (a.observe(A.current), () => a.disconnect());
        }, []);
        let x = v?.hour ?? 12,
          M = x >= 5.5 && x < 17.75;
        return (0, e.jsxs)("section", {
          className: "here",
          "aria-labelledby": "here-title",
          "data-tejo-move": "wink",
          children: [
            (0, e.jsxs)("div", {
              ref: A,
              className: "here__sky",
              style: (0, d.f)({
                "--way":
                  j && v
                    ? (M
                        ? (x - 5.5) / 12.25
                        : ((x - 17.75 + 24) % 24) / 11.75
                      ).toFixed(3)
                    : 0,
              }),
              children: [
                (0, e.jsx)("svg", {
                  className: "here__arc",
                  viewBox: "0 0 100 100",
                  preserveAspectRatio: "none",
                  "aria-hidden": "true",
                  children: (0, e.jsx)("path", {
                    d: "M0 100A50 100 0 0 1 100 100",
                    vectorEffect: "non-scaling-stroke",
                  }),
                }),
                (0, e.jsx)("span", {
                  className: M ? "here__orb" : "here__orb is-moon",
                  "aria-hidden": "true",
                }),
                (0, e.jsxs)("div", {
                  className: "here__now",
                  children: [
                    (0, e.jsx)("p", {
                      className: "here__time",
                      children: v?.time ?? "--:--",
                    }),
                    (0, e.jsx)("p", {
                      className: "here__place",
                      children: w(p),
                    }),
                    (0, e.jsx)("p", {
                      className: "here__status",
                      children: w(x >= 8 && x < 21 ? m : c),
                    }),
                  ],
                }),
              ],
            }),
            (0, e.jsxs)("div", {
              className: "container",
              children: [
                (0, e.jsx)(
                  "h2",
                  {
                    className: "page-title here__title",
                    id: "here-title",
                    "data-float": !0,
                    children: w(l),
                  },
                  `here-${f}`,
                ),
                (0, e.jsxs)("ul", {
                  className: "reach",
                  role: "list",
                  "data-reveal-group": !0,
                  children: [
                    (0, e.jsx)("li", {
                      className: "reach__way",
                      "data-reveal": !0,
                      children: (0, e.jsxs)("a", {
                        className: "reach__link",
                        href: (0, s.j)(t.M.phone, w(u)),
                        target: "_blank",
                        rel: "noopener",
                        children: [
                          (0, e.jsxs)("span", {
                            className: "reach__note",
                            children: [
                              (0, e.jsx)("strong", { children: "WhatsApp." }),
                              " ",
                              w(h),
                            ],
                          }),
                          (0, e.jsx)("span", {
                            className: "reach__to",
                            children: y,
                          }),
                          (0, e.jsx)(b, {}),
                        ],
                      }),
                    }),
                    (0, e.jsxs)("li", {
                      className: "reach__way",
                      "data-reveal": !0,
                      children: [
                        (0, e.jsxs)("a", {
                          className: "reach__link",
                          href: `mailto:${t.M.email}`,
                          children: [
                            (0, e.jsxs)("span", {
                              className: "reach__note",
                              children: [
                                (0, e.jsx)("strong", { children: "Email." }),
                                " ",
                                w(g),
                              ],
                            }),
                            (0, e.jsx)("span", {
                              className: "reach__to",
                              children: t.M.email,
                            }),
                            (0, e.jsx)(b, {}),
                          ],
                        }),
                        (0, e.jsx)("button", {
                          className: "btn btn--glass",
                          type: "button",
                          onClick: o.x,
                          children: (0, i.t)("contact.copy", f),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, e.jsx)("ul", {
                  className: "here__social",
                  role: "list",
                  "aria-label": w(k),
                  children: t.M.socials.map((a) =>
                    (0, e.jsx)(
                      "li",
                      {
                        children: (0, e.jsxs)("a", {
                          href: a.url,
                          target: "_blank",
                          rel: "noopener",
                          children: [
                            (0, e.jsx)("span", {
                              className: "here__label",
                              children: a.label,
                            }),
                            (0, e.jsx)("span", {
                              className: "here__handle",
                              children: a.handle,
                            }),
                          ],
                        }),
                      },
                      a.label,
                    ),
                  ),
                }),
              ],
            }),
          ],
        });
      },
    ],
    19496,
  );
});
declare([83572], (a) => {
  var e = a.i(43476),
    n = a.i(71645),
    i = a.i(6315),
    t = a.i(43559),
    s = a.i(64765),
    r = a.i(83423);
  let o = {
      need: [
        { en: "a landing page" },
        { en: "a company website" },
        { en: "an online store" },
        { en: "a web app" },
        { en: "an internal system" },
        { en: "a developer on the team" },
      ],
      who: [
        { en: "a small business" },
        { en: "a company" },
        { en: "a startup" },
        { en: "a school or campus" },
        { en: "myself" },
      ],
      when: [
        { en: "as soon as possible" },
        { en: "within a month" },
        { en: "in two or three months" },
        { en: "whenever it's right" },
      ],
    },
    d = { en: "Hi DANISH," },
    l = { en: "I'm" },
    u = { en: "your name" },
    p = { en: "I need" },
    m = { en: "for" },
    c = { en: "ready" },
    h = { en: "Change" },
    g = { en: "Send on WhatsApp" };
  a.s([
    "MessageComposer",
    0,
    function ({ lang: a }) {
      let k = (0, r.f)(a),
        y = (a) => (0, i.O)(a, k),
        [b, f] = (0, n.useState)(""),
        [w, v] = (0, n.useState)({ need: 0, who: 0, when: 1 }),
        [A, j] = (0, n.useState)(null),
        [S, x] = (0, n.useState)(!1),
        M = (0, n.useRef)(void 0);
      (0, n.useEffect)(() => () => clearTimeout(M.current), []);
      let C = (a) => y(o[a][w[a]]),
        P = b.trim(),
        W = `${y(d)} ${P ? `${y(l)} ${P}. ` : ""}${y(p)} ${C("need")} ${y(m)} ${C("who")}, ${y(c)} ${C("when")}.`,
        I = () => {
          (x(!0),
            clearTimeout(M.current),
            (M.current = setTimeout(() => x(!1), 3200)));
        },
        T = (0, n.useRef)(null),
        E = () => {
          (T.current
            ?.querySelector(`[data-slot="${A}"]`)
            ?.focus({ preventScroll: !0 }),
            j(null));
        },
        _ = (a) =>
          (0, e.jsx)("button", {
            type: "button",
            className: "composer__token",
            "aria-expanded": A === a,
            "aria-controls": "composer-options",
            "aria-label": `${y(h)}: ${C(a)}`,
            onClick: () => j(A === a ? null : a),
            "data-slot": a,
            children: (0, e.jsx)(
              "span",
              { className: "composer__word", children: C(a) },
              C(a),
            ),
          });
      return (0, e.jsxs)("div", {
        ref: T,
        className: S ? "composer is-flying" : "composer",
        onKeyDown: (a) => "Escape" === a.key && A && E(),
        children: [
          (0, e.jsxs)("p", {
            className: "composer__text",
            children: [
              y(d),
              " ",
              y(l),
              " ",
              (0, e.jsxs)("span", {
                className: "composer__keep",
                children: [
                  (0, e.jsx)("input", {
                    className: "composer__name",
                    value: b,
                    onChange: (a) => f(a.target.value),
                    placeholder: y(u),
                    "aria-label": y(u),
                    size: Math.max(P.length || y(u).length, 4),
                    maxLength: 40,
                    autoComplete: "name",
                  }),
                  ".",
                ],
              }),
              " ",
              y(p),
              " ",
              _("need"),
              " ",
              y(m),
              " ",
              (0, e.jsxs)("span", {
                className: "composer__keep",
                children: [_("who"), ","],
              }),
              " ",
              y(c),
              " ",
              (0, e.jsxs)("span", {
                className: "composer__keep",
                children: [_("when"), "."],
              }),
            ],
          }),
          (0, e.jsx)(
            "div",
            {
              className: "composer__row",
              id: "composer-options",
              children: A
                ? o[A].map((a, n) =>
                    (0, e.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "composer__option",
                        style: { animationDelay: `${35 * n}ms` },
                        "aria-pressed": w[A] === n,
                        onClick: () => {
                          (v({ ...w, [A]: n }), E());
                        },
                        children: y(a),
                      },
                      a.en,
                    ),
                  )
                : (0, e.jsx)("a", {
                    className: "btn btn--light composer__send",
                    href: (0, s.j)(t.M.phone, W),
                    target: "_blank",
                    rel: "noopener",
                    onClick: () => {
                      setTimeout(() => {
                        document.hidden
                          ? document.addEventListener("visibilitychange", I, {
                              once: !0,
                            })
                          : I();
                      }, 300);
                    },
                    children: y(g),
                  }),
            },
            A,
          ),
          (0, e.jsxs)("svg", {
            className: "composer__flight",
            viewBox: "0 0 48 32",
            "aria-hidden": "true",
            children: [
              (0, e.jsx)("path", {
                className: "guide__wing guide__wing--lo",
                d: "M46 16 3 28 13 16Z",
              }),
              (0, e.jsx)("path", {
                className: "guide__wing guide__wing--hi",
                d: "M46 16 3 4 13 16Z",
              }),
            ],
          }),
        ],
      });
    },
  ]);
});
declare([17365], (a) => {
  var e = a.i(71645),
    n = a.i(36500),
    i = a.i(85133),
    t = a.i(4084);
  a.s([
    "PageBoot",
    0,
    function ({ greet: a }) {
      return (
        (0, e.useEffect)(() => {
          let e = (0, n.f)({ greet: a }),
            s = (0, i.f)(document, {
              onStart: (a) =>
                (0, t.P)(a.closest("[data-count-group]") ?? a, "count-up", {
                  volume: 0.8,
                }),
            });
          return () => {
            (s(), e());
          };
        }, [a]),
        null
      );
    },
  ]);
});
declare([36500], (a) => {
  var e = a.i(89480),
    n = a.i(6315),
    i = a.i(74183),
    s = a.i(27751),
    r = a.i(4084),
    o = a.i(78532),
    d = a.i(8349),
    l = a.i(14759),
    u = a.i(97544),
    p = a.i(27094),
    m = a.i(87631),
    c = a.i(82775),
    h = a.i(59793),
    g = a.i(49019),
    k = a.i(92466),
    y = a.i(2525),
    b = a.i(66624),
    f = a.i(28641),
    w = a.i(7040),
    v = a.i(73896),
    A = a.i(7246),
    j = a.i(85180),
    S = a.i(89958),
    x = a.i(65753),
    M = a.i(28434),
    C = a.i(37044),
    P = a.i(52935),
    W = a.i(7639),
    I = a.i(61212),
    T = a.i(51079),
    E = a.i(11974);
  let _ = ".nav-link, .btn > [data-i18n], .btn > [data-roll]";
  a.s([
    "f",
    0,
    function ({ greet: a, render: $, float: R = !0 } = {}) {
      let B = (0, T.f)(),
        { signal: D } = B;
      ((0, i.U)(), (0, r.u)());
      let L = !!(0, S.B)(),
        N = (0, e.$)("[data-mascot-fly]") ?? (0, e.$)("[data-mascot]"),
        q = document.body.classList.contains("case-page");
      (q || (0, E.h)(""), (0, n.Q)(), (0, f.f)(_), (0, M.f)());
      let O = (0, x.f)();
      (B.add(() => O()),
        document.addEventListener(
          "langchange",
          () => {
            ($?.(), (0, f.f)(_), (0, M.f)(), O(), (O = (0, x.f)()));
          },
          { signal: D },
        ),
        N?.addEventListener(
          "click",
          () => (0, r.$)("whoosh", { volume: 0.6 }),
          { signal: D },
        ),
        B.add((0, k.u)()),
        B.add((0, p.f)()),
        B.add((0, m.f)()),
        R && B.add((0, c.f)()),
        B.add((0, g.f)()),
        B.add((0, u.f)(document)),
        B.add((0, s.f)((0, e.$)("[data-theme-toggle]"))),
        B.add((0, o.Z)((0, e.$)("[data-sound-toggle]"))),
        B.add((0, b.f)((0, e.$)("[data-nav]"), { compactAfter: 1 / 0 })),
        B.add((0, y.f)((0, e.$)("[data-mobile-nav]"))),
        B.add((0, d.f)((0, e.$)("[data-music-toggle]"))),
        B.add((0, l.f)((0, e.$)("[data-nav]"))),
        B.add((0, C.c)()),
        (0, C.y)(),
        B.add((0, P.f)((0, e.$)("[data-wordmark]"))),
        B.add((0, W.o)((0, e.$)("[data-clock]"))),
        B.add((0, I.f)()),
        B.add(
          (0, v.f)(
            (0, e.$)("[data-mascot-fly]"),
            null,
            (0, e.$)("[data-mascot-dock]"),
            (0, e.$)("[data-mascot-hello]"),
            Promise.resolve(),
            { arrive: L },
          ),
        ),
        B.add((0, w.f)()),
        B.add((0, A.f)(N)),
        B.add((0, j.f)(N, (0, e.$)("[data-mascot-hello]"))),
        B.add((0, S.n)(N)),
        B.add((0, h.f)(N)));
      let H = () => {
        ((0, S.p)(N, "hop"), (0, S.R)(N, a ?? (q ? "atCase" : "atProjects")));
      };
      L
        ? (0, S.m)(N, D).then(() => B.alive() && H())
        : B.later(() => {
            !document.hidden &&
              window.scrollY < 0.5 * window.innerHeight &&
              H();
          }, 900);
      let F = (0, e.$)("[data-year]");
      return (F && (F.textContent = String(new Date().getFullYear())), B.stop);
    },
  ]);
});
declare([87631], (a) => {
  a.s([
    "f",
    0,
    function () {
      let a = new AbortController(),
        { signal: e } = a,
        n = matchMedia("(prefers-reduced-motion: reduce)").matches,
        i = (a) => {
          let e = a.target?.closest("[data-sweep]");
          if (!e || e.contains(a.relatedTarget)) return;
          let n = e.getBoundingClientRect();
          e.dataset.edge = a.clientY < n.top + n.height / 2 ? "top" : "bottom";
        };
      return (
        document.addEventListener("pointerover", i, { passive: !0, signal: e }),
        document.addEventListener("pointerout", i, { passive: !0, signal: e }),
        n ||
          document.addEventListener(
            "pointermove",
            (a) => {
              if ("mouse" !== a.pointerType) return;
              let e = a.target?.closest("[data-pointer]");
              if (!e) return;
              let n = e.getBoundingClientRect();
              (e.style.setProperty(
                "--mx",
                (((a.clientX - n.left) / n.width - 0.5) * 2).toFixed(2),
              ),
                e.style.setProperty(
                  "--my",
                  (((a.clientY - n.top) / n.height - 0.5) * 2).toFixed(2),
                ));
            },
            { passive: !0, signal: e },
          ),
        () => a.abort()
      );
    },
  ]);
});
declare([64765], (a) => {
  let e = {
      en: "Your domain only (about $25 a year)",
    },
    n = {
      en: "Domain and hosting, quoted with the project",
    },
    i = [
      {
        id: "lp-static",
        name: { en: "Static landing page" },
        idr: 15e5,
        usd: 490,
        days: { en: "2–4 working days" },
        fits: {
          en: "Ads, launches, one clear offer",
        },
        includes: [
          { en: "One page, 4–6 sections" },
          {
            en: "Built for phones first, fine on desktop",
          },
          {
            en: "WhatsApp button and contact form",
          },
          { en: "Basic SEO setup" },
        ],
        renewal: e,
      },
      {
        id: "lp-cms",
        name: { en: "Landing page with CMS" },
        idr: 3e6,
        usd: 890,
        days: { en: "3–5 working days" },
        fits: {
          en: "Offers you update often",
        },
        includes: [
          { en: "Everything in the static page" },
          {
            en: "Change photos, copy, reviews and contact information in one dashboard",
          },
          {
            en: "Form messages saved to a database",
          },
        ],
        renewal: n,
      },
      {
        id: "cp-static",
        name: {
          en: "Company website, static (2–5 pages)",
        },
        idr: 3e6,
        usd: 990,
        days: { en: "About 1 week" },
        fits: {
          en: "Small firms, studios, local services",
        },
        includes: [
          {
            en: "Home, About, Services, Work, Contact",
          },
          {
            en: "On-page SEO on every page",
          },
          {
            en: "WhatsApp and Google Maps",
          },
        ],
        renewal: e,
      },
      {
        id: "cp-cms",
        name: {
          en: "Company website with CMS (2–5 pages)",
        },
        idr: 6e6,
        usd: 1690,
        days: { en: "1–2 weeks" },
        fits: {
          en: "Teams that post news or new work",
        },
        includes: [
          { en: "Everything in the static site" },
          {
            en: "Admin for articles, projects and galleries",
          },
          {
            en: "Contact form saved to a database",
          },
        ],
        renewal: n,
      },
      {
        id: "corp-static",
        name: {
          en: "Corporate website, static (6–10 pages)",
        },
        idr: 5e6,
        usd: 1490,
        days: { en: "1–2 weeks" },
        fits: {
          en: "Companies with several services or teams",
        },
        includes: [
          {
            en: "Our story, people, services, projects, questions, jobs and contact",
          },
          { en: "On-page SEO across the site" },
        ],
        renewal: e,
      },
      {
        id: "corp-cms",
        name: {
          en: "Corporate website with CMS (6–10 pages)",
        },
        idr: 1e7,
        usd: 2690,
        days: { en: "2–3 weeks" },
        fits: {
          en: "Companies publishing news and jobs",
        },
        includes: [
          { en: "Everything in the static site" },
          {
            en: "Admin for news, press, careers and team pages",
          },
        ],
        renewal: n,
      },
      {
        id: "store",
        name: { en: "Catalog or online store" },
        idr: 7e6,
        usd: 1990,
        days: { en: "2–3 weeks" },
        fits: {
          en: "Shops with many products",
        },
        includes: [
          {
            en: "Categories, variants and product details",
          },
          {
            en: "Cart with checkout over WhatsApp",
          },
          {
            en: "Admin for stock, catalog and orders",
          },
          {
            en: "Online payments available as an add-on",
          },
        ],
        renewal: n,
      },
    ],
    t = [
      {
        q: {
          en: "How much does a website cost?",
        },
        a: {
          en: "A single landing page starts at $490. A business site with 2–5 pages starts at $990, and larger sites start at $1,490. I confirm a fixed fee based on your page list and features before you pay.",
        },
      },
      {
        q: {
          en: "Are the domain and hosting included?",
        },
        a: {
          en: "No. You can use a domain you already own. Static hosting is free for this package. If you choose a CMS, I include the cost of running its server in your quote.",
        },
      },
      {
        q: {
          en: "What does it cost after launch?",
        },
        a: {
          en: "Renew the domain for a static site and the domain plus hosting for a CMS. Optional monthly support costs $25 for a static site or $50 for a CMS.",
        },
      },
      {
        q: {
          en: "Can I edit the site myself?",
        },
        a: {
          en: "Yes, if you choose a CMS. I handle updates to static sites. Three small edits are free in year one, then each request starts at $90.",
        },
      },
      {
        q: { en: "How long does it take?" },
        a: {
          en: "Allow 2–5 working days for a landing page, 1–3 weeks for a business website or 2–3 weeks for a store. I count from receipt of the deposit and content.",
        },
      },
      {
        q: {
          en: "Is the deposit refundable?",
        },
        a: {
          en: "Once I begin the build, the deposit is nonrefundable. You can review the full proposal before you commit.",
        },
      },
      {
        q: {
          en: "Will you get me to page one of Google?",
        },
        a: {
          en: "No one can guarantee a search position. I write titles and descriptions, organise the headings, create a sitemap and optimise page speed. Your content and the competition also affect visibility.",
        },
      },
      {
        q: {
          en: "Do you work with clients outside Pakistan?",
        },
        a: {
          en: "Yes. I work in English from Pakistan (UTC+5). We can meet online, review a live link and hand over the files remotely. I send quotes within 24 hours.",
        },
      },
      {
        q: {
          en: "Who owns the site when it's done?",
        },
        a: {
          en: "You own the finished work and code once you pay the balance. Unless we agree to keep it private, I may feature the site in my portfolio.",
        },
      },
    ],
    s = [
      {
        path: "/services/landing-page/",
        slug: "landing-page",
        articles: ["landing-page-price", "landing-page-speed", "website-cost"],
        meta: {
          title: {
            en: "Landing Page Design & Development from $490 | DANISH",
          },
          description: {
            en: "A fast, single-purpose landing page for your ads or launch, from $490 and ready in 2–5 working days. Fixed quote, code and accounts in your name.",
          },
        },
        crumb: { en: "Landing page" },
        eyebrow: { en: "Landing pages" },
        h1: {
          en: "Landing page design and development",
        },
        hook: {
          en: "A quick page that helps visitors message you or place an order.",
        },
        lead: {
          en: "Give your campaign, product or promotion a page of its own. Show the value of the offer and make it simple to ask a question or buy.",
        },
        chips: [
          { en: "From $490" },
          { en: "2–5 working days" },
          { en: "Three months of fixes" },
        ],
        wa: {
          en: "Hi DANISH, I need a landing page.",
        },
        answer: {
          en: "A static landing page starts at $490 and takes 2–4 working days. With an admin panel it starts at $890 and takes 3–5. Both include 4–6 sections, a phone-first layout, a contact form, basic SEO and deployment, counted from when your content arrives.",
        },
        glance: {
          tag: {
            en: "Timeline starts once content arrives",
          },
          stats: [
            {
              label: { en: "Static Build" },
              prefix: { en: "from" },
              tier: "lp-static",
              detail: {
                en: "2–4 working days · $0/mo host",
              },
            },
            {
              label: { en: "With CMS Admin" },
              prefix: { en: "from" },
              tier: "lp-cms",
              detail: {
                en: "3–5 working days · self-editable",
              },
            },
            {
              label: { en: "Page Scope" },
              value: { en: "4–6 Sections" },
              detail: {
                en: "Offer, proof, FAQ & direct CTA",
              },
            },
            {
              label: { en: "Terms & Warranty" },
              value: { en: "50% / 50%" },
              detail: {
                en: "3-month bug-fix warranty",
              },
            },
          ],
          perksLabel: { en: "Both include" },
          perks: [
            { en: "Phone-first layout" },
            { en: "Pre-filled WhatsApp" },
            { en: "Contact form" },
            { en: "Basic SEO" },
            { en: "Domain, DNS & SSL" },
            { en: "Analytics & Meta Pixel" },
          ],
        },
        cases: [
          {
            slug: "shahmeer",
            note: { en: "Interactive portfolio" },
          },
          {
            slug: "palette",
            note: { en: "Colour picker" },
          },
          {
            slug: "business",
            note: { en: "Operations dashboard" },
          },
        ],
        fit: {
          title: { en: "A good fit if you" },
          items: [
            {
              title: { en: "Plan to advertise" },
              body: {
                en: "Give each Meta or Google ad a destination that explains the offer and makes the next step clear.",
              },
            },
            {
              title: {
                en: "Are launching an offer",
              },
              body: {
                en: "Share a dedicated product page in your ads, posts and messages while keeping your main site intact.",
              },
            },
            {
              title: {
                en: "See visitors leave early",
              },
              body: {
                en: "A heavy page or a confusing layout can lose potential buyers before they reach the offer.",
              },
            },
          ],
        },
        speed: {
          title: {
            en: "A slow landing page can waste part of your ad budget",
          },
          body: [
            {
              en: "A paid click counts even if the visitor leaves while the page loads. The sooner they can see your offer, the sooner they can decide whether it fits.",
            },
            {
              en: "I build static landing pages so the host can deliver the finished page immediately. Visitors can read the offer while images further down load.",
            },
          ],
        },
        included: {
          title: { en: "What you get" },
          items: [
            {
              en: "A 4–6 section page covering the offer, benefits, proof, questions and next step",
            },
            {
              en: "A layout designed for phones first",
            },
            {
              en: "Email or WhatsApp links that open a ready-to-send message",
            },
            { en: "A contact form" },
            {
              en: "Basic SEO: title, description and page structure",
            },
            {
              en: "Domain, DNS and SSL set up until it's live",
            },
            {
              en: "Setup for Google Analytics 4, Meta Pixel and Search Console included in the fee",
            },
          ],
        },
        tiers: {
          title: { en: "Landing page packages" },
          lead: {
            en: "Go static if the content rarely changes. Pick the CMS version if you want to edit text and images yourself.",
          },
          ids: ["lp-static", "lp-cms"],
          pick: "lp-static",
        },
        timeline: {
          title: {
            en: "A typical 4-day schedule",
          },
          items: [
            {
              title: { en: "Day 1" },
              body: {
                en: "We outline the page and agree on the copy. You supply the logo, photos and offer.",
              },
            },
            {
              title: { en: "Days 2–3" },
              body: {
                en: "I build the design and share a working link for you to test on mobile.",
              },
            },
            {
              title: { en: "Day 4" },
              body: {
                en: "I make the agreed edits and publish to your domain after the final payment.",
              },
            },
          ],
        },
        faqs: [
          {
            q: { en: "Can it be done faster?" },
            a: {
              en: "I can check for an earlier slot if the content is ready. A static page typically takes 2–4 working days.",
            },
          },
          {
            q: {
              en: "Can I use my own domain?",
            },
            a: {
              en: "Yes. I can also register a new domain in your name if needed.",
            },
          },
          {
            q: {
              en: "Can I change the text myself?",
            },
            a: {
              en: "You can edit a CMS page yourself. For static pages I include three small changes in the first year.",
            },
          },
          {
            q: {
              en: "Can you add Meta Pixel or Google Analytics?",
            },
            a: {
              en: "Yes. Each package includes Google Analytics 4, Meta Pixel and Search Console setup. I configure email and WhatsApp clicks as conversions and give you access to every account. If you already advertise on Meta, send your existing pixel ID.",
            },
          },
          {
            q: {
              en: "What if I need more pages later?",
            },
            a: {
              en: "Another page using the same design starts at $90. A company site package can cost less if you plan to add several pages.",
            },
          },
          t[6],
        ],
      },
      {
        path: "/services/company-profile/",
        slug: "company-profile",
        articles: ["company-profile-price", "own-your-domain", "website-cost"],
        meta: {
          title: {
            en: "Company Website Design & Development from $990 | DANISH",
          },
          description: {
            en: "A company website that earns trust before the first call: 2–10 pages from $990, fast static build, bilingual if you need it, and every account in your name.",
          },
        },
        crumb: { en: "Company website" },
        eyebrow: { en: "Company websites" },
        h1: {
          en: "Company website design and development",
        },
        hook: {
          en: "Show people how your business works and keep control of every account.",
        },
        lead: {
          en: "Give potential clients, partners and applicants a clear view of your business. The pages load quickly on mobile and you control each account.",
        },
        chips: [
          { en: "From $990" },
          { en: "1–3 weeks" },
          { en: "Three months of fixes" },
        ],
        wa: {
          en: "Hi DANISH, I'd like a quote for a company website.",
        },
        answer: {
          en: "A 2–5 page company website starts at $990 and takes about a week. A 6–10 page corporate site starts at $1,490. With a CMS, so your team can post news and projects, from $1,690. Every package includes a responsive design, on-page SEO and deployment.",
        },
        glance: {
          tag: {
            en: "Every login & domain registered in your name",
          },
          stats: [
            {
              label: { en: "Company Website" },
              prefix: { en: "from" },
              tier: "cp-static",
              detail: {
                en: "2–5 pages · about 1 week",
              },
            },
            {
              label: { en: "Corporate Site" },
              prefix: { en: "from" },
              tier: "corp-static",
              detail: {
                en: "6–10 pages · 1–2 weeks",
              },
            },
            {
              label: { en: "With Team CMS" },
              prefix: { en: "from" },
              tier: "cp-cms",
              detail: {
                en: "Post articles, projects & galleries",
              },
            },
            {
              label: { en: "Payment Terms" },
              value: { en: "50% / 50%" },
              detail: {
                en: "2 stages: upfront & handover",
              },
            },
          ],
          perksLabel: { en: "All packages include" },
          perks: [
            { en: "Responsive design" },
            { en: "On-page SEO" },
            { en: "WhatsApp & form" },
            { en: "Full deployment" },
            { en: "100% code & logins" },
            { en: "Analytics & Meta Pixel" },
          ],
        },
        cases: [
          {
            slug: "shahmeer",
            note: { en: "Interactive portfolio" },
          },
          {
            slug: "palette",
            note: { en: "Colour picker" },
          },
          {
            slug: "business",
            note: { en: "Operations dashboard" },
          },
        ],
        fit: {
          title: {
            en: "People usually come to me because",
          },
          items: [
            {
              title: {
                en: "A first website",
              },
              body: {
                en: "When a prospect looks up the business, the only result may be an old social profile.",
              },
            },
            {
              title: {
                en: "A site nobody wants to update",
              },
              body: {
                en: "The pages load slowly, and a simple edit can break a plugin installed years ago.",
              },
            },
            {
              title: {
                en: "Lost access to the site",
              },
              body: {
                en: "A previous developer still controls the accounts. Even replacing a photo means waiting weeks for a reply.",
              },
            },
            {
              title: {
                en: "Unexpected annual costs",
              },
              body: {
                en: "A low introductory fee gave way to a much larger renewal bill in the second year.",
              },
            },
          ],
        },
        tiers: {
          title: {
            en: "Company website packages",
          },
          lead: {
            en: "Most businesses need 2–5 pages. Pick a CMS if your team posts news or new work regularly.",
          },
          ids: ["cp-static", "cp-cms", "corp-static", "corp-cms"],
          pick: "cp-static",
        },
        handover: {
          title: {
            en: "What you receive at handover",
          },
          items: [
            {
              en: "Domain ownership and the details to manage it yourself",
            },
            {
              en: "The hosting or deploy account, in your name",
            },
            { en: "The full source code" },
            {
              en: "Admin access, for CMS packages",
            },
            {
              en: "Access to your configured Google Analytics 4, Meta Pixel and Search Console accounts",
            },
            {
              en: "Rights to the work, in a written contract",
            },
          ],
        },
        note: {
          title: {
            en: "For companies and institutions",
          },
          body: {
            en: "I provide an itemised estimate, agreement and invoices. For a bilingual website, we plan the content for both languages and review each version together.",
          },
        },
        faqs: [
          {
            q: {
              en: "Can our team update the content?",
            },
            a: {
              en: "Yes. With a CMS your team can publish articles, update project pages and manage photos from a dashboard.",
            },
          },
          {
            q: {
              en: "Can the site be in two languages?",
            },
            a: {
              en: "Yes. I can build both language versions and price them according to the number of pages.",
            },
          },
          {
            q: {
              en: "Can you move content from our old site?",
            },
            a: {
              en: "Yes. Share your current URL so I can estimate the work and include it in the proposal.",
            },
          },
          {
            q: {
              en: "What happens after the 3-month warranty?",
            },
            a: {
              en: "Your site stays online under your control. You can book individual updates from $90 each or arrange ongoing monthly support.",
            },
          },
          {
            q: {
              en: "Whose name is the domain in?",
            },
            a: {
              en: "Yours, or your company's.",
            },
          },
          t[6],
        ],
      },
    ];
  ([...s],
    a.s([
      "$",
      0,
      [
        {
          name: {
            en: ".com domain, registered for you",
          },
          price: { en: "$25/year" },
        },
        {
          name: {
            en: "Domain and cloud hosting",
          },
          price: { en: "Quoted per project" },
        },
        {
          name: { en: "Extra page" },
          price: { en: "from $90 per page" },
        },
        {
          name: {
            en: "Updates after the free three",
          },
          price: {
            en: "from $90 per request",
          },
        },
        {
          name: {
            en: "Maintenance, static site",
          },
          price: { en: "$25/month" },
        },
        {
          name: { en: "Maintenance, CMS site" },
          price: { en: "$50/month" },
        },
        {
          name: {
            en: "Payment gateway integration",
          },
          price: { en: "$390" },
        },
      ],
      "X",
      0,
      {
        path: "/services/",
        slug: null,
        meta: {
          title: {
            en: "Web Design & Development Services from $490 | DANISH",
          },
          description: {
            en: "Landing pages and company websites by DANISH, a full-stack developer in Pakistan. Fixed USD quotes within a day, fast static sites, and you own the code and every account.",
          },
        },
        crumb: { en: "Services" },
        eyebrow: {
          en: "Services",
        },
        h1: {
          en: "Websites and landing pages, built by one developer",
        },
        hook: {
          en: "Choose a landing page or business website and see the price before we speak.",
        },
        lead: {
          en: "I am DANISH, a full-stack developer based in Pakistan. I build campaign pages and business websites. I handle the details with you personally, from choosing what belongs on the page to publishing it.",
        },
        chips: [
          { en: "From $490" },
          { en: "Fixed quote within a day" },
          { en: "Three months of fixes" },
        ],
        wa: {
          en: "Hi DANISH, I'd like a quote for a website.",
        },
        answer: {
          en: "In short: landing pages from $490 (2–4 working days), company websites from $990 (about a week), corporate sites from $1,490. Every package includes a phone-first design, contact buttons, basic SEO and deployment. You pay 50% up front and 50% at handover, and the domain, hosting account and code end up in your name.",
        },
        glance: {
          tag: {
            en: "Fixed written quote · Direct with developer",
          },
          stats: [
            {
              label: { en: "Landing Page" },
              prefix: { en: "from" },
              tier: "lp-static",
              detail: {
                en: "Ready in 2–4 working days",
              },
            },
            {
              label: { en: "Company Website" },
              prefix: { en: "from" },
              tier: "cp-static",
              detail: {
                en: "2–5 pages · about 1 week",
              },
            },
            {
              label: { en: "Corporate Site" },
              prefix: { en: "from" },
              tier: "corp-static",
              detail: {
                en: "6–10 pages · 1–2 weeks",
              },
            },
            {
              label: { en: "Payment Terms" },
              value: { en: "50% / 50%" },
              detail: {
                en: "2 stages: upfront & handover",
              },
            },
          ],
          perksLabel: { en: "All packages include" },
          perks: [
            { en: "Phone-first design" },
            { en: "WhatsApp & contact" },
            { en: "Basic SEO" },
            { en: "Full deployment" },
            {
              en: "Domain & code in your name",
            },
            { en: "Analytics & Meta Pixel" },
          ],
        },
        cases: [
          {
            slug: "shahmeer",
            note: { en: "Interactive portfolio" },
          },
          {
            slug: "palette",
            note: { en: "Colour picker" },
          },
          {
            slug: "business",
            note: { en: "Operations dashboard" },
          },
        ],
        tiers: {
          title: { en: "Prices" },
          lead: {
            en: "These are starting prices. Your final price is fixed in the written quote before you pay anything.",
          },
          ids: [
            "lp-static",
            "lp-cms",
            "cp-static",
            "cp-cms",
            "corp-static",
            "corp-cms",
            "store",
          ],
        },
        umkm: {
          title: {
            en: "",
          },
          body: [
            {
              en: "",
            },
            {
              en: "",
            },
          ],
        },
        faqs: t,
      },
      "L",
      0,
      s,
      "Y",
      0,
      {
        staticSite: {
          title: {
            en: "Why a static site costs almost nothing to run",
          },
          body: [
            {
              en: "I prepare each page as a set of files that a host can serve directly. You can keep those files on a free Cloudflare Pages or Vercel plan in your own account without managing a database.",
            },
            {
              en: "The annual cost for this package is the domain renewal. The static hosting plan has no separate renewal fee.",
            },
            {
              en: "To change a photo or paragraph, send it to me. Three small updates are included during the first year, then requests start at $90. A CMS is a better fit if your team expects to make frequent edits.",
            },
          ],
        },
        terms: {
          title: {
            en: "Terms that protect you",
          },
          items: [
            {
              title: { en: "Two equal payments" },
              body: {
                en: "A 50% deposit starts the project. You review the working site and approve it before the other 50% is due.",
              },
            },
            {
              title: {
                en: "Your accounts and code",
              },
              body: {
                en: "I register the domain in your name. When you pay the balance I deliver the source files and access to the domain, hosting and admin dashboard.",
              },
            },
            {
              title: {
                en: "Three months of fixes",
              },
              body: {
                en: "If an agreed feature breaks in the first three months after launch, I repair it free of charge. I quote separately for design changes and additional features.",
              },
            },
            {
              title: { en: "Three edits included" },
              body: {
                en: "During the first year, ask for three small changes to photos, copy, colours or layout at no cost. Further edits start at $90 each, agreed in advance.",
              },
            },
            {
              title: {
                en: "A detailed estimate",
              },
              body: {
                en: "Your quote lists each deliverable and fee, including two rounds of minor edits per stage. If the scope changes, we agree on the cost before I do the extra work.",
              },
            },
          ],
        },
        promises: [
          {
            figure: { en: "50/50" },
            title: { en: "Two equal payments" },
            line: {
              en: "Half to start, half once you've approved the site.",
            },
          },
          {
            figure: { en: "100%" },
            title: { en: "Yours" },
            line: {
              en: "Domain, hosting, source code and admin access.",
            },
          },
          {
            figure: { en: "3 months" },
            title: { en: "Bug warranty" },
            line: {
              en: "Something breaks after launch? I fix it for free.",
            },
          },
          {
            figure: { en: "3×" },
            title: { en: "Free small updates" },
            line: {
              en: "New text, a photo or a colour, in the first year.",
            },
          },
          {
            figure: { en: "0" },
            title: { en: "Hidden fees" },
            line: {
              en: "Your quote shows the cost of each part of the job.",
            },
          },
        ],
        process: {
          title: {
            en: "From first message to launch",
          },
          items: [
            {
              title: { en: "Tell me what you need" },
              body: {
                en: "Send a short description of your business and your goal by email or WhatsApp. The first conversation costs nothing.",
              },
            },
            {
              title: { en: "Written quote" },
              body: {
                en: "I send a written plan, schedule and fixed fee within 24 hours. You have 14 days to accept it.",
              },
            },
            {
              title: { en: "Deposit and content" },
              body: {
                en: "Work begins when I have your logo, photos and copy along with the 50% deposit.",
              },
            },
            {
              title: {
                en: "Preview on your own phone",
              },
              body: {
                en: "Open a working preview on your phone or laptop and try the site yourself.",
              },
            },
            {
              title: { en: "Revisions" },
              body: {
                en: "Each stage includes two rounds of minor edits. Send your feedback within five working days.",
              },
            },
            {
              title: {
                en: "Final payment and handover",
              },
              body: {
                en: "When you approve the site, the remaining 50% is due. I publish it and send you the account details.",
              },
            },
          ],
        },
        about: {
          title: {
            en: "Who you'd be working with",
          },
          body: [
            {
              en: "I am DANISH, a developer working from Pakistan (UTC+5). I use JavaScript for websites, Python for APIs and automation, and Flutter for mobile apps. I like starting with a real task, such as booking an appointment, and making it easy to finish on a phone.",
            },
            {
              en: "I manage each freelance project myself. Your questions and feedback go straight to the person designing and building the site.",
            },
          ],
        },
      },
      "K",
      0,
      {
        crumbs: { en: "Breadcrumb" },
        whatsapp: { en: "Chat on WhatsApp" },
        email: { en: "Email me" },
        orEmail: { en: "or email me" },
        seePrices: { en: "See prices" },
        summary: { en: "At a glance" },
        proof: { en: "Recent work" },
        proofLead: {
          en: "Live sites you can open yourself. Each case study covers the client's problem and what I built.",
        },
        readCase: { en: "Read the case study" },
        choose: { en: "Pick a service" },
        more: { en: "Details" },
        colPackage: { en: "Package" },
        colFrom: { en: "From" },
        colTime: { en: "Time" },
        colFits: { en: "Best for" },
        colIncludes: { en: "Includes" },
        colRenewal: { en: "After launch" },
        pick: { en: "Good starting point" },
        askTier: { en: "Ask about this" },
        tierWa: { en: "Package:" },
        priceNote: {
          en: "Need an integration or a tool for your team? Tell me how it should work for a free estimate.",
        },
        addons: {
          en: "Optional extras",
        },
        faq: {
          en: "Questions people ask",
        },
        related: { en: "Other services" },
        outroTitle: {
          en: "Want a quote by tomorrow?",
        },
        outroLead: {
          en: "Send your project brief. Within 24 hours I will send a free written quote with a fixed price for you to consider.",
        },
      },
      "R",
      0,
      function (a, e) {
        return "$" + a.usd.toLocaleString("en-US");
      },
      "w",
      0,
      (a) => i.find((e) => e.id === a),
      "j",
      0,
      (a, e) => `https://wa.me/${a}?text=${encodeURIComponent(e)}`,
    ]));
});
declare([59966], (a) => {
  var e = a.i(43476);
  a.s([
    "f",
    0,
    () =>
      (0, e.jsx)("svg", {
        className: "btn__icon",
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: (0, e.jsx)("path", { d: "M3 8h10M9 4l4 4-4 4" }),
      }),
  ]);
});
declare([8804], (e) => {
  var a = e.i(43476),
    t = e.i(6315),
    n = e.i(70071),
    i = e.i(38349);
  e.s([
    "f",
    0,
    function ({ project: e, lang: s, share: r, order: o = 0, as: l = "h2" }) {
      let d = e.metrics[0];
      return (0, a.jsx)("li", {
        className: `sheaf sheaf--${r}`,
        "data-reveal": !0,
        "data-scroll": !0,
        style: (0, i.f)({ "--i": o }),
        children: (0, a.jsxs)("a", {
          className: "sheaf__link",
          ...(0, t.V)(s, `/projects/${e.slug}/`),
          children: [
            (0, a.jsxs)("span", {
              className: "sheaf__stack",
              children: [
                e.gallery.slice(0, 2).map((e) =>
                  (0, a.jsx)(
                    "img",
                    {
                      className: "sheaf__sheet",
                      src: `/${(0, n.H)(e)}`,
                      alt: "",
                      width: "800",
                      height: "424",
                      loading: "lazy",
                      decoding: "async",
                    },
                    e,
                  ),
                ),
                (0, a.jsx)("img", {
                  className: "sheaf__sheet sheaf__sheet--top",
                  src: `/${(0, n.H)(e.cover)}`,
                  srcSet: (0, n.h)(`/${e.cover}`),
                  sizes:
                    1 === r
                      ? "(min-width: 760px) 900px, 92vw"
                      : `(min-width: 760px) ${Math.round(88 / r)}vw, 92vw`,
                  alt: "",
                  width: "1600",
                  height: "848",
                  loading: "lazy",
                  decoding: "async",
                }),
              ],
            }),
            (0, a.jsx)(l, {
              className: "sheaf__title",
              children: (0, t.O)(e.title, s),
            }),
            (0, a.jsxs)("span", {
              className: "sheaf__meta",
              children: [(0, t.O)(e.category, s), ", ", e.year],
            }),
            d &&
              (0, a.jsxs)("span", {
                className: "sheaf__figure",
                children: [
                  (0, a.jsx)("strong", { children: d.value }),
                  " ",
                  (0, t.O)(d.label, s),
                ],
              }),
          ],
        }),
      });
    },
  ]);
});
declare([52656], (e) => {
  var a = e.i(43476),
    t = e.i(71645),
    n = e.i(89480),
    i = e.i(6315),
    s = e.i(78191),
    r = e.i(4084),
    o = e.i(65753),
    l = e.i(37044),
    d = e.i(36500),
    c = e.i(44374),
    p = e.i(8804),
    u = e.i(88438);
  e.s(
    [
      "ProjectsView",
      0,
      function ({ lang: e }) {
        let [m, h] = (0, t.useState)("all"),
          [g, k] = (0, t.useState)(""),
          [b, y] = (0, t.useState)(e),
          f = (0, t.useMemo)(() => {
            let e = g.trim().toLowerCase();
            return s.c.filter((a) => {
              if ("all" !== m && !a.disciplines.includes(m)) return !1;
              if (e) {
                let t = a.title.en.toLowerCase().includes(e),
                  n = a.category.en.toLowerCase().includes(e),
                  i = a.summary.en.toLowerCase().includes(e),
                  r = a.client.toLowerCase().includes(e),
                  o = String(a.year).includes(e),
                  l = a.stack.some((a) => a.toLowerCase().includes(e)),
                  d = a.disciplines.some((a) =>
                    (s.a[a]?.en || "").toLowerCase().includes(e),
                  );
                if (!t && !n && !i && !r && !o && !l && !d) return !1;
              }
              return !0;
            });
          }, [m, g]),
          v = () => {
            ((0, r.$)("step", { volume: 0.5 }), h("all"), k(""));
            let e = document.querySelector("[data-projects-search]");
            e && (e.value = "");
            let a = document.querySelector("[data-search-clear]");
            a && a.classList.remove("is-visible");
          };
        ((0, t.useEffect)(() => {
          let e = () => y((0, i.l)());
          document.addEventListener("langchange", e);
          let a = (0, d.f)(),
            t = (function ({ onChange: e }) {
              let a = document.querySelector("[data-projects-search]"),
                t = document.querySelector("[data-search-clear]");
              if (!a) return () => {};
              let n = () => {
                (t?.classList.toggle("is-visible", a.value.length > 0),
                  e(a.value));
              };
              (a.addEventListener("input", n),
                a.addEventListener("keydown", (e) => {
                  "Escape" === e.key && ((a.value = ""), n());
                }),
                t?.addEventListener("click", () => {
                  ((0, r.$)("step", { volume: 0.5 }),
                    (a.value = ""),
                    a.focus(),
                    n());
                }));
              let i = (e) => {
                (("/" === e.key &&
                  !["INPUT", "TEXTAREA"].includes(
                    document.activeElement?.tagName || "",
                  )) ||
                  ((e.metaKey || e.ctrlKey) && "k" === e.key.toLowerCase())) &&
                  (e.preventDefault(), a.focus(), a.select());
              };
              window.addEventListener("keydown", i);
              let s = new URLSearchParams(location.search).get("q");
              return (
                s && ((a.value = s), n()),
                () => window.removeEventListener("keydown", i)
              );
            })({ onChange: k });
          return () => {
            (document.removeEventListener("langchange", e), t(), a());
          };
        }, []),
          (0, t.useEffect)(() => {
            let e = (0, n.$)("[data-projects-grid]") ?? document,
              a = (0, o.f)(e);
            return ((0, l.y)(e), a);
          }, [f]));
        let w = { all: s.c.length };
        Object.keys(s.a).forEach((e) => {
          w[e] = s.c.filter((a) => a.disciplines.includes(e)).length;
        });
        let j = [
            { key: "all", label: (0, i.t)("projects.all", b), count: w.all },
            ...Object.entries(s.a).map(([e, a]) => ({
              key: e,
              label: (0, i.O)(a, b),
              count: w[e] ?? 0,
            })),
          ],
          x = "all" !== m || g.trim().length > 0,
          S =
            1 === f.length
              ? (0, i.t)("projects.resultsSingle", b)
              : (0, i.t)("projects.results", b).replace(
                  "{n}",
                  String(f.length),
                ),
          A = (0, c.f)(f.length, [1, 2, 3]);
        return (0, a.jsxs)("div", {
          className: "air night-band",
          "data-night": !0,
          children: [
            (0, a.jsxs)(u.x, {
              id: "projects-title",
              children: [
                (0, a.jsx)("h1", {
                  className: "post__title",
                  id: "projects-title",
                  "data-reveal": !0,
                  "data-i18n": "projects.title",
                  children: (0, i.t)("projects.title", b),
                }),
                (0, a.jsx)("p", {
                  className: "post__lead",
                  "data-reveal": !0,
                  "data-i18n": "projects.lead",
                  children: (0, i.t)("projects.lead", b),
                }),
                (0, a.jsxs)("div", {
                  className: "finder",
                  "data-reveal": !0,
                  children: [
                    (0, a.jsxs)("div", {
                      className: "search-pill",
                      role: "search",
                      children: [
                        (0, a.jsxs)("svg", {
                          className: "projects-search-icon",
                          viewBox: "0 0 24 24",
                          width: "18",
                          height: "18",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          children: [
                            (0, a.jsx)("circle", {
                              cx: "11",
                              cy: "11",
                              r: "8",
                            }),
                            (0, a.jsx)("path", { d: "m21 21-4.35-4.35" }),
                          ],
                        }),
                        (0, a.jsx)("input", {
                          className: "projects-search-input",
                          type: "search",
                          placeholder: (0, i.t)("projects.search", b),
                          "data-projects-search": !0,
                          "data-i18n-attr": "placeholder: projects.search",
                          autoComplete: "off",
                          spellCheck: !1,
                          "aria-label": (0, i.t)("projects.search", b),
                        }),
                        (0, a.jsx)("kbd", {
                          className: "search-pill__kbd",
                          "aria-hidden": "true",
                          children: "/",
                        }),
                        (0, a.jsx)("button", {
                          className: "projects-search-clear",
                          type: "button",
                          "data-search-clear": !0,
                          "aria-label": "Clear search",
                          children: "×",
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: "cluster projects-filters",
                      role: "group",
                      "aria-label": (0, i.t)("projects.filterAria", b),
                      "data-i18n-attr": "aria-label: projects.filterAria",
                      "data-filter-chips": !0,
                      children: j.map((e) =>
                        (0, a.jsxs)(
                          "button",
                          {
                            className: "chip chip--filter",
                            type: "button",
                            "data-filter": e.key,
                            "aria-pressed": e.key === m,
                            onClick: () => {
                              ((0, r.$)("step", { volume: 0.6 }), h(e.key));
                            },
                            children: [
                              (0, a.jsx)("span", { children: e.label }),
                              (0, a.jsx)("span", {
                                className: "chip__count",
                                children: e.count,
                              }),
                            ],
                          },
                          e.key,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, a.jsxs)("p", {
                  className: "projects-meta label label--muted",
                  "data-projects-meta": !0,
                  "aria-live": "polite",
                  children: [
                    (0, a.jsx)("span", { children: S }),
                    x &&
                      (0, a.jsx)("button", {
                        className: "reset-link",
                        type: "button",
                        "data-reset-meta": !0,
                        onClick: v,
                        children: (0, i.t)("projects.clearFilters", b),
                      }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("section", {
              className: "shelf",
              "aria-labelledby": "projects-title",
              "data-tejo-move": "wiggle",
              children: [
                (0, a.jsx)(u.I, {}),
                (0, a.jsxs)("div", {
                  className: "container",
                  "data-projects-grid": !0,
                  children: [
                    0 === f.length
                      ? (0, a.jsxs)("div", {
                          className: "projects-empty",
                          children: [
                            (0, a.jsx)("div", {
                              className: "projects-empty__icon",
                              "aria-hidden": "true",
                              children: (0, a.jsxs)("svg", {
                                viewBox: "0 0 24 24",
                                width: "28",
                                height: "28",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: [
                                  (0, a.jsx)("circle", {
                                    cx: "11",
                                    cy: "11",
                                    r: "8",
                                  }),
                                  (0, a.jsx)("path", { d: "m21 21-4.35-4.35" }),
                                  (0, a.jsx)("path", { d: "m8 11 6 0" }),
                                ],
                              }),
                            }),
                            (0, a.jsx)("h3", {
                              className: "projects-empty__title",
                              children: (0, i.t)("projects.emptyTitle", b),
                            }),
                            (0, a.jsx)("p", {
                              className: "projects-empty__desc",
                              children: (0, i.t)("projects.emptyDesc", b),
                            }),
                            (0, a.jsx)("button", {
                              className: "btn btn--light",
                              type: "button",
                              "data-reset-filters": !0,
                              "data-magnetic": !0,
                              onClick: v,
                              children: (0, a.jsx)("span", {
                                children: (0, i.t)("projects.clearFilters", b),
                              }),
                            }),
                          ],
                        })
                      : (0, a.jsx)("ul", {
                          className: "shelf__list",
                          role: "list",
                          children: f.map((e, t) =>
                            (0, a.jsx)(
                              p.f,
                              {
                                project: e,
                                lang: b,
                                share: A[t],
                                order: t % 3,
                              },
                              e.slug,
                            ),
                          ),
                        }),
                    (0, a.jsxs)("p", {
                      className: "shelf__more",
                      "data-reveal": !0,
                      children: [
                        (0, a.jsx)("span", {
                          "data-i18n": "projects.moreNote",
                          children: (0, i.t)("projects.moreNote", b),
                        }),
                        " ",
                        (0, a.jsx)("a", {
                          ...(0, i.V)(b, "/contact/"),
                          "data-i18n": "projects.moreAsk",
                          children: (0, i.t)("projects.moreAsk", b),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ],
    52656,
  );
});
declare([88438], (e) => {
  var a = e.i(43476),
    t = e.i(64168);
  e.s([
    "I",
    0,
    () =>
      (0, a.jsxs)("div", {
        className: "air__clouds",
        "aria-hidden": "true",
        children: [
          (0, a.jsx)("span", {
            "data-scroll": !0,
            children: (0, a.jsx)(t.f, {
              at: "loose",
              shape: "e",
              x: -13,
              y: 50,
              w: 26,
              pace: 22,
            }),
          }),
          (0, a.jsx)("span", {
            "data-scroll": !0,
            children: (0, a.jsx)(t.f, {
              at: "loose",
              shape: "a",
              x: 86,
              y: 40,
              w: 27,
              pace: 30,
            }),
          }),
          (0, a.jsx)("span", {
            "data-scroll": !0,
            children: (0, a.jsx)(t.f, {
              at: "loose",
              shape: "c",
              x: -12,
              y: 30,
              w: 28,
              pace: 18,
            }),
          }),
          (0, a.jsx)("span", {
            "data-scroll": !0,
            children: (0, a.jsx)(t.f, {
              at: "loose",
              shape: "f",
              x: 84,
              y: 20,
              w: 26,
              pace: 26,
            }),
          }),
        ],
      }),
    "x",
    0,
    ({ id: e, className: n = "", open: i = !1, children: s }) =>
      (0, a.jsxs)("section", {
        className: `post__hero ${n}`,
        "aria-labelledby": e,
        children: [
          (0, a.jsxs)("div", {
            className: "post__sky",
            "aria-hidden": "true",
            "data-scroll": "exit",
            children: [
              (0, a.jsx)(t.f, {
                at: "loose",
                shape: "b",
                x: i ? -12 : -9,
                y: i ? 20 : 44,
                w: 27,
                pace: 10,
              }),
              (0, a.jsx)(t.f, {
                at: "loose",
                shape: "d",
                x: i ? 86 : 83,
                y: 52,
                w: 24,
                pace: 16,
              }),
            ],
          }),
          (0, a.jsx)("div", {
            className: "container post__inner",
            children: i
              ? (0, a.jsx)("div", { className: "post__open", children: s })
              : s,
          }),
        ],
      }),
  ]);
});
declare([44374], (e) => {
  e.s([
    "f",
    0,
    function (e, a) {
      let t = [];
      for (let n = 0; t.length < e; n++) {
        let i = Math.min(a[n % a.length], e - t.length);
        for (let e = 0; e < i; e++) t.push(i);
      }
      return t;
    },
  ]);
});
declare([23507], (a) => {
  var e = a.i(43476),
    t = a.i(71645),
    n = a.i(78191),
    i = a.i(6315),
    s = a.i(36500),
    r = a.i(82775),
    o = a.i(70071),
    l = a.i(44374),
    d = a.i(59966),
    p = a.i(88438);
  let c = () =>
      (0, e.jsx)("svg", {
        className: "btn__icon btn__icon--diag",
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: (0, e.jsx)("path", { d: "M4 12 12 4M5 4h7v7" }),
      }),
    u = { en: "main screen" },
    m = { en: "screen" };
  function h({ project: a, lang: t }) {
    let s = (0, i.O)(a.title, t),
      r = `/${a.cover}`,
      g = (0, l.f)(a.gallery.length, [2, 1]);
    return (0, e.jsxs)("article", {
      className: "case",
      children: [
        (0, e.jsxs)(p.x, {
          id: "case-title",
          children: [
            (0, e.jsx)(
              "h1",
              {
                className: "post__title case__title",
                id: "case-title",
                "data-float": !0,
                children: s,
              },
              `title-${t}`,
            ),
            (0, e.jsx)("p", {
              className: "post__lead",
              children: (0, i.O)(a.summary, t),
            }),
            (0, e.jsxs)("p", {
              className: "case__facts",
              children: [
                a.client,
                ", ",
                a.year,
                " · ",
                "Interface concept",
                " · ",
                a.disciplines.map((a) => (0, i.O)(n.a[a], t)).join(", "),
              ],
            }),
            a.url
              ? (0, e.jsxs)("div", {
                  className: "cluster case__ctas",
                  children: [
                    (0, e.jsxs)("a", {
                      className: "btn btn--light",
                      href: a.url,
                      target: "_blank",
                      rel: "noopener",
                      "data-magnetic": !0,
                      children: [
                        (0, i.t)("work.visit", t),
                        " ",
                        (0, e.jsx)(c, {}),
                      ],
                    }),
                    a.preview
                      ? (0, e.jsxs)("a", {
                          className: "btn btn--glass",
                          href: `/projects/${a.slug}/preview/`,
                          "data-magnetic": !0,
                          children: [
                            (0, i.t)("work.preview", t),
                            " ",
                            (0, e.jsx)(d.f, {}),
                          ],
                        })
                      : null,
                  ],
                })
              : (0, e.jsx)("p", {
                  className: "case__private",
                  children: (0, i.t)("work.private", t),
                }),
            (0, e.jsx)("img", {
              className: "case__cover",
              src: r,
              srcSet: (0, o.h)(r),
              sizes: "(min-width: 1180px) 1120px, 92vw",
              alt: `${s} — ${(0, i.O)(u, t)}`,
              width: "1600",
              height: "848",
            }),
          ],
        }),
        (0, e.jsxs)("div", {
          className: "container case__body",
          children: [
            (0, e.jsx)(p.I, {}),
            a.metrics.length > 0 &&
              (0, e.jsx)("ul", {
                className: "case__figures",
                role: "list",
                "data-reveal-group": !0,
                children: a.metrics.map((a) =>
                  (0, e.jsxs)(
                    "li",
                    {
                      "data-reveal": !0,
                      children: [
                        (0, e.jsx)("strong", { children: a.value }),
                        (0, e.jsx)("span", { children: (0, i.O)(a.label, t) }),
                      ],
                    },
                    a.value + a.label.en,
                  ),
                ),
              }),
            (0, e.jsxs)("div", {
              className: "case__story",
              children: [
                (0, e.jsxs)("section", {
                  className: "case__paper",
                  "data-reveal": !0,
                  "data-scroll": !0,
                  children: [
                    (0, e.jsx)("h2", { children: (0, i.t)("work.problem", t) }),
                    (0, e.jsx)("p", { children: (0, i.O)(a.problem, t) }),
                  ],
                }),
                (0, e.jsxs)("section", {
                  className: "case__paper",
                  "data-reveal": !0,
                  "data-scroll": !0,
                  children: [
                    (0, e.jsx)("h2", {
                      children: (0, i.t)("work.approach", t),
                    }),
                    (0, e.jsx)("p", { children: (0, i.O)(a.approach, t) }),
                  ],
                }),
              ],
            }),
            a.gallery.length > 0 &&
              (0, e.jsx)("div", {
                className: "case__gallery",
                children: a.gallery.map((a, n) =>
                  (0, e.jsx)(
                    "figure",
                    {
                      className: `case__frame case__frame--${g[n]}`,
                      "data-reveal": !0,
                      "data-scroll": !0,
                      children: (0, e.jsx)("img", {
                        src: `/${a}`,
                        srcSet: (0, o.h)(`/${a}`),
                        sizes:
                          1 === g[n]
                            ? "(min-width: 1100px) 1040px, 92vw"
                            : "(min-width: 760px) 46vw, 92vw",
                        alt: `${s} — ${(0, i.O)(m, t)} ${n + 2}`,
                        loading: "lazy",
                        decoding: "async",
                        width: "1600",
                        height: "848",
                      }),
                    },
                    a,
                  ),
                ),
              }),
            (0, e.jsxs)("section", {
              className: "case__stack",
              "data-reveal": !0,
              children: [
                (0, e.jsx)("h2", { children: (0, i.t)("work.stack", t) }),
                (0, e.jsx)("p", { children: a.stack.join(", ") }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var g = a.i(8804);
  a.s(
    [
      "CaseView",
      0,
      function ({ slug: a, lang: o, heads: l }) {
        let [d, p] = (0, t.useState)(o),
          c = n.c.find((e) => e.slug === a),
          u = n.c.indexOf(c),
          m = [1, 2, 3].map((a) => n.c[(u + a) % n.c.length]);
        return (
          (0, t.useEffect)(() => {
            (0, i.P)(l);
            let a = () => p((0, i.l)());
            document.addEventListener("langchange", a);
            let e = (0, s.f)({ float: !1 });
            return () => {
              (document.removeEventListener("langchange", a),
                e(),
                (0, i.P)(null));
            };
          }, [l]),
          (0, t.useEffect)(() => (0, r.f)(), [d]),
          (0, e.jsxs)("div", {
            className: "air night-band",
            "data-night": !0,
            children: [
              (0, e.jsx)(h, { project: c, lang: d }),
              (0, e.jsxs)("section", {
                className: "container case__more",
                "aria-labelledby": "more-title",
                children: [
                  (0, e.jsx)(
                    "h2",
                    {
                      className: "page-title",
                      id: "more-title",
                      "data-float": !0,
                      children: (0, i.t)("case.more", d),
                    },
                    `more-${d}`,
                  ),
                  (0, e.jsx)("ul", {
                    className: "shelf__list",
                    role: "list",
                    children: m.map((a, t) =>
                      (0, e.jsx)(
                        g.f,
                        { project: a, lang: d, share: 3, order: t, as: "h3" },
                        a.slug,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          })
        );
      },
    ],
    23507,
  );
});
declare([98049], (e) => {
  var a = e.i(43476),
    s = e.i(71645),
    t = e.i(6315),
    l = e.i(38349);
  let i = () =>
    (0, a.jsx)("svg", {
      className: "btn__icon",
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: (0, a.jsx)("path", { d: "M2 8h11M9 4l4 4-4 4" }),
    });
  function n({ lang: e, posts: s, title: r, id: c }) {
    let d;
    return s.length
      ? (0, a.jsxs)("nav", {
          className: "link-strip",
          "aria-labelledby": c,
          children: [
            (0, a.jsxs)("div", {
              className: "strip-head",
              children: [
                (0, a.jsx)("h2", {
                  className: "strip-head__title",
                  id: c,
                  "data-reveal": !0,
                  ...{
                    "data-split": !0,
                    "data-split-text": (d = r
                      .trim()
                      .replace(/\s+/g, " ")
                      .split(" ")).join(" "),
                    style: (0, l.f)({ "--wn": d.length }),
                    children: d.flatMap((e, s) => {
                      let t = (0, a.jsx)(
                        "span",
                        {
                          className: "w",
                          style: (0, l.f)({ "--wi": s }),
                          children: (0, a.jsx)("span", { children: e }),
                        },
                        s,
                      );
                      return s < d.length - 1 ? [t, " "] : [t];
                    }),
                  },
                }),
                (0, a.jsx)("p", {
                  className: "strip-head__side",
                  "data-reveal": !0,
                  children: (0, a.jsxs)("a", {
                    className: "strip-head__link",
                    ...(0, t.V)(e, "/blog/"),
                    children: [(0, t.t)("blog.allPosts", e), (0, a.jsx)(i, {})],
                  }),
                }),
              ],
            }),
            (0, a.jsx)("ul", {
              className: "strip-wall",
              role: "list",
              children: s.map((s) =>
                (0, a.jsx)(
                  "li",
                  {
                    className: "strip-note",
                    "data-reveal": !0,
                    "data-scroll": !0,
                    children: (0, a.jsxs)("a", {
                      className: "strip-note__link",
                      ...(0, t.V)(e, s.path),
                      children: [
                        (0, a.jsx)("span", {
                          className: "strip-note__frame",
                          children:
                            s.cover &&
                            (0, a.jsx)("img", {
                              src: s.cover.src,
                              srcSet: s.cover.srcSet,
                              sizes: "(min-width: 900px) 560px, 92vw",
                              alt: s.cover.alt,
                              loading: "lazy",
                              decoding: "async",
                            }),
                        }),
                        (0, a.jsx)("span", {
                          className: "label label--muted",
                          children: (0, t.t)("blog.minRead", e).replace(
                            "{n}",
                            String(s.minutes),
                          ),
                        }),
                        (0, a.jsx)("span", {
                          className: "strip-note__title",
                          children: (0, a.jsx)("span", { children: s.title }),
                        }),
                      ],
                    }),
                  },
                  s.path,
                ),
              ),
            }),
          ],
        })
      : null;
  }
  var r = e.i(43559),
    c = e.i(78191),
    d = e.i(70071),
    o = e.i(59966),
    h = e.i(64168),
    x = e.i(64765),
    m = e.i(31119);
  let p = [
    { x: -46, y: 2, tilt: -5, pace: 3 },
    { x: 24, y: 0, tilt: 4, pace: 5 },
    { x: -43, y: 23, tilt: 4, pace: 7 },
    { x: 22, y: 22, tilt: -4, pace: 4 },
    { x: -11, y: 36, tilt: -2, pace: 9 },
  ];
  function j({ lang: e }) {
    let i = (0, s.useRef)(null);
    return (
      (0, s.useEffect)(() => {
        let e = i.current;
        if (
          !e ||
          matchMedia("(prefers-reduced-motion: reduce)").matches ||
          e.getBoundingClientRect().top < window.innerHeight
        )
          return;
        e.classList.add("is-tucked");
        let a = new IntersectionObserver(
          ([s]) => {
            s.isIntersecting &&
              (e.classList.remove("is-tucked"), a.disconnect());
          },
          { rootMargin: "0px 0px -14% 0px" },
        );
        return (a.observe(e), () => a.disconnect());
      }, []),
      (0, a.jsxs)("section", {
        className: "promise night-band",
        "data-night": !0,
        "data-pointer": !0,
        "aria-labelledby": "svc-terms",
        children: [
          (0, a.jsx)(m.S, { at: "top" }),
          (0, a.jsx)(
            "h2",
            {
              className: "page-title promise__title",
              id: "svc-terms",
              "data-float": !0,
              children: (0, t.O)(x.Y.terms.title, e),
            },
            `terms-${e}`,
          ),
          (0, a.jsxs)("div", {
            ref: i,
            className: "promise__stage",
            "data-scroll": !0,
            children: [
              (0, a.jsxs)("div", {
                className: "promise__sky",
                "aria-hidden": "true",
                children: [
                  (0, a.jsx)(h.f, {
                    at: "loose",
                    shape: "b",
                    x: -7,
                    y: 46,
                    w: 24,
                    pace: 4,
                  }),
                  (0, a.jsx)(h.f, {
                    at: "loose",
                    shape: "e",
                    x: 82,
                    y: 52,
                    w: 24,
                    pace: 6,
                  }),
                ],
              }),
              (0, a.jsx)("img", {
                className: "promise__me",
                src: "/assets/img/danish-cut-1100.webp",
                srcSet:
                  "/assets/img/danish-cut-640.webp 640w, /assets/img/danish-cut-1100.webp 1100w",
                sizes: "(min-width: 1100px) 42vw, 100vw",
                alt: (0, t.t)("about.photoAlt", e),
                width: "1980",
                height: "2208",
                loading: "lazy",
                decoding: "async",
              }),
              (0, a.jsx)("ul", {
                className: "promise__cards",
                role: "list",
                children: x.Y.promises.map((s, i) => {
                  let { x: n, y: r, tilt: c, pace: d } = p[i];
                  return (0, a.jsx)(
                    "li",
                    {
                      className: "promise__card",
                      style: (0, l.f)({
                        "--i": i,
                        "--x": n,
                        "--y": r,
                        "--tilt": `${c}deg`,
                        "--pace": d,
                      }),
                      children: (0, a.jsxs)("div", {
                        className: "promise__paper",
                        children: [
                          (0, a.jsx)("p", {
                            className: "promise__figure",
                            children: (0, t.O)(s.figure, e),
                          }),
                          (0, a.jsx)("h3", {
                            className: "promise__name",
                            children: (0, t.O)(s.title, e),
                          }),
                          (0, a.jsx)("p", {
                            className: "promise__line",
                            children: (0, t.O)(s.line, e),
                          }),
                        ],
                      }),
                    },
                    s.title.en,
                  );
                }),
              }),
            ],
          }),
          (0, a.jsx)(m.S, { at: "bottom" }),
        ],
      })
    );
  }
  var Q = e.i(92466);
  function u({ items: e }) {
    let t = (0, s.useRef)(null);
    return (
      (0, s.useEffect)(
        () =>
          t.current
            ? (function (e) {
                let [a, s] = e.querySelectorAll("path[data-route]"),
                  t = e.querySelector(".route__plane"),
                  l = [...e.querySelectorAll(".route__step")],
                  i = matchMedia("(prefers-reduced-motion: reduce)").matches,
                  n = 0,
                  r = [],
                  c = 0,
                  d = !1,
                  o = () => {
                    let { top: o, height: h } = e.getBoundingClientRect(),
                      x = window.innerHeight;
                    if (o > 1.2 * x || o + h < -200) return;
                    let m = i
                        ? 1
                        : Math.min(1, Math.max(0, (0.62 * x - o) / (0.86 * h))),
                      p = n * m;
                    Math.abs(p - c) > 1 && ((d = p < c), (c = p));
                    let j = a.getPointAtLength(Math.max(0, p - 2)),
                      Q = a.getPointAtLength(Math.min(n, Math.max(p, 2)));
                    return () => {
                      s.style.strokeDashoffset = `${n - p}`;
                      let e = Math.atan2(Q.y - j.y, Q.x - j.x);
                      ((t.style.transform = `translate(${Q.x.toFixed(1)}px, ${Q.y.toFixed(1)}px) rotate(${e.toFixed(3)}rad)`),
                        t.classList.toggle("is-back", d),
                        t.classList.toggle("is-left", 0 > Math.cos(e) !== d),
                        l.forEach((e, a) =>
                          e.classList.toggle("is-reached", p >= r[a] - 24),
                        ));
                    };
                  },
                  h = new ResizeObserver(() => {
                    ((() => {
                      let t = e.getBoundingClientRect(),
                        i = l.map((e) => {
                          let a = e
                            .querySelector(".route__no")
                            .getBoundingClientRect();
                          return {
                            x: a.left - t.left + a.width / 2,
                            y: a.top - t.top + a.height / 2,
                            r: a.width / 2,
                            top: e.getBoundingClientRect().top - t.top,
                          };
                        }),
                        c = `M${i[0].x} ${i[0].y}`;
                      r = [0];
                      for (let e = 1; e < i.length; e++) {
                        let s = i[e - 1],
                          l = i[e];
                        if (l.x - s.x > 40) {
                          let e = (l.x - s.x) * 0.5;
                          c += `C${s.x + e} ${s.y - 34} ${l.x - e} ${l.y + 34} ${l.x} ${l.y}`;
                        } else if (s.x - l.x > 40) {
                          let e = l.top - 48,
                            a = Math.min(70, t.left - 24),
                            i = t.width + a,
                            n = l.x - s.r - a,
                            r = Math.min(110, (e - s.y) / 2),
                            d = (i + n) / 2;
                          c += `C${s.x + r} ${s.y - 24} ${i - 1.6 * r} ${s.y} ${i - r} ${s.y}Q${i} ${s.y} ${i} ${s.y + r}V${e - r}Q${i} ${e} ${i - r} ${e}C${d + 160} ${e} ${d + 120} ${e + 14} ${d} ${e + 6}S${n + 160} ${e - 10} ${n + 50} ${e - 6}C${n - 14} ${e - 2} ${n - 14} ${l.y} ${l.x} ${l.y}`;
                        } else {
                          let e = l.y - s.y;
                          c += `C${s.x - 26} ${s.y + 0.35 * e} ${l.x + 26} ${l.y - 0.35 * e} ${l.x} ${l.y}`;
                        }
                        (a.setAttribute("d", c), r.push(a.getTotalLength()));
                      }
                      ((n = r[r.length - 1]),
                        s.setAttribute("d", c),
                        (s.style.strokeDasharray = `${n}`));
                    })(),
                      (c = 0),
                      o()?.());
                  });
                h.observe(e);
                let x = (0, Q.V)(o);
                return () => {
                  (x(), h.disconnect());
                };
              })(t.current)
            : void 0,
        [e.length],
      ),
      (0, a.jsxs)("div", {
        ref: t,
        className: "route",
        children: [
          (0, a.jsxs)("svg", {
            className: "route__map",
            "aria-hidden": "true",
            children: [
              (0, a.jsx)("path", {
                "data-route": !0,
                className: "route__line",
              }),
              (0, a.jsx)("path", {
                "data-route": !0,
                className: "route__flown",
              }),
            ],
          }),
          (0, a.jsx)("ol", {
            className: "route__steps",
            role: "list",
            children: e.map((e, s) =>
              (0, a.jsxs)(
                "li",
                {
                  className: "route__step",
                  children: [
                    (0, a.jsx)("span", {
                      className: "route__no",
                      "aria-hidden": "true",
                      children: s + 1,
                    }),
                    (0, a.jsx)("h3", {
                      className: "route__title",
                      children: e.title,
                    }),
                    (0, a.jsx)("p", {
                      className: "route__body",
                      children: e.body,
                    }),
                  ],
                },
                e.title,
              ),
            ),
          }),
          (0, a.jsx)("span", {
            className: "route__plane",
            "aria-hidden": "true",
            children: (0, a.jsxs)("svg", {
              viewBox: "0 0 48 32",
              children: [
                (0, a.jsx)("path", {
                  className: "guide__wing guide__wing--lo",
                  d: "M46 16 3 28 13 16Z",
                }),
                (0, a.jsx)("path", {
                  className: "guide__wing guide__wing--hi",
                  d: "M46 16 3 4 13 16Z",
                }),
              ],
            }),
          }),
        ],
      })
    );
  }
  function _({ lang: e }) {
    let s = (a) => (0, t.O)(a, e);
    return (0, a.jsxs)("section", {
      className: "offers night-band",
      "data-night": !0,
      "aria-label": s(x.K.choose),
      children: [
        x.L.map((i, n) => {
          let r = (0, x.w)(i.tiers.ids[0]),
            m = i.cases
              .flatMap((e) => c.c.find((a) => a.slug === e.slug) ?? [])
              .slice(0, 2);
          return (0, a.jsxs)(
            "div",
            {
              className: "offer",
              "data-scroll": !0,
              "data-pointer": !0,
              children: [
                (0, a.jsxs)("div", {
                  className: "offer__sky",
                  "aria-hidden": "true",
                  children: [
                    (0, a.jsx)(h.f, {
                      at: "loose",
                      shape: n % 2 ? "b" : "e",
                      x: n % 2 ? 70 : -14,
                      y: -6,
                      w: 34,
                      pace: 16,
                    }),
                    (0, a.jsx)(h.f, {
                      at: "loose",
                      shape: n % 2 ? "c" : "d",
                      x: n % 2 ? -12 : 88,
                      y: 80,
                      w: n % 2 ? 24 : 18,
                      pace: 7,
                    }),
                    (0, a.jsx)(h.f, {
                      at: "loose",
                      shape: "f",
                      x: n % 2 ? 40 : 44,
                      y: 84,
                      w: 13,
                      pace: 3,
                    }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "container offer__inner",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "offer__text",
                      "data-reveal": !0,
                      children: [
                        (0, a.jsx)("h2", {
                          className: "offer__title",
                          children: s(i.crumb),
                        }),
                        (0, a.jsx)("p", {
                          className: "offer__hook",
                          children: s(i.hook),
                        }),
                        (0, a.jsxs)("dl", {
                          className: "offer__facts",
                          children: [
                            (0, a.jsxs)("div", {
                              children: [
                                (0, a.jsx)("dt", { children: s(x.K.colFrom) }),
                                (0, a.jsx)("dd", { children: (0, x.R)(r, e) }),
                              ],
                            }),
                            (0, a.jsxs)("div", {
                              children: [
                                (0, a.jsx)("dt", { children: s(x.K.colTime) }),
                                (0, a.jsx)("dd", { children: s(r.days) }),
                              ],
                            }),
                          ],
                        }),
                        (0, a.jsxs)("a", {
                          className: "btn btn--light",
                          ...(0, t.V)(e, i.path),
                          children: [s(x.K.more), " ", (0, a.jsx)(o.f, {})],
                        }),
                      ],
                    }),
                    (0, a.jsx)("ul", {
                      className: "offer__work",
                      role: "list",
                      children: m.map((i, n) =>
                        (0, a.jsx)(
                          "li",
                          {
                            style: (0, l.f)({ "--k": n }),
                            children: (0, a.jsxs)("a", {
                              className: "offer__shot",
                              ...(0, t.V)(e, `/projects/${i.slug}/`),
                              children: [
                                (0, a.jsx)("img", {
                                  src: (0, d.H)(`/${i.cover}`),
                                  srcSet: (0, d.h)(`/${i.cover}`),
                                  sizes: "(min-width: 900px) 46vw, 80vw",
                                  alt: `${s(i.title)}: ${s(i.category)}`,
                                  width: "1600",
                                  height: "848",
                                  loading: "lazy",
                                  decoding: "async",
                                }),
                                (0, a.jsx)("span", { children: s(i.title) }),
                              ],
                            }),
                          },
                          i.slug,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            },
            i.path,
          );
        }),
        (0, a.jsx)(m.S, { at: "bottom" }),
      ],
    });
  }
  let g = { en: "Add what you need" },
    v = { en: "With:" },
    f = { en: "What do you need?" },
    y = {
      en: "Who changes the content later?",
    },
    b = { en: "I send you the changes" },
    w = { en: "Cheapest to run" },
    N = { en: "I edit it myself" },
    k = { en: "With an admin panel" },
    $ = { en: "Idea" },
    M = { en: "Live" };
  function L({ value: e }) {
    let s = [...e];
    return (0, a.jsxs)("span", {
      className: "reel",
      children: [
        (0, a.jsx)("span", { className: "sr-only", children: e }),
        (0, a.jsx)("span", {
          "aria-hidden": "true",
          className: "reel__face",
          children: s.map((e, t) => {
            let i = s.length - t;
            return /\d/.test(e)
              ? (0, a.jsx)(
                  "span",
                  {
                    className: "reel__slot",
                    children: (0, a.jsx)("span", {
                      className: "reel__strip",
                      style: (0, l.f)({ "--d": e }),
                      children: "0123456789"
                        .split("")
                        .map((e) => (0, a.jsx)("i", { children: e }, e)),
                    }),
                  },
                  i,
                )
              : (0, a.jsx)(
                  "span",
                  { children: " " === e ? " " : e },
                  `${i}${e}`,
                );
          }),
        }),
      ],
    });
  }
  let C = {
      lp: {
        name: { en: "Landing page" },
        note: { en: "One page, one goal" },
      },
      cp: {
        name: { en: "Company website" },
        note: { en: "2–5 pages" },
      },
      corp: {
        name: { en: "Corporate website" },
        note: { en: "6–10 pages" },
      },
      store: {
        name: { en: "Online store" },
        note: { en: "Many products" },
      },
    },
    V = (e) => e.split("-")[0],
    H = (e) => e.endsWith("-static");
  function S({ page: e, lang: l }) {
    let i = (e) => (0, t.O)(e, l),
      { ids: n } = e.tiers,
      c = [...new Set(n.map(V))],
      [d, o] = (0, s.useState)(e.tiers.pick ?? n[0]),
      [m, p] = (0, s.useState)([]),
      j = V(d),
      Q = n.filter((e) => V(e) === j),
      u = (0, x.w)(d),
      _ =
        `${i(e.wa)} ${i(x.K.tierWa)} ${i(u.name)}.` +
        (m.length
          ? ` ${i(v)} ${m.map((e) => i(x.$[e].name)).join(", ")}.`
          : ""),
      B = (e, a) =>
        n.find((s) => V(s) === e && H(s) === a) ?? n.find((a) => V(a) === e),
      Z = (e, s, t, l, i, n = !1) =>
        (0, a.jsxs)(
          "label",
          {
            className: "ask__option",
            children: [
              (0, a.jsx)("input", {
                type: "radio",
                name: e,
                checked: s,
                onChange: t,
                disabled: n,
              }),
              (0, a.jsx)("strong", { children: l }),
              (0, a.jsx)("span", { children: i }),
            ],
          },
          l,
        );
    return (0, a.jsxs)("div", {
      className: "picker",
      children: [
        (0, a.jsxs)("div", {
          className: "picker__asks",
          children: [
            c.length > 1 &&
              (0, a.jsxs)("fieldset", {
                className: "ask",
                children: [
                  (0, a.jsx)("legend", { children: i(f) }),
                  (0, a.jsx)("div", {
                    className: "ask__options",
                    children: c.map((e) =>
                      Z(
                        "kind",
                        e === j,
                        () => o(B(e, H(d))),
                        i(C[e].name),
                        i(C[e].note),
                      ),
                    ),
                  }),
                ],
              }),
            (0, a.jsxs)("fieldset", {
              className: "ask",
              children: [
                (0, a.jsx)("legend", { children: i(y) }),
                (0, a.jsxs)("div", {
                  className: "ask__options",
                  children: [
                    Z("edit", H(d), () => o(B(j, !0)), i(b), i(w), !Q.some(H)),
                    Z("edit", !H(d), () => o(B(j, !1)), i(N), i(k)),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("fieldset", {
              className: "ask",
              children: [
                (0, a.jsx)("legend", { children: i(g) }),
                (0, a.jsx)("div", {
                  className: "ask__extras",
                  children: x.$.map((e, s) =>
                    (0, a.jsxs)(
                      "label",
                      {
                        className: "ask__extra",
                        children: [
                          (0, a.jsx)("input", {
                            type: "checkbox",
                            checked: m.includes(s),
                            onChange: () =>
                              p(
                                m.includes(s)
                                  ? m.filter((e) => e !== s)
                                  : [...m, s],
                              ),
                          }),
                          (0, a.jsx)("span", { children: i(e.name) }),
                          (0, a.jsx)("strong", { children: i(e.price) }),
                        ],
                      },
                      e.name.en,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        (0, a.jsxs)("div", {
          className: "pass",
          children: [
            (0, a.jsxs)("div", {
              className: "pass__sky",
              "aria-hidden": "true",
              children: [
                (0, a.jsx)(h.f, {
                  at: "loose",
                  shape: "e",
                  x: -6,
                  y: -8,
                  w: 22,
                }),
                (0, a.jsx)(h.f, {
                  at: "loose",
                  shape: "b",
                  x: 20,
                  y: -16,
                  w: 24,
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "pass__route",
              "aria-hidden": "true",
              children: [
                (0, a.jsx)("b", { children: i($) }),
                (0, a.jsx)("i", {
                  children: (0, a.jsxs)("svg", {
                    viewBox: "0 0 48 32",
                    children: [
                      (0, a.jsx)("path", {
                        className: "guide__wing guide__wing--lo",
                        d: "M46 16 3 28 13 16Z",
                      }),
                      (0, a.jsx)("path", {
                        className: "guide__wing guide__wing--hi",
                        d: "M46 16 3 4 13 16Z",
                      }),
                    ],
                  }),
                }),
                (0, a.jsx)("b", { children: i(M) }),
              ],
            }),
            (0, a.jsxs)("p", {
              className: "pass__price",
              children: [
                (0, a.jsx)("small", { children: i(x.K.colFrom) }),
                (0, a.jsx)(L, { value: (0, x.R)(u, l) }),
              ],
            }),
            (0, a.jsx)("div", {
              className: "pass__details",
              children: n.map((e) => {
                let s = (0, x.w)(e);
                return (0, a.jsxs)(
                  "div",
                  {
                    className: e === d ? "pass__detail is-on" : "pass__detail",
                    "aria-hidden": e !== d,
                    children: [
                      (0, a.jsx)("h3", { children: i(s.name) }),
                      (0, a.jsx)("ul", {
                        role: "list",
                        children: s.includes.map((e) =>
                          (0, a.jsx)("li", { children: i(e) }, e.en),
                        ),
                      }),
                      (0, a.jsxs)("dl", {
                        children: [
                          (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("dt", { children: i(x.K.colTime) }),
                              (0, a.jsx)("dd", { children: i(s.days) }),
                            ],
                          }),
                          (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("dt", { children: i(x.K.colRenewal) }),
                              (0, a.jsx)("dd", { children: i(s.renewal) }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  e,
                );
              }),
            }),
            (0, a.jsx)("div", {
              className: "pass__stub",
              children: (0, a.jsxs)("a", {
                className: "btn btn--light",
                href: (0, x.j)(r.M.phone, _),
                target: "_blank",
                rel: "noopener",
                children: [i(x.K.askTier), m.length > 0 && ` + ${m.length}`],
              }),
            }),
          ],
        }),
        (0, a.jsx)("p", {
          className: "picker__note",
          children: i(x.K.priceNote),
        }),
      ],
    });
  }
  let B = {
    "down-left": {
      line: "M58 4 C 60 22, 48 38, 14 44",
      head: "M24 36 L 13 44 L 25 50",
    },
    "down-right": {
      line: "M6 4 C 4 22, 16 38, 50 44",
      head: "M40 36 L 51 44 L 39 50",
    },
    down: {
      line: "M30 2 C 22 16, 38 28, 30 48",
      head: "M22 40 L 30 49 L 37 39",
    },
    left: { line: "M60 18 C 44 6, 24 30, 6 22", head: "M16 14 L 5 22 L 17 29" },
    right: {
      line: "M4 22 C 20 6, 40 30, 58 18",
      head: "M48 11 L 59 18 L 48 27",
    },
    up: { line: "M30 50 C 38 36, 22 22, 30 4", head: "M22 13 L 30 3 L 38 12" },
  };
  function Z({ k: e, lang: s, arrow: l = "down-left", className: i = "" }) {
    let { line: n, head: r } = B[l];
    return (0, a.jsxs)("p", {
      className: `note note--${l} ${i}`.trim(),
      "data-reveal": !0,
      children: [
        (0, a.jsx)("span", {
          className: "note__text",
          "data-i18n": e,
          children: (0, t.t)(e, s),
        }),
        (0, a.jsxs)("svg", {
          className: "note__arrow",
          viewBox: "0 0 64 54",
          "aria-hidden": "true",
          focusable: "false",
          children: [
            (0, a.jsx)("path", { d: n, pathLength: 1 }),
            (0, a.jsx)("path", { d: r, pathLength: 1 }),
          ],
        }),
      ],
    });
  }
  var K = e.i(89480),
    A = e.i(74183),
    R = e.i(27751),
    W = e.i(4084),
    q = e.i(78532),
    E = e.i(8349),
    F = e.i(14759),
    T = e.i(97544),
    I = e.i(27094),
    P = e.i(87631),
    Y = e.i(82775),
    z = e.i(49019),
    D = e.i(66624),
    X = e.i(2525),
    U = e.i(28641),
    G = e.i(7040),
    J = e.i(73896),
    ee = e.i(7246),
    ea = e.i(85180),
    es = e.i(89958),
    et = e.i(65753),
    el = e.i(28434),
    ei = e.i(37044),
    en = e.i(52935),
    er = e.i(7639),
    ec = e.i(61212),
    ed = e.i(54962),
    eo = e.i(51079);
  let eh = null,
    ex = null,
    em = null;
  function ep() {
    (ex?.(), (ex = null), eh?.(), (eh = null), em?.(), (em = null));
  }
  let ej = {
      attrs: {
        className: "wm",
        viewBox: "0 -57 5970 937",
        "data-at": "2290,437,5970,937",
        fill: "currentColor",
      },
      inner:
        '<g class="wm__mark" aria-hidden="true"><circle class="mk-ring" cx="373" cy="357" r="271" fill="none" stroke="currentColor" stroke-width="203" pathLength="1"/><circle class="mk-eye" cx="298" cy="339" r="61" fill="currentColor"/><circle class="mk-eye" cx="455" cy="339" r="61" fill="currentColor"/><rect class="mk-stem" x="542" y="268" width="203" height="462" rx="101" fill="currentColor"/><circle class="mk-packet" cx="644" cy="85" r="126" fill="var(--accent)"/></g>\n        <g class="wm__letters" aria-hidden="true"><path class="wm__letter" d="M927 730V50.2Q927 44 932.3 39.4Q937.7 34.8 947 34.8H1257.5Q1421.4 34.8 1528 77Q1634.6 119.2 1685.3 198.5Q1735.9 276.8 1735.9 383.9Q1735.9 464.3 1710.6 524Q1686.6 584.8 1642.6 627Q1600 669.2 1544 696Q1488 721.8 1425.4 734.1Q1362.8 745.5 1298.8 745.5H947Q937.7 745.5 932.3 740.8Q927 736.2 927 730ZM1156.2 185.1V595.1H1293.5Q1362.8 595.1 1408.1 572.4Q1452.1 549.8 1474.7 505.5Q1498.7 459.1 1498.7 392.2Q1498.7 336.5 1484 296.4Q1469.4 258.3 1441.4 233.5Q1413.4 209.9 1369.4 197.5Q1325.5 185.1 1264.2 185.1Z" style="--i:1;--from:inset(0% 0% 100% 0%)"/><path class="wm__letter wm__letter--at" d="M1829.2 724.9 2130.4 45Q2133.1 40.9 2138.4 37.8Q2143.7 34.8 2150.4 34.8H2427.6Q2434.3 34.8 2439.6 37.8Q2444.9 40.9 2447.6 45L2748.8 724.9Q2751.4 731 2747.4 736.7Q2743.4 742.4 2735.4 744.4Q2732.8 745.5 2730.1 745.5H2523.5Q2516.9 745.5 2511.5 742.4Q2506.2 739.3 2503.6 734.1L2455.6 610.5H2123.8L2074.4 734.1Q2071.8 739.3 2066.4 742.4Q2061.1 745.5 2054.5 745.5H1847.9Q1839.9 745.5 1833.9 740.8Q1827.9 736.2 1827.9 730Q1827.9 727.9 1829.2 724.9ZM2175.7 479.7H2403.6L2289 193.4Z" style="--i:2;--from:inset(100% 0% 0% 0%)"/><path class="wm__letter" d="M2843.4 730V50.2Q2843.4 44 2848.8 39.4Q2854.1 34.8 2863.4 34.8H3110Q3120.6 34.8 3125.9 42L3505.7 497.2L3493.7 50.2Q3493.7 44 3499.7 39.4Q3505.7 34.8 3513.7 34.8Q3513.7 34.8 3513.7 34.8H3697.6Q3707 34.8 3712.3 39.4Q3717.6 44 3717.6 50.2V730Q3717.6 736.2 3712.3 740.8Q3707 745.5 3697.6 745.5H3475.1Q3464.4 745.5 3457.8 738.2L3056.6 260.3L3067.3 730Q3067.3 736.2 3062 740.8Q3056.6 745.5 3047.3 745.5Q3047.3 745.5 3047.3 745.5H2863.4Q2854.1 745.5 2848.8 740.8Q2843.4 736.2 2843.4 730Z" style="--i:3;--from:inset(0% 100% 0% 0%)"/><path class="wm__letter" d="M3809.6 730V50.2Q3809.6 44 3815 39.4Q3820.3 34.8 3829.6 34.8H4021.5Q4029.5 34.8 4035.5 39.4Q4041.5 44 4041.5 50.2V730Q4041.5 736.2 4035.5 740.8Q4029.5 745.5 4021.5 745.5H3829.6Q3820.3 745.5 3815 740.8Q3809.6 736.2 3809.6 730Z" style="--i:4;--from:inset(0% 0% 0% 100%)"/><path class="wm__letter" d="M4533.3 759.9Q4445.3 759.9 4374.7 746.5Q4301.4 733.1 4249.4 705.3Q4197.5 676.4 4168.2 634.2Q4138.8 592 4134.8 536.4Q4133.5 531.2 4137.5 526.6Q4141.5 521.9 4148.2 520.9L4314.7 479.7Q4322.7 477.6 4330.1 480.2Q4337.4 482.8 4340.1 489Q4340.1 491 4340.1 494.1Q4341.4 535.3 4366.7 562.1Q4390.7 588.9 4436 602.3Q4482.7 616.7 4542.6 616.7Q4601.3 616.7 4639.9 605.4Q4675.9 595.1 4694.5 578.6Q4710.5 564.2 4710.5 546.7Q4710.5 527.1 4690.6 514.7Q4666.6 500.3 4625.3 490Q4579.9 478.7 4521.3 468.4Q4454.7 457.1 4390.7 442.6Q4325.4 428.2 4272.1 404.5Q4217.5 379.8 4184.1 340.7Q4150.8 300.5 4150.8 240.8Q4150.8 173.8 4194.8 124.4Q4238.8 74.9 4322.7 48.1Q4404 20.3 4520 20.3Q4634.6 20.3 4717.2 47.1Q4802.5 73.9 4849.1 123.3Q4897.1 172.8 4901.1 238.7Q4901.1 244.9 4897.1 249Q4893.1 253.1 4886.4 255.2L4715.9 292.2Q4707.9 293.3 4700.5 290.2Q4693.2 287.1 4691.9 280.9Q4690.6 278.9 4690.6 276.8Q4690.6 249 4678.6 227.4Q4666.6 206.8 4646.6 193.4Q4623.9 178.9 4593.3 171.7Q4560 164.5 4518.6 164.5Q4469.3 164.5 4434.7 173.8Q4401.4 183.1 4384 197.5Q4369.4 210.9 4369.4 228.4Q4369.4 250 4392 263.4Q4418.7 279.9 4466.7 290.2Q4516 301.5 4575.9 312.8Q4633.2 322.1 4693.2 335.5Q4755.8 349.9 4807.8 372.6Q4863.8 396.3 4897.1 437.5Q4931.8 478.7 4931.8 540.5Q4931.8 606.4 4886.4 656.9Q4839.8 706.3 4750.5 733.1Q4662.6 759.9 4533.3 759.9Z" style="--i:5;--from:inset(0% 0% 100% 0%)"/><path class="wm__letter" d="M5600.8 730V461.2H5253V730Q5253 736.2 5247 740.8Q5241 745.5 5233 745.5H5043.7Q5034.4 745.5 5029.1 740.8Q5023.8 736.2 5023.8 730V50.2Q5023.8 44 5029.1 39.4Q5034.4 34.8 5043.7 34.8H5233Q5241 34.8 5247 39.4Q5253 44 5253 50.2V310.8H5600.8V50.2Q5600.8 44 5606.1 39.4Q5611.4 34.8 5620.8 34.8H5810Q5818 34.8 5824 39.4Q5830 44 5830 50.2V730Q5830 736.2 5824 740.8Q5818 745.5 5810 745.5H5620.8Q5611.4 745.5 5606.1 740.8Q5600.8 736.2 5600.8 730Z" style="--i:6;--from:inset(100% 0% 0% 0%)"/></g><g transform="translate(2290 380) scale(1.22) translate(-3261 -460)"><path class="wm__at" d="M3260.3 773.7Q3179.5 773.7 3116.6 754.3Q3052.9 734 3008.7 694.4Q2964.6 653.9 2941.4 594.8Q2918.1 536.4 2918.1 460Q2918.1 384.4 2941.4 326Q2964.6 266.8 3008.7 227.1Q3052.9 186.7 3116.6 166.5Q3179.5 146.3 3260.3 146.3Q3339.7 146.3 3403.3 166.5Q3467 186.7 3511.9 227.1Q3556.1 266.8 3580 326Q3603.2 384.4 3603.2 460Q3603.2 536.4 3580 594.8Q3556.1 653.9 3511.9 694.4Q3467 734 3403.3 754.3Q3339.7 773.7 3260.3 773.7ZM3260.3 665.2Q3338.2 665.2 3389.1 642.7Q3439.3 621 3464.7 576.1Q3490.2 531.1 3490.2 460Q3490.2 389.6 3464.7 343.9Q3439.3 299.8 3389.1 277.3Q3337.4 254.8 3260.3 254.8Q3181.7 254.8 3130.8 277.3Q3080.6 299.8 3055.9 343.9Q3031.2 388.9 3031.2 460Q3031.2 531.1 3055.9 576.8Q3080.6 621 3130.8 642.7Q3181.7 665.2 3260.3 665.2ZM3203.4 616.5Q3179.5 616.5 3155.5 608.3Q3130.8 600 3113.6 580.5Q3096.4 560.3 3096.4 528.1Q3096.4 497.4 3110.6 478Q3124.8 460 3146.5 448.8Q3166.7 439 3191.4 433.8Q3214.7 428.6 3235.6 425.6Q3264.8 421.8 3279.8 417.3Q3292.5 414.3 3297 410.6Q3299.3 408.3 3299.3 403.8Q3299.3 397.9 3296.3 393.4Q3293.3 388.9 3286.5 385.9Q3278.3 382.1 3263.3 382.1Q3252.1 382.1 3240.9 385.1Q3230.4 388.1 3222.9 395.6Q3215.4 403.1 3212.4 419.6Q3211.7 424.1 3207.9 426.7Q3204.2 429.3 3199.7 428.6Q3198.9 428.6 3198.2 428.6L3115.8 406.1Q3111.3 405.3 3109.1 401.6Q3106.8 397.9 3107.6 393.4Q3112.1 365.7 3127 345.4Q3142 325.2 3164.5 312.5Q3186.2 299.8 3213.2 293.8Q3239.4 287.8 3267.8 287.8Q3308.2 287.8 3335.9 298.3Q3364.4 309.5 3381.6 330.5Q3398.8 350.7 3407.1 376.9Q3414.6 403.1 3414.6 433V495.2Q3414.6 507.2 3414.6 519.2V542.4Q3415.3 554.3 3415.3 567.1Q3415.3 580.5 3415.3 597Q3416.1 601.5 3412.7 604.9Q3409.3 608.3 3404.8 608.3Q3404.8 608.3 3404.1 608.3H3333.7Q3329.2 608.3 3325.8 605.3Q3322.5 602.3 3322.5 597.8Q3321 579.8 3318.7 562.6Q3318 558.1 3318 552.8Q3311.2 567.8 3300 579.1Q3281.3 597.8 3255.8 607.5Q3230.4 616.5 3203.4 616.5ZM3236.4 537.9Q3245.4 537.9 3255.1 534.9Q3264.1 532.6 3273.1 527.4Q3282 521.4 3289.5 513.2Q3295.5 506.4 3300 496.7L3299.3 477.2Q3284.3 482.5 3267.1 485.5Q3249.8 488.5 3234.9 492.2Q3221.4 495.9 3213.2 501.9Q3207.9 506.4 3207.9 516.2Q3207.9 526.6 3214.7 531.9Q3222.9 537.9 3236.4 537.9Z" aria-hidden="true"/></g><circle class="wm__ping" cx="2290" cy="380" r="360" aria-hidden="true"/><circle class="wm__shape wm__dot" cx="3926" cy="-13" r="40"/><rect class="wm__shape wm__bar" x="4134" y="800" width="1696" height="64" rx="8"/><rect class="wm__shape wm__caret" x="5900" y="35" width="70" height="700" rx="6"/><rect class="wm__hit" x="1850" y="20" width="880" height="740" tabindex="0" role="button" aria-label="Find me online" aria-expanded="false" data-wm-hit/>',
    },
    eQ = {
      attrs: {
        className: "hero__mark-icon",
        "aria-hidden": "true",
        viewBox: "0 0 969 969",
      },
      inner:
        '<g transform="translate(111.8 857.0)"><circle class="mk-ring" cx="373" cy="-373" r="271" fill="none" stroke="currentColor" stroke-width="203" pathLength="1"/><circle class="mk-eye" cx="298" cy="-391" r="61" fill="currentColor"/><circle class="mk-eye" cx="455" cy="-391" r="61" fill="currentColor"/><rect class="mk-stem" x="542" y="-462" width="203" height="462" rx="101" fill="currentColor"/><circle class="mk-packet" cx="644" cy="-645" r="126" fill="var(--accent)"/></g>',
    },
    eu = {
      attrs: { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 759 759" },
      inner:
        '<g transform="translate(21.9 744.6)"><polyline class="mk-caret" points="99,-84 358,-646 515,-304" fill="none" stroke="currentColor" stroke-width="169" stroke-linecap="round" stroke-linejoin="round"/><line class="mk-cursor" x1="451" y1="-84" x2="617" y2="-84" stroke="var(--accent)" stroke-width="169" stroke-linecap="round"/></g>',
    };
  function e_({ svg: e }) {
    return (0, a.jsx)("svg", {
      ...e.attrs,
      dangerouslySetInnerHTML: { __html: e.inner },
    });
  }
  function eg({ lang: e, audio: s = !0 }) {
    return (0, a.jsxs)("div", {
      className: "nav__side nav__side--end",
      children: [
        s &&
          (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsx)("button", {
                className: "icon-btn sound-toggle",
                type: "button",
                "data-sound-toggle": !0,
                "aria-pressed": "true",
                "aria-label": (0, t.t)("nav.sound", e),
                "data-i18n-attr": "aria-label: nav.sound",
                children: (0, a.jsxs)("svg", {
                  viewBox: "0 0 24 24",
                  width: "20",
                  height: "20",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  children: [
                    (0, a.jsx)("path", {
                      d: "M4 9.5h3.5L12 5.5v13l-4.5-4H4z",
                      fill: "currentColor",
                      stroke: "none",
                    }),
                    (0, a.jsx)("path", {
                      className: "ico-waves",
                      d: "M15.5 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
                    }),
                    (0, a.jsx)("path", {
                      className: "ico-mute",
                      d: "M16 9.5l5 5M21 9.5l-5 5",
                    }),
                  ],
                }),
              }),
              (0, a.jsx)("button", {
                className: "icon-btn music-toggle",
                type: "button",
                "data-music-toggle": !0,
                "aria-pressed": "false",
                "aria-label": (0, t.t)("nav.music", e),
                "data-i18n-attr": "aria-label: nav.music",
                children: (0, a.jsxs)("svg", {
                  viewBox: "0 0 24 24",
                  width: "20",
                  height: "20",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  children: [
                    (0, a.jsx)("path", { d: "M9 17.5V5.5l10-2v12" }),
                    (0, a.jsx)("circle", {
                      cx: "6.5",
                      cy: "17.5",
                      r: "2.5",
                      fill: "currentColor",
                    }),
                    (0, a.jsx)("circle", {
                      cx: "16.5",
                      cy: "15.5",
                      r: "2.5",
                      fill: "currentColor",
                    }),
                    (0, a.jsx)("path", {
                      className: "ico-off",
                      d: "M3.5 3.5l17 17",
                    }),
                  ],
                }),
              }),
            ],
          }),
        (0, a.jsxs)("button", {
          className: "icon-btn theme-toggle",
          type: "button",
          "data-theme-toggle": !0,
          "aria-label": (0, t.t)("nav.theme", e),
          "data-i18n-attr": "aria-label: nav.theme",
          children: [
            (0, a.jsxs)("svg", {
              className: "ico-sun",
              viewBox: "0 0 24 24",
              width: "22",
              height: "22",
              fill: "currentColor",
              "aria-hidden": "true",
              children: [
                (0, a.jsx)("circle", { cx: "12", cy: "12", r: "5" }),
                (0, a.jsx)("g", {
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  children: (0, a.jsx)("path", {
                    d: "M12 1.5v2M12 20.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1.5 12h2M20.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
                  }),
                }),
              ],
            }),
            (0, a.jsx)("svg", {
              className: "ico-moon",
              viewBox: "0 0 24 24",
              width: "20",
              height: "20",
              fill: "currentColor",
              "aria-hidden": "true",
              children: (0, a.jsx)("path", {
                d: "M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z",
              }),
            }),
          ],
        }),
      ],
    });
  }
  function ev({ lang: e, page: s, audio: l = !0 }) {
    let i = "home" === s,
      n = (e) => (s === e ? "true" : void 0);
    return (0, a.jsxs)(a.Fragment, {
      children: [
        (0, a.jsx)("a", {
          className: "mascot mascot-fly",
          ...(i ? { href: "#main" } : (0, t.V)(e, "/")),
          "aria-label": "DANISH — Home",
          "data-mascot": !0,
          "data-mascot-fly": !0,
          children: (0, a.jsx)(e_, { svg: eQ }),
        }),
        (0, a.jsx)("span", {
          className: "mascot-hello",
          "aria-hidden": "true",
          "data-mascot-hello": !0,
          children: i
            ? (0, a.jsx)("span", {
                "data-i18n": "hero.hello",
                children: (0, t.t)("hero.hello", e),
              })
            : (0, a.jsx)("span", {}),
        }),
        (0, a.jsxs)("header", {
          className: "nav",
          "data-nav": !0,
          children: [
            (0, a.jsx)("div", {
              className: "nav__side",
              children: (0, a.jsx)("span", {
                className: "nav-mark",
                "data-mascot-dock": !0,
                "aria-hidden": "true",
              }),
            }),
            (0, a.jsxs)("nav", {
              className: "nav-pill",
              "aria-label": "Main",
              "data-scroll-page": !0,
              children: [
                (0, a.jsxs)("div", {
                  className: "nav-pill__links",
                  "data-nav-links": !0,
                  children: [
                    (0, a.jsx)("span", {
                      className: "nav-pill__cloud",
                      "aria-hidden": "true",
                    }),
                    (0, a.jsx)("a", {
                      className: "nav-link",
                      ...(0, t.V)(e, "/projects/"),
                      "aria-current": n("projects"),
                      "data-i18n": "nav.work",
                      children: (0, t.t)("nav.work", e),
                    }),
                    (0, a.jsx)("a", {
                      className: "nav-link",
                      ...(0, t.V)(e, "/services/"),
                      "aria-current": n("services"),
                      "data-i18n": "nav.services",
                      children: (0, t.t)("nav.services", e),
                    }),
                    (0, a.jsx)("a", {
                      className: "nav-link",
                      ...(0, t.V)(e, "/blog/"),
                      "aria-current": n("blog"),
                      "data-i18n": "nav.blog",
                      children: (0, t.t)("nav.blog", e),
                    }),
                    (0, a.jsx)("a", {
                      className: "nav-link",
                      ...(0, t.V)(e, "/about/"),
                      "aria-current": n("about"),
                      "data-i18n": "nav.about",
                      children: (0, t.t)("nav.about", e),
                    }),
                    (0, a.jsx)("a", {
                      className: "nav-link",
                      ...(0, t.V)(e, "/contact/"),
                      "aria-current": n("contact"),
                      "data-i18n": "nav.contact",
                      children: (0, t.t)("nav.contact", e),
                    }),
                  ],
                }),
                (0, a.jsxs)("span", {
                  className: "nav-pill__status",
                  children: [
                    (0, a.jsx)("span", { className: "pulse-dot" }),
                    (0, a.jsx)("span", {
                      "data-nav-readout": !0,
                      children: "DANISH",
                    }),
                  ],
                }),
                (0, a.jsxs)("a", {
                  className: "nav-cta",
                  href: (0, t.t)("contact.wa", e),
                  target: "_blank",
                  rel: "noopener",
                  "data-i18n-attr": "href: contact.wa",
                  children: [
                    (0, a.jsx)("span", {
                      "data-i18n": "nav.talk",
                      children: (0, t.t)("nav.talk", e),
                    }),
                    (0, a.jsx)("svg", {
                      viewBox: "0 0 16 16",
                      width: "14",
                      height: "14",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "1.8",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      "aria-hidden": "true",
                      children: (0, a.jsx)("path", { d: "M5 11 11 5M5 5h6v6" }),
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsx)(eg, { lang: e, audio: l }),
          ],
        }),
      ],
    });
  }
  function ef({ variant: e = "home", lang: s }) {
    return (0, a.jsxs)("footer", {
      className: "footer",
      children: [
        (0, a.jsxs)("div", {
          className: "ocean",
          "aria-hidden": "true",
          "data-pause-offscreen": !0,
          children: [
            (0, a.jsx)("span", { className: "ocean__rays" }),
            (0, a.jsx)("span", { className: "ocean__glints" }),
            (0, a.jsx)("span", { className: "ocean__glints" }),
            (0, a.jsxs)("span", {
              className: "ocean__bubbles",
              children: [
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "44%",
                    "--s": "6px",
                    "--d": "12.2s",
                    "--l": "-0.8s",
                    "--sway": "20px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "15%",
                    "--s": "7px",
                    "--d": "13.7s",
                    "--l": "-14.6s",
                    "--sway": "-10px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "7%",
                    "--s": "5px",
                    "--d": "12.5s",
                    "--l": "-1.1s",
                    "--sway": "-18px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "73%",
                    "--s": "8px",
                    "--d": "9.5s",
                    "--l": "-9.0s",
                    "--sway": "-10px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "83%",
                    "--s": "12px",
                    "--d": "13.7s",
                    "--l": "-1.0s",
                    "--sway": "20px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "53%",
                    "--s": "5px",
                    "--d": "16.8s",
                    "--l": "-0.7s",
                    "--sway": "-10px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "40%",
                    "--s": "8px",
                    "--d": "10.2s",
                    "--l": "-1.9s",
                    "--sway": "8px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "74%",
                    "--s": "12px",
                    "--d": "10.4s",
                    "--l": "-9.3s",
                    "--sway": "-10px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "50%",
                    "--s": "5px",
                    "--d": "13.4s",
                    "--l": "-1.0s",
                    "--sway": "-18px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "82%",
                    "--s": "6px",
                    "--d": "13.0s",
                    "--l": "-8.5s",
                    "--sway": "8px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "62%",
                    "--s": "10px",
                    "--d": "16.4s",
                    "--l": "-5.8s",
                    "--sway": "-10px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "26%",
                    "--s": "12px",
                    "--d": "15.2s",
                    "--l": "-1.3s",
                    "--sway": "8px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "70%",
                    "--s": "8px",
                    "--d": "16.0s",
                    "--l": "-11.7s",
                    "--sway": "8px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "80%",
                    "--s": "5px",
                    "--d": "9.9s",
                    "--l": "-6.7s",
                    "--sway": "8px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "22%",
                    "--s": "8px",
                    "--d": "12.4s",
                    "--l": "-15.4s",
                    "--sway": "-18px",
                  }),
                }),
                (0, a.jsx)("i", {
                  style: (0, l.f)({
                    "--x": "74%",
                    "--s": "10px",
                    "--d": "15.3s",
                    "--l": "-13.1s",
                    "--sway": "8px",
                  }),
                }),
              ],
            }),
            (0, a.jsx)("span", { className: "wave wave--back" }),
            (0, a.jsx)("span", { className: "wave wave--mid" }),
            (0, a.jsx)("span", { className: "wave wave--front" }),
            (0, a.jsx)("span", { className: "ocean__shimmer" }),
          ],
        }),
        (0, a.jsxs)("div", {
          className: "container footer__mark",
          "data-wordmark": !0,
          children: [
            (0, a.jsx)("p", { className: "sr-only", children: "DANISH" }),
            (0, a.jsx)("div", { className: "wm-spread", "data-wm-spread": !0 }),
            (0, a.jsx)(e_, { svg: ej }),
          ],
        }),
        (0, a.jsxs)("div", {
          className: "container footer__inner",
          children: [
            (0, a.jsx)("span", {
              className: "footer__logo",
              "aria-hidden": "true",
              children: (0, a.jsx)(e_, { svg: eu }),
            }),
            (0, a.jsxs)("p", {
              className: "footer__meta",
              children: [
                (0, a.jsxs)("span", {
                  children: [
                    "© ",
                    (0, a.jsx)("span", { "data-year": !0, children: "2026" }),
                  ],
                }),
                " ",
                (0, a.jsx)("span", {
                  "data-i18n": "footer.built",
                  children: (0, t.t)("footer.built", s),
                }),
              ],
            }),
            (0, a.jsxs)("p", {
              className: "footer__clock",
              children: [
                (0, a.jsx)("span", {
                  className: "label label--muted",
                  "data-i18n": "contact.local",
                  children: (0, t.t)("contact.local", s),
                }),
                " ",
                (0, a.jsx)("span", { "data-clock": !0, children: "—" }),
              ],
            }),
            (0, a.jsxs)("ul", {
              className: "footer__links",
              role: "list",
              "data-socials": !0,
              children: [
                "home" === e
                  ? (0, a.jsx)("li", {
                      children: (0, a.jsx)("a", {
                        href: "projects/",
                        children: (0, a.jsx)("span", {
                          "data-i18n": "work.all",
                          children: (0, t.t)("work.all", s),
                        }),
                      }),
                    })
                  : (0, a.jsx)("li", {
                      children: (0, a.jsx)("a", {
                        ...(0, t.V)(s, "/"),
                        children: (0, a.jsx)("span", {
                          "data-i18n": "projects.home",
                          children: (0, t.t)("projects.home", s),
                        }),
                      }),
                    }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    ...(0, t.V)(s, "/services/"),
                    children: (0, a.jsx)("span", {
                      "data-i18n": "nav.services",
                      children: (0, t.t)("nav.services", s),
                    }),
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    ...(0, t.V)(s, "/services/landing-page/"),
                    children: (0, a.jsx)("span", {
                      "data-i18n": "footer.landing",
                      children: (0, t.t)("footer.landing", s),
                    }),
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    ...(0, t.V)(s, "/services/company-profile/"),
                    children: (0, a.jsx)("span", {
                      "data-i18n": "footer.company",
                      children: (0, t.t)("footer.company", s),
                    }),
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    ...(0, t.V)(s, "/blog/"),
                    children: (0, a.jsx)("span", {
                      "data-i18n": "nav.blog",
                      children: (0, t.t)("nav.blog", s),
                    }),
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    ...(0, t.V)(s, "/privacy/"),
                    children: (0, a.jsx)("span", {
                      "data-i18n": "footer.privacy",
                      children: (0, t.t)("footer.privacy", s),
                    }),
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    href: "https://github.com/DANISH-AL",
                    target: "_blank",
                    rel: "noopener",
                    children: "GitHub",
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    href: "https://www.linkedin.com/in/danish-haroon-ali",
                    target: "_blank",
                    rel: "noopener",
                    children: "LinkedIn",
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    href: "https://github.com/DANISH-AL?tab=repositories",
                    target: "_blank",
                    rel: "noopener",
                    children: "Projects",
                  }),
                }),
                (0, a.jsx)("li", {
                  children: (0, a.jsx)("a", {
                    href: "https://github.com/DANISH-AL/Profile",
                    target: "_blank",
                    rel: "noopener",
                    children: "Profile",
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function ey({
    lang: e,
    titleKey: s = "contact.title",
    back: l,
    copy: i,
    offer: n,
    after: r,
  }) {
    return (0, a.jsxs)("section", {
      className: "contact",
      "data-chatter-section": "contact",
      "aria-labelledby": "outro-title",
      children: [
        (0, a.jsxs)("div", {
          className: "blueprint contact__band",
          "data-night": !0,
          "data-scroll": !0,
          children: [
            (0, a.jsx)(m.S, { at: "top" }),
            (0, a.jsxs)("div", {
              className: "contact__sky",
              "aria-hidden": "true",
              children: [
                (0, a.jsx)(h.f, {
                  at: "loose",
                  shape: "e",
                  x: -10,
                  y: 10,
                  w: 27,
                  pace: 14,
                }),
                (0, a.jsx)(h.f, {
                  at: "loose",
                  shape: "b",
                  x: 84,
                  y: 16,
                  w: 25,
                  pace: 22,
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "container contact__inner",
              "data-reveal-group": !0,
              children: [
                (0, a.jsxs)("p", {
                  className: "sheet",
                  "data-reveal": !0,
                  children: [
                    (0, a.jsx)("span", {
                      className: "sheet__no",
                      children: "END",
                    }),
                    (0, a.jsx)("span", {
                      "data-i18n": "contact.eyebrow",
                      children: (0, t.t)("contact.eyebrow", e),
                    }),
                  ],
                }),
                i
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)(
                          "h2",
                          {
                            className: "contact__title",
                            id: "outro-title",
                            "data-split": !0,
                            "data-reveal": !0,
                            children: i.title,
                          },
                          i.title,
                        ),
                        (0, a.jsx)("p", {
                          className: "contact__lead",
                          "data-reveal": !0,
                          children: i.lead,
                        }),
                      ],
                    })
                  : (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("h2", {
                          className: "contact__title",
                          id: "outro-title",
                          "data-split": !0,
                          "data-reveal": !0,
                          "data-i18n": s,
                          children: (0, t.t)(s, e),
                        }),
                        (0, a.jsx)("p", {
                          className: "contact__lead",
                          "data-reveal": !0,
                          "data-i18n": "contact.lead",
                          children: (0, t.t)("contact.lead", e),
                        }),
                      ],
                    }),
                n,
                (0, a.jsxs)("div", {
                  className: "cluster contact__actions",
                  "data-reveal": !0,
                  children: [
                    (0, a.jsxs)("a", {
                      className: "btn btn--light",
                      href: i?.wa ?? (0, t.t)("contact.wa", e),
                      target: "_blank",
                      rel: "noopener",
                      "data-i18n-attr": i ? void 0 : "href: contact.wa",
                      "data-magnetic": !0,
                      children: [
                        (0, a.jsxs)("svg", {
                          className: "btn__icon",
                          viewBox: "0 0 16 16",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "1.6",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          children: [
                            (0, a.jsx)("path", {
                              d: "M2.5 13.5 3.3 11A5.8 5.8 0 1 1 5.2 12.8Z",
                            }),
                            (0, a.jsx)("path", {
                              d: "M6 6.2c0 2 1.8 3.8 3.8 3.8l.8-.9-1.2-.7-.6.5a2.9 2.9 0 0 1-1.7-1.7l.5-.6-.7-1.2Z",
                            }),
                          ],
                        }),
                        (0, a.jsx)("span", {
                          "data-i18n": "contact.whatsapp",
                          children: (0, t.t)("contact.whatsapp", e),
                        }),
                      ],
                    }),
                    (0, a.jsxs)("a", {
                      className: "btn btn--glass",
                      ...(0, t.V)(e, l.path),
                      "data-magnetic": !0,
                      children: [
                        (0, a.jsx)("svg", {
                          className: "btn__icon btn__icon--back",
                          viewBox: "0 0 16 16",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "1.8",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          children: (0, a.jsx)("path", {
                            d: "M14 8H3M7 4 3 8l4 4",
                          }),
                        }),
                        (0, a.jsx)("span", {
                          "data-i18n": l.labelKey,
                          children: (0, t.t)(l.labelKey, e),
                        }),
                      ],
                    }),
                  ],
                }),
                r,
              ],
            }),
          ],
        }),
        (0, a.jsx)(ef, { variant: "projects", lang: e }),
      ],
    });
  }
  let eb = () =>
      (0, a.jsx)("svg", {
        className: "btn__icon",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": "true",
        children: (0, a.jsx)("path", {
          d: "M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m4.53 13.18c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31",
        }),
      }),
    ew = ({ items: e }) =>
      (0, a.jsx)("div", {
        className: "accordion",
        "data-reveal-group": !0,
        children: e.map((e, s) =>
          (0, a.jsxs)(
            "details",
            {
              className: "accordion__item",
              "data-reveal": !0,
              open: 0 === s,
              children: [
                (0, a.jsxs)("summary", {
                  className: "accordion__summary",
                  children: [
                    (0, a.jsx)("h3", {
                      className: "svc__q",
                      children: e.title,
                    }),
                    (0, a.jsx)("span", {
                      className: "accordion__plus",
                      "aria-hidden": "true",
                    }),
                  ],
                }),
                (0, a.jsx)("div", {
                  className: "accordion__content svc__faq-answer",
                  children: e.body.map((e) =>
                    (0, a.jsx)("p", { children: e }, e),
                  ),
                }),
              ],
            },
            s,
          ),
        ),
      });
  e.s(
    [
      "ServiceView",
      0,
      function ({ page: e, lang: i, heads: m, articles: p }) {
        let [g, v] = (0, s.useState)(i);
        ((0, s.useEffect)(() => {
          (0, t.P)(m);
          let e = () => v((0, t.l)());
          document.addEventListener("langchange", e);
          let a = (function () {
            let e = (0, eo.f)(),
              { signal: a } = e;
            ((0, A.U)(), (0, W.u)());
            let s = !!(0, es.B)(),
              l = (0, K.$)("[data-mascot-fly]") ?? (0, K.$)("[data-mascot]"),
              i = (0, es.o)(location.pathname);
            ((0, t.Q)(),
              l?.addEventListener(
                "click",
                () => (0, W.$)("whoosh", { volume: 0.6 }),
                { signal: a },
              ),
              (0, ed.f)(),
              document.addEventListener(
                "click",
                (e) => {
                  e.target?.closest?.(".accordion__summary") &&
                    (0, W.$)("step", { volume: 0.45 });
                },
                { signal: a },
              ),
              e.add((0, D.f)((0, K.$)("[data-nav]"), { compactAfter: 1 / 0 })),
              e.add((0, X.f)((0, K.$)("[data-mobile-nav]"))),
              e.add((0, R.f)((0, K.$)("[data-theme-toggle]"))),
              e.add((0, q.Z)((0, K.$)("[data-sound-toggle]"))),
              e.add((0, E.f)((0, K.$)("[data-music-toggle]"))),
              e.add((0, F.f)((0, K.$)("[data-nav]"))),
              e.add(
                (0, J.f)(
                  (0, K.$)("[data-mascot-fly]"),
                  null,
                  (0, K.$)("[data-mascot-dock]"),
                  (0, K.$)("[data-mascot-hello]"),
                  Promise.resolve(),
                  { arrive: s },
                ),
              ),
              e.add((0, G.f)()),
              e.add((0, ee.f)(l)),
              e.add((0, ea.f)(l, (0, K.$)("[data-mascot-hello]"))),
              e.add((0, es.n)(l)),
              e.idle(() => {
                (e.add((0, Q.u)()),
                  e.add((0, I.f)()),
                  e.add((0, P.f)()),
                  e.add((0, ei.c)()),
                  (0, ei.y)(),
                  e.add((0, z.f)()),
                  e.add((0, en.f)((0, K.$)("[data-wordmark]"))),
                  e.add((0, er.o)((0, K.$)("[data-clock]"))),
                  e.add((0, ec.f)()));
              }));
            let n = () => {
              ((0, es.p)(l, "hop"), (0, es.R)(l, i));
            };
            s
              ? (0, es.m)(l, a).then(() => e.alive() && n())
              : e.later(() => {
                  !document.hidden &&
                    window.scrollY < 0.5 * window.innerHeight &&
                    n();
                }, 850);
            let r = (0, K.$)("[data-year]");
            return (
              r && (r.textContent = String(new Date().getFullYear())),
              e.add(ep),
              e.stop
            );
          })();
          return () => {
            (document.removeEventListener("langchange", e),
              a(),
              (0, t.P)(null));
          };
        }, [m]),
          (0, s.useEffect)(() => {
            ((0, U.f)(
              ".nav-link, .btn > [data-i18n], .btn > [data-roll], .svc__more > [data-roll]",
            ),
              (0, el.f)(),
              ex?.(),
              (ex = (0, et.f)()),
              (0, ei.y)(),
              eh?.(),
              (eh = (0, T.f)(document)),
              em?.(),
              (em = (0, Y.f)()));
          }, [g]));
        let f = (e) => (0, t.O)(e, g),
          y = (a = "") => (0, x.j)(r.M.phone, `${f(e.wa)}${a ? ` ${a}` : ""}`),
          b = `mailto:${r.M.email}?subject=${encodeURIComponent(f(e.h1))}`,
          w = e.cases.map((e) => ({
            ...e,
            project: c.c.find((a) => a.slug === e.slug),
          })),
          N = [x.X, ...x.L],
          k = N.filter((a) => a.path !== e.path),
          $ = e.path === x.X.path,
          M = (e) => (e ? [{ title: f(e.title), body: e.items.map(f) }] : []),
          L = (e) =>
            e
              ? [
                  {
                    title: f(e.title),
                    body: e.items.map((e) => `${f(e.title)}: ${f(e.body)}`),
                  },
                ]
              : [],
          C = (e) => (e ? [{ title: f(e.title), body: e.body.map(f) }] : []),
          V = [
            ...L(x.Y.terms),
            ...L(e.fit),
            ...M(e.included),
            ...L(e.timeline),
            ...M(e.handover),
            ...C(e.speed),
            ...C(x.Y.staticSite),
            ...(e.note
              ? [{ title: f(e.note.title), body: [f(e.note.body)] }]
              : []),

            {
              title: f(x.Y.about.title),
              body: [e.lead, ...x.Y.about.body].map(f),
            },
          ],
          H = (0, a.jsx)("ul", {
            className: "pile",
            role: "list",
            children: w.map(({ project: e }, s) =>
              (0, a.jsx)(
                "li",
                {
                  className: "pile__card",
                  style: (0, l.f)({ "--i": s }),
                  children: (0, a.jsxs)("a", {
                    className: "pile__link",
                    ...(0, t.V)(g, `/projects/${e.slug}/`),
                    children: [
                      (0, a.jsx)("img", {
                        src: (0, d.H)(`/${e.cover}`),
                        srcSet: (0, d.h)(`/${e.cover}`),
                        sizes: "92vw",
                        alt: `${(0, t.O)(e.title, g)}: ${(0, t.O)(e.category, g)}`,
                        width: "1600",
                        height: "848",
                        loading: "lazy",
                        decoding: "async",
                      }),
                      (0, a.jsxs)("span", {
                        className: "pile__name",
                        children: [
                          (0, t.O)(e.title, g),
                          " ",
                          (0, a.jsx)(o.f, {}),
                        ],
                      }),
                    ],
                  }),
                },
                e.slug,
              ),
            ),
          });
        return (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)(ev, { lang: g, page: "services" }),
            (0, a.jsxs)("main", {
              id: "main",
              className: "svc",
              children: [
                (0, a.jsxs)("div", {
                  className: $ ? "svc-sky" : void 0,
                  children: [
                    (0, a.jsxs)("section", {
                      className: "blueprint svc-hero",
                      "data-night": !0,
                      "data-scroll": "exit",
                      "aria-labelledby": "svc-title",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "svc-hero__sky",
                          "aria-hidden": "true",
                          children: [
                            (0, a.jsx)(h.f, {
                              at: "loose",
                              shape: "b",
                              x: -16,
                              y: 4,
                              w: 36,
                              pace: 14,
                            }),
                            (0, a.jsx)(h.f, {
                              at: "loose",
                              shape: "e",
                              x: 74,
                              y: 14,
                              w: 38,
                              pace: 20,
                            }),
                            (0, a.jsx)(h.f, {
                              at: "loose",
                              shape: "c",
                              x: -6,
                              y: 62,
                              w: 22,
                              pace: 6,
                            }),
                            (0, a.jsx)(h.f, {
                              at: "loose",
                              shape: "f",
                              x: 76,
                              y: 76,
                              w: 16,
                              pace: 4,
                            }),
                          ],
                        }),
                        !$ &&
                          (0, a.jsxs)(a.Fragment, {
                            children: [
                              (0, a.jsx)("div", {
                                className: "cloudbank cloudbank--back",
                                "aria-hidden": "true",
                                "data-scroll": !0,
                              }),
                              (0, a.jsx)("div", {
                                className: "cloudbank",
                                "aria-hidden": "true",
                              }),
                            ],
                          }),
                        (0, a.jsxs)("div", {
                          className: "container svc-hero__inner",
                          children: [
                            (0, a.jsx)("nav", {
                              className: "svc__crumbs",
                              "aria-label": f(x.K.crumbs),
                              children: (0, a.jsxs)("ol", {
                                role: "list",
                                children: [
                                  (0, a.jsx)("li", {
                                    children: (0, a.jsx)("a", {
                                      ...(0, t.V)(g, "/"),
                                      children: (0, t.t)("nav.home", g),
                                    }),
                                  }),
                                  (0, a.jsx)("li", {
                                    children: $
                                      ? (0, a.jsx)("span", {
                                          "aria-current": "page",
                                          children: f(x.X.crumb),
                                        })
                                      : (0, a.jsx)("a", {
                                          ...(0, t.V)(g, x.X.path),
                                          children: f(x.X.crumb),
                                        }),
                                  }),
                                  !$ &&
                                    (0, a.jsx)("li", {
                                      children: (0, a.jsx)("span", {
                                        "aria-current": "page",
                                        children: f(e.crumb),
                                      }),
                                    }),
                                ],
                              }),
                            }),
                            (0, a.jsx)("h1", {
                              className: "svc-hero__title",
                              id: "svc-title",
                              children: f(e.h1),
                            }),
                            (0, a.jsx)("p", {
                              className: "svc-hero__lead",
                              children: f(e.hook),
                            }),
                            (0, a.jsx)(Z, {
                              k: "note.services",
                              lang: g,
                              arrow: "down",
                              className: "hero-note",
                            }),
                            (0, a.jsx)("ul", {
                              className: "svc-hero__facts",
                              role: "list",
                              "aria-label": f(e.eyebrow),
                              children: e.chips.map((e) =>
                                (0, a.jsx)("li", { children: f(e) }, e.en),
                              ),
                            }),
                            (0, a.jsxs)("div", {
                              className: "svc-hero__ctas",
                              children: [
                                (0, a.jsxs)("a", {
                                  className: "btn btn--light",
                                  href: y(),
                                  target: "_blank",
                                  rel: "noopener",
                                  "data-magnetic": !0,
                                  children: [
                                    (0, a.jsx)(eb, {}),
                                    (0, a.jsx)("span", {
                                      "data-roll": !0,
                                      children: f(x.K.whatsapp),
                                    }),
                                  ],
                                }),
                                (0, a.jsxs)("a", {
                                  className: "btn btn--glass",
                                  href: "#prices",
                                  "data-magnetic": !0,
                                  children: [
                                    (0, a.jsx)("span", {
                                      "data-roll": !0,
                                      children: f(x.K.seePrices),
                                    }),
                                    (0, a.jsx)(o.f, {}),
                                  ],
                                }),
                              ],
                            }),
                            "en" === g &&
                              (0, a.jsx)("a", {
                                className: "svc-hero__mail",
                                href: b,
                                children: f(x.K.orEmail),
                              }),
                          ],
                        }),
                      ],
                    }),
                    $ && (0, a.jsx)(_, { lang: g }),
                  ],
                }),
                (0, a.jsxs)("div", {
                  className: "container svc__inner",
                  children: [
                    !$ &&
                      (0, a.jsx)("nav", {
                        className: "svc-mobile-tabs",
                        "aria-label": f(x.X.crumb),
                        children: N.map((s) =>
                          (0, a.jsx)(
                            "a",
                            {
                              className:
                                "chip chip--filter svc-mobile-tabs__link",
                              ...(0, t.V)(g, s.path),
                              "aria-current":
                                s.path === e.path ? "page" : void 0,
                              children: f(s.crumb),
                            },
                            s.path,
                          ),
                        ),
                      }),
                    !$ &&
                      (0, a.jsxs)("section", {
                        className: "svc__section",
                        "data-chatter-section": "svc-proof",
                        "aria-labelledby": "svc-proof",
                        children: [
                          (0, a.jsx)("header", {
                            className: "section-head",
                            children: (0, a.jsx)(
                              "h2",
                              {
                                className: "page-title",
                                id: "svc-proof",
                                "data-float": !0,
                                children: f(x.K.proof),
                              },
                              `proof-${g}`,
                            ),
                          }),
                          H,
                        ],
                      }),
                    (0, a.jsxs)("section", {
                      className: "svc__section",
                      id: "prices",
                      "data-chatter-section": "svc-prices",
                      "aria-labelledby": "svc-prices",
                      children: [
                        (0, a.jsx)("header", {
                          className: "section-head",
                          children: (0, a.jsx)(
                            "h2",
                            {
                              className: "page-title",
                              id: "svc-prices",
                              "data-float": !0,
                              children: f(e.tiers.title),
                            },
                            `prices-${g}`,
                          ),
                        }),
                        (0, a.jsx)(S, { page: e, lang: g }),
                      ],
                    }),
                    (0, a.jsxs)("section", {
                      className: "svc__section",
                      "aria-labelledby": "svc-process",
                      children: [
                        (0, a.jsx)("header", {
                          className: "section-head",
                          children: (0, a.jsx)(
                            "h2",
                            {
                              className: "page-title",
                              id: "svc-process",
                              "data-float": !0,
                              children: f(x.Y.process.title),
                            },
                            `process-${g}`,
                          ),
                        }),
                        (0, a.jsx)(u, {
                          items: x.Y.process.items.map((e) => ({
                            title: f(e.title),
                            body: f(e.body),
                          })),
                        }),
                      ],
                    }),
                    (0, a.jsx)(j, { lang: g }),
                    (0, a.jsxs)("section", {
                      className: "svc__section svc__editorial",
                      "data-chatter-section": "svc-faq",
                      "aria-labelledby": "svc-faq",
                      children: [
                        (0, a.jsx)("header", {
                          className: "section-head svc__editorial-head",
                          children: (0, a.jsx)(
                            "h2",
                            {
                              className: "page-title",
                              id: "svc-faq",
                              "data-float": !0,
                              children: f(x.K.faq),
                            },
                            `faq-${g}`,
                          ),
                        }),
                        (0, a.jsx)(ew, {
                          items: [
                            ...e.faqs.map((e) => ({
                              title: f(e.q),
                              body: [f(e.a)],
                            })),
                            ...V,
                          ],
                        }),
                      ],
                    }),
                    (0, a.jsx)(n, {
                      lang: g,
                      posts: p[g],
                      title: (0, t.t)("service.reading", g),
                      id: "svc-reading",
                    }),
                    (0, a.jsx)("nav", {
                      className: "svc__others",
                      "aria-label": f(x.K.related),
                      children: k.map((e) =>
                        (0, a.jsxs)(
                          "a",
                          {
                            className: "svc__more",
                            ...(0, t.V)(g, e.path),
                            children: [f(e.crumb), " ", (0, a.jsx)(o.f, {})],
                          },
                          e.path,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, a.jsx)(ey, {
                  lang: g,
                  back: { path: "/projects/", labelKey: "work.all" },
                  copy: {
                    title: f(x.K.outroTitle),
                    lead: f(x.K.outroLead),
                    wa: y(),
                  },
                }),
              ],
            }),
          ],
        });
      },
    ],
    98049,
  );
});
declare([10397], (t) => {
  var e = t.i(71645),
    a = t.i(6315),
    o = t.i(89480),
    i = t.i(74183),
    r = t.i(27751),
    d = t.i(4084),
    l = t.i(78532),
    s = t.i(8349),
    c = t.i(14759),
    u = t.i(97544),
    f = t.i(27094),
    h = t.i(87631),
    g = t.i(49019),
    m = t.i(92466),
    p = t.i(66624),
    y = t.i(2525),
    v = t.i(28641),
    b = t.i(7040),
    $ = t.i(73896),
    w = t.i(7246),
    E = t.i(85180),
    L = t.i(89958),
    B = t.i(65753),
    A = t.i(28434),
    C = t.i(37044),
    k = t.i(52935),
    S = t.i(7639),
    T = t.i(61212),
    Y = t.i(51079),
    x = t.i(31302);
  async function P(t) {
    try {
      return (await navigator.clipboard.writeText(t), !0);
    } catch {
      return !1;
    }
  }
  t.s(
    [
      "BlogBoot",
      0,
      function ({ heads: R }) {
        return (
          (0, e.useEffect)(() => {
            if (R) (0, a.P)(R);
            let e = (function () {
              let t,
                e = (0, Y.f)(),
                { signal: R } = e;
              ((0, i.U)(), (0, d.u)());
              let F = !!(0, L.B)(),
                _ = (0, o.$)("[data-mascot-fly]") ?? (0, o.$)("[data-mascot]"),
                H = document.body.classList.contains("blog-post-page")
                  ? "atArticle"
                  : "atBlog";
              ((0, a.Q)(),
                (0, v.f)(
                  ".nav-link, .btn > [data-i18n], .btn > [data-roll], .blog-card__cta > [data-roll]",
                ),
                (0, A.f)(),
                e.add((0, B.f)()),
                e.add((0, u.f)(document)),
                _?.addEventListener(
                  "click",
                  () => (0, d.$)("whoosh", { volume: 0.6 }),
                  { signal: R },
                ),
                (t = (0, o.$)("[data-share-copy]")?.dataset.copied ?? "Copied"),
                (0, o.Y)("[data-share-copy]").forEach((e) =>
                  e.addEventListener(
                    "click",
                    async () => {
                      (await P(e.dataset.shareCopy ?? location.href)) &&
                        ((0, x.f)(t), (0, d.$)("pop", { volume: 0.4 }));
                    },
                    { signal: R },
                  ),
                ),
                "function" == typeof navigator.share &&
                  ((0, o.Y)(".blog-share__native").forEach(
                    (t) => (t.hidden = !1),
                  ),
                  (0, o.Y)("[data-share-native]").forEach((t) =>
                    t.addEventListener(
                      "click",
                      () => {
                        navigator
                          .share({ title: t.dataset.title, url: t.dataset.url })
                          .catch(() => {});
                      },
                      { signal: R },
                    ),
                  )),
                (0, o.Y)(".blog-anchor").forEach((e) =>
                  e.addEventListener(
                    "click",
                    async () => {
                      let a = `${location.origin}${location.pathname}${e.hash}`;
                      (history.replaceState(history.state, "", e.hash),
                        (await P(a)) && (0, x.f)(t));
                    },
                    { signal: R },
                  ),
                ),
                e.add(
                  (0, p.f)((0, o.$)("[data-nav]"), { compactAfter: 1 / 0 }),
                ),
                e.add((0, y.f)((0, o.$)("[data-mobile-nav]"))),
                e.add((0, r.f)((0, o.$)("[data-theme-toggle]"))),
                e.add((0, l.Z)((0, o.$)("[data-sound-toggle]"))),
                e.add((0, s.f)((0, o.$)("[data-music-toggle]"))),
                e.add((0, c.f)((0, o.$)("[data-nav]"))),
                e.add(
                  (0, $.f)(
                    (0, o.$)("[data-mascot-fly]"),
                    null,
                    (0, o.$)("[data-mascot-dock]"),
                    (0, o.$)("[data-mascot-hello]"),
                    Promise.resolve(),
                    { arrive: F },
                  ),
                ),
                e.add((0, b.f)()),
                e.add((0, w.f)(_)),
                e.add((0, E.f)(_, (0, o.$)("[data-mascot-hello]"))),
                e.add((0, L.n)(_)),
                e.idle(() => {
                  (e.add((0, m.u)()),
                    e.add((0, f.f)()),
                    e.add((0, h.f)()),
                    e.add((0, C.c)()),
                    (0, C.y)(),
                    e.add((0, g.f)()),
                    e.add(
                      (function () {
                        let t = (0, o.Y)("[data-blog-toc] a[href^='#']"),
                          e = t
                            .map((t) =>
                              document.getElementById(
                                decodeURIComponent(t.hash.slice(1)),
                              ),
                            )
                            .filter((t) => null !== t);
                        if (!e.length) return () => {};
                        let a = "",
                          i = () => {
                            let o = e[0].id;
                            for (let t of e)
                              if (t.getBoundingClientRect().top <= 140)
                                o = t.id;
                              else break;
                            if (o !== a)
                              return (
                                (a = o),
                                () => {
                                  (t.forEach((t) => {
                                    let e = t.hash.slice(1) === o;
                                    (e
                                      ? t.setAttribute(
                                          "aria-current",
                                          "location",
                                        )
                                      : t.removeAttribute("aria-current"),
                                      t.classList.toggle("is-active", e));
                                  }),
                                    document
                                      .querySelectorAll(
                                        ".blog-rail [data-blog-toc]",
                                      )
                                      .forEach((t) => {
                                        let e = t.querySelector(".is-active");
                                        if (!e) return;
                                        let a =
                                          e.offsetTop + e.offsetHeight / 2;
                                        (t.classList.toggle(
                                          "is-back",
                                          a <
                                            parseFloat(
                                              t.style.getPropertyValue("--y") ||
                                                "0",
                                            ),
                                        ),
                                          t.style.setProperty("--y", `${a}px`),
                                          t.scrollTo({
                                            top: a - t.clientHeight / 2,
                                            behavior: "smooth",
                                          }));
                                      }));
                                }
                              );
                          },
                          n = (0, m.V)(i);
                        return (i()?.(), n);
                      })(),
                    ),
                    e.add(
                      (function () {
                        let t = (0, o.$)("[data-blog-progress]"),
                          e = (0, o.$)(".blog-prose");
                        if (!t || !e) return () => {};
                        let a = 0,
                          i = () => {
                            a = 0;
                            let o = e.getBoundingClientRect(),
                              i = o.height - 0.6 * window.innerHeight,
                              n =
                                i > 0
                                  ? Math.min(1, Math.max(0, -o.top / i))
                                  : 1;
                            t.style.transform = `scaleX(${n})`;
                          },
                          n = () => {
                            a || (a = requestAnimationFrame(i));
                          };
                        return (
                          window.addEventListener("scroll", n, { passive: !0 }),
                          window.addEventListener("resize", n),
                          i(),
                          () => {
                            (cancelAnimationFrame(a),
                              window.removeEventListener("scroll", n),
                              window.removeEventListener("resize", n));
                          }
                        );
                      })(),
                    ),
                    e.add((0, k.f)((0, o.$)("[data-wordmark]"))),
                    e.add((0, S.o)((0, o.$)("[data-clock]"))),
                    e.add((0, T.f)()));
                }));
              let M = () => {
                ((0, L.p)(_, "hop"), (0, L.R)(_, H));
              };
              F
                ? (0, L.m)(_, R).then(() => e.alive() && M())
                : e.later(() => {
                    !document.hidden &&
                      window.scrollY < 0.5 * window.innerHeight &&
                      M();
                  }, 850);
              let O = (0, o.$)("[data-year]");
              return (
                O && (O.textContent = String(new Date().getFullYear())),
                e.stop
              );
            })();
            return () => {
              (e(), (0, a.P)(null));
            };
          }, [t, R]),
          null
        );
      },
    ],
    10397,
  );
});
