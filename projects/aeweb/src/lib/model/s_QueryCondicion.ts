/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula una condición de filtrado en las llamadas a /query
 */
export interface s_QueryCondicion 
{
   /**
    * Campo por el que se filtrará o nombre del grupo de condiciones
    */
   campo:string;

   /**
    * Operador contra el que se comparará el valor del campo y el valor proporcionado
    */
   operador?:number;

   /**
    * Valor a comparar
    */
   valor?:string;

   /**
    * Tipo de lógica con el que se concatenará esta condición a las demás. Si no se especifica se asume FDW_DATO_BDD_LOGICA_Y
    */
   concatenador?:number;
}