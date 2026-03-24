// Ocultar y mostrar la lista
$("#boton_ocultar").click(function() {
    if ($("#contenedor_lista").is(":visible")) {
        $("#boton_ocultar").text("Mostrar Lista");
    } else {
        $("#boton_ocultar").text("Ocultar Lista");
    }
    $("#contenedor_lista").toggle();
});

// Agregar un nuevo elemento a la lista
$("#boton_agregar").click(function() {
    nuevo_item = "Elemento " + ($("#lista li").length + 1);
    $("#lista").append("<li>" + nuevo_item + "</li>");
});

// Cambiar el color de un elemento aleatorio de la lista
$("#boton_cambiar_color").click(function() {
    $("#lista li").css("color", "black");
    item = Math.floor(Math.random() * ($("#lista li").length));
    $("#lista li")[item].style.color = "red";
});