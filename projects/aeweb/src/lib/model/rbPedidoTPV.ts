/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
import { rbPedidoDetalleTPV } from "./rbPedidoDetalleTPV";
import { rbDocumentoRequisito } from "./rbDocumentoRequisito";

/**
 * Encapsula la información de un pedido en TPV
 */
export interface rbPedidoTPV 
{
   referencia:string;

   contacto_id:number;

   fecha:string|Fecha;

   /**
    * Arreglo con los registros del módulo
    */
   detalles:rbPedidoDetalleTPV[];

   comentarios?:string;

   compromiso?:string;

   firma?:string;

   latitud?:number;

   longitud?:number;

   autorizacion_id?:number;

   requisitos?:rbDocumentoRequisito[];
}