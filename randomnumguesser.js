let number = Math.floor(Math.random() * (100 - 1)) + 1;


let guessed = false;
let i = 0;

window.alert(`I have chosen a number between 1-100!`)
while(!guessed) {
    
    guess = window.prompt(`Go ahead and guess it`)
    i++;

    if (guess > number) {
        window.alert(`Too large of a guess my number's smaller!`)
    }

    else if (guess < number) {
        window.alert(`Too small of a guess my number's larger!`)
    }

    else {
        window.alert(`You guessed it!!`)
        guessed = true
    }
}

document.getElementById(`myh1`).textContent = `It only took you ${i} guesses`
