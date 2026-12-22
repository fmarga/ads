import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SerieList from './SerieList'
import { SERIES } from '../../test/serieFixtures'

function renderList(props = {}) {
    return render(
        <SerieList series={SERIES} onDelete={vi.fn()} onEdit={vi.fn()} {...props} />
    )
}

describe('SerieList', () => {
    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('shows a message when there is no serie', () => {
        renderList({ series: [] })

        expect(screen.getByText('Nenhuma série cadastrada')).toBeInTheDocument()
        expect(screen.queryByRole('table')).not.toBeInTheDocument()
    })

    it('renders one row per serie plus the header', () => {
        renderList()

        expect(screen.getAllByRole('row')).toHaveLength(SERIES.length + 1)
        expect(screen.getByText('The Office')).toBeInTheDocument()
        expect(screen.getByText('Breaking Bad')).toBeInTheDocument()
    })

    it('calls onEdit with the clicked serie', async () => {
        const user = userEvent.setup()
        const onEdit = vi.fn()

        renderList({ onEdit })
        await user.click(screen.getAllByRole('button', { name: 'Editar' })[1])

        expect(onEdit).toHaveBeenCalledWith(SERIES[1])
    })

    it('only deletes when the confirmation is accepted', async () => {
        const user = userEvent.setup()
        const onDelete = vi.fn()
        const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)

        renderList({ onDelete })
        await user.click(screen.getAllByRole('button', { name: 'Excluir' })[0])

        expect(confirm).toHaveBeenCalled()
        expect(onDelete).not.toHaveBeenCalled()

        confirm.mockReturnValue(true)
        await user.click(screen.getAllByRole('button', { name: 'Excluir' })[0])

        expect(onDelete).toHaveBeenCalledWith(SERIES[0].id)
    })
})
