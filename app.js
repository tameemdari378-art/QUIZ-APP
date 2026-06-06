var questions = [
    {
        question: 'What does HTML stand for?',
        option1: 'Hyperlinks and Text Markup Language',
        option2: 'Hypertext Markup Language',
        option3: 'Home Tool Markup Language',
        option4: 'Hyperlink and Task Markup Language',
        correctOption: "Hypertext Markup Language"
    },
    {
        question: 'Who is making the Web standards?',
        option1: 'Google',
        option2: 'The World Wide Web Consortium',
        option3: 'Microsoft',
        option4: 'Apple',
        correctOption: "The World Wide Web Consortium"
    },
    {
        question: 'Choose the correct HTML element for the largest heading:',
        option1: '<heading>',
        option2: '<h6>',
        option3: '<h1>',
        option4: '<h2>',
        correctOption: "<h1>"
    },
    {
        question: 'What is the correct HTML element for inserting a line break?',
        option1: '<linebreak>',
        option2: '<br>',
        option3: '<break>',
        option4: '<hr>',
        correctOption: "<br>"
    },
    {
        question: 'What is the correct HTML for adding a background color?',
        option1: '<body bg="yellow">',
        option2: '<background>yellow</background>',
        option3: '<body style="background-color:yellow;">',
        option4: '<background color="yellow">',
        correctOption: '<body style="background-color:yellow;">'
    },
    {
        question: 'Choose the correct HTML element to define important text:',
        option1: '<strong>',
        option2: '<b>',
        option3: '<i>',
        option4: '<important>',
        correctOption: '<strong>'
    },
    {
        question: 'Choose the correct HTML element to define emphasized text:',
        option1: '<italic>',
        option2: '<i>',
        option3: '<em>',
        option4: '<emphasized>',
        correctOption: "<em>"
    },
    {
        question: 'What is the correct HTML for creating a hyperlink?',
        option1: '<a>http://www.w3schools.com</a>',
        option2: '<a href="http://www.w3schools.com">W3Schools</a>',
        option3: '<a url="http://www.w3schools.com">W3Schools.com</a>',
        option4: '<a href="http://www.w3schools.com" target="_blank">W3Schools</a>',
        correctOption: '<a href="http://www.w3schools.com">W3Schools</a>'
    },
    {
        question: 'Which character is used to indicate an end tag?',
        option1: '*',
        option2: '/',
        option3: '<',
        option4: '>',
        correctOption: "/"
    },
    {
        question: 'How can you open a link in a new tab/browser window?',
        option1: '<a href="url" target="new">',
        option2: '<a href="url" new>',
        option3: '<a href="url" target="_blank">',
        option4: '<a href="url" target="_new">',
        correctOption: '<a href="url" target="_blank">'
    },
    {
        question: 'Which of these elements are all <table> elements?',
        option1: '<table> <tr> <td>',
        option2: '<table> <head> <tfoot>',
        option3: '<table> <tr> <tt>',
        option4: '<table> <tr> <th>',
        correctOption: "<table> <tr> <td>"
    }]
 

var ques=document.getElementById("ques");
var opt1=document.getElementById("opt1");
var opt2=document.getElementById("opt2");
var opt3=document.getElementById("opt3");
var opt4=document.getElementById("opt4");
var btn=document.getElementById("btn"); 
var index=0;
var score=0;

function loadQuestion(){
    ques.innerText=questions[index].question;
    opt1.innerText=questions[index].option1;
    opt2.innerText=questions[index].option2;
    opt3.innerText=questions[index].option3;
    opt4.innerText=questions[index].option4;
}   
loadQuestion();

function clicked(){
    btn.disabled=false;
}

function nextQuestion(){
    var getOption=document.getElementsByName("option");
    
    for(var i=0;i<getOption.length;i++){
        if(getOption[i].checked){
            
             var selectedValue=getOption[i].value;
             var selectedQues=questions[index]['question'];
             var selectedAns=questions[index][`option${selectedValue}`];
             var correctAns=questions[index]['correctOption'];
             if(selectedAns==correctAns){
                 score++;
             }
             getOption[i].checked=false;   
    }
}
  btn.disabled=true;
    
    if(index === questions.length-1){
        alert("Your score is "+score);
        return;
    }
    index++;  
    loadQuestion();
    
}








