//  Date: July 10, 2025

let word = document.getElementById("word");
word.value = word.textContent;

const listOfWords = [
    "the quick brown fox jumps over the lazy dog",
    "pack my box with five dozen liquor jugs", 
    "sphinx of black quartz judge my vow", 
    "how vexing that the zebra can fix my phone", 
    "a bird in the hand is worth two in the bush", 
    "closing the barn door after the horse escapes"
];


for(let i = 0; i < listOfWords.length; i++){
    listOfWords[i] = listOfWords[i].replaceAll(" ", " ৹ ");
}

const firstRow = document.getElementsByTagName("div");
const spaceKey = document.getElementById("spaceKey");

document.addEventListener("keydown", event => {
    if(word.textContent.startsWith(event.key) || (word.textContent.startsWith(" ৹ ") && event.key == " ")){
        if(word.textContent.slice(0, 3) == " ৹ "){
            word.textContent = word.textContent.slice(3, word.textContent.length);
        }else{
            word.textContent = word.textContent.slice(1, word.textContent.length);
        }
    }
    if(word.textContent.length == 0){
    let randomWord = listOfWords[Math.floor(Math.random() * listOfWords.length)];
    word.textContent = randomWord;
    }

    for(let firstRows of firstRow){
        console.log(firstRows.textContent);
        if((firstRows.textContent).toLowerCase() == (event.key).toLowerCase()){
            firstRows.style.backgroundColor = "#617a5865";
            console.log("yes");
        }
    }

    if(event.key == " "){
        spaceKey.style.backgroundColor = "#617a5865";
    }
    
})

document.addEventListener("keyup", event => {
    for(let firstRows of firstRow){
        if((firstRows.textContent).toLowerCase() == (event.key).toLowerCase()){
            firstRows.style.backgroundColor = "#617a58";
            console.log("yes");
        }
    }
    console.log(event.key);
    if(event.key == " "){
        spaceKey.style.backgroundColor = "#617a58";
    }
})
