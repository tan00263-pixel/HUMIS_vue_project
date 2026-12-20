<script setup>
import InnerLayout from "@/views/layouts/InnerLayout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/UndergraduateStudents/UndergradNav.vue";
import UndergraduateStudents from "@/views/UndergraduateStudents/UndergraduateStudents.vue";



</script>

<template>


  <inner-layout>
    <h1 class="undergrad-page">Undergraduate Students</h1>
    <two-column-layout>

      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        <router-view/>
      </template>

    </two-column-layout>

  </inner-layout>

</template>

<style scoped>

h1.undergrad-page {
  border-bottom: 12px solid var(--burgundy);
  font-size: 32px;
  padding: 0 5px 0 5px;
}

</style>