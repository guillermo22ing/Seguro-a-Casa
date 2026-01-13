import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Modal, TouchableOpacity, Alert, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import homeStyles from "../styles/homeStyles";
import { getEstudiantes } from "../lib/localEstudiantes"; // Usar datos locales
import { useAuth } from "../lib/userContext"; // Hook para obtener datos de autenticación
import { useFocusEffect } from "@react-navigation/native"; // Para recargar datos al regresar
import { getChoferAlerts } from "../lib/choferAlerts"; // Obtener alertas de choferes

const Home = ({ navigation }) => {
  const { profile, loading, session } = useAuth(); // Obtener el perfil del usuario autenticado

  useEffect(() => {
    // Si no hay sesión al terminar la carga, manda de vuelta al Login
    if (!loading && !session) {
      navigation.navigate('Login');
    }
  }, [loading, session, navigation]);

  const [estudiantes, setEstudiantes] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState(null);
  const [modalInstrucciones, setModalInstrucciones] = useState(false);
  const [modalAlertas, setModalAlertas] = useState(false);
  const [allAlertas, setAllAlertas] = useState([]);
  
  // Alertas simuladas de la escuela
  const alertasEscolares = [
    {
      id: 1,
      tipo: 'TRAFICO.ALERTA',
      titulo: 'Tráfico Alto',
      mensaje: 'El furgón escolar presenta retraso de 15 minutos por congestión vehicular en la zona.',
      hora: 'Hace 5 min',
      icono: 'traffic',
      color: '#F59E0B'
    },
    {
      id: 2,
      tipo: 'ESCUELA.AVISO',
      titulo: 'Clases Suspendidas',
      mensaje: 'Actividades de mañana canceladas por reunión de profesores. Los estudiantes no deben asistir.',
      hora: 'Hace 30 min',
      icono: 'event-busy',
      color: '#EF4444'
    },
    {
      id: 3,
      tipo: 'EVENTO.INFO',
      titulo: 'Presentación Artística',
      mensaje: 'Mañana habrá presentación artística. Los estudiantes deben traer su uniforme de gala.',
      hora: '11:00 AM',
      icono: 'celebration',
      color: '#8B5CF6'
    },
  ];

  // Mezcla alertas fijas del colegio con las que envía el chofer
  const cargarAlertasChofer = async () => {
    try {
      const alertasChofer = await getChoferAlerts();
      // Combinar alertas de la escuela + alertas del chofer
      const combinadas = [
        ...alertasEscolares,
        ...alertasChofer.map(a => ({
          ...a,
          id: a.id,
          origen: 'DRIVER',
        }))
      ];
      setAllAlertas(combinadas);
    } catch (error) {
      console.error('Error cargando alertas del chofer:', error);
    }
  };

  // Mostrar instrucciones cortas al entrar la primera vez
  useEffect(() => {
    if (!loading && session && profile) {
      // Mostrar modal de instrucciones después de un breve delay
      const timer = setTimeout(() => {
        setModalInstrucciones(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [loading, session, profile]);

  // Verifica perfil y trae hijos del usuario
  const verificarUsuario = async () => {
    if (!profile) {
      console.error("El perfil del usuario no está disponible.");
      return;
    }

    const { rut_usuario } = profile; // Usamos el RUT del usuario autenticado
    if (!rut_usuario) {
      console.error("El perfil no contiene 'rut_usuario'.");
      return;
    }

    try {
      // Obtener estudiantes locales
      const estudiantesData = await getEstudiantes(rut_usuario);

      setEstudiantes(estudiantesData);

      if (estudiantesData.length === 0) {
        Alert.alert(
          "Sin Estudiantes",
          "No tienes estudiantes registrados. Por favor, registra a tus hijos."
        );
      }
    } catch (error) {
      Alert.alert("Error", "Hubo un problema al verificar al usuario.");
      console.error("Error:", error.message);
    }
  };

  // Cada vez que vuelves al Home: recarga hijos y alertas, y resetea modales
  useFocusEffect(
    React.useCallback(() => {
      if (!loading) {
        verificarUsuario();
        cargarAlertasChofer();
      }
      // Asegurarse de que el modal se cierre al regresar
      setModalVisible(false);
      setEstudianteSeleccionado(null);
    }, [profile, loading])
  );

  const abrirModalEstudiante = (estudiante) => {
    setEstudianteSeleccionado({
      ...estudiante,
      conductor: estudiante.furgones?.usuarios?.nombre_usuario || "No asignado",
      auxiliar: estudiante.furgones?.nombre_auxiliar || "No asignado",
      telefonoAuxiliar: estudiante.furgones?.telefono_auxiliar || "No disponible",
      matricula: estudiante.matricula || "Sin matrícula asignada",
    });
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setEstudianteSeleccionado(null);
  };

  const abrirMaps = () => {
    setModalVisible(false); // Cerrar el modal antes de navegar
    navigation.navigate("Maps", { estudiante: estudianteSeleccionado });
  };

  const renderEstudiante = ({ item, index }) => {
    // Colores alternados para avatares
    const avatarColors = ['#16A34A', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];
    const avatarColor = avatarColors[index % avatarColors.length];
    
    return (
      <TouchableOpacity
        onPress={() => abrirModalEstudiante(item)}
        style={homeStyles.item}
      >
        {/* Avatar con iniciales */}
        <View style={[homeStyles.avatar, { backgroundColor: avatarColor }]}>
          <Text style={homeStyles.avatarText}>
            {item.nombre_estudiante?.charAt(0).toUpperCase()}
          </Text>
        </View>
        
        <View style={homeStyles.itemContent}>
          <View style={homeStyles.itemHeader}>
            <Text style={homeStyles.itemText}>{item.nombre_estudiante}</Text>
            <View
              style={[
                homeStyles.statusBadge,
                item.curso ? homeStyles.activeBadge : homeStyles.inactiveBadge,
              ]}
            >
              <View style={homeStyles.statusDot} />
              <Text style={homeStyles.statusText}>
                {item.curso ? 'Activo' : 'Inactivo'}
              </Text>
            </View>
          </View>
          
          <View style={homeStyles.itemDetails}>
            <View style={homeStyles.detailItem}>
              <Icon name="school" style={homeStyles.detailIcon} />
              <Text style={homeStyles.detailText}>
                {item.curso || "Sin asignar"}
              </Text>
            </View>
            {item.matricula && (
              <View style={homeStyles.detailItem}>
                <Icon name="directions-bus" style={homeStyles.detailIcon} />
                <Text style={homeStyles.detailText}>{item.matricula}</Text>
              </View>
            )}
          </View>
        </View>
        
        <Icon name="chevron-right" style={homeStyles.chevronIcon} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={homeStyles.container}>
      <View style={homeStyles.header}>
        <View style={homeStyles.headerIcon}>
          <Icon name="family-restroom" style={homeStyles.headerIconStyle} />
        </View>
        <Text style={homeStyles.title}>Mis Hijos</Text>
        <Text style={homeStyles.subtitle}>Gestiona la información de tus hijos</Text>
      </View>
      
      {/* Tarjeta de bienvenida */}
      <View style={homeStyles.welcomeCard}>
        <View style={homeStyles.welcomeContent}>
          <View>
            <Text style={homeStyles.welcomeGreeting}>Hola, {profile?.nombre_usuario?.split(' ')[0] || 'Usuario'}</Text>
            <Text style={homeStyles.welcomeSubtext}>Tus hijos están bajo cuidado</Text>
          </View>
          <View style={homeStyles.statsContainer}>
            <View style={homeStyles.statBadge}>
              <Icon name="person" style={homeStyles.statIcon} />
              <Text style={homeStyles.statNumber}>{estudiantes.length}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Acciones rápidas */}
      <View style={homeStyles.quickActionsRow}>
        <TouchableOpacity style={homeStyles.quickActionCard} onPress={() => navigation.navigate("RegisKids")}> 
          <View style={[homeStyles.quickIcon, { backgroundColor: '#16A34A20' }]}> 
            <Icon name="add-circle" size={22} color="#166534" />
          </View>
          <Text style={homeStyles.quickTitle}>Agregar hijo</Text>
          <Text style={homeStyles.quickSub}>Registra un nuevo alumno</Text>
        </TouchableOpacity>
        <TouchableOpacity style={homeStyles.quickActionCard} onPress={() => navigation.navigate("Maps")}> 
          <View style={[homeStyles.quickIcon, { backgroundColor: '#0EA5E920' }]}> 
            <Icon name="map" size={22} color="#0EA5E9" />
          </View>
          <Text style={homeStyles.quickTitle}>Ver mapa</Text>
          <Text style={homeStyles.quickSub}>Ubicación del furgón</Text>
        </TouchableOpacity>
        <TouchableOpacity style={homeStyles.quickActionCard} onPress={() => { cargarAlertasChofer(); setModalAlertas(true); }}> 
          <View style={homeStyles.quickCardHeader}>
            <View style={[homeStyles.quickIcon, { backgroundColor: '#F59E0B20' }]}> 
              <Icon name="notifications" size={22} color="#F59E0B" />
            </View>
            <View style={homeStyles.quickBadge}>
              <Text style={homeStyles.quickBadgeText}>{allAlertas.length}</Text>
            </View>
          </View>
          <Text style={homeStyles.quickTitle}>Alertas</Text>
          <Text style={homeStyles.quickSub}>Ver avisos y tráfico</Text>
        </TouchableOpacity>
      </View>

      {/* Sección de lista */}
      <View style={homeStyles.listHeader}>
        <Text style={homeStyles.listTitle}>Lista de Hijos</Text>
        <View style={homeStyles.listBadge}>
          <Text style={homeStyles.listBadgeText}>{estudiantes.length} registrados</Text>
        </View>
      </View>
      
      {estudiantes.length === 0 ? (
        <View style={homeStyles.emptyState}>
          <View style={homeStyles.emptyIconContainer}>
            <Icon name="people-outline" style={homeStyles.emptyIcon} />
          </View>
          <Text style={homeStyles.emptyTitle}>No hay hijos registrados</Text>
          <Text style={homeStyles.emptyDescription}>
            Usa Acciones rápidas para agregar a tu primer hijo
          </Text>
        </View>
      ) : (
        <FlatList
          data={estudiantes}
          keyExtractor={(item) => item.rut_estudiante}
          renderItem={renderEstudiante}
        />
      )}

      {/* Modal de Instrucciones */}
      <Modal visible={modalInstrucciones} animationType="fade" transparent={true}>
        <View style={homeStyles.modalContainer}>
          <View style={homeStyles.instruccionesModal}>
            <View style={homeStyles.instruccionesHeader}>
              <Icon name="info" style={homeStyles.instruccionesIcon} />
              <Text style={homeStyles.instruccionesTitle}>¡Bienvenido a SeguroAcasa!</Text>
            </View>
            
            <Text style={homeStyles.instruccionesSubtitle}>Guía rápida de uso</Text>
            
            <View style={homeStyles.instruccionItem}>
              <Icon name="list" style={homeStyles.itemIcon} />
              <View style={homeStyles.itemTextWrapper}>
                <Text style={homeStyles.itemTitle}>Listado de Hijos</Text>
                <Text style={homeStyles.itemDescription}>
                  Toca cualquier hijo para ver sus detalles completos.
                </Text>
              </View>
            </View>

            <View style={homeStyles.instruccionItem}>
              <Icon name="location-on" style={homeStyles.itemIcon} />
              <View style={homeStyles.itemTextWrapper}>
                <Text style={homeStyles.itemTitle}>Ubicación en Tiempo Real</Text>
                <Text style={homeStyles.itemDescription}>
                  Sigue el furgón escolar en el mapa con rastreo en vivo.
                </Text>
              </View>
            </View>

            <View style={homeStyles.instruccionItem}>
              <Icon name="add-circle" style={homeStyles.itemIcon} />
              <View style={homeStyles.itemTextWrapper}>
                <Text style={homeStyles.itemTitle}>Agregar Hijos</Text>
                <Text style={homeStyles.itemDescription}>
                  Usa la acción rápida "Agregar hijo" para registrar nuevos alumnos.
                </Text>
              </View>
            </View>

            <View style={homeStyles.instruccionItem}>
              <Icon name="person" style={homeStyles.itemIcon} />
              <View style={homeStyles.itemTextWrapper}>
                <Text style={homeStyles.itemTitle}>Tu Perfil</Text>
                <Text style={homeStyles.itemDescription}>
                  Edita tus datos y cierra sesión desde la pestaña Perfil.
                </Text>
              </View>
            </View>

            <TouchableOpacity 
              onPress={() => setModalInstrucciones(false)} 
              style={homeStyles.instruccionesButton}
            >
              <Text style={homeStyles.instruccionesButtonText}>Entendido</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal de Alertas Escolares - Overlay Condicional */}
      {modalAlertas && (
        <View style={homeStyles.alertasOverlay}>
          <TouchableOpacity 
            style={homeStyles.alertasBackdrop} 
            activeOpacity={1} 
            onPress={() => setModalAlertas(false)}
          />
          <View style={homeStyles.alertasModal}>
            <View style={homeStyles.alertasHeader}>
              <Icon name="notifications-active" style={homeStyles.alertasHeaderIcon} />
              <Text style={homeStyles.alertasHeaderText}>Alertas de la Escuela</Text>
              <TouchableOpacity onPress={() => setModalAlertas(false)}>
                <Icon name="close" style={homeStyles.closeIcon} />
              </TouchableOpacity>
            </View>
            
            <ScrollView 
              showsVerticalScrollIndicator={false}
              style={{ maxHeight: 350 }}
            >
              {allAlertas.map((alerta) => (
                <View key={alerta.id} style={homeStyles.alertaItem}>
                  <View style={[homeStyles.alertaIconContainer, { backgroundColor: alerta.color + '20' }]}>
                    <Icon name={alerta.icono} style={[homeStyles.alertaItemIcon, { color: alerta.color }]} />
                  </View>
                  <View style={homeStyles.alertaContent}>
                    {alerta.tipo && (
                      <Text style={[homeStyles.alertaTipo, { color: alerta.color }]}>{alerta.tipo}</Text>
                    )}
                    {alerta.origen === 'DRIVER' && (
                      <Text style={[homeStyles.alertaTipo, { color: alerta.color }]}>
                        📢 ALERTA DEL FURGÓN
                      </Text>
                    )}
                    <View style={homeStyles.alertaHeader}>
                      <Text style={homeStyles.alertaTitulo}>{alerta.titulo}</Text>
                      <Text style={homeStyles.alertaHora}>{alerta.hora}</Text>
                    </View>
                    <Text style={homeStyles.alertaMensaje}>{alerta.mensaje}</Text>
                    {alerta.asistente_nombre && (
                      <Text style={homeStyles.alertaConductor}>
                        Asistente: {alerta.asistente_nombre}
                      </Text>
                    )}
                  </View>
                </View>
              ))}
            </ScrollView>
            
            <TouchableOpacity
              style={homeStyles.alertasCloseButton}
              onPress={() => setModalAlertas(false)}
            >
              <Text style={homeStyles.alertasCloseButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={homeStyles.modalContainer}>
          <View style={homeStyles.modalContent}>
            <Text style={homeStyles.modalTitle}>
              Detalles de {estudianteSeleccionado?.nombre_estudiante}
            </Text>
            <Text style={homeStyles.modalText}>
              Fecha de Nacimiento:{" "}
              {new Date(estudianteSeleccionado?.fecha_nacimiento).toLocaleDateString() || "N/A"}
            </Text>
            <Text style={homeStyles.modalText}>
              Curso: {estudianteSeleccionado?.curso || "Sin asignar"}
            </Text>
            <Text style={homeStyles.modalText}>
              Matrícula del Furgón: {estudianteSeleccionado?.matricula}
            </Text>
            <Text style={homeStyles.modalText}>
              Conductor: {estudianteSeleccionado?.conductor}
            </Text>
            <Text style={homeStyles.modalText}>
              Auxiliar: {estudianteSeleccionado?.auxiliar} - Teléfono: {estudianteSeleccionado?.telefonoAuxiliar}
            </Text>
            <TouchableOpacity onPress={abrirMaps} style={homeStyles.abrirMapsBoton}>
              <Text style={homeStyles.abrirMapsTexto}>Abrir en Mapas</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={cerrarModal} style={homeStyles.cerrarModalBoton}>
              <Text style={homeStyles.cerrarModalTexto}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
};

export default Home;



