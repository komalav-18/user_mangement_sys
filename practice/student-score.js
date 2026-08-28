const students = [];
function addStudent(name,score){
    score=Number(score);
    score=score ?? 0;
    name = name.trim().toUpperCase();
    students.push(
        {
            name:name,
            score:score
        }
    )
}
function getGrade(){
    return students.map((s)=>{
      let grade = 'F';
      if(s.score>=90) grade='A';
      else if(s.score>=75) grade='B';
      else if(s.score>=50) grade='C';
      else if(s.score>=35) grade='D';
      else grade='E';
      return {...s , grade:grade}
    })
}
function getTopScores(){
    return students.filter((x)=>x.score>75)
}
function getStudent(name){
    return students.find((x)=>x.name==name)
}
function hasFailure(){
    return students.some((x)=>x.score<35)
}
function displayAll(){
    const grades = getGrade();
    console.log("Student Dtaa");
    console.log("All Student with Grades");
    console.log("Name | Score | Grade");
    grades.forEach((x) => {
        console.log(`${x.name} | ${x.score} |${x.grade}`)
    });
}
addStudent("Koms","85");
addStudent("Jo","95");
addStudent("Keena","91");
addStudent("Sudharshini","100");
addStudent("Komala","35");
displayAll();
console.log("\n Top Scores: ");
console.log(getTopScores());
console.log("\n searchinf for komala");
console.log(getStudent("KOMALA"));
console.log("\n Any failure");
console.log(hasFailure()? "Yes" : "No");