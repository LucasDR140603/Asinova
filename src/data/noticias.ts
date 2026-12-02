import type {ElementType} from 'react'
type idiomas={
    es:string,
    en:string
}
export type noticia={
    id:string,
    fecha:string,
    titulo:idiomas,
    resumen:idiomas,
    src:idiomas,
    component:ElementType
}
export const noticias:noticia[]=[
    {
        id:'entrevista-tvg-2026',
        fecha:'2026-11-26',
        titulo:{es:'Entrevista en la TVG',en:'Interview on TVG'},
        resumen:{
            es: 'Hablamos sobre automatización industrial en Galicia...',
            en: 'We talked about industrial automation in Galicia...',
        },
        src:{es:'/videos/ENTREVISTA_TVG_261126_compat.mp4', en: '/videos/ENTREVISTA_TVG_261126_compat_EN.mp4' },
        component:'video',
    }
]