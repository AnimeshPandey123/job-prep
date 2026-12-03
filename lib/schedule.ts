import { isoWeek } from "./dates";
import { drillsInLane } from "./drills";
import type { Drill, LaneId } from "./types";
import { laneByWeekday } from "./culture";

export function laneForDate(date: Date) {
  return laneByWeekday[date.getDay()];
}

export function drillForLane(lane: LaneId, date: Date, offset = 0): Drill {
  const pool = drillsInLane(lane);
  const index = (isoWeek(date) + offset) % pool.length;
  return pool[index];
}

export function drillForDate(date: Date, offset = 0): Drill {
  return drillForLane(laneForDate(date).id, date, offset);
}
