import { useState } from 'react'
import FormField from '../FormField/FormField'
import validateSerie from '../../utils/validateSerie'
import getToday from '../../utils/today'
import { Stack, Button } from '@mui/material'

const EMPTY_FORM = {
    title: '', 
    seasons: '', 
    releaseDate: '', 
    director: '', 
    production: '', 
    category: '', 
    watchedAt: '',
 }

function SerieForm({onSave, serieToEdit}){

    const [form, setForm] = useState(serieToEdit ?? EMPTY_FORM)
    const [errors, setErrors] = useState({})

    const today = getToday()

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value})
    }

    function handleSubmit(e) {
        e.preventDefault()
        const newErrors = validateSerie(form)
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        onSave({...form, seasons: Number(form.seasons)})
        setForm(EMPTY_FORM)
        setErrors({})
    }


    return (
        <Stack
            component="form"
            onSubmit={handleSubmit}
            spacing={1}
            sx={{ maxWidth: 480 }}
        >
            <FormField label="Título" name="title"
                value={form.title} error={errors.title} onChange={handleChange} />

            <FormField label="Número de temporadas" name="seasons" type="number" min="1"
                value={form.seasons} error={errors.seasons} onChange={handleChange} />

            <FormField label="Data de lançamento" name="releaseDate" type="date"
                value={form.releaseDate} error={errors.releaseDate} onChange={handleChange} />
            
            <FormField label="Diretor" name="director"
                value={form.director} error={errors.director} onChange={handleChange} />

            <FormField label="Produtora" name="production"
                value={form.production} error={errors.production} onChange={handleChange} />
            
            <FormField label="Categoria" name="category"
                value={form.category} error={errors.category} onChange={handleChange} />
            
            <FormField label="Assistido em" name="watchedAt" type="date" max={today}
                value={form.watchedAt} error={errors.watchedAt} onChange={handleChange} />
            
            <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
                Salvar
            </Button>
        </Stack>
    )
}

export default SerieForm;