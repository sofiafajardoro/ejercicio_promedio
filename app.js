window.alert("A continuación ingrese tres números para calcular el promedio del alumno");
var nota1 = parseFloat(window.prompt("Ingrese Nota 1:"));
var nota2 = parseFloat(window.prompt("Ingrese Nota 2:"));
var nota3 = parseFloat(window.prompt("Ingrese Nota 3:"));

promedio = (nota1 + nota2 + nota3) / 3;

if (promedio>= 6.0) {
    document.writeln("Excelente! Tienes promedio " + promedio.toFixed(1));
} else if (promedio < 6.0 && promedio >= 5.0) {
    document.writeln("Tienes promedio " + promedio.toFixed(1) + ". Sigue adelante, puedes mejorar!");
}  else if (promedio >= 4.0 && promedio < 5.0) {
    document.writeln("Tienes promedio " + promedio.toFixed(1) + ". Debes esforzarte más");
}
else
    document.writeln("Has reprobado con promedio " + promedio.toFixed(1) + ". Continua intentándolo!");
