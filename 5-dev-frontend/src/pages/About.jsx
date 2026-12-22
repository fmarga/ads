import { Container, Typography } from '@mui/material'

function About() {
    return (
        <Container maxWidth="lg">
            <Typography variant="h4" component="h1" gutterBottom>Sobre</Typography>
            <Typography>Página desenvolvida para servir como gerenciador de séries assistidas</Typography>
            <Typography>Tecnologias utilizadas: React e Vite</Typography>
        </Container>
    )
}

export default About;