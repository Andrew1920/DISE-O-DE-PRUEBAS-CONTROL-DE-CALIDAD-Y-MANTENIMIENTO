const roi=[92,85,90];

const defects=[88,95,98];

function average(values){

return values.reduce((a,b)=>a+b)/values.length;

}

function variance(values){

const avg=average(values);

return values.reduce(

(a,b)=>a+(b-avg)**2,

0

)/values.length;

}

console.log("Media ROI:",average(roi));

console.log("Varianza ROI:",variance(roi));

console.log("Media Defectos:",average(defects));

console.log("Varianza Defectos:",variance(defects));