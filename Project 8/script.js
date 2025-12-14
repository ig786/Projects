 const body = document.querySelector('body')

 body.addEventListener('click',(e)=>{
    // console.log(e.clientX,e.clientY);

    const circleElement = document.createElement("div");
    circleElement.classList.add("circle");
    circleElement.textContent = "HI"

    const color = ['red','blue','green','orange',"purple",'pink']
    circleElement.style.backgroundColor = color[Math.floor(Math.random()*6)]

    const arr = [
  "مرحبا",
  "नमस्ते",
  "નમસ્તે",
  "नमस्ते",
  "नमस्कार",
  "Hallo",
  "سلام",
  "Hola",
  "Hi"
];

       circleElement.textContent = arr[Math.floor(Math.random()*9)];
console.log(arr);

    circleElement.style.top = `${e.clientY-25}px`
    circleElement.style.left = `${e.clientX-25}px`

    body.append(circleElement)
    setTimeout(()=>{
        circleElement.remove()
    },5000)
 })