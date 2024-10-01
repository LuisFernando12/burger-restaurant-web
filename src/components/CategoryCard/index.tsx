import Card from "../Card";
import burger from "../../assets/burgers.png";
import drinks from "../../assets/drinks.png";
import dessert from "../../assets/dessert.png";
import { useNavigate } from "react-router-dom";
import HorizontalCard from "../HorizontalCard";

const CategoryCard = () => {
  const navigate  = useNavigate();
 
  return (
    <>
    <div className=" w-full h-96 flex flex-row justify-center phone:hidden items-center gap-16">
        <Card name="Hambúrgueres" image={burger} onPressCard={()=> navigate("/burgers")}/>
        <Card name="Bebidas" image={drinks} onPressCard={()=> navigate("/drinks")} />
        <Card name="Sobremesas" image={dessert} onPressCard={() => navigate("/desserts")} />
    </div>
    <div className=" w-full phone:flex h-auto flex-col hidden mt-8 pl-6 gap-6">
        <HorizontalCard name="Hambúrgueres" image={burger} onPressCard={()=> navigate("/burgers")}/>
        <HorizontalCard name="Bebidas" image={drinks} onPressCard={()=> navigate("/drinks")} />
        <HorizontalCard name="Sobremesas" image={dessert} onPressCard={() => navigate("/desserts")} />
    </div>
    </>
  );
}

export default CategoryCard;