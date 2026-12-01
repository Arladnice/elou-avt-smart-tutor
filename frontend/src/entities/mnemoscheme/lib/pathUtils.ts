import type { MnemoschemeConfig, PipelineConfig } from '../model/types';

/**
 * Сдвигает координаты всех абсолютных сегментов SVG пути (M, L, H, V) на dx и dy
 */
export function translateSvgPath(d: string, dx: number, dy: number): string {
  if (!d || (dx === 0 && dy === 0)) return d;
  return d.replace(/([A-DF-Za-df-z])([^A-DF-Za-df-z]*)/g, (_, cmd: string, argsStr: string) => {
    const upperCmd = cmd.toUpperCase();
    const isRelative = cmd !== upperCmd;
    if (isRelative) return _;
    const nums = (argsStr.trim().match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length === 0) return cmd;

    if (upperCmd === 'M' || upperCmd === 'L') {
      const shifted = nums.map((n, i) => (i % 2 === 0 ? Math.round(n + dx) : Math.round(n + dy)));
      const pairs: string[] = [];
      for (let i = 0; i < shifted.length; i += 2) {
        pairs.push(`${shifted[i]},${shifted[i + 1]}`);
      }
      return `${cmd} ${pairs.join(' ')}`;
    }
    if (upperCmd === 'H') {
      const shifted = nums.map(n => Math.round(n + dx));
      return `${cmd} ${shifted.join(' ')}`;
    }
    if (upperCmd === 'V') {
      const shifted = nums.map(n => Math.round(n + dy));
      return `${cmd} ${shifted.join(' ')}`;
    }
    return _;
  });
}

export interface PipeGeometryParams {
  d?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  routing?: 'direct' | 'elbow-hv' | 'elbow-vh' | 'step-h' | 'step-v';
  midX?: number;
  midY?: number;
}

/**
 * Вычисляет SVG-траекторию (d) трубопровода с поддержкой ортогональных изгибов 90°
 */
export function computePipePath(params: PipeGeometryParams): string | undefined {
  const { d, x1, y1, x2, y2, routing, midX, midY } = params;

  if (x1 === undefined || y1 === undefined || x2 === undefined || y2 === undefined) {
    return d;
  }

  // Если точки строго на одной прямой по горизонтали или вертикали — прямой отрезок
  if (x1 === x2 || y1 === y2) {
    return `M ${x1},${y1} L ${x2},${y2}`;
  }

  switch (routing) {
    case 'elbow-hv':
      // Г-образная: сначала по горизонтали до x2, затем по вертикали до y2
      return `M ${x1},${y1} H ${x2} V ${y2}`;

    case 'elbow-vh':
      // Г-образная: сначала по вертикали до y2, затем по горизонтали до x2
      return `M ${x1},${y1} V ${y2} H ${x2}`;

    case 'step-h': {
      // Z-ступенька (горизонтальная): H -> V -> H
      const mx = midX !== undefined ? midX : Math.round((x1 + x2) / 2 / 10) * 10;
      return `M ${x1},${y1} H ${mx} V ${y2} H ${x2}`;
    }

    case 'step-v': {
      // Z-ступенька (вертикальная): V -> H -> V
      const my = midY !== undefined ? midY : Math.round((y1 + y2) / 2 / 10) * 10;
      return `M ${x1},${y1} V ${my} H ${x2} V ${y2}`;
    }

    case 'direct':
      // Прямая наклонная линия
      return `M ${x1},${y1} L ${x2},${y2}`;

    default:
      if (d) return d;
      return `M ${x1},${y1} L ${x2},${y2}`;
  }
}

export type MovableCategory =
  | 'columns'
  | 'furnaces'
  | 'vessels'
  | 'pumps'
  | 'valves'
  | 'sensors'
  | 'pipes'
  | 'labels';

/**
 * Перемещает элемент мнемосхемы на координаты (x, y) и сдвигает все привязанные
 * через startAnchor/endAnchor концы трубопроводов (включая каскадные стыки труб).
 */
