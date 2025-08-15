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

console.log(resultReport(100));