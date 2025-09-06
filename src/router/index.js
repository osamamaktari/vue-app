import { createRouter, createWebHistory } from 'vue-router'
import axios from 'axios';
import Home from "@/views/Home.vue";
import Donations from "@/views/Donations.vue";  
import Analytics from "@/views/Analytics.vue";
import Projects from "@/views/Projects.vue";
import Settings from "@/views/Settings.vue";    
import Volunteers from "@/views/Volunteers.vue";

const routes = [

    { 
    path: '/', 
    name: 'home', 
    component: Home,
    meta: { requiresAuth: true } // <--- هذا هو السطر الذي يجب إضافته
  },

  { path: '/', name: 'home', component: Home },
  { path: '/Donations', name: 'Donations', component: Donations, meta: { requiresAuth: true } },
  { path: '/Volunteers', name: 'Volunteers', component: Volunteers, meta: { requiresAuth: true } },
  { path: '/Projects', name: 'Projects', component: Projects, meta: { requiresAuth: true } },
  { path: '/Analytics', name: 'Analytics', component: Analytics, meta: { requiresAuth: true } },
  { path: '/Settings', name: 'Settings', component: Settings, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});



// router.beforeEach(async (to, from, next) => {

//   if (to.meta.requiresAuth) {
//     try {
   
//       const response = await axios.get('/api/check-session');

 
//       if (response.data.authenticated) {
//         next(); 
//       } else {
      
//         window.location.href = 'http://127.0.0.1:5500/Pages/login.html';
//       }
//     } catch (error ) {
//       console.error("Error checking authentication status:", error);
   
//       window.location.href = 'http://127.0.0.1:5500/Pages/login.html';
//     }
//   } else {
//     next( );
//   }
// });

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.meta.requiresAuth;


  if (!requiresAuth) {
    return next();
  }


  console.log(`Navigating to ${to.path}, checking authentication...`);

  try {
    const response = await axios.get('/api/check-session');
    
 
    console.log('Authentication response:', response.data);

    const isAuthenticated = response.data.authenticated;

    if (isAuthenticated) {
      console.log('User is authenticated. Proceeding.');
      next(); 
    } else {
      console.log('User is not authenticated. Redirecting to login.');
     
      window.location.href = 'http://localhost:5500/Pages/login.html';
    }
  } catch (error ) {
    console.error("CRITICAL: Error during authentication check. Redirecting to login.", error);

    window.location.href = 'http://localhost:5500/Pages/login.html';
  }
} );



export default router;
