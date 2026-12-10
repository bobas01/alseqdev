import { createRouter, createWebHistory } from "vue-router";
import { blogNav } from "./blog";
import { htmlLanguage, i18n, LOCALES } from "./i18n";
import { applyStoredTheme } from "./theme";
import HomeView from "./views/HomeView.vue";

const localePattern = LOCALES.join("|");
const SITE = "https://alseqdev.cloud";
const HREFLANG = { "pt-br": "pt-BR", fr: "fr", en: "en", es: "es" };

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, top: 88, behavior: "smooth" };
    }
    return { top: 0 };
  },
  routes: [
    { path: "/", redirect: "/pt-br" },
    { path: "/admin", name: "admin", component: () => import("./views/AdminView.vue") },
    {
      path: `/:locale(${localePattern})/confidentialite`,
      name: "privacy",
      component: () => import("./views/LegalView.vue"),
      meta: { page: "privacy" },
    },
    {
      path: `/:locale(${localePattern})/mentions`,
      name: "notice",
      component: () => import("./views/LegalView.vue"),
      meta: { page: "notice" },
    },
    {
      path: `/:locale(${localePattern})/journal/:slug`,
      redirect: (to) => `/${to.params.locale}/blog/${to.params.slug}`,
    },
    {
      path: `/:locale(${localePattern})/journal`,
      redirect: (to) => ({ name: "blog", params: { locale: to.params.locale } }),
    },
    {
      path: `/:locale(${localePattern})/blog/:slug`,
      name: "article",
      component: () => import("./views/ArticleView.vue"),
    },
    {
      path: `/:locale(${localePattern})/blog`,
      name: "blog",
      component: () => import("./views/BlogView.vue"),
      meta: { page: "blog" },
    },
    {
      path: `/:locale(${localePattern})/realisations/:id`,
      name: "work",
      component: () => import("./views/WorkView.vue"),
    },
    {
      path: `/:locale(${localePattern})/realisations`,
      name: "works",
      component: () => import("./views/WorksView.vue"),
      meta: { page: "works" },
    },
    {
      path: `/:locale(${localePattern})`,
      name: "home",
      component: HomeView,
    },
    { path: "/:pathMatch(.*)*", redirect: "/pt-br" },
  ],
});

router.beforeEach((to) => {
  applyStoredTheme();

  if (to.name === "admin") {
    document.documentElement.lang = "fr";
    document.title = "Messages — ALSEQ DEV";
    setRobots("noindex, nofollow");
    clearAlternates();
    return;
  }

  setRobots("");
  const locale = to.params.locale;
  if (typeof locale === "string" && LOCALES.includes(locale)) {
    i18n.global.locale.value = locale;
    document.documentElement.lang = htmlLanguage(locale);
    if (to.name === "article" || to.name === "work") {
      document.title = i18n.global.t("metaTitle");
    } else {
      const page = typeof to.meta.page === "string" ? to.meta.page : "";
      document.title = page
        ? `${i18n.global.t(`${page}.title`)} — ALSEQ DEV`
        : i18n.global.t("metaTitle");
    }
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", i18n.global.t("metaDescription"));
    }
    setCanonicalAndAlternates(to);
  } else {
    clearAlternates();
  }
});

/** Call again after async data fills locale alternate URLs (blog articles). */
export function refreshPageSeo() {
  const to = router.currentRoute.value;
  if (to.name === "admin") {
    return;
  }
  if (typeof to.params.locale === "string" && LOCALES.includes(to.params.locale)) {
    setCanonicalAndAlternates(to);
  }
}

function setRobots(content) {
  let meta = document.querySelector('meta[name="robots"]');
  if (!content) {
    meta?.remove();
    return;
  }
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "robots");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

/** Prefer the apex host so www and bare domain do not compete. */
function setCanonicalAndAlternates(to) {
  const path = to.path.endsWith("/") && to.path.length > 1 ? to.path.slice(0, -1) : to.path;
  const canonicalHref = `${SITE}${path}`;

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalHref);

  clearHreflang();

  // Article slugs differ by locale; only emit hreflang when translations are known.
  if (to.name === "article") {
    const known = LOCALES.filter((code) => blogNav.translations[code]);
    if (known.length < 2) {
      return;
    }
    for (const code of known) {
      appendHreflang(HREFLANG[code], `${SITE}/${code}/blog/${blogNav.translations[code]}`);
    }
    if (blogNav.translations["pt-br"]) {
      appendHreflang("x-default", `${SITE}/pt-br/blog/${blogNav.translations["pt-br"]}`);
    }
    return;
  }

  const suffix = path.replace(new RegExp(`^/(${localePattern})`), "") || "";
  for (const code of LOCALES) {
    appendHreflang(HREFLANG[code], `${SITE}/${code}${suffix}`);
  }
  appendHreflang("x-default", `${SITE}/pt-br${suffix}`);
}

function appendHreflang(hreflang, href) {
  const link = document.createElement("link");
  link.setAttribute("rel", "alternate");
  link.setAttribute("hreflang", hreflang);
  link.setAttribute("href", href);
  link.dataset.hreflang = "1";
  document.head.appendChild(link);
}

function clearHreflang() {
  document.querySelectorAll('link[data-hreflang="1"]').forEach((node) => node.remove());
}

function clearAlternates() {
  document.querySelector('link[rel="canonical"]')?.remove();
  clearHreflang();
}
