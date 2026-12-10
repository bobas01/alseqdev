<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { localized, workCategories, worksByCategory } from "../works";

const { t } = useI18n();
const route = useRoute();
const locale = computed(() => String(route.params.locale ?? "pt-br"));
const category = ref("all");

const filtered = computed(() => worksByCategory(category.value));

function setCategory(id) {
  category.value = id;
}
</script>

<template>
  <section class="band band-paper">
    <div class="wrap works-page">
      <h1>{{ t("works.title") }}</h1>
      <p class="intro">{{ t("works.lead") }}</p>

      <div class="works-filters" role="group" :aria-label="t('works.filtersLabel')">
        <button
          v-for="id in workCategories"
          :key="id"
          type="button"
          :aria-pressed="category === id"
          @click="setCategory(id)"
        >
          {{ t(`works.categories.${id}`) }}
        </button>
      </div>

      <ul class="work-cards">
        <li v-for="work in filtered" :key="work.id">
          <router-link class="work-card" :to="`/${locale}/realisations/${work.id}`">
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
              <h2>{{ work.name }}</h2>
              <p>{{ localized(work.text, locale) }}</p>
              <ul class="work-stack" aria-label="Stack">
                <li v-for="item in work.stack" :key="item">{{ item }}</li>
              </ul>
            </div>
          </router-link>
        </li>
      </ul>
    </div>
  </section>
</template>
