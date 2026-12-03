var button = document.querySelectorAll("button");

for(let i =0;i<button.length;i++){
    button[i].addEventListener("click", function(){
        switch(i){
            case 0:
                alert("This is Green");
                break;
            case 1:
                alert("This is Red");
                break;
            case 2:
                alert("This is Yellow");
                break;
            case 3:
                alert("This is Blue");
                break;
            default:
                alert("Not a button");

        }
    })
}