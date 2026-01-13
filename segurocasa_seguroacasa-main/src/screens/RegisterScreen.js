
import React, { useEffect } from 'react';
import { View, Text, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RegisterStyle from '../styles/registerStyles';
import RegisterForm from '../components/RegisterForm';
import { useAuth } from '../lib/userContext';
import { StatusBar } from 'expo-status-bar';

const RegisterScreen = ({ navigation }) => {
  const { session } = useAuth();

  useEffect(() => {
    if (session) {
      navigation.navigate('Main');
    }
  }, [session, navigation]);
  
  const handleRegisterSuccess = () => {
    Alert.alert("Registro Exitoso", "El usuario ha sido registrado exitosamente");
  };

  return (
    <ScrollView contentContainerStyle={RegisterStyle.container}>
      <StatusBar style="dark" />
      
      <TouchableOpacity 
        style={RegisterStyle.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#166534" />
      </TouchableOpacity>
      
      <View style={RegisterStyle.header}>
        <View style={RegisterStyle.logoContainer}>
          <Ionicons name="person-add" style={RegisterStyle.logo} />
        </View>
        <Text style={RegisterStyle.brand}>Crear Cuenta</Text>
        <Text style={RegisterStyle.subtitle}>Regístrate para proteger a tus hijos</Text>
      </View>

      <View style={RegisterStyle.card}>
        <RegisterForm onRegisterSuccess={handleRegisterSuccess} navigation={navigation} />
      </View>
    </ScrollView>
  );
};

export default RegisterScreen;

