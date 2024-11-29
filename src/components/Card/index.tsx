import React from 'react';

interface ICard {
    name: string;
    image: string;
    horizontal?: boolean;
    price?: number;
    onPressCard?: ()=>void;
}

const Card: React.FC<ICard> = (props: ICard) => {
    return (
        <div onClick={props?.onPressCard} className={`phone:w-44 w-52 min-h-60 max-h-96 h-auto rounded-lg shadow-xl
         bg-white flex ${props.horizontal? 'flex-row': 'flex-col'} items-center px-4 py-6 gap-3
          cursor-pointer active:shadow-none active:opacity-60`}>
          <img src={props.image} alt="" className='phone:w-[98%]' />
          <div className='w-full overflow-hidden text-center h-14'>
            <strong className="phone:text-md text-lg"> {props.name}</strong>
          </div>
          {props.price && <span>{Intl.NumberFormat("pt-br", {style: 'currency', currency: 'BRL'}).format(props.price)}</span>}
          {/* <div className="w-full h-10 bg-slate-400"></div> */}
        </div>
      );
}

export default Card;