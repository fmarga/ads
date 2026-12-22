import getToday from './today'

function validateSerie(form) {
    const newErrors = {}
    const today = getToday()
        
    if (!form.title.trim()) newErrors.title = 'Título é obrigatório'
    if (Number(form.seasons) < 1) newErrors.seasons = 'Deve ter ao menos 1 temporada'
    if (!form.category.trim()) newErrors.category = 'Categoria é obrigatória'
    if (!form.director.trim()) newErrors.director = 'Diretor é obrigatório'
    if (!form.production.trim()) newErrors.production = 'Produtora é obrigatória'

    if (!form.releaseDate) {
        newErrors.releaseDate = 'Data de lançamento é obrigatória'
    } else if (form.releaseDate > today) {
        newErrors.releaseDate = 'Data de lançamento está no futuro'
    }

    if (!form.watchedAt) {
        newErrors.watchedAt = 'Data em que assistiu é obrigatória'
    } else if (form.watchedAt > today) {
        newErrors.watchedAt = 'Data em que assistiu está no futuro'
    } else if (form.releaseDate && form.watchedAt < form.releaseDate) {
        newErrors.watchedAt = 'Data em que assistiu é anterior à data de lançamento'
    }

    return newErrors
}

export default validateSerie;