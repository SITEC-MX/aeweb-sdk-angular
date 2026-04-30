/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de una definición de comisión (sin id, activo ni bloqueado).
 */
export interface s_ComisionDefinicion 
{
   /**
    * Nombre de la comisión
    */
   nombre?:string;

   /**
    * Configuración de clientes en los que aplica la comisión
    */
   clientes_aplicables?:number;

   /**
    * Configuración de grupos de presentaciones en los que aplica la comisión
    */
   grupos_aplicables?:number;
}