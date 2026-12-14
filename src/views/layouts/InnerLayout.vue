<script setup>

import BottomNav from "@/components/BottomNav.vue";
import TopNav from "@/components/TopNav.vue";
import LeftNav from "@/components/LeftNav.vue";
</script>

<template>
  <section class="container">

    <header>

      <router-link :to="{ name: 'home' }">
        <img src="../../assets/files/historyHeader.gif" alt="U of U History Department banner">
      </router-link>

      <img src="../../assets/files/histBooks01.jpg" alt="Books on table">
    </header>

    <section class="middle">
      <div class="left-side">

        <left-nav/>

        <div class="login-links">
          <img src="../../assets/files/login-humis.gif" alt="Login HUMIS"/>
          <img src="../../assets/files/login-cis.gif" alt="Login CIS"/>
        </div>
      </div>

      <section class="inner">

        <nav class="drop-down-menu">
          Navigate:

          <label for="major-navigation">
            <select name="major-navigation" id="major-navigation">
              <option value="#">About Us</option>
              <option value="#">Faculty &amp; Staff</option>
              <option value="#">Undergraduate Students</option>
              <option value="#">Graduate Students</option>
              <option value="#">Courses &amp; Syllabi</option>
              <option value="#">News &amp; Announcements</option>
              <option value="#">Friends &amp; Alumni</option>
              <option value="#">Contact Us</option>
            </select>
          </label>
        </nav>

        <top-nav/>

        <main>
          <slot></slot>
        </main>

        <bottom-nav/>

      </section>
    </section>


    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

  </section>

</template>

<style scoped>
section.container {
  background-color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  max-width: 780px;

  header {
    img {
      width: 100%;
      display: block;
    }
  }

  section.middle {
    /*height: 100%;*/
    display: flex;
    flex-direction: column;

    div.left-side {
      display: none;
    }

    section.inner {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      /*height: 100%;*/

      nav.drop-down-menu {
        display: flex;
        gap: 20px;
        justify-content: center;
        background-color: var(--grey-light);
        padding: 20px 10px;
        order: -1;

        label {
          display: flex;

          select {
            width: 100%;
          }
        }
      }

      main {
        padding: 30px;

        h5 {
          font-size: 20px;
          font-weight: lighter;
          color: var(--engDeptGreen);
          text-transform: uppercase;
          padding: 10px 0 10px 0;

        }
      }
    }
  }

  footer {
    color: white;
    background-color: var(--engDeptGreen);
    text-align: center;
    padding: 10px;
    font-size: 10px;
  }


  /* Tablet and up overrides */
  @media screen and (width >= 600px) {
    section.middle {
      flex-direction: row;

      div.left-side {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 30%;
        background-color: var(--grey-light);
        border-right: 2px solid var(--green-light);
        padding-bottom: 20px;

        div.login-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
      }

      section.inner {
        width: 70%;

        nav.drop-down-menu {
          display: none;
        }

        nav{
          justify-content: flex-end;
        }

        main {
          min-height: 500px;
        }
      }
    }
  }
}
</style>