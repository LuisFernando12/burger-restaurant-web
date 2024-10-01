import React from 'react';
import { IconBaseProps } from 'react-icons';

interface IHorizontalCard {
    name: string;
    image?: string;
    bgColor?: string;
    borderColor?: string;
    shadow?: boolean;
    Icon?: React.ComponentType<IconBaseProps>;
    iconSize?: number;
    iconColor?: string;
    onPressCard?: ()=>void;
}
const HorizontalCard: React.FC<IHorizontalCard> = (props:IHorizontalCard) =>{
    const { Icon } = props;
    return (
        <div onClick={props?.onPressCard} className={
        `phone:w-2/4 p-1 rounded-lg
         ${props.borderColor? 'border ' + props.borderColor: null}
        ${props.bgColor ||'bg-slate-400'} ${props.shadow && 'shadow' }
        flex flex-row items-center gap-3 cursor-pointer
        active:shadow-none active:opacity-60 `}>

          {props?.image && <img src={props.image} alt="" className='w-14 h-14' />}
          {Icon && <Icon size={props.iconSize || 30} color={props.iconColor} />}
          
          <div className='w-full overflow-hidden text-center'>
            <strong className="phone:text-md text-lg"> {props.name}</strong>
          </div>

        </div>
      );
}
export default HorizontalCard;