type PriceProps = {
  amount: number;
};

export default function Price({ amount }: PriceProps) {
  return (
    <span className="text-lg font-semibold text-coffee-950">
      ${amount.toFixed(2)}
    </span>
  );
}