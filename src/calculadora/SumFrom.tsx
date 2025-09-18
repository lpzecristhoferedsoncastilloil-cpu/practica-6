import React from 'react';

interface SumFromProps {
  onSum: (resul: number) => void;
}

const SumFrom: React.FC<SumFromProps> = ({ onSum }) => {
  const [num1, setNum1] = React.useState<number>(0);
  const [num2, setNum2] = React.useState<number>(0);

  const handleSum = (e: React.FormEvent) => {
    e.preventDefault();
    const resul = num1 + num2;
    onSum(resul);
  };

  return (
    <form action="" onSubmit={handleSum}>
      <div>
        <label>Numero 1:</label>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(parseInt(e.target.value) || 0)}
        />
      </div>

      <div>
        <label>Numero 2:</label>
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(parseInt(e.target.value) || 0)}
        />
      </div>
      <button type="submit">Sum</button>
    </form>
  );
};

export default SumFrom;