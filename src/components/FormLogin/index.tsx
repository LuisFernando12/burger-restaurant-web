import React from 'react';

import logo from '../../assets/logo-mouse-burger.png'
import { useNavigate } from 'react-router-dom';
interface IFormLogin {
  loadFormRegistry: (value: boolean)=> void;
}
const FormLogin: React.FC<IFormLogin> = ({loadFormRegistry}) => {
  const navigate = useNavigate();
  const openFormRegistry = () => {
    loadFormRegistry(true);
  }
  return(
    <div className='flex flex-col gap-5 h-full w-full justify-center items-center bg-primary  '>           
        <img src={logo} alt='Logo' className='h-60 w-60 cursor-pointer ' onClick={()=> navigate('/')} />
        <div className='w-2/4 h-auto flex flex-col gap-5 justify-center items-center'>
            <input className='h-12 rounded-full w-full p-2' type='text' placeholder='E-mail'/>
            <div className='w-full flex flex-col gap-1'>
                <input className='h-12 rounded-full w-full p-2' type='password' placeholder='Senha'/>
                <span className=' self-end text-white font-semibold underline cursor-pointer'>Forgot your password ?</span>
            </div>
            <div className='w-full flex flex-col gap-3'>
                <button className='w-full h-12 rounded-2xl bg-dark-blue text-white font-medium self-center active:opacity-70'>Entrar</button>
                <span className='self-center text-white cursor-pointer' onClick={openFormRegistry}>Not a member? Creat account </span>
            </div>
        </div>
    </div>
  );
}

export default FormLogin;