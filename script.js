

function temperature(){
    const celsius = document.getElementById('celsius').value
    const result = (celsius * 9 / 5) + 32;
     document.getElementById('fahrenheit').value = result

    
}

function weight() {
    const kilo = document.getElementById('kilo').value
    const result = kilo * 2.2;
    document.getElementById('pounds').value = result

}

function distance() {
    const km = document.getElementById('km').value
    const result = km * 0.62137
    document.getElementById('miles').value = result

}

