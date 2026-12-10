# Seguridad

Finca Cafetera maneja registros privados de fincas. Si encuentras una
vulnerabilidad, repórtala de forma privada al autor, **Lucas Mateo Tabares
Franco**, antes de publicarla: abre un aviso de seguridad privado en este
repositorio (Security → Report a vulnerability) o escribe al correo de
contacto publicado en la aplicación.

Reglas del proyecto:

- Ningún secreto en git: claves de servicio, tokens y archivos `.env`
  reales viven fuera del repositorio (ver `.env.example`, solo nombres).
- Cada tabla de finca está protegida por RLS y acotada a su propietario.
- Los registros de invitado viven solo en el dispositivo y nunca se envían
  a las cuentas sin confirmación explícita.
