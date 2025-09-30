

document.getElementById("fromField").addEventListener("click", function () {

    let select = document.createElement("select");
    select.className = "form-select";
    select.size = 7;

    select.innerHTML = `    <option selected>select</option>
        <option value="Tirupat">Tirupat</option>
        <option value="Delhi">Delhi</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Chennai">Chennai</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Kolkata">Kolkata</option>
        <option value="Goa">Goa</option>
        `;
    this.innerHTML = "";
    this.appendChild(select);

    select.addEventListener("change", () => {
        this.innerHTML = `<span class="highlight">${select.value}</span>`;
    });



});


document.getElementById("toField").addEventListener("click", function () {

    let method = document.createElement("select");
    method.className = "form-select";
    method.size = 8;
    method.innerHTML = `<option selected> select</option>

        <option value="Salem">Salem</option>
        <option value="Delhi">Delhi</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Chennai">Chennai</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Kolkata">Kolkata</option>
        <option value="Goa">Goa</option>
        <option value="Madurai">Madurai</option>
        <option value="Tirupat">tirupat</option>
        `;
    this.innerHTML = "";
    this.appendChild(method);

    method.addEventListener("change", () => {
        this.innerHTML = `<span class="highlight">${method.value}</span>`;
    });

});

document.getElementById("travelTo").addEventListener("click", function () {

    let pass = document.createElement("select")
    pass.className = "form-select";
    pass.size = 9;
    pass.innerHTML = `<option selected > select </option>
           
                   <option value="1 Passenger">1</option>
        <option value=" 2 Passengers">2</option>
        <option value="3 Passengers">3</option>
        <option value=" 4 Passengers">4</option>
        <option value="5 Passengers">5</option>
        <option value="6 Passengers">6</option>
        <option value="7 Passengers">7</option>
        <option value="8 Passengers">8</option>
        <option value="9 Passengers">9</option>
      
             `;
    this.innerHTML = "";
    this.appendChild(pass);

    pass.addEventListener("change", () => {
        this.innerHTML = `<span class="highlight">${pass.value}</span> `;
    });

});


document.getElementById("toDate").addEventListener("click", function () {

    if (this.querySelector('input[type="date"]')) return;

    let date = document.createElement("input");
    date.type = "date";

    date.addEventListener("click", function (ev) { ev.stopPropagation(); });

    this.innerHTML = "";
    this.appendChild(date);

    date.focus();
    if (typeof date.showPicker === "function") {
        date.showPicker();
    }
    date.addEventListener("change", () => {
        this.innerHTML = `<span class="highlight">${date.value}</span>`;
    });
})

document.getElementById("fromTo").addEventListener("click", function () {

    if (this.querySelector('input[type="date"]')) return;

    let date = document.createElement("input");
    date.type = "date";

    date.addEventListener("click", function (ev) { ev.stopPropagation(); });

    this.innerHTML = "";
    this.appendChild(date);

    date.focus();
    if (typeof date.showPicker === "function") {
        date.showPicker();
    }
    date.addEventListener("change", () => {
        this.innerHTML = `<span class="highlight">${date.value}</span>`;
    });
})


