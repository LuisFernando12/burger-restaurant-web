import React from 'react';
import NavBar from '../../components/NavBar';
import { MdArrowBack, MdAttachMoney, MdCreditCard, MdPix,  } from 'react-icons/md';
import HorizontalCard from '../../components/HorizontalCard';
import If from '../../utils/if';
import Pix from '../../components/Pix';
import FormCard from '../../components/FormCard';

const Checkout : React.FC = () => {
    const [isPix, setIsPix] = React.useState<boolean>(false);
    const [isCard, setIsCard] = React.useState<boolean>(false);

    const handleCreditCard = () => {
        setIsCard(true);
        setIsPix(false);
    }

    const handlePix = () => {
        setIsPix(true);
        setIsCard(false);
    }

  return(
    <div className='w-full h-screen flex flex-col'>
        <NavBar hiddenMenus />
        <div className=' mt-20 w-9/12 min-h-5/6 self-center flex flex-col justify-center items-center gap-6 rounded-xl shadow border border-gray py-4'>
            <div className=' w-48 h-48 bg-secondary rounded-full flex  items-center justify-center'>
                <MdAttachMoney size={100} />
            </div>
            <h1 className='font-medium text-start text-md'>Escolha uma forma de pagamento:</h1>
            <div className='flex flex-col gap-2 w-3/6'>
                <If condition={isCard || isPix}>
                    <HorizontalCard
                    Icon={MdArrowBack}
                    iconSize={50}
                    name='Selecionar outra forma de pagamento'
                    bgColor='bg-gray-50'
                    borderColor='border-gray-100'
                    shadow
                    onPressCard={() => {setIsPix(false); setIsCard(false)}}
                    />
                </If>
                <If condition={!isCard}>
                    <HorizontalCard
                    Icon={MdPix}
                    iconSize={50}
                    name='Pix'
                    bgColor='bg-gray-50'
                    borderColor='border-gray-100'
                    shadow
                    onPressCard={handlePix}
                    />
                </If>
                <If condition={!isPix}>
                    <HorizontalCard
                    Icon={MdCreditCard}
                    iconSize={50}
                    name='Cartão de Crédito/Débito'
                    bgColor='bg-gray-50'
                    borderColor='border-gray-100'
                    shadow
                    onPressCard={handleCreditCard}
                    />
                </If>
                
                <If condition={isPix && !isCard} children={<Pix/>}/>
                <If condition={isCard && !isPix} children={<FormCard/>} />
                
             </div>
        </div>
    </div>
  );
}

export default Checkout ;