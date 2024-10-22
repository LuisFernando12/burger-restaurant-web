import api from "../../api";

interface ITokenObject {
    access_token: string;
    expireIn: number;
}
export const AuthService = () => {
    const isAuthenticated = () => {
        return localStorage.getItem("access_token")!== null;
    };

    const login = async (email: string, password: string) => {
        const tokenObject: ITokenObject = await api.post('/auth/login', { email, password});
        if('acces_token' in tokenObject) {
            localStorage.setItem("access_token", tokenObject.access_token);
            return true;
        }
        return false;
    };

    const logout = () => {
        localStorage.removeItem("access_token");
    };

    return {
        isAuthenticated: isAuthenticated(),
        login: login,
        logout: logout,
    };
}