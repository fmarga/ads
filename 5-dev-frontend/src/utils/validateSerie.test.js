import validateSerie from './validateSerie'



describe('validateSerie', () => {

    const validSerie = {
            title: 'title',
            seasons: '2',
            category: 'category',
            director: 'director',
            production: 'production',
            releaseDate: '2021-02-30',
            watchedAt: '2023-10-01'
    }

    it.each([
        ['title', 'Título é obrigatório'],
        ['category', 'Categoria é obrigatória'],
        ['director', 'Diretor é obrigatório'],
        ['production', 'Produtora é obrigatória'],
    ])('returns error when %s is empty', (field, message) => {
        const errors = validateSerie({...validSerie, [field]: ''})
        expect(errors[field]).toBe(message)
    })

    it('returns error when seasons is empty', () => {
        const serie = {
            title: 'title',
            seasons: 0,
            category: 'category',
            director: 'director',
            production: 'production',
            releaseDate: '2021-02-30',
            watchedAt: '2023-10-01'
        }

        const errors = validateSerie(serie)

        expect(errors.seasons).toBe('Deve ter ao menos 1 temporada')
    })

    it('returns error when releaseDate is in future', () => {
        const serie = {
            title: 'title',
            seasons: 1,
            category: 'category',
            director: 'director',
            production: 'production',
            releaseDate: '2099-01-01',
            watchedAt: '2023-10-01'
        }

        const errors = validateSerie(serie)

        expect(errors.releaseDate).toBe('Data de lançamento está no futuro')
    })
})