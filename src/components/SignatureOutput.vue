<script setup lang="ts">
import { ref } from 'vue'
import type { GeneratedSignature } from '@/types/signature'

const props = defineProps<{
  signature: GeneratedSignature
  isSubmitted: boolean
}>()

type CopyTarget = 'html' | 'visual' | 'mobile' | null

const copiedTarget = ref<CopyTarget>(null)
const htmlTextareaRef = ref<HTMLTextAreaElement | null>(null)
const previewContainerRef = ref<HTMLDivElement | null>(null)
let resetTimer: ReturnType<typeof setTimeout> | undefined

function showCopiedFeedback(target: CopyTarget) {
  copiedTarget.value = target
  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copiedTarget.value = null
  }, 2000)
}

async function copyHtmlCode() {
  try {
    await navigator.clipboard.writeText(props.signature.htmlDocument)
    showCopiedFeedback('html')
  } catch {
    const el = htmlTextareaRef.value
    if (el) {
      el.select()
      el.setSelectionRange(0, 99999)
      document.execCommand('copy')
      showCopiedFeedback('html')
    }
  }
}

async function copyVisualSignature() {
  try {
    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
      const htmlBlob = new Blob([props.signature.previewHtml], {
        type: 'text/html',
      })
      const textBlob = new Blob([props.signature.mobilePlainText], {
        type: 'text/plain',
      })
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': htmlBlob,
          'text/plain': textBlob,
        }),
      ])
      showCopiedFeedback('visual')
      return
    }
  } catch {
    // Fall through to DOM selection copy
  }

  const container = previewContainerRef.value
  if (container) {
    const range = document.createRange()
    range.selectNodeContents(container)
    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
    document.execCommand('copy')
    selection?.removeAllRanges()
    showCopiedFeedback('visual')
  }
}

async function copyMobileSignature() {
  try {
    await navigator.clipboard.writeText(props.signature.mobilePlainText)
    showCopiedFeedback('mobile')
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = props.signature.mobilePlainText
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    showCopiedFeedback('mobile')
  }
}
</script>

<template>
  <div class="d-flex flex-column gap-4">
    <!-- Live Visual Preview -->
    <div class="card shadow-sm border-0">
      <div
        class="card-header bg-white border-bottom py-3 d-flex justify-content-between align-items-center flex-wrap gap-2"
      >
        <div>
          <h5 class="mb-0 fw-semibold">
            Live Preview
            <span v-if="signature.fullname" class="text-muted fw-normal fs-6">
              — {{ signature.fullname }}
            </span>
          </h5>
        </div>
        <button
          type="button"
          class="btn btn-sm"
          :class="copiedTarget === 'visual' ? 'btn-success' : 'btn-outline-primary'"
          @click="copyVisualSignature"
        >
          {{ copiedTarget === 'visual' ? 'Copied Visual!' : 'Copy Visual Signature' }}
        </button>
      </div>
      <div class="card-body p-4 overflow-auto bg-white">
        <div
          ref="previewContainerRef"
          class="signature-preview"
          v-html="signature.previewHtml"
        />
      </div>
    </div>

    <!-- HTML Signature (Outlook Desktop) -->
    <div
      class="card shadow-sm border-0"
      :class="{ 'border border-primary': isSubmitted }"
    >
      <div
        class="card-header bg-white border-bottom py-3 d-flex justify-content-between align-items-center flex-wrap gap-2"
      >
        <h5 class="mb-0 fw-semibold">
          HTML Signature
          <span v-if="signature.fullname" class="text-muted fw-normal fs-6">
            for {{ signature.fullname }}
          </span>
        </h5>
        <button
          type="button"
          class="btn btn-sm"
          :class="copiedTarget === 'html' ? 'btn-success' : 'btn-primary'"
          @click="copyHtmlCode"
        >
          {{ copiedTarget === 'html' ? 'Copied HTML!' : 'Copy to clipboard' }}
        </button>
      </div>
      <div class="card-body p-4">
        <textarea
          ref="htmlTextareaRef"
          :value="signature.htmlDocument"
          rows="6"
          class="form-control font-monospace small"
          readonly
        />
      </div>
    </div>

    <!-- Plain-text Signature (Outlook Mobile) -->
    <div class="card shadow-sm border-0">
      <div
        class="card-header bg-white border-bottom py-3 d-flex justify-content-between align-items-center flex-wrap gap-2"
      >
        <h5 class="mb-0 fw-semibold">
          Outlook Mobile Signature
          <span v-if="signature.fullname" class="text-muted fw-normal fs-6">
            for {{ signature.fullname }}
          </span>
        </h5>
        <button
          type="button"
          class="btn btn-sm"
          :class="copiedTarget === 'mobile' ? 'btn-success' : 'btn-outline-primary'"
          @click="copyMobileSignature"
        >
          {{ copiedTarget === 'mobile' ? 'Copied Mobile!' : 'Copy Mobile Signature' }}
        </button>
      </div>
      <div class="card-body p-4">
        <div
          class="mobile-signature p-3 bg-light rounded border"
          v-html="signature.mobileHtml"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.signature-preview {
  min-width: 510px;
}

.mobile-signature {
  font-family: Calibri, Arial, Helvetica, sans-serif;
  font-size: 0.95rem;
  line-height: 1.5;
}
</style>
