// Autenticación local con AsyncStorage; simula un backend sencillo
import AsyncStorage from '@react-native-async-storage/async-storage';
import { localUsers } from './localData';

const SESSION_KEY = 'user_session';
const PROFILE_KEY = 'user_profile';
const USERS_KEY = 'users';

// Inicia sesión validando contra usuarios locales y persiste sesión/perfil
export const signInWithPassword = async (email, password) => {
  const storedUsers = await AsyncStorage.getItem(USERS_KEY);
  const users = storedUsers ? JSON.parse(storedUsers) : localUsers;

  // Busca coincidencia exacta de usuario y clave
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { data: null, error: { message: 'Invalid credentials' } };
  }

  const session = { user: { email: user.email } };
  const profile = user.profile;

  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));

  return {
    data: { session, profile },
    error: null
  };
};

// Registra un nuevo usuario y lo guarda en la lista local
export const signUp = async (email, password, profile) => {
  // Trae usuarios guardados o arranca desde los de demo
  const storedUsers = await AsyncStorage.getItem(USERS_KEY);
  let users = storedUsers ? JSON.parse(storedUsers) : localUsers;

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return { data: null, error: { message: 'User already exists' } };
  }

  const newUser = { email, password, profile };
  users.push(newUser);

  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { data: newUser, error: null };
};

// Recupera sesión persistida
export const getSession = async () => {
  // Devuelve la sesión si estaba guardada
  const sessionStr = await AsyncStorage.getItem(SESSION_KEY);
  return sessionStr ? JSON.parse(sessionStr) : null;
};

// Recupera perfil persistido
export const getProfile = async () => {
  // Devuelve el perfil si estaba guardado
  const profileStr = await AsyncStorage.getItem(PROFILE_KEY);
  return profileStr ? JSON.parse(profileStr) : null;
};

// Elimina sesión y perfil
export const signOut = async () => {
  // Limpia sesión y perfil persistidos
  await AsyncStorage.removeItem(SESSION_KEY);
  await AsyncStorage.removeItem(PROFILE_KEY);
};

// Actualiza y persiste el perfil con nuevos datos
export const updateProfile = async (newProfileData) => {
  const currentProfile = await getProfile();
  if (!currentProfile) return null;

  const updatedProfile = { ...currentProfile, ...newProfileData };
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(updatedProfile));

  return updatedProfile;
};
