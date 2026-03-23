const quizData = [
    {
        question:"Which of the following is the largest desert in the world?",
        options:["Sahara Desert", "Gobi Desert", "Kalahari Desert", "Antarctic Desert"],
        answer:0
    },
    {
        question:"Mount Kilimanjaro, the highest mountain in Africa, is located in which country?",
        options:["Kenya", "Tanzania", "Uganda", "Ethiopia"],
        answer:1
    },
    {
        question:"Which of the following is the longest river in the world?",
        options:["Nile River", "Amazon River", "Yangtze River", "Mississippi River"],
        answer:0
    },
    {
        question:"Which country has the longest coastline in the world?",
        options:["Canada", "Russia", "Australia", "United States"],
        answer:0
    },
    {
        question:"Which of the following is the largest lake in Africa?",
        options:["Lake Victoria", "Lake Tanganyika", "Lake Malawi", "Lake Chad"],
        answer:0
    },
    {
        question:"Which of the following is the highest waterfall in the world?",
        options:["Niagara Falls", "Angel Falls", "Iguazu Falls", "Victoria Falls"],
        answer:1
    },
    {
        question:"Which of the following is the largest island in the world?",
        options:["Greenland", "Madagascar", "Borneo", "New Guinea"],
        answer:0
    },
    {
        question:"Which of the following is the largest country in the world by land area?",
        options:["Russia", "Canada", "China", "United States"],
        answer:0
    },
    {
        question:"The Ring of Fire is a region in which ocean where a large number of earthquakes and volcanic eruptions occur?",
        options:["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer:2
    },
    {
        question:"Which European city is built on a series of canals and is often referred to as the 'Venice of the North'?",
        options:["Amsterdam", "Venice", "Copenhagen", "Stockholm"],
        answer:0
    }
]

let currentQuestion = 0;
let score = 0;
let attempted=0;
let userAnswers=[];
let timeleft=120;
let timerInterval;
let streak=0;
let beststreak=0;

const timeEl=document.getElementById('time');
const questionEL = document.getElementById('question-text');
const optionEL = document.querySelector('.options');
const feedbackEl = document.getElementById('feedback');
const resultEl = document.querySelector('.Results');
const scoreEl = document.getElementById('correct-answers');
const totalEl = document.getElementById('total');
const percentageEl = document.getElementById('percentage');
const summaryEl = document.querySelector('.score-summary');
const reviewEl = document.getElementById('review');
const restartBtn = document.querySelector('.restart-btn');
const streakEl = document.getElementById('streak');
const progressFill = document.getElementById('progress-fill');
const explanationEl = document.getElementById('explanation');
const questionNumberEl = document.getElementById('question-number');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function clearFeedback(){
    if (!feedbackEl)return;
    feedbackEl.textContent='';
    feedbackEl.classList.remove('correct','incorrect');
}
function setfeedback(isCorrect){
    if (!feedbackEl)return;
    feedbackEl.classList.remove('correct','incorrect');
    if(isCorrect){
        feedbackEl.textContent='Correct!';
        feedbackEl.classList.add('correct');
    }
    else{
        feedbackEl.textContent='Incorrect!';
        feedbackEl.classList.add('incorrect');
    }
}
function lockoptions(){
    const buttons=optionEL.querySelectorAll('button');
    buttons.forEach(button=>{
        button.disabled=true;
        button.classList.add('locked');
    });
}
function recordAnswer(selectedOption){
    const q=quizData[currentQuestion];
    const iscorrect=selectedOption===q.answer;

    // Update or create answer at current question index
    if(userAnswers[currentQuestion]){
        userAnswers[currentQuestion].selected=selectedOption;
        userAnswers[currentQuestion].isCorrect=iscorrect;
    }
    else{
        attempted++;
        userAnswers[currentQuestion]={
            question:q.question,
            selected:selectedOption,
            correct:q.answer,
            isCorrect:iscorrect
        };
    }
    
    if(iscorrect){
        score++;
        streak++;
        if(streak>beststreak){
            beststreak=streak;
        }
        if(streakEl){
            streakEl.textContent=streak;
            streakEl.parentElement.classList.add('streak-active');
        }
    }
    else{
        streak=0;
    }
}
function loadQuestion(){
    if (currentQuestion>=quizData.length){
        endQuiz();
        return;
    }
    clearInterval(timerInterval);
    timeleft=120;
    timeEl.textContent=timeleft;
    startTimer();
    
    const currentQuiz=quizData[currentQuestion];
    
    if (questionNumberEl){
        questionNumberEl.textContent=`Question ${currentQuestion+1} of ${quizData.length}`;
    }
    const progressPercent=((currentQuestion)/quizData.length)*100;
    if (progressFill){
        progressFill.style.width=`${progressPercent}%`;
    }

    questionEL.textContent=currentQuiz.question;
    optionEL.innerHTML='';
    clearFeedback();

    currentQuiz.options.forEach((option, index)=>{
        const button=document.createElement('button');
        button.classList.add('option');
        button.textContent=option;
        button.onclick=()=>handleOptionClick(button,index);
        optionEL.appendChild(button);
    });
    
    updateNavigationButtons();
    
    // Restore previous answer if exists
    const previousAnswer=userAnswers[currentQuestion];
    if(previousAnswer!==undefined && previousAnswer!==null){
        const buttons=optionEL.querySelectorAll('button');
        if(previousAnswer.selected!==null && previousAnswer.selected<buttons.length){
            buttons[previousAnswer.selected].classList.add('selected');
            optionEL.style.pointerEvents='none';
            buttons.forEach(btn=>btn.disabled=true);
        }
    }
}

function handleOptionClick(button,optionIndex){
    const isCorrect=optionIndex===quizData[currentQuestion].answer;
    lockoptions();
    button.classList.add(isCorrect?'correct':'incorrect');
    if (!isCorrect){
        const correctAnswerIndex=quizData[currentQuestion].answer;
        const buttons=optionEL.querySelectorAll('button');
        buttons.forEach((btn, idx)=>{
            if (idx===correctAnswerIndex){
                btn.classList.add('correct');
            }
        });
    }
    setfeedback(isCorrect);

    recordAnswer(optionIndex);
}

function startTimer(){
    timerInterval=setInterval(()=>{
        timeleft--;
        timeEl.textContent=timeleft;

        if (timeleft<=0){
            clearInterval(timerInterval);
            recordAnswer(null);
            currentQuestion++;
            loadQuestion();
        }
    },1000);
}

function updateNavigationButtons(){
    if(prevBtn){
        prevBtn.disabled=currentQuestion===0;
    }
    if(nextBtn){
        if(currentQuestion===quizData.length-1){
            nextBtn.textContent='Finish →';
        }
        else{
            nextBtn.textContent='Next →';
        }
    }
}

function goToPrevious(){
    if(currentQuestion>0){
        currentQuestion--;
        clearInterval(timerInterval);
        loadQuestion();
    }
}

function goToNext(){
    if(currentQuestion<quizData.length-1){
        currentQuestion++;
        clearInterval(timerInterval);
        loadQuestion();
    }
    else{
        endQuiz();
    }
}

function endQuiz(){
    clearInterval(timerInterval);
    questionEL.style.display='none';
    optionEL.style.display='none';
    if (feedbackEl)feedbackEl.style.display='none';
    const navButtons=document.querySelector('.navigation-buttons');
    if(navButtons)navButtons.style.display='none';
    resultEl.style.display='block';
    scoreEl.textContent=score;

    const total=quizData.length;
    const wrong=attempted-score;
    const unanswered=total-attempted;
    const percent=total===0?0:Math.round((score/total)*100);

    if(totalEl)totalEl.textContent=total;
    if(percentageEl)percentageEl.textContent=`${percent}%`;

    if (summaryEl){
        let label="Keep Going";
        if(percent>=90) label="Excellent";
        else if(percent>=75) label="Strong";
        else if(percent>=50) label="Good Start";

        summaryEl.textContent=`${label}: ${score}/${total} correct, ${wrong} wrong, ${unanswered} unanswered.`;
    }
    if (reviewEl){
        reviewEl.innerHTML='';

        const title=document.createElement('div');
        title.className='review-title';
        title.textContent='Review Answers';
        reviewEl.appendChild(title);

        quizData.forEach((q,index)=>{
            const attempt=userAnswers[index];
            const selected=attempt? q.options[attempt.selected]:null;
            const correct=q.options[q.answer];
            const iscorrect=attempt?attempt.isCorrect:false;

            const item=document.createElement('div');
            item.className=`review-item ${iscorrect ? 'is-correct':'is-incorrect'}`;

            const qEl=document.createElement('div');
            qEl.className='review-question';
            qEl.textContent=`${index+1}. ${q.question}`;

            const meta=document.createElement('div');
            meta.className='review-meta';

            const your=document.createElement('div');
            your.className='review-line';
            your.innerHTML=`<span class="review-label">Your Answer:</span><span class="review-answer">${selected || 'Unanswered'}</span>`;
            const right=document.createElement('div');
            right.className='review-line';
            right.innerHTML=`<span class="review-label">Correct Answer:</span><span class="review-answer">${correct}</span>`;

            const badge=document.createElement('span');
            badge.className=`badge ${iscorrect?'ok':(selected==null? 'na':'bad')}`;
            badge.textContent=iscorrect?'Correct':(selected==null?'Unanswered':'Incorrect');
                
            meta.appendChild(badge);
            meta.appendChild(your);
            meta.appendChild(right);

            item.appendChild(qEl);
            item.appendChild(meta);
            reviewEl.appendChild(item);
        });
    }
    restartBtn.style.display='block';
}

restartBtn.addEventListener('click',()=>{
    currentQuestion=0;
    score=0;
    attempted=0;
    userAnswers=[];
    timeleft=120;
    streak=0;
    beststreak=0;
    timeEl.textContent=timeleft;
    if(streakEl)streakEl.textContent='0';

    questionEL.style.display='block';
    optionEL.style.display='flex';
    if (feedbackEl)feedbackEl.style.display='block';
    const navButtons=document.querySelector('.navigation-buttons');
    if(navButtons)navButtons.style.display='flex';
    resultEl.style.display='none';
    restartBtn.style.display='none';

    if(summaryEl)summaryEl.textContent='';
    if(reviewEl)reviewEl.innerHTML='';

    loadQuestion();
});

prevBtn.addEventListener('click',()=>{
    goToPrevious();
});

nextBtn.addEventListener('click',()=>{
    goToNext();
});

loadQuestion();






















