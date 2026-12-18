/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { ContactoExpediente } from "./ContactoExpediente";

/**
 * Encapsula la información de la respuesta para obtener los expedientes de un contacto
 */
export interface RespuestaExpedientesContacto extends RespuestaBase
{
   resultado:ContactoExpediente[];
}