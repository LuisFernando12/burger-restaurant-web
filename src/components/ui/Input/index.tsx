import React from "react";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import If from "../../../utils/if";
import { IInput, IOutlined, IUnderlined } from "./interface/input.inteface";
import Validete from "./validate";
import Mask from "./mask";

enum Rounded {
  rounded = "rounded",
  sm = "rounded-sm",
  md = "rounded-md",
  lg = "rounded-lg",
  xl = "rounded-xl",
  "2xl" = "rounded-2xl",
  "3xl" = "rounded-3xl",
  full = "rounded-full",
}




const Input: React.FC<IInput & (IOutlined | IUnderlined)> = ({
  name,
  type = "text",
  placeholder,
  onChange,
  value,
  rounded,
  outlined,
  underlined,
  validate,
  disabled,
  maxLength,
  mask,
  iconColor,
}) => {

  const [passwordIsVisible, setPasswordIsVisible] =
    React.useState<boolean>(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const showPassword = () => {
    if (!passwordIsVisible) {
      inputRef.current?.setAttribute("type", "text");
    } else {
      inputRef.current?.setAttribute("type", "password");
    }
    setPasswordIsVisible(!passwordIsVisible);
    return;
  };
  const onValidate = (event: React.ChangeEvent<HTMLInputElement>) => {
    const verifyStyles = (): void => {
      inputRef.current?.classList.contains("bg-red-400") && inputRef.current?.classList.contains("text-white")?
      inputRef.current?.classList.remove("bg-red-400", "text-white"):
      inputRef.current?.classList.remove("border-red-500");
    }
    const value = event.target.value;
    if(value.length === 0){
      verifyStyles();
      return;
    }
    const validateFn = Validete[validate!];
    
    if (!validateFn) {
      throw new Error(`Validate ${validate} not found`);
    }  

    if (!validateFn(value)) {
      if(!outlined && !underlined) {
        inputRef.current?.classList.add("bg-red-400", "text-white");
      }
      inputRef.current?.classList.add("border-red-500");
      return;
    }
    verifyStyles();
    return;
  }

  const onMask = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const maskFn = Mask[mask!];
    if (!maskFn) {
      throw new Error(`Mask ${mask} not found`);
    }
    if(inputRef.current === null) return;
    inputRef.current.value = maskFn(value);
  }

  const outlinedClasses = outlined ? 'border  border-gray-200 bg-transparent': '';
  const underlinedClasses = underlined ? 'border-b border-gray-200 bg-transparent': '';

  return (
    <div className="w-full relative flex flex-row items-center ">
      <input
        ref={inputRef}
        className={`w-full h-12 p-4 outline-none
            ${rounded && Rounded[rounded]}
            ${outlinedClasses}
            ${underlinedClasses}
          `}
        name={name}
        type={type}
        placeholder={placeholder}
        onChange={(event:React.ChangeEvent<HTMLInputElement>)=>{onChange && onChange(event); validate && onValidate(event); mask && onMask(event)}}
        value={value}
        disabled={disabled}
        maxLength={maxLength}
      />
      <If condition={type === "password"}>
        <div className="absolute right-2">
          <If condition={passwordIsVisible}>
            <MdVisibility size={28} color={iconColor} onClick={showPassword} />
          </If>
          <If condition={!passwordIsVisible}>
            <MdVisibilityOff size={28} color={iconColor} onClick={showPassword} />
          </If>
        </div>
      </If>
    </div>
  );
};

export default Input;
