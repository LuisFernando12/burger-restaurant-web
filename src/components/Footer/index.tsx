import React from "react";
import { MdEmail, MdLocalPhone } from "react-icons/md";

const Footer: React.FC = () => {
  return (
    <footer className="w-full min-w-max h-20 bg-red-700 flex flex-row justify-between">
      <div className="flex flex-col gap-2 justify-center pl-5 phone:pl-2">
        <div className="flex gap-2">
          <MdLocalPhone color="#FFFF" size={20} className="mt-1" />
          <strong className="text-white phone:text-sm">0000 - 0000</strong>
        </div>
        <div className="flex gap-2">
          <MdEmail color="#FFFF" size={20} className="mt-1" />
          <strong className="text-white phone:text-sm">mouseburger@gmail.com</strong>
        </div>
      </div>
      <div className="flex flex-col justify-center pr-4 phone:pr-1">
        <span className="text-white text-md phone:text-sm">2024 - Mouse Burger</span>
        <span className="text-white text-md phone:text-sm">Todos os direitos reservados</span>
      </div>
    </footer>
  );
};

export default Footer;
