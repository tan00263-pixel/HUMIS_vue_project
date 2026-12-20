<script setup>
import studentsDesk from "@/assets/files/students-desk.png";
</script>

<template>
  <div class="image-container">
    <img :src="studentsDesk" alt="students sitting at desks">

    <p>
      History lies at the center of a liberal arts education. History
      courses convey our collective knowledge of the human past
      and emphasize written and oral skills, analysis and critical
      thinking, and the ability to assess conflicting interpretations.
      These skills prepare students for the responsibilities of
      citizenship and cultivate an awareness of the complexities
      of life. History provides valuable preparation for careers
      in university and college teaching and research, primary
      and secondary education, law, government, public service,
      journalism, libraries and museums, international business,
      and medicine.
    </p>

    <h6> >> more reasons to study history</h6>

  </div>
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

</style>