const form = document.getElementById('scheme-form')
const colorPicker = document.getElementById('color-picker')
const modeSelect = document.getElementById('mode-select')
const colorsEl = document.getElementById('colors')
const hexCodesEl = document.getElementById('hex-codes')

form.addEventListener("submit", e => {
    e.preventDefault()
    updateColorScheme()
})

document.addEventListener("click", e => {
    const hex = e.target.dataset.hex
    if (!hex) return
    navigator.clipboard.writeText(hex)
    const copiedHexCodeEl = document.querySelector(`div.hex-code[data-hex='${hex}']`)
    copiedHexCodeEl.innerHTML = "Copied!"
    setTimeout( ()=> copiedHexCodeEl.innerHTML = hex, 1000)
})

function updateColorScheme(){
    const fetchURL = `https://www.thecolorapi.com/scheme?hex=${colorPicker.value.slice(1)}&mode=${modeSelect.value}&count=5`
    fetch(fetchURL)
        .then(res => res.json())
        .then(data => {
            renderColors(data.colors)
        })
}

function renderColors(schemeColors){
    let colors = ``
    let hexCodes = ``
    let colorHexValue = ""
    for(let c of schemeColors){
        colorHexValue = c.hex.value
        colors += `<div class="color" style="background:${colorHexValue}" data-hex="${colorHexValue}"></div>`
        hexCodes += `<div class="hex-code" data-hex="${colorHexValue}">${colorHexValue}</div>`
    }
    colorsEl.innerHTML = colors
    hexCodesEl.innerHTML = hexCodes
}

updateColorScheme()