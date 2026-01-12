/*
    + --> 1) Addition lhs and rhs Number
          2) COncatination lhs or rhs is String
*/

console.log(2+3);//5
console.log("2"+"3");//23
console.log(2+"3");//23
console.log(3+"2"+4);//324
console.log(1+true);//2
console.log(1+false);//1
console.log(2+"true");//2true
console.log("2"+true);//2true
console.log(1+undefined)//NaN
console.log(1+null);//1

console.log();

//Except + all other Operators
        //String into number (implicit)
console.log(4-2);//2
console.log("4"-2);//2
console.log("5"*"5");//25
console.log(1-false);//1
console.log("1"*false);//0
console.log("2">="2");//true
console.log(4-"two");//NaN(Not a Number)
console.log(true-"false");//NaN
console.log(true-"0");//1
console.log(true-null);//1
console.log(false-undefined);//NaN
console.log("4"-null);//4
console.log("4"-undefined);//NaN
console.log(undefined-null);//NaN
console.log("4"-"null");//NaN

/* Two NaN will never be Same*/
console.log(NaN==NaN);//false
console.log(1+NaN);//NaN
console.log(9-NaN);//NaN
console.log(NaN*NaN);//NaN
console.log(1+undefined);//NaN
console.log(undefined+undefined);//NaN


/*
        false Values are:-

        1)false
        2)0
        3)null
        4)NaN
        5)""
        6)undefined

Note:- All the other values except the above false Values, are true Values

*/

console.log(!false); //true
console.log(!0); //true
console.log(!null); //true
console.log(!NaN); //true
console.log(!""); //true
console.log(!undefined); //true

//AND Operator(&&) Compares LHS or RHS

//Note:- && has the Highest Precidence when compared with other Operators i.e.,||

/*      
        if LHS->false returns LHS
           LHS->True returns RHS
*/
console.log(0 && false);//0
console.log(9 && 8);//8
console.log(null && 9);//null
console.log("" && undefined);//""
console.log(undefined && true);//undefined
console.log(NaN && 7);//NaN
console.log(false && 7);//false
console.log(true && false);//false
console.log(false && false);//false
console.log(true && true);//true
console.log(true && undefined);//undefined

//OR Operator(||) Compares LHS or RHS
/*      
        case-1:- if LHS->true returns LHS
        case-2:- if LHS->false returns RHS
*/
console.log(0 || false);//false
console.log(9 || 8);//9
console.log(true || true);//true
console.log(1 || 0);//1
console.log(true || false);//true
console.log(0 || 1);//1
console.log(0 || 0);//0
console.log(true || undefined);//true
console.log(null || true);//true
console.log(NaN || true);//true
console.log(NaN || undefined);//undefined
console.log("" || null);//null
console.log("NaN" || 9);//"NaN"

console.log(7||8&&null)//7
/*
Note:- && has the Highest Precidence than other Operators like ||, etc..
        8&&null=>null
        7||null=>7
*/

