/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
export interface ExpedienteContactoInformacion 
{
   /**
    * Nombre del archivo del expediente
    */
   nombre:string;

   /**
    * Valor del campo adicional
    */
   archivo_url:string;

   archivo_fecha:string|Fecha;
}