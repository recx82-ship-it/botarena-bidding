// BotArena bidding strategy — deterministic, no randomness, no clock.
//
// How it chooses a bid: cost is 3 points per capacity unit, so a bid
// must be above 3*size, at or below the ceiling, and the order must fit
// the capacity left; otherwise it passes. When a valid bid exists it
// bids cost plus a margin that grows with how much room the ceiling
// leaves and how scarce capacity is against the orders remaining:
// scarce capacity bids nearer the ceiling (only worth spending on a
// well-paid order), plentiful capacity bids leaner to win more orders.
// Seat 2, which loses ties, shades one point lower when it can.
//
// Input: /input/<id>.in — line 1 is N, then N lines of
// "order size ceiling capacity seat". Output: /output/<id>.out, one
// line per moment: "pass" or the whole-number bid.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const COST_PER_UNIT = 3;
const ORDERS_PER_DUEL = 30;

/** A valid bid exists exactly when the ceiling beats the cost and the
 * order fits the capacity left; everywhere else only `pass` is right. */
export function validBidExists(size: number, ceiling: number, capacity: number): boolean {
  return ceiling > COST_PER_UNIT * size && size <= capacity;
}

export function chooseBid(
  order: number,
  size: number,
  ceiling: number,
  capacity: number,
  seat: number,
): number | null {
  const cost = COST_PER_UNIT * size;
  if (!validBidExists(size, ceiling, capacity)) return null;

  const room = ceiling - cost; // >= 1, bid is cost+1 .. ceiling
  const ordersLeft = Math.max(1, ORDERS_PER_DUEL - order + 1);
  // Capacity per remaining order, against the average order size of 3.
  const plenty = capacity / (ordersLeft * 3);
  // Margin share of the room: lean when capacity is plentiful,
  // nearer the ceiling when capacity is scarce.
  let share: number;
  if (plenty >= 1) share = 0.25;
  else if (plenty >= 0.5) share = 0.4;
  else if (plenty >= 0.25) share = 0.55;
  else share = 0.7;
  // Early in the duel keep capacity for better orders: bid a touch
  // higher; late, unspent capacity is wasted, so bid leaner.
  if (order <= 8) share += 0.1;
  if (order >= 26) share -= 0.15;
  if (share < 0.05) share = 0.05;
  if (share > 0.95) share = 0.95;

  let bid = cost + Math.max(1, Math.round(room * share));
  if (seat === 2 && bid > cost + 1) bid -= 1; // seat 2 loses ties
  if (bid > ceiling) bid = ceiling;
  if (bid <= cost) bid = cost + 1;
  return bid;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const text = readFileSync(join(inputDir, file), "utf8");
    const lines = text
      .replace(/^\uFEFF/, "")
      .split(/\r\n|\r|\n/)
      .filter((l) => l.trim() !== "");
    const n = Number.parseInt(lines[0] ?? "0", 10);
    const answers: string[] = [];
    for (let i = 1; i <= n; i++) {
      const parts = (lines[i] ?? "").trim().split(/\s+/).map(Number);
      const [order, size, ceiling, capacity, seat] = parts;
      const bid = chooseBid(order, size, ceiling, capacity, seat);
      answers.push(bid === null ? "pass" : String(bid));
    }
    const outName = file.replace(/\.in$/, ".out");
    writeFileSync(join(outputDir, outName), answers.join("\n") + "\n");
  }
}

main();
