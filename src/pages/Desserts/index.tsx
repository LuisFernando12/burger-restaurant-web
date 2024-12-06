import React from "react";
import CategoryCard from "../../components/CategoryCard";
import dessertImg from "../../assets/dessert.png";
import Card from "../../components/Card";
import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
import { ProductService } from "../../services/product";
const Desserts: React.FC = () => {
  const [desserts, setDesserts] = React.useState<[]>();
  const productService = ProductService()
  const findDesserts = async () => {
    try {
      const dessertsResult = await productService.findProductByCategory("DESSERT");
      setDesserts(dessertsResult);
    } catch (error) {
      console.log(error);
    }
  }
  React.useEffect(() => {  
    findDesserts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="flex flex-col gap-10">
      <NavBar />
      <div className="mt-12">
        <CategoryCard />
      </div>
      <div className="self-center w-[78%]">
        <h1 className="text-3xl font-bold self-center">Sobremesas</h1>
      </div>
      <div
        className="
         grid
         phone:grid-cols-2
         phone:gap-6
         phone:mb-12
         tablet:grid-cols-3
         notebook:grid-cols-5 
         desktop:grid-cols-6 
         gap-12 
         self-center
         min-h-48"
      >
        {desserts?.map((dessert: any) => (
          <Card
            key={dessert.id}
            name={dessert.name}
            image={dessertImg}
            price={dessert.price}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Desserts;
