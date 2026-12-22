import { screen, fireEvent } from '@testing-library/react'

export const VALID_SERIE = {
    title: 'The Office',
    seasons: '9',
    releaseDate: '2005-03-24',
    director: 'Greg Daniels',
    production: 'NBC',
    category: 'Comédia',
    watchedAt: '2021-05-10',
}

export const SERIES = [
    {
        id: 1,
        title: 'The Office',
        seasons: 9,
        releaseDate: '2005-03-24',
        director: 'Greg Daniels',
        production: 'NBC',
        category: 'Comédia',
        watchedAt: '2021-05-10',
    },
    {
        id: 2,
        title: 'Breaking Bad',
        seasons: 5,
        releaseDate: '2008-01-20',
        director: 'Vince Gilligan',
        production: 'AMC',
        category: 'Drama',
        watchedAt: '2022-08-01',
    },
]

export async function fillForm(user, serie = VALID_SERIE) {
    await user.type(screen.getByLabelText('Título'), serie.title)
    await user.type(screen.getByLabelText('Número de temporadas'), serie.seasons)
    await user.type(screen.getByLabelText('Diretor'), serie.director)
    await user.type(screen.getByLabelText('Produtora'), serie.production)
    await user.type(screen.getByLabelText('Categoria'), serie.category)

    fireEvent.change(screen.getByLabelText('Data de lançamento'), {
        target: { value: serie.releaseDate },
    })
    fireEvent.change(screen.getByLabelText('Assistido em'), {
        target: { value: serie.watchedAt },
    })
}
