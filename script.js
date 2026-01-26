const inputRef = document.querySelectorAll('[name="color"]');
console.log(inputRef);
inputRef.forEach((item) => {
  console.log(item.checked);
if(item.checked){
    console.log(item.value);
    document.body.style.backgroundColor = item.value;
}
  item.addEventListener("change", (event) => {
    console.log(event.currentTarget.value);
    document.body.style.backgroundColor = event.currentTarget.value;
  });
});

//2
const inputEl = document.querySelector("#name-input");
const spanRef = document.querySelector("#name-output");
inputEl.addEventListener("input", (event) => {
  // console.log(event);
  //console.log(event.currentTarget);
  console.log(event.currentTarget.value);
  spanRef.textContent = event.currentTarget.value;
  if(event.currentTarget.value.length === 0){
    spanRef.textContent = "незнайомець"
  } 
});


//3
 
const validateInpute = document.querySelector("#validation-input")
validateInpute.addEventListener("input", (event)=>{
const value = String(event.currentTarget.value.length);
const needing = event.currentTarget.dataset.length;
console.log(value);
validateInpute.classList.remove("valid", "invalid")
if(value === needing){
    event.currentTarget.classList.add("valid");
}
else {
    
    event.currentTarget.classList.add("invalid")
}
})

const sizeInput = document.querySelector("#font-size-control")
const textRef = document.querySelector("#text")
sizeInput.addEventListener("input", (event) => {
 console.log(event.currentTarget.value);
 textRef.style.fontSize = event.currentTarget.value + "px";
})
