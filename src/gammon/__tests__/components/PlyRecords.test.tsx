import { render } from '@testing-library/react'
import { score } from 'tsgammon-core'
import { PlyStateRecord } from 'tsgammon-core/records/PlyStateRecord'
import { defaultPlayersConf } from '../../components/PlayersConf'
import { PlyRecords } from '../../components/recordedGames/PlyRecords'

// jsdom has no layout, so give the list 100px and each row 30px
const PANE_HEIGHT = 100
const ROW_HEIGHT = 30
const scrollIntoView = jest.fn()

beforeEach(() => {
    window.HTMLElement.prototype.scrollIntoView = scrollIntoView
    jest.spyOn(
        window.HTMLElement.prototype,
        'getBoundingClientRect'
    ).mockImplementation(function (this: HTMLElement) {
        const pane = document.getElementById('scrollPane') as HTMLElement
        if (this === pane) {
            return { top: 0, bottom: PANE_HEIGHT } as DOMRect
        }
        const rows = Array.from(document.querySelectorAll('tr.record'))
        const index = rows.findIndex((row) => row.contains(this))
        const top = index * ROW_HEIGHT - pane.scrollTop
        return { top, bottom: top + ROW_HEIGHT } as DOMRect
    })
})

afterEach(() => {
    jest.restoreAllMocks()
})

function records(plies: number, selected?: number) {
    const plyRecords = Array.from({ length: plies }, () => ({
        plyRecord: { tag: 'Double', isRed: true, cubeValue: 1 },
        state: {},
    })) as unknown as PlyStateRecord<unknown>[]
    return (
        <PlyRecords
            {...{
                plyRecords,
                matchScore: score(),
                playersConf: defaultPlayersConf,
                selected,
                dispatcher: () => {
                    //
                },
            }}
        />
    )
}

test('keeps the latest move in view by scrolling the list, not the page', () => {
    const { rerender } = render(records(1))
    const pane = document.getElementById('scrollPane') as HTMLElement
    expect(pane.scrollTop).toBe(0)

    rerender(records(10))
    expect(pane.scrollTop).toBe(11 * ROW_HEIGHT - PANE_HEIGHT)

    rerender(records(10, 2))
    expect(pane.scrollTop).toBe(2 * ROW_HEIGHT)

    expect(scrollIntoView).not.toBeCalled()
})
