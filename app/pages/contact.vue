<template>
  <div class="pt-20">
    <!-- Header -->
    <section class="py-24 md:py-32 px-8 md:px-16 border-b border-border">
      <div class="reveal mb-4">
        <span class="section-label">Get In Touch</span>
      </div>
      <h1 class="reveal reveal-delay-1 display-heading text-5xl md:text-6xl lg:text-7xl">
        Let's talk<br/>
        <em>about your</em><br/>
        project.
      </h1>
    </section>

    <!-- Contact Grid -->
    <section class="py-24 md:py-32 px-8 md:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <!-- Form -->
        <div class="lg:col-span-7">
          <div class="reveal mb-8">
            <span class="section-label">Send a Message</span>
          </div>

          <div v-if="!submitted" class="space-y-6">
            <!-- Name -->
            <div class="reveal reveal-delay-1">
              <label class="section-label block mb-2">Full Name *</label>
              <input
                v-model="form.name"
                type="text"
                placeholder="Nama lengkap Anda"
                class="w-full bg-transparent border-b border-border py-4 font-body text-sm text-primary placeholder:text-gray-mid focus:outline-none focus:border-primary transition-colors duration-300"
              />
            </div>

            <!-- Email -->
            <div class="reveal reveal-delay-1">
              <label class="section-label block mb-2">Email Address *</label>
              <input
                v-model="form.email"
                type="email"
                placeholder="email@perusahaan.com"
                class="w-full bg-transparent border-b border-border py-4 font-body text-sm text-primary placeholder:text-gray-mid focus:outline-none focus:border-primary transition-colors duration-300"
              />
            </div>

            <!-- Phone -->
            <div class="reveal reveal-delay-2">
              <label class="section-label block mb-2">Phone Number</label>
              <input
                v-model="form.phone"
                type="tel"
                placeholder="+62 812-xxxx-xxxx"
                class="w-full bg-transparent border-b border-border py-4 font-body text-sm text-primary placeholder:text-gray-mid focus:outline-none focus:border-primary transition-colors duration-300"
              />
            </div>

            <!-- Service Type -->
            <div class="reveal reveal-delay-2">
              <label class="section-label block mb-2">Service Type *</label>
              <select
                v-model="form.service"
                class="w-full bg-transparent border-b border-border py-4 font-body text-sm text-primary focus:outline-none focus:border-primary transition-colors duration-300 appearance-none cursor-pointer"
              >
                <option value="" disabled>Pilih jenis layanan</option>
                <option v-for="s in serviceOptions" :key="s" :value="s">{{ s }}</option>
              </select>
            </div>

            <!-- Budget -->
            <div class="reveal reveal-delay-3">
              <label class="section-label block mb-2">Project Budget</label>
              <select
                v-model="form.budget"
                class="w-full bg-transparent border-b border-border py-4 font-body text-sm text-primary focus:outline-none focus:border-primary transition-colors duration-300 appearance-none cursor-pointer"
              >
                <option value="" disabled>Estimasi anggaran</option>
                <option v-for="b in budgetOptions" :key="b" :value="b">{{ b }}</option>
              </select>
            </div>

            <!-- Message -->
            <div class="reveal reveal-delay-3">
              <label class="section-label block mb-2">Project Brief *</label>
              <textarea
                v-model="form.message"
                rows="4"
                placeholder="Ceritakan tentang proyek Anda — lokasi, ukuran, timeline, dan inspirasi desain..."
                class="w-full bg-transparent border-b border-border py-4 font-body text-sm text-primary placeholder:text-gray-mid focus:outline-none focus:border-primary transition-colors duration-300 resize-none"
              />
            </div>

            <!-- Submit -->
            <div class="reveal reveal-delay-4 pt-4">
              <button
                class="btn-primary w-full sm:w-auto justify-center"
                :disabled="!isFormValid"
                :class="!isFormValid ? 'opacity-40 cursor-not-allowed' : ''"
                @click="handleSubmit"
              >
                Send Message <span>→</span>
              </button>
              <p class="font-body text-xs text-gray-mid mt-4">
                * Wajib diisi. Kami akan merespons dalam 24 jam kerja.
              </p>
            </div>
          </div>

          <!-- Success State -->
          <div v-else class="py-16 text-center">
            <div class="w-16 h-16 border border-primary mx-auto flex items-center justify-center mb-6">
              <span class="text-2xl">✓</span>
            </div>
            <h3 class="display-heading text-2xl mb-4">Pesan Terkirim!</h3>
            <p class="body-text text-gray-mid mb-8">
              Terima kasih telah menghubungi kami. Tim ASPACE STUDIO akan merespons dalam 24 jam kerja.
            </p>
            <a
              :href="`https://wa.me/6281234567890?text=Halo%20ASPACE%20STUDIO,%20nama%20saya%20${encodeURIComponent(form.name)}%20dan%20saya%20sudah%20mengisi%20form%20kontak%20di%20website.`"
              target="_blank"
              class="btn-primary"
            >
              Lanjut via WhatsApp <span>→</span>
            </a>
          </div>
        </div>

        <!-- Contact Info -->
        <div class="lg:col-span-4 lg:col-start-9">
          <div class="space-y-12">
            <div class="reveal">
              <span class="section-label block mb-4">Office</span>
              <p class="body-text text-sm">
                Jl. Sudirman No. 88, Lantai 12<br/>
                Jakarta Pusat 10220<br/>
                Indonesia
              </p>
            </div>

            <div class="reveal">
              <span class="section-label block mb-4">Contact</span>
              <div class="space-y-3">
                <a
                  href="tel:+6221234567890"
                  class="flex items-center gap-3 font-body text-sm hover:text-gray-mid transition-colors duration-300 group"
                >
                  <span class="w-6 h-px bg-border group-hover:bg-primary transition-colors" />
                  +62 21-2345-6789
                </a>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  class="flex items-center gap-3 font-body text-sm hover:text-gray-mid transition-colors duration-300 group"
                >
                  <span class="w-6 h-px bg-border group-hover:bg-primary transition-colors" />
                  WhatsApp: +62 812-3456-7890
                </a>
                <a
                  href="mailto:hello@aspacestudio.com"
                  class="flex items-center gap-3 font-body text-sm hover:text-gray-mid transition-colors duration-300 group"
                >
                  <span class="w-6 h-px bg-border group-hover:bg-primary transition-colors" />
                  hello@aspacestudio.com
                </a>
              </div>
            </div>

            <div class="reveal">
              <span class="section-label block mb-4">Business Hours</span>
              <div class="space-y-2">
                <p class="font-body text-sm">Senin – Jumat: 09.00 – 18.00</p>
                <p class="font-body text-sm text-gray-mid">Sabtu: 09.00 – 13.00</p>
                <p class="font-body text-sm text-gray-mid">Minggu: Tutup</p>
              </div>
            </div>

            <div class="reveal">
              <span class="section-label block mb-4">Follow Us</span>
              <div class="flex flex-col gap-3">
                <a
                  v-for="social in socials"
                  :key="social.label"
                  :href="social.href"
                  target="_blank"
                  class="flex items-center gap-3 font-body text-sm hover:text-gray-mid transition-colors duration-300 group"
                >
                  <span class="w-6 h-px bg-border group-hover:bg-primary transition-colors" />
                  {{ social.label }}
                </a>
              </div>
            </div>

            <!-- WhatsApp CTA -->
            <div class="reveal">
              <a
                href="https://wa.me/6281234567890?text=Halo%20ASPACE%20STUDIO,%20saya%20ingin%20berkonsultasi%20mengenai%20proyek%20saya."
                target="_blank"
                class="btn-primary w-full justify-center"
              >
                Chat via WhatsApp <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useReveal()

