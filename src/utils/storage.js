import * as SecureStore from 'expo-secure-store';

const STORAGE_KEYS = {
  TOKEN: 'toolbox_token',
};

export const saveToken = async (token) => {
  try {
    await SecureStore.setItemAsync(STORAGE_KEYS.TOKEN, token);
  } catch (error) {
    throw error;
  }
};

export const getToken = async () => {
  try {
    return await SecureStore.getItemAsync(STORAGE_KEYS.TOKEN);
  } catch (error) {
    return null;
  }
};

export const removeToken = async () => {
  try {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.TOKEN);
  } catch (error) {
    throw error;
  }
};

