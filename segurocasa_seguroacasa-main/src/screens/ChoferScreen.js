import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ScrollView, SafeAreaView, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import choferStyles from '../styles/choferStyles';
import { getEstudiantes, getEstudiantesPorFurgon } from '../lib/localEstudiantes';
import { useAuth } from '../lib/userContext';
import { useFocusEffect } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { sendChoferAlert } from '../lib/choferAlerts';
import { tiposAlertasChofer } from '../lib/localData';

const ChoferScreen = ({ navigation }) => {
  const { profile, loading, session } = useAuth();

  // Si pierde sesión, reenvía al login
  useEffect(() => {
    if (!loading && !session) {
      navigation.navigate('Login');
    }
  }, [loading, session, navigation]);

  const [estudiantes, setEstudiantes] = useState([]);
  const [busMatricula, setBusMatricula] = useState('');
  const [modalAlerta, setModalAlerta] = useState(false);
  const [tipoAlerta, setTipoAlerta] = useState(null);
  const [mensajeLibre, setMensajeLibre] = useState('');
  const [sendingAlert, setSendingAlert] = useState(false);

  // Carga los alumnos asociados al furgón del asistente
  const cargarEstudiantes = async () => {
    if (!profile) return;

    try {
      // Obtener estudiantes del furgón asociado
      const bus_matricula = profile.bus_matricula || profile.matricula_furgon;
      const estudiantesDelFurgon = await getEstudiantesPorFurgon(bus_matricula);

      setEstudiantes(estudiantesDelFurgon);

      // Obtener la matrícula del bus del chofer
      if (bus_matricula) {
        setBusMatricula(bus_matricula);
      }
    } catch (error) {
      console.error('Error cargando estudiantes:', error);
      Alert.alert('Error', 'No se pudieron cargar los estudiantes.');
    }
  };

  // Al enfocar: recargar alumnos del furgón
  useFocusEffect(
    React.useCallback(() => {
      if (!loading) {
        cargarEstudiantes();
      }
    }, [profile, loading])
  );

  // Enviar alerta a usuarios
  const handleEnviarAlerta = async () => {
    if (!tipoAlerta && !mensajeLibre) {
      Alert.alert('Error', 'Selecciona un tipo de alerta o escribe un mensaje.');
      return;
    }

    setSendingAlert(true);

    try {
      let alertData = {
        bus_matricula: busMatricula,
        asistente_nombre: profile?.nombre_usuario,
        asistente_rut: profile?.rut_usuario,
      };

      if (tipoAlerta) {
        // Alerta predefinida (tráfico/retraso/emergencia)
        const tipo = tiposAlertasChofer.find(t => t.id === tipoAlerta);
        alertData = {
          ...alertData,
          tipo: tipoAlerta,
          titulo: tipo.label,
          mensaje: `Alerta de tráfico: ${tipo.label}`,
          icono: tipo.icono,
          color: tipo.color,
        };
      } else {
        // Alerta de texto libre escrita por el asistente
        alertData = {
          ...alertData,
          tipo: 'texto_libre',
          titulo: 'Mensaje del Chofer',
          mensaje: mensajeLibre,
          icono: 'message',
          color: '#3B82F6',
        };
      }

      const { error } = await sendChoferAlert(alertData);

      if (error) {
        throw error;
      }

      Alert.alert('Éxito', 'Alerta enviada a los padres.');
      setModalAlerta(false);
      setTipoAlerta(null);
      setMensajeLibre('');
    } catch (err) {
      console.error('Error enviando alerta:', err);
      Alert.alert('Error', 'No se pudo enviar la alerta.');
    } finally {
      setSendingAlert(false);
    }
  };

  // Colores para avatares
  const avatarColors = ['#16A34A', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

  const renderEstudiante = ({ item, index }) => {
    const avatarColor = avatarColors[index % avatarColors.length];

    return (
      <View style={choferStyles.studentItem}>
        <View style={[choferStyles.studentAvatar, { backgroundColor: avatarColor }]}>
          <Text style={choferStyles.studentAvatarText}>
            {item.nombre_estudiante?.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={choferStyles.studentContent}>
          <Text style={choferStyles.studentName}>{item.nombre_estudiante}</Text>
          <View style={choferStyles.studentDetails}>
            <View style={choferStyles.studentDetailItem}>
              <Icon name="school" style={choferStyles.studentDetailIcon} />
              <Text style={choferStyles.studentDetailText}>
                {item.curso || 'Sin curso'}
              </Text>
            </View>
            <View style={choferStyles.studentDetailItem}>
              <Icon name="badge" style={choferStyles.studentDetailIcon} />
              <Text style={choferStyles.studentDetailText}>
                {item.rut_estudiante}
              </Text>
            </View>
          </View>
        </View>

        <Icon name="chevron-right" size={24} color="#D1D5DB" />
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={choferStyles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={choferStyles.header}>
        <View style={choferStyles.headerContent}>
          <Text style={choferStyles.headerTitle}>Mis Pasajeros</Text>
          <Text style={choferStyles.headerSubtitle}>Alumnos a mi cuidado</Text>
        </View>
      </View>

      {/* Botón para enviar alerta */}
      <TouchableOpacity 
        style={choferStyles.alertButtonDriver}
        onPress={() => setModalAlerta(true)}
      >
        <Icon name="notifications" style={choferStyles.alertButtonIcon} />
        <Text style={choferStyles.alertButtonText}>Enviar Alerta</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} style={choferStyles.scrollContent}>
        {/* Matrícula del Furgón */}
        {busMatricula && (
          <View style={choferStyles.matriculaSection}>
            <Text style={choferStyles.matriculaLabel}>Furgón Asociado</Text>
            <View style={choferStyles.matriculaCard}>
              <Icon name="directions-bus" style={choferStyles.matriculaIcon} />
              <Text style={choferStyles.matriculaText}>{busMatricula}</Text>
            </View>
          </View>
        )}

        {/* Encabezado de lista */}
        <View style={choferStyles.listHeader}>
          <Text style={choferStyles.listTitle}>Lista de Alumnos</Text>
          <View style={choferStyles.listBadge}>
            <Text style={choferStyles.listBadgeText}>{estudiantes.length} alumnos</Text>
          </View>
        </View>

        {/* Lista de estudiantes o empty state */}
        {estudiantes.length === 0 ? (
          <View style={choferStyles.emptyState}>
            <View style={choferStyles.emptyIconContainer}>
              <Icon name="person-outline" style={choferStyles.emptyIcon} />
            </View>
            <Text style={choferStyles.emptyTitle}>Sin alumnos asignados</Text>
            <Text style={choferStyles.emptyDescription}>
              No hay alumnos registrados en tu furgón.
            </Text>
          </View>
        ) : (
          <FlatList
            data={estudiantes}
            keyExtractor={(item) => item.rut_estudiante}
            renderItem={renderEstudiante}
            scrollEnabled={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          />
        )}
      </ScrollView>
      </SafeAreaView>

      {/* Modal para enviar alertas */}
      <Modal 
        visible={modalAlerta} 
        animationType="slide" 
        transparent={true}
        onRequestClose={() => setModalAlerta(false)}
      >
        <View style={choferStyles.alertModalContainer}>
          <View style={choferStyles.alertModalContent}>
            <View style={choferStyles.alertModalHeader}>
              <Text style={choferStyles.alertModalTitle}>Enviar Alerta</Text>
              <TouchableOpacity onPress={() => setModalAlerta(false)}>
                <Icon name="close" style={choferStyles.alertModalCloseIcon} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={{ marginBottom: 16 }}>
              {/* Alertas predefinidas */}
              <Text style={choferStyles.alertSectionLabel}>Alertas Rápidas</Text>
              {tiposAlertasChofer.map((tipo) => (
                <TouchableOpacity 
                  key={tipo.id}
                  style={[
                    choferStyles.alertOptionButton,
                    tipoAlerta === tipo.id && { backgroundColor: tipo.color + '20', borderColor: tipo.color, borderWidth: 2 }
                  ]}
                  onPress={() => {
                    setTipoAlerta(tipo.id);
                    setMensajeLibre('');
                  }}
                >
                  <View style={[choferStyles.alertOptionIconContainer, { backgroundColor: tipo.color + '30' }]}>
                    <Icon name={tipo.icono} size={24} color={tipo.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={choferStyles.alertOptionLabel}>{tipo.label}</Text>
                  </View>
                  {tipoAlerta === tipo.id && (
                    <Icon name="check-circle" size={24} color={tipo.color} />
                  )}
                </TouchableOpacity>
              ))}

              {/* Mensaje libre */}
              <Text style={[choferStyles.alertSectionLabel, { marginTop: 16 }]}>O Escribe un Mensaje</Text>
              <TextInput
                style={choferStyles.alertTextInput}
                placeholder="Escribe tu mensaje..."
                placeholderTextColor="#9CA3AF"
                multiline={true}
                numberOfLines={4}
                value={mensajeLibre}
                onChangeText={(text) => {
                  setMensajeLibre(text);
                  if (text) setTipoAlerta(null);
                }}
              />
            </ScrollView>

            {/* Botones de acción */}
            <View style={choferStyles.alertModalFooter}>
              <TouchableOpacity 
                style={choferStyles.alertCancelButton}
                onPress={() => setModalAlerta(false)}
              >
                <Text style={choferStyles.alertCancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[choferStyles.alertSendButton, sendingAlert && { opacity: 0.6 }]}
                onPress={handleEnviarAlerta}
                disabled={sendingAlert}
              >
                <Icon name="send" size={20} color="#FFFFFF" />
                <Text style={choferStyles.alertSendButtonText}>
                  {sendingAlert ? 'Enviando...' : 'Enviar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ChoferScreen;
