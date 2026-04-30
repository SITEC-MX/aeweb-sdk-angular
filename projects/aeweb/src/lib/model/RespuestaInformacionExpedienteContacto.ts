/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { ExpedienteContactoInformacion } from "./ExpedienteContactoInformacion";

/**
 * Encapsula la información de la respuesta al agregar o modificar expediente de contacto
 */
export interface RespuestaInformacionExpedienteContacto extends RespuestaBase
{
   resultado:ExpedienteContactoInformacion;
}