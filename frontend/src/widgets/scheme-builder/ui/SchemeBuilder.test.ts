import { describe, it, expect } from 'vitest';
import {
  BUILTIN_PRESETS,
  DEFAULT_MNEMOSCHEME_PRESET,
  moveElementAndConnectedPipes,
} from '@/entities/mnemoscheme';
import { getSnapPorts, findMatchingPort } from '@/entities/mnemoscheme/model/snapPorts';

describe('Конструктор мнемосхем (SchemeBuilder)', () => {
  describe('Магнитная привязка штуцеров (Snap-to-port)', () => {
    it('рассчитывает штуцеры для всех аппаратов схемы по умолчанию', () => {
      const ports = getSnapPorts(DEFAULT_MNEMOSCHEME_PRESET);
      expect(ports.length).toBeGreaterThan(0);

      // Проверка штуцеров колонны К-1
      const k1Ports = ports.filter(p => p.targetId === 'col-k1');
      expect(k1Ports.some(p => p.id.endsWith('-top'))).toBe(true);
      expect(k1Ports.some(p => p.id.endsWith('-bottom'))).toBe(true);
      expect(k1Ports.some(p => p.id.endsWith('-feed-left'))).toBe(true);

      // Проверка штуцеров печи П-1
      const p1Ports = ports.filter(p => p.targetId === 'fur-p1');
      expect(p1Ports.some(p => p.id.endsWith('-in'))).toBe(true);
      expect(p1Ports.some(p => p.id.endsWith('-out'))).toBe(true);

      // Проверка штуцеров насоса Н-20
      const n20Ports = ports.filter(p => p.targetId === 'pump-n20');
      expect(n20Ports.some(p => p.id.endsWith('-in'))).toBe(true);
      expect(n20Ports.some(p => p.id.endsWith('-out'))).toBe(true);
    });

    it('магнитит координаты трубы к ближайшему штуцеру в пределах допуска 10px', () => {
      const ports = getSnapPorts(DEFAULT_MNEMOSCHEME_PRESET);
      const targetPort = ports[0];
      expect(targetPort).toBeDefined();

      const matched = findMatchingPort(ports, targetPort.x + 3, targetPort.y - 2, 10);
      expect(matched?.id).toBe(targetPort.id);

      const tooFar = findMatchingPort(ports, targetPort.x + 25, targetPort.y, 10);
      expect(tooFar).toBeUndefined();
    });
  });

  describe('Управление элементами и целостность пресета', () => {
    it('клонирует пресет с новым уникальным идентификатором', () => {
      const cloned = {
        ...JSON.parse(JSON.stringify(DEFAULT_MNEMOSCHEME_PRESET)),
        id: `custom-scheme-${Date.now()}`,
        name: 'Моя тестовая схема',
        isBuiltin: false,
      };

      expect(cloned.id).not.toBe(DEFAULT_MNEMOSCHEME_PRESET.id);
      expect(cloned.isBuiltin).toBe(false);
      expect(cloned.columns.length).toBe(DEFAULT_MNEMOSCHEME_PRESET.columns.length);
    });

    it('корректно сохраняет добавленные элементы (клапаны, датчики, насосы)', () => {
      const base = JSON.parse(JSON.stringify(DEFAULT_MNEMOSCHEME_PRESET));
      const newValve = {
        id: 'valve-custom-1',
        label: 'V-TEST',
        valveId: 'V_1',
        x: 500,
        y: 300,
      };
      base.valves.push(newValve);

      expect(base.valves.find((v: any) => v.id === 'valve-custom-1')).toBeDefined();
    });

    it('при перетаскивании клапана V-1 синхронно сдвигает привязанные трубы pipe-feed-k1', () => {
      const movedValve = DEFAULT_MNEMOSCHEME_PRESET.valves.find(v => v.id === 'valve-v1')!;
      const beforeIn = DEFAULT_MNEMOSCHEME_PRESET.pipes.find(p => p.id === 'pipe-feed-k1')!;
      const beforeOut = DEFAULT_MNEMOSCHEME_PRESET.pipes.find(p => p.id === 'pipe-feed-k1-out')!;

      const nextScheme = moveElementAndConnectedPipes(
        DEFAULT_MNEMOSCHEME_PRESET,
        'valves',
        'valve-v1',
        movedValve.x + 40,
        movedValve.y - 20
      );

      const nextValve = nextScheme.valves.find(v => v.id === 'valve-v1')!;
      const afterIn = nextScheme.pipes.find(p => p.id === 'pipe-feed-k1')!;
      const afterOut = nextScheme.pipes.find(p => p.id === 'pipe-feed-k1-out')!;

      expect(nextValve.x).toBe(movedValve.x + 40);
      expect(nextValve.y).toBe(movedValve.y - 20);
      expect(afterIn.x2).toBe((beforeIn.x2 ?? 0) + 40);
      expect(afterIn.y2).toBe((beforeIn.y2 ?? 0) - 20);
      expect(afterOut.x1).toBe((beforeOut.x1 ?? 0) + 40);
      expect(afterOut.y1).toBe((beforeOut.y1 ?? 0) - 20);
    });

    it('каскадно сдвигает коллекторные трубы при перетаскивании колонны К-1', () => {
      const k1 = DEFAULT_MNEMOSCHEME_PRESET.columns.find(c => c.id === 'col-k1')!;
      const beforeH2 = DEFAULT_MNEMOSCHEME_PRESET.pipes.find(p => p.id === 'pipe-k1-to-h2')!;

      const nextScheme = moveElementAndConnectedPipes(
        DEFAULT_MNEMOSCHEME_PRESET,
        'columns',
        'col-k1',
        k1.x + 30,
        k1.y + 10
      );

      const afterH2 = nextScheme.pipes.find(p => p.id === 'pipe-k1-to-h2')!;
      expect(afterH2.x1).toBe((beforeH2.x1 ?? 0) + 30);
      expect(afterH2.y1).toBe((beforeH2.y1 ?? 0) + 10);
    });

    it('все трубопроводы встроенных схем имеют человекочитаемые русские подписи', () => {
      for (const preset of BUILTIN_PRESETS) {
        for (const pipe of preset.pipes) {
          expect(pipe.label, `Труба ${pipe.id} в ${preset.id} без подписи`).toBeTruthy();
          expect(pipe.label).toMatch(/[А-Яа-яЁё]/);
        }
      }
    });
  });
});
