import React from 'react';
import { MdRemoveCircle, MdShoppingCart } from 'react-icons/md';
import burgers from '../../assets/burgers.png'
import { useNavigate } from 'react-router-dom';

interface IShopCart {
    show: boolean,
}

const ShopCart = (props: IShopCart) => {
    const navigate = useNavigate();
  return(
    <div
     className={`
            ${props.show? 'flex': 'hidden'}
            w-1/5 h-screen shadow-md fixed z-[100] bg-white  flex-col gap-y-8 self-end phone:hidden
    `}
    id='box-shop-cart'
    >
        <div className='flex flex-row pl-7 mt-8 gap-2 items-center'>
            <MdShoppingCart size={30}/>
            <strong className='text-2xl'>
             Carrinho de Compras
            </strong>
        </div>
        <div className='w-[95%] self-center flex flex-col gap-4'>
            <div className='w-[100%] h-28 rounded-lg bg-red-900 flex flex-row p-3'>
                <img src={burgers} alt='' className='w-[25%]' />
                <div className='flex flex-col w-[65%] justify-center items-center gap-y-5'>
                    <h2 className='text-white font-medium'>Hamburguer de Carne</h2>
                    <p className=' self-start ml-7 text-white'>R$ 25,00</p>
                </div>
                <MdRemoveCircle className='self-center' size={30} color='#fff'/>
            </div>
            <div className='w-[100%] h-28 rounded-lg bg-red-900 flex flex-row p-3'>
                <img src={burgers} alt='' className='w-[25%]' />
                <div className='flex flex-col w-[65%] justify-center items-center gap-y-5'>
                    <h2 className='text-white font-medium'>Hamburguer de Carne</h2>
                    <p className=' self-start ml-7 text-white'>R$ 25,00</p>
                </div>
                <MdRemoveCircle className='self-center' size={30} color='#fff'/>
            </div>
            <div className='w-[100%] h-28 rounded-lg bg-red-900 flex flex-row p-3'>
                <img src={burgers} alt='' className='w-[25%]' />
                <div className='flex flex-col w-[65%] justify-center items-center gap-y-5'>
                    <h2 className='text-white font-medium'>Hamburguer de Carne</h2>
                    <p className=' self-start ml-7 text-white'>R$ 25,00</p>
                </div>
                <MdRemoveCircle className='self-center' size={30} color='#fff'/>
            </div>
        </div>
        <div className='w-[95%] self-center flex flex-col gap-3'>
            <strong className='self-end mr-3'>
                Total: {Intl.NumberFormat("pt-br", {style:"currency", currency: "BRL"}).format(75)}
            </strong>
            <button onClick={()=> navigate('/checkout')} className='w-ful py-3 rounded-2xl text-black font-extrabold active:opacity-75' style={{backgroundColor: "#FBC105"}}>Finalizar Compra</button>
        </div>

    </div>
  );
}

export default ShopCart;