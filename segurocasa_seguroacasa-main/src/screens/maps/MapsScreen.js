import * as React from "react";
import * as Location from "expo-location";
import { StyleSheet, Text, View, Alert, TouchableOpacity, StatusBar } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from "../../lib/userContext";
import mapStyles from "../../styles/mapsStyles/mapsStyles";

// Clave de la API de Google Maps
const GOOGLE_MAPS_KEY = "api google";

export default function App({ navigation, route }) {
  const { session, loading } = useAuth();
  const estudiante = route?.params?.estudiante;

  React.useEffect(() => {
    if (!loading && !session) {
      navigation.navigate('Login');
    }
  }, [loading, session, navigation]);
  
  const [origin, setOrigin] = React.useState(null);
  const [destination, setDestination] = React.useState({
    latitude: -33.738454,
    longitude: -70.862837,
  });
  const [routeCoords, setRouteCoords] = React.useState([]);
  const [travelTime, setTravelTime] = React.useState("15 min");
  const [distance, setDistance] = React.useState("3.2 km");
  const [isTracking, setIsTracking] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          Alert.alert(
            "Permiso denegado",
            "Se necesitan permisos de ubicación para usar esta función."
          );
          return;
        }
        let location = await Location.getCurrentPositionAsync({});
        const currentLocation = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        setOrigin(currentLocation);
        // Simulación de ruta
        const mockRoute = [
          currentLocation,
          { latitude: currentLocation.latitude + 0.01, longitude: currentLocation.longitude + 0.01 },
          destination
        ];
        setRouteCoords(mockRoute);
      } catch (error) {
        console.error("Error obteniendo la ubicación:", error);
        // Ubicación por defecto si falla
        const defaultLocation = { latitude: -33.45, longitude: -70.65 };
        setOrigin(defaultLocation);
        const mockRoute = [
          defaultLocation,
          { latitude: defaultLocation.latitude + 0.01, longitude: defaultLocation.longitude + 0.01 },
          destination
        ];
        setRouteCoords(mockRoute);
      }
    })();
  }, []);

  return (
    <View style={mapStyles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={mapStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={mapStyles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#166534" />
        </TouchableOpacity>
        <View style={mapStyles.headerTextContainer}>
          <Text style={mapStyles.headerTitle}>Rastreo en Vivo</Text>
          <Text style={mapStyles.headerSubtitle}>
            {estudiante?.nombre_estudiante || "Furgón Escolar"}
          </Text>
        </View>
        <View style={mapStyles.headerPlaceholder} />
      </View>

      {/* Mapa */}
      {origin && (
        <MapView
          style={mapStyles.map}
          initialRegion={{
            latitude: origin.latitude,
            longitude: origin.longitude,
            latitudeDelta: 0.09,
            longitudeDelta: 0.04,
          }}
        >
          {/* Marcador de origen (Casa) */}
          <Marker
            coordinate={origin}
            title="Tu ubicación"
            description="Punto de origen"
          >
            <View style={mapStyles.markerHome}>
              <Ionicons name="home" size={24} color="#16A34A" />
            </View>
          </Marker>

          {/* Marcador de destino (Furgón) */}
          <Marker
            coordinate={destination}
            title="Furgón Escolar"
            description="Ubicación actual del furgón"
          >
            <View style={mapStyles.markerBus}>
              <Ionicons name="bus" size={26} color="#FFFFFF" />
            </View>
          </Marker>

          {/* Ruta */}
          {routeCoords.length > 0 && (
            <Polyline
              coordinates={routeCoords}
              strokeColor="#16A34A"
              strokeWidth={4}
            />
          )}
        </MapView>
      )}

      {/* Tarjeta de información del viaje */}
      <View style={mapStyles.infoCard}>
        <View style={mapStyles.infoRow}>
          <View style={mapStyles.infoItem}>
            <Ionicons name="time-outline" size={22} color="#16A34A" />
            <View style={mapStyles.infoTextContainer}>
              <Text style={mapStyles.infoLabel}>Tiempo</Text>
              <Text style={mapStyles.infoValue}>{travelTime}</Text>
            </View>
          </View>
          <View style={mapStyles.infoDivider} />
          <View style={mapStyles.infoItem}>
            <Ionicons name="navigate-outline" size={22} color="#16A34A" />
            <View style={mapStyles.infoTextContainer}>
              <Text style={mapStyles.infoLabel}>Distancia</Text>
              <Text style={mapStyles.infoValue}>{distance}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Estado de seguimiento */}
      <View style={mapStyles.trackingCard}>
        <View style={mapStyles.trackingIndicator}>
          <View style={[mapStyles.pulseCircle, isTracking && mapStyles.pulseActive]} />
          <Ionicons name="radio-button-on" size={16} color="#16A34A" />
        </View>
        <View style={mapStyles.trackingTextContainer}>
          <Text style={mapStyles.trackingTitle}>Seguimiento Activo</Text>
          <Text style={mapStyles.trackingSubtitle}>Actualizando ubicación cada 30 segundos</Text>
        </View>
      </View>

      {/* Botón de centrar mapa */}
      <TouchableOpacity style={mapStyles.centerButton}>
        <Ionicons name="locate" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}
