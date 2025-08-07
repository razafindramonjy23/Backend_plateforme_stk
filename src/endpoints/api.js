import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api/";
const LOGIN_URL = `${BASE_URL}token/`;
const REFRESH_URL = `${BASE_URL}token/refresh/`;
const NOTE_URL = `${BASE_URL}notes/`;
const LOGOUT_URL = `${BASE_URL}logout/`;
const AUTH_URL = `${BASE_URL}authenticated/`;
const REGISTER_URL = `${BASE_URL}register/`;

export const login = async (username, password) => {
  try {
    const response = await axios.post(
      LOGIN_URL,
      { username: username, password: password },
      { withCredentials: true }
    );
    return response.data.success; 
  } catch (error) {
    console.error("Erreur de connexion:", error);
    return false;
  }
};

export const refresh_token = async () => {
  try {
    await axios.post(REFRESH_URL, {}, { withCredentials: true });
    return true;
  } catch (error) {
    console.error("Erreur lors du refresh du token:", error);
    return false;
  }
};

export const get_notes = async () => {
  try {
    const response = await axios.get(NOTE_URL, { withCredentials: true });
    return response.data;
  } catch (error) {
    // Corrigé: passer une fonction au lieu d'une promesse
    return call_refresh(error, () => axios.get(NOTE_URL, { withCredentials: true }));
  }
};

// ✅ Fonction call_refresh corrigée
const call_refresh = async (error, func) => {
  if (error.response && error.response.status === 401) {
    const tokenRefreshed = await refresh_token();

    if (tokenRefreshed) {
      try {
        const retryResponse = await func(); // ✅ Maintenant func est bien une fonction
        return retryResponse.data;
      } catch (retryError) {
        console.error("Erreur lors de la retry:", retryError);
        return false;
      }
    }
  }
  console.error("Erreur non gérée:", error);
  return false;
};

// ✅ Fonction logout ajoutée
export const logout = async () => {
  try {
    await axios.post(LOGOUT_URL,
      {},
      { withCredentials: true }
    )
    return true
  } catch (error) {
    return true
  }
};

export const is_authenticated = async () => {
  try {
    await axios.post(AUTH_URL, {}, { withCredentials: true })
    return true
  } catch (error) {
    return false
  }
}

export const register = async (username, email, password) => {
  const response = axios.post(REGISTER_URL,
    {username:username, email:email, password:password},
    { withCredentials: true }
  )
  return response.data
}