import React from "react"
import IUserCreate from "../../interface/user.create.interface"

export const useRegister = () => {
    const [user, setUser] = React.useState<IUserCreate>({
        name: "",
        documentNumber: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const handlerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUser({
            ...user,
            [event.target.name]: event.target.value
        })
    }
    return{
        handlerChange,
        user,
    }
}

