const inputRef = document.querySelectorAll('[name="color"]');
console.log(inputRef);
inputRef.forEach((item) => {
    console.log(item.checked);
    if(item.checked){
        console.log(item.value);
        document.body.style.backgroundColor = item.value;
    }
    item.addEventListener("change", )
})