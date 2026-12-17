import { createRouter, createWebHistory } from "vue-router"; 
import Home from "../pages/home/home.vue";
import WorkLayout from "../layouts/Work/WorkLayout.vue";
import NoteLayout from "../layouts/Note/NoteLayout.vue";
import SystemLayout from "../layouts/System/SystemLayout.vue";
import LogLayout from "../layouts/Log/LogLayout.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Home,
    },
    {
      path: '/works',
      component: WorkLayout,
      children: [
        {
          path: 'shader/theBookofShader',
          children: [
            {
              path: '01_shapingFunction',
              component: () => 
                import(
                  '../pages/works/shader/theBookofShader/01_shapingFunction/01_shapingFunction.vue'
                )
            },
            {
              path: '02_Colors',
              component: () => 
                import(
                  '../pages/works/shader/theBookofShader/02_Colors/02_Colors.vue'
                )
            },
            {
              path: '03_shapes',
              component: () => 
                import(
                  '../pages/works/shader/theBookofShader/03_Shapes/03_Shapes.vue'
                )
            },            
          ]
        },
        {
          path: 'blender',
          children: [
            {
              path: '00_blenderFlag',
              component: () => 
                import(
                  '../pages/works/Blender/00_BlenderFlag.vue'
                )
            },
            {
              path: '01_Foxes',
              component: () => 
                import(
                  '../pages/works/Blender/01_Foxes.vue'
                )
            },
            {
              path: '02_HollowKnight',
              component: () => 
                import(
                  '../pages/works/Blender/02_HollowKnight.vue'
                )
            },
            {
              path: '03_GirlinWheats',
              component: () => 
                import(
                  '../pages/works/Blender/03_Girlinwheats.vue'
                )
            },
            {
              path: '04_100days',
              component: () => 
                import(
                  '../pages/works/Blender/04_100days.vue'
                )
            }                                    
          ]
        }
      ]
    },
    {
      path: '/links',
      component: () => 
        import ('../pages/links/links.vue')
    },
    {
      path: '/notes',
      component: NoteLayout,
      children: [
        {
          path: 'Patterns',
          children: [
            {
              path: 'Fastify',
              component: () => import('../pages/notes/Patterns/01-Fastify.vue')
            },
            {
              path: 'Prisma',
              component: () => import('../pages/notes/Patterns/02-Prisma_schema.vue')
            },
            {
              path: 'PrismaClient',
              component: () => import('../pages/notes/Patterns/05-Prisma_client.vue')
            },
            {
              path: 'Typebox',
              component: () => import('../pages/notes/Patterns/03-Typebox.vue')
            },
            {
              path: 'Vue3',
              component: () => import('../pages/notes/Patterns/04-Vue3.vue')
            }
          ]
        },
        {
          path: 'Decisions',
          children: []
        },
        {
          path: 'Postmortems',
          children: [
            {
              path: 'useComponents',
              component: () => import('../pages/notes/Postmortems/01-useComponentsfull.vue')
            }
          ]
        },
        {
          path: 'Questions',
          children: []
        },
      ]
    },
    {
      path: '/about',
      component: () => 
        import ('../pages/about/about.vue')
    },
    {
      path: '/systems',
      component: SystemLayout,
      children: [ 
        {
          path: 'Fullstack',
          children: [
            {
              path: 'planlist',
              component: () => import('../pages/systems/Fullstack/PlanList.vue')
            },
            {
              path: 'url_shortener',
              component: () => import('../pages/systems/Fullstack/URL-Shortener.vue')
            },
            {
              path: 'quick_drop',
              component: () => import('../pages/systems/Fullstack/Quick_drop.vue')
            },
            {
              path: 'image_host',
              component: () => import('../pages/systems/Fullstack/Image-Bed.vue')
            }
          ]
        },
        {
          path: 'Backend',
          children: [
          ]
        },        
        {
          path: 'Frontend',
          children: [
          ]
        },
        {
          path: 'Agent',
          children: [
          ]
        },                    
      ]
    },
    {
      path: '/log',
      component: LogLayout,
      children: [

      ]
    }
  ]
})

export default router