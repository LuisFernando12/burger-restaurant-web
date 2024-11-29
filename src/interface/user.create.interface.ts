export default interface IUserCreate {
    name: string;
    documentNumber: string;
    email: string;
    password: string;
    confirmPassword?: string;
}