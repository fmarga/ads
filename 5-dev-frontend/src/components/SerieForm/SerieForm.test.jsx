import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SerieForm from './SerieForm'
import { VALID_SERIE, fillForm } from '../../test/serieFixtures'


describe('SerieForm', () => {
    it('shows errors and dont call onSave when form is empty', async () => {
        const user = userEvent.setup()
        const onSave = vi.fn()

        render(<SerieForm onSave={onSave} />)

        await user.click(screen.getByRole('button', { name: /salvar/i }))

        expect(screen.getByText('Título é obrigatório')).toBeInTheDocument()
        expect(onSave).not.toHaveBeenCalled()
    })

    it('calls onSave with filled form and converts seasons to number', async () => {
        const user = userEvent.setup()
        const onSave = vi.fn()

        render(<SerieForm onSave={onSave} />)

        await fillForm(user)
        await user.click(screen.getByRole('button', { name: /salvar/i }))

        expect(onSave).toHaveBeenCalledTimes(1)
        expect(onSave).toHaveBeenCalledWith({
            ...VALID_SERIE,
            seasons: 9,
        })
    })
})
