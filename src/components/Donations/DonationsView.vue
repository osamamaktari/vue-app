<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <div class="max-w-7xl mx-auto">
      <ToastMessage :show="toast.show" :message="toast.message" :type="toast.type" />

      <DonationTable
        :donations="donations"
        @edit="handleEdit"
        @new="handleNew"
        @delete="handleDeleteRequest"
      />

      
<DeleteModal
  v-if="showDeleteModal"
  @confirm="confirmDelete"
  @cancel="cancelDelete"
/>

      <DonationForm
        v-if="showForm"
        :form="currentDonation"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import DonationTable from './DonationTable.vue';
import DonationForm from './DonationForm.vue';
import ToastMessage from './ToastMessage.vue';
import DeleteModal from './DeleteModal.vue';

const showDeleteModal = ref(false);
const donationToDelete = ref(null);

// --- إدارة الحالة (State) ---
const donations = ref([]);
const showForm = ref(false);
const currentDonation = ref({});
const toast = ref({ show: false, message: '', type: 'success' });

// --- دوال الاتصال بالـ API ---

// جلب كل التبرعات من السيرفر
async function fetchDonations() {
  try {
    // تم كتابة المسار '/api' مباشرة هنا
    const response = await axios.get('http://localhost/capstone4-mvc/public//donors');
    donations.value = response.data.filter(d => d.deleted_at === null);
  } catch (error) {
    console.error('Error fetching donations:', error);
    showToast('Failed to load donations.', 'error');
  }
}

// دالة لإرسال بيانات الإضافة أو التعديل
async function handleSubmit(formData) {
  try {
    if (formData.id) {
      // --- حالة التعديل (Update) ---
      // تم كتابة المسار '/api' مباشرة هنا
      await axios.put(`http://localhost/capstone4-mvc/public/donors?${formData.id}`, formData);
      const index = donations.value.findIndex(d => d.id === formData.id);
      if (index !== -1) {
        donations.value[index] = { ...formData };
      }
      showToast('Donation updated successfully', 'success');
    } else {
      // --- حالة الإضافة (Create) ---
      // تم كتابة المسار '/api' مباشرة هنا
      const response = await axios.post('http://localhost/capstone4-mvc/public/donors', formData);
      const newDonation = { ...formData, id: response.data.id };
      donations.value.unshift(newDonation);
      showToast('Donation added successfully', 'success');
    }
    showForm.value = false;
  } catch (error) {
    console.error('Error saving donation:', error);
    showToast('An error occurred while saving.', 'error');
  }
}

// دالة لحذف تبرع
async function deleteDonation(donationId) {
  try {
    // تم كتابة المسار '/api' مباشرة هنا
    await axios.delete(`http://localhost/capstone4-mvc/public/donors?id=${donationId}`);
    donations.value = donations.value.filter(d => d.id !== donationId);
    showToast('Donation deleted successfully', 'success');
  } catch (error) {
    console.error('Error deleting donation:', error);
    showToast('Failed to delete donation.', 'error');
  }
}

// --- دوال مساعدة للتحكم في الواجهة (UI Handlers) ---

function handleNew() {
  currentDonation.value = { id: null, donor: '', amount: '', method: '', date: '', status: '' };
  showForm.value = true;
}

function handleEdit(donation) {
  currentDonation.value = { ...donation };
  showForm.value = true;
}

// function handleDeleteRequest(donationId) {
//   if (confirm('Are you sure you want to delete this donation?')) {
//     deleteDonation(donationId);
//   }
// }


function handleDeleteRequest(donationId) {
  donationToDelete.value = donationId
  showDeleteModal.value = true
}

async function confirmDelete() {
  if (!donationToDelete.value) return
  await deleteDonation(donationToDelete.value)
  donationToDelete.value = null
  showDeleteModal.value = false
}

function cancelDelete() {
  donationToDelete.value = null
  showDeleteModal.value = false
}

/////////////////

function handleCancel() {
  showForm.value = false;
  showToast('Operation cancelled', 'info');
}

function showToast(message, type = 'success') {
  toast.value = { message, type, show: true };
  setTimeout(() => {
    toast.value.show = false;
  }, 3000);
}

// --- دورة حياة الكومبوننت (Lifecycle Hook) ---

onMounted(() => {
  fetchDonations();
});
</script>
