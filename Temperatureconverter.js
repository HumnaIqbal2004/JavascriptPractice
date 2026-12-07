
function fahrentocel(temp) {
    coverted = Math.round((temp - 32) * (5/9))
    
}


function celtofahren(temp) {
    coverted = Math.round((temp * (5/9)) + 32)
}


document.getElementById('submit').onclick = function(){
    if (document.getElementById('ftoc').checked) {

        fahrentocel(document.getElementById('temperatureentered').value)
        document.getElementById('result').textContent = `That is ${coverted} °C` 

    }


    else if (document.getElementById('ctof').checked) {
        
        celtofahren(document.getElementById('temperatureentered').value)
        document.getElementById('result').textContent = `That is ${coverted} °F` 

    }

    else if (document.getElementById('temperatureentered').value == "") {
        document.getElementById('result').textContent = `Please enter a temperature`
    }
    

    else {
        document.getElementById('result').textContent = `Please pick an option`
    }
}
