// Contexto de autenticación local
// Maneja sesión y perfil almacenados en AsyncStorage (sin backend)
import { createContext, useContext, useEffect, useState } from 'react';
import {
  getSession,
  getProfile,
  signInWithPassword,
  signOut as localSignOut,
  updateProfile as localUpdateProfile,
} from './localAuth';

const AuthContext = createContext({
  session: null,
  profile: null,
  loading: true,
  isAdmin: false,
  signOut: async () => {},
  updateProfile: async () => {},
});

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Al montar: intenta restaurar sesión guardada; si algo no calza, limpia
    const loadAuthData = async () => {
      try {
        const storedSession = await getSession();
        const storedProfile = await getProfile();

        const isValid =
          storedSession && storedSession.user && storedProfile &&
          storedProfile.correo_usuario === storedSession.user.email;

        if (isValid) {
          setSession(storedSession);
          setProfile(storedProfile);
        } else {
          await localSignOut();
          setSession(null);
          setProfile(null);
        }
      } catch (error) {
        console.error('Error cargando autenticación:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAuthData();
  }, []);

  const signOut = async () => {
    try {
      // Limpia claves en AsyncStorage y resetea el estado en memoria
      await localSignOut();
      setSession(null);
      setProfile(null);
    } catch (error) {
      console.error('Error durante signOut:', error);
    }
  };

  // Inicia sesión actualizando el estado del contexto
  const signIn = async (email, password) => {
    try {
      // Valida credenciales contra el storage local
      const { data, error } = await signInWithPassword(email, password);
      if (error) {
        return { ok: false, error };
      }
      if (data?.session && data?.profile) {
        setSession(data.session);
        setProfile(data.profile);
        return { ok: true };
      }
      return { ok: false, error: { message: 'Login sin datos de sesión' } };
    } catch (e) {
      console.error('Error en signIn:', e);
      return { ok: false, error: { message: 'Error interno' } };
    }
  };

  const updateProfile = async (newProfileData) => {
    try {
      if (!profile) return false;

      // Actualiza y persiste el perfil localmente
      const updatedProfile = await localUpdateProfile(newProfileData);
      if (updatedProfile) {
        setProfile(updatedProfile);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error actualizando perfil:', error);
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        profile,
        loading,
        isAdmin: profile?.group === 'ADMIN',
        signIn,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);


