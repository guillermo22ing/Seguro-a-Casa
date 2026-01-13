import React, { useState } from 'react';
import { Alert, View, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signUp } from '../lib/localAuth';
import RegisterStyle from '../styles/registerStyles';

const RegisterForm = ({ navigation }) => {
  const [rut, setRut] = useState('');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [urlFoto, setUrlFoto] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errors, setErrors] = useState({});

  // Validación de formulario
  const validateFields = () => {
    let valid = true;
    let newErrors = {};

    if (!rut) {
      newErrors.rut = 'El RUT es obligatorio';
      valid = false;
    }
    if (!nombre) {
      newErrors.nombre = 'El nombre es obligatorio';
      valid = false;
    }
    if (!email) {
      newErrors.email = 'El correo electrónico es obligatorio';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'El correo electrónico no es válido';
      valid = false;
    }
    if (!telefono) {
      newErrors.telefono = 'El número de teléfono es obligatorio';
      valid = false;
    }
    if (!direccion) {
      newErrors.direccion = 'La dirección es obligatoria';
      valid = false;
    }
    if (!password) {
      newErrors.password = 'La contraseña es obligatoria';
      valid = false;
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleRegister = async () => {
    if (!validateFields()) return;

    const profile = {
      rut_usuario: rut,
      correo_usuario: email,
      nombre_usuario: nombre,
      telefono: telefono,
      direccion: direccion,
      group: 'USER' // Por defecto USER
    };

    const { error } = await signUp(email, password, profile);

    if (error) {
      Alert.alert('Error de Registro', error.message);
    } else {
      Alert.alert('Registro Exitoso');
      navigation.navigate('Login');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View>
        <Text style={RegisterStyle.formTitle}>Completa tus datos</Text>
        
        <View style={RegisterStyle.inputRow}>
          <Ionicons name="card-outline" style={RegisterStyle.icon} />
          <TextInput
            style={RegisterStyle.textInput}
            placeholder="RUT"
            value={rut}
            onChangeText={setRut}
          />
        </View>
        {errors.rut && <Text style={RegisterStyle.errorText}>{errors.rut}</Text>}

        <View style={RegisterStyle.inputRow}>
          <Ionicons name="person-outline" style={RegisterStyle.icon} />
          <TextInput
            style={RegisterStyle.textInput}
            placeholder="Nombre completo"
            value={nombre}
            onChangeText={setNombre}
          />
        </View>
        {errors.nombre && <Text style={RegisterStyle.errorText}>{errors.nombre}</Text>}

        <View style={RegisterStyle.inputRow}>
          <Ionicons name="mail-outline" style={RegisterStyle.icon} />
          <TextInput
            style={RegisterStyle.textInput}
            placeholder="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
        {errors.email && <Text style={RegisterStyle.errorText}>{errors.email}</Text>}

        <View style={RegisterStyle.inputRow}>
          <Ionicons name="call-outline" style={RegisterStyle.icon} />
          <TextInput
            style={RegisterStyle.textInput}
            placeholder="Teléfono"
            value={telefono}
            onChangeText={setTelefono}
            keyboardType="phone-pad"
          />
        </View>
        {errors.telefono && <Text style={RegisterStyle.errorText}>{errors.telefono}</Text>}

        <View style={RegisterStyle.inputRow}>
          <Ionicons name="home-outline" style={RegisterStyle.icon} />
          <TextInput
            style={RegisterStyle.textInput}
            placeholder="Dirección"
            value={direccion}
            onChangeText={setDireccion}
          />
        </View>
        {errors.direccion && <Text style={RegisterStyle.errorText}>{errors.direccion}</Text>}

        <View style={RegisterStyle.inputRow}>
          <Ionicons name="lock-closed-outline" style={RegisterStyle.icon} />
          <TextInput
            style={RegisterStyle.textInput}
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
        {errors.password && <Text style={RegisterStyle.errorText}>{errors.password}</Text>}

        <View style={RegisterStyle.inputRow}>
          <Ionicons name="lock-closed-outline" style={RegisterStyle.icon} />
          <TextInput
            style={RegisterStyle.textInput}
            placeholder="Confirmar contraseña"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </View>
        {errors.confirmPassword && <Text style={RegisterStyle.errorText}>{errors.confirmPassword}</Text>}

        <TouchableOpacity style={RegisterStyle.button} onPress={handleRegister}>
          <Text style={RegisterStyle.buttonText}>Registrarse</Text>
        </TouchableOpacity>

        <View style={RegisterStyle.footer}>
          <Text style={RegisterStyle.footerText}>¿Ya tienes cuenta?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={RegisterStyle.linkText}>Inicia sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default RegisterForm;
