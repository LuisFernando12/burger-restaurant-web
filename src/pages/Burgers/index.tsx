import React from "react";
import NavBar from "../../components/NavBar";
import CategoryCard from "../../components/CategoryCard";
import Footer from "../../components/Footer";
import burgerImg from "../../assets/burgers.png";
import Card from "../../components/Card";
import { getAllBurgers } from "../../services/burgers";
import AddProduct from "../../components/AddProduct/indext";
import { IAddProduct } from "../../interface/addProduct.interface";

const Burgers: React.FC = () => {
  const [burgers, setBurgers] = React.useState<[any]>();
  const [addBurger, setAddBurger] = React.useState<Omit<IAddProduct, 'close'> | null>();
  const burgerRef = React.useRef<any>(null);
  const findBurgers = async () => {
    const burgersResult = await getAllBurgers();
    setBurgers(burgersResult);
  };
  React.useEffect(() => {
    findBurgers();
  }, []);
  return (
    <div className="flex flex-col h-auto gap-10" ref={burgerRef}>
      <NavBar />
      <div className="mt-12">
        <CategoryCard />
      </div>
      <h1 className="text-3xl font-bold ml-28">Hamburgeres</h1>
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
        {burgers?.map((burger) => (
          <Card
            key={burger.id}
            name={burger.name}
            image={burgerImg}
            price={burger.price}
            onPressCard={() =>
              setAddBurger({
                id: burger.id,
                name: burger.name,
                price: burger.price,
                image: burgerImg,
              })
            }
          />
        ))}
      </div>
      {addBurger && (
        <AddProduct
          id={addBurger.id}
          name={addBurger.name}
          price={addBurger?.price}
          image={addBurger?.image}
          close={() => {
            setAddBurger(null);
          }}
        />
      )}

      <Footer />
    </div>
  );
};

export default Burgers;
