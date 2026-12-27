import groupBy from "lodash-es/groupBy.js";
import orderBy from "lodash-es/orderBy.js";

type IdStat = {
  id: number;
  count: number;
};

type SortDirection = "asc" | "desc";

const sortedMostCommonIds = (
  idList: number[],
  sortDirection: SortDirection,
): IdStat[] => {
  return orderBy(
    Object.entries(groupBy(idList)).map((i) => {
      return { id: parseInt(i[0]), count: i[1].length };
    }),
    ["count"],
    [sortDirection],
  );
};

export const multiplyThreeMostCommonIds = (idList: number[]): number =>
  sortedMostCommonIds(idList, "desc")
    .slice(0, 3)
    .map((i) => i.id)
    .reduce((i, v) => i * v);

export const multiplyThreeLeastCommonIds = (idList: number[]): number =>
  sortedMostCommonIds(idList, "asc")
    .slice(0, 3)
    .map((i) => i.id)
    .reduce((i, v) => i * v);
