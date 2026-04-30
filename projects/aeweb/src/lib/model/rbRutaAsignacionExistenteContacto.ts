/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { rbRutaAsignacionExistenteDocumento } from "./rbRutaAsignacionExistenteDocumento";

/**
 * Encapsula la información enviada para modificar un contacto de asignación de ruta.
 */
export interface rbRutaAsignacionExistenteContacto 
{
   contacto_id?:number;

   documentos?:rbRutaAsignacionExistenteDocumento[];
}