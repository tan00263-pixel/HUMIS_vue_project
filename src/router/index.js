import { createRouter, createWebHistory } from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from "@/views/AboutUs.vue";
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/FacultyAndStaff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/FacultyAndStaff/FacultyListing.vue";
import StaffListing from "@/views/FacultyAndStaff/StaffListing.vue";
import NewFaculty from "@/views/FacultyAndStaff/NewFaculty.vue";
import FacultyDetails from "@/views/FacultyAndStaff/FacultyDetails.vue";
import UndergraduateStudentsLanding from "@/views/UndergraduateStudents/UndergraduateStudentsLanding.vue";
import UndergraduateStudents from "@/views/UndergraduateStudents/UndergraduateStudents.vue";
import Advising from "@/views/UndergraduateStudents/Advising.vue";
import Requirements from "@/views/UndergraduateStudents/Requirements.vue";
import Scholarships from "@/views/UndergraduateStudents/Scholarships.vue";
import Graduation from "@/views/UndergraduateStudents/Graduation.vue";
import Handbook from "@/views/UndergraduateStudents/Handbook.vue";
import StudentAdvisoryCommittee from "@/views/UndergraduateStudents/StudentAdvisoryCommittee.vue";
import PhiAlphaTheta from "@/views/UndergraduateStudents/PhiAlphaTheta.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta:{
        prettyName: 'Home',
        hideMe: true,
      }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
      meta:{
        prettyName: 'About Us',
      }
    },
    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta:{
        prettyName: 'Contact Us',
      }
    },
    {
      path: '/faculty-and-staff',
      name: 'faculty-and-staff',
      component: FacultyAndStaffLandingPage,
      /*These are this page's (route's) child routes (or pages) */
      redirect: { name: 'new-faculty'},
      children: [
        {
          path: 'new-faculty',
          name: 'new-faculty',
          component: NewFaculty,
        },
        {
          path: 'faculty-listing',
          name: 'faculty-listing',
          component: FacultyListing,
        },
        {
          path: 'staff-listing',
          name: 'staff-listing',
          component: StaffListing,
        },
    {
      path: 'faculty-details/:facultyId',
      name: 'faculty-details',
      component: FacultyDetails,
    }
      ],
      meta:{
        prettyName: 'Faculty and Staff',
      }
    },

    {
      path: '/undergraduateStudents',
      name: 'undergraduateStudents',
      component:  UndergraduateStudents,
      redirect: { name: 'undergraduateStudentsLanding' },
      children: [
        {
          path: 'undergraduateStudentsLanding',
          name: 'undergraduateStudentsLanding',
          component:  UndergraduateStudentsLanding,
        },
        {
          path: '/advising',
          name: 'advising',
          component: Advising,

        },
        {
          path: '/requirements',
          name: 'requirements',
          component: Requirements,
        },
        {
          path: '/scholarships',
          name: 'scholarships',
          component: Scholarships,
        },
        {
          path: '/graduation',
          name: 'graduation',
          component: Graduation,
        },
        {
          path: '/handbook',
          name: 'handbook',
          component: Handbook,
        },
        {
          path: '/studentAdvisoryCommittee',
          name: 'studentAdvisoryCommittee',
          component: StudentAdvisoryCommittee,
        },
        {
          path: '/phiAlphaTheta',
          name: 'phiAlphaTheta',
          component: PhiAlphaTheta,
        }

      ],
      meta:{
        prettyName: 'Undergraduate Students',
      }

    },
  ],
})

export default router
