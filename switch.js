let a = 50;
let grade;

switch(true){
    case a >= 90:
    
        grade = 'A+'
        break;

    case a >= 80:
        grade = 'A'
        break;

    case a >= 70:
        grade = 'B'
        break;

    case a >= 60:
        grade = 'C'
        break;

    case a >= 51:
        grade = 'D'
        break;
    
    default:
        grade = 'Give up'
        break;
    

}

console.log(grade);
