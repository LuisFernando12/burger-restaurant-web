const passwordValidate = (value: string): boolean => {
    const regex = new RegExp(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])$/);
    if (!regex.test(value)) {
      return false;
    }
    if (value.length < 8) {
      return false;
    }
    return true;
}
export default passwordValidate;