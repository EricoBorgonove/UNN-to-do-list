import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveData(key, value) {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.log ("erro ao salvar:", e);
    }
}
  // condição ? comando true : comando false
export async function loadData(key) {
    try {
        const raw = await AsyncStorage.getItem(key)
        return raw ? JSON.parse(raw): [];
    } catch (e) {
        console.log ("erro ao carregar:", e);
        return []
    }
}
