import React from "react";
import { UserService } from "../../services/user";
import { useRegister } from "../../hooks/User/register";
import { useToast } from "../ui/toast/context/Toast/useToast";


interface IUseFormRegister {
  loadFormLogin: (value: boolean) => void;
}

export const useFormRegister = ({ loadFormLogin }: IUseFormRegister) => {
    const {toast} = useToast()
    const [confirmPasswordIsEqualPassword, setConfirmPasswordIsEqualPassword] =
    React.useState<boolean>(false);
  
    const [cpf, setCPF] = React.useState<string>("");
    
    const register = useRegister(); 
  
    const confirmPassword = React.useCallback( () => {
      console.log(register.user.password === register.user.confirmPassword);
      
      if(register.user.password === register.user.confirmPassword){
        setConfirmPasswordIsEqualPassword(true)
      }else{
        setConfirmPasswordIsEqualPassword(false)
      }
    }, [register.user.password, register.user.confirmPassword]);

    const createUser = async() => {
      console.log(register.user);
      const { createUser } = UserService()
      delete register.user.confirmPassword;
      const responseCreateUser = await createUser(register.user);
      if(!responseCreateUser){
        toast({
          show: true,
          message: "Erro ao criar usuário",
          type: "error",
          position: "top-right",
          duration: 3000,
        });
        return;
      }
      loadFormLogin(true);
      return;
    };
  
    React.useEffect(() => {
      confirmPassword()
    }, [register.user.password, register.user.confirmPassword, confirmPassword]);

    return{

        confirmPasswordIsEqualPassword,
        register,
        createUser,
        loadFormLogin,
        confirmPassword,
        toast,
        cpf,
        setCPF,
    }
}