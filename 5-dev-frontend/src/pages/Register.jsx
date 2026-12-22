import { useState, useEffect } from 'react'
import { Container, Typography, Alert } from '@mui/material'
import SerieForm from '../components/SerieForm/SerieForm'

function Register({onSave}) {
    const [saved,setSaved] = useState(false)
    const [saveError, setSaveError] = useState(null)


    function handleSave(serie) {
        setSaveError(null)
        onSave(serie).then(() => {
            setSaved(true)
        })
        .catch(() => {
            setSaveError('Não foi possível cadastrar a série')
        })
    }

    useEffect(() => {
        if (!saved) return
        const timer = setTimeout(() => setSaved(false), 3000)
        return () => clearTimeout(timer)
    }, [saved])

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" component="h1" gutterBottom>Cadastrar série</Typography>
            {saved && <Alert severity="success" sx={{ md: 2 }}>Série cadastrada com sucesso</Alert>}
            {saveError && <Alert severity="error" sx={{ mb: 2 }}>{saveError}</Alert>}
            <SerieForm onSave={handleSave} />
        </Container>
    )
}

export default Register;