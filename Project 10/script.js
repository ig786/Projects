const form = document.querySelector('form')
const answer = {
    q1:"Selects the first <form> element in the DOM",
    q2:"Prevents the form from submitting and reloading the page",
    q3:"element.remove()",
    q4:"element.style.textDecoration = 'line-through'",
    q5:'To remove leading and trailing spaces from the input'
}

form.addEventListener('submit',(e)=>{
    e.preventDefault()

    const data = new FormData(form)
    let finalScore = 0;

    for(let[name,value] of data.entries()){
        console.log(name); 
        if(answer[name]==value){
            finalScore++
        }       
    }
    document.getElementById("out").textContent = `Your score is ${finalScore} out of 5`
    form.reset();
})