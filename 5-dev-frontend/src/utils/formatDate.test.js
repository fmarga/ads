import formatDate from './formatDate'

describe('formatDate', () => {
    it('converts an iso date into dd/mm/yyyy', () => {
        expect(formatDate('2005-03-24')).toBe('24/03/2005')
    })
})
