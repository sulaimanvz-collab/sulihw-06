interface Props {
  onReset: () => void;
}

const ResetForm = ({ onReset }: Props) => {
  const submitHandler = (event: React.ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    onReset();
  };

  return (
    <form onSubmit={submitHandler}>
      <button type="submit">Reset</button>
    </form>
  );
};

export default ResetForm;
