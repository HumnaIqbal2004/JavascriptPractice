


function passwordgenerator (length, allowedsymbols, alloweduppercase, allowedlowercase, allowednumbers) {

    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const symbols = "@3$%&*^!";
    const numbers = "0123456789";
    let letter;
    let password = "";

    allowedChar = ""

    allowedChar += allowedsymbols ? symbols : "";
    allowedChar += alloweduppercase ? uppercase : "";
    allowedChar += allowedlowercase ? lowercase : "";
    allowedChar += allowednumbers ? numbers : "";

    for(let i=0; i < length; i++) {
        randomnum = Math.floor(Math.random(allowedChar) * (allowedChar).length);
        letter = allowedChar[randomnum]
        password = password + letter;
    }

    console.log(password)

}


document.getElementById('submit').onclick = function() {

    const allowedsymbols = document.getElementById('symbols').checked
    const alloweduppercase = document.getElementById('uppercase').checked
    const allowedlowercase = document.getElementById('lowercase').checked
    const allowednumbers = document.getElementById('numbers').checked
    let length = Number(document.getElementById('passwordlength').value)



    passwordgenerator(length, allowedsymbols, alloweduppercase, allowedlowercase, allowednumbers)
};
