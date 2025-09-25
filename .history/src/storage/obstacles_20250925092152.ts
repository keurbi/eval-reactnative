import AsyncStorage from '@react-native-async-storage/async-storage';
import { Obstacle } from '../types';

const KEY = 'obstacles:v1';

export async function loadObstacles(): Promise<Obstacle[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Obstacle[];
  } catch (e) {
    console.warn('Erreur chargement obstacles', e);
    return [];
  }
}

export async function saveObstacles(list: Obstacle[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('Erreur sauvegarde obstacles', e);
  }
}
