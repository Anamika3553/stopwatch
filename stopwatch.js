var x=y=z=0

var state = false
var myInterval  

function start_timer(){
    x=y=z=0
    state = false
    myinterval = setInterval(mytimer, 10)
    start = document.getElementById('btn1')
    start.disabled = true
}
function mytimer(){
 x = x+1
    if (x===100){
        x=0
        y = y+1
        if(y===60){
            z = z+1
            y = 0
            if(z===60){
                x=y=z=0
            }

        }
    }
    document.getElementById('result').innerHTML = 
    `<h1>`+String(z).padStart(2,'0')+':'+String(y).padStart(2,'0')+`</h1>`
}

function pouse_timer(){
    state = !state
    if(state===true){
        // stop the timrer
        clearInterval(myInterval)
    }
   else{
    // pouse the timer
    myInterval = setInterval(mytimer, 10)

   }
}

function clear_timer(){
    clearInterval(myinterval)
    x=y=z=0
    state = false
    document.getElementById('result').innerHTML = 
    `<h1>`+String(z).padStart(2,'0')+':'+String(y).padStart(2,'0')+`</h1>`

}