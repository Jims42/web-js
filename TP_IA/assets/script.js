const myBtnValid=document.querySelector('.btn-valid');
const myForm=document.querySelector('form');
const myList=document.getElementById('listLivre')

const myTitre=document.getElementById('TLivre');
const myAuteur=document.getElementById('AName');
const myStatus=document.getElementById('status');


myForm.addEventListener('submit',(event)=>{
    event.preventDefault();

    console.log(`titre = ${myTitre.value}`);
    console.log(`auteur = ${myAuteur.value}`);
    console.log(myStatus.value);

    
    myForm.reset();
})