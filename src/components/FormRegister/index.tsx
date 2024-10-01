import React from "react";

interface IFormRegister {
  loadFormLogin: (value: boolean)=>void;
}

const FormRegister: React.FC<IFormRegister> = ({loadFormLogin}) => {
  const createUser = () => {
    loadFormLogin(true);
  };
  return (
    <div className="flex flex-col gap-5 h-full w-full justify-center items-center bg-primary">
      <div
        className="w-2/4 h-auto flex flex-col gap-5 justify-center items-center"
      >
        <div className="w-full flex flex-col gap-2">
            <span className="self-start text-white pl-4 font-bold text-lg">Nome</span>
            <input
            className="h-12 rounded-full w-full p-2 outline-red-400"
            type="text"
            placeholder="Nome"
            />
        </div>
        <div className="w-full flex flex-col gap-2">
            <span className="self-start text-white pl-4 font-bold text-lg">CPF</span>
            <input
            className="h-12 rounded-full w-full p-2 outline-red-400"
            type="text"
            placeholder="CPF"
            />
        </div>
        <div className="w-full flex flex-col gap-2">
            <span className="self-start text-white pl-4 font-bold text-lg">Email</span>
            <input
            className="h-12 rounded-full w-full p-2 outline-red-400"
            type="text"
            placeholder="Email"
            />
        </div>
        <div className="w-full flex flex-col gap-2">
            <span className="self-start text-white pl-4 font-bold text-lg">Senha</span>
            <input
            className="h-12 rounded-full w-full p-2 outline-red-400"
            type="password"
            placeholder="Senha"
            />
        </div>
        <div className="w-full flex flex-col gap-2">
            <span className="self-start text-white pl-4 font-bold text-lg">Confirme sua Senha </span>
            <input
            className="h-12 rounded-full w-full p-2 outline-red-400"
            type="password"
            placeholder="Confirme sua Senha"
            />
        </div>
        <div className="flex flex-row gap-2 self-start pl-2">
          <input type="checkbox"/>
          <span>
            I confirm that I have read and agree to the{" "}
            <a href="/login" className="underline">
              {" "}
              terms of use
            </a>
          </span>
        </div>
        <div className="w-full px-14">
          <button className="w-full h-12 rounded-2xl bg-dark-blue text-white font-medium self-center active:opacity-70" onClick={createUser}>
            Cadastrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormRegister;
