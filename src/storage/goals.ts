import AsyncStorage from "@react-native-async-storage/async-storage";

export type Goal = {
  id: string;
  title: string;
  createdAt: number;
  done: boolean;
};

const KEY = "dopamine_goals_v1";

export async function loadGoals(): Promise<Goal[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Goal[];
  } catch {
    return [];
  }
}

export async function saveGoals(goals: Goal[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(goals));
}
