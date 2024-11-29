import React from "react";

export const useLogin = () => {

    const [credentials, setCredentials] = React.useState({
        email: "",
        password: ""
    });

    const handlerChange = (event: React.ChangeEvent<HTMLInputElement>) =>{
        setCredentials({...credentials, [event.target.name]: event.target.value});
        return;
    }

    return {
        credentials,
        handlerChange
    }

}