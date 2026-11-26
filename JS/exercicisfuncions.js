/*Escriu un script que contingui una funció a la qual se li passa com a paràmetre un nombre enter i retorna com a resultat una cadena de text que indica si el número és parell o imparell. Mostra per pantalla el resultat retornat per la funció*/
function parellSenar(nombre) {
  if (nombre % 2 === 0) {
    return "El nombre és parell";
  }
  return "El nombre és senar";
}