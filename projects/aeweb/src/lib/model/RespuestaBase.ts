/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de cualquier respuesta de la API.
 */
export interface RespuestaBase 
{
   /**
    * Código de resultado de la solicitud. 1 es éxito, cualquier otro código es error.
    */
   estado:number;

   /**
    * Descripción del código de resultado
    */
   mensaje:string;
}