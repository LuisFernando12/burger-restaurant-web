import { emailValidate } from "./email.validate";
import passwordValidate from "./password.validate";
import cpfValidate from "./cpf.validate";

const Validete = {
    email: (value: string)=> emailValidate(value),
    password: (value: string)=> passwordValidate(value),
    cpf: (value: string)=> cpfValidate(value),
    // name: (value: string)=> "^[a-zA-Z ]+$",
    // phone: (value: string)=> "^[0-9]{9,14}$",
    // date: (value: string)=> "^[0-9]{2}/[0-9]{2}/[0-9]{4}$",
    // text: (value: string)=> "^[a-zA-Z]+$",
    // url: (value: string)=> "^(http|https):\\/\\/[a-zA-Z0-9]+([\\-\\.]{1}[a-zA-Z0-9]+)*\\.[a-zA-Z]{2,5}(:[0-9]{1,5})?(\\/.*)?$",
    // cnpj: (value: string)=> "^[0-9]{2}.[0-9]{3}.[0-9]{3}/[0-9]{4}-[0-9]{2}$",
    // cep: (value: string)=> "^[0-9]{5}-[0-9]{3}$",
    // number: (value: string)=> "^[0-9]+$",
  }

  export default Validete;