document.querySelectorAll('button').forEach(button => {
    button.addEventListener("click", function(){
        document.body.classList.toggle("popup--aberto")
    })
})