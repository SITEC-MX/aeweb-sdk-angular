/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

export interface nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistrosTipo 
{
   /**
    * Valor de referencia que será regresado en la respuesta tal y como se proporciona
    */
   _?:number;

   /**
    * Listado de campos separados por comas en donde se buscará el término de búsqueda. Si no se proporciona se utilizarán los campos del parámetro 'campos'.
    */
   busqueda_campos?:string;

   /**
    * Término de búsqueda por el que se filtrarán los registros solicitados.
    */
   busqueda?:string;

   /**
    * Listado de campos separados por comas solicitados. Si no se proporcionan se utilizarán los campos predeterminados del módulo.
    */
   campos?:string;

   /**
    * Registro inicial
    */
   inicio:number;

   /**
    * Listado de campos separados por comas que se utilizarán para el ordenamiento. Si no se proporciona los resultados no se ordenarán. Opcionalmente se puede incluir el símbolo + (ascendente) o - (descendente) para indicar el orden.
    */
   ordenamiento_campos?:string;

   /**
    * Número de registros solicitados
    */
   registros:number;

   /**
    * Tipo de contacto solicitado
    */
   tipo:number;
}