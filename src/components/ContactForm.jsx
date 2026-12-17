import { brand, services } from "../data.js";
import { Arrow } from "./UI.jsx";

const fieldClass = "w-full rounded-none border border-piedra-100/25 bg-oliva-900 px-4 py-3 text-base text-piedra-50 outline-none focus:border-terra-300";

export default function ContactForm() {
  const openEmail = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const read = (field) => fields.get(field).trim();
    const subject = `Propuesta para MORPHE Studio de ${read("marca").replace(/[\r\n]+/g, " ")}`;
    const body = [
      `Nombre: ${read("nombre")}`,
      `Correo: ${read("correo")}`,
      `Marca: ${read("marca")}`,
      `Servicio: ${read("servicio")}`,
      "",
      read("mensaje"),
    ].join("\r\n");

    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={openEmail} className="grid gap-5" aria-describedby="contacto-ayuda">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-piedra-200">
          Nombre
          <input name="nombre" autoComplete="name" maxLength={100} required className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm text-piedra-200">
          Correo
          <input name="correo" type="email" autoComplete="email" maxLength={150} required className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm text-piedra-200">
          Nombre de tu marca
          <input name="marca" autoComplete="organization" maxLength={100} required className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm text-piedra-200">
          Servicio de interés
          <select name="servicio" defaultValue="" required className={fieldClass}>
            <option value="" disabled>Selecciona un servicio</option>
            {services.map(({ id, name }) => <option key={id} value={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm text-piedra-200">
        Mensaje
        <textarea name="mensaje" rows={4} maxLength={1200} required className={fieldClass} />
      </label>
      <div>
        <button type="submit" className="btn btn-solid">
          Preparar propuesta <Arrow className="h-4 w-4" />
        </button>
        <p id="contacto-ayuda" className="mt-3 text-xs leading-relaxed text-piedra-300">
          Se abrirá un borrador en tu aplicación de correo.
        </p>
      </div>
    </form>
  );
}
