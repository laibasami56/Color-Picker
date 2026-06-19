
function picker(){
    let ColorPicker = document.getElementById('ColorPicker');
        let colorCode = document.getElementById('colorCode');
    let box = document.getElementById('box');

    let selectedColor = ColorPicker.value ;
    colorCode.textContent = selectedColor ;
    box.style.backgroundColor = selectedColor ;

}