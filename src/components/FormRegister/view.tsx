import React from 'react';
import { useFormRegister } from './formRegister.model';
import Input from '../ui/Input';


const FormRegisterView: React.FC<ReturnType<typeof useFormRegister>> = ({
    register,
    confirmPasswordIsEqualPassword,
    createUser,
}) => {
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
                value={register.user.name || ""}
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
                mask="cpf"
                name="documentNumber"
                value={register.user.documentNumber || ""}
                onChange={register.handlerChange}
                maxLength={14}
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
                value={register.user.email || ""}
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
                    value={register.user.password || ""}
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
                  value={register.user.confirmPassword || ""}
                  onChange={register.handlerChange} 
                />
            </div>
            <div className="w-full px-14">
              <button
                className="w-full h-12 rounded-2xl bg-dark-blue text-white font-medium self-center active:opacity-70 pointer"
                onClick={createUser}
                disabled={!confirmPasswordIsEqualPassword}
              >
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      );
}

export default FormRegisterView;