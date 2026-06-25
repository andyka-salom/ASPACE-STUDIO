<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-screen flex flex-col justify-end overflow-hidden bg-bg">
      <!-- Vertical label left -->
      <div class="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 hidden lg:block">
        <span class="section-label tracking-ultra">Architecture & Design</span>
      </div>

      <!-- Main hero content -->
      <div class="relative z-10 px-8 md:px-16 pb-20 pt-40">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <!-- Big heading -->
          <div class="lg:col-span-8">
            <div class="reveal mb-6">
              <span class="section-label">Est. 2018 — Jakarta, Indonesia</span>
            </div>
            <h1 class="reveal reveal-delay-1 display-heading text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] mb-8">
              Space.<br/>
              <em class="text-gray-mid not-italic">Refined.</em>
            </h1>
            <div class="reveal reveal-delay-2 flex items-center gap-4 mb-10">
              <div class="h-line" />
              <p class="font-body text-sm text-gray-mid tracking-widest uppercase">Think • Design • Build</p>
            </div>
          </div>

          <!-- Right column: descriptor + CTA -->
          <div class="lg:col-span-4 flex flex-col items-start lg:items-end gap-8">
            <p class="reveal reveal-delay-2 body-text text-sm max-w-xs lg:text-right">
              Studio arsitektur premium yang merancang ruang fungsional, estetis, dan berkelanjutan — terinspirasi dari kebutuhan klien dan konteks lingkungan.
            </p>
            <div class="reveal reveal-delay-3 flex gap-4">
              <NuxtLink to="/projects" class="btn-primary">
                View Projects <span>→</span>
              </NuxtLink>
              <NuxtLink to="/about" class="btn-outline">
                About Us
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Abstract architectural SVG accent -->
      <div class="absolute right-0 top-20 w-1/2 h-[80vh] overflow-hidden opacity-10 pointer-events-none">
        <svg viewBox="0 0 600 800" class="w-full h-full" fill="none">
          <line x1="0" y1="800" x2="600" y2="0" stroke="#000" stroke-width="1"/>
          <line x1="100" y1="800" x2="600" y2="100" stroke="#000" stroke-width="0.5"/>
          <line x1="200" y1="800" x2="600" y2="200" stroke="#000" stroke-width="0.5"/>
          <rect x="150" y="200" width="300" height="400" stroke="#000" stroke-width="1"/>
          <rect x="220" y="350" width="160" height="250" stroke="#000" stroke-width="0.8"/>
          <line x1="150" y1="200" x2="300" y2="100" stroke="#000" stroke-width="1"/>
          <line x1="450" y1="200" x2="300" y2="100" stroke="#000" stroke-width="1"/>
        </svg>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 right-16 flex flex-col items-center gap-3">
        <div class="w-px h-16 bg-border overflow-hidden">
          <div class="w-full h-1/2 bg-primary animate-scroll-line" />
        </div>
        <span class="section-label" style="writing-mode: vertical-rl">Scroll</span>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="border-y border-border py-8 px-8 md:px-16">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div v-for="stat in stats" :key="stat.label" class="reveal text-center md:text-left">
          <p class="display-heading text-3xl md:text-4xl">{{ stat.value }}</p>
          <p class="section-label mt-1">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- About Teaser -->
    <section class="py-24 md:py-32 px-8 md:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div class="lg:col-span-5">
          <div class="reveal mb-4">
            <span class="section-label">Our Philosophy</span>
          </div>
          <h2 class="reveal reveal-delay-1 display-heading text-4xl md:text-5xl lg:text-6xl mb-8">
            Architecture<br/>as a<br/><em>living art.</em>
          </h2>
          <p class="reveal reveal-delay-2 body-text mb-8 max-w-sm">
            Kami percaya bahwa setiap ruang memiliki cerita. ASPACE STUDIO hadir untuk menulis cerita itu — dengan presisi, keindahan, dan makna yang bertahan melampaui waktu.
          </p>
          <NuxtLink to="/about" class="reveal reveal-delay-3 btn-outline">
            Learn More <span>→</span>
          </NuxtLink>
        </div>
        <div class="lg:col-span-7 relative">
          <!-- Architectural illustration placeholder -->
          <div class="reveal reveal-delay-1 relative aspect-[4/3] bg-gray-light overflow-hidden group">
            <div class="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 800 600" fill="none" class="w-full h-full p-12 opacity-20 group-hover:opacity-30 transition-opacity duration-600">
                <!-- Minimalist building facade -->
                <rect x="100" y="200" width="600" height="350" stroke="#000" stroke-width="2"/>
                <rect x="150" y="280" width="80" height="120" stroke="#000" stroke-width="1.5"/>
                <rect x="280" y="280" width="80" height="120" stroke="#000" stroke-width="1.5"/>
                <rect x="410" y="280" width="80" height="120" stroke="#000" stroke-width="1.5"/>
                <rect x="540" y="280" width="80" height="120" stroke="#000" stroke-width="1.5"/>
                <rect x="310" y="400" width="180" height="150" stroke="#000" stroke-width="1.5"/>
                <line x1="100" y1="200" x2="400" y2="100" stroke="#000" stroke-width="1.5"/>
                <line x1="700" y1="200" x2="400" y2="100" stroke="#000" stroke-width="1.5"/>
                <line x1="0" y1="550" x2="800" y2="550" stroke="#000" stroke-width="1"/>
                <line x1="50" y1="550" x2="50" y2="580" stroke="#000" stroke-width="1"/>
                <line x1="750" y1="550" x2="750" y2="580" stroke="#000" stroke-width="1"/>
              </svg>
            </div>
            <div class="img-overlay" />
            <div class="absolute bottom-6 left-6">
              <p class="text-xs tracking-widest uppercase font-body text-primary/50">Jakarta Office Tower</p>
            </div>
          </div>
          <!-- Accent box -->
          <div class="absolute -bottom-6 -right-6 w-48 h-48 bg-primary flex items-center justify-center">
            <div class="text-white text-center">
              <p class="font-display text-3xl font-bold">7+</p>
              <p class="section-label text-white/60 mt-1">Years of<br/>Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-24 md:py-32 bg-primary text-white px-8 md:px-16">
      <div class="mb-16">
        <div class="reveal mb-4">
          <span class="section-label text-white/40">What We Do</span>
        </div>
        <h2 class="reveal reveal-delay-1 display-heading text-white text-4xl md:text-5xl lg:text-6xl">
          Our Services
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
        <div
          v-for="(service, i) in services"
          :key="service.title"
          class="reveal bg-primary p-10 group hover:bg-secondary transition-colors duration-400 cursor-pointer"
          :style="`transition-delay: ${i * 60}ms`"
        >
          <div class="mb-6">
            <span class="font-display text-5xl text-white/20 font-bold group-hover:text-white/40 transition-colors duration-400">
              {{ String(i + 1).padStart(2, '0') }}
            </span>
          </div>
          <h3 class="font-display text-xl text-white mb-3">{{ service.title }}</h3>
          <p class="font-body text-sm text-white/50 leading-relaxed mb-6">{{ service.desc }}</p>
          <NuxtLink to="/services" class="section-label text-white/40 hover:text-white transition-colors duration-300 flex items-center gap-2">
            Learn more <span class="group-hover:translate-x-2 transition-transform duration-300 inline-block">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Featured Projects -->
    <section class="py-24 md:py-32 px-8 md:px-16">
      <div class="flex items-end justify-between mb-16">
        <div>
          <div class="reveal mb-4">
            <span class="section-label">Selected Work</span>
          </div>
          <h2 class="reveal reveal-delay-1 display-heading text-4xl md:text-5xl">Featured Projects</h2>
        </div>
        <NuxtLink to="/projects" class="reveal hidden md:flex btn-outline">
          All Projects <span>→</span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          v-for="(project, i) in featuredProjects"
          :key="project.title"
          class="reveal group cursor-pointer"
          :class="i === 0 ? 'md:col-span-2' : ''"
        >
          <NuxtLink :to="`/projects`">
            <div
              class="relative overflow-hidden bg-gray-light"
              :class="i === 0 ? 'aspect-[16/7]' : 'aspect-[4/3]'"
            >
              <!-- SVG placeholder for project image -->
              <div class="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 800 500" fill="none" class="w-full h-full p-8 md:p-16 opacity-15 group-hover:opacity-25 transition-all duration-800">
                  <g v-if="i === 0">
                    <!-- Large residential -->
                    <rect x="50" y="150" width="700" height="300" stroke="#000" stroke-width="1.5"/>
                    <rect x="50" y="50" width="200" height="400" stroke="#000" stroke-width="1.5"/>
                    <rect x="80" y="180" width="60" height="80" stroke="#000" stroke-width="1"/>
                    <rect x="80" y="300" width="60" height="80" stroke="#000" stroke-width="1"/>
                    <rect x="180" y="180" width="40" height="80" stroke="#000" stroke-width="1"/>
                    <rect x="300" y="200" width="100" height="100" stroke="#000" stroke-width="1"/>
                    <rect x="450" y="200" width="100" height="100" stroke="#000" stroke-width="1"/>
                    <line x1="0" y1="450" x2="800" y2="450" stroke="#000" stroke-width="1"/>
                  </g>
                  <g v-else-if="i === 1">
                    <!-- Office complex -->
                    <rect x="200" y="100" width="400" height="350" stroke="#000" stroke-width="1.5"/>
                    <rect x="230" y="150" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="310" y="150" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="390" y="150" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="470" y="150" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="230" y="250" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="310" y="250" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="390" y="250" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="470" y="250" width="50" height="70" stroke="#000" stroke-width="1"/>
                    <rect x="300" y="370" width="200" height="80" stroke="#000" stroke-width="1.5"/>
                  </g>
                  <g v-else>
                    <!-- Museum -->
                    <polygon points="400,80 650,380 150,380" stroke="#000" stroke-width="1.5" fill="none"/>
                    <rect x="200" y="380" width="400" height="60" stroke="#000" stroke-width="1.5"/>
                    <line x1="400" y1="80" x2="400" y2="440" stroke="#000" stroke-width="1"/>
                    <rect x="330" y="300" width="140" height="80" stroke="#000" stroke-width="1"/>
                  </g>
                </svg>
              </div>
              <div class="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-600" />

              <!-- Project info overlay -->
              <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-primary/80 to-transparent">
                <span class="section-label text-white/60">{{ project.category }}</span>
                <h3 class="font-display text-xl text-white mt-1">{{ project.title }}</h3>
              </div>
            </div>
            <div class="mt-5 flex items-center justify-between">
              <div>
                <span class="section-label block mb-1">{{ project.category }}</span>
                <h3 class="font-display text-xl font-medium group-hover:text-gray-mid transition-colors duration-300">{{ project.title }}</h3>
              </div>
              <span class="text-gray-mid group-hover:text-primary transition-colors duration-300 group-hover:translate-x-2 inline-block transition-transform">→</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Testimonial -->
    <section class="py-24 md:py-32 px-8 md:px-16 bg-gray-light">
      <div class="max-w-4xl mx-auto text-center">
        <div class="reveal mb-8">
          <div class="w-12 h-px bg-primary mx-auto mb-8" />
          <blockquote class="font-display text-2xl md:text-3xl lg:text-4xl italic text-secondary leading-relaxed">
            "ASPACE STUDIO memahami visi kami dengan sempurna dan mengubahnya menjadi ruang yang jauh melampaui ekspektasi kami."
          </blockquote>
          <div class="mt-8">
            <p class="font-body text-sm font-medium">Budi Santoso</p>
            <p class="section-label mt-1">CEO, PT Sentosa Properti</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 md:py-32 px-8 md:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div class="reveal mb-4">
            <span class="section-label">Start a Project</span>
          </div>
          <h2 class="reveal reveal-delay-1 display-heading text-4xl md:text-5xl lg:text-6xl">
            Let's build<br/>
            <em>together.</em>
          </h2>
        </div>
        <div class="reveal reveal-delay-2">
          <p class="body-text mb-10 max-w-md">
            Ceritakan proyek impian Anda kepada kami. Tim ASPACE STUDIO siap merancang solusi arsitektur terbaik untuk mewujudkan visi Anda.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <NuxtLink to="/contact" class="btn-primary">
              Mulai Konsultasi <span>→</span>
            </NuxtLink>
            <a
              href="https://wa.me/6281234567890?text=Halo%20ASPACE%20STUDIO,%20saya%20ingin%20berkonsultasi"
              target="_blank"
              class="btn-outline"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useReveal()

