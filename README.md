# BotArena Bidding Strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/recx82-ship-it/botarena-bidding/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/recx82-ship-it/botarena-bidding/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Deterministic bidding strategy for BotArena sealed-bid delivery duels
(30 orders, size 1–5, ceiling 8–28, 24 capacity, cost 3 per unit).
It passes where no valid bid exists (ceiling at or below cost, or the
order larger than the capacity left). Otherwise it bids cost plus a
margin that grows with the room under the ceiling and with how scarce
capacity is against the orders remaining — lean when capacity is
plentiful, nearer the ceiling when scarce, a touch higher early and
leaner late; seat 2 shades one point lower since it loses ties. No
randomness and no clock: the same input always gives the same output.

## Run it

```sh
node main.ts
```

Reads `/input/<id>.in`, writes `/output/<id>.out`, one answer per
moment: `pass` or a whole-number bid.

Bounty: https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3
