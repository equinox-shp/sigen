<script setup lang="ts">
import { computed } from 'vue'
import { ENTITIES, ENTITY_LIST } from '@/data/entities'
import type { EntityKey, SignatureFormData } from '@/types/signature'

const form = defineModel<SignatureFormData>({ required: true })

const emit = defineEmits<{
  submit: []
  reset: []
}>()

const selectedEntityConfig = computed(() => {
  if (!form.value.entity) return null
  return ENTITIES[form.value.entity as EntityKey] ?? null
})

function handleSubmit() {
  emit('submit')
}

function handleReset() {
  emit('reset')
}
</script>

<template>
  <div class="card shadow-sm border-0">
    <div class="card-body p-4">
      <h5 class="card-title mb-3 fw-semibold">Employee Details</h5>

      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label for="fullname" class="form-label">Full Name</label>
          <input
            id="fullname"
            v-model="form.fullname"
            type="text"
            class="form-control"
            placeholder="e.g. John Doe"
            required
          />
        </div>

        <div class="mb-3">
          <label for="designation" class="form-label">Designation</label>
          <input
            id="designation"
            v-model="form.designation"
            type="text"
            class="form-control"
            placeholder="e.g. Operations Manager"
            required
          />
        </div>

        <div class="mb-3">
          <label for="entity-select" class="form-label">Entity</label>
          <select
            id="entity-select"
            v-model="form.entity"
            class="form-select"
            required
          >
            <option value="" disabled>Select entity</option>
            <option
              v-for="item in ENTITY_LIST"
              :key="item.key"
              :value="item.key"
            >
              {{ item.config.label }}
            </option>
          </select>
        </div>

        <div v-if="selectedEntityConfig" class="mb-3">
          <label for="email-username" class="form-label">Email</label>
          <div class="input-group">
            <input
              id="email-username"
              v-model="form.emailUser"
              type="text"
              class="form-control"
              placeholder="Username for email"
              required
            />
            <span class="input-group-text">
              {{ selectedEntityConfig.emailDomain }}
            </span>
          </div>
        </div>

        <div class="mb-4">
          <label for="mobile" class="form-label">Mobile Number</label>
          <div class="input-group">
            <span class="input-group-text">+62</span>
            <input
              id="mobile"
              v-model="form.mobile"
              type="tel"
              class="form-control"
              placeholder="812 3456 7890"
              required
            />
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-primary px-4">
            Generate Signature
          </button>
          <button
            type="button"
            class="btn btn-outline-secondary"
            @click="handleReset"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
