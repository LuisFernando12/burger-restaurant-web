import React from 'react';

interface IIF{
  condition: boolean;
  children: React.ReactNode
}

const If: React.FC<IIF> = ({condition, children}) => {
  return(
    <>
    {condition && children}
    </>
  );
}

export default If;