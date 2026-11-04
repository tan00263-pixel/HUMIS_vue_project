<script setup>

import BottomNav from "@/components/BottomNav.vue";
</script>

<template>
  <div class="container">

    <header>
      <img src="@/assets/files/historyHome.gif" alt="U of U History Department logo">
      <img src="@/assets/files/histHomepic.jpg" alt="bookshelf">
    </header>

    <section class="middle">
      <nav>
        <a href="#">Campus directory</a>
        <a href="#">Department calendar</a>
        <a href="contact-us.html">Contact Us</a>
        <a href="#">
          <img src="@/assets/files/u_small.gif" alt="U of U logo"/> </a>
      </nav>

      <nav class="drop-down-menu">
        <label for="major-navigation">
          <select name="major-navigation" id="major-navigation">
            <option value="">About Us</option>
            <option value="">Faculty &amp; Staff</option>
            <option value="">Undergraduate Students</option>
            <option value="">Graduate Students</option>
            <option value="">Courses &amp; Syllabi</option>
            <option value="">News &amp; Announcements</option>
            <option value="">Friends &amp; Alumni</option>
            <option value="">Contact Us</option>
          </select>
        </label>
      </nav>

      <div class="green-box">
        <aside class="left-side">
          <nav class="left-nav">
            <a href="about-us.html"> About Us</a>
            <a href="#">Faculty &amp; Staff</a>
            <a href="#">Undergraduate Students</a>
            <a href="#">Graduate Students</a>
            <a href="#">Courses &amp; Syllabi</a>
            <a href="#">News &amp; Announcements</a>
            <a href="#">Friends &amp; Alumni</a>
            <a href="contact-us.html">Contact Us</a>
          </nav>

          <div class="links">
            <a href="#">
              <img src="@/assets/files/login-humis.gif" alt="Log in to HUMIS"/>
            </a>

            <a href="#">
              <img src="@/assets/files/login-cis.gif" alt="Login to CIS"/>
            </a>
          </div>

        </aside>

        <main>
          <img src="@/assets/files/women_w_pottery.jpg" alt="women w pottery">

          <h1> NEWS &amp; ANNOUNCEMENTS</h1>

          <p>The History of Women & Gender in Mexico: Met wismodo lestrud mod ent lum dit
            nim iure erostis nos nulpute ming ea conse molore dipis nullutem numsan velis nisi blaor
            sequis nulputem quat ilit wismolortis ad dunt lutat eliquisl utat vulla conulla faccum vel
            inibh erci tie conulla feummod dolor aut accumsan vel esequisi bla adio odolorting erosto
            cor iriustie commod minciliquate tatum vero odipit, vulla feuisis molore tat, sim dit alis
          </p>

          <h2> > > more news &amp; announcements </h2>

        </main>

        <div style="clear: both;"></div>
      </div>

      <bottom-nav/>

    </section>

    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

  </div>
</template>

<style scoped>

  div.container {
    min-width: 390px;
    max-width: 780px;
    margin: 0 auto;
    background-color: white;

    header {
      img {
        display: block;
        width: 100%;
      }
    }

    section.middle {
      padding: 10px;
      min-height: 500px;
      background-image: url(@/assets/files/uofu_medallion_rt.gif);
      background-repeat: no-repeat;
      background-position: bottom right;
    }

    div.green-box {
      min-height: 550px;
      background-color: #C8CAAF;
      padding: 10px;
      margin: 10px 0 80px;
      border-radius: 10px;

      aside {
        &.left-side {
          display: none;
        }
      }

      main {
        background-color: #fff;
        padding: 10px;

        img {
          width: 100%;
        }
      }

      div.links {
        display: flex;
        flex-direction: column;
        margin-top: 50px;
        position: absolute;
        bottom: 175px;


      }
    }

    footer {
      background-color: #676E3D;
      text-align: center;
      color: white;
      font-size: 10px;
      padding: 10px;
    }

    /* Tablet and up overrides*/
    @media screen and (width >= 600px) {
      /* A breakpoint*/
      section.middle {
        > nav { /* nav child */

          &.drop-down-menu {
            display: none;
          }
        }

        div.green-box {
          padding: 20px 30px;

          aside {
            &.left-side {
              display: block;
              float: left;
              width: 33%;

              nav {
                a {
                  display: block;
                  text-transform: uppercase;
                  font-size: 10px;
                  color: #000;
                  border-bottom: 2px solid var(--engDeptGreen);
                  text-decoration: none;
                  padding: 10px 0 10px 10px;

                  &:hover {
                    background-color: var(--engDeptGreen);
                    color: #fff;
                  }

                }

              }
            }
          }

          main {
            float: right;
            width: 60%;
          }
        }
      }
    }
  }

</style>