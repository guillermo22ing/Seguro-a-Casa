import { StyleSheet } from 'react-native';

const loginStyles = StyleSheet.create({
  // Contenedor general con fondo gris claro (común en apps modernas)
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // gray-100
    paddingHorizontal: 20,
    paddingTop: 80, // subir el contenido hacia arriba
    alignItems: 'center',
  },
  // Encabezado centrado con marca en color índigo
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  // Contenedor circular para el ícono superior
  logoContainer: {
    backgroundColor: '#ECFDF5', // green-50
    borderRadius: 40,
    padding: 12,
    marginBottom: 8,
  },
  logo: {
    color: '#16A34A', // green-600
    fontSize: 64,
  },
  brand: {
    fontSize: 32,
    fontWeight: '700',
    color: '#166534', // green-800
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280', // gray-500
    marginTop: 6,
  },
  // Tarjeta blanca con sombra suave
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    width: '100%',
    maxWidth: 420,
    marginTop: 48,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#166534', // green-800
    marginBottom: 20,
    textAlign: 'center',
  },
  // Fila de input con borde gris claro y icono en índigo
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB', // gray-200
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  icon: {
    marginRight: 10,
    color: '#16A34A', // green-600
    fontSize: 20,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151', // gray-700
  },
  errorText: {
    color: '#EF4444', // red-500
    fontSize: 12,
    marginBottom: 8,
  },
  actions: {
    marginTop: 8,
    alignItems: 'center',
  },
  // Botón principal sólido en índigo (muy usado y elegante)
  button: {
    backgroundColor: '#16A34A', // green-600
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    color: '#6B7280', // gray-500
  },
  // Enlace en color índigo para coherencia de marca
  linkText: {
    color: '#16A34A',
    fontWeight: '700',
    marginLeft: 6,
  },
});

export default loginStyles;
