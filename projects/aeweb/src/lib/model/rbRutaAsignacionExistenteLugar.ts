/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { rbRutaAsignacionExistenteContacto } from "./rbRutaAsignacionExistenteContacto";

/**
 * Encapsula la información enviada para modificar un lugar de asignación de ruta.
 */
export interface rbRutaAsignacionExistenteLugar 
{
   dia?:number;

   lugar_id?:number;

   contactos?:rbRutaAsignacionExistenteContacto[];
}