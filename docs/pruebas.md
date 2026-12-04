# Plan de Pruebas y Criterios de Aceptación - Rol 4 (Calidad y Catálogo)

## 1. Criterios de Aceptación del Catálogo (US-04, US-06)
- El catálogo debe cargarse dinámicamente desde un archivo JSON externo.
- El archivo JSON debe contener al menos 12 películas del género **Drama**.
- Cada tarjeta debe mostrar correctamente: póster, título y año.

## 2. Criterios de Aceptación de la Ficha de Detalle (US-07, US-08, US-09)
- Al hacer clic en una película, se abre su detalle mostrando todos sus atributos (sinopsis, director, reparto, duración, calificación).
- Se muestra el tráiler incrustado o un enlace funcional.
- Se muestran de 3 a 6 películas similares del mismo subgénero.

## 3. Matriz de Pruebas Funcionales
| ID Prueba | Módulo | Descripción | Resultado Esperado |
| :--- | :--- | :--- | :--- |
| PR-01 | Catálogo | Carga inicial de datos | Las películas del JSON se despliegan en las filas de drama sin errores en consola. |
| PR-02 | Detalle | Selección de película | Muestra la información completa y oculta el tráiler de forma limpia si no existe. |
| PR-03 | Calidad | Validación de código | El código cumple con principios de sintaxis limpia y estructuración modular. |