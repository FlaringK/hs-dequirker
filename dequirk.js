const dequirks = {
  aradia: string => string.replace(/0_0/g, "%%%").replace(/0/g, "o").replace(/%%%/g, "0_0"),
  tavros: string => string,
  sollux: string => string.replace(/2/gi, "s").replace(/ii/gi, "i").replace(/two/gi, "to"),
  karkat: string => string,
  nepeta: string => string.replace(/ee/gi, "33"),
  kanaya: string => string,
  terezi: string => string.replace(/4/gi, "A").replace(/1/gi, "I").replace(/3/gi, "E"),
  vriska: string => {
    // const wordlist = string.split(/[^A-Za-z0-9]/g)
    // for (let i = 0; i < wordlist.length; i++) {
    //   const word = wordlist[i]
    //   if (vriskaWords[0].includes(word)) string = string.replace(word, vriskaWords[1][vriskaWords[0].indexOf(word)])
    // }
    return string
  },
  equius: string => string.replace(/100/gi, "loo").replace(/001/gi, "oo1").replace(/%/gi, "x"),
  gamzee: string => string,
  eridan: string => string.replace(/ww/gi, "w").replace(/vv/gi, "v"),
  feferi: string => string.replace(/\)\(/gi, "h").replace(/-.+?E/gi, "E"),
  aranea: string => {
    // const wordlist = string.split(/[^A-Za-z0-9]/g)
    // for (let i = 0; i < wordlist.length; i++) {
    //   const word = wordlist[i]
    //   if (vriskaWords[0].includes(word)) string = string.replace(word, vriskaWords[1][vriskaWords[0].indexOf(word)])
    // }
    return string
  },
  meenah: string => string.replace(/\)\(/gi, "H").replace(/-.+?E/gi, "E"),
}

const listOfTrolls = ["aradia", "tavros", "sollux", "karkat", "nepeta", "kanaya", "terezi", "vriska", "equius", "gamzee", "eridan", "feferi", "aranea", "meenah"]
const listOfHandles = ["AA", "AT", "TA", "CG", "AC", "GA", "GC", "AG", "CT", "TC", "CA", "CC", "FK", "FC"]

let trollKeys = {}
let modSettings = []
listOfTrolls.forEach((troll, index) => {
  if (dequirks[troll]) {
    trollKeys[troll.toUpperCase()] = troll
    trollKeys[listOfHandles[index]] = troll
  }
})

let handleRegex = /^([^\s]+): (.+)/

let updateOutput = () => {

	let inputText = document.getElementById("input").value
	let outputText = ""

	let lines = inputText.split("\n")
	lines.forEach(line => {
		
		// Handle Plog lines
		if (handleRegex.test(line)) {

			// Replace subsitution
			let [handle, content] = line.split(": ", 2)
			console.log(handle)
			if (Object.keys(trollKeys).includes(handle.toUpperCase())) {
				content = dequirks[trollKeys[handle.toUpperCase()]](content)
			}

			// Proper punctuation
			content = content[0].toUpperCase() + content.substring(1).toLowerCase()
			content = content.replace(/([?!.] *)([a-z])/g, (match, p1, p2) => p1 + p2.toUpperCase())

			outputText += handle + ": " + content + "\n"
		} else {
			outputText += line + "\n"
		}

	});

	document.getElementById("output").value = outputText

}

updateOutput()