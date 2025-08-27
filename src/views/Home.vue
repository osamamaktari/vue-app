
<template>
  
        <!-- Main Dashboard Content -->
        <main class="  p-4 sm:p-6 transition-all duration-300  ml-13   md:ml-69" >
            
            <div  class="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
              
  <CardStatsComponent title="Numbers of Sponsors" value="10" :percentage="10">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
</svg>

  </CardStatsComponent>

 <CardStatsComponent title="Numbers of volunteers" value="50" :percentage="50">
    <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
</svg>


  </CardStatsComponent> <CardStatsComponent title=" New members" value="106" :percentage="10">
   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
</svg>


  </CardStatsComponent> <CardStatsComponent title="Events and Donations" value="6" :percentage="4">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
</svg>

  </CardStatsComponent>


    
<div class="col-span-1 md:col-span-2 lg:col-span-4">
  <RecentSummaryComponent />
</div>





            </div>
           
        </main>
</template>

<!-- <script>
import CardStatsComponent from '@/components/CardStatsComponent.vue';
import RecentSummaryComponent from '@/components/RecentSummaryComponent.vue';
export default {
    components:{
        CardStatsComponent,RecentSummaryComponent
    },
  data() {
    return {
      sidebarOpen: true
    };
}};
</script> -->


<script setup>
import { onMounted } from 'vue';
import axios from 'axios';
import { ref } from 'vue';
import CardStatsComponent from '@/components/CardStatsComponent.vue';
import RecentSummaryComponent from '@/components/RecentSummaryComponent.vue';

const sidebarOpen = ref(true);

//token fech and store
const fetchAndStoreToken = async () => {

  if (localStorage.getItem('jwt_token')) {
    console.log('JWT Token already exists.');
    return;
  }

  try {
 
    const response = await axios.get('/api/generate-token');
    if (response.data.success && response.data.token) {

      localStorage.setItem('jwt_token', response.data.token);
      console.log('JWT Token has been generated and stored.');
    }
  } catch (error) {
    console.error('Could not fetch JWT Token:', error);
  }
};

onMounted(() => {

  fetchAndStoreToken();
});

</script>

