<script setup>

</script>

<template>
  <section class="undergrad-nav">
    <div class="links"><router-link :to="{ name: 'advising' }">Advising</router-link>
      <router-link :to="{ name: 'requirements' }">Requirements</router-link>
      <router-link :to="{ name: 'scholarships' }">Scholarships</router-link>
      <router-link :to="{ name: 'graduation' }">Graduation</router-link>
      <router-link :to="{ name: 'handbook' }">Handbook</router-link>
      <router-link :to="{ name: 'studentAdvisoryCommittee' }">Student Advisory Committee</router-link>
      <router-link :to="{ name: 'phiAlphaTheta' }">Phi Alpha Theta</router-link>
      </div>
    </section>
</template>

<style scoped>

section.undergrad-nav {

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