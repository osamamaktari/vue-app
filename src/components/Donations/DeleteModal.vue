<template>
  <div class="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50">
    <div class="bg-white rounded-lg p-6 w-96 border border-gray-200">
      <h2 class="text-lg font-bold mb-4">Confirm Deletion</h2>
      <p class="mb-6">Are you sure you want to delete this donation?</p>
      <div class="flex justify-end space-x-4">
        <button 
          @click="$emit('cancel')" 
          class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
        <button 
          @click="$emit('confirm')" 
          class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineEmits(['confirm', 'cancel'])
</script>


