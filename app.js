const jokeEl = document.querySelector(".con .jokes");
const getjokeBtn = document.querySelector(".con .get-jokes");

function getJoke() {
  const xhr = new XMLHttpRequest();

  xhr.open("Get", "https://api.chucknorris.io/jokes/random");

  xhr.onreadystatechange = function () {
    if (this.readyState === 4) {
      if (this.status === 200) {
        let jokes = JSON.parse(this.responseText);
        jokeEl.innerHTML = jokes.value;
      }
      else{
         jokeEl.innerHTML =  'Some thing went wrong(Not funny)'
      }
     
    }
      
    
  };
  xhr.send();
}

getjokeBtn.addEventListener("click", getJoke);
document.addEventListener("DOMContentLoaded", getJoke);
