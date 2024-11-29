import api from "../../api";
import IUserCreate from "../../interface/user.create.interface";

export const UserService = () => {
    const createUser = async (user: IUserCreate) => {        
      try {
        const { data :response } = await api.post("/user", user);
        return response;
      } catch (error) {
        throw new Error(`Erro ao criar usuário ${error}`);
      }
    };

    return {
      createUser: createUser,
    };
}

