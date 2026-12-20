<script setup>
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import InnerLayout from "@/views/layouts/InnerLayout.vue";
</script>

<template>
  <InnerLayout>
<TwoColumnLayout>

  <template #right-side>
  <div class="image-container">
    <img src="@/assets/files/students-desk.png" alt="students sitting at desks">
  </div>

  <div class="content">
    <p>History lies at the center of a liberal arts education. History
      courses convey our collective knowledge of the human past
      and emphasize written and oral skills, analysis and critical
      thinking, and the ability to assess conflicting interpretations.
      These skills prepare students for the responsibilities of
      citizenship and cultivate an awareness of the complexities
      of life. History provides valuable preparation for careers
      in university and college teaching and research, primary
      and secondary education, law, government, public service,
      journalism, libraries and museums, international business,
      and medicine.</p>

    <h6> >> more reasons to study history</h6>
  </div>
  </template>


  </TwoColumnLayout>
  </InnerLayout>
</template>

<style scoped>
div.image-container{
 padding: 10px 10px 0 10px;

}
img{
  width: 100%;
  height: 100%;
  border-radius: 10px;

}
div.content{
  p{
    font-size: 11px;
  }
padding: 0 15px 15px 15px;
}


</style>