let count = 0;

function cc (card){
  
  if(card >= 2 && card <= 6){
    count++;
  }else if(card === 10 || card === "J" || card === "Q" || card === "K" || card === "A"){
    count--;
  }

  
  if (count > 0){
    return count + " Bet";
  }else{
    return count + " Hold";
  }
}

console.log(cc(2)); 
console.log(cc(3)); 
console.log(cc(4)); 
console.log(cc(5)); 
console.log(cc(6)); 
console.log(cc("K")); 
console.log(cc("A"));