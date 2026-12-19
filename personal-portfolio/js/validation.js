const form=document.getElementById('contactForm');
if(form)
    {
        const status=document.getElementById('formStatus');
        form.addEventListener('submit',e=>
            {
                e.preventDefault();
                const fields=[['contactName','nameError','Please enter your name.']
                ,['contactEmail','emailError','Please enter a valid email address.']
                ,['contactSubject','subjectError','Please enter a subject.']
                ,['contactMessage','messageError','Please enter a message.']];
                let valid=true;
                fields.forEach(([id,errorId,message])=>
                    {
                        const input=document.getElementById(id) ,error=document.getElementById(errorId) ,value=input.value.trim() ,emailOk=id!=='contactEmail'||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                        if(!value||!emailOk)
                            {
                                error.textContent=message;valid=false;
                            }
                        else error.textContent='';
                    });
                if(valid)
                    {
                        status.textContent='Your message has been received!';
                        form.reset();
                    }
                else status.textContent='Please correct the highlighted fields.';
            });
    }