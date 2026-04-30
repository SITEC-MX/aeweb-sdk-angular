/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula el listado de resultados de un módulo.
 */
export interface ResultadoModulo 
{
   /**
    * Valor enviado en el parámetro _
    */
   _:number;

   /**
    * Total de registros existentes en el módulo.
    */
   total:number;

   /**
    * Total de registros que cumplen con el filtro especificado.
    */
   filtrados:number;
}