   function  onlyCharacter( str ) {
    if(typeof str !== 'string'){
        return 'Invalid';
    }
        const stringValue = str;
        const result = str.split(' ').join('').toUpperCase();
        return result;
    }
    console.log(onlyCharacter( " er W oi! wWw"))