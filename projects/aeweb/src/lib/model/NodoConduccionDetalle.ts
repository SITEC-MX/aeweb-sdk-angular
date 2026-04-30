/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información del detalle de un reporte de conducción.
 */
export interface NodoConduccionDetalle 
{
   fecha:string;

   latitud:number;

   longitud:number;

   velocidad:number;

   evento?:number;
}