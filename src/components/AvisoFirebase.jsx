function AvisoFirebase() {
  return (
    <div className="alert alert-warning" role="alert">
      <strong>Firebase no está configurado.</strong> Crea el archivo <code>.env</code> con las
      credenciales de tu proyecto y reinicia la aplicación.
    </div>
  );
}

export default AvisoFirebase;