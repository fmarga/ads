import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import List from './List'
import { SERIES } from '../test/serieFixtures'

function renderPage(props = {}) {
    return render(
        <List
            series={SERIES}
            loading={false}
            error={null}
            onUpdate={vi.fn().mockResolvedValue()}
            onDelete={vi.fn().mockResolvedValue()}
            {...props}
        />
    )
}

describe('List', () => {
    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('shows the loading message while loading', () => {
        renderPage({ series: [], loading: true })

        expect(screen.getByText('Carregando séries...')).toBeInTheDocument()
        expect(screen.queryByRole('table')).not.toBeInTheDocument()
    })

    it('shows the error message when loading fails', () => {
        renderPage({ series: [], error: 'Não foi possível carregar as séries' })

        expect(screen.getByText('Não foi possível carregar as séries')).toBeInTheDocument()
        expect(screen.queryByRole('table')).not.toBeInTheDocument()
    })

    it('filters the series by title', async () => {
        const user = userEvent.setup()

        renderPage()
        await user.type(screen.getByLabelText('Buscar por título'), 'break')

        expect(screen.getByText('Breaking Bad')).toBeInTheDocument()
        expect(screen.queryByText('The Office')).not.toBeInTheDocument()
    })
})
