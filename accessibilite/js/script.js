const myBtnDys=document.getElementById('btn-dys');
const myBody=document.querySelector('body');

    
        myBtnDys.addEventListener('click', () => {
            
            
                myBody.classList.toggle('dysClass');
                myBtnDys.classList.toggle('activer');
   
         
            }
        );
    
