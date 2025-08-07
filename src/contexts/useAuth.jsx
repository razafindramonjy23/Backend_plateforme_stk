import { createContext, useContext, useEffect, useState } from "react";
import { is_authenticated } from "../endpoints/api";
import { useNavigate } from "react-router-dom";

import { login, register } from "../endpoints/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [loading, setLoading] = useState(true)
    const nav = useNavigate();

    const get_authenticated = async () => {
        try {
            const success = await is_authenticated();
            setIsAuthenticated(success)
        } catch (error) {
            setIsAuthenticated(false)
        } finally {
            setLoading(false)
        }
    }

    const login_user = async (username, password) => {
        const success = await login(username, password);
        if (success) {
            setIsAuthenticated(true)
            nav('/')
        }
    }

    const register_user = async (username, email, password, Cpassword) => {
        // Vérification que les mots de passe correspondent
        if (password === Cpassword) {
            try {
                // Appel à la fonction register existante
                await register(username, email, password);
                alert("Utilisateur enregistré avec succès");
                // Redirection vers la page de connexion après enregistrement réussi
                window.location.href = '/login';
                // ou avec React Router: navigate('/login');
            } catch (error) {
                alert('Erreur lors de l\'enregistrement de l\'utilisateur');
            }
        } else {
            alert('Les mots de passe ne correspondent pas');
        }
    };

    useEffect(() => {
        get_authenticated();
    }, [window.location.pathname])

    return (
        <AuthContext.Provider value={{ isAuthenticated, loading, login_user, register_user }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);