<script setup>
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { findWork, listFor, localized, neighbours } from "../works";

const { t } = useI18n();
const route = useRoute();
const locale = computed(() => String(route.params.locale ?? "pt-br"));
const work = computed(() => findWork(String(route.params.id ?? "")));
const around = computed(() => (work.value ? neighbours(work.value.id) : { prev: null, next: null }));
const shot = ref(0);

watch(
  work,
  (value) => {
    shot.value = 0;
    if (value) {
      document.title = `${value.name} — ALSEQ DEV`;
    } else {
      document.title = `${t("works.missing")} — ALSEQ DEV`;
    }
  },
  { immediate: true },
);

function showShot(index) {
  const count = work.value?.shots?.length ?? 0;
  if (!count) return;
  shot.value = ((index % count) + count) % count;
}
</script>

<template>
  <section class="band band-paper">
    <div class="wrap work-detail">
      <router-link class="article-back" :to="`/${locale}/realisations`">{{ t("works.back") }}</router-link>

      <p v-if="!work" class="blog-empty">{{ t("works.missing") }}</p>

      <template v-else>
        <header class="work-hero">
          <p class="card-kicker">{{ t(`works.categories.${work.category}`) }}</p>
          <h1>{{ work.name }}</h1>
          <p class="work-summary">{{ localized(work.text, locale) }}</p>

          <dl class="work-meta">
            <div v-if="work.year" class="work-meta-item">
              <dt>{{ t("works.year") }}</dt>
              <dd>{{ work.year }}</dd>
            </div>
            <div class="work-meta-item">
              <dt>{{ t("works.statusLabel") }}</dt>
              <dd>{{ t(`works.status.${work.status}`) }}</dd>
            </div>
            <div v-if="work.demo" class="work-meta-item work-meta-link">
              <dt>{{ t("works.demo") }}</dt>
              <dd>
                <a :href="work.demo" target="_blank" rel="noopener noreferrer">
                  {{ work.demo.replace(/^https?:\/\//, "") }}
                </a>
              </dd>
            </div>
          </dl>
        </header>

        <div v-if="work.shots.length" class="work-gallery">
          <img
            class="work-gallery-main"
            :src="work.shots[shot]"
            :alt="`${work.name} — ${shot + 1}`"
            width="960"
            height="600"
          />
          <div v-if="work.shots.length > 1" class="work-gallery-thumbs">
            <button
              v-for="(src, index) in work.shots"
              :key="src"
              type="button"
              :aria-pressed="shot === index"
              :aria-label="`${t('works.shot')} ${index + 1}`"
              @click="showShot(index)"
            >
              <img :src="src" alt="" width="160" height="100" loading="lazy" />
            </button>
          </div>
        </div>

        <div class="work-body">
          <section class="work-block">
            <h2>{{ t("works.context") }}</h2>
            <p>{{ localized(work.story, locale) }}</p>
            <p v-if="localized(work.note, locale)" class="work-note">{{ localized(work.note, locale) }}</p>
          </section>

          <section class="work-block">
            <h2>{{ t("works.features") }}</h2>
            <ul class="card-points">
              <li v-for="item in listFor(work, 'features', locale)" :key="item">{{ item }}</li>
            </ul>
          </section>

          <section class="work-block">
            <h2>{{ t("works.stack") }}</h2>
            <ul class="work-stack work-stack-lg">
              <li v-for="item in work.stack" :key="item">{{ item }}</li>
            </ul>
          </section>
        </div>

        <div class="work-nav">
          <router-link v-if="around.prev" :to="`/${locale}/realisations/${around.prev.id}`">
            ← {{ around.prev.name }}
          </router-link>
          <router-link v-if="around.next" :to="`/${locale}/realisations/${around.next.id}`">
            {{ around.next.name }} →
          </router-link>
        </div>

        <p class="work-cta">
          <router-link class="btn btn-ink" :to="{ path: `/${locale}`, hash: '#contact' }">
            {{ t("works.cta") }}
          </router-link>
        </p>
      </template>
    </div>
  </section>
</template>
