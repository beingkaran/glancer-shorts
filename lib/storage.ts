import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_KEY = 'glancer_shorts_saved';
const ONBOARDING_KEY = 'glancer_shorts_onboarded';

export async function getSavedIds(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(SAVED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function toggleSaved(id: string): Promise<boolean> {
  const ids = await getSavedIds();
  const exists = ids.includes(id);
  const next = exists ? ids.filter((x) => x !== id) : [...ids, id];
  await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
  return !exists;
}

export async function isOnboarded(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(ONBOARDING_KEY)) === '1';
  } catch {
    return false;
  }
}

export async function setOnboarded() {
  await AsyncStorage.setItem(ONBOARDING_KEY, '1');
}