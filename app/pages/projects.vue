<template>
  <div class="pt-20">
    <!-- Header -->
    <section class="py-24 md:py-32 px-8 md:px-16 border-b border-border">
      <div class="reveal mb-4">
        <span class="section-label">Our Portfolio</span>
      </div>
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <h1 class="reveal reveal-delay-1 display-heading text-5xl md:text-6xl lg:text-7xl">
          Selected<br/>Projects
        </h1>
        <p class="reveal reveal-delay-2 body-text max-w-sm">
          Koleksi karya terpilih yang mencerminkan dedikasi kami terhadap keunggulan desain dan inovasi arsitektur.
        </p>
      </div>
    </section>

    <!-- Filter -->
    <section class="sticky top-20 z-40 bg-bg/95 backdrop-blur-sm border-b border-border px-8 md:px-16 py-4">
      <div class="flex items-center gap-6 overflow-x-auto no-scrollbar">
        <button
          v-for="cat in categories"
          :key="cat"
          class="section-label whitespace-nowrap pb-1 border-b transition-all duration-300"
          :class="activeCategory === cat
            ? 'text-primary border-primary'
            : 'text-gray-mid border-transparent hover:text-primary hover:border-gray-mid'"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="py-16 px-8 md:px-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(project, i) in filteredProjects"
          :key="project.title"
          class="reveal group cursor-pointer"
          :class="project.featured ? 'md:col-span-2 lg:col-span-2' : ''"
          :style="`transition-delay: ${(i % 6) * 60}ms`"
        >
          <div
            class="relative overflow-hidden bg-gray-light"
            :class="project.featured ? 'aspect-[16/7]' : 'aspect-square'"
          >
            <!-- SVG architectural placeholder -->
            <div class="absolute inset-0 flex items-center justify-center p-10">
              <svg viewBox="0 0 600 400" fill="none" class="w-full h-full opacity-15 group-hover:opacity-25 transition-opacity duration-600">
                <!-- Rotating architectural forms per index -->
                <rect :x="50 + (i % 3) * 30" y="80" :width="500 - (i % 3) * 60" height="280" stroke="#000" :stroke-width="1 + (i % 2) * 0.5"/>
                <rect :x="100 + (i % 4) * 20" y="150" :width="80 + (i % 3) * 20" :height="100 + (i % 2) * 30" stroke="#000" stroke-width="1"/>
                <rect :x="220 + (i % 3) * 15" y="150" :width="80 + (i % 2) * 20" :height="100 + (i % 3) * 30" stroke="#000" stroke-width="1"/>
                <rect :x="350 + (i % 2) * 10" y="150" :width="80" :height="100 + (i % 4) * 15" stroke="#000" stroke-width="1"/>
                <line x1="0" y1="360" x2="600" y2="360" stroke="#000" stroke-width="1"/>
              </svg>
            </div>
            <div class="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-600" />

            <!-- Category badge -->
            <div class="absolute top-5 left-5">
              <span class="bg-white/90 px-3 py-1 section-label text-[10px]">{{ project.category }}</span>
            </div>

            <!-- Hover overlay -->
            <div class="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-primary/80 to-transparent">
              <p class="section-label text-white/60">{{ project.location }}</p>
              <h3 class="font-display text-lg text-white mt-1">{{ project.title }}</h3>
            </div>
          </div>

          <div class="mt-5 flex items-start justify-between">
            <div>
              <span class="section-label block mb-1 text-gray-mid">{{ project.year }} — {{ project.category }}</span>
              <h3 class="font-display text-lg md:text-xl font-medium group-hover:text-gray-mid transition-colors duration-300">
                {{ project.title }}
              </h3>
              <p class="font-body text-xs text-gray-mid mt-1">{{ project.location }}</p>
            </div>
            <span class="text-gray-mid group-hover:text-primary transition-all duration-300 group-hover:translate-x-2 inline-block mt-1">→</span>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div v-if="filteredProjects.length === 0" class="py-24 text-center">
        <p class="body-text text-gray-mid">Tidak ada proyek dalam kategori ini.</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useReveal()

useSeoMeta({
  title: 'Projects — ASPACE STUDIO',
  description: 'Koleksi proyek arsitektur dan desain terpilih dari ASPACE STUDIO.',
})

const categories = ['All', 'Residential', 'Commercial', 'Cultural', 'Hospitality', 'Urban']
const activeCategory = ref('All')

const projects = [
  { title: 'Rumah Bambu Nusantara', category: 'Residential', year: '2024', location: 'Bali, Indonesia', featured: true },
  { title: 'Menara Biru Office Complex', category: 'Commercial', year: '2023', location: 'Jakarta, Indonesia', featured: false },
  { title: 'Museum Seni Kontemporer', category: 'Cultural', year: '2023', location: 'Yogyakarta, Indonesia', featured: false },
  { title: 'Villa Tebing Uluwatu', category: 'Hospitality', year: '2023', location: 'Bali, Indonesia', featured: true },
  { title: 'Sentra Bisnis Sudirman', category: 'Commercial', year: '2022', location: 'Jakarta, Indonesia', featured: false },
  { title: 'Hunian Tepi Danau', category: 'Residential', year: '2022', location: 'Bandung, Indonesia', featured: false },
  { title: 'Galeri Kota Tua', category: 'Cultural', year: '2022', location: 'Jakarta, Indonesia', featured: false },
  { title: 'Kawasan Wisata Bromo', category: 'Urban', year: '2021', location: 'Jawa Timur, Indonesia', featured: false },
  { title: 'Apartemen Mewah Sudirman', category: 'Residential', year: '2021', location: 'Jakarta, Indonesia', featured: false },
]

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') return projects
  return projects.filter(p => p.category === activeCategory.value)
})

watch(activeCategory, () => {
  nextTick(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.remove('visible')
      setTimeout(() => el.classList.add('visible'), 50)
    })
  })
})
</script>
