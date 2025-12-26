function chancecalc(){
	      let total = 17;
          let target = 2;
          let turn = 5;
          function subcombination(input){ //计算n!
            let result=1;
            for (var i = 1; i < input+1; i++) {
            result = result*i;
            }
            return result;
          }
          let probablityall=subcombination(total)/(subcombination(target)*subcombination(total-target)); //计算
          let probablitylastturn=subcombination(turn)/(subcombination(target)*subcombination(turn-target));
          let probablityresult=probablitylastturn/probablityall;
          return probablityresult;
        }
let result=chancecalc();
console.log(result)
