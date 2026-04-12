const PLANTS_KEY = 'plantCare_plants';
const HISTORY_KEY = 'plantCare_waterHistory';
const PLANT_COUNTER_KEY = 'plantCare_plantCounter';
const HISTORY_COUNTER_KEY = 'plantCare_historyCounter';

function getNextId(key) {
  const id = parseInt(localStorage.getItem(key) || '0') + 1;
  localStorage.setItem(key, id.toString());
  return id;
}

function loadFromStorage(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const plantService = {
  async addPlant(plantData) {
    const plants = loadFromStorage(PLANTS_KEY);
    const id = getNextId(PLANT_COUNTER_KEY);
    const plant = {
      id,
      ...plantData,
      createdAt: new Date().toISOString()
    };
    plants.push(plant);
    saveToStorage(PLANTS_KEY, plants);
    return plant;
  },

  async getAllPlants() {
    return loadFromStorage(PLANTS_KEY);
  },

  async getPlant(id) {
    const plants = loadFromStorage(PLANTS_KEY);
    return plants.find(p => p.id === id) || null;
  },

  async updatePlant(id, updates) {
    const plants = loadFromStorage(PLANTS_KEY);
    const index = plants.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    plants[index] = { ...plants[index], ...updates };
    saveToStorage(PLANTS_KEY, plants);
    return plants[index];
  },

  async deletePlant(id) {
    const plants = loadFromStorage(PLANTS_KEY);
    const filtered = plants.filter(p => p.id !== id);
    saveToStorage(PLANTS_KEY, filtered);

    const history = loadFromStorage(HISTORY_KEY);
    const filteredHistory = history.filter(h => h.plantId !== id);
    saveToStorage(HISTORY_KEY, filteredHistory);
  },

  async waterPlant(id, note = '') {
    const plants = loadFromStorage(PLANTS_KEY);
    const plantIndex = plants.findIndex(p => p.id === id);
    if (plantIndex === -1) return null;

    const now = new Date().toISOString();
    plants[plantIndex].lastWatered = now;
    saveToStorage(PLANTS_KEY, plants);

    const history = loadFromStorage(HISTORY_KEY);
    const historyId = getNextId(HISTORY_COUNTER_KEY);
    history.push({
      id: historyId,
      plantId: id,
      wateredAt: now,
      note: note.trim()
    });
    saveToStorage(HISTORY_KEY, history);

    return plants[plantIndex];
  },

  async getWaterHistory(plantId) {
    const history = loadFromStorage(HISTORY_KEY);
    return history
      .filter(h => h.plantId === plantId)
      .sort((a, b) => new Date(b.wateredAt) - new Date(a.wateredAt));
  }
};

export function clearAllData() {
  localStorage.removeItem(PLANTS_KEY);
  localStorage.removeItem(HISTORY_KEY);
  localStorage.removeItem(PLANT_COUNTER_KEY);
  localStorage.removeItem(HISTORY_COUNTER_KEY);
}
