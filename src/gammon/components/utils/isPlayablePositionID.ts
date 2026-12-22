import { decodePositionID } from 'tsgammon-core/utils/decodePositionID'
import { toPositionID } from 'tsgammon-core/utils/toPositionID'

/**
 * decodePositionID() accepts any text and returns some board for it.
 * This tells whether the text really is a PositionID that a game can start
 * from: it survives a round trip, and each side has 1 to 15 checkers.
 */
export function isPlayablePositionID(positionID: string): boolean {
    if (!/^[A-Za-z0-9+/]{14}(==)?$/.test(positionID)) {
        return false
    }
    const board = decodePositionID(positionID)
    const hasCheckers = (count: number) => 1 <= count && count <= 15
    return (
        hasCheckers(board.pieceCount) &&
        hasCheckers(board.opponentPieceCount) &&
        toPositionID(board) === positionID.substring(0, 14)
    )
}
