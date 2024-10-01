import React from "react";
import CategoryCard from "../../components/CategoryCard";
import dessertImg from "../../assets/dessert.png";
import Card from "../../components/Card";
import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
const Desserts: React.FC = () => {
  return (
    <div className="flex flex-col gap-10">
      <NavBar />
      <div className="mt-12">
        <CategoryCard />
      </div>
      <h1 className="text-3xl font-bold ml-28">Sobremesas</h1>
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
         self-center"
      >
        {Array.from({ length: 20 }).map(() => (
          <Card
            name="Mouse de Nutella com Morango"
            image={dessertImg}
            price={6}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Desserts;
