import Noticia from "./Noticia.tsx"
import {noticias} from '../data/noticias.ts'
interface Props{
    idioma:'es' | 'en',
    limite:number
}
export default function Noticias({idioma,limite=3}:Props){
    const ultimas=[...noticias]
        .sort((x,y)=>y.fecha.localeCompare(x.fecha))
        .slice(0,limite)
    return(
        <section aria-labelledby="titulo-noticias">
            <hr/>
            <h1 id='titulo-noticias' style={{textAlign:'center'}}>{idioma=='en'?'LATEST NEWS':'ÚLTIMAS NOTICIAS'}</h1>
            <hr/>
            <br />
            <div style={{ display: 'grid', gap: '2rem',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',placeItems:'center' }}>
                {ultimas.map(n => <Noticia key={n.id} noticia={n} idioma={idioma} />)}
            </div>
        </section>
    )
}