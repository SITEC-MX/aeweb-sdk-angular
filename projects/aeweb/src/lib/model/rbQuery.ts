/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { QueryCondicion } from "./QueryCondicion";
import { rbConfiguracionImagen } from "./rbConfiguracionImagen";

/**
 * Encapsula los parámetros del body en las llamadas a /query
 */
export interface rbQuery 
{
   /**
    * Registro inicial
    */
   inicio:number;

   /**
    * Número de registros solicitados
    */
   registros:number;

   /**
    * Listado de campos separados por comas solicitados. Si no se proporcionan se utilizarán los campos predeterminados del módulo.
    */
   campos?:string[];

   /**
    * Listado de campos que se utilizarán para el ordenamiento. Si no se proporciona los resultados no se ordenarán. Opcionalmente se puede incluir el símbolo + (ascendente) o - (descendente) para indicar el orden.
    */
   ordenamiento_campos?:string[];

   /**
    * Valor de referencia que será regresado en la respuesta tal y como se proporciona
    */
   _?:number;

   /**
    * Arreglo de condiciones del grupo
    */
   filtro?:QueryCondicion[];

   imagen?:rbConfiguracionImagen;
}