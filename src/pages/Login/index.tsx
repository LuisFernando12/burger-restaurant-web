import React from "react";
import backgroundAuht from "../../assets/background-auth.png";
import FormLogin from "../../components/FormLogin";
import If from "../../utils/if";
import logo from '../../assets/logo-mouse-burger.png'

import FormRegister from "../../components/FormRegister";
import { useNavigate } from "react-router-dom";
const Login: React.FC = () => {
  const [isLogin, setIsLogin] = React.useState(true);
  const [isTranslate, setIsTranslate] = React.useState(true);
  const navigate = useNavigate()
  const handleTranslate = () => {
    setTimeout(() =>{
      setIsLogin(!isLogin)
    }, 300)
    setIsTranslate(!isTranslate);
  };
  return (
    <div className= "flex  duration-500 h-screen w-full bg-primary ">
      <div className={`w-2/4 h-screen bg-center flex flex-col duration-1000 ease-in-out transition-transform transform ${isTranslate? 'translate-x-0': 'translate-x-full'} relative z-20`}>
        <img
          className="h-screen w-full bg-cover bg-no-repeat bg-center"
          src={backgroundAuht}
          alt="Background"
        />
        <If condition={!isLogin}>
              <div className={`gap-5 fixed z-30 self-center mt-10 cursor-pointer  animate-[show__1s_ease-in-out]`}>
                <img src={logo} alt="Logo" className="h-96" onClick={()=> navigate('/')} />
              </div>
        </If>
      </div>   
      <div className= {` transition-transform transform duration-1000 ${isTranslate? 'translate-x-0': '-translate-x-full'} ease-in-out w-2/4`}>
        <If condition={!isLogin}>
          <FormRegister loadFormLogin={handleTranslate}/>
        </If>
        <If condition={isLogin}>
          <FormLogin loadFormRegistry={handleTranslate}/>
        </If>
      </div>
    </div>
  );
};

export default Login;
