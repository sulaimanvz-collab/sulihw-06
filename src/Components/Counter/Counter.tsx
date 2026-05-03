interface Props {
  attempts: number;
}

const Counter = ({ attempts }: Props) => {
  return <h2>Попытки: {attempts}</h2>;
};

export default Counter;
