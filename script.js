

//questions 
let questions = ["qui est le roi des animaux ?", "quel est l'animal qui court le plus vite ?"];
//reponses 
let reponses = ["le lion","le guepard"];
let compteurReponse = 10;
//parcourir les questions et reponses
for (let i = 0; i < questions.length; i++) {
    let reponseUtilisateur = prompt(questions[i]);
 
    if (reponseUtilisateur === reponses[i]) {
        compteurReponse++;
        alert(`true ! your score is ${compteurReponse}`);
    } else {
        compteurReponse--
        alert(`false ! your score is ${compteurReponse}`);
    }
}