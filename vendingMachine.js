let juiceList={
    cola:10,
    lemonide:20,
    pepsi:30,
    paperBoat:40,
    Natural:50
}

function vendingMachine(juice,price){
    if(!(juice in juiceList)){
        console.log("Please select the juice in the list");
        return 
    }
    if(juiceList[juice]>price){
        console.log("Amount Insufficient");
        return 
    }

    let remaining=price-juiceList[juice];
    console.log(`Please collect the ${juice} juice`);
    console.log(`Please collect the remaining ${remaining} amount`);

}

vendingMachine("cola",19)