// Pantalla de Login (UI profesional con tarjeta e iconos)
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import loginStyles from '../styles/loginStyles';
import { useAuth } from '../lib/userContext';

const Login = ({ navigation }) => {
  const { session, signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false); // Nuevo estado para error en el email
  const [passwordError, setPasswordError] = useState(false); // Nuevo estado para error en el password

  useEffect(() => {
    if (session) {
      navigation.navigate('Main');
    }
  }, [session, navigation]);

  // Maneja el login contra datos locales (sin backend)
  const handleLogin = async () => {
    const result = await signIn(email, password);
    if (!result.ok) {
      setEmailError(true);
      setPasswordError(true);
      Alert.alert('Error de inicio de sesión', 'Correo o contraseña incorrectos.');
      return;
    }
    setEmailError(false);
    setPasswordError(false);
    navigation.navigate('Main');
  };

  // Estructura visual: encabezado + tarjeta con inputs y acciones
  return (
    <View style={loginStyles.container}>
      <StatusBar style="dark" />

      <View style={loginStyles.header}>
        <View style={loginStyles.logoContainer}>
          <Ionicons name="shield-checkmark" style={loginStyles.logo} />
        </View>
        <Text style={loginStyles.brand}>SeguroAcasa</Text>
        <Text style={loginStyles.subtitle}>La seguridad de tus hijos es nuestra prioridad</Text>
      </View>

      <View style={loginStyles.card}>
        <Text style={loginStyles.formTitle}>Iniciar sesión</Text>
        <View style={loginStyles.inputRow}>
          <Ionicons name="mail-outline" style={loginStyles.icon} />
          <TextInput
            placeholder="Correo electrónico"
            style={loginStyles.textInput}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setEmailError(false);
            }}
          />
        </View>
        {emailError && <Text style={loginStyles.errorText}>Correo inválido o usuario no encontrado</Text>}

        <View style={loginStyles.inputRow}>
          <Ionicons name="lock-closed-outline" style={loginStyles.icon} />
          <TextInput
            placeholder="Contraseña"
            style={loginStyles.textInput}
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setPasswordError(false);
            }}
          />
        </View>
        {passwordError && <Text style={loginStyles.errorText}>Contraseña incorrecta</Text>}

        <View style={loginStyles.actions}>
          <TouchableOpacity style={loginStyles.button} onPress={handleLogin}>
            <Text style={loginStyles.buttonText}>Ingresar</Text>
          </TouchableOpacity>

          <View style={loginStyles.footer}>
            <Text style={loginStyles.footerText}>¿No tienes cuenta?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={loginStyles.linkText}>Regístrate</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Login;
