function compare(){
    let  = document.getElementById('text');

    // consol.log
    let t = parseFloat(document.getElementById('T').value) || 0;
    let p = parseFloat(document.getElementById('P').value) || 0;
    let g = parseFloat(document.getElementById('G').value) || 0;

    let total = t + p + g;

    alert("Total:%" + total);
    console.log("Total:%", total);
    return total;
}