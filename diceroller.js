


function DiceRoll (numberofdice) {

    images = []
    results = []
    

    for(let i = 0; i < numberofdice; i++) {
        randomnum = Math.floor(Math.random() * 6) + 1
        results.push(randomnum)
        
    }
    
    

    for(let j = 0; j < results.length; j++) {
        results[j]
        images.push(`<img src="diceimages/${results[j]}.png" width=50, height = 50 alt="dice">`)

    }
    
    return results
    
}

document.getElementById('submit').onclick = function (){

    selectedoption = Number(document.getElementById('dropdownmenu').value)

    document.getElementById('diceresult').textContent = `Dice Roll: ${DiceRoll(selectedoption)}`
    document.getElementById('diceimage').innerHTML = images.join(' ')
}

