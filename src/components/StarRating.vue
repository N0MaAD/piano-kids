<script setup>
defineProps({
  rating: { type: Number, default: 0 },
})
</script>

<template>
  <div class="star-rating">
    <span
      v-for="i in 5"
      :key="i"
      class="star"
      :class="{ filled: i <= rating }"
      :style="{ animationDelay: (i - 1) * 0.15 + 's' }"
    >
      &#9733;
    </span>
  </div>
</template>

<style scoped>
.star-rating {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin: 10px 0;
}

.star {
  font-size: 42px;
  color: #ddd;
  animation: star-in 0.4s ease both;
}

.star.filled {
  color: #EF9F27;
}

@keyframes star-in {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
