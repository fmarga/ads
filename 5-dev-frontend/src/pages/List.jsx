import { useState } from 'react';
import { Container, Typography, TextField, Button, Paper, Box, Alert, CircularProgress } from '@mui/material'
import SerieList from "../components/SerieList/SerieList";
import SerieForm from "../components/SerieForm/SerieForm";

function List({ series, loading, error, onUpdate, onDelete }) {
    const [serieToEdit, setSerieToEdit] = useState(null)
    const [search, setSearch] = useState('')
    const [actionErr, setActionErr] = useState(null)

    const filteredSeries = series.filter((s) =>
        s.title.toLowerCase().includes(search.toLowerCase())
    )

    function handleSave(serie) {
        setActionErr(null)
        onUpdate(serie).then(() => {
            setSerieToEdit(null)
        }).catch(() => {
            setActionErr('Não foi possível salvar as alterações')
        })
    }

    function handleDelete(id) {
        setActionErr(null)
        onDelete(id).catch(() => {
            setActionErr('Não foi possível excluir a série')
        })
    }

    return (
        <Container maxWidth="lg">
            <Typography variant="h4" component="h1" gutterBottom>Minhas Séries</Typography>

            <TextField
                label="Buscar por título"
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 2 }}
            />

            {serieToEdit && (
                <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                    <Typography variant="h6" gutterBottom>Editar série</Typography>
                    <SerieForm key={serieToEdit.id} serieToEdit={serieToEdit} onSave={handleSave} />
                    <Button variant="outlined" onClick={() => setSerieToEdit(null)}>
                        Cancelar
                    </Button>
                </Paper>
            )}
            {loading && <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={20} />
                <Typography>Carregando séries...</Typography>
            </Box>}
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {actionErr && <Alert severity="error" sx={{ mb: 2 }}>{actionErr}</Alert>}
            {!loading && !error && (
                <SerieList series={filteredSeries} onDelete={handleDelete} onEdit={setSerieToEdit} />
            )}

        </Container>
    )
}

export default List;