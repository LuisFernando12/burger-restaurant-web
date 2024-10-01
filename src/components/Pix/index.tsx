import React from "react";
import { MdCopyAll, MdQrCode } from "react-icons/md";

// import { Container } from './styles';

const Pix: React.FC = () => {
  return (
    <div className="flex flex-col gap-1">
      <h2>tempo para expirar 00:05:00</h2>
      <MdQrCode size={200} className=" self-center" />
      <div className=" w-full h-28 flex flex-row bg-gray-200 rounded-md">
        <div className="w-11/12 h-auto overflow-hidden break-all  p-4">
          <span className="phone:text-md text-lg">
            br.gov.pix@qrcode?txid=123e4567-e89b-12d3-a456-426655440000&merchant_name=Sua+Loja&amount=10.00&cpf=12345678900&currency=BRL
          </span>
        </div>
        <button className="active:opacity-60">
          <MdCopyAll size={50} />
        </button>
      </div>
    </div>
  );
};

export default Pix;