export function moveElementAndConnectedPipes(
  scheme: MnemoschemeConfig,
  category: MovableCategory,
  id: string,
  x: number,
  y: number
): MnemoschemeConfig {
  const list = (scheme[category] as Array<{ id: string; x?: number; y?: number }>) || [];
  const oldItem = list.find(item => item.id === id);
  if (!oldItem || (oldItem.x === x && oldItem.y === y)) {
    return scheme;
  }

  const dx = oldItem.x !== undefined ? x - oldItem.x : 0;
  const dy = oldItem.y !== undefined ? y - oldItem.y : 0;
  const updatedList = list.map(item => (item.id === id ? { ...item, x, y } : item));

  if (dx === 0 && dy === 0) {
    return { ...scheme, [category]: updatedList };
  }

  const movedPrefixes = new Set<string>([`${id}-`]);
  const updatedPipes: PipelineConfig[] = scheme.pipes.map(p => ({ ...p }));
  let anyPipeChanged = false;

  // Выявляем трубы, к свободным концам которых присоединены другие линии (тройники/коллекторы)
  const usedPipeEndpoints = new Set<string>();
  for (const pipe of updatedPipes) {
    if (pipe.startAnchor) usedPipeEndpoints.add(pipe.startAnchor);
    if (pipe.endAnchor) usedPipeEndpoints.add(pipe.endAnchor);
  }

  // Многопроходное распространение смещения на случай цепочек «узел → стояк → тройник/коллектор»
  let expanded = true;
  const startMoved = new Set<string>();
  const endMoved = new Set<string>();

  while (expanded) {
    expanded = false;
    for (const pipe of updatedPipes) {
      const hasStart = !startMoved.has(pipe.id) &&
        Boolean(pipe.startAnchor && Array.from(movedPrefixes).some(pref => pipe.startAnchor!.startsWith(pref)));
      const hasEnd = !endMoved.has(pipe.id) &&
        Boolean(pipe.endAnchor && Array.from(movedPrefixes).some(pref => pipe.endAnchor!.startsWith(pref)));

      if (hasStart && pipe.x1 !== undefined && pipe.y1 !== undefined) {
        pipe.x1 += dx;
        pipe.y1 += dy;
        startMoved.add(pipe.id);
        movedPrefixes.add(`${pipe.id}-start`);
        anyPipeChanged = true;
        expanded = true;

        // Если второй конец не закреплён за другим аппаратом, но служит тройником для других линий — сдвигаем его тоже
        if (!pipe.endAnchor && !endMoved.has(pipe.id) && usedPipeEndpoints.has(`${pipe.id}-end`)) {
          if (pipe.x2 !== undefined && pipe.y2 !== undefined) {
            pipe.x2 += dx;
            pipe.y2 += dy;
          }
          endMoved.add(pipe.id);
          movedPrefixes.add(`${pipe.id}-end`);
        }
      }

      if (hasEnd && pipe.x2 !== undefined && pipe.y2 !== undefined) {
        pipe.x2 += dx;
        pipe.y2 += dy;
        endMoved.add(pipe.id);
        movedPrefixes.add(`${pipe.id}-end`);
        anyPipeChanged = true;
        expanded = true;

        if (!pipe.startAnchor && !startMoved.has(pipe.id) && usedPipeEndpoints.has(`${pipe.id}-start`)) {
          if (pipe.x1 !== undefined && pipe.y1 !== undefined) {
            pipe.x1 += dx;
            pipe.y1 += dy;
          }
          startMoved.add(pipe.id);
          movedPrefixes.add(`${pipe.id}-start`);
        }
      }
    }
  }

  // Если оба конца трубы переехали вместе — сдвигаем и промежуточную ручку ступеньки
  for (const pipe of updatedPipes) {
    if (startMoved.has(pipe.id) && endMoved.has(pipe.id)) {
      if (pipe.midX !== undefined) pipe.midX += dx;
      if (pipe.midY !== undefined) pipe.midY += dy;
    }
  }

  return {
    ...scheme,
    [category]: updatedList,
    pipes: anyPipeChanged ? updatedPipes : scheme.pipes,
  };
}
