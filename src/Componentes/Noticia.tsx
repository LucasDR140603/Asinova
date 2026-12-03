import { Card, CardMedia, CardContent, Typography } from "@mui/material";
import { noticia } from "../data/noticias.ts";
interface Props{
    noticia:noticia,
    idioma:'es' | 'en'
}
export default function Noticia({noticia,idioma}:Props){
    const fecha = new Intl.DateTimeFormat(idioma, { dateStyle: 'long' })
    .format(new Date(noticia.fecha))
    return <Card component='article' sx={{ width: '100%', maxWidth: 900,height:'100%' }}>
        <CardMedia
            component={noticia.component}
            src={noticia.src[idioma]}
            title={noticia.titulo[idioma]}
            controls
            playsInline
            sx={{...(['video','iframe'].includes(noticia.component+"")?{ aspectRatio: '16/9' }:{}),backgroundColor:'black'}}
        />
        <CardContent>
            <Typography variant='overline'>{fecha}</Typography>
            <Typography variant="h6" component="h3">{noticia.titulo[idioma]}</Typography>
            <Typography variant="body2">{noticia.resumen[idioma]}</Typography>
        </CardContent>
    </Card>
}