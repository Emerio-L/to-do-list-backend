# To-do-list-Backend

Backend para el proyecto To-do List (Semana 3). 
Desarrollado con Express.js.

## Endpoints

- Tareas: `/tasks/getTasks`, `/tasks/addTask`, `/tasks/removeTask/:id`
- Metas: `/goals/getGoals`, `/goals/addGoal`, `/goals/removeGoal/:id`

## Seguridad

Las rutas están protegidas por un middleware. Se requiere enviar un header en cada petición:
`Authorization: 123456`

## Ejecutar localmente

1. `npm install`
2. `npm start`
