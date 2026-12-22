import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Register from './Register'
import { fillForm } from '../test/serieFixtures'

describe('Register', () => {
    it('shows a success message after saving', async () => {
        const user = userEvent.setup()
        const onSave = vi.fn().mockResolvedValue()

        render(<Register onSave={onSave} />)
        await fillForm(user)
        await user.click(screen.getByRole('button', { name: /salvar/i }))

        expect(onSave).toHaveBeenCalledTimes(1)
        expect(
            await screen.findByText('Série cadastrada com sucesso')
        ).toBeInTheDocument()
    })

    it('shows an error message when saving fails', async () => {
        const user = userEvent.setup()
        const onSave = vi.fn().mockRejectedValue(new Error('boom'))

        render(<Register onSave={onSave} />)
        await fillForm(user)
        await user.click(screen.getByRole('button', { name: /salvar/i }))

        expect(
            await screen.findByText('Não foi possível cadastrar a série')
        ).toBeInTheDocument()
        expect(screen.queryByText('Série cadastrada com sucesso')).not.toBeInTheDocument()
    })
})
