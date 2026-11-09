<script setup>
import {useRouter} from 'vue-router'

</script>

<template>
  <nav class="left-nav">
    <router-link :to="{ name: 'about' }">About Us</router-link>

    <a href="#">Faculty &amp; Staff</a>

    <a href="#">Undergraduate Students</a>

    <a href="#">Graduate Students</a>

    <a href="#">Courses &amp; Syllabi</a>

    <a href="#">News &amp; Announcements</a>

    <a href="#">Friends &amp; Alumni</a>

    <a href="contact-us.html">Contact Us</a>

    <router-link :to=" { name: 'contact-us'}">Contact</router-link>


    <router-link v-for="(route, index) in useRouter().options.routes"
                 v-text="route.meta.prettyName"
                 :to="{ name: route.name }"/>

  </nav>
</template>

<style scoped>
nav.left-nav {
  margin: 20px 20px 0;

  a {
    display: block;
    text-transform: uppercase;
    font-size: 10px;
    color: var(--black);
    border-bottom: 2px solid var(--engDeptGreen);
    text-decoration: none;
    padding: 10px 0 10px 10px;

    &:hover {
      background-color: var(--engDeptGreen);
      color: #fff;
    }

    &.active {
      font-weight: bold;
      font-size: 12px;
    }
  }
}
</style>