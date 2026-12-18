/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un uso de CFDI (sin id, activo ni bloqueado).
 */
export interface s_RegimenFiscalCFDI 
{
   /**
    * Descripción del uso del CFDI
    */
   nombre?:string;

   /**
    * Clave del SAT del uso de CFDI
    */
   codigo_sat?:string;

   /**
    * Aplica para personas físicas
    */
   persona_fisica?:boolean;

   /**
    * Aplica para personas morales
    */
   persona_moral?:boolean;
}