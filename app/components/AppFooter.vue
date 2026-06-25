<template>
  <footer class="bg-primary text-white">
    <!-- Top Section -->
    <div class="px-8 md:px-16 pt-20 pb-12 border-b border-white/10">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
        <!-- Brand -->
        <div class="md:col-span-4">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-8 h-8">
              <svg viewBox="0 0 40 40" fill="none" class="w-full h-full">
                <rect width="40" height="40" fill="white"/>
                <polygon points="20,8 34,32 6,32" fill="none" stroke="black" stroke-width="2.5"/>
                <line x1="20" y1="20" x2="20" y2="32" stroke="black" stroke-width="2.5"/>
              </svg>
            </div>
            <div>
              <span class="font-display font-bold text-sm tracking-widest uppercase block leading-none">ASPACE</span>
              <span class="font-body text-[10px] tracking-ultra uppercase text-white/50 block mt-0.5">STUDIO</span>
            </div>
          </div>
          <p class="font-body text-white/60 text-sm leading-relaxed max-w-xs">
            Merancang ruang yang fungsional, estetis, dan berkelanjutan. Setiap desain adalah solusi yang terinspirasi dari kebutuhan klien dan konteks lingkungan.
          </p>
          <div class="flex items-center gap-1 mt-6 text-white/40 text-xs tracking-widest uppercase font-body">
            <span>Think</span>
            <span class="mx-2">•</span>
            <span>Design</span>
            <span class="mx-2">•</span>
            <span>Build</span>
          </div>
        </div>

        <!-- Navigation -->
        <div class="md:col-span-2 md:col-start-6">
          <p class="section-label text-white/40 mb-6">Navigation</p>
          <ul class="space-y-3">
            <li v-for="link in navLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="font-body text-sm text-white/70 hover:text-white transition-colors duration-300"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div class="md:col-span-2">
          <p class="section-label text-white/40 mb-6">Services</p>
          <ul class="space-y-3">
            <li v-for="s in services" :key="s">
              <span class="font-body text-sm text-white/70">{{ s }}</span>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="md:col-span-3 md:col-start-10">
          <p class="section-label text-white/40 mb-6">Contact</p>
          <div class="space-y-4">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              class="flex items-center gap-3 font-body text-sm text-white/70 hover:text-white transition-colors duration-300 group"
            >
              <span class="w-8 h-px bg-white/30 group-hover:bg-white transition-colors" />
              +62 812-3456-7890
            </a>
            <a
              href="mailto:hello@aspacestudio.com"
              class="flex items-center gap-3 font-body text-sm text-white/70 hover:text-white transition-colors duration-300 group"
            >
              <span class="w-8 h-px bg-white/30 group-hover:bg-white transition-colors" />
              hello@aspacestudio.com
            </a>
            <p class="flex items-start gap-3 font-body text-sm text-white/70">
              <span class="w-8 h-px bg-white/30 mt-3 shrink-0" />
              Jakarta, Indonesia
            </p>
          </div>

          <!-- Social Links -->
          <div class="flex items-center gap-6 mt-8">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              class="section-label text-white/40 hover:text-white transition-colors duration-300"
            >
              {{ social.label }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="px-8 md:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="font-body text-xs text-white/30 tracking-wide">
        © {{ new Date().getFullYear() }} ASPACE STUDIO. All rights reserved.
      </p>
      <p class="font-body text-xs text-white/30 tracking-wide">
        www.aspacestudio.com
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

const services = [
  'Architectural Design',
  'Interior Design',
  'Urban Planning',
  'Landscape Design',
  'Project Management',
]

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/aspacestudio' },
  { label: 'Behance', href: 'https://behance.net/aspacestudio' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/aspacestudio' },
]
</script>
