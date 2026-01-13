import AsyncStorage from '@react-native-async-storage/async-storage';
import { localEstudiantes } from './localData';

const ESTUDIANTES_KEY = 'estudiantes';

export const getEstudiantes = async (rut_usuario) => {
  const stored = await AsyncStorage.getItem(ESTUDIANTES_KEY);
  let estudiantes = stored ? JSON.parse(stored) : localEstudiantes;
  return estudiantes.filter(e => e.rut_usuario === rut_usuario);
};

export const getEstudiantesPorFurgon = async (bus_matricula) => {
  const stored = await AsyncStorage.getItem(ESTUDIANTES_KEY);
  let estudiantes = stored ? JSON.parse(stored) : localEstudiantes;
  return estudiantes.filter(e => e.furgones?.matricula === bus_matricula);
};

export const addEstudiante = async (estudiante) => {
  const stored = await AsyncStorage.getItem(ESTUDIANTES_KEY);
  let estudiantes = stored ? JSON.parse(stored) : localEstudiantes;
  estudiantes.push(estudiante);
  await AsyncStorage.setItem(ESTUDIANTES_KEY, JSON.stringify(estudiantes));
  return { data: estudiante, error: null };
};