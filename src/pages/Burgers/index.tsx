import React from "react";
import NavBar from "../../components/NavBar";
import CategoryCard from "../../components/CategoryCard";
import Footer from "../../components/Footer";
import burgerImg from "../../assets/burgers.png";
import Card from "../../components/Card";
const Burgers: React.FC = () => {
  return (
    <div className="flex flex-col h-auto gap-10 w-full">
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
         tablet:grid-cols-3
         notebook:grid-cols-5 
         desktop:grid-cols-6 
         gap-12 
         self-center"
      >
        {Array.from({ length: 20 }).map(() => (
          <Card
            name="Mouse de Nutella com Morango"
            image={burgerImg}
            price={6}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Burgers;
