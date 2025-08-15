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
        console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },
{ name: "France", foul: 10, cardY: 2, cardR: 1 }));