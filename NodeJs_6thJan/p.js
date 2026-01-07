const f = require("fs")
const d = f.readFileSync("./data.txt",{encoding:"utf-8"})
console.log(d)

f.writeFileSync("./d2.txt", "nodejs is very powerful")
console.log("file is written by me")