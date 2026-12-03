$(document).ready(function() {

    // Haetaan aikaisemmin tallennetut tehtävät
    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    let currentFilter = "all";

    render();

    // Toiminto 1: Uuden tehtävän lisääminen
    $("#todoForm").on("submit", function(e) {

        e.preventDefault();

        const text = $("#taskInput").val().trim();

        if (text.length < 3) {
            $("#error").text("Kirjoita vähintään 3 merkkiä.");
            $("#taskInput").addClass("error");
            return;
        }

        $("#error").text("");
        $("#taskInput").removeClass("error");

        todos.push({
            text: text,
            done: false
        });

        save();

        $("#taskInput").val("");

    });


    // Tehtävien näyttäminen
    function render() {

        $("#todoList").empty();

        let activeCount = 0;

        todos.forEach(function(todo, index) {

            if (!todo.done) {
                activeCount++;
            }

            if (currentFilter === "active" && todo.done) return;
            if (currentFilter === "done" && !todo.done) return;

            // Luodaan uusi tehtävä jQueryllä
            let li = $("<li></li>");

            if (todo.done) {
                li.addClass("done");
            }

            let span = $("<span></span>").text(todo.text);

            let buttons = $("<div></div>").addClass("task-buttons");

            // Toiminto 2: Tehtävän merkitseminen tehdyksi
            let doneBtn = $("<button>✔</button>");

            doneBtn.on("click", function() {

                todo.done = !todo.done;

                save();

            });

            // Toiminto 3: Tehtävän poistaminen
            let deleteBtn = $("<button>🗑</button>");

            deleteBtn.on("click", function() {

                todos.splice(index, 1);

                save();

            });

            buttons.append(doneBtn);
            buttons.append(deleteBtn);

            li.append(span);
            li.append(buttons);

            $("#todoList").append(li);

        });

        $("#counter").text(activeCount);

    }


    // Toiminto 4: Tehtävien tallentaminen localStorageen
    function save() {

        localStorage.setItem("todos", JSON.stringify(todos));

        render();

    }


    // Toiminto 5: Tehtävien suodattaminen

    $("#showAll").on("click", function() {

        currentFilter = "all";

        render();

    });

    $("#showActive").on("click", function() {

        currentFilter = "active";

        render();

    });

    $("#showDone").on("click", function() {

        currentFilter = "done";

        render();

    });

});
