// ------------------------
// Behind the Veil
// script.js
// ------------------------

const questions = [
{
question: "교육 제도를 선택하세요.",
answers: [
{ text: "모든 교육 무상", score: 10 },
{ text: "대학만 지원", score: 5 },
{ text: "개인 부담", score: 0 }
]
},
{
question: "의료 제도를 선택하세요.",
answers: [
{ text: "무상의료", score: 10 },
{ text: "혼합형", score: 5 },
{ text: "민간보험", score: 0 }
]
},
{
question: "세금 정책을 선택하세요.",
answers: [
{ text: "누진세", score: 10 },
{ text: "비례세", score: 5 },
{ text: "감세", score: 0 }
]
},
{
question: "기후변화 책임은?",
answers: [
{ text: "선진국이 더 부담", score: 10 },
{ text: "공동 부담", score: 5 },
{ text: "각국 자율", score: 0 }
]
},
{
question: "난민 정책은?",
answers: [
{ text: "적극 수용", score: 10 },
{ text: "제한적 수용", score: 5 },
{ text: "수용 거부", score: 0 }
]
},
{
question: "복지 수준은?",
answers: [
{ text: "높은 복지", score: 10 },
{ text: "적당한 복지", score: 5 },
{ text: "최소 복지", score: 0 }
]
},
{
question: "최저임금 정책은?",
answers: [
{ text: "생활임금 보장", score: 10 },
{ text: "현행 유지", score: 5 },
{ text: "시장 자율", score: 0 }
]
},
{
question: "장애인 지원은?",
answers: [
{ text: "국가 적극 지원", score: 10 },
{ text: "일부 지원", score: 5 },
{ text: "개인 책임", score: 0 }
]
},
{
question: "국제원조는?",
answers: [
{ text: "확대", score: 10 },
{ text: "현행 유지", score: 5 },
{ text: "축소", score: 0 }
]
},
{
question: "당신은 어떤 사회를 만들겠습니까?",
answers: [
{ text: "약자를 우선 보호", score: 10 },
{ text: "균형 추구", score: 5 },
{ text: "자유 경쟁", score: 0 }
]
}
];

const identities = [
"대한민국 일반고 학생",
"대한민국 저소득층 청소년",
"미국 CEO",
"방글라데시 농민",
"기후난민",
"시각장애인",
"청각장애인",
"한부모 가정 자녀",
"북한 주민",
"독일 대학생",
"투발루 주민",
"중증질환 환자",
"소규모 자영업자",
"아프리카 농촌 주민",
"UN 난민캠프 청소년"
];

let current = 0;
let score = 0;

const startBtn = document.getElementById("startQuiz");
const quiz = document.getElementById("quiz");
const questionBox = document.getElementById("questionBox");
const answerBox = document.getElementById("answerBox");
const nextBtn = document.getElementById("nextBtn");

const result = document.getElementById("result");
const identity = document.getElementById("identity");
const analysis = document.getElementById("analysis");
const scoreText = document.getElementById("score");

const reflection = document.getElementById("reflection");
const restart = document.getElementById("restart");

let selected = null;

startBtn.addEventListener("click", function(){

document.getElementById("experience").style.display="none";

quiz.classList.remove("hidden");

showQuestion();

});

function showQuestion(){

selected = null;

nextBtn.disabled = true;

const q = questions[current];

questionBox.innerHTML =
`<h3>${current+1}. ${q.question}</h3>`;

answerBox.innerHTML = "";

q.answers.forEach(function(answer){

const div = document.createElement("div");

div.className = "option";

div.innerText = answer.text;

div.onclick = function(){

document.querySelectorAll(".option").forEach(function(o){

o.classList.remove("selected");

});

div.classList.add("selected");

selected = answer.score;

nextBtn.disabled = false;

}

answerBox.appendChild(div);

});

}

nextBtn.addEventListener("click",function(){

if(selected===null) return;

score += selected;

current++;

if(current<questions.length){

showQuestion();

}else{

finish();

}

});

function finish(){

quiz.classList.add("hidden");

result.classList.remove("hidden");

reflection.classList.remove("hidden");

const person =
identities[Math.floor(Math.random()*identities.length)];

identity.innerHTML =
`🎲 당신은 <strong>${person}</strong>(으)로 태어났습니다.`;

let message="";

if(score>=80){

message=
"당신은 가장 불리한 사람도 고려하는 사회를 설계했습니다. 롤스의 차등의 원리에 비교적 가까운 선택입니다.";

}else if(score>=50){

message=
"자유와 평등을 모두 고려했지만, 일부 제도는 사회적 약자를 충분히 보호하지 못할 수 있습니다.";

}else{

message=
"당신은 자유 경쟁을 우선하는 사회를 설계했습니다. 무지의 베일 아래에서도 같은 선택을 할지 다시 생각해 볼 필요가 있습니다.";

}

analysis.innerHTML=message;

scoreText.innerHTML=score+" / 100";

}

restart.addEventListener("click",function(){

location.reload();

});

document.getElementById("saveBtn").addEventListener("click",function(){

const text=document.getElementById("reflectionText").value;

localStorage.setItem("BehindTheVeilReflection",text);

alert("성찰 내용이 저장되었습니다.");

});

window.onload=function(){

const saved=
localStorage.getItem("BehindTheVeilReflection");

if(saved){

document.getElementById("reflectionText").value=saved;

}

}