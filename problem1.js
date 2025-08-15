    function  totalFine(fare){

    if(typeof fare !== "number" || fare <= 0 ){
        return 'Invalid';
    }
    let surCharge = fare * (20/100);
    let serviceCharge = 30;
    let total = fare + surCharge + serviceCharge;
    return total;
    }
    console.log(totalFine(200));