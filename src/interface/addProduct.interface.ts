export interface IAddProduct{
    id: number;
    name: string;
    price: number;
    image: string;
    close: (value: boolean) => void
}