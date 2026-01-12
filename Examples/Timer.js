var span = document.getElementById("span");
var count = 60;
var pauseBtn = document.getElementById("pause");
var resetBtn = document.getElementById("reset");

var set = setInterval(() => {
    span.innerHTML = `<h1>${count--}</h1>`;
    if (count == 0) {
        clearInterval(set);
        count = 60;
        pauseBtn.innerHTML = "";
        resetBtn.style.cssText = `
            margin-left:-50px;
            font-size:150px;
        `;
    }
}, 1000);

var pause = () => {
    clearInterval(set);
    pauseBtn.innerHTML = ""; 
    resetBtn.style.cssText = `
        margin-left:-50px;
        font-size:150px;
    `;
}

var reset = () => {
    clearInterval(set);
    count = 60;

    pauseBtn.innerHTML = `<i class="bi bi-pause-fill" id="pause"></i>`;
    resetBtn.style.cssText = `
        margin-left:0px;
        font-size:initial;
    `;

    span.innerHTML = `<h1>60</h1>`;
    set = setInterval(() => 
        {
        span.innerHTML = `<h1>${count--}</h1>`;
        if (count == 0) {
        clearInterval(set);
        count = 60;
        pauseBtn.innerHTML = "";
        resetBtn.style.cssText = `
            margin-left:-50px;
            font-size:150px;
        `;
    }
    }, 1000);
}
