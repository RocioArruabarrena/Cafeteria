# Sistema de Gestión de Cafetería

## Descripción

Este proyecto es un sistema de gestión para cafeterías que permite visualizar el estado de las mesas en tiempo real, gestionar listas de espera, cargar pedidos asociados a mesas y controlar empleados. Está desarrollado como una aplicación web simple utilizando HTML, CSS y JavaScript.

## Características

- **Mapa de Mesas**: Visualización en tiempo real del estado de las mesas (libre, ocupada, reservada).
- **Lista de Espera**: Gestión de turnos para clientes en espera.
- **Carga de Pedidos**: Asociación de pedidos a mesas y mozos responsables.
- **Gestión de Empleados**: Altas, bajas, roles y horarios de empleados.
- **Panel de Administración**: Métricas básicas como mesas rotadas y pedidos por turno.

## Instalación y Ejecución

Este proyecto es una aplicación web estática. Para ejecutarla:

1. Clona el repositorio:
   ```
   git clone <url-del-repositorio>
   ```

2. Abre el archivo `index.html` en tu navegador web.

No se requieren dependencias adicionales ni instalación de paquetes.

## Uso

- Navega por las secciones usando el menú lateral: Mesas, Pedidos, Turnos, Empleados.
- En la sección de Mesas, visualiza el mapa y agrega nuevas mesas.
- Gestiona pedidos y turnos según corresponda.

## Ciclo de Vida del Desarrollo

### 1. Sprint Nuevo
Tomar nota de lo que necesita el cliente (dueño de la cafetería):
"Necesito saber qué mesas están ocupadas, gestionar la fila de espera, cargar pedidos por mesa y controlar a mis empleados."

Convertir esa necesidad en casos de uso:
- El mozo visualiza las mesas y su estado (libre/ocupada/reservada)
- El encargado asigna un turno a un cliente en lista de espera
- El mozo carga un pedido asociado a una mesa
- El administrador gestiona empleados (altas, bajas, roles, horarios)

Convertir los casos de uso en escenarios:
- Mesa ocupada → no se puede asignar sin liberar primero
- Cliente en lista de espera → se notifica cuando hay mesa disponible
- Pedido cargado → llega automáticamente a cocina
- Empleado dado de baja → pierde acceso al sistema inmediatamente

### 2. Planificación
Crear los tickets:
- Mapa de mesas con estados en tiempo real
- Módulo de lista de espera y asignación de turnos
- Carga de pedidos por mesa con asociación al mozo responsable
- ABM de empleados con roles y permisos
- Panel de administración con métricas básicas (mesas rotadas, pedidos por turno)

Refinarlos: ¿Los roles son fijos (admin, mozo, cocina) o configurables? ¿Los turnos se asignan por orden de llegada o el encargado decide?
Estimarlos: mapa de mesas (8 pts), lista de espera (5 pts), carga de pedidos (5 pts), ABM empleados (3 pts), panel de métricas (3 pts)
Asignarlos: mapa + tiempo real → dev senior backend; pedidos + lista de espera → dev fullstack; ABM empleados → dev frontend

### 3. Desarrollo y Testing

Implementar el código: ramas separadas por módulo — feature/mesas-mapa, feature/turnos, feature/pedidos, feature/empleados
Tests unitarios: verificar que una mesa ocupada no se puede asignar, que al liberar una mesa se dispara la notificación al siguiente en lista, que un empleado sin rol "cocina" no ve el dashboard de cocina
Vistas funcionales: el mapa de mesas renderiza el estado real desde la base de datos, la lista de espera se actualiza sin recargar la página, los pedidos se asocian correctamente a la mesa y al mozo
Testing QA: simular servicio completo con 10 mesas, 3 mozos y 20 pedidos simultáneos; probar cambio de turno de empleados; verificar que los permisos por rol no se pueden saltear
Preparar el despliegue: variables de entorno para producción, migración de base de datos con estructura de mesas, roles y pedidos, seeds con datos iniciales del local
Ejecutar el pipeline CI/CD: tests automáticos → build → deploy en servidor del cliente

### 4. Implementación / Demo
Demo en vivo con el dueño: se simulan mesas, se carga un pedido, se da de alta un mozo nuevo y se muestra el panel de métricas al cierre del día

### 5. Feedback del Cliente en Producción

"El mapa de mesas en el celular se ve muy chico, los mozos no pueden tocar bien los botones" → issue de UX mobile
"Necesito poder poner una mesa en 'reservada' con nombre del cliente" → nueva funcionalidad
"Los pedidos llegan a cocina pero sin el número de mesa" → bug crítico
"Faltaría ver cuánto tardó cada pedido" → mejora para el próximo sprint

### 6. Inicio de un Nuevo Sprint
Se retoman los puntos del feedback como nuevos requerimientos
El backlog se actualiza con: fix del bug de número de mesa (prioridad alta), mejora UX mobile, feature de reservas con nombre, métricas de tiempo por pedido
Se arranca el ciclo de nuevo con la misma dinámica — ahora con el equipo ya familiarizado con el sistema y el cliente con expectativas más claras

## Contribución

Para contribuir al proyecto:
1. Crea una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
2. Realiza tus cambios y commits.
3. Envía un pull request.

## Enlaces

- [Diagrama del Sistema](https://drive.google.com/file/d/1mjnJE-rWShmBgdTvmbmLZrX5sP6Bfxfc/view?usp=drive_link)
- [Tablero Trello](https://trello.com/invite/b/69e8be1048ebe7a53815f0bf/ATTI988ed752540af21477e233e94e8a868848C48A42/cafeteria-tablero)