/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un nodo de resumen cobros por aplicar.
 */
export interface NodoResumenCobrosPorAplicar 
{
   /**
    * ID del documento que tiene cobros por aplicar
    */
   documentoporpagar_id:number;

   /**
    * Folio del documento con cobros por aplicar
    */
   folio:string;

   /**
    * Importe a aplicar
    */
   total:number;
}