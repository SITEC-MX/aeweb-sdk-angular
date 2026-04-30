/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { TipoDocumentoTransferencia } from "./TipoDocumentoTransferencia";
import { TipoDocumentoBasico } from "./TipoDocumentoBasico";
import { Detalle } from "./Detalle";

/**
 * Encapsula la información adicional de un documento.
 */
export interface s_DocumentoCalculados 
{
   transferencias?:TipoDocumentoTransferencia[];

   tipodocumento?:TipoDocumentoBasico;

   tipodocumento_notadecredito_id?:number;

   detalles?:Detalle[];
}