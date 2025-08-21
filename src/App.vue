

<template>
<div  class="min-h-screen flex flex-col">
 
<HeaderComponent/>
 <!-- <LoginComponent/> -->
<ToastComponent/>
<RouterView></RouterView>
<SidebarComponent/>

<FooterComponent/>
</div>
</template>



<script  >

import HeaderComponent from './components/HeaderComponent.vue';
import SidebarComponent from './components/SidebarComponent.vue';
import FooterComponent from './components/FooterComponent.vue';
 





import Donations from './views/Donations.vue';
import Home from './views/Home.vue';
import Volunteers from './views/Volunteers.vue';
import Projects from './views/Projects.vue';

import Analytics from './views/Analytics.vue';  
import ToastComponent from './components/ToastComponent.vue';
export default {
  components: {
    HeaderComponent,SidebarComponent, Donations,Home,ToastComponent
    ,FooterComponent,Projects,Analytics


  }
 
}

;
</script>