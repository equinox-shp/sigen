<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import SignatureForm from '@/components/SignatureForm.vue'
import SignatureOutput from '@/components/SignatureOutput.vue'
import type { SignatureFormData } from '@/types/signature'
import { generateSignature } from '@/utils/signatureGenerator'

const form = reactive<SignatureFormData>({
  fullname: '',
  designation: '',
  entity: '',
  emailUser: '',
  mobile: '',
})

const isSubmitted = ref(false)
const outputSectionRef = ref<HTMLElement | null>(null)

const hasPreview = computed(() => Boolean(form.entity))

const generatedSignature = computed(() => generateSignature(form))

function handleSubmit() {
  if (!form.entity) return
  isSubmitted.value = true
  outputSectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function handleReset() {
  form.fullname = ''
  form.designation = ''
  form.entity = ''
  form.emailUser = ''
  form.mobile = ''
  isSubmitted.value = false
}
</script>

<template>
  <div class="min-vh-100 bg-light py-5">
    <div class="container">
      <header class="mb-4">
        <h2 class="fw-bold mb-1">HTML Signature Generator</h2>
        <p class="text-muted mb-0">
          Fill in your details to generate Outlook Desktop (HTML) and Outlook Mobile email signatures.
        </p>
      </header>

      <div class="row g-4 align-items-start">
        <div class="col-12 col-lg-5">
          <SignatureForm
            v-model="form"
            @submit="handleSubmit"
            @reset="handleReset"
          />
        </div>

        <div ref="outputSectionRef" class="col-12 col-lg-7">
          <SignatureOutput
            v-if="hasPreview"
            :signature="generatedSignature"
            :is-submitted="isSubmitted"
          />
          <div v-else class="card shadow-sm border-0">
            <div class="card-body p-5 text-center text-muted">
              <h5 class="fw-semibold text-dark mb-2">Signature Preview</h5>
              <p class="mb-0">
                Select an entity and fill in your information on the left to see a live preview
                and copy your HTML &amp; Outlook Mobile signatures.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
