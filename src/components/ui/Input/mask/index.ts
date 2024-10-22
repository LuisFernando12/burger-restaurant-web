import cep from "./cep.mask";
import cpf from "./cpf.mask";
import phone from "./phone.mask";

const Mask = {
    cep: (value: string) => cep(value),
    phone: (value: string) => phone(value),
    cpf: (value: string) => cpf(value),
    // CNPJ: (value: string) => CNPJ(value),
    // DATE: (value: string) => DATE(value),
    // NUMBER: (value: string) => NUMBER(value),
    // TEXT: (value: string) => TEXT(value),
}
export default Mask;