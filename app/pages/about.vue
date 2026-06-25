<template>
  <div class="pt-20">
    <!-- Page Header -->
    <section class="py-24 md:py-32 px-8 md:px-16 border-b border-border">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div class="lg:col-span-7">
          <div class="reveal mb-6">
            <span class="section-label">About ASPACE STUDIO</span>
          </div>
          <h1 class="reveal reveal-delay-1 display-heading text-5xl md:text-6xl lg:text-7xl">
            We design<br/>
            <em>spaces that</em><br/>
            inspire.
          </h1>
        </div>
        <div class="lg:col-span-4 lg:col-start-9">
          <p class="reveal reveal-delay-2 body-text max-w-sm">
            Didirikan tahun 2018 di Jakarta, ASPACE STUDIO adalah studio arsitektur dan desain yang berkomitmen menciptakan ruang-ruang berkarakter dengan pendekatan kontekstual dan berkelanjutan.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission / Vision -->
    <section class="py-24 md:py-32 px-8 md:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <div>
          <div class="reveal mb-4">
            <span class="section-label">Our Mission</span>
          </div>
          <h2 class="reveal reveal-delay-1 display-heading text-3xl md:text-4xl mb-6">
            Merancang masa depan,<br/>satu ruang pada satu waktu.
          </h2>
          <p class="reveal reveal-delay-2 body-text">
            Kami hadir untuk membuktikan bahwa arsitektur yang baik bukan kemewahan eksklusif — melainkan kebutuhan yang dapat dicapai dengan pendekatan yang tepat. Setiap proyek kami perlakukan sebagai karya seni yang hidup dan fungsional.
          </p>
        </div>
        <div>
          <div class="reveal mb-4">
            <span class="section-label">Our Vision</span>
          </div>
          <h2 class="reveal reveal-delay-1 display-heading text-3xl md:text-4xl mb-6">
            Menjadi studio arsitektur paling dipercaya di Asia Tenggara.
          </h2>
          <p class="reveal reveal-delay-2 body-text">
            Dengan menggabungkan keahlian teknis, sensibilitas artistik, dan pemahaman mendalam tentang konteks lokal, kami bertujuan menciptakan warisan arsitektur yang bertahan dan menginspirasi generasi mendatang.
          </p>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="py-24 md:py-32 bg-primary text-white px-8 md:px-16">
      <div class="mb-16">
        <div class="reveal mb-4">
          <span class="section-label text-white/40">Core Values</span>
        </div>
        <h2 class="reveal reveal-delay-1 display-heading text-white text-4xl md:text-5xl">
          What drives us
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
        <div
          v-for="(value, i) in values"
          :key="value.title"
          class="reveal bg-primary p-10 group hover:bg-secondary transition-colors duration-400"
          :style="`transition-delay: ${i * 80}ms`"
        >
          <div class="mb-4 w-12 h-px bg-white/30 group-hover:bg-white transition-colors duration-400" />
          <h3 class="font-display text-2xl text-white mb-4">{{ value.title }}</h3>
          <p class="font-body text-sm text-white/50 leading-relaxed">{{ value.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="py-24 md:py-32 px-8 md:px-16">
      <div class="mb-16">
        <div class="reveal mb-4">
          <span class="section-label">The Team</span>
        </div>
        <h2 class="reveal reveal-delay-1 display-heading text-4xl md:text-5xl">
          Minds behind the spaces
        </h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(member, i) in team"
          :key="member.name"
          class="reveal group"
          :style="`transition-delay: ${i * 80}ms`"
        >
          <div class="aspect-[3/4] bg-gray-light mb-5 overflow-hidden relative">
            <div class="absolute inset-0 flex items-center justify-center">
              <!-- Silhouette placeholder -->
              <svg viewBox="0 0 200 270" fill="none" class="w-1/2 opacity-20">
                <circle cx="100" cy="70" r="45" stroke="#000" stroke-width="2"/>
                <path d="M20 270 Q20 160 100 160 Q180 160 180 270" stroke="#000" stroke-width="2" fill="none"/>
              </svg>
            </div>
            <div class="img-overlay" />
          </div>
          <h3 class="font-display text-lg font-medium">{{ member.name }}</h3>
          <p class="section-label mt-1">{{ member.role }}</p>
          <p class="font-body text-xs text-gray-mid mt-2 leading-relaxed">{{ member.bio }}</p>
        </div>
      </div>
    </section>

    <!-- Awards -->
    <section class="py-24 md:py-32 px-8 md:px-16 bg-gray-light">
      <div class="mb-16">
        <div class="reveal mb-4">
          <span class="section-label">Recognition</span>
        </div>
        <h2 class="reveal reveal-delay-1 display-heading text-4xl md:text-5xl">
          Awards & Recognition
        </h2>
      </div>
      <div class="space-y-0">
        <div
          v-for="(award, i) in awards"
          :key="award.title"
          class="reveal flex items-center justify-between py-6 border-b border-border group hover:bg-white -mx-2 px-2 transition-colors duration-300"
          :style="`transition-delay: ${i * 50}ms`"
        >
          <div class="flex items-center gap-8">
            <span class="font-display text-lg text-gray-mid font-medium w-12">{{ award.year }}</span>
            <h3 class="font-display text-lg md:text-xl font-medium">{{ award.title }}</h3>
          </div>
          <span class="section-label hidden md:block text-gray-mid">{{ award.org }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useReveal()

useSeoMeta({
  title: 'About — ASPACE STUDIO',
  description: 'Studio arsitektur premium yang berdedikasi merancang ruang yang terinspirasi, fungsional, dan berkelanjutan sejak 2018.',
})

const values = [
  { title: 'Context', desc: 'Setiap desain berangkat dari pemahaman mendalam tentang tempat, budaya, dan manusia yang mendiaminya.' },
  { title: 'Craft', desc: 'Keunggulan bukan hanya standar — ini adalah identitas kami dalam setiap detail dan keputusan desain.' },
  { title: 'Sustain', desc: 'Arsitektur yang baik adalah warisan. Kami merancang untuk hari ini dan masa depan planet kita.' },
  { title: 'Human', desc: 'Di pusat setiap proyek adalah manusia. Ruang yang baik memberdayakan, bukan hanya mengesankan.' },
]

const team = [
  { name: 'Rian Adityaputra', role: 'Principal Architect', bio: 'M.Arch ITB, 15 tahun pengalaman. Spesialisasi desain berkelanjutan.' },
  { name: 'Sari Dewi Lestari', role: 'Design Director', bio: 'Lulusan Delft University, ahli desain kontemporer Asia.' },
  { name: 'Benny Kurniawan', role: 'Senior Architect', bio: 'Fokus pada proyek komersial dan mixed-use development.' },
  { name: 'Laras Setiawati', role: 'Interior Lead', bio: 'Spesialis interior residential luxury dan hospitality design.' },
]

const awards = [
  { year: '2024', title: 'Best Residential Design of the Year', org: 'IAI Awards Indonesia' },
  { year: '2023', title: 'Sustainable Architecture Excellence', org: 'Green Building Council' },
  { year: '2023', title: 'Top 10 Architecture Studio Asia', org: 'Dezeen Awards' },
  { year: '2022', title: 'Innovation in Urban Design', org: 'ULI Indonesia' },
  { year: '2021', title: 'Best Commercial Project Jakarta', org: 'Property Awards Indonesia' },
  { year: '2020', title: 'Emerging Studio of the Year', org: 'ArchDaily Southeast Asia' },
]
</script>
