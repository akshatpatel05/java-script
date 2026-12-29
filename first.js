// / var a = 45;
// let b = 80;


// console.log(a);
// console.log(b);


// let b;  //variable declreation kiya hai 
// let a = 45; //hamne vaireable declear bhi kiya hai or hamne value assign (initalisation) bhi ki hai.

// let a = 56;
// console.log(a)
// a = 67;
// console.log(a)

// let a = 56;
// let b = a;


// const a = 56;
// a=57
// console.log(a)

// let fullname = "akshat patel";
// // let fullname = "ABC"  we can't create variable
// fullname = "sc"

// const clgname = "ABCD";   
// // clgname = "EFGH";       value update ni hoga
// console.log(fullname);
// console.log(clgname);






// let a = 56;
// console.log(a++)

// console.log(++a)
// console.log(a)

/* pre inc phl value ko update karega then value 
ko update karega */

/* post inc variable ki value ko pehle 
print karega then memory me value ko update karega*/




// 2. comp. op ---> jab bhi opretor evaluate hoga to ye true ya 
// false me hi ruselt ko print karega 




// <  less than
// > greter than 



// let a = "67";
// let b = 67;
// console.log(a!==b)
// note == double equals to sirf
//  value check krte hai wo data type check ni krta hai



// ===  value ke sath value ka deta type bhi check krta hai




// != sirf value ko conpare karke result deta hai 
//  !== value ke sath value ke deta 
// type ko compare krte huye result print karega





// const  groom = "akshat";
// let bride = "geetika";
// groom = "D";

// console.log(groom, "weds", bride)



 

// let a = 45;
// a+= 56 //a=+56;
// a-=5
// a**=2
// console.log(a)





// let a = 45;
// let b = 54;
// console.log((a<b && a===b || a>=b))





// let a = 95
// if (a<78)
// {
//    console.log("if ka code chalega kyuki condition true hai")
// }
// else{
//     console.log("agar condition true ni hogi to else")
// }


// note ---> note ke andar wali code tb hi execute hoga jab 
// if ke andar ki condition true hogi 

// esle statement bina if ke nhi chal sakta .
// lekin bina esle ke if wali condistion likh sakte hai hai.

//esle { // console.log("agar conditon ture hogi to else always chakega")


// let kurkure;
// kurkure = "t"
// if(kurkure==="red")
//     {
// console.log("pahle isko lekar aana hai");
// }else if(kurkure==="green")
//     {
//     console.log("agar red na mile toh isko lekar aana");
// }else if(kurkure==="yellow")
//     {
//     console.log("agar red aur green na mile toh isko lekar aana");
// }else
//     {
//     console.log("koi bhi kurkure nahi mila toh ghar jao");
// }


// // agar condition ek se jada ho to hum phele condition ko if ma dalege or baki ki condition ko else if mai dalenge.


// prompt humesa value string me deta hai 

// let age ;
// age =  Number(prompt("Enter your age"))
// if ( age<= 18){
//     console.log(" tho wo bike chala sakta hai");
// }
// else if(age < 17){
//     console.log("tho wo bike nhi  chal sakta");
// }

// conditional / control flow statement

// agar condition true hua tho if ke andar wali code excute hoga
// or agar condition false hua to always codeesle wali chalegi.AbortController.apply


// for good prctices agar ek se jada condition hue tho hue esle if() ke andr condition ko likhege .


// let a = 57;

// if (a<56){
//     console.log("kya likh du")
// }
// else if(a===57){
//     console.log("me yesa kyu hu")

// }
// else {
//     console.log("kuch bhi nhi ")
// }

// AGAR js mai i/c k koi bhi case ki true mil gai or usko break keyword nhi milega to wo
// uss  case ke nivhe jitne bhi case ke niche jitne bhi case statement hai wo
// true samjhkar sari value ko excute kar dega.


// let abc = 39;
// if(abc<=9)
    // console.log("hello");
    // console.log("hello2");
    // console.log("hello3");


    // agar ape 2 conditon banate or dono same hi condition i/c sirf pheli wali ko line ko excute karke terminate ho jayega .


    // let abc = 39;
    // if (abc>9){
    //     console.log("hello");
    // }else if(abs>=9){
    //     console.log("hello2");

    // }

    
// for(let kuchbhi = 1; kuchbhi<=10; kuchbhi++){
//     console.log(kuchbhi*18);
// }


//while loop ka use tab karte  ye loop hum tak use karte hai jab hum pata na ho ki ueser kab tak end karega.

// while(condition) {
//     Code;
//     i++

// }


//  prompt () : ye user se input ko always lene me help karta hai
// note - ye fix input ko always string mai dete hai or agar hume number chahiye ho hume type casting karan padega like number().......

// let i = 0;
// let  userResult = Number(prompt("enter your num for a"));

// while(i<=userResult){
//     console.log("lo");
//     i++;
// }

// while loop i par depend karega ki loop kab false hoga .


// let i = 0;
// do{
//     console.log("hm na garib hai na gaddar ");
//     i++;
// }
// while(i<=10);
// do while loop - mai i/c code ko sabse phele print karega bina condition check kiye
// agar code one print ho jay to while loop work karega .
// while loop tab tak chalega ,jab tak i false na ho jaye  


// Q.1
// for( let i =1; i<=10; i++){
//    console.log(i);
// }

// Q.2
// let sum=0;
// for(let i=1;i<=10;i++){
//    sum=sum+i;
//   console.log("sum",sum);
// }


// Q.3
// let k=10;
// while(k>1){
//     console.log(k);
//     k--;
// }


// Q.4
// let i = 2;
// while(i<=20){
//     console.log(i);
//     i = i+2;
// }

// Q.5
// let num = 5;
// let i = 1;
// do{
//    console.log();
// }

// while(i<=10);



