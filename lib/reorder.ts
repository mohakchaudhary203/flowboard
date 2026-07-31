import { Task } from "./types";

/**
 * Returns a new tasks array with `taskId` moved into `targetColumnId` at
 * `targetIndex`, with `order` fields renumbered (0..n-1) for every column
 * touched by the move. Pure function — does not mutate its input.
 */
export function moveTask(
  tasks: Task[],
  taskId: string,
  targetColumnId: string,
  targetIndex: number
): Task[] {
  const moving = tasks.find((t) => t.id === taskId);
  if (!moving) return tasks;

  const sourceColumnId = moving.columnId;
  const rest = tasks.filter((t) => t.id !== taskId);

  const targetList = rest
    .filter((t) => t.columnId === targetColumnId)
    .sort((a, b) => a.order - b.order);

  const clampedIndex = Math.max(0, Math.min(targetIndex, targetList.length));
  targetList.splice(clampedIndex, 0, { ...moving, columnId: targetColumnId });

  const updatedTarget = targetList.map((t, i) => ({ ...t, order: i }));

  let updatedSource: Task[] = [];
  if (sourceColumnId !== targetColumnId) {
    const sourceList = rest
      .filter((t) => t.columnId === sourceColumnId)
      .sort((a, b) => a.order - b.order);
    updatedSource = sourceList.map((t, i) => ({ ...t, order: i }));
  }

  return tasks.map((t) => {
    const fromTarget = updatedTarget.find((x) => x.id === t.id);
    if (fromTarget) return fromTarget;
    const fromSource = updatedSource.find((x) => x.id === t.id);
    if (fromSource) return fromSource;
    return t;
  });
}
