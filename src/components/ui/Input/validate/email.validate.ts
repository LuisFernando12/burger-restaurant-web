
const regexEmailValidate: RegExp = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
export const emailValidate= (value: string): boolean => {
    const regex = new RegExp(regexEmailValidate);
    if (!regex.test(value)) {
      return false;
    }
    return true;
}