import AsyncStorage from '@react-native-async-storage/async-storage';

const CHOFER_ALERTS_KEY = 'chofer_alerts';

// Leer todas las alertas guardadas del chofer
export const getChoferAlerts = async () => {
  try {
    const alertas = await AsyncStorage.getItem(CHOFER_ALERTS_KEY);
    return alertas ? JSON.parse(alertas) : [];
  } catch (error) {
    console.error('Error obteniendo alertas del chofer:', error);
    return [];
  }
};

// Guardar una nueva alerta enviada por el chofer
export const sendChoferAlert = async (alertData) => {
  try {
    const alertas = await getChoferAlerts();
    
    const newAlert = {
      id: Date.now().toString(),
      tipo: alertData.tipo, // 'trafico', 'retraso', 'emergencia', o 'texto_libre'
      titulo: alertData.titulo,
      mensaje: alertData.mensaje,
      bus_matricula: alertData.bus_matricula,
      asistente_nombre: alertData.asistente_nombre,
      asistente_rut: alertData.asistente_rut,
      hora: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
      origen: 'DRIVER',
      icono: alertData.icono,
      color: alertData.color,
    };

    alertas.push(newAlert);
    await AsyncStorage.setItem(CHOFER_ALERTS_KEY, JSON.stringify(alertas));

    return { data: newAlert, error: null };
  } catch (error) {
    console.error('Error enviando alerta del chofer:', error);
    return { data: null, error };
  }
};

// Eliminar una alerta puntual por id
export const deleteChoferAlert = async (alertId) => {
  try {
    const alertas = await getChoferAlerts();
    const filtradas = alertas.filter(a => a.id !== alertId);
    await AsyncStorage.setItem(CHOFER_ALERTS_KEY, JSON.stringify(filtradas));
    return { success: true };
  } catch (error) {
    console.error('Error eliminando alerta:', error);
    return { success: false, error };
  }
};

// Borrar todo el historial de alertas
export const clearAllChoferAlerts = async () => {
  try {
    await AsyncStorage.removeItem(CHOFER_ALERTS_KEY);
    return { success: true };
  } catch (error) {
    console.error('Error limpiando alertas:', error);
    return { success: false, error };
  }
};
