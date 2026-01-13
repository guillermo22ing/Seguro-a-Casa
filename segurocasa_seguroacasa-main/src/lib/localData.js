// Datos locales de prueba (login: usuario/1234 y asistente/1234)
export const localUsers = [
  {
    email: 'usuario',
    password: '1234',
    profile: {
      rut_usuario: '98765432-1',
      nombre_usuario: 'Regular User',
      correo_usuario: 'usuario',
      group: 'USER'
    }
  },
  {
    email: 'asistente',
    password: '1234',
    profile: {
      rut_usuario: '55555555-5',
      nombre_usuario: 'María González',
      correo_usuario: 'asistente',
      group: 'ASSISTANT',
      bus_matricula: 'XYZ789',
      telefono: '912345678',
      direccion: 'Santiago, Chile'
    }
  }
];

export const localEstudiantes = [
  {
    rut_estudiante: '11111111-1',
    nombre_estudiante: 'Juan Pérez',
    fecha_nacimiento: '2010-05-15',
    curso: '3° Básico',
    matricula: 'ABC123',
    rut_usuario: '98765432-1',
    furgones: {
      matricula: 'XYZ789',
      nombre_auxiliar: 'María González',
      telefono_auxiliar: '912345678',
      usuarios: { nombre_usuario: 'Pedro López' }
    }
  },
  {
    rut_estudiante: '22222222-2',
    nombre_estudiante: 'Ana López',
    fecha_nacimiento: '2011-08-20',
    curso: '2° Básico',
    matricula: 'DEF456',
    rut_usuario: '98765432-1',
    furgones: {
      matricula: 'XYZ789',
      nombre_auxiliar: 'María González',
      telefono_auxiliar: '912345678',
      usuarios: { nombre_usuario: 'Pedro López' }
    }
  }
];

// Alertas predefinidas para choferes
export const tiposAlertasChofer = [
  { id: 'trafico', label: 'Tráfico Alto', icono: 'traffic', color: '#F59E0B' },
  { id: 'retraso', label: 'Retraso en Ruta', icono: 'schedule', color: '#EF4444' },
  { id: 'emergencia', label: 'Emergencia', icono: 'emergency-share', color: '#DC2626' },
];