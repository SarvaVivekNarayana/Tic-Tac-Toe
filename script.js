let boxes = document.querySelectorAll(".box");
let btn = document.querySelector("#reset");
let para = document.querySelector("#para");
let winpatterns = [[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]];
let turnX = true;
boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if (turnX===true) {
            box.innerText="X";
            turnX=false;
        }
        else {
            box.innerText="O";
            turnX=true;
        }
        box.disabled=true;
        checkWinner();
    });
});
const checkWinner = ()=> {
    for (let pattern of winpatterns) {
        let v1 = boxes[pattern[0]].innerText;
        let v2 = boxes[pattern[1]].innerText;
        let v3 = boxes[pattern[2]].innerText;
        if (v1!=="" && v2!=="" && v3!=="") {
            if (v1===v2 && v2===v3) {
                for (let box of boxes) {
                box.disabled = true;
            }
            para.innerText = v1 + " wins!";
        }
        }
    }
};
btn.addEventListener("click", () => {
    for (box of boxes) {
        box.innerText = "";  
        box.disabled=false;     
    }
    para.innerText = "";
    turnX=true;

});
