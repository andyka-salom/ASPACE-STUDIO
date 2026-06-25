<template>
  <div>
    <!-- Custom Cursor -->
    <div class="cursor-dot" ref="cursorDot" />
    <div class="cursor-ring" ref="cursorRing" :class="{ expanded: cursorExpanded }" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// GA4 — replace G-XXXXXXXXXX with your Measurement ID
useHead({
  script: [
    {
      src: 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX',
      async: true,
    },
    {
      innerHTML: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX');
      `,
      type: 'text/javascript',
    },
  ],
})

const cursorDot = ref<HTMLElement | null>(null)
const cursorRing = ref<HTMLElement | null>(null)
const cursorExpanded = ref(false)

const mouseX = ref(0)
const mouseY = ref(0)
const ringX = ref(0)
const ringY = ref(0)

onMounted(() => {
  let animFrame: number

  const moveCursor = (e: MouseEvent) => {
    mouseX.value = e.clientX
    mouseY.value = e.clientY
    if (cursorDot.value) {
      cursorDot.value.style.left = `${e.clientX}px`
      cursorDot.value.style.top = `${e.clientY}px`
    }
  }

  const animateRing = () => {
    ringX.value += (mouseX.value - ringX.value) * 0.12
    ringY.value += (mouseY.value - ringY.value) * 0.12
    if (cursorRing.value) {
      cursorRing.value.style.left = `${ringX.value}px`
      cursorRing.value.style.top = `${ringY.value}px`
    }
    animFrame = requestAnimationFrame(animateRing)
  }

  const expandCursor = () => { cursorExpanded.value = true }
  const shrinkCursor = () => { cursorExpanded.value = false }

  window.addEventListener('mousemove', moveCursor)
  document.querySelectorAll('a, button, [data-cursor-expand]').forEach(el => {
    el.addEventListener('mouseenter', expandCursor)
    el.addEventListener('mouseleave', shrinkCursor)
  })
  animateRing()

  onUnmounted(() => {
    window.removeEventListener('mousemove', moveCursor)
    cancelAnimationFrame(animFrame)
  })
})
</script>
