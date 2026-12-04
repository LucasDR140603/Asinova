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
        titulo:{es:'Entrevista TV a Asinova',en:'Interview on TVG'},
        resumen:{
            es: 'Hablamos sobre automatización industrial en Galicia...',
            en: 'We talked about industrial automation in Galicia...',
        },
        src:{es:'/videos/ENTREVISTA_TVG_261126_compat.mp4', en: '/videos/ENTREVISTA_TVG_261126_compat_EN.mp4' },
        component:'video',
    },
    {
        id:'planta-recuperacion-sogama',
        fecha:'2026-02-17',
        titulo:{es:'Programación de Planta de Tratamiento de la Fracción Resto de COGERSA',en:'COGERSA Waste Treatment Plant Programming'},
        resumen:{
            es:'',
            en:''
        },
        src:{es:'https://www.youtube.com/embed/5SeKGC9FIoY?si=6wiapg-0Vak-IBac',en:'https://www.youtube.com/embed/5SeKGC9FIoY?si=6wiapg-0Vak-IBac'},
        component:'iframe'
    },
    {
        id:'planta-recuperacion-sogama',
        fecha:'2018-12-28',
        titulo:{es:'Programación de Planta de Recuperación de Materiales en Sogama',en:'Programming for the Materials Recovery Facility at Sogama'},
        resumen:{
            es:'',
            en:''
        },
        src:{es:'https://www.youtube.com/embed/eEOyw8b5Qv0?si=MoNwtDDBf3HD0VD-',en:'https://www.youtube.com/embed/eEOyw8b5Qv0?si=MoNwtDDBf3HD0VD-'},
        component:'iframe'
    },
    
]