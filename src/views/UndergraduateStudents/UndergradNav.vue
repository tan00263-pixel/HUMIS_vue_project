<script setup>

</script>

<template>
  <section class="undergrad-nav">
    <div class="links">
      <router-link :to="{ name: 'Advising'}">Advising</router-link>
      <router-link :to="{ name: 'Requirements'}">Requirements</router-link>
      <router-link :to="{ name: 'Scholarships'}">Scholarships</router-link>
      <router-link :to="{ name: 'Graduation'}">Graduation</router-link>
      <router-link :to="{ name: 'Handbook'}">Handbook</router-link>
      <router-link :to="{ name: 'Student-Advisory-Committee'}">Student Advisory Committee</router-link>
      <router-link :to="{ name: 'Phi-Alpha-Theta'}">Phi Alpha Theta</router-link>
    </div>
    </section>
</template>

<style scoped>

section.undergrad-nav {

  h4 {
    font-size: 0.85rem;
    color: var(--burgundy);
    margin-bottom: 10px;
  }

  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 8px;

    a {
      color: var(--black);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &.router-link-active {
        font-weight: bold;
      }
    }
  }

}

</style>