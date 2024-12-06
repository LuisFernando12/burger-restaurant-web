import React from 'react';
import NavBar from '../../components/NavBar';
import CategoryCard from '../../components/CategoryCard';
import Footer from '../../components/Footer';
import Card from '../../components/Card';
import drinkImg from '../../assets/drinks.png'
import { ProductService } from '../../services/product';

const Drinks: React.FC = () => {
    const [drinks, setDrinks] = React.useState<[]>();
    const productService = ProductService();
    const findDrinks = async () => {
      try {
        const drinksResult = await productService.findProductByCategory("DRINK");
        setDrinks(drinksResult);
      } catch (error) {
        console.log(error);
      }
    }
    React.useEffect(() => {  
      findDrinks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="flex flex-col min-h-screen h-auto gap-10 w-full">
          <NavBar />
          <div className="mt-12">
            <CategoryCard />
          </div>
          <h1 className="text-3xl font-bold ml-28">Bebidas</h1>
          <div
            className="
             grid
             phone:grid-cols-2
             phone:gap-6
             tablet:grid-cols-3
             notebook:grid-cols-5 
             desktop:grid-cols-6 
             gap-12 
             self-center
             min-h-48"
          >
            {drinks?.map((drink:any) => (
              <Card
                key={drink.id}
                name={drink.name}
                image={drinkImg}
                price={drink.price}
              />
            ))}
          </div>
          <Footer />
        </div>
      );
}

export default Drinks;