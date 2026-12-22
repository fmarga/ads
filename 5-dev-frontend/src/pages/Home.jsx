import { Container, Typography } from '@mui/material'

function Home() {
    return (
        <Container maxWidth="lg">
            <Typography variant="h4" component="h1" gutterBottom>Página inicial</Typography>
            <Typography>Gerenciador de séries assistidas - prática desenvolvida na disciplina de Desenvolvimento de Sistemas Frontend</Typography>
        </Container>
    )
}

export default Home;