const form = document.querySelector('form')

form.addEventListener('submit',(e)=>{
    const Boy = document.getElementById("Boy")
    const Girl = document.getElementById("Girl")
    const len1 = Boy.value.length;
    const len2 = Girl.value.length;
    const result = Math.pow(len1+len2,3)%101;
    document.querySelector('h2').textContent = `Result: ${result}`
    e.preventDefault()
    form.reset()
})