$(document).ready(function () {

    // masquer sections au démarrage
    verifierSections();

    // Ajouter tâche
    $("#addTaskBtn").click(function () {

        const taskText = $("#taskInput").val().trim();

        if (taskText === "") {

            alert("Veuillez entrer une tâche");

            return;
        }

        ajouterTache(taskText, false);

        $("#taskInput").val("");

    });

});


// Ajouter une tâche
function ajouterTache(text, completed) {

    const li = $("<li class='task-item'></li>");

    li.text(text);

    // tâche terminée
    if (completed) {

        li.addClass("done");

        $("#doneList").append(li);

    } else {

        $("#todoList").append(li);
    }

    refreshLists();

    // Swipe LEFT = changer état
    li.on("swipeleft", function () {

        toggleTask($(this));

    });

    // Swipe RIGHT = supprimer
    li.on("swiperight", function () {

        const task = $(this);

        // animation jQuery Mobile
        task.addClass("ui-screen-hidden");

        task.slideUp(300, function () {

            task.remove();

            refreshLists();

        });

    });

}


// Basculer état
function toggleTask(task) {

    if (task.hasClass("done")) {

        task.removeClass("done");

        $("#todoList").append(task);

    } else {

        task.addClass("done");

        $("#doneList").append(task);
    }

    refreshLists();

}


// Refresh + vérification sections
function refreshLists() {

    $("#todoList").listview().listview("refresh");

    $("#doneList").listview().listview("refresh");

    verifierSections();

}


// Afficher / masquer sections
function verifierSections() {

    const nbTodo = $("#todoList li").length;

    const nbDone = $("#doneList li").length;


    // EN COURS
    if (nbTodo === 0) {

        $("#sectionTodo").hide();

    } else {

        $("#sectionTodo").show();
    }


    // TERMINE
    if (nbDone === 0) {

        $("#sectionDone").hide();

    } else {

        $("#sectionDone").show();
    }

}