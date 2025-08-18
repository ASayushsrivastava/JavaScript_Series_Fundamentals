let userName = "      aYush sriVASTava"

//lets extract the first name
// let spaceIndex = userName.indexOf(" ")
// let firstName = userName.slice(0,spaceIndex)
// let lastName = userName.slice(spaceIndex+1)

// console.log("first name of userName is: "+firstName);
// console.log("last name of userName is: "+lastName);

userName = userName.trim().slice(0,1).toUpperCase() + userName.trim().slice(1).toLowerCase()
console.log(userName);
