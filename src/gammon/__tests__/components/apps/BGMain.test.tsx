import { fireEvent, render, screen } from '@testing-library/react'
import { BGMain } from '../../../components/apps/BGMain'

describe('ProxyGammon entry flow', () => {
    test('offers fast computer and local matches before advanced setup', () => {
        render(<BGMain />)

        expect(
            screen.getByRole('button', { name: 'Play against computer' })
        ).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: 'Two players' })
        ).toBeInTheDocument()
        expect(screen.getByText('Match length')).not.toBeVisible()
    })

    test('starts a standard three-point local match in one action', () => {
        render(<BGMain />)

        fireEvent.click(screen.getByRole('button', { name: 'Two players' }))

        expect(screen.getByTestId('tid_gammonboard')).toBeInTheDocument()
        expect(screen.getByText('3-point match')).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: 'New match' })
        ).toBeInTheDocument()
    })

    test('starts from the chosen score when moves are not recorded', () => {
        render(<BGMain />)

        fireEvent.click(screen.getByLabelText('record moves'))
        fireEvent.click(screen.getByLabelText('7pt'))
        setScore(3, 2)
        fireEvent.click(startCustomMatch())

        expect(
            screen.getByText('Score: Red:3 - White:2', { exact: false })
        ).toBeInTheDocument()
    })
})

describe('Crawford setting', () => {
    const crawford = () => screen.getByLabelText('crawford game')

    test('follows the score after a shorter match lowers it', () => {
        render(<BGMain />)

        fireEvent.click(screen.getByLabelText('7pt'))
        setScore(4, 0)
        expect(crawford()).not.toBeChecked()

        // 4-0 becomes 2-0 in a three-point match, one point from winning
        fireEvent.click(screen.getByLabelText('3pt'))
        expect(crawford()).toBeChecked()
    })

    test('is switched off when the score is reset', () => {
        render(<BGMain />)

        setScore(2, 0)
        expect(crawford()).toBeChecked()

        fireEvent.click(document.getElementById('reset_score') as HTMLElement)
        expect(crawford()).not.toBeChecked()
    })
})

describe('PositionID field', () => {
    const enter = (value: string) =>
        fireEvent.change(screen.getByLabelText('PositionID:'), {
            target: { value },
        })

    test('does not start a match from text that is not a PositionID', () => {
        render(<BGMain />)

        enter('4HPwATD')
        expect(startCustomMatch()).toBeDisabled()

        enter('4HPwATDgc/ABMA')
        expect(startCustomMatch()).toBeEnabled()

        enter('')
        expect(startCustomMatch()).toBeEnabled()
    })
})

function startCustomMatch() {
    return document.getElementById('startBGMatch') as HTMLElement
}

function setScore(red: number, white: number) {
    fireEvent.change(document.getElementById('score_red') as HTMLElement, {
        target: { value: red },
    })
    fireEvent.change(document.getElementById('score_white') as HTMLElement, {
        target: { value: white },
    })
}
