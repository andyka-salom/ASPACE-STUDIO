<template>
  <header
    ref="navEl"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-600"
    :class="scrolled ? 'bg-white/95 backdrop-blur-sm border-b border-border' : 'bg-transparent'"
  >
    <nav class="flex items-center justify-between px-8 md:px-16 h-20">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3 group" data-cursor-expand>
        <div class="w-8 h-8 relative">
          <svg viewBox="0 0 40 40" fill="none" class="w-full h-full">
            <rect width="40" height="40" fill="#000"/>
            <polygon points="20,8 34,32 6,32" fill="none" stroke="white" stroke-width="2.5"/>
            <line x1="20" y1="20" x2="20" y2="32" stroke="white" stroke-width="2.5"/>
          </svg>
        </div>
        <div>
          <span class="font-display font-bold text-sm tracking-widest uppercase block leading-none">ASPACE</span>
          <span class="font-body text-[10px] tracking-ultra uppercase text-gray-mid block mt-0.5">STUDIO</span>
        </div>
      </NuxtLink>

      <!-- Desktop Nav -->
      <ul class="hidden md:flex items-center gap-10">
        <li v-for="link in navLinks" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="section-label hover:text-primary transition-colors duration-300 relative group"
            active-class="text-primary"
          >
            {{ link.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-400" />
          </NuxtLink>
        </li>
      </ul>

      <!-- CTA -->
      <div class="hidden md:flex items-center gap-6">
        <a
          href="https://wa.me/6281234567890?text=Halo%20ASPACE%20STUDIO"
          target="_blank"
          class="btn-primary text-[10px] py-3 px-6"
          data-cursor-expand
        >
          Konsultasi Gratis
          <span>→</span>
        </a>
      </div>

      <!-- Mobile menu toggle -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-2"
        @click="mobileOpen = !mobileOpen"
        data-cursor-expand
        aria-label="Toggle menu"
      >
        <span
          class="w-6 h-px bg-primary transition-all duration-300"
          :class="mobileOpen ? 'rotate-45 translate-y-2.5' : ''"
        />
        <span
          class="w-6 h-px bg-primary transition-all duration-300"
          :class="mobileOpen ? 'opacity-0' : ''"
        />
        <span
          class="w-6 h-px bg-primary transition-all duration-300"
          :class="mobileOpen ? '-rotate-45 -translate-y-2.5' : ''"
        />
      </button>
    </nav>

    <!-- Mobile Menu -->
    <Transition name="mobile-menu">
      <div v-if="mobileOpen" class="md:hidden bg-white border-t border-border px-8 py-8">
        <ul class="flex flex-col gap-6 mb-8">
          <li v-for="link in navLinks" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="section-label text-base hover:text-primary block"
              @click="mobileOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          class="btn-primary w-full justify-center"
        >
          Konsultasi Gratis →
        </a>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const navEl = ref<HTMLElement | null>(null)
const scrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

onMounted(() => {
  const onScroll = () => {
    scrolled.value = window.scrollY > 40
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})
</script>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
