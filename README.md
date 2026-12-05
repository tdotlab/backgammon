# ProxyGammon

ProxyGammon is a focused browser backgammon table: play a standard three-point match against a local computer opponent or hand the board to another player. It requires no account and sends no game data to a server.

The interface belongs to the [Proxydraft](https://proxydraft.com/) suite while keeping its own tactile, travel-board identity. Advanced setup remains available for alternate match lengths, rules, scores, computer sides, and PositionIDs.

## Run locally

```sh
npm ci
npm start
```

For a production bundle, run `npm run build`. Run the test suite with `npm test -- --watchAll=false`.

## Game engine and limitations

The rules and local neural-network opponent come from [`tsgammon-core`](https://www.npmjs.com/package/tsgammon-core). The opponent is intentionally lightweight and is not especially strong. Its cube decisions are not match-point aware. Unlimited matches use the Jacoby rule.

The original UI was created by [tkshio](https://github.com/tkshio/tsgammon-ui), with its neural network trained using [jgammon](https://github.com/tkshio/jgammon). ProxyGammon retains substantial parts of the upstream UI implementation and its `tsgammon-core` rules engine, while changing the product shell and responsive interface. This standalone repository started from [my-backgammon](https://github.com/tdotlab/my-backgammon), commit `b8cfac68a34bafcd2f0a35f484d3050f30b82827`; it does not include the earlier repository's Git history. The original upstream and fork remain available with their histories.

## License

Apache License 2.0. See [LICENSE.txt](LICENSE.txt). The underlying `tsgammon-core` package and other dependencies retain their respective licenses.
