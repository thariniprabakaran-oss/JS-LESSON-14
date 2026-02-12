function p(myS) {
    // if there are any special characters or spaces, thet have to be removed.

    var input = myS.replace(/[^A-Z0-9]/ig, "").toLowerCase()

    // to check if its a palindrome, we need to split and reverse the string.
    var rI = input.split('').reverse().join('');

    //check for palindrome
    if (input === rI) {
        document.write("<div>" + myS + " is a palindrome <div>");
    } else{
         document.write("<div>" + myS + " is not a palindrome <div>");
    }
    
}

//invoking function
p("madam")