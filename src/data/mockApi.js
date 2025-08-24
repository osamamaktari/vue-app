// const volunteers = [
//   {
//     id: 1,
//     name: 'Alice Smith',
//     email: 'alice.smith@example.com',
//     status: 'active',
//     tasksCompleted: 10,
//     eventsAttended: 5,
//     isDeleted: false,
//   },
//   {
//     id: 2,
//     name: 'Bob Johnson',
//     email: 'bob.johnson@example.com',
//     status: 'inactive',
//     tasksCompleted: 3,
//     eventsAttended: 2,
//     isDeleted: false,
//   },
//   {
//     id: 3,
//     name: 'Charlie Brown',
//     email: 'charlie.brown@example.com',
//     status: 'active',
//     tasksCompleted: 15,
//     eventsAttended: 8,
//     isDeleted: false,
//   },
//   {
//     id: 4,
//     name: 'Diana Prince',
//     email: 'diana.prince@example.com',
//     status: 'active',
//     tasksCompleted: 7,
//     eventsAttended: 4,
//     isDeleted: true,
//   },
// ];

// export const fetchVolunteers = () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(volunteers.filter(v => !v.isDeleted));
//     }, 500);
//   });
// };

// export const fetchAllVolunteers = () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(volunteers);
//     }, 500);
//   });
// };

// export const addVolunteer = (newVolunteer) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const id = volunteers.length > 0 ? Math.max(...volunteers.map(v => v.id)) + 1 : 1;
//       const volunteerWithId = { ...newVolunteer, id, isDeleted: false };
//       volunteers.push(volunteerWithId);
//       resolve(volunteerWithId);
//     }, 500);
//   });
// };

// export const updateVolunteer = (updatedVolunteer) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const index = volunteers.findIndex((v) => v.id === updatedVolunteer.id);
//       if (index !== -1) {
//         volunteers[index] = { ...volunteers[index], ...updatedVolunteer };
//         resolve(volunteers[index]);
//       } else {
//         reject(new Error('Volunteer not found'));
//       }
//     }, 500);
//   });
// };

// export const softDeleteVolunteer = (id) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const index = volunteers.findIndex((v) => v.id === id);
//       if (index !== -1) {
//         volunteers[index].isDeleted = true;
//         resolve(volunteers[index]);
//       } else {
//         reject(new Error('Volunteer not found'));
//       }
//     }, 500);
//   });
// };

// export const restoreVolunteer = (id) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const index = volunteers.findIndex((v) => v.id === id);
//       if (index !== -1) {
//         volunteers[index].isDeleted = false;
//         resolve(volunteers[index]);
//       } else {
//         reject(new Error('Volunteer not found'));
//       }
//     }, 500);
//   });
// };


// // api/volunteers.js
// import axios from "axios";

// const API_URL = "http://localhost/capstone4-mvc/public/volunteers";

// // جلب كل المتطوعين (الغير محذوفين)
// export const fetchVolunteers = async () => {
//   const response = await axios.get(API_URL);
//   return response.data;
// };

// // جلب جميع المتطوعين (بما فيهم المحذوفين سوفت ديليت)
// export const fetchAllVolunteers = async () => {
//   const response = await axios.get(`${API_URL}/all`);
//   return response.data;
// };

// // إضافة متطوع جديد
// export const addVolunteer = async (newVolunteer) => {
//   const response = await axios.post(API_URL, newVolunteer);
//   return response.data;
// };

// // تحديث بيانات متطوع
// export const updateVolunteer = async (updatedVolunteer) => {
//   const response = await axios.put(`${API_URL}/${updatedVolunteer.id}`, updatedVolunteer);
//   return response.data;
// };

// // سوفت ديليت
// export const softDeleteVolunteer = async (id) => {
//   const response = await axios.patch(`${API_URL}/${id}/delete`);
//   return response.data;
// };

// // استرجاع متطوع
// export const restoreVolunteer = async (id) => {
//   const response = await axios.patch(`${API_URL}/${id}/restore`);
//   return response.data;
// };




// src/data/mockApi.js
import axios from 'axios'

const API_BASE = 'http://localhost/capstone4-mvc/public/Volunteers'

export const fetchAllVolunteers = async () => {
  const res = await axios.get(API_BASE)
  return res.data
}

export const addVolunteer = async (volunteer) => {
  const res = await axios.post(API_BASE, volunteer)
  return res.data
}

export const updateVolunteer = async (volunteer) => {
  const res = await axios.put(`${API_BASE}/?`, volunteer)
  return res.data
}

export const softDeleteVolunteer = async (id) => {
  const res = await axios.delete(`${API_BASE}/?id=${id}`)
  return res.data
}

export const restoreVolunteer = async (id) => {
  const res = await axios.patch(`${API_BASE}/restore/?id=${id}`)
  return res.data
}

