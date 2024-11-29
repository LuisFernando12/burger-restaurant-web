import React from "react";
import { useNavBar } from "./navBar.model";
import NavBarView from "./view";

interface INavBar{
  hiddenMenus?: boolean;
}
const NavBar: React.FC<INavBar> = ({hiddenMenus}) => {
  const navBarModel = useNavBar({hiddenMenus});

  return (
    <NavBarView {...navBarModel} />
  );
}

export default NavBar;
