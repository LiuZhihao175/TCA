window.onload = function() {
    var canvas = document.getElementById("faceCanvas");
    var ctx = canvas.getContext("2d");
    var facePicker = document.getElementById("faceColor");
    var bgPicker = document.getElementById("bgColor");
    var smileSlider = document.getElementById("angle");
    
    var faceColor = "#FFD700";
    var bgColor = "#FFFFFF";
    var smileAngle = 30;
    
    if (localStorage.faceColor) {
        faceColor = localStorage.faceColor;
        facePicker.value = faceColor;
    }
    
    if (localStorage.bgColor) {
        bgColor = localStorage.bgColor;
        bgPicker.value = bgColor;
    }
    
    if (localStorage.smileAngle) {
        smileAngle = parseInt(localStorage.smileAngle);
        smileSlider.value = smileAngle;
    }
    
    function drawFace() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.beginPath();
        ctx.arc(150, 150, 100, 0, Math.PI * 2);
        ctx.fillStyle = faceColor;
        ctx.fill();
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(110, 120, 12, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(190, 120, 12, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill();
    
        var mouthY = 175;
        var mouthWidth = 60;
        var curveDepth = 3 + (smileAngle - 30) * 0.2;
        
        ctx.beginPath();
        ctx.moveTo(150 - mouthWidth/2, mouthY);
        ctx.quadraticCurveTo(
            150, mouthY + curveDepth,
            150 + mouthWidth/2, mouthY
        );
        
        ctx.lineWidth = 4;
        ctx.strokeStyle = "black";
        ctx.stroke();
    }
    
    facePicker.oninput = function() {
        faceColor = this.value;
        localStorage.faceColor = faceColor;
        drawFace();
    };
    
    bgPicker.oninput = function() {
        bgColor = this.value;
        localStorage.bgColor = bgColor;
        drawFace();
    };
    
    smileSlider.oninput = function() {
        smileAngle = parseInt(this.value);
        localStorage.smileAngle = smileAngle;
        drawFace();
    };
    
    drawFace();
};