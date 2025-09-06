<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-xl w-full max-w-md">
      <h2 class="text-xl font-bold mb-4">
        {{ volunteer.id ? 'Edit Volunteer' : 'Add Volunteer' }}
      </h2>

      <form @submit.prevent="onSubmit" class="space-y-4">
        <!-- Name Field -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Name 
          </label>
          <input
            v-model="localVolunteer.name"
            type="text"
            placeholder="Enter volunteer name"
            :class="[errors.name ? 'border-red-500' : 'border-gray-300', 'w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500']"
            @input="clearError('name'), localVolunteer.name = localVolunteer.name.replace(/[0-9]/g, '')"
          />
          <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
        </div>

        <!-- Email Field -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            v-model="localVolunteer.email"
            type="email"
            placeholder="Enter email address"
            :class="[errors.email ? 'border-red-500' : 'border-gray-300', 'w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500']"
            @input="clearError('email')"
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <!-- Status Field -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            v-model="localVolunteer.status"
            :class="[errors.status ? 'border-red-500' : 'border-gray-300', 'w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500']"
            @change="clearError('status')"
          >
            <option disabled value="">Select Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <p v-if="errors.status" class="text-red-500 text-sm mt-1">{{ errors.status }}</p>
        </div>

        <!-- Tasks Completed Field -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Tasks Completed</label>
          <input
            v-model.number="localVolunteer.tasksCompleted"
            type="number"
            step="1"
            min="0"
            placeholder="Number of tasks completed"
            :class="[errors.tasksCompleted ? 'border-red-500' : 'border-gray-300', 'w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500']"
            @input="clearError('tasksCompleted')"
          />
          <p v-if="errors.tasksCompleted" class="text-red-500 text-sm mt-1">{{ errors.tasksCompleted }}</p>
        </div>

        <!-- Events Attended Field -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Events Attended</label>
          <input
            v-model.number="localVolunteer.eventsAttended"
            type="number"
            step="1"
            min="0"
            placeholder="Number of events attended"
            :class="[errors.eventsAttended ? 'border-red-500' : 'border-gray-300', 'w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500']"
            @input="clearError('eventsAttended')"
          />
          <p v-if="errors.eventsAttended" class="text-red-500 text-sm mt-1">{{ errors.eventsAttended }}</p>
        </div>

        <!-- Action Buttons -->
        <div class="flex justify-between pt-4">
          <button
            type="submit"
            :disabled="isSubmitting"
            class="bg-blue-400 hover:bg-blue-500 transition-colors text-white rounded-lg px-5"
          >
            {{ isSubmitting ? 'Saving...' : (volunteer.id ? 'Update' : 'Save') }}
          </button>
          <button type="button" @click="$emit('cancel')" class="bg-red-400 hover:bg-red-500 transition-colors text-white rounded-lg px-2">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'

const props = defineProps({
  volunteer: {
    type: Object,
    default: () => ({
      id: null,
      name: '',
      email: '',
      status: '',
      tasksCompleted: 0,
      eventsAttended: 0
    })
  }
})

const emit = defineEmits(['submit', 'cancel'])
const isSubmitting = ref(false)

const localVolunteer = reactive({
  id: null,
  name: '',
  email: '',
  status: '',
  tasksCompleted: 0,
  eventsAttended: 0
})

const errors = reactive({
  name: '',
  email: '',
  status: '',
  tasksCompleted: '',
  eventsAttended: ''
})

watch(
  () => props.volunteer,
  (newVal) => {
    if (newVal) {
      Object.keys(localVolunteer).forEach(key => {
        localVolunteer[key] = newVal[key] || (key === 'tasksCompleted' || key === 'eventsAttended' ? 0 : '')
      })
      clearAllErrors()
    }
  },
  { immediate: true, deep: true }
)

function clearError(field) { errors[field] = '' }
function clearAllErrors() { Object.keys(errors).forEach(key => errors[key] = '') }

function validateForm() {
  let isValid = true
  clearAllErrors()

  if (!localVolunteer.name.trim()) { errors.name = 'Name is required'; isValid=false }
  if (!localVolunteer.email.trim()) { errors.email = 'Email is required'; isValid=false }
  if (!localVolunteer.status) { errors.status = 'Status is required'; isValid=false }
  if (localVolunteer.tasksCompleted < 0) { errors.tasksCompleted = 'Cannot be negative'; isValid=false }
  if (localVolunteer.eventsAttended < 0) { errors.eventsAttended = 'Cannot be negative'; isValid=false }

  return isValid
}

async function onSubmit() {
  if (!validateForm()) return
  isSubmitting.value = true

  try {
    emit('submit', { ...localVolunteer, tasksCompleted:Number(localVolunteer.tasksCompleted), eventsAttended:Number(localVolunteer.eventsAttended) })
  } finally { isSubmitting.value = false }
}
</script>
