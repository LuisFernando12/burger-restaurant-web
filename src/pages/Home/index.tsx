import NavBar from "../../components/NavBar";
import homeBackground from "../../assets/background-image.png";
import CategoryCard from "../../components/CategoryCard";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <div className="h-auto min-h-screen w-full flex flex-col ">
      <NavBar />
      <div
        className=" w-full flex justify-center  items-center bg-cover bg-no-repeat bg-center"
        style={{
           backgroundImage: `url(${homeBackground}`,
           height:'75vh', 
       }}
      >
        <div className=" pt-16 text-white flex flex-col gap-1 lg:ml-96">
          <h1 className=" text-4xl font-bold shadow-lg">
            Uma explosão de sabor
          </h1>
          <span className=" text-2xl font-bold">em cada mordida</span>
          <p className=" text-1xl font-medium w-96 mt-3">
            Ingredientes frescos e selecionados, para um sabor incomparável.
            Monte o seu hambúrguer do jeitinho que você gosta.
          </p>
        </div>
      </div>
        <CategoryCard/>
      <div className="flex flex-col gap-6 phone:pl-5 phone:gap-3 pl-36  justify-center w-full h-[50vh] rounded-tr-full"
      style={{
        backgroundColor: "#741729",
      }}
      >
        <h1 className="text-slate-50 text-4xl phone:text-3xl phone:pt-3 font-semibold">Sobre Nós</h1>
        <p className=" text-slate-50  font-normal text-lg phone:text-sm w-2/4">
          A Mouse Burger revolucionou o mundo dos hambúrgueres nos últimos 100
          anos. Com ingredientes selecionados, criatividade na cozinha e um
          cuidado especial em cada detalhe, a marca oferece uma experiência
          gastronômica única. Ao longo de sua história, a Mouse Burger se tornou
          referência em sabor e inovação, encantando paladares e estabelecendo
          um novo padrão para os amantes de hambúrguer.
        </p>

        <strong className="text-slate-50 phone:text-sm text-lg">Venha descobrir por que a Mouse Burger é a escolha certa para quem busca um hambúrguer de verdade!</strong>
      </div>
      <Footer/>
    </div>
  );
}
