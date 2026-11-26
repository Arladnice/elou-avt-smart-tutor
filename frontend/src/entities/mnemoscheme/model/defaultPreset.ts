import type { MnemoschemeConfig } from './types';

export const DEFAULT_MNEMOSCHEME_ID = 'elou-avt-6-default';

export const DEFAULT_MNEMOSCHEME_PRESET: MnemoschemeConfig = {
  id: DEFAULT_MNEMOSCHEME_ID,
  name: 'ЭЛОУ-АВТ-6 (Штатный регламент)',
  description: 'Эталонная технологическая мнемосхема ЭЛОУ-АВТ-6 с полным контуром ЭЛОУ, колонн К-1/К-2, печей П-1/П-3 и насосных агрегатов',
  isBuiltin: true,
  width: 1260,
  height: 620,
  zones: [
    { id: 'zone-elou', x: 10, y: 10, width: 380, height: 600, label: 'ЭЛОУ' },
    { id: 'zone-k1', x: 400, y: 10, width: 390, height: 600, label: 'АТ' },
    { id: 'zone-k2', x: 800, y: 10, width: 450, height: 600, label: 'ВТ' },
  ],
  columns: [
    {
      id: 'col-k1',
      tag: 'К-1',
      equipmentId: 'K_1',
      x: 410,
      y: 120,
      levelBinding: 'L_1',
      alertBindings: ['steam_fail', 'valve_jam', 'power_fail'],
    },
    {
      id: 'col-k2',
      tag: 'К-2',
      equipmentId: 'K_2',
      x: 900,
      y: 160,
      levelBinding: 'L_2',
      alertBindings: ['vt_vacuum_loss', 'k2_pump_fail', 'steam_fail', 'power_fail'],
      tagOffsetY: 112,
    },
  ],
  furnaces: [
    {
      id: 'fur-p3',
      tag: 'П-3',
      equipmentId: 'P_3',
      x: 130,
      y: 430,
      flameBinding: 'Flame_P3',
      alertBindings: ['power_fail'],
    },
    {
      id: 'fur-p1',
      tag: 'П-1',
      equipmentId: 'P_1',
      x: 650,
      y: 430,
      flameBinding: 'Flame_P1',
      alertBindings: ['coil_overheat', 'power_fail'],
    },
  ],
  vessels: [
    {
      id: 'ves-e1',
      tag: 'Е-1',
      equipmentId: 'VESSEL_E_1',
      x: 620,
      y: 50,
      levelSensorBinding: 'L_E1',
      alertBindings: ['valve_jam', 'power_fail'],
    },
    {
      id: 'ves-e2',
      tag: 'Е-2',
      equipmentId: 'VESSEL_E_2',
      x: 1100,
      y: 70,
      levelSensorBinding: 'L_E2',
      alertBindings: ['vt_vacuum_loss', 'power_fail'],
    },
  ],
  pumps: [
    {
      id: 'pump-n20',
      tag: 'Н-20',
      equipmentId: 'N_20',
      x: 150,
      y: 100,
      alertBindings: ['pump_fail', 'power_fail'],
    },
    {
      id: 'pump-n3',
      tag: 'Н-3',
      equipmentId: 'N_3',
      x: 320,
      y: 470,
      direction: 'left',
      alertBindings: ['power_fail'],
    },
    {
      id: 'pump-n2',
      tag: 'Н-2',
      equipmentId: 'N_2',
      x: 580,
      y: 470,
      alertBindings: ['power_fail'],
    },
    {
      id: 'pump-n32',
      tag: 'Н-32',
      equipmentId: 'N_32',
      x: 1080,
      y: 490,
      tagOffsetY: -39,
      alertBindings: ['k2_pump_fail', 'power_fail'],
    },
    {
      id: 'pump-n4',
      tag: 'Н-4',
      equipmentId: 'N_4',
      x: 1080,
      y: 570,
      tagOffsetY: -39,
      alertBindings: ['k2_pump_fail', 'power_fail'],
    },
  ],
  valves: [
    {
      id: 'valve-v-elou',
      label: 'V-ELOU',
      valveId: 'V_ELOU',
      equipmentId: 'V_ELOU',
      x: 80,
      y: 60,
      rotate: 90,
      vertical: true,
      hideLabel: true,
    },
    {
      id: 'valve-v1',
      label: 'V-1',
      valveId: 'V_1',
      equipmentId: 'V_1',
      x: 310,
      y: 190,
    },
    {
      id: 'valve-v2',
      label: 'V-2',
      valveId: 'V_2',
      equipmentId: 'V_2',
      x: 480,
      y: 50,
      rotate: 90,
      vertical: true,
    },
    {
      id: 'valve-ve1-drain',
      label: 'ДРЕН Е-1',
      valveId: 'V_E1_DRAIN',
      x: 680,
      y: 120,
      rotate: 90,
      vertical: true,
      hideLabel: true,
    },
    {
      id: 'valve-steam-k1',
      label: 'ПАР К-1',
      valveId: 'V_STEAM_K1',
      x: 570,
      y: 240,
    },
    {
      id: 'valve-vp3-1',
      label: 'V-П3-1',
      valveId: 'V_P3_OUT',
      x: 260,
      y: 470,
    },
    {
      id: 'valve-vp3-2',
      label: 'V-П3-2',
      valveId: 'V_P3_RETURN',
      x: 290,
      y: 280,
    },
    {
      id: 'valve-fuel-p3',
      label: 'ТОПЛ. П-3',
      valveId: 'FUEL_P3',
      x: 180,
      y: 530,
      rotate: 90,
      vertical: true,
      hideLabel: true,
    },
    {
      id: 'valve-vp1',
      label: 'V-П1',
      valveId: 'V_P1_IN',
      x: 630,
      y: 470,
    },
    {
      id: 'valve-v3',
      label: 'V-3',
      valveId: 'V_3',
      equipmentId: 'V_3',
      x: 820,
      y: 350,
      rotate: 90,
      vertical: true,
    },
    {
      id: 'valve-fuel-p1',
      label: 'ТОПЛ. П-1',
      valveId: 'FUEL_P1',
      x: 700,
      y: 530,
      rotate: 90,
      vertical: true,
      hideLabel: true,
    },
    {
      id: 'valve-vk2-relief',
      label: 'СБРОС К-2',
      valveId: 'V_K2_RELIEF',
      x: 960,
      y: 60,
      rotate: 90,
      vertical: true,
    },
    {
      id: 'valve-ve2-drain',
      label: 'ДРЕН Е-2',
      valveId: 'V_E2_DRAIN',
      x: 1160,
      y: 140,
      rotate: 90,
      vertical: true,
      hideLabel: true,
    },
    {
      id: 'valve-steam-k2',
      label: 'ПАР К-2',
      valveId: 'V_STEAM_K2',
      x: 1140,
      y: 270,
      hideLabel: true,
    },
    {
      id: 'valve-vk2-out-32',
      label: 'V-Н32',
      valveId: 'V_K2_OUT_32',
      x: 1180,
      y: 490,
    },
    {
      id: 'valve-vk2-out-4',
      label: 'V-Н4',
      valveId: 'V_K2_OUT_4',
      x: 1180,
      y: 570,
    },
  ],
  sensors: [
    {
      id: 'sensor-sal1',
      tag: 'Sal-1',
      sensorKey: 'Sal_1',
      unit: 'мг/л',
      x: 90,
      y: 170,
    },
    {
      id: 'sensor-w1',
      tag: 'W-1',
      sensorKey: 'W_1',
      unit: '%',
      x: 180,
      y: 170,
    },
    {
      id: 'sensor-p1',
      tag: 'P-1 · К-1',
      sensorKey: 'P_1',
      unit: 'МПа',
      x: 590,
      y: 190,
      showSparkline: true,
      minLimit: 0.05,
      maxLimit: 0.5,
    },
    {
      id: 'sensor-l1',
      tag: 'L-1 · К-1',
      sensorKey: 'L_1',
      unit: '%',
      x: 620,
      y: 330,
      showLevelGauge: true,
      fullScaleMm: 2000,
    },
    {
      id: 'sensor-t1',
      tag: 'T-1 · П-1',
      sensorKey: 'T_1',
      unit: '°C',
      x: 700,
      y: 390,
      showSparkline: true,
      minLimit: 240,
      maxLimit: 380,
    },
    {
      id: 'sensor-t3',
      tag: 'T-3 · П-3',
      sensorKey: 'T_3',
      unit: '°C',
      x: 180,
      y: 390,
      showSparkline: true,
      minLimit: 240,
      maxLimit: 380,
    },
    {
      id: 'sensor-pvac',
      tag: 'P-vac · К-2',
      sensorKey: 'P_vac',
      unit: 'МПа',
      x: 1100,
      y: 210,
    },
    {
      id: 'sensor-t2',
      tag: 'T-2 · К-2',
      sensorKey: 'T_2',
      unit: '°C',
      x: 1100,
      y: 340,
      showSparkline: true,
      minLimit: 180,
      maxLimit: 420,
    },
    {
      id: 'sensor-l2',
      tag: 'L-2 · К-2',
      sensorKey: 'L_2',
      unit: '%',
      x: 1100,
      y: 410,
      showLevelGauge: true,
      fullScaleMm: 4000,
    },
  ],
  pipes: [
    { id: 'pipe-feed-in', label: 'Подача нефти из ЭЛОУ', kind: 'crude', x1: 60, y1: 100, x2: 120, y2: 100, routing: 'direct', endAnchor: 'pump-n20-in' },
    { id: 'pipe-demulsifier', label: 'Подача деэмульгатора (до V-ELOU)', kind: 'demulsifier', flowBinding: 'demulsifier', x1: 80, y1: 30, x2: 80, y2: 40, routing: 'direct', endAnchor: 'valve-v-elou-in' },
    { id: 'pipe-demulsifier-out', label: 'Ввод деэмульгатора в поток', kind: 'demulsifier', flowBinding: 'demulsifier', x1: 80, y1: 80, x2: 80, y2: 100, routing: 'direct', startAnchor: 'valve-v-elou-out' },
    { id: 'pipe-feed-k1', label: 'Подача сырья (Н-20 → V-1)', kind: 'crude', flowBinding: 'k1Feed', x1: 180, y1: 100, x2: 290, y2: 190, routing: 'step-h', midX: 250, startAnchor: 'pump-n20-out', endAnchor: 'valve-v1-in' },
    { id: 'pipe-feed-k1-out', label: 'Подача сырья (V-1 → К-1)', kind: 'crude', flowBinding: 'k1Feed', cutOffValve: 'V_1', x1: 330, y1: 190, x2: 410, y2: 190, routing: 'direct', startAnchor: 'valve-v1-out', endAnchor: 'col-k1-feed-upper' },
    { id: 'pipe-gas-flare-1', label: 'Отвод паров верха К-1 (к V-2 и Е-1)', kind: 'gas', flowBinding: 'k1Relief', x1: 480, y1: 120, x2: 480, y2: 70, routing: 'direct', startAnchor: 'col-k1-top', endAnchor: 'valve-v2-out' },
    { id: 'pipe-gas-relief-1', label: 'Пары верха К-1 в ёмкость Е-1', kind: 'gas', flowBinding: 'k1Relief', x1: 480, y1: 70, x2: 620, y2: 70, routing: 'direct', startAnchor: 'valve-v2-out', endAnchor: 'ves-e1-in' },
    { id: 'pipe-gas-flare-1-out', label: 'Сброс газа К-1 на факел (после V-2)', kind: 'gas', flowBinding: 'k1Relief', cutOffValve: 'V_2', x1: 480, y1: 30, x2: 580, y2: 30, routing: 'direct', startAnchor: 'valve-v2-in' },
    { id: 'pipe-drain-e1', label: 'Дренаж солёной воды ёмкости Е-1', kind: 'drain', flowBinding: 'e1Drain', cutOffValve: 'V_E1_DRAIN', x1: 680, y1: 90, x2: 680, y2: 140, routing: 'direct', startAnchor: 'ves-e1-drain', endAnchor: 'valve-ve1-drain-out' },
    { id: 'pipe-steam-k1', label: 'Подвод отпарного пара к К-1', kind: 'steam', flowBinding: 'steamK1', x1: 610, y1: 240, x2: 590, y2: 240, routing: 'direct', endAnchor: 'valve-steam-k1-out' },
    { id: 'pipe-steam-k1-in', label: 'Отпарной пар в колонну К-1', kind: 'steam', flowBinding: 'steamK1', cutOffValve: 'V_STEAM_K1', x1: 550, y1: 240, x2: 518, y2: 240, routing: 'direct', startAnchor: 'valve-steam-k1-in', endAnchor: 'col-k1-steam' },
    { id: 'pipe-k1-bottom', label: 'Выход кубового остатка К-1', kind: 'crude', flowBinding: 'k1BottomOutflow', x1: 480, y1: 410, x2: 480, y2: 470, routing: 'direct', startAnchor: 'col-k1-bottom' },
    { id: 'pipe-k1-loop-p3', label: 'Циркуляция куба К-1 к Н-3', kind: 'crude', flowBinding: 'k1Loop', x1: 480, y1: 470, x2: 350, y2: 470, routing: 'direct', startAnchor: 'pipe-k1-bottom-end', endAnchor: 'pump-n3-out' },
    { id: 'pipe-h3-to-p3', label: 'Подача от Н-3 к V-П3-1', kind: 'crude', flowBinding: 'k1Loop', x1: 290, y1: 470, x2: 280, y2: 470, routing: 'direct', startAnchor: 'pump-n3-in', endAnchor: 'valve-vp3-1-out' },
    { id: 'pipe-vp3-1-to-p3', label: 'Подача в печь П-3 (после V-П3-1)', kind: 'crude', flowBinding: 'k1Loop', cutOffValve: 'V_P3_OUT', x1: 240, y1: 470, x2: 220, y2: 470, routing: 'direct', startAnchor: 'valve-vp3-1-in', endAnchor: 'fur-p3-out' },
    { id: 'pipe-p3-to-k1', label: 'Выход печи П-3 к V-П3-2', kind: 'crude', flowBinding: 'k1Loop', cutOffValve: 'V_P3_RETURN', x1: 130, y1: 470, x2: 270, y2: 280, routing: 'step-h', midX: 70, startAnchor: 'fur-p3-in', endAnchor: 'valve-vp3-2-in' },
    { id: 'pipe-p3-to-k1-out', label: 'Возврат из V-П3-2 в колонну К-1', kind: 'crude', flowBinding: 'k1Loop', cutOffValve: 'V_P3_RETURN', x1: 310, y1: 280, x2: 410, y2: 280, routing: 'direct', startAnchor: 'valve-vp3-2-out', endAnchor: 'col-k1-feed-lower' },
    { id: 'pipe-fuel-p3', label: 'Топливный газ в печь П-3', kind: 'fuel', flowBinding: 'fuelP3', x1: 180, y1: 500, x2: 180, y2: 550, routing: 'direct', startAnchor: 'fur-p3-fuel', endAnchor: 'valve-fuel-p3-out' },
    { id: 'pipe-steam-p3', label: 'Подача пара в змеевик П-3', kind: 'steam', x1: 130, y1: 450, x2: 90, y2: 450, routing: 'direct', startAnchor: 'fur-p3-steam' },
    { id: 'pipe-k1-to-h2', label: 'Подача куба К-1 к насосу Н-2', kind: 'crude', flowBinding: 'k2Feed', x1: 480, y1: 470, x2: 550, y2: 470, routing: 'direct', startAnchor: 'pipe-k1-bottom-end', endAnchor: 'pump-n2-in' },
    { id: 'pipe-h2-to-p1', label: 'Нагнетание Н-2 к V-П1', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_P1_IN', x1: 610, y1: 470, x2: 610, y2: 470, routing: 'direct', startAnchor: 'pump-n2-out', endAnchor: 'valve-vp1-in' },
    { id: 'pipe-vp1-to-p1', label: 'Вход от V-П1 в печь П-1', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_P1_IN', x1: 650, y1: 470, x2: 650, y2: 470, routing: 'direct', startAnchor: 'valve-vp1-out', endAnchor: 'fur-p1-in' },
    { id: 'pipe-p1-to-k2', label: 'Нагретый продукт П-1 к V-3', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_3', x1: 740, y1: 470, x2: 820, y2: 370, routing: 'elbow-hv', startAnchor: 'fur-p1-out', endAnchor: 'valve-v3-out' },
    { id: 'pipe-v3-to-k2', label: 'Подача от V-3 в колонну К-2', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_3', x1: 820, y1: 330, x2: 900, y2: 250, routing: 'elbow-vh', startAnchor: 'valve-v3-in', endAnchor: 'col-k2-feed-left' },
    { id: 'pipe-fuel-p1', label: 'Топливный газ в печь П-1', kind: 'fuel', flowBinding: 'fuelP1', x1: 700, y1: 500, x2: 700, y2: 550, routing: 'direct', startAnchor: 'fur-p1-fuel', endAnchor: 'valve-fuel-p1-out' },
    { id: 'pipe-steam-p1', label: 'Подача пара в змеевик П-1', kind: 'steam', x1: 740, y1: 450, x2: 790, y2: 450, routing: 'direct', startAnchor: 'fur-p1-steam' },
    { id: 'pipe-gas-flare-2', label: 'Отвод паров верха К-2 (к Е-2 и клапану)', kind: 'gas', flowBinding: 'k2Relief', x1: 960, y1: 160, x2: 960, y2: 80, routing: 'direct', startAnchor: 'col-k2-top', endAnchor: 'valve-vk2-relief-out' },
    { id: 'pipe-gas-relief-2', label: 'Пары верха К-2 в ёмкость Е-2', kind: 'gas', flowBinding: 'k2Relief', x1: 960, y1: 90, x2: 1100, y2: 90, routing: 'direct', startAnchor: 'valve-vk2-relief-out', endAnchor: 'ves-e2-in' },
    { id: 'pipe-gas-flare-2-out', label: 'Сброс вакуума К-2 (после клапана)', kind: 'gas', flowBinding: 'k2Relief', cutOffValve: 'V_K2_RELIEF', x1: 960, y1: 40, x2: 1080, y2: 30, routing: 'elbow-vh', startAnchor: 'valve-vk2-relief-in' },
    { id: 'pipe-drain-e2', label: 'Дренаж ёмкости Е-2', kind: 'drain', flowBinding: 'e2Drain', cutOffValve: 'V_E2_DRAIN', x1: 1160, y1: 110, x2: 1160, y2: 160, routing: 'direct', startAnchor: 'ves-e2-drain', endAnchor: 'valve-ve2-drain-out' },
    { id: 'pipe-steam-k2', label: 'Подвод отпарного пара к К-2', kind: 'steam', flowBinding: 'steamK2', x1: 1240, y1: 270, x2: 1160, y2: 270, routing: 'direct', endAnchor: 'valve-steam-k2-out' },
    { id: 'pipe-steam-k2-in', label: 'Отпарной пар в колонну К-2', kind: 'steam', flowBinding: 'steamK2', cutOffValve: 'V_STEAM_K2', x1: 1120, y1: 270, x2: 1010, y2: 270, routing: 'direct', startAnchor: 'valve-steam-k2-in', endAnchor: 'col-k2-steam' },
    { id: 'pipe-k2-to-h32', label: 'Выход куба К-2 к насосу Н-32', kind: 'crude', flowBinding: 'k2Outflow32', x1: 960, y1: 450, x2: 1050, y2: 490, routing: 'elbow-vh', startAnchor: 'col-k2-bottom', endAnchor: 'pump-n32-in' },
    { id: 'pipe-h32-to-v', label: 'Нагнетание Н-32 к V-Н32', kind: 'crude', flowBinding: 'k2Outflow32', x1: 1110, y1: 490, x2: 1160, y2: 490, routing: 'direct', startAnchor: 'pump-n32-out', endAnchor: 'valve-vk2-out-32-in' },
    { id: 'pipe-h32-out', label: 'Откачка гудрона Н-32 (в парк)', kind: 'crude', flowBinding: 'k2Outflow32', cutOffValve: 'V_K2_OUT_32', x1: 1200, y1: 490, x2: 1240, y2: 490, routing: 'direct', startAnchor: 'valve-vk2-out-32-out' },
    { id: 'pipe-k2-to-h4', label: 'Выход куба К-2 к насосу Н-4', kind: 'crude', flowBinding: 'k2Outflow4', x1: 960, y1: 450, x2: 1050, y2: 570, routing: 'elbow-vh', startAnchor: 'col-k2-bottom', endAnchor: 'pump-n4-in' },
    { id: 'pipe-h4-to-v', label: 'Нагнетание Н-4 к V-Н4', kind: 'crude', flowBinding: 'k2Outflow4', x1: 1110, y1: 570, x2: 1160, y2: 570, routing: 'direct', startAnchor: 'pump-n4-out', endAnchor: 'valve-vk2-out-4-in' },
    { id: 'pipe-h4-out', label: 'Откачка гудрона Н-4 (в парк)', kind: 'crude', flowBinding: 'k2Outflow4', cutOffValve: 'V_K2_OUT_4', x1: 1200, y1: 570, x2: 1240, y2: 570, routing: 'direct', startAnchor: 'valve-vk2-out-4-out' },
  ],
  labels: [
    { id: 'lbl-elou', x: 20, y: 110, text: 'ЭЛОУ', className: 'source-label' },
    { id: 'lbl-demuls-1', x: 220, y: 30, text: 'ДЕЭМУЛЬГАТОР', className: 'utility-label' },
    { id: 'lbl-demuls-2', x: 220, y: 50, text: 'В ЭЛОУ', className: 'utility-label' },
    { id: 'lbl-v-elou', x: 80, y: 20, text: 'V-ELOU', className: 'valve-tag' },
    { id: 'lbl-gas-1', x: 510, y: 20, text: 'СБРОС ГАЗА', className: 'gas-release-label' },
    { id: 'lbl-drain-e1-1', x: 700, y: 130, text: 'ДРЕН Е-1', className: 'utility-label' },
    { id: 'lbl-drain-e1-2', x: 700, y: 150, text: 'ДРЕНАЖ', className: 'utility-label' },
    { id: 'lbl-steam-k1', x: 530, y: 230, text: 'ПАР', className: 'utility-label', textAnchor: 'end' },
    { id: 'lbl-fuel-p3-1', x: 220, y: 540, text: 'ТОПЛ. П-3', className: 'utility-label' },
    { id: 'lbl-fuel-p3-2', x: 180, y: 580, text: 'ТОПЛИВО', className: 'utility-label', textAnchor: 'middle' },
    { id: 'lbl-steam-p3', x: 50, y: 440, text: 'ПАР', className: 'utility-label' },
    { id: 'lbl-fuel-p1-1', x: 740, y: 540, text: 'ТОПЛ. П-1', className: 'utility-label' },
    { id: 'lbl-fuel-p1-2', x: 700, y: 580, text: 'ТОПЛИВО', className: 'utility-label', textAnchor: 'middle' },
    { id: 'lbl-steam-p1', x: 800, y: 440, text: 'ПАР', className: 'utility-label' },
    { id: 'lbl-gas-2', x: 1000, y: 20, text: 'СБРОС ГАЗА', className: 'gas-release-label' },
    { id: 'lbl-drain-e2-1', x: 1180, y: 150, text: 'ДРЕН Е-2', className: 'utility-label' },
    { id: 'lbl-drain-e2-2', x: 1180, y: 170, text: 'ДРЕНАЖ', className: 'utility-label' },
    { id: 'lbl-steam-k2', x: 1140, y: 230, text: 'ОТПАРНОЙ ПАР К-2', className: 'utility-label', textAnchor: 'middle' },
  ],
};

export const ELOU_DETAILED_PRESET_ID = 'elou-detailed-3train';

export const ELOU_DETAILED_PRESET: MnemoschemeConfig = {
  id: ELOU_DETAILED_PRESET_ID,
  name: 'ЭЛОУ: Полная схема обессоливания (3 потока, Э-1..Э-6, Е-15, Е-16)',
  description: 'Детальная технологическая схема блока ЭЛОУ: 3 параллельные нитки, 2 ступени обессоливания, контур промывочной воды Н-82, буферная емкость Е-15 и гидрозатвор-ловушка Е-16',
  isBuiltin: true,
  width: 1320,
  height: 720,
  zones: [
    { id: 'zone-feed-header', x: 10, y: 10, width: 330, height: 90, label: 'УЗЕЛ ПОДАЧИ ПРОМЫВОЧНОЙ ВОДЫ (Н-82)' },
    { id: 'zone-train-1', x: 10, y: 110, width: 920, height: 140, label: 'I НИТКА ОБЕССОЛИВАНИЯ (Э-1 → Э-2)' },
    { id: 'zone-train-2', x: 10, y: 260, width: 920, height: 140, label: 'II НИТКА ОБЕССОЛИВАНИЯ (Э-3 → Э-4)' },
    { id: 'zone-train-3', x: 10, y: 410, width: 920, height: 140, label: 'III НИТКА ОБЕССОЛИВАНИЯ (Э-5 → Э-6)' },
    { id: 'zone-buffer', x: 940, y: 220, width: 370, height: 230, label: 'СБОР И ОТКАЧКА В К-1 (Е-15, Н-20)' },
    { id: 'zone-drain-trap', x: 10, y: 560, width: 1300, height: 150, label: 'ДРЕНАЖНЫЙ КОЛЛЕКТОР И ЛОВУШКА НЕФТИ (Е-16)' },
  ],
  columns: [],
  furnaces: [],
  vessels: [
    // 1-я ступень обессоливания
    { id: 'ves-ed1', tag: 'Э-1', equipmentId: 'ED_1', x: 380, y: 150, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed3', tag: 'Э-3', equipmentId: 'ED_3', x: 380, y: 300, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed5', tag: 'Э-5', equipmentId: 'ED_5', x: 380, y: 450, alertBindings: ['elou_desalt_fail'] },
    // 2-я ступень глубокого обессоливания
    { id: 'ves-ed2', tag: 'Э-2', equipmentId: 'ED_2', x: 720, y: 150, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed4', tag: 'Э-4', equipmentId: 'ED_4', x: 720, y: 300, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed6', tag: 'Э-6', equipmentId: 'ED_6', x: 720, y: 450, alertBindings: ['elou_desalt_fail'] },
    // Буферная емкость обессоленной нефти
    { id: 'ves-e15', tag: 'Е-15', equipmentId: 'VESSEL_E_15', x: 960, y: 310, alertBindings: [] },
    // Вертикальный гидрозатвор / ловушка нефти
    { id: 'ves-e16', tag: 'Е-16', equipmentId: 'VESSEL_E_16', orientation: 'vertical', x: 1100, y: 580, alertBindings: [] },
  ],
  pumps: [
    { id: 'pump-n82', tag: 'Н-82 (вода)', equipmentId: 'N_82', x: 80, y: 60, alertBindings: ['power_fail'] },
    { id: 'pump-n20', tag: 'Н-20', equipmentId: 'N_20', x: 1180, y: 330, alertBindings: ['pump_fail', 'power_fail'] },
  ],
  valves: [
    // Входные задвижки сырой нефти (зеленые на схеме)
    { id: 'valve-feed-1', label: 'Вх-1', valveId: 'V_FEED_1', x: 190, y: 170 },
    { id: 'valve-feed-2', label: 'Вх-2', valveId: 'V_FEED_2', x: 190, y: 320 },
    { id: 'valve-feed-3', label: 'Вх-3', valveId: 'V_FEED_3', x: 190, y: 470 },

    // Смесители 1-й ступени (инжекторы промывочной воды)
    { id: 'mixer-a19-1', label: 'А-19/1', valveId: 'A_19_1', kind: 'mixer', x: 280, y: 170 },
    { id: 'mixer-a19-3', label: 'А-19/3', valveId: 'A_19_3', kind: 'mixer', x: 280, y: 320 },
    { id: 'mixer-a19-5', label: 'А-19/5', valveId: 'A_19_5', kind: 'mixer', x: 280, y: 470 },

    // Межступенчатые задвижки
    { id: 'valve-mid-1', label: 'Меж-1', valveId: 'V_MID_1', x: 550, y: 170 },
    { id: 'valve-mid-2', label: 'Меж-2', valveId: 'V_MID_2', x: 550, y: 320 },
    { id: 'valve-mid-3', label: 'Меж-3', valveId: 'V_MID_3', x: 550, y: 470 },

    // Смесители 2-й ступени
    { id: 'mixer-a20-2', label: 'А-20/2', valveId: 'A_20_2', kind: 'mixer', x: 630, y: 170 },
    { id: 'mixer-a20-4', label: 'А-20/4', valveId: 'A_20_4', kind: 'mixer', x: 630, y: 320 },
    { id: 'mixer-a20-6', label: 'А-20/6', valveId: 'A_20_6', kind: 'mixer', x: 630, y: 470 },

    // Выходные задвижки 2-й ступени в коллектор Е-15
    { id: 'valve-out-1', label: 'Вых-1', valveId: 'V_OUT_1', x: 890, y: 170 },
    { id: 'valve-out-2', label: 'Вых-2', valveId: 'V_OUT_2', x: 890, y: 320 },
    { id: 'valve-out-3', label: 'Вых-3', valveId: 'V_OUT_3', x: 890, y: 470 },

    // Обвязка Е-15 и сырьевого насоса Н-20
    { id: 'valve-e15-drain', label: 'Дрен Е-15', valveId: 'V_E15_DRAIN', x: 1020, y: 380, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-v1-elou', label: 'V-1', valveId: 'V_1', equipmentId: 'V_1', x: 1120, y: 330 },

    // Обвязка промывочной воды Н-82
    { id: 'valve-water-main', label: 'Вода напор', valveId: 'V_WATER_MAIN', x: 190, y: 35, labelOffsetY: 28 },
    { id: 'valve-water-stage2', label: 'Вода II ст', valveId: 'V_WATER_ST2', x: 630, y: 70, vertical: true, rotate: 90 },
    { id: 'valve-water-stage1', label: 'Вода I ст', valveId: 'V_WATER_ST1', x: 280, y: 115, vertical: true, rotate: 90 },

    // Дренажные клапаны соленой подтоварной воды под дегидраторами
    { id: 'valve-drain-e1', label: 'Др-1', valveId: 'V_DR_E1', x: 440, y: 220, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e3', label: 'Др-3', valveId: 'V_DR_E3', x: 440, y: 370, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e5', label: 'Др-5', valveId: 'V_DR_E5', x: 440, y: 520, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e2', label: 'Др-2', valveId: 'V_DR_E2', x: 780, y: 220, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e4', label: 'Др-4', valveId: 'V_DR_E4', x: 780, y: 370, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e6', label: 'Др-6', valveId: 'V_DR_E6', x: 780, y: 520, vertical: true, rotate: 90, hideLabel: true },

    // Арматура ловушки Е-16
    { id: 'valve-drain-collector', label: 'Коллектор', valveId: 'V_DR_COL', x: 1040, y: 630 },
    { id: 'valve-water-discharge', label: 'Сброс воды', valveId: 'V_DR_WATER', x: 1118, y: 675, vertical: true, rotate: 90 },
  ],
  sensors: [
    {
      id: 'sensor-sal1-elou',
      tag: 'Sal-1 · Соли',
      sensorKey: 'Sal_1',
      unit: 'мг/л',
      x: 1080,
      y: 250,
      showSparkline: true,
      minLimit: 0,
      maxLimit: 30,
    },
    {
      id: 'sensor-w1-elou',
      tag: 'W-1 · Влага',
      sensorKey: 'W_1',
      unit: '%',
      x: 1080,
      y: 380,
      showSparkline: true,
      minLimit: 0,
      maxLimit: 2.0,
    },
  ],
  pipes: [
    // 1. Сырьевая гребенка сырой нефти (зеленая)
    { id: 'pipe-feed-raw', label: 'Входной коллектор сырой нефти', kind: 'crude', flowBinding: 'elouFeed', x1: 20, y1: 320, x2: 120, y2: 320, routing: 'direct' },
    { id: 'pipe-feed-split-1', label: 'Подвод сырья к I нитке', kind: 'crude', flowBinding: 'elouFeed', x1: 120, y1: 320, x2: 170, y2: 170, routing: 'elbow-vh', endAnchor: 'valve-feed-1-in' },
    { id: 'pipe-feed-split-2', label: 'Подвод сырья ко II нитке', kind: 'crude', flowBinding: 'elouFeed', x1: 120, y1: 320, x2: 170, y2: 320, routing: 'direct', endAnchor: 'valve-feed-2-in' },
    { id: 'pipe-feed-split-3', label: 'Подвод сырья к III нитке', kind: 'crude', flowBinding: 'elouFeed', x1: 120, y1: 320, x2: 170, y2: 470, routing: 'elbow-vh', endAnchor: 'valve-feed-3-in' },

    // От задвижек в смесители А-19
    { id: 'pipe-v1-to-a19-1', label: 'От Вх-1 в смеситель А-19/1', kind: 'crude', flowBinding: 'elouFeed', x1: 210, y1: 170, x2: 260, y2: 170, routing: 'direct', startAnchor: 'valve-feed-1-out', endAnchor: 'mixer-a19-1-in' },
    { id: 'pipe-v2-to-a19-3', label: 'От Вх-2 в смеситель А-19/3', kind: 'crude', flowBinding: 'elouFeed', x1: 210, y1: 320, x2: 260, y2: 320, routing: 'direct', startAnchor: 'valve-feed-2-out', endAnchor: 'mixer-a19-3-in' },
    { id: 'pipe-v3-to-a19-5', label: 'От Вх-3 в смеситель А-19/5', kind: 'crude', flowBinding: 'elouFeed', x1: 210, y1: 470, x2: 260, y2: 470, routing: 'direct', startAnchor: 'valve-feed-3-out', endAnchor: 'mixer-a19-5-in' },

    // От смесителей А-19 в дегидраторы 1-й ступени (Э-1, Э-3, Э-5)
    { id: 'pipe-a19-1-to-ed1', label: 'Подача из А-19/1 в Э-1', kind: 'crude', flowBinding: 'elouFeed', x1: 300, y1: 170, x2: 380, y2: 170, routing: 'direct', startAnchor: 'mixer-a19-1-out', endAnchor: 'ves-ed1-in' },
    { id: 'pipe-a19-3-to-ed3', label: 'Подача из А-19/3 в Э-3', kind: 'crude', flowBinding: 'elouFeed', x1: 300, y1: 320, x2: 380, y2: 320, routing: 'direct', startAnchor: 'mixer-a19-3-out', endAnchor: 'ves-ed3-in' },
    { id: 'pipe-a19-5-to-ed5', label: 'Подача из А-19/5 в Э-5', kind: 'crude', flowBinding: 'elouFeed', x1: 300, y1: 470, x2: 380, y2: 470, routing: 'direct', startAnchor: 'mixer-a19-5-out', endAnchor: 'ves-ed5-in' },

    // Межступенчатые перетоки от 1-й ступени к задвижкам
    { id: 'pipe-ed1-to-vmid1', label: 'Переток из Э-1 к Меж-1', kind: 'crude', flowBinding: 'elouFeed', x1: 500, y1: 170, x2: 530, y2: 170, routing: 'direct', startAnchor: 'ves-ed1-out', endAnchor: 'valve-mid-1-in' },
    { id: 'pipe-ed3-to-vmid2', label: 'Переток из Э-3 к Меж-2', kind: 'crude', flowBinding: 'elouFeed', x1: 500, y1: 320, x2: 530, y2: 320, routing: 'direct', startAnchor: 'ves-ed3-out', endAnchor: 'valve-mid-2-in' },
    { id: 'pipe-ed5-to-vmid3', label: 'Переток из Э-5 к Меж-3', kind: 'crude', flowBinding: 'elouFeed', x1: 500, y1: 470, x2: 530, y2: 470, routing: 'direct', startAnchor: 'ves-ed5-out', endAnchor: 'valve-mid-3-in' },

    // От межступенчатых задвижек в смесители А-20 2-й ступени
    { id: 'pipe-vmid1-to-a20-2', label: 'От Меж-1 в смеситель А-20/2', kind: 'crude', flowBinding: 'elouFeed', x1: 570, y1: 170, x2: 610, y2: 170, routing: 'direct', startAnchor: 'valve-mid-1-out', endAnchor: 'mixer-a20-2-in' },
    { id: 'pipe-vmid2-to-a20-4', label: 'От Меж-2 в смеситель А-20/4', kind: 'crude', flowBinding: 'elouFeed', x1: 570, y1: 320, x2: 610, y2: 320, routing: 'direct', startAnchor: 'valve-mid-2-out', endAnchor: 'mixer-a20-4-in' },
    { id: 'pipe-vmid3-to-a20-6', label: 'От Меж-3 в смеситель А-20/6', kind: 'crude', flowBinding: 'elouFeed', x1: 570, y1: 470, x2: 610, y2: 470, routing: 'direct', startAnchor: 'valve-mid-3-out', endAnchor: 'mixer-a20-6-in' },

    // От смесителей А-20 в дегидраторы 2-й ступени (Э-2, Э-4, Э-6)
    { id: 'pipe-a20-2-to-ed2', label: 'Подача из А-20/2 в Э-2', kind: 'crude', flowBinding: 'elouFeed', x1: 650, y1: 170, x2: 720, y2: 170, routing: 'direct', startAnchor: 'mixer-a20-2-out', endAnchor: 'ves-ed2-in' },
    { id: 'pipe-a20-4-to-ed4', label: 'Подача из А-20/4 в Э-4', kind: 'crude', flowBinding: 'elouFeed', x1: 650, y1: 320, x2: 720, y2: 320, routing: 'direct', startAnchor: 'mixer-a20-4-out', endAnchor: 'ves-ed4-in' },
    { id: 'pipe-a20-6-to-ed6', label: 'Подача из А-20/6 в Э-6', kind: 'crude', flowBinding: 'elouFeed', x1: 650, y1: 470, x2: 720, y2: 470, routing: 'direct', startAnchor: 'mixer-a20-6-out', endAnchor: 'ves-ed6-in' },

    // От дегидраторов 2-й ступени к выходным клапанам
    { id: 'pipe-ed2-to-vout1', label: 'Выход нефти из Э-2 к Вых-1', kind: 'crude', flowBinding: 'elouFeed', x1: 840, y1: 170, x2: 870, y2: 170, routing: 'direct', startAnchor: 'ves-ed2-out', endAnchor: 'valve-out-1-in' },
    { id: 'pipe-ed4-to-vout2', label: 'Выход нефти из Э-4 к Вых-2', kind: 'crude', flowBinding: 'elouFeed', x1: 840, y1: 320, x2: 870, y2: 320, routing: 'direct', startAnchor: 'ves-ed4-out', endAnchor: 'valve-out-2-in' },
    { id: 'pipe-ed6-to-vout3', label: 'Выход нефти из Э-6 к Вых-3', kind: 'crude', flowBinding: 'elouFeed', x1: 840, y1: 470, x2: 870, y2: 470, routing: 'direct', startAnchor: 'ves-ed6-out', endAnchor: 'valve-out-3-in' },

    // От выходных клапанов в общий коллектор и буферную емкость Е-15
    { id: 'pipe-vout1-to-collector', label: 'Сбор I нитки в коллектор Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 910, y1: 170, x2: 935, y2: 325, routing: 'elbow-hv', startAnchor: 'valve-out-1-out' },
    { id: 'pipe-vout2-to-collector', label: 'Сбор II нитки в коллектор Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 910, y1: 320, x2: 935, y2: 325, routing: 'direct', startAnchor: 'valve-out-2-out' },
    { id: 'pipe-vout3-to-collector', label: 'Сбор III нитки в коллектор Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 910, y1: 470, x2: 935, y2: 325, routing: 'elbow-hv', startAnchor: 'valve-out-3-out' },
    { id: 'pipe-collector-to-e15', label: 'Коллектор в буферную ёмкость Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 935, y1: 325, x2: 960, y2: 325, routing: 'direct', endAnchor: 'ves-e15-in' },

    // От Е-15 к клапану V-1 и насосу Н-20
    { id: 'pipe-e15-to-v1', label: 'Выход из Е-15 к клапану V-1', kind: 'crude', flowBinding: 'k1Feed', x1: 1080, y1: 330, x2: 1100, y2: 330, routing: 'direct', startAnchor: 'ves-e15-out', endAnchor: 'valve-v1-elou-in' },
    { id: 'pipe-v1-to-n20', label: 'Линия от V-1 к насосу Н-20', kind: 'crude', flowBinding: 'k1Feed', cutOffValve: 'V_1', x1: 1140, y1: 330, x2: 1150, y2: 330, routing: 'direct', startAnchor: 'valve-v1-elou-out', endAnchor: 'pump-n20-in' },
    { id: 'pipe-n20-to-k1', label: 'Нагнетание Н-20 в блок К-1', kind: 'crude', flowBinding: 'k1Feed', cutOffValve: 'V_1', x1: 1210, y1: 330, x2: 1310, y2: 330, routing: 'direct', startAnchor: 'pump-n20-out' },

    // Дренаж Е-15
    { id: 'pipe-e15-drain', label: 'Дренаж ёмкости Е-15', kind: 'drain', x1: 1020, y1: 355, x2: 1020, y2: 410, routing: 'direct', startAnchor: 'ves-e15-drain', endAnchor: 'valve-e15-drain-out' },

    // 2. Линии промывочной воды от Н-82 (utility)
    { id: 'pipe-water-intake', label: 'Подвод промывочной воды к Н-82', kind: 'utility', flowBinding: 'washWater', x1: 20, y1: 60, x2: 50, y2: 60, routing: 'direct', endAnchor: 'pump-n82-in' },
    { id: 'pipe-water-discharge', label: 'Нагнетание Н-82 к распред. клапану', kind: 'utility', flowBinding: 'washWater', x1: 110, y1: 60, x2: 170, y2: 35, routing: 'elbow-vh', startAnchor: 'pump-n82-out', endAnchor: 'valve-water-main-in' },
    { id: 'pipe-water-main', label: 'Магистраль промывочной воды', kind: 'utility', flowBinding: 'washWater', x1: 210, y1: 35, x2: 630, y2: 35, routing: 'direct', startAnchor: 'valve-water-main-out' },

    // Ввод воды во 2-ю ступень (А-20/2, А-20/4, А-20/6)
    { id: 'pipe-water-to-st2-v', label: 'Отвод воды ко II ступени', kind: 'utility', flowBinding: 'washWater', x1: 630, y1: 35, x2: 630, y2: 50, routing: 'direct', endAnchor: 'valve-water-stage2-in' },
    { id: 'pipe-water-st2-feed', label: 'Подача воды в смесители II ст.', kind: 'utility', flowBinding: 'washWater', x1: 630, y1: 90, x2: 630, y2: 450, routing: 'direct', startAnchor: 'valve-water-stage2-out' },
    { id: 'pipe-water-a20-2', label: 'Ввод воды в А-20/2', kind: 'utility', flowBinding: 'washWater', x1: 630, y1: 145, x2: 630, y2: 145, routing: 'direct' },
    { id: 'pipe-water-a20-4', label: 'Ввод воды в А-20/4', kind: 'utility', flowBinding: 'washWater', x1: 630, y1: 295, x2: 630, y2: 295, routing: 'direct' },
    { id: 'pipe-water-a20-6', label: 'Ввод воды в А-20/6', kind: 'utility', flowBinding: 'washWater', x1: 630, y1: 445, x2: 630, y2: 445, routing: 'direct' },

    // Ввод воды в 1-ю ступень (А-19/1, А-19/3, А-19/5)
    { id: 'pipe-water-to-st1-v', label: 'Отвод воды к I ступени', kind: 'utility', flowBinding: 'washWater', x1: 280, y1: 35, x2: 280, y2: 95, routing: 'direct', endAnchor: 'valve-water-stage1-in' },
    { id: 'pipe-water-st1-feed', label: 'Подача воды в смесители I ст.', kind: 'utility', flowBinding: 'washWater', x1: 280, y1: 135, x2: 280, y2: 450, routing: 'direct', startAnchor: 'valve-water-stage1-out' },

    // 3. Линии сброса соленой подтоварной воды (drain)
    { id: 'pipe-dr-e1', label: 'Дренажный стояк I ступени (Э-1..Э-5)', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 195, x2: 440, y2: 630, routing: 'direct', startAnchor: 'ves-ed1-drain' },
    { id: 'pipe-dr-e3', label: 'Дренаж дегидратора Э-3', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 345, x2: 440, y2: 390, routing: 'direct', startAnchor: 'ves-ed3-drain', endAnchor: 'valve-drain-e3-out' },
    { id: 'pipe-dr-e5', label: 'Дренаж дегидратора Э-5', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 495, x2: 440, y2: 540, routing: 'direct', startAnchor: 'ves-ed5-drain', endAnchor: 'valve-drain-e5-out' },

    { id: 'pipe-dr-e2', label: 'Дренажный стояк II ступени (Э-2..Э-6)', kind: 'drain', flowBinding: 'elouDrain', x1: 780, y1: 195, x2: 780, y2: 630, routing: 'direct', startAnchor: 'ves-ed2-drain' },
    { id: 'pipe-dr-e4', label: 'Дренаж дегидратора Э-4', kind: 'drain', flowBinding: 'elouDrain', x1: 780, y1: 345, x2: 780, y2: 390, routing: 'direct', startAnchor: 'ves-ed4-drain', endAnchor: 'valve-drain-e4-out' },
    { id: 'pipe-dr-e6', label: 'Дренаж дегидратора Э-6', kind: 'drain', flowBinding: 'elouDrain', x1: 780, y1: 495, x2: 780, y2: 540, routing: 'direct', startAnchor: 'ves-ed6-drain', endAnchor: 'valve-drain-e6-out' },

    // Общий дренажный коллектор
    { id: 'pipe-drain-collector', label: 'Общий дренажный коллектор к Е-16', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 630, x2: 1020, y2: 630, routing: 'direct', endAnchor: 'valve-drain-collector-in' },
    { id: 'pipe-drain-to-e16', label: 'Ввод дренажа в ловушку Е-16', kind: 'drain', flowBinding: 'elouDrain', x1: 1060, y1: 630, x2: 1100, y2: 630, routing: 'direct', startAnchor: 'valve-drain-collector-out', endAnchor: 'ves-e16-in' },

    // Выходы из ловушки Е-16
    { id: 'pipe-e16-oil-trap', label: 'Отвод уловленной нефти из Е-16', kind: 'crude', flowBinding: 'trappedOil', x1: 1136, y1: 595, x2: 1300, y2: 595, routing: 'direct', startAnchor: 'ves-e16-top' },
    { id: 'pipe-e16-water-dr', label: 'Сброс очищенной воды в КНС', kind: 'drain', flowBinding: 'elouDrain', x1: 1118, y1: 664, x2: 1118, y2: 710, routing: 'direct', startAnchor: 'ves-e16-drain' },
  ],
  labels: [
    { id: 'lbl-feed-title', x: 20, y: 305, text: 'Из блока подготовки сырой нефти', className: 'source-label' },
    { id: 'lbl-to-k1', x: 1280, y: 315, text: '(В К-1)', className: 'source-label', textAnchor: 'middle' },
    { id: 'lbl-trapped-oil', x: 1220, y: 580, text: 'Уловленная нефть', className: 'source-label' },
    { id: 'lbl-drain-water', x: 1140, y: 705, text: 'Дренажная вода', className: 'utility-label' },
    { id: 'lbl-e15-drain-text', x: 1020, y: 415, text: 'Дренаж', className: 'utility-label', textAnchor: 'middle' },
    { id: 'lbl-stage1-title', x: 440, y: 130, text: 'I СТУПЕНЬ ОБЕССОЛИВАНИЯ', className: 'equipment-tag', textAnchor: 'middle' },
    { id: 'lbl-stage2-title', x: 780, y: 130, text: 'II СТУПЕНЬ ГЛУБОКОГО ОБЕССОЛИВАНИЯ', className: 'equipment-tag', textAnchor: 'middle' },
  ],
};

export const ELOU_AVT_INTEGRATED_PRESET_ID = 'elou-avt-6-integrated';

export const ELOU_AVT_INTEGRATED_PRESET: MnemoschemeConfig = {
  id: ELOU_AVT_INTEGRATED_PRESET_ID,
  name: 'ЭЛОУ-АВТ-6: Единая схема установки (ЭЛОУ 3 потока + АТ + ВТ)',
  description: 'Сквозная непрерывная мнемосхема всей установки: 3-поточный блок ЭЛОУ (Э-1..Э-6, Е-15, Е-16) со сквозной подачей насосом Н-20 в колонну К-1, печи П-1/П-3 и вакуумную колонну К-2',
  isBuiltin: true,
  width: 2600,
  height: 740,
  zones: [
    { id: 'zone-elou-water', x: 10, y: 10, width: 330, height: 90, label: 'УЗЕЛ ПОДАЧИ ПРОМЫВОЧНОЙ ВОДЫ (Н-82)' },
    { id: 'zone-elou-1', x: 10, y: 110, width: 920, height: 140, label: 'I НИТКА ОБЕССОЛИВАНИЯ (Э-1 → Э-2)' },
    { id: 'zone-elou-2', x: 10, y: 260, width: 920, height: 140, label: 'II НИТКА ОБЕССОЛИВАНИЯ (Э-3 → Э-4)' },
    { id: 'zone-elou-3', x: 10, y: 410, width: 920, height: 140, label: 'III НИТКА ОБЕССОЛИВАНИЯ (Э-5 → Э-6)' },
    { id: 'zone-elou-buffer', x: 940, y: 220, width: 320, height: 230, label: 'БУФЕР Е-15 И СЫРЬЕВОЙ НАСОС Н-20' },
    { id: 'zone-elou-drain', x: 10, y: 560, width: 1250, height: 155, label: 'ДРЕНАЖНЫЙ КОЛЛЕКТОР И ЛОВУШКА НЕФТИ (Е-16)' },
    { id: 'zone-at', x: 1280, y: 10, width: 730, height: 705, label: 'АТМОСФЕРНАЯ ПЕРЕГОНКА (АТ: К-1, П-1, П-3)' },
    { id: 'zone-vt', x: 2030, y: 10, width: 550, height: 705, label: 'ВАКУУМНЫЙ БЛОК (ВТ: К-2, Н-32, Н-4)' },
  ],
  columns: [
    {
      id: 'col-k1',
      tag: 'К-1',
      equipmentId: 'K_1',
      x: 1530,
      y: 120,
      levelBinding: 'L_1',
      alertBindings: ['steam_fail', 'valve_jam', 'power_fail'],
    },
    {
      id: 'col-k2',
      tag: 'К-2',
      equipmentId: 'K_2',
      x: 2070,
      y: 160,
      levelBinding: 'L_2',
      alertBindings: ['vt_vacuum_loss', 'k2_pump_fail', 'steam_fail', 'power_fail'],
      tagOffsetY: 112,
    },
  ],
  furnaces: [
    {
      id: 'fur-p3',
      tag: 'П-3',
      equipmentId: 'P_3',
      x: 1330,
      y: 450,
      flameBinding: 'Flame_P3',
      alertBindings: ['power_fail'],
    },
    {
      id: 'fur-p1',
      tag: 'П-1',
      equipmentId: 'P_1',
      x: 1805,
      y: 450,
      flameBinding: 'Flame_P1',
      alertBindings: ['coil_overheat', 'power_fail'],
    },
  ],
  vessels: [
    // 1-я ступень обессоливания
    { id: 'ves-ed1', tag: 'Э-1', equipmentId: 'ED_1', x: 380, y: 150, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed3', tag: 'Э-3', equipmentId: 'ED_3', x: 380, y: 300, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed5', tag: 'Э-5', equipmentId: 'ED_5', x: 380, y: 450, alertBindings: ['elou_desalt_fail'] },
    // 2-я ступень глубокого обессоливания
    { id: 'ves-ed2', tag: 'Э-2', equipmentId: 'ED_2', x: 720, y: 150, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed4', tag: 'Э-4', equipmentId: 'ED_4', x: 720, y: 300, alertBindings: ['elou_desalt_fail'] },
    { id: 'ves-ed6', tag: 'Э-6', equipmentId: 'ED_6', x: 720, y: 450, alertBindings: ['elou_desalt_fail'] },
    // Буферная емкость Е-15
    { id: 'ves-e15', tag: 'Е-15', equipmentId: 'VESSEL_E_15', x: 960, y: 305, alertBindings: [] },
    // Вертикальная ловушка нефти Е-16
    { id: 'ves-e16', tag: 'Е-16', equipmentId: 'VESSEL_E_16', orientation: 'vertical', x: 1100, y: 580, alertBindings: [] },
    // Рефлюксная емкость К-1
    { id: 'ves-e1', tag: 'Е-1', equipmentId: 'VESSEL_E_1', x: 1720, y: 60, levelSensorBinding: 'L_E1', alertBindings: ['valve_jam', 'power_fail'] },
    // Вакуумный рефлюкс К-2
    { id: 'ves-e2', tag: 'Е-2', equipmentId: 'VESSEL_E_2', x: 2250, y: 70, levelSensorBinding: 'L_E2', alertBindings: ['vt_vacuum_loss', 'power_fail'] },
  ],
  pumps: [
    { id: 'pump-n82', tag: 'Н-82 (вода)', equipmentId: 'N_82', x: 80, y: 60, alertBindings: ['power_fail'] },
    { id: 'pump-n20', tag: 'Н-20', equipmentId: 'N_20', x: 1170, y: 330, alertBindings: ['pump_fail', 'power_fail'] },
    { id: 'pump-n3', tag: 'Н-3', equipmentId: 'N_3', x: 1495, y: 490, direction: 'left', alertBindings: ['power_fail'] },
    { id: 'pump-n2', tag: 'Н-2', equipmentId: 'N_2', x: 1710, y: 490, alertBindings: ['power_fail'] },
    { id: 'pump-n32', tag: 'Н-32', equipmentId: 'N_32', x: 2240, y: 490, tagOffsetY: -39, alertBindings: ['k2_pump_fail', 'power_fail'] },
    { id: 'pump-n4', tag: 'Н-4', equipmentId: 'N_4', x: 2240, y: 570, tagOffsetY: -39, alertBindings: ['k2_pump_fail', 'power_fail'] },
  ],
  valves: [
    // Входная гребенка сырья
    { id: 'valve-feed-1', label: 'Вх-1', valveId: 'V_FEED_1', x: 190, y: 170 },
    { id: 'valve-feed-2', label: 'Вх-2', valveId: 'V_FEED_2', x: 190, y: 320 },
    { id: 'valve-feed-3', label: 'Вх-3', valveId: 'V_FEED_3', x: 190, y: 470 },
    { id: 'valve-v-elou', label: 'V-ELOU', valveId: 'V_ELOU', equipmentId: 'V_ELOU', x: 100, y: 260, vertical: true, rotate: 90, hideLabel: true },

    // Смесители 1-й ступени
    { id: 'mixer-a19-1', label: 'А-19/1', valveId: 'A_19_1', kind: 'mixer', x: 280, y: 170 },
    { id: 'mixer-a19-3', label: 'А-19/3', valveId: 'A_19_3', kind: 'mixer', x: 280, y: 320 },
    { id: 'mixer-a19-5', label: 'А-19/5', valveId: 'A_19_5', kind: 'mixer', x: 280, y: 470 },

    // Межступенчатые задвижки
    { id: 'valve-mid-1', label: 'Меж-1', valveId: 'V_MID_1', x: 550, y: 170 },
    { id: 'valve-mid-2', label: 'Меж-2', valveId: 'V_MID_2', x: 550, y: 320 },
    { id: 'valve-mid-3', label: 'Меж-3', valveId: 'V_MID_3', x: 550, y: 470 },

    // Смесители 2-й ступени
    { id: 'mixer-a20-2', label: 'А-20/2', valveId: 'A_20_2', kind: 'mixer', x: 630, y: 170 },
    { id: 'mixer-a20-4', label: 'А-20/4', valveId: 'A_20_4', kind: 'mixer', x: 630, y: 320 },
    { id: 'mixer-a20-6', label: 'А-20/6', valveId: 'A_20_6', kind: 'mixer', x: 630, y: 470 },

    // Выходные клапаны 2-й ступени в коллектор Е-15
    { id: 'valve-out-1', label: 'Вых-1', valveId: 'V_OUT_1', x: 890, y: 170 },
    { id: 'valve-out-2', label: 'Вых-2', valveId: 'V_OUT_2', x: 890, y: 320 },
    { id: 'valve-out-3', label: 'Вых-3', valveId: 'V_OUT_3', x: 890, y: 470 },

    // Е-15 и сквозной сырьевой клапан V-1
    { id: 'valve-e15-drain', label: 'Дрен Е-15', valveId: 'V_E15_DRAIN', x: 1020, y: 380, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-v1', label: 'V-1', valveId: 'V_1', equipmentId: 'V_1', x: 1255, y: 330 },

    // Промывочная вода
    { id: 'valve-water-main', label: 'Вода напор', valveId: 'V_WATER_MAIN', x: 190, y: 35, labelOffsetY: 28 },
    { id: 'valve-water-stage2', label: 'Вода II ст', valveId: 'V_WATER_ST2', x: 630, y: 70, vertical: true, rotate: 90 },
    { id: 'valve-water-stage1', label: 'Вода I ст', valveId: 'V_WATER_ST1', x: 280, y: 115, vertical: true, rotate: 90 },

    // Дренажные клапаны ЭЛОУ
    { id: 'valve-drain-e1', label: 'Др-1', valveId: 'V_DR_E1', x: 440, y: 220, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e3', label: 'Др-3', valveId: 'V_DR_E3', x: 440, y: 370, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e5', label: 'Др-5', valveId: 'V_DR_E5', x: 440, y: 520, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e2', label: 'Др-2', valveId: 'V_DR_E2', x: 780, y: 220, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e4', label: 'Др-4', valveId: 'V_DR_E4', x: 780, y: 370, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-e6', label: 'Др-6', valveId: 'V_DR_E6', x: 780, y: 520, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-drain-collector', label: 'Коллектор', valveId: 'V_DR_COL', x: 1040, y: 630 },
    { id: 'valve-water-discharge', label: 'Сброс воды', valveId: 'V_DR_WATER', x: 1118, y: 675, vertical: true, rotate: 90 },

    // Блок АТ
    { id: 'valve-v2', label: 'V-2', valveId: 'V_2', equipmentId: 'V_2', x: 1595, y: 70, vertical: true, rotate: 90 },
    { id: 'valve-ve1-drain', label: 'ДРЕН Е-1', valveId: 'V_E1_DRAIN', x: 1780, y: 130, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-steam-k1', label: 'ПАР К-1', valveId: 'V_STEAM_K1', x: 1680, y: 250 },
    { id: 'valve-vp3-1', label: 'V-П3-1', valveId: 'V_P3_OUT', x: 1445, y: 490 },
    { id: 'valve-vp3-2', label: 'V-П3-2', valveId: 'V_P3_RETURN', x: 1420, y: 290 },
    { id: 'valve-fuel-p3', label: 'ТОПЛ. П-3', valveId: 'FUEL_P3', x: 1375, y: 540, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-vp1', label: 'V-П1', valveId: 'V_P1_IN', x: 1765, y: 490 },
    { id: 'valve-v3', label: 'V-3', valveId: 'V_3', equipmentId: 'V_3', x: 1940, y: 350, vertical: true, rotate: 90 },
    { id: 'valve-fuel-p1', label: 'ТОПЛ. П-1', valveId: 'FUEL_P1', x: 1850, y: 540, vertical: true, rotate: 90, hideLabel: true },

    // Блок ВТ
    { id: 'valve-vk2-relief', label: 'СБРОС К-2', valveId: 'V_K2_RELIEF', x: 2135, y: 70, vertical: true, rotate: 90 },
    { id: 'valve-ve2-drain', label: 'ДРЕН Е-2', valveId: 'V_E2_DRAIN', x: 2310, y: 140, vertical: true, rotate: 90, hideLabel: true },
    { id: 'valve-steam-k2', label: 'ПАР К-2', valveId: 'V_STEAM_K2', x: 2280, y: 270, hideLabel: true },
    { id: 'valve-vk2-out-32', label: 'V-Н32', valveId: 'V_K2_OUT_32', x: 2330, y: 490 },
    { id: 'valve-vk2-out-4', label: 'V-Н4', valveId: 'V_K2_OUT_4', x: 2330, y: 570 },
  ],
  sensors: [
    // ЭЛОУ
    { id: 'sensor-sal1-int', tag: 'Sal-1 · Соли', sensorKey: 'Sal_1', unit: 'мг/л', x: 1080, y: 250, showSparkline: true, minLimit: 0, maxLimit: 30 },
    { id: 'sensor-w1-int', tag: 'W-1 · Влага', sensorKey: 'W_1', unit: '%', x: 1080, y: 380, showSparkline: true, minLimit: 0, maxLimit: 2.0 },
    // АТ
    { id: 'sensor-p1-int', tag: 'P-1 · К-1', sensorKey: 'P_1', unit: 'МПа', x: 1635, y: 110, showSparkline: true, minLimit: 0.1, maxLimit: 0.6 },
    { id: 'sensor-l1-int', tag: 'L-1 · К-1', sensorKey: 'L_1', unit: '%', x: 1635, y: 180, showLevelGauge: true, fullScaleMm: 4000 },
    { id: 'sensor-t3-int', tag: 'T-3 · П-3', sensorKey: 'T_3', unit: '°C', x: 1350, y: 385, showSparkline: true, minLimit: 200, maxLimit: 380 },
    { id: 'sensor-t1-int', tag: 'T-1 · П-1', sensorKey: 'T_1', unit: '°C', x: 1825, y: 385, showSparkline: true, minLimit: 240, maxLimit: 380 },
    // ВТ
    { id: 'sensor-pvac-int', tag: 'P-вак · К-2', sensorKey: 'P_vac', unit: 'кПа', x: 2165, y: 110, showSparkline: true, minLimit: 0, maxLimit: 20 },
    { id: 'sensor-t2-int', tag: 'T-2 · К-2', sensorKey: 'T_2', unit: '°C', x: 2165, y: 340, showSparkline: true, minLimit: 180, maxLimit: 420 },
    { id: 'sensor-l2-int', tag: 'L-2 · К-2', sensorKey: 'L_2', unit: '%', x: 2165, y: 410, showLevelGauge: true, fullScaleMm: 4000 },
  ],
  pipes: [
    // 1. Сырьевая гребенка ЭЛОУ
    { id: 'pipe-raw-feed', label: 'Входной коллектор сырой нефти', kind: 'crude', flowBinding: 'elouFeed', x1: 20, y1: 320, x2: 120, y2: 320, routing: 'direct' },
    { id: 'pipe-raw-demuls', label: 'Подача деэмульгатора в ЭЛОУ', kind: 'demulsifier', flowBinding: 'demulsifier', x1: 100, y1: 220, x2: 100, y2: 320, routing: 'direct' },
    { id: 'pipe-raw-split-1', label: 'Подвод сырья к I нитке', kind: 'crude', flowBinding: 'elouFeed', x1: 120, y1: 320, x2: 170, y2: 170, routing: 'elbow-vh', endAnchor: 'valve-feed-1-in' },
    { id: 'pipe-raw-split-2', label: 'Подвод сырья ко II нитке', kind: 'crude', flowBinding: 'elouFeed', x1: 120, y1: 320, x2: 170, y2: 320, routing: 'direct', endAnchor: 'valve-feed-2-in' },
    { id: 'pipe-raw-split-3', label: 'Подвод сырья к III нитке', kind: 'crude', flowBinding: 'elouFeed', x1: 120, y1: 320, x2: 170, y2: 470, routing: 'elbow-vh', endAnchor: 'valve-feed-3-in' },

    // От задвижек в смесители А-19
    { id: 'pipe-v1-to-a19-1', label: 'От Вх-1 в смеситель А-19/1', kind: 'crude', flowBinding: 'elouFeed', x1: 210, y1: 170, x2: 260, y2: 170, routing: 'direct', startAnchor: 'valve-feed-1-out', endAnchor: 'mixer-a19-1-in' },
    { id: 'pipe-v2-to-a19-3', label: 'От Вх-2 в смеситель А-19/3', kind: 'crude', flowBinding: 'elouFeed', x1: 210, y1: 320, x2: 260, y2: 320, routing: 'direct', startAnchor: 'valve-feed-2-out', endAnchor: 'mixer-a19-3-in' },
    { id: 'pipe-v3-to-a19-5', label: 'От Вх-3 в смеситель А-19/5', kind: 'crude', flowBinding: 'elouFeed', x1: 210, y1: 470, x2: 260, y2: 470, routing: 'direct', startAnchor: 'valve-feed-3-out', endAnchor: 'mixer-a19-5-in' },

    // От смесителей А-19 в дегидраторы 1-й ступени (Э-1, Э-3, Э-5)
    { id: 'pipe-a19-1-to-ed1', label: 'Подача из А-19/1 в Э-1', kind: 'crude', flowBinding: 'elouFeed', x1: 300, y1: 170, x2: 380, y2: 170, routing: 'direct', startAnchor: 'mixer-a19-1-out', endAnchor: 'ves-ed1-in' },
    { id: 'pipe-a19-3-to-ed3', label: 'Подача из А-19/3 в Э-3', kind: 'crude', flowBinding: 'elouFeed', x1: 300, y1: 320, x2: 380, y2: 320, routing: 'direct', startAnchor: 'mixer-a19-3-out', endAnchor: 'ves-ed3-in' },
    { id: 'pipe-a19-5-to-ed5', label: 'Подача из А-19/5 в Э-5', kind: 'crude', flowBinding: 'elouFeed', x1: 300, y1: 470, x2: 380, y2: 470, routing: 'direct', startAnchor: 'mixer-a19-5-out', endAnchor: 'ves-ed5-in' },

    // Межступенчатые перетоки от 1-й ступени к задвижкам
    { id: 'pipe-ed1-to-vmid1', label: 'Переток из Э-1 к Меж-1', kind: 'crude', flowBinding: 'elouFeed', x1: 500, y1: 170, x2: 530, y2: 170, routing: 'direct', startAnchor: 'ves-ed1-out', endAnchor: 'valve-mid-1-in' },
    { id: 'pipe-ed3-to-vmid2', label: 'Переток из Э-3 к Меж-2', kind: 'crude', flowBinding: 'elouFeed', x1: 500, y1: 320, x2: 530, y2: 320, routing: 'direct', startAnchor: 'ves-ed3-out', endAnchor: 'valve-mid-2-in' },
    { id: 'pipe-ed5-to-vmid3', label: 'Переток из Э-5 к Меж-3', kind: 'crude', flowBinding: 'elouFeed', x1: 500, y1: 470, x2: 530, y2: 470, routing: 'direct', startAnchor: 'ves-ed5-out', endAnchor: 'valve-mid-3-in' },

    // От задвижек в смесители А-20
    { id: 'pipe-vmid1-to-a20-2', label: 'От Меж-1 в смеситель А-20/2', kind: 'crude', flowBinding: 'elouFeed', x1: 570, y1: 170, x2: 610, y2: 170, routing: 'direct', startAnchor: 'valve-mid-1-out', endAnchor: 'mixer-a20-2-in' },
    { id: 'pipe-vmid2-to-a20-4', label: 'От Меж-2 в смеситель А-20/4', kind: 'crude', flowBinding: 'elouFeed', x1: 570, y1: 320, x2: 610, y2: 320, routing: 'direct', startAnchor: 'valve-mid-2-out', endAnchor: 'mixer-a20-4-in' },
    { id: 'pipe-vmid3-to-a20-6', label: 'От Меж-3 в смеситель А-20/6', kind: 'crude', flowBinding: 'elouFeed', x1: 570, y1: 470, x2: 610, y2: 470, routing: 'direct', startAnchor: 'valve-mid-3-out', endAnchor: 'mixer-a20-6-in' },

    // От смесителей А-20 в дегидраторы 2-й ступени (Э-2, Э-4, Э-6)
    { id: 'pipe-a20-2-to-ed2', label: 'Подача из А-20/2 в Э-2', kind: 'crude', flowBinding: 'elouFeed', x1: 650, y1: 170, x2: 720, y2: 170, routing: 'direct', startAnchor: 'mixer-a20-2-out', endAnchor: 'ves-ed2-in' },
    { id: 'pipe-a20-4-to-ed4', label: 'Подача из А-20/4 в Э-4', kind: 'crude', flowBinding: 'elouFeed', x1: 650, y1: 320, x2: 720, y2: 320, routing: 'direct', startAnchor: 'mixer-a20-4-out', endAnchor: 'ves-ed4-in' },
    { id: 'pipe-a20-6-to-ed6', label: 'Подача из А-20/6 в Э-6', kind: 'crude', flowBinding: 'elouFeed', x1: 650, y1: 470, x2: 720, y2: 470, routing: 'direct', startAnchor: 'mixer-a20-6-out', endAnchor: 'ves-ed6-in' },

    // От дегидраторов 2-й ступени к выходным задвижкам
    { id: 'pipe-ed2-to-vout1', label: 'Выход нефти из Э-2 к Вых-1', kind: 'crude', flowBinding: 'elouFeed', x1: 840, y1: 170, x2: 870, y2: 170, routing: 'direct', startAnchor: 'ves-ed2-out', endAnchor: 'valve-out-1-in' },
    { id: 'pipe-ed4-to-vout2', label: 'Выход нефти из Э-4 к Вых-2', kind: 'crude', flowBinding: 'elouFeed', x1: 840, y1: 320, x2: 870, y2: 320, routing: 'direct', startAnchor: 'ves-ed4-out', endAnchor: 'valve-out-2-in' },
    { id: 'pipe-ed6-to-vout3', label: 'Выход нефти из Э-6 к Вых-3', kind: 'crude', flowBinding: 'elouFeed', x1: 840, y1: 470, x2: 870, y2: 470, routing: 'direct', startAnchor: 'ves-ed6-out', endAnchor: 'valve-out-3-in' },

    // От выходных клапанов в общий коллектор и буферную емкость Е-15
    { id: 'pipe-vout1-to-collector', label: 'Сбор I нитки в коллектор Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 910, y1: 170, x2: 935, y2: 325, routing: 'elbow-hv', startAnchor: 'valve-out-1-out' },
    { id: 'pipe-vout2-to-collector', label: 'Сбор II нитки в коллектор Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 910, y1: 320, x2: 935, y2: 325, routing: 'direct', startAnchor: 'valve-out-2-out' },
    { id: 'pipe-vout3-to-collector', label: 'Сбор III нитки в коллектор Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 910, y1: 470, x2: 935, y2: 325, routing: 'elbow-hv', startAnchor: 'valve-out-3-out' },
    { id: 'pipe-collector-to-e15', label: 'Коллектор в буферную ёмкость Е-15', kind: 'crude', flowBinding: 'elouFeed', x1: 935, y1: 325, x2: 960, y2: 325, routing: 'direct', endAnchor: 'ves-e15-in' },

    // 2. СКВОЗНОЕ СОЕДИНЕНИЕ: Е-15 → Н-20 → V-1 → КОЛОННА К-1
    { id: 'pipe-e15-to-n20', label: 'Линия Е-15 → насос Н-20', kind: 'crude', flowBinding: 'k1Feed', x1: 1080, y1: 330, x2: 1140, y2: 330, routing: 'direct', startAnchor: 'ves-e15-out', endAnchor: 'pump-n20-in' },
    { id: 'pipe-n20-to-v1', label: 'Линия Н-20 → клапан V-1', kind: 'crude', flowBinding: 'k1Feed', x1: 1200, y1: 330, x2: 1235, y2: 330, routing: 'direct', startAnchor: 'pump-n20-out', endAnchor: 'valve-v1-in' },
    { id: 'pipe-v1-to-k1', label: 'Подача обессоленной нефти V-1 → К-1', kind: 'crude', flowBinding: 'k1Feed', cutOffValve: 'V_1', x1: 1275, y1: 330, x2: 1530, y2: 220, routing: 'step-h', midX: 1300, startAnchor: 'valve-v1-out', endAnchor: 'col-k1-feed-upper' },

    // Дренаж Е-15
    { id: 'pipe-e15-drain', label: 'Дренаж ёмкости Е-15', kind: 'drain', x1: 1020, y1: 350, x2: 1020, y2: 410, routing: 'direct', startAnchor: 'ves-e15-drain', endAnchor: 'valve-e15-drain-out' },

    // 3. Линии промывочной воды Н-82
    { id: 'pipe-water-in', label: 'Подвод промывочной воды к Н-82', kind: 'utility', flowBinding: 'washWater', x1: 20, y1: 60, x2: 50, y2: 60, routing: 'direct', endAnchor: 'pump-n82-in' },
    { id: 'pipe-water-pump-out', label: 'Нагнетание Н-82 к распред. клапану', kind: 'utility', flowBinding: 'washWater', x1: 110, y1: 60, x2: 170, y2: 35, routing: 'elbow-vh', startAnchor: 'pump-n82-out', endAnchor: 'valve-water-main-in' },
    { id: 'pipe-water-main-distrib', label: 'Магистраль промывочной воды', kind: 'utility', flowBinding: 'washWater', x1: 210, y1: 35, x2: 630, y2: 35, routing: 'direct', startAnchor: 'valve-water-main-out' },
    { id: 'pipe-water-st2-v', label: 'Отвод воды ко II ступени', kind: 'utility', flowBinding: 'washWater', x1: 630, y1: 35, x2: 630, y2: 50, routing: 'direct', endAnchor: 'valve-water-stage2-in' },
    { id: 'pipe-water-st2-down', label: 'Подача воды в смесители II ст.', kind: 'utility', flowBinding: 'washWater', x1: 630, y1: 90, x2: 630, y2: 450, routing: 'direct', startAnchor: 'valve-water-stage2-out' },
    { id: 'pipe-water-st1-v', label: 'Отвод воды к I ступени', kind: 'utility', flowBinding: 'washWater', x1: 280, y1: 35, x2: 280, y2: 95, routing: 'direct', endAnchor: 'valve-water-stage1-in' },
    { id: 'pipe-water-st1-down', label: 'Подача воды в смесители I ст.', kind: 'utility', flowBinding: 'washWater', x1: 280, y1: 135, x2: 280, y2: 450, routing: 'direct', startAnchor: 'valve-water-stage1-out' },

    // 4. Дренажный контур соленой воды и гидрозатвор Е-16
    { id: 'pipe-dr-e1', label: 'Дренажный стояк I ступени (Э-1..Э-5)', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 195, x2: 440, y2: 630, routing: 'direct', startAnchor: 'ves-ed1-drain' },
    { id: 'pipe-dr-e3', label: 'Дренаж дегидратора Э-3', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 345, x2: 440, y2: 390, routing: 'direct', startAnchor: 'ves-ed3-drain', endAnchor: 'valve-drain-e3-out' },
    { id: 'pipe-dr-e5', label: 'Дренаж дегидратора Э-5', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 495, x2: 440, y2: 540, routing: 'direct', startAnchor: 'ves-ed5-drain', endAnchor: 'valve-drain-e5-out' },
    { id: 'pipe-dr-e2', label: 'Дренажный стояк II ступени (Э-2..Э-6)', kind: 'drain', flowBinding: 'elouDrain', x1: 780, y1: 195, x2: 780, y2: 630, routing: 'direct', startAnchor: 'ves-ed2-drain' },
    { id: 'pipe-dr-e4', label: 'Дренаж дегидратора Э-4', kind: 'drain', flowBinding: 'elouDrain', x1: 780, y1: 345, x2: 780, y2: 390, routing: 'direct', startAnchor: 'ves-ed4-drain', endAnchor: 'valve-drain-e4-out' },
    { id: 'pipe-dr-e6', label: 'Дренаж дегидратора Э-6', kind: 'drain', flowBinding: 'elouDrain', x1: 780, y1: 495, x2: 780, y2: 540, routing: 'direct', startAnchor: 'ves-ed6-drain', endAnchor: 'valve-drain-e6-out' },
    { id: 'pipe-collector-main', label: 'Общий дренажный коллектор к Е-16', kind: 'drain', flowBinding: 'elouDrain', x1: 440, y1: 630, x2: 1020, y2: 630, routing: 'direct', endAnchor: 'valve-drain-collector-in' },
    { id: 'pipe-collector-to-e16', label: 'Ввод дренажа в ловушку Е-16', kind: 'drain', flowBinding: 'elouDrain', x1: 1060, y1: 630, x2: 1100, y2: 630, routing: 'direct', startAnchor: 'valve-drain-collector-out', endAnchor: 'ves-e16-in' },
    { id: 'pipe-e16-trap-oil', label: 'Отвод уловленной нефти из Е-16', kind: 'crude', flowBinding: 'trappedOil', x1: 1136, y1: 595, x2: 1220, y2: 595, routing: 'direct', startAnchor: 'ves-e16-top' },
    { id: 'pipe-e16-trap-oil-return', label: 'Возврат уловленной нефти в поток', kind: 'crude', flowBinding: 'trappedOil', x1: 1220, y1: 595, x2: 1220, y2: 670, routing: 'direct', startAnchor: 'pipe-e16-trap-oil-end' },
    { id: 'pipe-e16-water-drain-out', label: 'Сброс очищенной воды в КНС', kind: 'drain', flowBinding: 'elouDrain', x1: 1118, y1: 664, x2: 1118, y2: 710, routing: 'direct', startAnchor: 'ves-e16-drain' },

    // 5. Блок АТ (К-1, П-1, П-3, Е-1)
    { id: 'pipe-gas-flare-1', label: 'Отвод паров верха К-1 (к Е-1 и V-2)', kind: 'gas', flowBinding: 'k1Relief', x1: 1595, y1: 120, x2: 1595, y2: 90, routing: 'direct', startAnchor: 'col-k1-top', endAnchor: 'valve-v2-out' },
    { id: 'pipe-gas-relief-1', label: 'Пары верха К-1 в ёмкость Е-1', kind: 'gas', flowBinding: 'k1Relief', x1: 1595, y1: 85, x2: 1720, y2: 85, routing: 'direct', startAnchor: 'valve-v2-out', endAnchor: 'ves-e1-in' },
    { id: 'pipe-gas-flare-1-out', label: 'Сброс газа К-1 на факел (после V-2)', kind: 'gas', flowBinding: 'k1Relief', cutOffValve: 'V_2', x1: 1595, y1: 50, x2: 1680, y2: 45, routing: 'elbow-vh', startAnchor: 'valve-v2-in' },
    { id: 'pipe-drain-e1', label: 'Дренаж ёмкости Е-1', kind: 'drain', flowBinding: 'e1Drain', cutOffValve: 'V_E1_DRAIN', x1: 1780, y1: 100, x2: 1780, y2: 150, routing: 'direct', startAnchor: 'ves-e1-drain', endAnchor: 'valve-ve1-drain-out' },
    { id: 'pipe-steam-k1', label: 'Подвод отпарного пара К-1', kind: 'steam', flowBinding: 'steamK1', x1: 1720, y1: 250, x2: 1700, y2: 250, routing: 'direct', endAnchor: 'valve-steam-k1-out' },
    { id: 'pipe-steam-k1-in', label: 'Пар в колонну К-1', kind: 'steam', flowBinding: 'steamK1', cutOffValve: 'V_STEAM_K1', x1: 1660, y1: 250, x2: 1640, y2: 250, routing: 'direct', startAnchor: 'valve-steam-k1-in', endAnchor: 'col-k1-steam' },
    { id: 'pipe-k1-bottom', label: 'Выход куба К-1', kind: 'crude', flowBinding: 'k1BottomOutflow', x1: 1595, y1: 410, x2: 1595, y2: 490, routing: 'direct', startAnchor: 'col-k1-bottom' },
    { id: 'pipe-k1-loop-p3', label: 'Циркуляция куба К-1 к Н-3', kind: 'crude', flowBinding: 'k1Loop', x1: 1595, y1: 490, x2: 1525, y2: 490, routing: 'direct', startAnchor: 'pipe-k1-bottom-end', endAnchor: 'pump-n3-out' },
    { id: 'pipe-h3-to-p3', label: 'Подача Н-3 к V-П3-1', kind: 'crude', flowBinding: 'k1Loop', cutOffValve: 'V_P3_OUT', x1: 1465, y1: 490, x2: 1465, y2: 490, routing: 'direct', startAnchor: 'pump-n3-in', endAnchor: 'valve-vp3-1-out' },
    { id: 'pipe-vp3-1-to-p3', label: 'Вход от V-П3-1 в печь П-3', kind: 'crude', flowBinding: 'k1Loop', cutOffValve: 'V_P3_OUT', x1: 1425, y1: 490, x2: 1420, y2: 490, routing: 'direct', startAnchor: 'valve-vp3-1-in', endAnchor: 'fur-p3-out' },
    { id: 'pipe-p3-to-k1', label: 'Выход печи П-3 к V-П3-2', kind: 'crude', flowBinding: 'k1Loop', cutOffValve: 'V_P3_RETURN', x1: 1330, y1: 490, x2: 1400, y2: 290, routing: 'step-h', midX: 1285, startAnchor: 'fur-p3-in', endAnchor: 'valve-vp3-2-in' },
    { id: 'pipe-p3-to-k1-out', label: 'Возврат из V-П3-2 в колонну К-1', kind: 'crude', flowBinding: 'k1Loop', cutOffValve: 'V_P3_RETURN', x1: 1440, y1: 290, x2: 1530, y2: 290, routing: 'direct', startAnchor: 'valve-vp3-2-out', endAnchor: 'col-k1-feed-lower' },
    { id: 'pipe-fuel-p3', label: 'Топливный газ к П-3', kind: 'fuel', flowBinding: 'fuelP3', x1: 1375, y1: 510, x2: 1375, y2: 560, routing: 'direct', startAnchor: 'fur-p3-fuel', endAnchor: 'valve-fuel-p3-out' },
    { id: 'pipe-k1-bottom-h2', label: 'Подача куба К-1 к Н-2', kind: 'crude', flowBinding: 'k2Feed', x1: 1595, y1: 490, x2: 1680, y2: 490, routing: 'direct', startAnchor: 'pipe-k1-bottom-end', endAnchor: 'pump-n2-in' },
    { id: 'pipe-h2-to-p1', label: 'Нагнетание Н-2 к V-П1', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_P1_IN', x1: 1740, y1: 490, x2: 1745, y2: 490, routing: 'direct', startAnchor: 'pump-n2-out', endAnchor: 'valve-vp1-in' },
    { id: 'pipe-vp1-to-p1', label: 'Вход от V-П1 в печь П-1', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_P1_IN', x1: 1785, y1: 490, x2: 1805, y2: 490, routing: 'direct', startAnchor: 'valve-vp1-out', endAnchor: 'fur-p1-in' },
    { id: 'pipe-fuel-p1', label: 'Топливный газ к П-1', kind: 'fuel', flowBinding: 'fuelP1', x1: 1850, y1: 510, x2: 1850, y2: 560, routing: 'direct', startAnchor: 'fur-p1-fuel', endAnchor: 'valve-fuel-p1-out' },

    // 6. Блок ВТ (П-1 → К-2, Е-2, Н-32, Н-4)
    { id: 'pipe-p1-to-k2', label: 'Нагретый продукт П-1 к V-3', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_3', x1: 1895, y1: 490, x2: 1940, y2: 370, routing: 'elbow-hv', startAnchor: 'fur-p1-out', endAnchor: 'valve-v3-out' },
    { id: 'pipe-v3-to-k2', label: 'Подача от V-3 в колонну К-2', kind: 'crude', flowBinding: 'k2Feed', cutOffValve: 'V_3', x1: 1940, y1: 330, x2: 2070, y2: 330, routing: 'direct', startAnchor: 'valve-v3-in', endAnchor: 'col-k2-feed-left' },
    { id: 'pipe-k2-top-e2', label: 'Пары верха К-2 к Е-2', kind: 'gas', flowBinding: 'k1Relief', x1: 2135, y1: 160, x2: 2250, y2: 90, routing: 'elbow-vh', startAnchor: 'col-k2-top', endAnchor: 'ves-e2-in' },
    { id: 'pipe-k2-relief', label: 'Сброс вакуума К-2', kind: 'gas', flowBinding: 'k1Relief', cutOffValve: 'V_K2_RELIEF', x1: 2135, y1: 50, x2: 2220, y2: 45, routing: 'elbow-vh', startAnchor: 'valve-vk2-relief-in' },
    { id: 'pipe-drain-e2', label: 'Дренаж ёмкости Е-2', kind: 'drain', flowBinding: 'e2Drain', cutOffValve: 'V_E2_DRAIN', x1: 2310, y1: 110, x2: 2310, y2: 160, routing: 'direct', startAnchor: 'ves-e2-drain', endAnchor: 'valve-ve2-drain-out' },
    { id: 'pipe-steam-k2', label: 'Подвод отпарного пара К-2', kind: 'steam', flowBinding: 'steamK2', x1: 2320, y1: 270, x2: 2300, y2: 270, routing: 'direct', endAnchor: 'valve-steam-k2-out' },
    { id: 'pipe-steam-k2-in', label: 'Пар в колонну К-2', kind: 'steam', flowBinding: 'steamK2', cutOffValve: 'V_STEAM_K2', x1: 2260, y1: 270, x2: 2180, y2: 270, routing: 'direct', startAnchor: 'valve-steam-k2-in', endAnchor: 'col-k2-steam' },
    { id: 'pipe-k2-to-h32', label: 'Выход куба К-2 к Н-32', kind: 'crude', flowBinding: 'k2Outflow32', x1: 2135, y1: 450, x2: 2210, y2: 490, routing: 'elbow-vh', startAnchor: 'col-k2-bottom', endAnchor: 'pump-n32-in' },
    { id: 'pipe-h32-to-v', label: 'Нагнетание Н-32 к V-Н32', kind: 'crude', flowBinding: 'k2Outflow32', x1: 2270, y1: 490, x2: 2310, y2: 490, routing: 'direct', startAnchor: 'pump-n32-out', endAnchor: 'valve-vk2-out-32-in' },
    { id: 'pipe-h32-out', label: 'Откачка гудрона Н-32 (в парк)', kind: 'crude', flowBinding: 'k2Outflow32', cutOffValve: 'V_K2_OUT_32', x1: 2350, y1: 490, x2: 2490, y2: 490, routing: 'direct', startAnchor: 'valve-vk2-out-32-out' },
    { id: 'pipe-k2-to-h4', label: 'Выход куба К-2 к Н-4', kind: 'crude', flowBinding: 'k2Outflow4', x1: 2135, y1: 490, x2: 2210, y2: 570, routing: 'elbow-vh', startAnchor: 'col-k2-bottom', endAnchor: 'pump-n4-in' },
    { id: 'pipe-h4-to-v', label: 'Нагнетание Н-4 к V-Н4', kind: 'crude', flowBinding: 'k2Outflow4', x1: 2270, y1: 570, x2: 2310, y2: 570, routing: 'direct', startAnchor: 'pump-n4-out', endAnchor: 'valve-vk2-out-4-in' },
    { id: 'pipe-h4-out', label: 'Откачка гудрона Н-4 (в парк)', kind: 'crude', flowBinding: 'k2Outflow4', cutOffValve: 'V_K2_OUT_4', x1: 2350, y1: 570, x2: 2490, y2: 570, routing: 'direct', startAnchor: 'valve-vk2-out-4-out' },
  ],
  labels: [
    { id: 'lbl-feed-main', x: 20, y: 305, text: 'Из блока подготовки сырой нефти', className: 'source-label' },
    { id: 'lbl-demuls-int', x: 100, y: 200, text: 'ДЕЭМУЛЬГАТОР', className: 'utility-label' },
    { id: 'lbl-st1-title', x: 440, y: 130, text: 'I СТУПЕНЬ ОБЕССОЛИВАНИЯ', className: 'equipment-tag', textAnchor: 'middle' },
    { id: 'lbl-st2-title', x: 780, y: 130, text: 'II СТУПЕНЬ ГЛУБОКОГО ОБЕССОЛИВАНИЯ', className: 'equipment-tag', textAnchor: 'middle' },
    { id: 'lbl-e15-dr', x: 1020, y: 418, text: 'Дренаж', className: 'utility-label', textAnchor: 'middle' },
    { id: 'lbl-trap-oil-int', x: 1150, y: 580, text: 'Уловленная нефть', className: 'source-label' },
    { id: 'lbl-drain-water-int', x: 1130, y: 705, text: 'Дренажная вода', className: 'utility-label' },
    { id: 'lbl-gas-k1', x: 1615, y: 35, text: 'СБРОС ГАЗА К-1', className: 'gas-release-label' },
    { id: 'lbl-drain-e1-int', x: 1800, y: 150, text: 'ДРЕН Е-1', className: 'utility-label' },
    { id: 'lbl-steam-k1-int', x: 1640, y: 240, text: 'ПАР К-1', className: 'utility-label', textAnchor: 'end' },
    { id: 'lbl-fuel-p3-int', x: 1415, y: 550, text: 'ТОПЛ. П-3', className: 'utility-label' },
    { id: 'lbl-fuel-p1-int', x: 1890, y: 550, text: 'ТОПЛ. П-1', className: 'utility-label' },
    { id: 'lbl-gas-k2', x: 2155, y: 35, text: 'СБРОС ВАКУУМА', className: 'gas-release-label' },
    { id: 'lbl-drain-e2-int', x: 2330, y: 150, text: 'ДРЕН Е-2', className: 'utility-label' },
    { id: 'lbl-steam-k2-int', x: 2280, y: 235, text: 'ОТПАРНОЙ ПАР К-2', className: 'utility-label', textAnchor: 'middle' },
    { id: 'lbl-out-gudron', x: 2490, y: 530, text: 'ГУДРОН (В ПАРК)', className: 'source-label' },
  ],
};

export const BUILTIN_PRESETS: MnemoschemeConfig[] = [
  DEFAULT_MNEMOSCHEME_PRESET,
  ELOU_DETAILED_PRESET,
  ELOU_AVT_INTEGRATED_PRESET,
];
