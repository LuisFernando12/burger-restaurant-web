import { InputType } from "../types/input.type";
import { MaskType } from "../types/mask.type";
import { RoundedType } from "../types/rounded.type";
import { ValidateType } from "../types/validate.type";

export interface IOutlined {
  outlined?: boolean;
  underlined?: never;
}

 export interface IUnderlined {
  underlined?: boolean;
  outlined?: never;
}
export interface IInput {
  name: string;
  type?: InputType;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void ;
  value?: string;
  rounded?: RoundedType;
  outlined?: boolean;
  underlined?: boolean;
  validate?: ValidateType;
  disabled?: boolean;
  maxLength?: number
  mask?: MaskType,
  iconColor?: string
}