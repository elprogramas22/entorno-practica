fetch("http://localhost:3000/config")
    .then(res => res.json())
    .then(data => {
        document.getElementById("modo").textContent = "Modo: " + data.modo;
        document.getElementById("version").textContent = "Versión: " + data.version;

        if (data.modo === "dark") {
            document.body.style.backgroundColor = "black";
            document.body.style.color = "white";
        }
    });
