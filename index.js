let sun = "sun",
    cloud = "cloud",
    rain = "rain",
    snow = "snow";

let input = document.querySelector('.input'),
    btn = document.querySelector('.btn'),
    out = document.querySelector('.out');

function weather(final) {


    // final = final.toLowerCase();

    if (final == sun) {
        out.innerHTML = sun;
    }
    else if (final == cloud) {
        out.innerHTML = cloud;
    }
    else if (final == rain) {
        out.innerHTML = rain;
    }
    else if (final == snow) {
        out.innerHTML = snow;
    }
    else {
        out.innerHTML = "error";
    }
}

btn.addEventListener("click", () => {
    weather(input.value);
});