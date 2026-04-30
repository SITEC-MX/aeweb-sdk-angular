/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula los parámetros del body en la llamada de la herramienta de documentos con presentación
 */
export interface rbHerramientaDocumentosConPresentacion 
{
   /**
    * IDs de las presentaciones que deben contener los documentos
    */
   presentacion_ids?:number[];

   /**
    * Tipos de documentos solicitados. Si no se proporciona se utilizarán todos los tipos de documento que descuentan del inventario.
    */
   tipodocumento_ids?:number[];

   fecha_inicial?:string|Fecha;

   fecha_final?:string|Fecha;

   /**
    * Listado de campos solicitados. Si no se proporcionan se utilizarán los campos predeterminados del módulo.
    */
   campos?:string[];
}