useSeoMeta({
  title: 'Contact — ASPACE STUDIO',
  description: 'Hubungi ASPACE STUDIO untuk konsultasi arsitektur dan desain. Konsultasi pertama gratis.',
})

const form = reactive({
  name: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
})

const submitted = ref(false)

const isFormValid = computed(() =>
  form.name.trim() && form.email.trim() && form.service && form.message.trim()
)

const handleSubmit = () => {
  if (!isFormValid.value) return
  // In production: connect to your API/email service
  // For now, redirect to WhatsApp with pre-filled message
  const waMessage = encodeURIComponent(
    `Halo ASPACE STUDIO!\n\nNama: ${form.name}\nEmail: ${form.email}\nTelp: ${form.phone}\nLayanan: ${form.service}\nBudget: ${form.budget}\n\nProyek:\n${form.message}`
  )
  submitted.value = true
  setTimeout(() => {
    window.open(`https://wa.me/6281234567890?text=${waMessage}`, '_blank')
  }, 800)
}

const serviceOptions = [
  'Architectural Design',
  'Interior Design',
  'Urban Planning',
  'Landscape Design',
  'Project Management',
  'Consultation',
]

const budgetOptions = [
  'Di bawah Rp 500 Juta',
  'Rp 500 Juta – Rp 1 Miliar',
  'Rp 1 – 5 Miliar',
  'Rp 5 – 20 Miliar',
  'Di atas Rp 20 Miliar',
]

const socials = [
  { label: 'Instagram @aspacestudio', href: 'https://instagram.com/aspacestudio' },
  { label: 'Behance — ASPACE STUDIO', href: 'https://behance.net/aspacestudio' },
  { label: 'LinkedIn — ASPACE STUDIO', href: 'https://linkedin.com/company/aspacestudio' },
]
</script>
