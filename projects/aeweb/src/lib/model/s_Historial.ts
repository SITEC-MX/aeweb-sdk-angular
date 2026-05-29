/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un lugar de ruta (sin id, activo ni bloqueado).
 */
export interface s_Historial 
{
   /**
    * Tiempo cuando ocurrió la acción
    */
   tiempo?:number;

   /**
    * Tipo del Elemento sobre el que ocurrió la acción
    */
   elemento?:number;

   /**
    * Acción ocurrida sobre el Elemento.
    */
   accion?:number;

   /**
    * ID del Elemento sobre el que ocurrió la acción.
    */
   elemento_id?:number;

   /**
    * Información adicional sobre la acción.
    */
   info?:string;
}