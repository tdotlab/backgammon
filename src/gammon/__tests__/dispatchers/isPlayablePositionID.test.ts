import { boardState } from 'tsgammon-core/BoardState'
import { toPositionID } from 'tsgammon-core/utils/toPositionID'
import { isPlayablePositionID } from '../../components/utils/isPlayablePositionID'

test('accepts the opening position', () => {
    expect(isPlayablePositionID('4HPwATDgc/ABMA')).toBe(true)
    expect(isPlayablePositionID('4HPwATDgc/ABMA==')).toBe(true)
})

test('accepts positions with checkers on the bar and borne off', () => {
    const points = Array(26).fill(0)
    points[0] = 1
    points[24] = 3
    points[25] = -1
    points[1] = -2
    const id = toPositionID(boardState(points, [11, 12]))
    expect(isPlayablePositionID(id)).toBe(true)
})

test.each([
    ['half-typed', '4HPwATD'],
    ['one letter short', '4HPwATDgc/ABM'],
    ['not a PositionID', 'hello world!!!'],
    ['too many checkers', '//////////////'],
    ['an empty board', 'AAAAAAAAAAAAAA'],
])('rejects text that is %s', (_, id) => {
    expect(isPlayablePositionID(id)).toBe(false)
})
