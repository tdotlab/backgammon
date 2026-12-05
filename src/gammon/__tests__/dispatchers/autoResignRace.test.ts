import { boardState } from 'tsgammon-core/BoardState'
import { BoardStateNode, CubeState } from 'tsgammon-core'
import { ResignOffer } from 'tsgammon-core/ResignOffer'
import { redRSAutoOperator } from '../../components/operators/RSAutoOperators'

function position(myPoint: number, opponentPoint: number) {
    const points = Array(26).fill(0)
    points[myPoint] = 15
    points[opponentPoint] = -2
    return boardState(points, [0, 13])
}

function offers(myPoint: number, opponentPoint: number): ResignOffer[] {
    const result: ResignOffer[] = []
    const board = position(myPoint, opponentPoint)
    redRSAutoOperator().operateRedOfferAction(
        (offer) => result.push(offer), undefined, {} as CubeState, board,
        { dices: [1, 2] } as BoardStateNode
    )
    return result
}

test('does not resign while the checkers are still in contact', () => {
    expect(offers(1, 6)).toEqual([])
})

test('can offer resignation when both sides have passed each other', () => {
    expect(offers(19, 6)).toEqual([ResignOffer.Single])
})
