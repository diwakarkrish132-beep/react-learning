type PriceProps = {
    amount:number;
};

export default function Price({amount} : PriceProps){
    return <span className = "price">${amount}</span>; 
}
