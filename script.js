
let randomNumber = Math.floor(Math.random()* 100 +1)
// console.log(randomNumber)
let input;
let start = 0;
const max = 5;

while(start < max && input !== 'خروج'){
  input = prompt('لطفا عدد مورد نظر را حدس بزنید\n برای خروج کلمه خروج را تایپ کنید\n شما فقط پنج بار فرصت دارید')

   if(input === 'خروج'){
     alert('شما از بازی خارج شدید')
           break;
   }  
   
     let guess = +input

    if(isNaN(guess) || guess < 0 || guess > 100){
      console.log('لطفا یک عدد معتبر از یک تا صد انتخاب کنید')
      continue;
    }
        srart++;
    if(guess === randomNumber){
      console.log(`تبریک شما برنده شدید عدد مورد نظر ${randomNumber} بود`)
    }else if(guess < randomNumber){
      console.log('عدد مورد نظر کوچک تر است لطفا دوباره شانس خود را امتحان کنید')
    }else if(guess > randomNumber){
      console.log('عدد مورد نظر بزرگ تر است لطفا شانس خود را دوباره امتحان کنید')
    }
  
     if(start > max){
      console.log('متاسفانه شما تمام شانس های خود را از دست دادید')
     }   

}