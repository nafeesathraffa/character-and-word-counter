const text = document.querySelector('.text');
const words = document.querySelector('#word');
const char = document.querySelector('#char')

text.addEventListener('input', function(e){
  //get the text from the text area
  let t = e.currentTarget.value;
  //console.log(t);
  charlength(t);
  wordLength(t);
})

function charlength(value){
  cLen = value.length;
  char.value = cLen;
}

function wordLength(value){
  let word = value.split(" ");
  //console.log(word);
  
    word = word.filter(function(e){
      return e!==""
    })    
    //console.log(word);
    //console.log(word.length);
    words.value = word.length;
 
} 