import React from 'react';


interface resultProps {
  value: number;
}
const Result: React.FC <resultProps> = ({value}) => {
  return (
    <div>
      <h2> Resultado : {value}  </h2>
    </div>
  );
};

export default Result;