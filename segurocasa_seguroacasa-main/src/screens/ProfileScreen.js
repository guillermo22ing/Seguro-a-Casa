import React, { useState, useEffect } from 'react';
import { View, Text, Image, TextInput, SafeAreaView, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../lib/userContext';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { getEstudiantes } from '../lib/localEstudiantes';
import styles from '../styles/profileStyles/profileStyles';

const Profile = ({ navigation }) => {
  const { profile, loading, updateProfile, signOut, session } = useAuth();

  useEffect(() => {
    // Evita redirección prematura: espera a que termine la carga
    if (!loading && !session) {
      navigation.navigate('Login');
    }
  }, [loading, session, navigation]);
  const [editable, setEditable] = useState(false);
  const [newImageUri, setNewImageUri] = useState(null);
  const [formData, setFormData] = useState({});
  const [totalHijos, setTotalHijos] = useState(0);
  const isAssistant = profile?.group === 'ASSISTANT';

  // Cargar cantidad de hijos
  useEffect(() => {
    const loadHijos = async () => {
      if (profile?.rut_usuario) {
        const hijos = await getEstudiantes(profile.rut_usuario);
        setTotalHijos(hijos.length);
      }
    };
    loadHijos();
  }, [profile]);

  // Sincroniza formData con profile cuando el perfil está disponible
  useEffect(() => {
    if (profile) {
      setFormData({
        nombre_usuario: profile.nombre_usuario || '',
        direccion: profile.direccion || '',
      });
    }
  }, [profile]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="white" />
        <Text style={styles.loadingText}>Cargando perfil...</Text>
      </SafeAreaView>
    );
  }

  if (!profile) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="white" />
        <Text style={styles.loadingText}>No se ha encontrado el perfil.</Text>
      </SafeAreaView>
    );
  }

  const defaultProfileImage = require('../assets/images/usuario_icon.png');

  const handleImageChange = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert('Permiso necesario', 'Se necesita acceso a la galería para cambiar la imagen.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1], // Imagen cuadrada
        quality: 0.8,
      });

      if (!result.canceled) {
        setNewImageUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error al seleccionar la imagen:', error);
    }
  };

  const handleEditToggle = async () => {
    if (editable) {
      // Guardar cambios en la base de datos
      try {
        const updatedProfile = {
          ...profile,
          ...formData,
          foto_usuario: newImageUri || profile.foto_usuario,
        };

        const success = await updateProfile(updatedProfile);
        if (success) {
          Alert.alert('Éxito', 'Perfil actualizado correctamente.');
        } else {
          Alert.alert('Error', 'No se pudo actualizar el perfil.');
        }
      } catch (error) {
        console.error('Error al actualizar el perfil:', error);
        Alert.alert('Error', 'Ocurrió un error al actualizar el perfil.');
      }
    }
    setEditable(!editable); // Alternar entre editar y guardar
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      Alert.alert('Sesión cerrada', 'Has cerrado sesión correctamente.');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      Alert.alert('Error', 'Ocurrió un error al cerrar sesión.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header con fondo verde */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Mi Perfil</Text>
            <Text style={styles.headerSubtitle}>
              {isAssistant ? 'Información de la Asistente' : 'Gestiona tu información personal'}
            </Text>
          </View>
        </View>

        {/* Imagen de perfil */}
        <View style={styles.profileContainer}>
          <View style={styles.profileImageWrapper}>
            <Image 
              source={newImageUri ? { uri: newImageUri } : (profile.foto_usuario ? { uri: profile.foto_usuario } : defaultProfileImage)}
              style={styles.profileImage}
            />
            <TouchableOpacity onPress={handleImageChange} style={styles.cameraIconContainer}>
              <Ionicons name="camera" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{profile.nombre_usuario}</Text>
          <Text style={styles.userEmail}>{profile.correo_usuario}</Text>
        </View>

        {/* Tarjetas de estadísticas */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Ionicons name={isAssistant ? "people" : "people"} size={24} color="#16A34A" />
            </View>
            <Text style={styles.statNumber}>{totalHijos}</Text>
            <Text style={styles.statLabel}>
              {isAssistant ? 'Alumnos a Cargo' : 'Hijos Registrados'}
            </Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Ionicons name={isAssistant ? "bus" : "shield-checkmark"} size={24} color="#16A34A" />
            </View>
            <Text style={styles.statNumber}>{isAssistant ? profile?.bus_matricula || 'N/A' : 'Activo'}</Text>
            <Text style={styles.statLabel}>
              {isAssistant ? 'Furgón Asociado' : 'Estado de Cuenta'}
            </Text>
          </View>
        </View>

        {/* Sección de información personal */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="person" size={20} color="#166534" />
            <Text style={styles.sectionTitle}>
              {isAssistant ? 'Información de la Asistente' : 'Información Personal'}
            </Text>
          </View>
          
          <View style={styles.infoCard}>
            <View style={styles.inputContainer}>
              <Ionicons name="card-outline" size={20} color="#16A34A" />
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>RUT</Text>
                <TextInput
                  style={styles.input}
                  value={profile.rut_usuario}
                  editable={false}
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color="#16A34A" />
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Nombre Completo</Text>
                <TextInput
                  style={[styles.input, editable && styles.inputEditable]}
                  value={formData.nombre_usuario}
                  editable={editable}
                  onChangeText={(text) => setFormData({ ...formData, nombre_usuario: text })}
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#16A34A" />
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Correo Electrónico</Text>
                <TextInput
                  style={styles.input}
                  value={profile.correo_usuario}
                  editable={false}
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="call-outline" size={20} color="#16A34A" />
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Teléfono</Text>
                <TextInput
                  style={[styles.input, editable && styles.inputEditable]}
                  value={profile.telefono || 'No registrado'}
                  editable={false}
                  placeholder="No registrado"
                />
              </View>
            </View>

            {isAssistant && (
              <View style={styles.inputContainer}>
                <Ionicons name="bus" size={20} color="#16A34A" />
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Matrícula del Furgón</Text>
                  <TextInput
                    style={styles.input}
                    value={profile?.bus_matricula || 'No asignada'}
                    editable={false}
                  />
                </View>
              </View>
            )}

            <View style={styles.inputContainer}>
              <Ionicons name="home-outline" size={20} color="#16A34A" />
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Dirección</Text>
                <TextInput
                  style={[styles.input, editable && styles.inputEditable]}
                  value={formData.direccion}
                  editable={editable}
                  onChangeText={(text) => setFormData({ ...formData, direccion: text })}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Botón de editar/guardar */}
        <TouchableOpacity onPress={handleEditToggle} style={styles.editButton}>
          <Ionicons name={editable ? "checkmark-circle" : "create-outline"} size={20} color="#FFFFFF" />
          <Text style={styles.editButtonText}>{editable ? 'Guardar Cambios' : 'Editar Perfil'}</Text>
        </TouchableOpacity>

        {/* Espacio inferior */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Botón flotante para cerrar sesión */}
      <TouchableOpacity onPress={handleSignOut} style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={26} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Profile;


