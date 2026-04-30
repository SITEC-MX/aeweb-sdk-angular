/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { ImportadorCFDIValidacionEmisor } from "./ImportadorCFDIValidacionEmisor";
import { ImportadorCFDIValidacionMoneda } from "./ImportadorCFDIValidacionMoneda";
import { ImportadorCFDIValidacionFormaPago } from "./ImportadorCFDIValidacionFormaPago";
import { ImportadorCFDIValidacionDetalle } from "./ImportadorCFDIValidacionDetalle";

export interface nd_pResultadoRespuestaImportadorCFDIValidacion 
{
   hay_error?:boolean;

   factura_importada?:boolean;

   emisor?:ImportadorCFDIValidacionEmisor;

   moneda?:ImportadorCFDIValidacionMoneda;

   formapago?:ImportadorCFDIValidacionFormaPago;

   detalles?:ImportadorCFDIValidacionDetalle[];

   proveedor_id?:number;
}