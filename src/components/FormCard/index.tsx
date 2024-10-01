import React from 'react';


const FormCard: React.FC = () => {
  return(
    <div className='mt-8 px-4'>
      <form action="" className='flex flex-col gap-4'>
        <div className='flex flex-col gap-2'>
          <label htmlFor="cardNumber" className='ml-1'>Numero do Cartão</label>
          <input className=" border-2 border-gray-200 border-solid h-9 rounded-lg" type="text" id='cardNumber'/>
        </div>
        <div className='flex justify-between'>
          <div className='flex flex-col gap-2'>
            <label htmlFor="valid" className='ml-1'>Validade</label>
            <input className=" border-2 border-gray-200 border-solid h-9 rounded-lg" id='valid' type="text" />
          </div>
          <div className='flex flex-col gap-2'>
            <label htmlFor="cvc" className='ml-1'>CVC</label>
            <input className=" border-2 border-gray-200 border-solid h-9 rounded-lg" type="text" id='cvc' />
          </div>
        </div>
        <div className='gap-2 flex flex-col'>
          <label htmlFor="nameInCard" className='ml-1'>Nome no cartão</label>
          <input className=" border-2 border-gray-200 border-solid h-9 rounded-lg" id='nameInCard' type="text" />
        </div>
        <button type="submit" className='w-2/5 h-12 rounded-2xl bg-secondary text-black font-medium self-center active:opacity-70 hover:bg-yellow-500 '>Confirmar Pagamento</button>
      </form>
    </div>
  );
}

export default FormCard;