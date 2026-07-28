let sun = "sun",
    cloud = "cloud",
    rain = "rain",
    snow = "snow";

let input = document.querySelector('.input'),
    btn = document.querySelector('.btn'),
    out = document.querySelector('.out');

function weather(final) {
    final = final.toLowerCase(); // normalize input
    if (final === sun) out.innerHTML = sun;
    else if (final === cloud) out.innerHTML = cloud;
    else if (final === rain) out.innerHTML = rain;
    else if (final === snow) out.innerHTML = snow;
    else out.innerHTML = "error";
}

// Press Enter triggers button click
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    btn.click();
  }
});

// Button click runs weather check
btn.addEventListener("click", () => {
    weather(input.value);
});
