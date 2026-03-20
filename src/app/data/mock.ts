// Mock data for aquarium features

export const aquariumConfig = {
  tank: {
    width: 20,
    height: 12,
    depth: 10,
    glassThickness: 0.2,
    waterLevel: 10,
  },
  colors: {
    water: '#3EC6B6',
    waterDeep: '#1a5f5a',
    glass: 'rgba(200, 230, 255, 0.15)',
    sand: '#D4A574',
    filterMetal: '#A0A0A0',
    filterTop: '#FF8A65',
    scumGreen: '#4a6b3a',
    fishBlue: '#1E3A5F',
    fishYellow: '#FFD93D',
    fishOrange: '#FF6B35',
    fishWhite: '#FFFFFF',
    plantGreen: '#2E7D32',
    shipWood: '#5D4037',
    pebbleTan: '#C4A77D',
  },
};

export const filterState = {
  isOn: true,
  scumLevel: 0, // 0 to 1, accumulates when off
  lastToggle: Date.now(),
};

export const blueFishState = {
  position: [0, 0, 0] as [number, number, number],
  velocity: [0.02, 0.01, 0.01] as [number, number, number],
  isExcited: false,
  excitementEndTime: 0,
};

export const orangeFishState = {
  position: [4, -2, 2] as [number, number, number],
  velocity: [0.015, 0.008, 0.012] as [number, number, number],
};

export const plantState = {
  swayAngle: 0,
  isDragging: false,
  dragStartX: 0,
  currentSway: 0,
  releaseVelocity: 0,
};
