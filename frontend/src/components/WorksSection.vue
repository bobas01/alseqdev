<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { localized, works } from "../works";

const { t, locale } = useI18n();
const route = useRoute();
const routeLocale = computed(() => String(route.params.locale ?? locale.value));
const list = ref(null);
let observer;

const featured = computed(() => works);

function watchMotion() {
  observer?.disconnect();
  const cards = list.value;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    cards?.classList.add("is-in");
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0, rootMargin: "0px 0px 80px 0px" },
  );

  if (cards && !cards.classList.contains("is-in")) {
    observer.observe(cards);
  }
}

onMounted(watchMotion);
watch(locale, async () => {
  await nextTick();
  watchMotion();
});
onUnmounted(() => observer?.disconnect());
</script>

<template>
  <section class="band band-white" id="realisations">
    <div class="wrap">
      <h2>{{ t("works.title") }}</h2>
      <p class="intro">{{ t("works.intro") }}</p>
      <ul ref="list" class="work-cards seq">
        <li v-for="work in featured" :key="work.id">
          <router-link class="work-card" :to="`/${routeLocale}/realisations/${work.id}`">
            <img
              class="work-card-shot"
              :src="work.shots[0]"
              :alt="work.name"
              width="640"
              height="400"
              loading="lazy"
            />
            <div class="work-card-body">
              <p class="card-kicker">{{ t(`works.categories.${work.category}`) }}</p>
              <h3>{{ work.name }}</h3>
              <p>{{ localized(work.text, routeLocale) }}</p>
            </div>
          </router-link>
        </li>
      </ul>
      <p class="work-more">
        <router-link class="site-text-link" :to="`/${routeLocale}/realisations`">
          {{ t("works.all") }}
        </router-link>
      </p>
    </div>
  </section>
</template>
