<template>
  <div class="pt-20">
    <!-- Header -->
    <section class="py-24 md:py-32 px-8 md:px-16 border-b border-border">
      <div class="reveal mb-4">
        <span class="section-label">What We Offer</span>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
        <h1 class="reveal reveal-delay-1 display-heading text-5xl md:text-6xl lg:text-7xl">
          Services<br/>
          <em>& Process</em>
        </h1>
        <p class="reveal reveal-delay-2 body-text max-w-sm">
          Dari konsep awal hingga serah terima kunci, kami menyediakan layanan arsitektur dan desain yang komprehensif dengan standar premium.
        </p>
      </div>
    </section>

    <!-- Services List -->
    <section class="py-24 md:py-32 px-8 md:px-16">
      <div class="space-y-0">
        <div
          v-for="(service, i) in services"
          :key="service.title"
          class="reveal group border-b border-border py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:bg-gray-light -mx-8 md:-mx-16 px-8 md:px-16 transition-colors duration-300 cursor-pointer"
          :style="`transition-delay: ${i * 60}ms`"
          @click="activeService = activeService === i ? null : i"
        >
          <!-- Number -->
          <div class="md:col-span-1">
            <span class="font-display text-4xl text-gray-mid font-bold">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>

          <!-- Title & Icon -->
          <div class="md:col-span-4">
            <h3 class="display-heading text-2xl md:text-3xl">{{ service.title }}</h3>
          </div>

          <!-- Description -->
          <div class="md:col-span-5">
            <p class="body-text text-sm text-gray-mid">{{ service.desc }}</p>
            <Transition name="expand">
              <div v-if="activeService === i" class="mt-6">
                <ul class="space-y-2">
                  <li
                    v-for="item in service.deliverables"
                    :key="item"
                    class="flex items-center gap-3 font-body text-sm"
                  >
                    <span class="w-4 h-px bg-primary shrink-0" />
                    {{ item }}
                  </li>
                </ul>
              </div>
            </Transition>
          </div>

          <!-- Toggle -->
          <div class="md:col-span-2 flex justify-end">
            <span
              class="w-8 h-8 border border-border flex items-center justify-center text-gray-mid group-hover:border-primary group-hover:text-primary transition-all duration-300"
              :class="activeService === i ? 'bg-primary text-white border-primary rotate-45' : ''"
              style="transition: all 0.3s ease"
            >
              +
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Process -->
    <section class="py-24 md:py-32 bg-primary text-white px-8 md:px-16">
      <div class="mb-16">
        <div class="reveal mb-4">
          <span class="section-label text-white/40">How We Work</span>
        </div>
        <h2 class="reveal reveal-delay-1 display-heading text-white text-4xl md:text-5xl">Our Process</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
        <div
          v-for="(step, i) in process"
          :key="step.title"
          class="reveal border-l border-white/10 pl-8 py-8"
          :style="`transition-delay: ${i * 100}ms`"
        >
          <div class="mb-6">
            <span class="font-display text-6xl font-bold text-white/10">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3 class="font-display text-xl text-white mb-3">{{ step.title }}</h3>
          <p class="font-body text-sm text-white/50 leading-relaxed">{{ step.desc }}</p>
          <div class="mt-4 text-white/30 text-xs font-body tracking-wide">{{ step.duration }}</div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 md:py-32 px-8 md:px-16 text-center">
      <div class="max-w-2xl mx-auto">
        <div class="reveal mb-4">
          <span class="section-label">Ready to Begin?</span>
        </div>
        <h2 class="reveal reveal-delay-1 display-heading text-4xl md:text-5xl mb-8">
          Let's discuss<br/>your project.
        </h2>
        <p class="reveal reveal-delay-2 body-text mb-10">
          Konsultasi pertama gratis. Ceritakan visi Anda dan kami akan menemukan solusi terbaik bersama.
        </p>
        <div class="reveal reveal-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" class="btn-primary">
            Schedule Consultation <span>→</span>
          </NuxtLink>
          <a href="https://wa.me/6281234567890" target="_blank" class="btn-outline">
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useReveal()

useSeoMeta({
  title: 'Services — ASPACE STUDIO',
  description: 'Layanan arsitektur dan desain komprehensif: dari konsep hingga konstruksi.',
})

const activeService = ref<number | null>(null)

const services = [
  {
    title: 'Architectural Design',
    desc: 'Desain arsitektur menyeluruh — dari ideasi konsep, pengembangan skematik, hingga gambar kerja detail yang siap dibangun.',
    deliverables: ['Concept Design', 'Schematic Design', 'Design Development', 'Construction Documents', 'Building Permit Drawings'],
  },
  {
    title: 'Interior Design',
    desc: 'Menciptakan interior yang harmonis dan personal, mengintegrasikan fungsi dengan estetika yang mencerminkan jiwa penghuni.',
    deliverables: ['Spatial Planning', 'Material & Finish Selection', 'Furniture Design', 'Lighting Design', '3D Visualization'],
  },
  {
    title: 'Urban Planning',
    desc: 'Perencanaan kawasan perkotaan berwawasan ke depan yang menciptakan komunitas berkelanjutan dan berkeadilan.',
    deliverables: ['Site Analysis', 'Master Plan', 'Zoning Strategy', 'Community Engagement', 'Regulatory Compliance'],
  },
  {
    title: 'Landscape Design',
    desc: 'Merancang ruang luar yang menjadi perpanjangan alami dari arsitektur, memperkaya kualitas hidup penggunanya.',
    deliverables: ['Landscape Concept', 'Planting Plan', 'Hardscape Design', 'Water Feature Design', 'Outdoor Lighting'],
  },
  {
    title: 'Project Management',
    desc: 'Pengawasan dan koordinasi proyek end-to-end, memastikan kualitas, anggaran, dan jadwal terpenuhi dengan sempurna.',
    deliverables: ['Project Scheduling', 'Budget Control', 'Contractor Coordination', 'Site Supervision', 'Quality Assurance'],
  },
  {
    title: 'Consultation',
    desc: 'Layanan konsultasi ahli untuk membantu Anda membuat keputusan desain dan investasi properti yang tepat.',
    deliverables: ['Feasibility Study', 'Design Review', 'Code Compliance Check', 'Investment Advisory', 'Due Diligence'],
  },
]

const process = [
  { title: 'Discovery', desc: 'Memahami kebutuhan, visi, dan konteks proyek melalui diskusi mendalam dengan klien.', duration: 'Week 1–2' },
  { title: 'Concept', desc: 'Mengembangkan konsep desain awal yang menjadi fondasi seluruh proyek.', duration: 'Week 3–5' },
  { title: 'Development', desc: 'Menyempurnakan desain ke tingkat detail teknis dan estetika yang optimal.', duration: 'Week 6–12' },
  { title: 'Delivery', desc: 'Pengawasan konstruksi dan serah terima proyek yang selesai dengan standar sempurna.', duration: 'Month 4+' },
]
</script>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: opacity 0.3s ease, max-height 0.4s ease;
  max-height: 300px;
  overflow: hidden;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
