//student provide marks in 5 subject
//calculate avg,pass/fail,percentage,grade
let markList=[9,89,98,95,97]

function examResultEvaluator(markList){
let total=0;
let result="pass";
   for(let i=0;i<markList.length;i++){
    total+=markList[i];
if(markList[i]<35){
    result="fail";
}
   }
   let avg=total/markList.length;
   let percentage=(total/500)*100;
   let grade=((avg<100) && (avg>80))?"A":((avg<80) && (avg>60)) ? "B" :"C"
   console.log(`The student result is,${result},${avg},${percentage},${grade}`)
}

examResultEvaluator(markList)