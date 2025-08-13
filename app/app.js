let userNumberOne = +prompt("please enter your favorite number :")
alert("please enter your symbol")
let userSymbols = prompt("+\n-\n**\n*\n/ ")
let userNumberTwo = +prompt("please enter your favorite number :")

function finish(userNumberOne, userSymbols, userNumberTwo) {
    switch (userSymbols) {
        case "+": userNumberOne + userNumberTwo

            break;
        case "-": alert(userNumberOne - userNumberTwo)

            break;
        case "**": alert(userNumberOne ** userNumberTwo)

            break;
        case "*": alert(userNumberOne * userNumberTwo)

            break;
        case "/": alert(userNumberOne / userNumberTwo)

            break
        default: alert("we are not find this number")
    }
}
finish(userNumberOne, userSymbols, userNumberTwo)


