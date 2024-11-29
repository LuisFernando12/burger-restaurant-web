import { useFormRegister } from "./formRegister.model";
import FormRegisterView from "./view";

interface IFormRegister {
  loadFormLogin: (value: boolean) => void;
}

const FormRegister: React.FC<IFormRegister> = ({ loadFormLogin }) => {
  const formRegister = useFormRegister({ loadFormLogin });
  return (
    <FormRegisterView {...formRegister} />
  );
};

export default FormRegister;