useSeoMeta({
  title: 'ASPACE STUDIO — Architecture & Design',
  description: 'Studio arsitektur premium yang merancang ruang fungsional, estetis, dan berkelanjutan.',
})

const stats = [
  { value: '120+', label: 'Projects Completed' },
  { value: '7+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15+', label: 'Awards Won' },
]

const services = [
  { title: 'Architectural Design', desc: 'Desain arsitektur komprehensif dari konsep awal hingga gambar teknis yang siap dibangun.' },
  { title: 'Interior Design', desc: 'Menciptakan interior yang harmonis, fungsional, dan mencerminkan kepribadian klien.' },
  { title: 'Urban Planning', desc: 'Perencanaan kawasan perkotaan yang berkelanjutan dan berpusat pada manusia.' },
  { title: 'Landscape Design', desc: 'Mendesain ruang luar yang menyatu dengan alam dan mendukung kehidupan.' },
  { title: 'Project Management', desc: 'Manajemen proyek end-to-end dengan standar kualitas dan ketepatan waktu tertinggi.' },
  { title: 'Consultation', desc: 'Konsultasi arsitektur untuk membantu Anda membuat keputusan terbaik.' },
]

const featuredProjects = [
  { title: 'Rumah Bambu Nusantara', category: 'Residential', year: '2024' },
  { title: 'Menara Biru Office Complex', category: 'Commercial', year: '2023' },
  { title: 'Museum Seni Kontemporer', category: 'Cultural', year: '2023' },
]
</script>

<style scoped>
@keyframes scroll-line {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(200%); }
}
.animate-scroll-line {
  animation: scroll-line 2s ease-in-out infinite;
}
</style>
