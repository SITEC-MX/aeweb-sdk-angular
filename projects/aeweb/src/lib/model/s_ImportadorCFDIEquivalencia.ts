/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de una equivalencia de la herramienta ImportadorCFDI del módulo Contabilidad (sin id, activo ni bloqueado).
 */
export interface s_ImportadorCFDIEquivalencia 
{
   /**
    * ID del proveedor de la herramienta ImportadorCFDI del módulo Contabilidad
    */
   proveedor_id?:number;

   /**
    * ID de la presentación
    */
   presentacion_id?:number;

   /**
    * no_identificacion en XML
    */
   no_identificacion?:string;

   /**
    * descripcion en XML
    */
   descripcion?:string;

   /**
    * Factor entre entrada y salida
    */
   factor_entrada?:number;
}