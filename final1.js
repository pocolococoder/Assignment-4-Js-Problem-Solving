    function  totalFine(fare){

    if(typeof fare !== "number" || fare <= 0 ){
        return 'Invalid';
    }
    let surCharge = fare * (20/100);
    let serviceCharge = 30;
    let total = fare + surCharge + serviceCharge;
    return total;
    }



       function  onlyCharacter( str ) {
        if(typeof str !== 'string'){
        return 'Invalid';
        }
        const stringValue = str;
        const result = str.split(' ').join('').toUpperCase();
        return result;
        }



        function  bestTeam( player1, player2 ) {

        if( typeof player1 !=='object' ||
            typeof player2 !=='object') {
            return 'Invalid';
        }
        let totalOne = player1.foul + player1.cardY + player1.cardR;
        let totalTwo = player2.foul + player2.cardY + player2.cardR;

        if(totalOne > totalTwo){
            return player2.name;
        }
        else if(totalOne < totalTwo){
            return player1.name;
        }
        else if(totalOne===totalTwo){
            return 'Tie';
        }    
        }


        
        function  isSame(arr1,arr2) {

        if(!Array.isArray(arr1)|| !Array.isArray(arr2)){

            return 'Invalid';
        } 
        if(arr1.length !== arr2.length){

            return false;
        }
        for(let i = 0; i<arr1.length;i++){

            if(arr1[i]!==arr2[i]){

                return false;
            }
            
        }
        return true;
        }



       function resultReport(marks) {

    if (!Array.isArray(marks)) {
        return 'Invalid';
    }
    if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 };
    }
    
    let total = 0;
    for (let mark of marks) {
    total = total + mark;
    }

    let finalScore = Math.round(total / marks.length);

    let pass = 0;
    for (let mark of marks) {
    if (mark >= 40) {
        pass += 1;
    }
    }

    let fail = marks.length - pass;
 
    return {
        finalScore: finalScore,
        pass: pass,
        fail: fail
    };

    }