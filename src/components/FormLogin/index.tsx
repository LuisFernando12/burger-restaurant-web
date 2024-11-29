import React from "react";

import logo from "../../assets/logo-mouse-burger.png";
import { useNavigate } from "react-router-dom";
import Input from "../ui/Input";
import { useLogin } from "../../hooks/Auth/login";
import { AuthService } from "../../services/auth";
import { useToast } from "../ui/toast/context/Toast/useToast";

interface IFormLogin {
  loadFormRegistry: (value: boolean) => void;
}
const FormLogin: React.FC<IFormLogin> = ({ loadFormRegistry }) => {
  const {toast} = useToast();
  const navigate = useNavigate();
  const { credentials, handlerChange } = useLogin();
  const authService = AuthService();

  const handleLogin = async () => {
    const { email, password } = credentials;
    if (!email || !password) {
      return;
    }

    const response = await authService.login(email, password);
    if (!response) {
      toast({
        message: "Falha ao logar",
        show: true,
        type: "error",
        duration: 3000,
        position: "top-right",
      });
      return;
    }

    toast({
      message: "Usuario logado com sucesso",
      show: true,
      type: "success",
      duration: 3000,
      position: "top-right",
    });
    return navigate("/");
  };

  const openFormRegistry = () => {
    loadFormRegistry(true);
  };
  return (
    <div className="flex flex-col gap-5 h-full w-full justify-center items-center bg-primary ">
      <img
        src={logo}
        alt="Logo"
        className="h-60 w-60 cursor-pointer "
        onClick={() => navigate("/")}
      />
      <div className="w-2/4 h-auto flex flex-col gap-5 justify-center items-center">
        <Input
          name="email"
          type="email"
          placeholder="E-mail"
          rounded="full"
          value={credentials.email}
          onChange={handlerChange}
        />
        <div className="w-full flex flex-col gap-1">
          <Input
            name="password"
            rounded="full"
            type="password"
            value={credentials.password}
            placeholder="Senha"
            onChange={handlerChange}
          />
          <span className=" self-end text-white font-semibold underline cursor-pointer">
            Forgot your password ?
          </span>
        </div>
        <div className="w-full flex flex-col gap-3">
          <button
            className="w-full h-12 rounded-2xl bg-dark-blue text-white font-medium self-center active:opacity-70"
            onClick={handleLogin}
          >
            Entrar
          </button>
          <span
            className="self-center text-white cursor-pointer"
            onClick={openFormRegistry}
          >
            Not a member? Creat account{" "}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FormLogin;
