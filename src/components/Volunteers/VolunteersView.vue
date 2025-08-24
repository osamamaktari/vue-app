<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <div class="max-w-7xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">Volunteers Management</h1>

      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span class="ml-3 text-gray-600">Loading volunteers...</span>
      </div>

      <div v-else>
        <ToastMessage :show="toast.show" :message="toast.message" />

        <VolunteerTable
          :volunteers="volunteers"
          @edit="editVolunteer"
          @new="openForm"
          @delete="deleteVolunteer"
          @restore="handleRestoreVolunteer"
          @send-email="sendEmail"
          @send-campaign="sendCampaign"
        />

        <VolunteerForm v-if="showForm" :volunteer="form" @submit="handleSubmit" @cancel="cancelForm" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import VolunteerTable from './VolunteerTable.vue'
import VolunteerForm from './VolunteerForm.vue'
import ToastMessage from '../Donations/ToastMessage.vue'
import { fetchAllVolunteers, addVolunteer, updateVolunteer, softDeleteVolunteer, restoreVolunteer } from '../../data/mockApi'

const volunteers = ref([])
const loading = ref(false)
const showForm = ref(false)
const toast = ref({ show:false, message:'' })
const form = ref({id:null, name:'', email:'', status:'', tasksCompleted:0, eventsAttended:0})

onMounted(loadVolunteers)

async function loadVolunteers() {
  loading.value = true
  try { volunteers.value = await fetchAllVolunteers() }
  catch(e){ showToast('Error loading volunteers') }
  finally{ loading.value = false }
}

function showToast(message){
  toast.value = { message, show:true }
  setTimeout(()=>toast.value.show=false,3000)
}

function openForm(){ form.value={id:null,name:'',email:'',status:'',tasksCompleted:0,eventsAttended:0}; showForm.value=true }
function editVolunteer(v){ form.value={...v}; showForm.value=true }
function cancelForm(){ showForm.value=false; showToast('Operation cancelled') }

async function handleSubmit(f){
  try{
    if(f.id) await updateVolunteer(f)
    else await addVolunteer(f)
    showToast(f.id?'Volunteer updated':'Volunteer added')
    await loadVolunteers()
    showForm.value=false
  } catch(e){ showToast('Error saving volunteer') }
}

async function deleteVolunteer(id){ if(confirm('Are you sure?')) { await softDeleteVolunteer(id); showToast('Volunteer deleted'); await loadVolunteers() } }
async function handleRestoreVolunteer(id){ await restoreVolunteer(id); showToast('Volunteer restored'); await loadVolunteers() }
function sendEmail(v){ showToast(`Email sent to ${v.name}`) }
function sendCampaign(){ showToast('Campaign sent') }
</script>
