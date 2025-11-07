function submitForm() {
    var cash = document.getElementById("cash").value;
    var selectedDrink = document.querySelector("input[name='drink']:checked");
    var message = "Insufficient cash. Please enter more.";
    var change = 0;

    if (selectedDrink) {
        var drinkPrice = getDrinkPrice(selectedDrink.value);
        if (cash >= drinkPrice) {
            message = "ありがとう!";
            change = cash - drinkPrice;
        }
    }

    showMessageAndChange(message, change);
}

function getDrinkPrice(drink) {
    // Implement logic to determine the price of the selected drink
    // Return the price in Yen
    if (drink === "Coca Cola") {
        return 150;
    } else if (drink === "Water") {
        return 100;
    } else if (drink === "Fanta") {
        return 200;
    } else if (drink === "Hot Coffee") {
        return 160;
    } else if (drink === "Black Coffee") {
        return 130;
    } else if (drink === "Pocari") {
        return 170;
    }
    return 0; // Default case, if drink not found
}

function showMessageAndChange(message, change) {
    var modalMessage = document.getElementById("modalMessage");
    var changeMessage = document.getElementById("changeMessage");

    modalMessage.textContent = message;
    changeMessage.textContent = "Change: " + change;

    var modal = document.getElementById("myModal");
    modal.style.display = "block";

    var closeBtn = document.getElementsByClassName("close")[0];
    closeBtn.onclick = function () {
        modal.style.display = "none";
    };

    window.onclick = function (event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    };
}
