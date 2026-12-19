const guessInput=document.getElementById('guess');
if(guessInput)
    {
        let secret=Math.floor(Math.random()*100)+1,tries=0,done=false,best=Number(localStorage.getItem('bestAttempt'))||null;
        const guessButton=document.getElementById('guessButton'), again=document.getElementById('playAgain'), feedback=document.getElementById('currentAttempt'), triesOut=document.getElementById('tries'), bestOut=document.getElementById('bestAttempt');
        function showBest()
            {
                bestOut.textContent=best===null?'—':best;
            }
        function check()
        {
            if(done)
                return;
            const raw=guessInput.value.trim(), guess=Number(raw);
            if(!raw||!Number.isInteger(guess)||guess<1||guess>100)
                {
                    feedback.textContent='Please enter a number from 1 to 100.';
                    return;
                }
                let message;
            if(guess>secret)
                {
                    message='Too high - try again!';
                        tries++;
                }
            else if(guess<secret)
                {
                    message='Too low - try again!';
                    tries++;
                }
            else
                {
                    message='You got it! The answer was '+secret;
                    tries++;
                    done=true;
                    if(best===null||tries<best)
                        {
                            best=tries;
                            localStorage.setItem('bestAttempt', String(best));
                            showBest();
                        }
                    again.hidden=false;
                    guessInput.disabled=true;
                    guessButton.disabled=true;
                }
                feedback.textContent=message;
                triesOut.textContent=tries;
        }
        function restart()
            {
                secret=Math.floor(Math.random()*100)+1;
                tries=0;
                done=false;
                feedback.textContent='';
                triesOut.textContent='0';
                guessInput.value='';
                guessInput.disabled=false;
                guessButton.disabled=false;
                again.hidden=true;
                guessInput.focus();
            }
            guessButton.addEventListener('click',check);
            again.addEventListener('click',restart);
            guessInput.addEventListener('keydown', e=>
                {
                    if(e.key==='Enter')
                        check();
                });
            showBest();
    }