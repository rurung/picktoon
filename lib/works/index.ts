import { duduclubWork } from "./duduclub";
import { dummyWorks } from "./dummies";
import type { Work } from "./types";

const works = [duduclubWork, ...dummyWorks];

const worksById = new Map<string, Work>(works.map((work) => [work.id, work]));

export function getWorks(): Work[] {
  return works;
}

export function getWorkById(workId: string): Work | undefined {
  return worksById.get(workId);
}

export function getWorkIds(): string[] {
  return works.map((work) => work.id);
}
