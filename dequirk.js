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

const capitalWords = [
  "I","John","Rose","Jade","Dave","Dirk","Jake","Roxy","Jane","Karkat","Kanaya","Vriska","Terezi","Gamzee","Aradia","Tavros","Sollux","Nepeta","Equius","Eridan","Feferi","Calliope","Calli","Caliborn"
]

const concatWords = [
  "a'ight","ain't","amn't","'n'","arencha","aren't","'bout","can't","cap'n","'cause","cuz","'cept","c'mon","could've","couldn't","couldn't've","cuppa","daren't","daresn't","dasn't","didn't","doesn't","don't","dunno","d'ye","d'ya","e'en","e'er","'em","everybody's","everyone's","everything's","finna","fo'c'sle","'gainst","g'day","gimme","giv'n","gi'z","gonna","gon't","gotta","hadn't","had've","hasn't","haven't","he'd","he'd'nt've","he'll","helluva","yesn't","he's","here's","how'd","howdy","how'll","how're","how's","I'd","I'd've","I'd'nt","I'd'nt've","If'n","I'll","I'm","I'm'onna","Imma","I'm'o","I'm'na","innit","Ion","I've","isn't","it'd","it'll","it's","Idunno","kinda","lemme","let's","loven't","ma'am","mayn't","may've","methinks","mightn't","might've","mine's","mustn't","mustn't've","must've","'neath","needn't","nal","ne'er","no","nothing's","o'clock","o'er","ol'","ought've","oughtn't","oughtn't've","'round","'s","shalln't","shan'","shan't","she'd","she'll","she's","she'd'nt've","should've","shouldn't","shouldn't've","somebody's","someone's","something's","so're","so's","so've","that'll","that're","that's","that'd","there'd","there'll","there're","there's","these're","these've","they'd","they'd've","they'll","they're","they've","this's","those're","those've","'thout","'til","'tis","to've","tryna","'twas","'tween","'twere","w'all","w'at","wanna","wasn't","we'd","we'd've","we'll","we're","we've","weren't","whatcha","whatchy'all","what'd","what'll","what're","what's","what've","when'd","when's","where'd","where'll","where're","where's","where've","which'd","which'll","which're","which's","which've","who'd","who'd've","who'll","who're","who's","who've","why'd","why'dja","why're","why's","willn't","won't","wonnot","would've","wouldn't","wouldn't've","y'ain't","y'all","y'all'd've","y'all'dn't've","y'all're","y'all'ren't","y'at","yes'm","y'ever","y'know","yessir","you'd","you'dn't've","you'll","you're","you've"
]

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

  // Replace Apostory words
  concatWords.forEach(word => { 
    let cleanWord = word.replace(/'|’/g, "")
    let noAposWord = new RegExp("\\b" + cleanWord + "\\b", "g")
    outputText = outputText.replace(noAposWord, word)} 
  )

	document.getElementById("output").value = outputText

}

updateOutput()