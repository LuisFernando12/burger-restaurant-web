/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import If from "../../utils/if";
import { useRegister } from "../../composeble/User/register";
import Input from "../ui/Input";

interface IFormRegister {
  loadFormLogin: (value: boolean) => void;
}

const FormRegister: React.FC<IFormRegister> = ({ loadFormLogin }) => {

  const [confirmPasswordIsEqualPassword, setConfirmPasswordIsEqualPassword] =
  React.useState<boolean>(false);
  
  const register = useRegister() 

  const confirmPassword = () => {
    if(register.user.password === register.user.confirmPassword){
      setConfirmPasswordIsEqualPassword(true)
    }else{
      setConfirmPasswordIsEqualPassword(false)
    }
  }
  const createUser = () => {
    loadFormLogin(true);
  };

  React.useEffect(() => {
    confirmPassword()
  }, [register.user.password, register.user.confirmPassword])
  return (
    <div className="flex flex-col gap-5 h-full w-full justify-center items-center bg-primary">
      <div className="w-2/4 h-auto flex flex-col gap-5 justify-center items-center">
        <div className="w-full flex flex-col gap-2">
          <span className="self-start text-white pl-4 font-bold text-lg">
            Nome
          </span>
          <Input
            rounded="full"
            type="text"
            placeholder="Nome"
            name="name"
            value={register.user.name}
            onChange={register.handlerChange}

          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <span className="self-start text-white pl-4 font-bold text-lg">
            CPF
          </span>
          <Input
            rounded="full"
            type="text"
            placeholder="CPF"
            name="documentNumber"
            value={register.user.documentNumber}
            onChange={register.handlerChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <span className="self-start text-white pl-4 font-bold text-lg">
            Email
          </span>
          <Input
            rounded="full"
            type="text"
            validate="email"
            placeholder="Email"
            name="email"
            value={register.user.email}
            onChange={register.handlerChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <span className="self-start text-white pl-4 font-bold text-lg">
            Senha
          </span>
            <Input
              rounded="full"
              type="password"
              placeholder="Senha"
              name="password"
              value={register.user.password}
              onChange={register.handlerChange}
            />
        </div>
        <div className="w-full flex flex-col gap-2">
          <span className="self-start text-white pl-4 font-bold text-lg">
            Confirme sua Senha
          </span>
            <Input
              rounded="full"
              type= "password"
              placeholder="Confirme sua Senha"
              name="confirmPassword" 
              value={register.user.confirmPassword}
              onChange={register.handlerChange} 
            />
        </div>
        <div className="flex flex-row gap-2 self-start pl-2">
          <input type="checkbox" />
          <span>
            I confirm that I have read and agree to the{" "}
            <span className="underline">
              {" "}
              terms of use
            </span>
          </span>
        </div>
        <div className="w-full px-14">
          <button
            className="w-full h-12 rounded-2xl bg-dark-blue text-white font-medium self-center active:opacity-70"
            onClick={createUser}
            disabled={confirmPasswordIsEqualPassword}
          >
            Cadastrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormRegister;
