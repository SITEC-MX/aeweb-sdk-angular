/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { ContactoComunicacion } from "./ContactoComunicacion";

/**
 * Encapsula la información de la respuesta para obtener las comunicaciones de un contacto
 */
export interface RespuestaComunicacionesContacto extends RespuestaBase
{
   resultado:ContactoComunicacion[];
}